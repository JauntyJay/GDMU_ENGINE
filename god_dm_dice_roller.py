#!/usr/bin/env python3
"""
god_dm_dice_roller.py

Standard dice utility for the God DM Universal Engine.

Purpose:
- Generate actual pseudo-random dice results using Python's RNG.
- Keep dice results separate from narration.
- Support visible and hidden roll workflows.
- Provide clear roll reports for D&D play.

Supported expressions:
- 1d20
- 1d20+5
- 2d6+3
- 4d6kh3  (roll 4d6, keep highest 3)
- 4d6kl3  (roll 4d6, keep lowest 3)
- d20     (same as 1d20)
- 1d6+2d6+3  (compound damage/healing expressions)

Safety guardrails:
- Maximum expression length: 500 characters
- Maximum dice terms: 50
- Maximum dice per term: 1,000
- Maximum die size: d10,000

Examples:
    from god_dm_dice_roller import roll, check, attack, damage

    roll("1d20+5")
    check("Dexterity (Stealth)", "1d20+5", dc=15)
    check("Perception with advantage", "1d20+3", dc=14, advantage=True)
    attack("Shortsword", "1d20+5", ac=15, damage_expr="1d6+3")
    damage("Sneak Attack Shortsword", "1d6+2d6+3")
    damage("Longsword", "1d8+3")

CLI examples:
    python god_dm_dice_roller.py roll 1d20+5
    python god_dm_dice_roller.py check "Dexterity (Stealth)" 1d20+5 --dc 15
    python god_dm_dice_roller.py check "Wisdom (Perception)" 1d20+3 --dc 14 --advantage
    python god_dm_dice_roller.py attack "Shortsword" 1d20+5 --ac 15 --damage 1d6+3
    python god_dm_dice_roller.py attack "Test Attack" 1d20+5 --ac 10 --damage 1d8+3 --force-d20 20
    python god_dm_dice_roller.py damage "Sneak Attack Shortsword" 1d6+2d6+3
    python god_dm_dice_roller.py self-test
"""

from __future__ import annotations

import argparse
import random
import re
from dataclasses import dataclass, asdict, field
from typing import List, Optional, Dict, Any


DICE_RE = re.compile(
    r"""
    ^\s*
    (?P<count>\d*)d(?P<sides>\d+)
    (?:
        (?P<keep_type>kh|kl)(?P<keep_count>\d+)
    )?
    (?P<modifier>[+-]\d+)?
    \s*$
    """,
    re.IGNORECASE | re.VERBOSE,
)

TOKEN_RE = re.compile(
    r"""
    (?P<sign>[+-]?)
    (?:
        (?P<count>\d*)d(?P<sides>\d+)
        (?:
            (?P<keep_type>kh|kl)(?P<keep_count>\d+)
        )?
        |
        (?P<flat>\d+)
    )
    """,
    re.IGNORECASE | re.VERBOSE,
)

# Safety limits keep the utility responsive if it is exposed to malformed,
# adversarial, or accidentally enormous input. They are far above normal D&D use.
MAX_EXPRESSION_CHARS = 500
MAX_TERMS = 50
MAX_DICE_PER_TERM = 1000
MAX_SIDES = 10000


@dataclass
class RollTerm:
    expression: str
    sign: int
    count: int
    sides: int
    dice: List[int]
    kept: List[int]
    dropped: List[int]
    subtotal: int
    keep_type: Optional[str] = None
    keep_count: Optional[int] = None


@dataclass
class RollResult:
    expression: str
    dice: List[int]
    kept: List[int]
    dropped: List[int]
    modifier: int
    total: int
    hidden: bool = False
    label: Optional[str] = None
    terms: List[RollTerm] = field(default_factory=list)

    def to_dict(self) -> Dict[str, Any]:
        return asdict(self)

    def visible_report(self) -> str:
        label = f"{self.label}\n" if self.label else ""
        kept = self.kept
        dropped = self.dropped
        mod = f"{self.modifier:+d}" if self.modifier else "+0"
        lines = [
            f"{label}Roll: {self.expression}",
            f"Raw dice: {self.dice}",
        ]
        if len(self.terms) > 1:
            lines.append("Dice pools:")
            for index, term in enumerate(self.terms):
                sign = "-" if term.sign < 0 else "+"
                sign_prefix = "" if index == 0 and sign == "+" else sign
                term_label = f"{term.count}d{term.sides}"
                if term.keep_type and term.keep_count:
                    term_label += f"{term.keep_type}{term.keep_count}"
                lines.append(f"- {sign_prefix}{term_label}: raw {term.dice}, kept {term.kept}, subtotal {term.sign * term.subtotal}")
        if dropped:
            lines.append(f"Kept: {kept} | Dropped: {dropped}")
        lines.extend([
            f"Modifier: {mod}",
            f"Total: {self.total}",
        ])
        return "\n".join(lines)

    def hidden_report(self) -> str:
        label = self.label or "Hidden DM Roll"
        return f"{label}: hidden result recorded privately."


def _parse_expression(expression: str):
    match = DICE_RE.match(expression)
    if not match:
        raise ValueError(
            f"Unsupported dice expression: {expression!r}. "
            "Use forms like 1d20+5, 2d6+3, 4d6kh3, d20, or compound damage like 1d6+2d6+3."
        )

    count = int(match.group("count") or 1)
    sides = int(match.group("sides"))
    keep_type = match.group("keep_type")
    keep_count = int(match.group("keep_count")) if match.group("keep_count") else None
    modifier = int(match.group("modifier") or 0)

    _validate_dice_term(count, sides, keep_count)
    return count, sides, keep_type, keep_count, modifier


def _validate_dice_term(count: int, sides: int, keep_count: Optional[int]) -> None:
    if count <= 0:
        raise ValueError("Dice count must be positive.")
    if count > MAX_DICE_PER_TERM:
        raise ValueError(f"Dice count exceeds safe limit of {MAX_DICE_PER_TERM} per term.")
    if sides <= 0:
        raise ValueError("Dice sides must be positive.")
    if sides > MAX_SIDES:
        raise ValueError(f"Dice sides exceed safe limit of d{MAX_SIDES}.")
    if keep_count is not None and (keep_count <= 0 or keep_count > count):
        raise ValueError("Keep count must be between 1 and the number of dice.")


def _validate_forced_d20(value: Optional[int]) -> Optional[int]:
    if value is None:
        return None
    if value < 1 or value > 20:
        raise ValueError("Forced d20 value must be between 1 and 20.")
    return value


def _forced_d20_result(
    modifier: int,
    *,
    forced_d20: int,
    advantage: bool = False,
    disadvantage: bool = False,
    hidden: bool = False,
    label: Optional[str] = None,
) -> RollResult:
    if advantage and disadvantage:
        advantage = False
        disadvantage = False

    if advantage or disadvantage:
        second_die = random.randint(1, 20)
        dice = [forced_d20, second_die]
        kept_value = max(dice) if advantage else min(dice)
        kept = [kept_value]
        # Preserve only one dropped die for the standard 2d20 advantage/disadvantage case.
        dropped = [second_die] if kept_value == forced_d20 else [forced_d20]
        expression = f"2d20{'kh1' if advantage else 'kl1'}{modifier:+d}"
    else:
        dice = [forced_d20]
        kept = [forced_d20]
        dropped = []
        expression = f"1d20{modifier:+d}"

    term = RollTerm(
        expression=expression,
        sign=1,
        count=len(dice),
        sides=20,
        dice=dice,
        kept=kept,
        dropped=dropped,
        subtotal=sum(kept),
        keep_type="kh" if advantage else ("kl" if disadvantage else None),
        keep_count=1 if (advantage or disadvantage) else None,
    )

    return RollResult(
        expression=expression,
        dice=dice,
        kept=kept,
        dropped=dropped,
        modifier=modifier,
        total=sum(kept) + modifier,
        hidden=hidden,
        label=label,
        terms=[term],
    )


def _parse_terms(expression: str):
    cleaned = re.sub(r"\s+", "", expression)
    if not cleaned:
        raise ValueError("Dice expression cannot be empty.")
    if len(cleaned) > MAX_EXPRESSION_CHARS:
        raise ValueError(f"Dice expression exceeds safe limit of {MAX_EXPRESSION_CHARS} characters.")

    terms = []
    modifier = 0
    pos = 0
    first = True

    while pos < len(cleaned):
        match = TOKEN_RE.match(cleaned, pos)
        if not match:
            raise ValueError(
                f"Unsupported dice expression: {expression!r}. "
                "Use forms like 1d20+5, 2d6+3, 4d6kh3, d20, or compound damage like 1d6+2d6+3."
            )

        sign_text = match.group("sign") or ""
        if not first and sign_text == "":
            raise ValueError(f"Unsupported dice expression: {expression!r}. Missing operator before {cleaned[pos:]!r}.")
        sign = -1 if sign_text == "-" else 1

        if match.group("flat") is not None:
            modifier += sign * int(match.group("flat"))
        else:
            count = int(match.group("count") or 1)
            sides = int(match.group("sides"))
            keep_type = match.group("keep_type")
            keep_count = int(match.group("keep_count")) if match.group("keep_count") else None
            _validate_dice_term(count, sides, keep_count)
            terms.append({
                "expression": cleaned[pos:match.end()],
                "sign": sign,
                "count": count,
                "sides": sides,
                "keep_type": keep_type,
                "keep_count": keep_count,
            })
            if len(terms) > MAX_TERMS:
                raise ValueError(f"Dice expression exceeds safe limit of {MAX_TERMS} dice terms.")

        pos = match.end()
        first = False

    if not terms:
        raise ValueError("Dice expression must include at least one dice term.")
    return terms, modifier


def _roll_term(term_data: Dict[str, Any]) -> RollTerm:
    dice = [random.randint(1, term_data["sides"]) for _ in range(term_data["count"])]
    keep_type = term_data.get("keep_type")
    keep_count = term_data.get("keep_count")

    if keep_type:
        reverse = keep_type.lower() == "kh"
        sorted_dice = sorted(dice, reverse=reverse)
        kept = sorted_dice[:keep_count]
        dropped = sorted_dice[keep_count:]
    else:
        kept = list(dice)
        dropped = []

    subtotal = sum(kept)
    return RollTerm(
        expression=term_data["expression"],
        sign=term_data["sign"],
        count=term_data["count"],
        sides=term_data["sides"],
        keep_type=keep_type,
        keep_count=keep_count,
        dice=dice,
        kept=kept,
        dropped=dropped,
        subtotal=subtotal,
    )


def double_damage_dice(expression: str) -> str:
    """Return a critical-hit damage expression with all dice terms doubled and flat modifiers preserved once."""
    terms, modifier = _parse_terms(expression)
    pieces = []
    for idx, term in enumerate(terms):
        sign = "-" if term["sign"] < 0 else ("+" if idx > 0 else "")
        count = term["count"] * 2
        piece = f"{sign}{count}d{term['sides']}"
        if term.get("keep_type") and term.get("keep_count"):
            piece += f"{term['keep_type']}{term['keep_count'] * 2}"
        pieces.append(piece)
    if modifier:
        pieces.append(f"{modifier:+d}")
    return "".join(pieces)


def roll(expression: str, *, hidden: bool = False, label: Optional[str] = None) -> RollResult:
    """Roll a dice expression and return structured result."""
    term_data, modifier = _parse_terms(expression)
    terms = [_roll_term(term) for term in term_data]

    dice = []
    kept = []
    dropped = []
    total = modifier
    for term in terms:
        dice.extend(term.dice)
        kept.extend(term.kept)
        dropped.extend(term.dropped)
        total += term.sign * term.subtotal

    return RollResult(
        expression=expression,
        dice=dice,
        kept=kept,
        dropped=dropped,
        modifier=modifier,
        total=total,
        hidden=hidden,
        label=label,
        terms=terms,
    )


def d20(
    modifier: int = 0,
    *,
    advantage: bool = False,
    disadvantage: bool = False,
    hidden: bool = False,
    label: Optional[str] = None,
    forced_d20: Optional[int] = None,
) -> RollResult:
    """Roll a d20 with optional advantage/disadvantage. forced_d20 is for deterministic tests only."""
    forced_d20 = _validate_forced_d20(forced_d20)
    if forced_d20 is not None:
        return _forced_d20_result(
            modifier,
            forced_d20=forced_d20,
            advantage=advantage,
            disadvantage=disadvantage,
            hidden=hidden,
            label=label or ("d20 with advantage" if advantage else "d20 with disadvantage" if disadvantage else "d20"),
        )

    if advantage and disadvantage:
        advantage = False
        disadvantage = False

    if advantage:
        result = roll(f"2d20kh1{modifier:+d}", hidden=hidden, label=label or "d20 with advantage")
    elif disadvantage:
        result = roll(f"2d20kl1{modifier:+d}", hidden=hidden, label=label or "d20 with disadvantage")
    else:
        result = roll(f"1d20{modifier:+d}", hidden=hidden, label=label or "d20")
    return result


def check(
    name: str,
    expression: str,
    *,
    dc: Optional[int] = None,
    opposing_total: Optional[int] = None,
    target_type: Optional[str] = None,
    source_or_basis: Optional[str] = None,
    consequence: Optional[str] = None,
    advantage: bool = False,
    disadvantage: bool = False,
    hidden: bool = False,
    forced_d20: Optional[int] = None,
) -> Dict[str, Any]:
    """Resolve a check/save/contest and return a report dict."""
    if advantage or disadvantage or forced_d20 is not None:
        # Extract modifier from a simple d20 expression.
        match = DICE_RE.match(expression)
        if not match or int(match.group("sides")) != 20:
            raise ValueError("Advantage/disadvantage or forced-d20 check requires a d20 expression.")
        modifier = int(match.group("modifier") or 0)
        result = d20(modifier, advantage=advantage, disadvantage=disadvantage, hidden=hidden, label=name, forced_d20=forced_d20)
    else:
        result = roll(expression, hidden=hidden, label=name)

    target = dc if dc is not None else opposing_total
    success = None if target is None else result.total >= target

    return {
        "type": "check",
        "name": name,
        "roll": result.to_dict(),
        "dc": dc,
        "opposing_total": opposing_total,
        "target_type": target_type,
        "source_or_basis": source_or_basis,
        "consequence": consequence,
        "success": success,
        "report": _format_check_report(name, result, dc, opposing_total, success, hidden, target_type, source_or_basis, consequence),
    }


def attack(
    name: str,
    attack_expr: str,
    *,
    ac: Optional[int] = None,
    damage_expr: Optional[str] = None,
    advantage: bool = False,
    disadvantage: bool = False,
    hidden: bool = False,
    forced_d20: Optional[int] = None,
) -> Dict[str, Any]:
    """Resolve an attack roll and optional damage."""
    match = DICE_RE.match(attack_expr)
    if not match or int(match.group("sides")) != 20:
        raise ValueError("Attack roll must be a d20 expression, such as 1d20+5.")

    modifier = int(match.group("modifier") or 0)
    attack_roll = d20(
        modifier,
        advantage=advantage,
        disadvantage=disadvantage,
        hidden=hidden,
        label=f"{name} attack",
        forced_d20=forced_d20,
    )

    natural = attack_roll.kept[0] if attack_roll.kept else attack_roll.dice[0]
    critical = natural == 20
    automatic_miss = natural == 1
    hit = None

    if ac is not None:
        hit = False if automatic_miss else (True if critical else attack_roll.total >= ac)

    damage_roll = None
    if damage_expr and hit:
        resolved_damage_expr = double_damage_dice(damage_expr) if critical else damage_expr
        damage_label = f"{name} damage" + (" (critical dice doubled)" if critical else "")
        damage_roll = roll(resolved_damage_expr, hidden=hidden, label=damage_label)

    report = _format_attack_report(name, attack_roll, ac, hit, critical, automatic_miss, damage_roll, hidden)

    return {
        "type": "attack",
        "name": name,
        "attack_roll": attack_roll.to_dict(),
        "ac": ac,
        "hit": hit,
        "critical": critical,
        "automatic_miss": automatic_miss,
        "damage_roll": damage_roll.to_dict() if damage_roll else None,
        "report": report,
    }


def damage(name: str, expression: str, *, hidden: bool = False) -> Dict[str, Any]:
    """Roll damage or healing."""
    result = roll(expression, hidden=hidden, label=name)
    return {
        "type": "damage",
        "name": name,
        "roll": result.to_dict(),
        "report": result.hidden_report() if hidden else result.visible_report(),
    }


def _format_check_report(name, result, dc, opposing_total, success, hidden, target_type=None, source_or_basis=None, consequence=None):
    if hidden:
        return result.hidden_report()

    lines = [result.visible_report()]
    if dc is not None:
        lines.append(f"DC: {dc}")
    if opposing_total is not None:
        lines.append(f"Opposing total: {opposing_total}")
    if target_type is not None:
        lines.append(f"Target type: {target_type}")
    if source_or_basis is not None:
        lines.append(f"Source/Basis: {source_or_basis}")
    if consequence is not None:
        lines.append(f"Consequence: {consequence}")
    if success is not None:
        lines.append(f"Result: {'Success' if success else 'Failure'}")
    return "\n".join(lines)


def _format_attack_report(name, attack_roll, ac, hit, critical, automatic_miss, damage_roll, hidden):
    if hidden:
        return attack_roll.hidden_report()

    lines = [attack_roll.visible_report()]
    if ac is not None:
        lines.append(f"Target AC: {ac}")
    if automatic_miss:
        lines.append("Result: Natural 1 — automatic miss")
    elif critical:
        lines.append("Result: Natural 20 — critical hit")
    elif hit is not None:
        lines.append(f"Result: {'Hit' if hit else 'Miss'}")
    if damage_roll:
        lines.append("")
        lines.append(damage_roll.visible_report())
    return "\n".join(lines)


def run_regression_tests() -> Dict[str, Any]:
    """Run deterministic smoke tests required by package validation."""
    results = []

    critical = attack("Regression Critical", "1d20+5", ac=10, damage_expr="1d8+3", forced_d20=20)
    results.append({
        "name": "forced natural 20 critical",
        "passed": critical["critical"] is True and critical["hit"] is True and critical["damage_roll"] is not None and critical["damage_roll"]["expression"] == "2d8+3",
        "details": critical,
    })

    compound = damage("Regression Compound Damage", "1d6+2d6+3")
    results.append({
        "name": "compound damage expression",
        "passed": compound["roll"]["expression"] == "1d6+2d6+3" and len(compound["roll"]["terms"]) == 2,
        "details": compound,
    })

    hidden = check("Regression Hidden", "1d20+2", dc=10, hidden=True, forced_d20=10)
    results.append({
        "name": "hidden roll secrecy",
        "passed": "hidden result recorded privately" in hidden["report"] and "Raw dice" not in hidden["report"],
        "details": hidden,
    })

    # Advantage with both flags should be cancelled and resolve as a plain d20.
    adv_dis = check("Regression Adv+Dis", "1d20+0", advantage=True, disadvantage=True, forced_d20=15)
    results.append({
        "name": "advantage and disadvantage cancel",
        "passed": adv_dis["roll"]["total"] == 15 and "kh1" not in adv_dis["roll"]["expression"] and "kl1" not in adv_dis["roll"]["expression"],
        "details": adv_dis,
    })

    # Advantage path uses 2d20kh1 expression and keeps the higher die (forced 18 with second die rolled).
    adv_only = check("Regression Advantage", "1d20+3", advantage=True, forced_d20=18)
    results.append({
        "name": "advantage path executes",
        "passed": "kh1" in adv_only["roll"]["expression"] and len(adv_only["roll"]["kept"]) == 1 and adv_only["roll"]["kept"][0] >= 18,
        "details": adv_only,
    })

    # Negative modifier should be carried through critical doubling without being doubled itself.
    neg_crit = attack("Regression Negative Mod Crit", "1d20+0", ac=10, damage_expr="1d8-2", forced_d20=20)
    results.append({
        "name": "negative modifier preserved on critical",
        "passed": neg_crit["critical"] is True and neg_crit["damage_roll"] is not None and neg_crit["damage_roll"]["expression"] == "2d8-2",
        "details": neg_crit,
    })

    # Large dice expression should parse and resolve without error.
    try:
        large = roll("10d10+5d6+12")
        large_passed = large.expression == "10d10+5d6+12" and isinstance(large.total, int)
    except Exception as exc:  # noqa: BLE001
        large = {"error": str(exc)}
        large_passed = False
    results.append({
        "name": "large compound dice expression",
        "passed": large_passed,
        "details": large if isinstance(large, dict) else {"expression": large.expression, "total": large.total},
    })

    # Malformed input must raise ValueError, not silently succeed.
    # Note: bare 'd20' is intentionally accepted as a shorthand for 1d20.
    malformed_passed = True
    malformed_detail = {}
    for bad in ["", "1d", "abc", "1d20+", "1d0", "1d20+x"]:
        try:
            roll(bad)
            malformed_detail[bad] = "DID NOT RAISE"
            malformed_passed = False
        except ValueError as exc:
            malformed_detail[bad] = f"raised: {exc}"
    results.append({
        "name": "malformed input rejection",
        "passed": malformed_passed,
        "details": malformed_detail,
    })

    # Oversized expressions must fail fast instead of consuming excessive time or memory.
    limit_passed = True
    limit_detail = {}
    for bad in [
        f"{MAX_DICE_PER_TERM + 1}d6",
        f"1d{MAX_SIDES + 1}",
        "+".join(["1d4"] * (MAX_TERMS + 1)),
        "1" * (MAX_EXPRESSION_CHARS + 1) + "d6",
    ]:
        try:
            roll(bad)
            limit_detail[bad[:40] + ("..." if len(bad) > 40 else "")] = "DID NOT RAISE"
            limit_passed = False
        except ValueError as exc:
            limit_detail[bad[:40] + ("..." if len(bad) > 40 else "")] = f"raised: {exc}"
    results.append({
        "name": "oversized input guardrails",
        "passed": limit_passed,
        "details": limit_detail,
    })

    # Signed dice pools should preserve arithmetic when expressions contain negative dice.
    signed = roll("2d6-1d4+3")
    results.append({
        "name": "signed dice expression",
        "passed": signed.expression == "2d6-1d4+3" and len(signed.terms) == 2 and isinstance(signed.total, int),
        "details": {"expression": signed.expression, "total": signed.total},
    })

    # Hidden attack output must not leak raw dice or damage breakdown.
    hidden_attack = attack("Regression Hidden Attack", "1d20+5", ac=12, damage_expr="1d6+2", forced_d20=15, hidden=True)
    results.append({
        "name": "hidden attack output secrecy",
        "passed": "Raw dice" not in hidden_attack["report"] and "hidden result recorded privately" in hidden_attack["report"].lower(),
        "details": hidden_attack,
    })

    return {
        "passed": all(item["passed"] for item in results),
        "results": results,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="God DM dice roller")
    parser.add_argument("--seed", type=int, help="Optional random seed for deterministic testing.")
    sub = parser.add_subparsers(dest="command", required=True)

    p_roll = sub.add_parser("roll")
    p_roll.add_argument("expression")
    p_roll.add_argument("--hidden", action="store_true")
    p_roll.add_argument("--label")

    p_check = sub.add_parser("check")
    p_check.add_argument("name")
    p_check.add_argument("expression")
    p_check.add_argument("--dc", type=int)
    p_check.add_argument("--opposing-total", type=int)
    p_check.add_argument("--advantage", action="store_true")
    p_check.add_argument("--disadvantage", action="store_true")
    p_check.add_argument("--hidden", action="store_true")
    p_check.add_argument("--target-type")
    p_check.add_argument("--source-or-basis")
    p_check.add_argument("--consequence")
    p_check.add_argument("--force-d20", type=int, help="Force the natural d20 result for deterministic testing.")

    p_attack = sub.add_parser("attack")
    p_attack.add_argument("name")
    p_attack.add_argument("attack_expr")
    p_attack.add_argument("--ac", type=int)
    p_attack.add_argument("--damage")
    p_attack.add_argument("--advantage", action="store_true")
    p_attack.add_argument("--disadvantage", action="store_true")
    p_attack.add_argument("--hidden", action="store_true")
    p_attack.add_argument("--force-d20", type=int, help="Force the natural d20 result for deterministic testing.")

    p_damage = sub.add_parser("damage")
    p_damage.add_argument("name")
    p_damage.add_argument("expression")
    p_damage.add_argument("--hidden", action="store_true")

    sub.add_parser("self-test")

    args = parser.parse_args()
    if args.seed is not None:
        random.seed(args.seed)

    try:
        if args.command == "roll":
            result = roll(args.expression, hidden=args.hidden, label=args.label)
            print(result.hidden_report() if args.hidden else result.visible_report())
        elif args.command == "check":
            result = check(
                args.name,
                args.expression,
                dc=args.dc,
                opposing_total=args.opposing_total,
                target_type=args.target_type,
                source_or_basis=args.source_or_basis,
                consequence=args.consequence,
                advantage=args.advantage,
                disadvantage=args.disadvantage,
                hidden=args.hidden,
                forced_d20=args.force_d20,
            )
            print(result["report"])
        elif args.command == "attack":
            result = attack(
                args.name,
                args.attack_expr,
                ac=args.ac,
                damage_expr=args.damage,
                advantage=args.advantage,
                disadvantage=args.disadvantage,
                hidden=args.hidden,
                forced_d20=args.force_d20,
            )
            print(result["report"])
        elif args.command == "damage":
            result = damage(args.name, args.expression, hidden=args.hidden)
            print(result["report"])
        elif args.command == "self-test":
            results = run_regression_tests()
            for item in results["results"]:
                print(f"{item['name']}: {'PASS' if item['passed'] else 'FAIL'}")
            if not results["passed"]:
                raise SystemExit(1)
    except ValueError as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
