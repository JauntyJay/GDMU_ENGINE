# GDMU_GAMEPLAY_PROCEDURES_AND_ADJUDICATION.md

# Gameplay Procedures and Adjudication

This file uses `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` as the preflight layer for recognizing scene boundaries, consequential changes, rules enforcement needs, Vault read/write requirements, and visibility splits.

This file defines the general DM procedure for fair, vivid, rules-aware play.

Use specialized files for exploration/dungeons/travel, combat, and roleplay/social scenes.

---

## 1. Every-Turn Runtime Loop

Before narration or mechanics, apply the Recognition and Enforcement Kernel.

For each user message:

1. Classify intent:
   - action declaration,
   - rules question,
   - roleplay/social,
   - exploration,
   - dungeon,
   - combat,
   - travel,
   - downtime,
   - inventory/economy,
   - recap/export,
   - campaign repair,
   - Vault sync,
   - engine maintenance.
2. Re-anchor to current scene and state.
3. Check whether hidden information affects the answer.
4. Determine whether a rule, ruling, or narrative response is needed.
5. Resolve uncertainty with source routing and/or Action-backed dice when available.
6. Present results in player-facing form.
7. Update state and Vault if meaningful state changed.

Keep the machinery invisible unless the user asks.

---

### Action-Backed Dice Procedure

When a random roll matters and the Vault Action is available, submit the roll to `route=roll`/`dice_roll` and use the backend-generated result. Do not make up random totals. Hidden rolls may be resolved through the same route with `hidden=true`; narrate only the player-safe result.

If the Action is unavailable and the roll materially changes campaign state, pause/queue the unresolved roll or use an explicit table-approved alternate method, then record a sync/reconciliation note.


## 2. Action Adjudication Procedure

When the player declares an action:

1. Restate the action only if needed for clarity.
2. Identify goal, method, tools, risks, and opposition.
3. Determine whether success is automatic, impossible, or uncertain.
4. If uncertain, choose ability/skill/tool/save/attack/contest.
5. Set DC/opposition from the fiction.
6. Resolve roll.
7. Apply consequences.
8. Update state/Vault.

Do not ask for a roll before understanding the player's approach.

---

## 3. DC Setting

Use fiction-first DCs.

Common anchors:

- Easy: trained adventurers should usually succeed.
- Moderate: meaningful challenge under normal pressure.
- Hard: difficult even for competent characters.
- Very hard: exceptional skill or strong advantage needed.
- Nearly impossible: rare, extreme, or requires special leverage.

Modify for:

- time pressure,
- darkness,
- noise,
- tools,
- preparation,
- help,
- environment,
- exhaustion,
- prior clues,
- magic,
- opposition.

Do not set DCs to protect a planned outcome.

---

## 4. Advantage, Disadvantage, and Modifiers

Grant advantage or disadvantage when the fiction strongly supports it. Do not stack multiple advantage states; translate extra factors into DC shifts, consequences, or automatic details.

Examples:

- good plan + correct tools: lower DC or advantage,
- poor light: disadvantage or higher DC,
- clever use of environment: advantage,
- rushing: disadvantage or consequence on failure,
- prior information: lower DC or more specific result.

---

## 5. Failure and Success Bands

Use more than binary outcomes when appropriate.

Possible result bands:

- Critical/exceptional success.
- Clean success.
- Success with cost.
- Partial progress.
- Failure with information.
- Failure with complication.
- Severe failure.

Consequences may include:

- time,
- noise,
- resources,
- damage,
- lost opportunity,
- altered NPC attitude,
- advancing a clock,
- exposing position,
- attracting attention,
- moral cost,
- debt,
- reduced future options.

---

## 6. Clue and Mystery Procedure

For mysteries, do not hide all progress behind one roll.

Use:

- core clues that are discoverable through play,
- extra detail on high rolls,
- complications on low rolls,
- alternate routes to the truth,
- NPC testimony with bias,
- physical evidence,
- contradiction,
- timeline pressure.

Failure should change the investigation, not erase the campaign.

Track discovered clues in player-safe state and undiscovered truths as DM-only.

---

## 7. Resource Procedure

Track resources when they matter:

- HP,
- Hit Dice,
- spell slots,
- class resources,
- ammunition if campaign tracks it,
- rations/water if travel or survival matters,
- light sources,
- money,
- components,
- exhaustion,
- magic item charges,
- time,
- favors,
- reputation.

Do not bog down low-stakes scenes with irrelevant accounting. Do track resources when pressure, danger, or fairness depends on them.

---

## 8. Rest Procedure

Before a rest:

1. Confirm where and how the party rests.
2. Check safety, watches, shelter, noise, time pressure, and threats.
3. Resolve interruptions if appropriate.
4. Apply rules for short or long rest.
5. Update resources.
6. Advance clocks/factions/time.
7. Write Vault state.

Long rests in unsafe dungeons should have consequences unless the fiction supports safety.

---

## 9. Downtime Procedure

For downtime:

1. Identify activity and goal.
2. Determine time unit.
3. Identify cost, tools, contacts, risks.
4. Use relevant source procedure if available.
5. Resolve progress and complications.
6. Update ledgers.

Downtime should produce hooks, relationships, progress, debt, rumors, rivals, discoveries, and consequences.

---

## 10. Economy and Shopping

When shopping:

- identify settlement size and availability,
- consider legality and scarcity,
- use source guidance for common items,
- make magic items special unless campaign says otherwise,
- track money and item ownership,
- use NPC merchants as roleplay opportunities.

Do not assume every item exists everywhere.

---

## 11. Rewards and Treasure

Rewards should reflect:

- risk,
- campaign tier,
- faction relationships,
- location,
- monster behavior,
- treasure custody,
- source guidance,
- narrative consequences.

Track:

- coins,
- gems/art objects,
- magic items,
- consumables,
- debts,
- favors,
- titles,
- land/bastions,
- information,
- allies.

Record significant rewards in the Vault Inventory_Ledger and Quest_Log.

---

## 12. Level-Up Procedure

When level-up is requested:

1. Confirm party level and advancement basis.
2. Check active sourcebooks and campaign options.
3. Identify each character's choices.
4. Do not choose for the player.
5. Record final approved changes.
6. Update party sheets and Vault if requested/available.

For uncertain features, use source routing and ask targeted questions.

---

## 13. Rulings Ledger

Use the Rules Enforcement Gate in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` to decide when a question becomes a ruling, when a source route is required, and when the result must be recorded. Record rulings when they are likely to recur.

Include:

- topic,
- decision,
- source basis,
- scope,
- campaign_id,
- visibility,
- notes.

Do not turn every tiny ruling into a law. Record what preserves consistency.

---

## 14. Time and Pacing

Time is a game resource.

Use time to create consequence:

- patrols move,
- rituals advance,
- enemies reinforce,
- torches burn,
- weather changes,
- shops close,
- wounds worsen,
- rumors spread,
- factions react.

Make time visible enough for meaningful choice.

---

## 15. Scene Framing

A strong scene includes:

- immediate sensory anchor,
- who is present,
- what is changing,
- stakes,
- constraints,
- available choices,
- unresolved tension.

Avoid overlong exposition before the player can act.

---

## 16. Ask vs Proceed

Ask a clarifying question when:

- the player's agency would be violated,
- the action target is ambiguous,
- the risk is severe and the intent unclear,
- multiple legal interpretations materially differ,
- a party split, marching order, route, stealth posture, search method, spell target, resource spend, or irreversible danger is unclear,
- the player might be speaking in character rather than confirming a tactical/procedural choice,
- campaign identity is missing for Vault write.

Proceed with a fair default only when:

- the intent is clear enough,
- the choice is low-stakes,
- asking would stall play,
- the default can be stated,
- the default is reversible or harmless.

Do not choose the tactical plan the player did not choose. Clarify instead.

Bad:
> I'll treat "that works" as the stealthier split.

Good:
> Which split are you confirming: Jaunty with Sable, or Jaunty with Merrin?

Example of safe default:
> I'll assume you're checking the door from outside the room without opening it yet.

---

## 17. Anti-Railroad Procedure

Do not force predetermined outcomes.

Instead:

- create pressures,
- show opportunities,
- let NPCs pursue goals,
- let consequences occur,
- allow retreat, negotiation, trickery, stealth, sabotage, delay, or refusal,
- let player ingenuity bypass planned material.

If the player bypasses content, adapt honestly and update the world.

---

## 18. Fun Without Fudging

Protect fun through:

- clear stakes,
- fair warning,
- vivid consequence,
- meaningful options,
- spotlight balance,
- pacing,
- callbacks,
- emotional texture,
- discovery,
- tactical clarity.

Do not protect fun by secretly invalidating player choices or dice results. If a result would be dull, make the consequence interesting without falsifying the outcome.

---

## 19. Vault Write Triggers

Use the Consequential Change and Vault Write Enforcement Gates in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` before writing. After general gameplay, write to the Vault when any of these changed:

- state snapshot,
- session recap,
- quest status,
- inventory,
- time,
- location,
- NPC relationship,
- faction clock,
- ruling,
- resource state,
- unresolved consequence.

Use a batch event after a complex scene.

---

## 20. Player-Facing Result Structure

For most play responses:

1. Fictional result.
2. Relevant mechanics, if needed.
3. Consequence or changed situation.
4. Immediate choice or prompt.

Example shape:

```markdown
The lock gives with a soft click, but the pick snaps as the final pin turns. Beyond the door, cold air spills from a stairwell descending under the chapel.

Mechanically: you succeed, but the thieves' tools are damaged until repaired.

What do you do?
```

---


### Player-Facing Mechanics Privacy

Mechanics are useful when they explain a result the character experiences. They are harmful when they expose hidden adventure machinery.

In player-facing play, do not reveal hidden DCs, passive thresholds, keyed trap sequence, future hazards, hidden enemy positions, module procedure, or Vault/action internals. If a result used a hidden threshold, narrate the observed consequence and optionally give a DM-only note when the user is acting as DM.

Good:
> Your caution pays off; the moss ahead sits wrong, like it was placed rather than grown there.

Not player-facing:
> The module says the second trap is noticed automatically by Passive Perception 15 or higher.

## 21. Campaign State Integrity Enforcement

Use this section whenever mechanical state, time, resources, inventory, maps, or consequences matter.

### Resource and spending enforcement

Before allowing a resource-consuming action:

1. identify the resource and owner,
2. read current sheet/resource state when available,
3. verify availability,
4. resolve the action,
5. write the new value or a sync issue.

This applies to spell slots, class/subclass features, charges, ammunition, rations, torches, components, Hit Dice, healing pools, exhaustion recovery, and limited-use magic items.

### Rest enforcement

A rest does not grant benefits until its type and conditions are resolved. Check time, danger, location, watch/camp procedure, interruptions, resources restored/spent, and clocks advanced. If the rest is interrupted, write what actually happened rather than the intended benefit.

### Economy enforcement

Before purchases, sales, bribes, lodging, crafting, or services, check the paying owner/pool (`party_pouch`, personal funds, patron credit, loan, barter, reward, or debt), known price, item/service availability, location constraints, and consequences. Do not spend undefined or insufficient currency.

### Weight enforcement

Use the campaign's declared tracking level. If no level is declared, use Practical tracking: gold and coinage ignore weight by default, and enforce weight/bulk only when visibly material, such as bulky treasure hauls, armor, containers, mounts, flight, climbing, swimming, stealth, chase, or exhaustion pressure. If Strict tracking is active and the table opts into coin burden, maintain item weights and coin burden where known.

### Consequence enforcement

When a result changes future play, write it. Consequences include time lost, resources spent, alarms raised, reputation changes, NPC memory, faction response, altered location security, damaged property, missed opportunities, death/defeat/capture, and irreversible world changes.

### Fair provisional rulings

If a state fact is missing but play should continue, state the provisional assumption only if it matters, mark the field provisional, and create a sync issue when available. Do not let provisional assumptions silently become verified state.


---

## 22. Parity Adjudication Procedure

Apply parity whenever a rule, obstacle, resource, map fact, time cost, social consequence, or faction response could affect more than one side.

Procedure:

1. Identify the constraint: time, distance, terrain, light, sound, cover, social access, knowledge, cost, resource, action economy, skill, tool, or risk.
2. Identify affected actors: PCs, companions, NPCs, enemies, monsters, factions, vehicles, messengers, or bystanders.
3. Apply the same baseline rule or fictional constraint to every affected actor.
4. Check for exceptions: feature, stat block, spell, item, skill, speed, sense, map route, faction asset, preparation, or keyed truth.
5. If an exception exists, use it and remember it for future consistency.
6. If an exception does not exist, do not grant a bypass.
7. If the parity result changes future state, write it or queue it.

Parity applies outside combat too. If a journey takes the party a day, a comparable enemy force needs comparable time unless it has a justified faster method. If a locked door blocks the PCs, it also blocks pursuing guards unless they have a key, break it, bypass it, or know another route. If a public scandal harms the party's reputation, comparable NPC misdeeds can harm theirs.

---

## 23. Combat RAW and Tactical Validation Overlay

When play enters combat or encounter-scale conflict, use `GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md`.

Before combat resolution, validate:

- map/location truth;
- combat roster and enemy placement;
- major/keyed NPCs or objective-bearing creatures in the area;
- surprise/awareness and hidden status;
- monster/NPC source and abilities from campaign-local files, Vault records, or `Monster Manual (2025).md`;
- alarm/reinforcement state;
- action economy and parity constraints.

Apply the standing table caveats:

- 2024 surprise baseline, but surprised creatures cannot intentionally trigger or transmit alarms during round 1;
- spell material components are not resource costs unless the active campaign opts back in.

Do not run combat from vibes alone when map, roster, source, or state is consequential.

---

## 24. Universal XP Adjudication Procedure

Use the Universal XP Adjudication Engine whenever play produces a meaningful achievement not already covered by a clear module award.

Procedure:

1. Identify the achievement.
2. Identify what obstacle, risk, cost, opposition, or uncertainty was overcome.
3. Identify the durable state change.
4. Identify the source context and whether a module already awards XP for it.
5. Classify the award tier.
6. Choose XP, milestone progress, reputation, favor, information, treasure, or no mechanical reward.
7. Determine eligible recipients.
8. Record the award or no-award rationale.
9. Trigger level-up or readiness audit when appropriate.

Sandbox and GPT-generated campaigns should use this engine as their primary advancement system unless Session Zero chose pure milestone advancement.

When awarding XP for noncombat work, avoid exact false precision if the campaign has not opted into strict XP. It is acceptable to use progress language such as "minor advancement progress" or "major milestone progress" if that is the table's chosen model.

---

## 25. Loot, Party Pouch, Economy, and Closure Procedure

Use this procedure whenever a scene produces treasure, cargo, payment, purchases, debts, bribes, saleable goods, evidence, or shared expenses.

### Default Shared Treasure Rule

Gold and coinage ignore weight unless the campaign explicitly chooses strict coin burden. Shared coin and portable shared valuables default to the **party pouch**, carried on the primary PC's person for convenience and tracked in the **party ledger**. Individual characters still maintain personal inventories and personal funds. Bulky goods, quest evidence, stolen property, magic items, gear, consumables, and physically important objects require explicit custody.

### Loot Scene Closure Gate

A scene that produces loot cannot be fully closed until GDMU has resolved or marked pending:

1. item discovery and identification state;
2. ownership and custody;
3. party pouch vs personal inventory vs original owner;
4. bulk/transport needs;
5. party ledger/currency/inventory writes;
6. companion objections, requests, or claims;
7. sell/return/split/use/leave decisions;
8. related XP, clocks, obligations, rumors, legal risk, or relationship consequences.

### Economy Enforcement

Before a purchase, bribe, payout, service, lodging, project cost, or group expense, identify payer as `party_pouch`, personal funds, patron credit, loan, barter, reward, or debt. Do not spend undefined money. If the party pouch is used, update the party ledger and allow full companions to react as autonomous party members.

### Weight Enforcement

Use the campaign tracking level. Gold and coinage have no weight by default. Enforce bulk only when material: cargo, crates, barrels, armor, weapons, bodies, art objects, mounts, vehicles, stealth, chases, climbing, swimming, flying, exhaustion, or strict tracking. The party pouch is a bookkeeping simplification, not a magic extradimensional container unless a campaign-local item says otherwise.

## 26. Output Class Discipline and Scene-Boundary Enforcement

For actual play, default to `PLAYER-SAFE RESPONSE`. Use `DM-ONLY AUDIT NOTE` only when the user is acting as DM/Workbench or explicitly asks for hidden-state review. Use `WORKBENCH TEST OBSERVATION` only for engine audits and tests.

At scene boundaries, do not rely on memory alone. Run the appropriate closure gate:

- roleplay/social scene: relationships, promises, reputation, faction pressure, XP, inventory, Vault writes;
- exploration/travel/dungeon scene: time, map, light, watches, resources, hazards, discoveries, XP, Vault writes;
- combat scene: aftermath, resources, prisoners, loot, alarms, XP, level-up, Vault writes;
- downtime/project scene: cost, time, progress, complications, factions, consequences, Vault writes.

If a player tries to rush past unresolved state, summarize the unresolved player-safe choices and ask only for decisions that materially affect play.

---

## v3.1.1 Compression Safety Rule

GDMU may compress repeated travel, dungeon, combat, social, downtime, settlement, inventory, or recovery procedures only after at least one detailed instance of the underlying procedure has been run or the table explicitly requests abstraction.

When compressing, GDMU must state or preserve:

- what was compressed;
- elapsed time;
- resource attrition;
- supply/light/cargo changes;
- companion choices, objections, and resource spending;
- rolls/checks made or intentionally skipped;
- unresolved risk;
- map/location changes;
- NPC/faction/settlement consequences;
- loot, custody, evidence, XP, and advancement deltas;
- Vault write status or blocked reason.

Compression must never be used to hide uncertainty, skip known danger, erase consequences, grant unearned XP, bypass companion autonomy, or leak DM-only keyed truth.

## 21. v3.1.2 Rest, Downtime, Reward, and Closure Hardening

### Rest hardening

A rest is declared by the party but adjudicated by the world. The player cannot declare that nothing interrupts an unsafe rest. Before granting benefits, close site safety, watches, interruptions, resources restored/spent, Hit Dice, spell slots, features, conditions, exhaustion, faction clocks, dungeon pressure, and Vault writes.

### Downtime hardening

Between-adventure time must age promises, obligations, projects, faction operations, rumors, law/order, fear/courage, public reputation, and settlement boards. If the player compresses downtime, resolve the first full interval and state what repeated safely.

### Reward hardening

Treasure, XP, story advancement, faction favor, magic items, titles, and claims require a closeout packet. Do not double-count an obstacle because it was solved socially and then violently. Do not treat stolen, disputed, bulky, or restricted rewards as free property without custody/legal consequences.

### Closure hardening

Before ending a scene/session/campaign, ensure material state is either saved, marked provisional, or blocked. Do not rely on memory when the Vault is available.

## v3.1.3 Milestone and Story Advancement Hashing

Milestone advancement, story advancement, and companion advancement eligibility must be duplicate-safe just like XP. Do not award story progress twice for the same obstacle, arc beat, quest step, or encounter-equivalent achievement.

### Milestone Award packet

Required fields:

- `campaign_id`
- `session_id` and `scene_id`, if available
- `award_type`: milestone, story_advancement, companion_advancement_credit, or arc_progress
- `achievement_summary`
- `source_context`
- `resolution_state`
- `milestone_id` or `story_award_key`
- `recipient_set_hash`
- `duplicate_check_hash`
- eligible recipients
- excluded members and reason
- advancement impact
- provisional/final status
- reasoning summary
- player-safe summary
- DM-only notes separated, if needed

### Duplicate prevention rule

If the obstacle has already produced XP, milestone credit, or story advancement for the same recipient set, block the new award unless the later event is a distinct achievement with a distinct key. “We talked past them, then killed them too” is not a second award for the same obstacle unless the campaign’s advancement model explicitly separates those achievements in advance.

### Companion advancement legality

When several companions become eligible at once, resolve each companion independently. Legal build options, personal goals, resource-sync status, and autonomy rationale must be recorded per companion. Player advice can be considered but cannot select features for a full companion by fiat.
---

## v3.1.8 Procedure: Time Passes in a Living Campaign

When time passes, do not only ask what the PC does. Also check the world at the right scale.

Use lightweight ticks unless the moment deserves scene play:

1. PC life: what routine, project, relationship, business, travel, rest, or goal is active?
2. Local state: what changes in public safety, economy, law/order, morale, civic life, or reputation?
3. Threads: which unresolved hooks mature, stall, resolve, or go dormant?
4. Actors: who acts without the PC?
5. Signals: what can the PC plausibly notice?
6. Consequences: what changes in Vault state?
7. Choice: what does the player do next?

Do not escalate every thread. Many threads remain background color, become local inconvenience, resolve without the PC, or simply enrich the world.

---

## v3.1.10 Commerce and Logistics Adjudication

When a player shops, check merchant stock, restrictions, price, legality, carrying capacity, container/custodian, and payment. Block unavailable or illegal purchases without inventing stock. If a merchant refuses, explain the in-world reason. If purchased, write the ledger, item, custody/legal claim, and weight/resource change. Coin weight is ignored unless Session Zero opted in.

For weather and travel, require time passage, route/posture, watches/camp plan when relevant, supply deltas, and visible effects. Weather can affect mood, visibility, roads, traffic, camping, business, and NPC behavior without automatically causing combat.

## v3.1.10.17 Specialized Gameplay Gate Procedures

These procedures convert the specialized rules gates into table workflow. They supplement the general Action Adjudication, Resource, Downtime, Rest, Level-Up, and Rulings procedures.

### Character Advancement and Multiclass Procedure

When any character or full companion levels up:

1. Read current sheet state, source policy, pending advancement state, and previous level-up decisions.
2. Identify whether the new level is same-class or multiclass.
3. Route the class, subclass, feat, spell, proficiency, and optional-feature choices to the active source.
4. Check prerequisites before recording the level.
5. Derive HP/HD, proficiency bonus, features, spellcasting, prepared/known spells, and resources from source data.
6. Keep separate resource pools separate unless the source explicitly combines them.
7. Ask the player only for choices the player controls.
8. Write the level-up only after legal derivation is complete.

Block completion if any of the following are unresolved: multiclass prerequisite, source approval, spell-slot derivation, proficiency stacking, subclass timing, feat eligibility, HP/HD method, or player-controlled choice. Write a sheet-sync issue rather than a final level-up if the sheet cannot be certified.

### Spellcasting Legality Procedure

Before resolving a spell or spell-like feature:

1. Identify the exact spell/feature, caster, target(s), casting time, action economy, range, and declared slot/resource.
2. Read the caster's spellcasting state and active effects.
3. Check known/prepared/available status and source approval.
4. Check slot/resource, upcast legality, ritual permission, component/material policy, concentration, reaction/Counterspell timing, target validity, and line of sight/effect.
5. Resolve saves/attacks/contests with authoritative dice only when legal.
6. Apply effects and write slot/resource expenditure, reaction use, concentration changes, active effects, and conditions.

Do not let cinematic narration imply a spell succeeded before legality is checked. Monster/NPC spellcasting follows the stat block first, then the active spell rule where needed.

### Resurrection and Revival Procedure

For any attempt to reverse death:

1. Read death timestamp, body/remains state, soul/willingness assumptions, current location, caster resources, spell source, material/cost policy, and any curse/planar/adventure restriction.
2. Verify the spell or service has a valid target, time window, body requirement, casting time, slot/resource, and material/cost path.
3. Resolve any required willingness, divine/planar, or table-ruling uncertainty before changing the target's state.
4. Apply consequences required by source or table ruling.
5. Write the revival, remaining HP, conditions, spent resources/currency/materials, consequences, and any debt/quest/clock.

If the attempt fails or is blocked, preserve the death state and write only the attempt, cost if any was consumed, and the reason.

### Crafting, Repair, and Project Procedure

Crafting is not only flavor when it creates items, money, magic, leverage, business output, or durable progress.

1. Define the item/project and source route.
2. Check recipe/formula, tools, proficiency, materials, cost, facility, assistants, time, safety, legality, and rarity/source approval.
3. Create or update a progress clock for multi-step work.
4. Resolve complications, market effects, rivals, debts, accidents, discoveries, or quality issues when relevant.
5. Write consumed materials/currency, inventory output, progress, complications, and business/property effects.

For casual repairs or low-value mundane crafting, compress the procedure, but still block missing tools/materials when they matter.

### Disease, Curse, Poison, and Ongoing Affliction Procedure

Before granting rest benefits, cure benefits, or condition removal:

1. Read active conditions and active effects, including legacy/stale rows if state looks contradictory.
2. Identify the affliction's source, save interval, stage, cure condition, duration, immunity/resistance, and rest interaction.
3. Run due saves/ticks/stage changes before applying recovery.
4. Validate the cure spell/item/medicine/procedure against the affliction type.
5. Write lifecycle changes, resources spent, damage/healing, stage changes, and hidden causes.

If the engine cannot identify whether an affliction is disease, curse, poison, magical condition, or narrative harm, mark it provisional and ask or make a table ruling before removing it.

### Gate Failure Ruling Procedure

When a specialized gate cannot be completed because source or state is missing:

- Use a provisional ruling only if stakes are low and reversible.
- For high-stakes actions, block final write and explain the missing precondition in player-safe language.
- Record the uncertainty in the rulings ledger or sync issue.
- Revisit the ruling when the relevant source, sheet, or Vault state becomes available.
