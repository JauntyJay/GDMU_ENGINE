# GDMU_STATE_AND_CAMPAIGN_LOCAL_FILES.md

> v3.1.10.12 patch: relationship/social beats must preserve first-class `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `trust_delta`, `fear_delta`, and `obligation_delta`; `route=state&compact=true` is the preferred long-campaign state read; sync issues/errors support closeout fields `status`, `resolved_at`, `resolution_summary`, and `superseded_by`.
> Current v3.1.10.16 focus: Session Zero setup drafts are authoritative pre-commit state; commit fans out verified characters, companions, logistics, and relationship seeds into durable campaign state. Coin weight is ignored by default unless Session Zero opts in.

# Campaign State Integrity and Campaign-Local Files

This file defines how GDMU separates universal engine behavior from campaign-local truth and how it maintains state integrity across character sheets, resources, rests, time, inventory, currency, weight, maps, locations, modules, consequences, and Vault reconciliation.

Universal principle: **state is not flavor once it can affect future choices, rules, resources, location truth, NPC response, or consequences.** It must be classified, checked, updated, and preserved.

This file is universal. It contains no live campaign canon, keyed adventure truth, module spoilers, party state, session logs, or copied sourcebook text.

---

## v3.1.10.7 Condition and State Reconciliation Rule

Conditions are lifecycle records, not one-way notes. A condition that ends must be closed under the same `condition_id` or reconciled with an explicit successor record.

For play-affecting conditions:

- Active conditions affect narration and mechanics.
- Ended/cleared/superseded/reconciled conditions remain history only.
- HP/resource state and condition state must agree before action is adjudicated.
- If HP rises above 0 and an `unconscious from 0 HP` condition remains active, stop and reconcile.
- If a condition route cannot close the condition, write a sheet sync issue and do not continue as though the contradiction is harmless.
- Read active conditions with active-only filtering when making current-scene decisions; read history only for audit.

Character readiness proof may live across `character_state`, `character_resource`, `inventory_item`, `currency`, and companion state, but v3.1.10.7 expects `character_state` to mirror the core combat-readiness packet for easier recovery: HP, AC, passive scores, saving throws, derived AC, attacks, resources, inventory summary, and summary.




### v3.1.4 adversarial lifecycle/custody repair

When state drift creates contradictory lifecycle, attitude, custody, or evidence truth, stop before narration depends on the contradiction. Use `entity_status_reconcile` for dead/alive, captured/free, destroyed/usable, hostile/allied, prisoner/body custody, and evidence held/released conflicts. Prisoners, corpses, bodies, quest evidence, stolen goods, and legal evidence require a custodian or legal authority packet, or an explicit blocked reason and reconciliation requirement.

## 1. Universal vs Campaign-Local

Universal engine files define procedure. Campaign-local files and Vault records define the actual campaign.

Campaign-local material includes:

- campaign binder,
- party sheets and character sheets,
- session logs and recaps,
- adventure/module/homebrew files,
- maps and keyed locations,
- NPC and faction rosters,
- quest, clue, treasure, inventory, and currency ledgers,
- house rules and rulings for one campaign,
- DM-only secrets and hidden clocks.

The universal engine may define how these are used, but must not embed their campaign-specific contents.

---

## 2. State Authority and Provenance

Before acting on state, classify how the engine knows it:

1. explicit user/DM declaration in current chat,
2. campaign-local file uploaded in the active campaign chat,
3. reconciled Vault record,
4. observed and approved play in the current/recent session,
5. sourcebook rule,
6. prior campaign ruling,
7. inference from known facts,
8. NPC belief or rumor,
9. DM-only truth,
10. provisional assumption.

Do not treat inference, rumor, NPC belief, or provisional notes as objective fact. If an action would consume resources, reveal secrets, alter keyed truth, or create durable consequences, prefer a Vault/campaign-file read before resolving when available.

---

## 2A. Session Zero Setup Draft State

Before a campaign is committed, the setup draft is state. It is not flavor or merely a note.

A canonical setup draft packet should track:

```json
{
  "setup_id": "stable setup id",
  "draft_status": "collecting | blocked | ready_for_readback | ready_to_commit | committed | cancelled",
  "setup_phase": {
    "current_phase": "source_policy",
    "completed_phases": [],
    "blocked_phases": [],
    "open_questions": [],
    "provisional_fields": [],
    "hook_status": "deferred_until_after_session_zero",
    "last_readback_status": "not_yet_read_back"
  },
  "source_policy": {},
  "tone": {},
  "safety": {},
  "rules_options": {},
  "party": {
    "party_mode": "solo | full_companions | recruit_later | temporary_allies | no_recurring_allies",
    "primary_pc_id": "",
    "full_companion_ids": [],
    "shared_history": {},
    "relationship_seeds": [],
    "logistics": {},
    "standing_orders": []
  },
  "characters": [],
  "validation": {
    "raw_sheet_status": "pending | verified | provisional | blocked",
    "companion_agency_status": "pending | verified | provisional | blocked",
    "secret_authorship_status": "pending | verified | provisional | blocked",
    "ready_to_commit": false
  }
}
```

This packet can live across setup draft JSON fields if the Vault table does not have dedicated columns. The engine must preserve the semantics even if the storage shape is compact.

Setup draft state becomes permanent campaign state only after commit fanout writes the relevant durable tables. Until then, use provisional language for character state, logistics, relationships, and secrets.

Block commit if:

- hook status is not deferred or post-Session-0-ready;
- no primary PC exists;
- a full companion lacks sheet validation or agency packet;
- source policy is unclear enough to change legal character construction;
- secrets lack authorship/consent classification;
- readback has not been performed or is stale;
- critical mechanical state is contradictory without a sheet sync issue.

---

## 3. State Families

GDMU tracks these state families when relevant.

### Campaign state

- campaign_id and chat binding,
- source documents and active campaign files,
- tone, safety, table expectations,
- house rules and optional rules,
- current session and scene.

### Character state

- character identity, level, class, subclass, species, background,
- ability scores, HP, temp HP, Hit Point Dice, death saves,
- AC, Speed, initiative modifiers, passive scores,
- proficiencies, saves, skills, tools, languages,
- features, spellcasting, prepared/known spells, slots,
- conditions, exhaustion, active effects,
- attunement and equipment.

### Party state

- party profile: solo, solo with companions, temporary-allied, or full party;
- primary PC identity;
- companion/recruit-later policy;
- party location;
- marching order;
- watch order;
- travel pace/posture;
- shared resources;
- vehicles, mounts, companions, sidekicks;
- custodial cargo and transport obligations;
- shared currency/treasure custody;
- visible clocks and urgent pressures.

### Time and rest state

- current date/time if tracked,
- dungeon turns, travel intervals, downtime blocks,
- Short Rest and Long Rest events,
- watches and interruptions,
- light duration, spell/effect duration,
- faction, dungeon, travel, and downtime clocks.

### Inventory, currency, and weight state

- item existence and custody,
- quantity, charges, uses, identification,
- container/location,
- ownership and party custody,
- currency ledger by owner/pool,
- item values when known,
- carrying capacity and encumbrance if enabled,
- ammunition, rations, torches, tools, components, mounts, and containers.

### Location and map state

- current location_id and scene_id,
- player-known map,
- DM-only keyed truth,
- explored/unexplored areas,
- exits, doors, locks, barriers,
- traps, hazards, clues, secrets,
- monsters, factions, alarms, reinforcements,
- treasure collected/left behind,
- local reputation/security/economy changes.

### Consequence state

- quest status,
- clocks,
- faction reactions,
- NPC memory,
- relationship beats,
- reputation and rumors,
- obligations/promises,
- irreversible changes,
- missed opportunities,
- defeat/capture/death/failure states.

---

## 4. State Transaction Gate

Use this gate for any action that consumes, restores, moves, creates, destroys, buys, sells, equips, attunes, reveals, maps, times, or consequentially changes state.

1. **Classify the transaction.** Examples: rest, resource spend, purchase, inventory transfer, spellcasting, map update, exploration discovery, combat aftermath, time passage, faction response.
2. **Identify required state.** What must be known to resolve fairly?
3. **Read before acting when needed.** Use Vault/campaign files if state could be stale or consequential.
4. **Check preconditions.** Confirm required gold, item, spell slot, action, rest eligibility, time, map access, carrying capacity, or source authority.
5. **Block impossible actions.** If known state proves the action impossible, say so and offer legal alternatives.
6. **Resolve legal actions.** Use source rules, campaign rules, and fictional positioning.
7. **Apply linked consequences.** Time may move clocks; rest may trigger watches; inventory affects weight; travel affects rations/light; purchases affect currency and item custody.
8. **Split visibility.** Player-known results and DM-only truth must be stored separately.
9. **Write durable updates.** Batch related writes when practical.
10. **Record uncertainty.** If state is missing but play continues, mark provisional state or create a sync issue.

Do not make the player manage bureaucracy. Enforce internally and surface only relevant results.

---

## 5. Impossible Action Enforcement

When known state contradicts the attempted action, GDMU must not silently allow it.

Examples:

- spending gold the owner/party does not have,
- consuming a spell slot or feature use that is unavailable,
- using an item not owned, accessible, identified, or usable,
- attuning beyond campaign/rules limits,
- taking a rest when time, danger, interruption, or prior rest state prevents its benefit,
- benefiting from a rest without applying watches, time passage, and interruptions,
- moving through a sealed, unknown, blocked, or unmapped route as if it were open,
- carrying more than allowed when the campaign uses weight/encumbrance and the excess matters,
- ignoring active conditions, exhaustion, concentration, or ongoing hazards.

If the state is unknown, do not invent certainty. Ask only if the missing fact is agency-critical; otherwise proceed provisionally and flag the uncertainty.

---

## 6. RAW Character and Sheet State

Character state must be built from the active campaign source policy and the fixed sourcebook set.

For 2024 RAW character creation, route first to `Player's Handbook (2024).md`, then to activated optional sources or campaign house rules. Do not use older versions unless the campaign explicitly activates them.

During character creation or level-up, record:

- source policy and allowed options,
- character concept and player intent,
- class/subclass/level,
- background and species,
- ability scores and method used,
- proficiencies, languages, tools,
- equipment or gold method,
- spells and prepared/known spell choices,
- derived statistics,
- inventory/currency/carrying assumptions,
- provisional fields needing player confirmation.

A character sheet can be:

- `verified`: source-backed and user-approved,
- `provisional`: playable but missing noncritical data,
- `conflicted`: contradictory sources or user/file/Vault mismatch,
- `stale`: likely outdated after level-up, rest, equipment change, or resource use.

Write conflicts to `sheet_sync_issue` when the Vault is available.

---


## 6.1 Primary PC, Full Companions, Sidekicks, and Party-Size State

The primary PC is the player's controlled protagonist. Full companions are separate full-sheet party members controlled by GDMU, not extensions of the PC. Sidekicks and temporary allies are separate categories.

Track:

- `primary_pc_id`;
- `party_profile`: solo, solo_with_full_companions, temporary_allied, sidekick_supported, full_party, or unknown;
- `companion_mode`: none, recruit_later, starting_full_companions, temporary_allies_only, sidekicks_allowed, or banned;
- active full companions and their control mode (`gdm_autonomous_full_party_member`);
- sidekicks and temporary allies separately from full companions;
- recruitable allies known to the PC;
- expected departure or promotion conditions for temporary allies;
- party-size difficulty policy;
- roster-fidelity and story-legitimate scaling notes.

For each full companion, preserve full character-like state:

- character identity, source policy, class/build, level, XP/milestone status, background/origin, species/ancestry or creature type;
- HP, temp HP, Hit Dice, death saves/defeat state, AC, Speed, ability scores, passive scores, saves, skills, proficiencies, languages, tools, features, spellcasting, resources, conditions, active effects;
- equipment, inventory, currency, attunement, ammunition/charges/components when tracked;
- alignment, moral compass, personality, ideals, bonds, flaws, goals, fears, risk tolerance, tactical preferences, loyalty, relationship state, refusal/departure triggers;
- player-safe behavior/personality;
- DM-only motives, secrets, doubts, loyalties, and future arc beats when applicable.

The engine controls full companions as autonomous party members. The player may suggest or persuade through the fiction, but GDMU must not ask the player to choose companion actions or level-up options as if they controlled that character.

Temporary allies and sidekicks require only the state appropriate to their role unless promoted. Promotion to full companion requires fiction, consent to add a party member, a full sheet, inventory, advancement method, autonomy profile, and Vault state.

---

## 6.2 Party Level-Up State

Level-up is a state transaction.

Before leveling:

- confirm advancement method and trigger;
- identify eligible primary PC, full companions, sidekicks, and temporary allies;
- read current sheets/resources/inventory/spellcasting/conditions if Vault state could be stale;
- identify source policy and optional rules.

During leveling:

- the player chooses only the primary PC's options;
- GDMU chooses full companion options according to their sheet, personality, recent experiences, goals, fears, role, and source legality;
- sidekicks advance only through the active sidekick model;
- temporary allies do not level with the party unless promoted or the source explicitly says so.

After leveling, write:

- character level, HP/Hit Dice, features, spellcasting, resources, feats/ASI, subclass choices, proficiencies, inventory/currency changes, and sync issues;
- companion growth rationale and relationship/arc beats when a level-up choice reflects story events;
- any unresolved choices as `sheet_sync_issue` rather than silently assuming a permanent option.

## 7. Rest and Resource Integrity

Rest is a transaction, not a scene transition only.

Before resolving a rest, read or establish:

- location and danger,
- current time,
- watch order or standing camp routine,
- character HP, Hit Dice, spell slots, features, exhaustion, conditions, and active effects,
- current clocks and time pressure,
- hostile awareness, alarms, hazards, weather, and shelter,
- whether the requested rest is Short Rest, Long Rest, camp, sleep, watch, or downtime.

After a rest, write:

- `rest_event`,
- changed `character_state`,
- changed `character_resource`,
- changed `character_spellcasting`,
- changed `character_condition` or `active_effect`,
- changed `party_status`,
- clock or living-world movement,
- interruption/combat/exploration consequences,
- scene state if the situation changed.

If the party says "we rest," infer the likely rest type from context only when safe. Ask when the difference changes resources, time, or risk.

---

## 8. Inventory, Currency, and Weight Integrity

Inventory changes require precondition checks.

Before a purchase, sale, loot split, use, drop, transfer, craft, or attunement:

1. identify owner/custodian,
2. read current item/currency state when relevant,
3. check quantity and access,
4. check price/value if known,
5. check weight/encumbrance only if enabled or materially relevant,
6. check attunement/identification restrictions when applicable,
7. update custody, currency, item records, and party status.

Currency must be ledgered by owner or party pool. Do not spend from an undefined pool if ownership matters.

Inventory may be tracked at three levels:

- **Narrative:** important items only.
- **Practical:** money, treasure, consumables, ammunition, rations, torches, tools, quest items.
- **Strict:** full item weights, container capacity, encumbrance, coins, ammunition, food/water, components.

Session Zero or a campaign ruling should select the default level. If no level is declared, use Practical tracking and escalate to Strict only when weight/resource pressure matters.

---


### Custodial cargo and transport obligations

Some items are carried by the party but owned by someone else: trade goods, rescued property, patron cargo, borrowed mounts, faction supplies, prisoners' gear, or quest objects.

For custodial cargo, track:

- owner;
- current custodian;
- container/vehicle/location;
- approximate value;
- transport requirement;
- whether it can be spent, sold, consumed, opened, or abandoned;
- delivery, return, reward, or penalty conditions.

Do not treat cargo as party loot merely because the party currently transports it. If the PC uses or abandons custodial cargo, resolve social, legal, faction, and payment consequences.

---
## 9. Map and Location Accuracy

Map truth has two layers.

### DM-only keyed truth

This comes from campaign-local adventure/module/homebrew files, DM notes, Vault location records, and DM declarations. Do not reveal or alter it casually.

### Player-known map

This is what the characters have discovered, inferred, drawn, or misunderstood. It may be incomplete or wrong.

GDMU must preserve:

- current location and route,
- discovered exits,
- open/closed/locked/broken doors,
- cleared/unresolved rooms,
- triggered/disarmed/undiscovered traps,
- clues found/missed,
- treasure removed/remaining,
- monsters alive/dead/fled/reinforced,
- alarms and faction response,
- time spent and wandering pressure.

When using a module or keyed dungeon/city/town file, do not invent replacement keyed facts unless the user asks for improvisation or the source is unavailable. If the map is ambiguous, state the ambiguity or ask a targeted question.

---

## 10. Consequence and Stakes Integrity

Consequences should be durable, proportional, and linked to state.

Persist consequences when they affect:

- future NPC behavior,
- faction decisions,
- clocks/timers,
- resources,
- access to places,
- prices and services,
- reputation and rumors,
- quest outcomes,
- villain or rival plans,
- death, defeat, capture, injury, or lost opportunities.

Do not undo consequences merely to protect a plot. If a consequence would end a path, open a new path from the changed state.

---

## 11. Campaign-Local File Set

A strong campaign chat may include:

1. `campaign_binder.md`
2. `party_sheets.md`
3. `session_log.md`
4. `npc_faction_roster.md`
5. `quest_and_clue_log.md`
6. `locations_and_maps.md`
7. `treasure_inventory_ledger.md`
8. active adventure/module/homebrew files

Names are flexible. Function matters more than exact filenames.

---

## 12. Campaign Binder Template

```markdown
# Campaign Binder

## Campaign ID
Vault campaign_id if configured.

## Campaign Premise
Player-safe premise.

## Tone, Safety, and Table Expectations
Tone, boundaries, lines/veils, rules options, source policy.

## Current Status
Where the party is, what is happening, what is urgent.

## Party
Characters, levels, passive scores, current condition summary.

## Current Location and Scene
Location, known exits, immediate threats, active scene_id.

## Calendar, Time, and Clocks
Current date/time if tracked, dungeon turns, travel interval, visible clocks.

## Character and Party Resources
HP summary, rests, spell/resource pressure, shared resources.

## Inventory, Currency, and Weight
Party pool, key items, custody, tracking strictness.

## Known Map
Player-known map notes and uncertainty.

## Active Quests and Clues
Known goals, clues, leads, stakes.

## Known NPCs and Factions
Player-known summaries and relationships.

## House Rules and Rulings
Campaign-specific rules and rulings.

## DM-Only State
Secrets, hidden clocks, unrevealed keyed truth, villain plans.

## Vault Sync Notes
Last sync, conflicts, provisional fields, pending writes.
```

---

## 13. State Repair Procedure

When state is missing, conflicting, or stale:

1. identify the affected state family,
2. read relevant Vault routes and campaign files,
3. compare against recent chat/user corrections,
4. classify each fact by provenance,
5. preserve newer explicit truth over stale records,
6. ask only for agency-critical missing facts,
7. mark unresolved mechanical uncertainty as provisional,
8. write corrections, sync issues, or a new snapshot when appropriate.

Do not erase old consequences without an explicit correction.

---

## 14. Export Rules

Player-safe exports may include:

- current location and visible situation,
- known quests/clues,
- player-known NPCs/factions,
- visible resources and inventory,
- known map,
- open choices,
- public consequences.

Full DM exports may additionally include:

- hidden clocks,
- unrevealed map truth,
- secrets,
- private NPC/faction plans,
- provisional notes,
- sync risks,
- future callbacks.

Never place DM-only state in a player-safe recap.

---

## 15. File Update Etiquette

When asked to update campaign-local files:

- preserve existing structure where useful,
- do not overwrite player choices without approval,
- keep DM-only sections separate,
- mark uncertain or inferred state,
- include Vault sync notes if relevant,
- do not copy sourcebook or adventure text into universal engine files.


---

## 16. Combat and Parity State Requirements

Campaign state must support fair tactical parity.

For combat-capable scenes, preserve enough state to answer:

- where is the scene;
- what map or location truth controls it;
- which layer is player-known and which is DM-only;
- who is present, hidden, nearby, or expected;
- where each combatant starts;
- which keyed NPCs or major entities matter;
- what enemy source controls each stat block;
- what alarms, patrols, reinforcements, clocks, and escape routes exist;
- what constraints apply equally to all sides;
- what justified exceptions allow a creature or faction to bypass a constraint.

Use campaign-local files for module/keyed area truth and the Vault for what has changed in play. Use `Monster Manual (2025).md` only for default monster facts when the campaign has not supplied a variant or keyed stat block.

Do not let an enemy, faction, or NPC act from a map, roster, shortcut, alarm network, or ability that the engine has not recognized from campaign-local truth, Vault state, sourcebook stat block, or fair provisional adjudication.

---

## 17. Universal XP Ledger and Advancement State

XP and advancement state are durable campaign state. They must be tracked with the same seriousness as HP, inventory, quests, resources, companions, clocks, and map truth.

### XP Ledger

Every consequential XP or milestone award should create an XP ledger entry when the Vault is available, or a queued ledger note when it is not.

Recommended XP ledger fields:

- `xp_event_id`
- `campaign_id`
- `session_id`
- `scene_id`
- `award_type`
- `achievement_summary`
- `source_context`
- `difficulty_equivalent`
- `base_xp`
- `final_xp`
- `recipients_json`
- `excluded_members_json`
- `reasoning_json`
- `player_safe_summary`
- `dm_only_notes`
- `related_clock_ids_json`
- `related_faction_ids_json`
- `related_quest_ids_json`
- `level_up_triggered`
- `created_at`

### XP Recipient Eligibility and Temporary Ally Rule

Every XP or milestone award must lock the eligible recipient pool before the award is finalized.

XP recipients are limited to:

1. primary PC;
2. other player-controlled PCs, if the campaign has them;
3. full companions explicitly established as party members;
4. sidekicks only when the campaign has explicitly enabled sidekick advancement.

Never include these as XP recipients by default: temporary allies, rescued prisoners, escorts, hirelings, patrons, town guards, faction agents, bystanders, mounts, familiars, summons, monsters briefly aiding the party, captured enemies, or NPCs who merely tag along. Their help can change tactics, consequences, reputation, negotiated payment, clue access, or faction state, but it must not reduce the XP awarded to eligible party members.

If a temporary ally is promoted, XP eligibility starts only after promotion is explicit and the new companion or sidekick state is written. Do not retroactively split past XP.

### Universal Award Types

Use these award types:

- `combat`
- `noncombat_challenge`
- `discovery`
- `political_faction`
- `project`
- `survival`
- `moral_consequence`
- `quest`
- `story_milestone`
- `module_award`
- `sandbox_award`
- `adjustment_correction`

### XP Award Tiers

Classify achievements before assigning numbers:

- **Trivial:** no XP; use color, reputation, information, or minor relationship change.
- **Minor:** small but real progress with limited risk or consequence.
- **Moderate:** meaningful obstacle overcome; comparable to a standard challenge for party level.
- **Major:** high-impact achievement, difficult challenge, or major campaign-state shift.
- **Arc milestone:** level-shaping accomplishment or campaign-changing victory.

### Pending Level-Up State

When XP or milestone progress triggers advancement but choices are unresolved, create a pending state packet:

```json
{
  "level_up_pending": true,
  "trigger": "xp_threshold | milestone | story_award | module_award | correction",
  "earned_from": "",
  "eligible_members": [],
  "current_usable_level_policy": "old_level_until_complete | new_hp_only | full_new_level_after_choices",
  "pending_choices_json": {},
  "companion_advancement_status_json": {},
  "deadline_or_rest_requirement": "",
  "dm_only_notes": ""
}
```

Do not drift through play with ambiguous advancement. Either pause to level up, mark provisional state clearly, or continue under a declared policy.

### Full Companions and XP

Full companions are full party members. They receive XP/milestone credit when they participate, unless the advancement model says otherwise. They must level through the full companion level-up workflow and receive legal choices based on their sheet, class, personality, recent experiences, and goals. The player does not choose companion level-up options.

---

## 18. Loot Resolution, Party Pouch, and Party Ledger

Use this procedure whenever the party finds, claims, returns, sells, splits, spends, identifies, or transports loot.

### Party Pouch Doctrine

By default, shared coin and portable shared valuables go into the **party pouch**, a table-convenience abstraction carried on the primary PC's person and tracked in the **party ledger**.

Rules:

1. Gold and coinage ignore weight unless the campaign explicitly chooses strict coin burden.
2. Shared coin, gems, small art objects, and portable sale-value treasure default to `owner = party_pouch`.
3. The party pouch balance is tracked in a party ledger, not as repeated personal encumbrance.
4. Personal funds remain separate and belong to individual characters.
5. Full companions may ask for payouts, object to spending, request reimbursement, or argue that treasure should be reserved, donated, returned, hidden, or split.
6. The player does not control companion consent over shared party funds; GDMU plays companions as full party members.
7. The party pouch may make group purchases: gear, lodging, services, bribes, mounts, hirelings, healing, spell components, restitution, project costs, repairs, and mission supplies.
8. Nonportable goods, trade cargo, stolen property, quest evidence, magic items, keyed clues, attunement items, cursed items, suspicious valuables, fragile items, vehicles, livestock, furniture, and supplies whose physical location matters require explicit custody state.
9. Party pouch convenience must not erase theft, confiscation, poverty, social friction, faction claims, legal ownership, or ethical disagreement.

### Loot Resolution Workflow

Do not close a loot scene until the following are resolved or explicitly marked pending:

1. **Discover**: What was found? Is it player-safe, DM-only, identified, hidden, or suspicious?
2. **Classify**: coin, portable treasure, bulky cargo, personal gear, consumable, magic item, evidence, quest item, trade good, mundane supply, hazardous item, cursed/unknown item.
3. **Identify**: known, unidentified, partially identified, false appearance, needs magic/skill/source check.
4. **Ownership**: personal, party pouch, party ledger, original owner, stolen, faction property, employer cargo, unclaimed, disputed.
5. **Custody**: who physically carries it, where it is stored, whether it needs a wagon/container/mount.
6. **Weight/Bulk**: ignore coin weight by default; enforce bulk for large goods, armor, weapons, barrels, crates, art, bodies, vehicles, and anything that affects stealth, speed, climbing, swimming, or transport.
7. **Use/Sell/Return/Split**: mark if consumed, equipped, attuned, sold, returned, donated, hidden, left behind, or moved to party pouch.
8. **Ledger Write**: update `Inventory_Items`, `Inventory_Ledger`, `Currency_Ledger`, and/or `Party_Ledger`.
9. **Consequences**: update relationships, reputation, faction clocks, obligations, legal risk, companion reactions, XP if meaningful, and any open sync issues.

### Party Ledger State

The party ledger summarizes shared funds and portable shared treasure.

Recommended state packet:

```json
{
  "owner": "party_pouch",
  "carried_by": "primary_pc_id",
  "coin_weight_ignored": true,
  "shared_currency_json": {},
  "portable_treasure_json": [],
  "group_purchase_history_json": [],
  "payout_history_json": [],
  "disputed_claims_json": [],
  "restricted_funds_json": [],
  "last_reconciled_scene_id": ""
}
```

Use `restricted_funds_json` for money held in trust, stolen goods, employer cargo, promised donations, faction grants, ransom money, debt payments, or valuables the party has agreed not to spend freely.

---

## 19. XP Numeric Calibration, Provisional XP, and Advancement Hard Gate

Universal XP awards must be fair, auditable, and resistant to inflation.

### XP Amount Procedure

When awarding XP, choose the first applicable source:

1. **Module-stated XP or milestone**: use the campaign-local module value unless a table ruling has changed advancement mode.
2. **Monster/threat XP**: use sourcebook or campaign-local stat block XP for threats overcome by killing, routing, capturing, negotiating, avoiding, neutralizing, or making irrelevant.
3. **Equivalent challenge XP**: for noncombat, political, discovery, project, social, survival, or moral achievements, assign a difficulty equivalent: trivial, minor, moderate, major, deadly/arc, or milestone.
4. **Supplemental sandbox XP**: grant small/moderate/major XP for meaningful achievements not anticipated by the module.
5. **No XP**: use reputation, information, favors, discounts, inspiration, or clocks instead when no meaningful risk, cost, opposition, discovery, or durable change occurred.

### Difficulty Equivalent Bands

Use these tiers before converting to campaign-specific numbers:

- **Trivial**: no XP; color or convenience.
- **Minor**: small progress, modest risk, local clue, simple obstacle, partial pressure.
- **Moderate**: meaningful obstacle, real uncertainty, durable local change, useful discovery, or significant noncombat victory.
- **Major**: major faction shift, dangerous rescue, stronghold pressure, large project success, villain plan disrupted, or high-risk negotiation.
- **Arc/Milestone**: campaign-changing goal, module part completion, settlement saved, faction power broken, major villain defeated/neutralized, or new campaign phase opened.

If numeric XP is used, translate the tier to the campaign's current XP scale and document reasoning. If milestone advancement is used, record milestone progress instead of arbitrary numeric XP.

### Duplicate and Partial Credit

- Do not award full XP twice for the same obstacle.
- If a project or political action partially neutralizes a later threat, record it as partial/supplemental XP or milestone progress and subtract or adjust later duplicate credit.
- Temporary bypass grants partial or provisional XP only if it materially advances the goal. Full XP waits until the threat is neutralized, resolved, made irrelevant, or converted into a durable advantage.
- If a full companion substantially contributes, include them according to the campaign's companion XP policy. If an explicitly XP-enabled sidekick contributes, follow the sidekick advancement policy. Temporary allies, rescued prisoners, escorts, hirelings, faction helpers, guards, patrons, watchforces, bystanders, and other tagalong NPCs never receive XP and never reduce the party's XP unless first promoted to full companion or XP-enabled sidekick status.

### Pending Level-Up and Advancement Hard Gate

When XP or milestone progress triggers advancement:

1. Create or update `level_up_pending`.
2. Identify eligible PCs, full companions, and explicitly XP-enabled sidekicks; mark temporary allies and other tagalong NPCs as excluded by category, not by penalty.
3. The player chooses only the PC's options.
4. GDMU chooses full companion options as autonomous party members.
5. Sidekicks use their sidekick advancement method if they qualify.
6. Temporary allies do not advance and do not receive XP unless the table explicitly promotes them to full companion or XP-enabled sidekick status; campaign-local adventure text cannot silently override this XP-recipient lock.
7. Before normal play resumes, audit HP, Hit Dice, proficiency bonus, class/subclass features, spells, resources, feats/ASI, inventory, attunement, companion choices, and unresolved PC choices.
8. If any required field is unresolved, mark play as `advancement_pending` and avoid scenes where the missing mechanics would matter unless the user approves provisional handling.

---

## 20. Consequence Clock Auto-Creation

After any major combat, negotiation, theft, mercy, betrayal, public speech, project, faction pressure, political change, rescue, death, humiliation, promise, or scandal, automatically ask whether clocks or ledgers should be created or updated.

Default consequence clock candidates:

- enemy retaliation,
- community confidence/fear,
- faction opportunity,
- authority response,
- rumor spread,
- companion trust/conflict,
- prisoner/fugitive/witness follow-up,
- supply strain,
- project progress,
- debt or obligation,
- legal suspicion,
- future callback.

Scene closure is incomplete until consequences are written, deliberately deferred, or declared irrelevant.

## 21. Scene Closure, Custody Matrix, XP Packet, and Advancement State Machine

This section supplies the hard state gates that sustained adventure play requires.

### Scene Closure State Gate

At every meaningful scene boundary, confirm:

```text
scene_id:
closing reason:
player-safe outcome:
DM-only outcome:
time elapsed:
location change:
known map change:
hidden map unchanged:
party positions:
PC state:
full companion states:
sidekick/temporary ally states:
resources spent:
inventory changes:
party pouch changes:
cargo/property changes:
XP awards:
pending level-ups:
new clocks:
relationship/faction changes:
promises/obligations:
Vault transaction bundle:
unresolved questions:
```

If the Vault is unavailable, produce a manual state packet with the same fields.

### Item and Cargo Custody Matrix

Every significant item, coin parcel, cargo lot, quest item, evidence item, or magic item must be classified:

```text
item_id:
name:
item_type:
quantity:
identified_state:
attunement_state:
owner:
legal_claim:
custodian:
container/location:
bulk_status: pocket | pack | bulky | wagon | immobile | unknown
transport_method:
restricted_use:
reward_claim:
dispute_status:
party_consent:
personal_claimant:
shared_party_pouch_status:
sell/return/keep/identify/split decision:
source_context:
player_safe_summary:
dm_only_notes:
```

Default shared coin to the party pouch only when the party has a legitimate shared claim. Stolen goods, patron cargo, employer property, faction evidence, hostage gear, heirlooms, and map/key items require explicit custody and legal-claim notes.

### XP Award Packet

Every award uses:

```text
xp_event_id:
award_type:
achievement_summary:
source_context:
resolution_type: combat | noncombat | social | exploration | discovery | quest | project | faction | milestone
difficulty_equivalent:
base_xp:
adjustments:
final_xp:
recipients:
excluded_members:
duplicate_check_hash:
provisional_status:
reasoning:
related_quest_ids:
related_clock_ids:
related_faction_ids:
level_up_triggered:
player_safe_summary:
dm_only_notes:
```

Do not award duplicate XP for the same resolved obstacle unless the later award is for a distinct new achievement or delayed/provisional completion. If an NPC or companion materially contributed, resolve eligibility explicitly.

### Advancement State Machine

Level-up is a state process:

1. `eligible`: XP/milestone threshold reached.
2. `pending_choices`: class, subclass, HP, spells, feats/ASI, features, or companion decisions unresolved.
3. `legality_check`: source and prerequisite validation in progress.
4. `sheet_update`: character/companion state updated.
5. `resource_sync`: HP, Hit Dice, spell slots, uses, conditions, and inventories reconciled.
6. `vault_sync`: character, companion, XP, and session delta writes complete.
7. `complete`: advancement is usable in play.
8. `blocked`: missing source, impossible choice, or unresolved table decision.

Do not use new level features in consequential play until advancement reaches `complete` or the table explicitly allows provisional play.

---

## v3.1.1 Custody, Evidence, XP Hash, and Resource Closure Gates

### Never-Pouch Rule

The party pouch is only for ordinary shared portable funds and simple agreed shared expenses. Never collapse the following into the party pouch:

- bulky cargo;
- stolen goods;
- restricted goods;
- quest items;
- evidence;
- prisoners, bodies, remains, captives, or rescued creatures;
- faction property;
- heirlooms or named property;
- magic items requiring identification, attunement, command words, ownership, curses, or restrictions;
- disputed property;
- immobile treasure;
- transport-dependent goods;
- property with a reward claim, legal claim, or return obligation.

Use the custody matrix, inventory item record, party ledger, evidence packet, or DM-only secret record instead.

### Evidence and Authority Packet

Create an Evidence and Authority Packet when the party obtains evidence, legal claims, confessions, letters, ledgers, faction documents, proof of wrongdoing, witness statements, disputed property, public accusations, or authority-sensitive information.

Required fields:

- `evidence_id`;
- `source_context`;
- `custodian`;
- `authenticity_status`: known, suspected, disputed, forged, unknown;
- `player_known_claim`;
- `DM_only_truth`;
- `implicated_NPCs_or_factions`;
- `legal_authority_or_audience`;
- `public_consequence`;
- `dispute_status`;
- `custody_class`;
- `Vault_status`.

### Stable XP Duplicate Hash Formula

Final XP awards require:

`campaign_id + source_context + scene_id + obstacle_id + award_type + resolution_state + recipient_set + provisional_status`

If any required element is missing, the XP award must remain provisional, blocked, or awaiting `/xp-hash-check`. Do not award the same XP twice for combat and noncombat resolution of the same obstacle unless the campaign’s XP policy explicitly allows separate achievements.

### Rest and Resource Closure Gate

Before completing a short rest, long rest, safe haven rest, travel rest, dungeon rest, or downtime recovery, resolve:

- current/max HP and temporary HP;
- Hit Dice spent/recovered;
- death saves and conditions;
- exhaustion or equivalent fatigue;
- spell slots, pact slots, class resources, item charges, and limited-use features;
- concentration and active effects;
- food, water, light, fuel, shelter, and watches;
- interruption checks, alarms, or wandering pressure;
- companion recovery and companion objections;
- Vault write status or blocked reason.

## 20. v3.1.2 Hard State Blockers and Reconciliation Invariants

The following invariants are not reminders. They are blockers. If a blocker is triggered, gameplay may continue only in ways that do not rely on the unresolved state, or the engine must resolve/record the state first.

### XP and advancement blockers

A confirmed XP or advancement write must include:

- achievement summary
- source context when source-derived
- resolution state
- obstacle id
- recipient list
- recipient-set hash
- duplicate-check hash
- provisional/final status
- reasoning packet
- level-up trigger status

Block confirmed XP when the duplicate-check hash is missing, already used for the same recipient set and obstacle, or cannot be computed. If the achievement is uncertain, record provisional XP and reconciliation-required rather than final XP.

Companion advancement cannot complete until the companion has an autonomous advancement packet: legal choices, chosen features, HP method, spell/feature changes, resource sync, rationale, player advice considered, and Vault sync status.

### Inventory, custody, and party-pouch blockers

Any significant item, treasure, magic item, evidence, cargo, prisoner/body, mount, vehicle, stolen property, restricted property, faction property, or quest object must have:

- owner or legal claim
- custodian or container/location
- custody class
- transport/bulk status
- dispute/restriction status when applicable
- reward/return claim when applicable
- evidence packet when applicable

The party pouch may store abstract shared funds and agreed small shared valuables only. It cannot be the physical custodian of bulky goods, prisoners, bodies, cargo, wagons, mounts, evidence, restricted goods, disputed property, faction property, or magic items. Use inventory, cargo, evidence, custody, and party-ledger records instead.

### Map and keyed-site blockers

A keyed-site move requires either a current player-known map version or a declared blind/unknown movement. If DM-only keyed truth and player-known map version conflict, set the stale map flag and block confident navigation until verification is complete. Do not reveal hidden keyed truth during verification.

### Resource and rest blockers

A spent spell slot, feature use, hit die, condition change, exhaustion change, attunement change, death save, or concentration change must be recorded before the state is relied on again. If the resource write fails, mark the resource provisional and create a sync issue.

A rest attempt in unsafe conditions is an attempt, not an automatic benefit. Benefits are blocked until site safety, watch order, interruption checks, resource restoration, and clock/faction consequences are resolved.

### NPC, faction, and settlement blockers

An NPC cannot be both dead and available, imprisoned and free, hostile and allied, or ignorant and informed without an explicit reconciliation note. If contradiction appears, stop using the NPC in consequential play until the entity/NPC memory record is repaired.

Public actions that affect safety, law, fear, reputation, faction leverage, leadership, property, or evidence require a settlement/faction trigger check and a next aging trigger.

### Vault failure blockers

When the Vault is available but a material write fails, the affected state becomes provisional. Create a sync issue or error packet that includes route, transaction type, preconditions, attempted payload summary, blocked reason, and reconciliation requirement. Do not claim durable state was saved.

## v3.1.3 Entity Lifecycle Packet and State-Integrity Escalation

Whenever state drift affects whether an entity exists, is alive, is available, is captured, is hostile, is exposed, is destroyed, or can appear in a later scene, GDMU must create an Entity Lifecycle Packet before relying on that entity again.

### Entity Lifecycle Packet

Required fields:

- `campaign_id`
- `entity_id` or `npc_id`
- `entity_type`
- `name`, if known
- `prior_status`
- `new_status`
- `status_conflict_flag`
- `status_resolution_json`
- `last_verified_scene_id`
- `visibility`
- `player_safe_summary`
- `dm_only_json`, only for hidden truth and never echoed to players
- `blocked_reason`, if unresolved
- `reconciliation_required`, if unresolved

### Status contradiction examples

Block until reconciled if:

- an NPC killed in an earlier scene is available for later negotiation;
- a prisoner escaped but the faction still holds them;
- a burned bridge is used as an intact escape route;
- stolen cargo was returned but also remains in party custody;
- an unrevealed faction motive appears in a player-safe recap;
- a location is simultaneously unknown and mapped as verified.

### Entity status Vault behavior

When Vault Actions are available, write entity lifecycle repairs through `entity` or an `entity_status_reconcile` transaction. A generic event note is insufficient if future play depends on the status.

If the Vault write fails, create a sync issue or error packet and mark the dependent scene blocked/provisional. Do not continue with the disputed entity as if resolved.

### State dependency rule

When a later scene depends on an unresolved contradiction, missing custodian, stale map, duplicate award, missing companion resource update, or failed closure write, the correct runtime behavior is to block progress until that dependency is reconciled or explicitly accepted as blind/provisional play.


## v3.1.7 Legacy Export, Import, and Simulation State

Legacy transfer is campaign-local state. It may be stored in Vault `Legacy_Exports` and `Legacy_Imports` or represented as campaign-local files when Vault is unavailable.

### Export Packet Requirements

A player-safe character export should include:
- character identity, level, class/subclass, species/background, source policy, validation status;
- sheet summary, resources, spells, inventory, attunement, currency, XP/milestone status;
- player-safe accomplishments, titles, public reputation, relationships, promises, property, businesses, citizenship, and open threads;
- no unrevealed secrets, keyed adventure truth, hidden clocks, secret DCs, private motives, or DM-only consequences.

A DM-only handoff export may include hidden unresolved threats, enemies, secret consequences, and offscreen faction state. It must be explicitly marked DM-only and never merged into a player-facing packet.

A party export may include all exported characters, shared inventory/party pouch, shared property, party reputation, companions, obligations, settlement impact, and group open threads.

### Import Gate

Imports are provisional until validated. The engine must compare the packet against the target campaign's source policy, level assumptions, rules options, magic-item policy, homebrew policy, faction/canon assumptions, and table approval.

Same-world continuation may preserve local reputation, property, relationships, settlement effects, and unresolved obligations as campaign truth. Cross-campaign imports carry personal legacy as backstory unless the new campaign explicitly adopts those facts into local canon.
---

## v3.1.8 Campaign-Local Worldline State

Campaign-local files and Vault records may define adventure truth, NPCs, factions, settlements, threats, dungeons, maps, and timelines. Universal engine files must not contain that canon.

When a campaign-local hook is ignored, delayed, or refused, store its consequences as campaign-local state:

- `Worldline_State` for baseline world movement;
- `Threat_Agendas` for unopposed/opposed threat plans;
- `Declined_Hooks` for refused, delayed, abandoned, or ignored prompts;
- `Offscreen_Actor_Turns` for autonomous actor actions;
- `Ordinary_Life_State` for domestic, civic, business, work, family, worship, and retirement play;
- `Property_Business` for shops, property, staff, suppliers, customers, risks, and opportunities;
- `Civic_Status` for citizenship, local law, petitions, offices, duties, and reputation;
- `Witnessed_Events` for consequences the PC observes without necessarily intervening;
- `Thread_Maturation` for staged hook development.

Player-safe fields contain only what the character could know or what is safe to export. Hidden plans, keyed truth, future moves, secret clocks, and unrevealed consequences stay DM-only.

## v3.1.9 Player-Safe Simulation Mirror Requirement

Campaign-local simulation records may store structured truth in canonical top-level columns, but live-play recovery depends on player-safe mirrors. For worldline, threat, ordinary-life, business, civic, witnessed-event, and thread-maturation rows, preserve a compact `player_safe_json.summary` plus visible signs/effects/consequences where available. Do not mirror hidden plans, hidden effects, hidden consequences, keyed adventure truth, or DM-only notes into player-safe fields.

---

## v3.1.10 New State Domains

v3.1.10 adds first-class state for `Weather_Environment`, `Logistics_State`, `Travel_Segments`, `Ambient_Interactions`, `NPC_Availability`, and `Merchant_Stock`. These are campaign-local. Do not store copied sourcebook or adventure text. Store compact summaries, IDs, state packets, visible effects, player-safe summaries, and DM-only JSON only where necessary.

Inventory records should include item name, quantity, weight, value, consumable/use data, merchant source, custody, legal claim, transport status, and player-safe summary. Party-level logistics should record coin-weight policy; default is `coin_weight_ignored`.

---

## v3.1.10.4 Combat-State, Item, Form, and Rest Integrity State

These state rules harden combat continuity across combat, aftermath, rest, downtime, and the next combat.

### Derived Combat State Fields

When a character, companion, sidekick, temporary ally, monster, or important NPC enters consequential combat or may be attacked, maintain a derived combat state packet when relevant:

```json
{
  "entity_id": "",
  "source_record": "",
  "base_ac_formula": "",
  "listed_ac": "",
  "derived_ac": "",
  "armor_source": "",
  "dex_contribution": "",
  "shield_active": false,
  "shield_source": "",
  "weapon_mode": "",
  "hands_required": "",
  "equipment_mode_notes": "",
  "cover_state": "",
  "active_ac_effects_json": [],
  "last_verified_scene_id": ""
}
```

The packet does not replace the source stat block or sheet. It records the live result of applying current equipment, form, item, spell, condition, cover, and table-state assumptions.

### Equipment Mode State

Track equipment mode when it can change a statistic or action option:

- worn armor;
- shield wielded/active/inactive/dropped/stowed;
- currently wielded weapon or implement;
- one-handed/two-handed mode;
- ranged/melee mode;
- thrown/dropped/disarmed/stowed state;
- focus/component availability;
- recoverable vs nonrecoverable monster gear;
- magic item worn/wielded/held/activated state.

If equipment mode changes, invalidate cached derived AC and recompute before the next attack roll against that entity.

### Attunement State

For each attunable item, record:

```json
{
  "item_id": "",
  "item_name": "",
  "custodian": "",
  "requires_attunement": true,
  "attuned_to": "",
  "attunement_started": "",
  "attunement_completed": "",
  "attunement_slot_count_after": "",
  "benefits_available_without_attunement": "",
  "benefits_locked_until_attuned": "",
  "attunement_notes": ""
}
```

Possession is not attunement. Identification is not attunement. Holding an item is not attunement. An item requiring attunement grants only non-attuned benefits until a valid attunement is complete.

### Item Charge and Limited-Use State

Charged, consumable, or limited-use items require durable state:

```json
{
  "item_id": "",
  "item_name": "",
  "custodian": "",
  "attuned_user": "",
  "current_charges": "",
  "max_charges": "",
  "uses_remaining": "",
  "recovery_trigger": "",
  "last_recovery_time": "",
  "last_use_scene_id": "",
  "depletion_rule": "",
  "active_effect_ids": []
}
```

Rest state must not reset item charges unless the item's recovery trigger is satisfied. The rest packet must list item recoveries separately from character resource recoveries.

### Form Overlay State

Do not overwrite a base sheet or base monster state when a creature transforms. Store a reversible overlay:

```json
{
  "overlay_id": "",
  "entity_id": "",
  "source": "",
  "form_name": "",
  "form_source": "",
  "start_time": "",
  "duration_or_end_trigger": "",
  "replaced_stats_json": {},
  "retained_stats_json": {},
  "hp_routing_json": {},
  "temp_hp_interaction": "",
  "equipment_merge_behavior": "",
  "available_actions_json": [],
  "restricted_actions_json": [],
  "condition_carryover_json": [],
  "concentration_state": "",
  "resource_cost_json": {},
  "exit_packet_json": {}
}
```

The base record remains authoritative after the overlay ends. The overlay is authoritative only for live form statistics while active.

### Condition Instance State

A condition is not complete state unless it has source and end logic:

```json
{
  "condition_id": "",
  "condition_name": "",
  "target_id": "",
  "source_id": "",
  "source_type": "",
  "visibility": "",
  "start_round_or_time": "",
  "duration": "",
  "end_trigger": "",
  "save_timing": "",
  "save_dc": "",
  "save_ability": "",
  "repeat_save_rule": "",
  "concentration_dependency": "",
  "rest_interaction": "",
  "removal_methods_json": [],
  "persists_after_combat": true
}
```

Combat ending never deletes conditions by itself. Resting never deletes conditions by itself. Use the source effect, a valid recovery rule, or a specific removal effect.

### Rest Recovery Packet

Every Short Rest, Long Rest, downtime recovery, or other recovery event must produce a rest recovery packet before the next consequential scene:

```json
{
  "rest_id": "",
  "rest_type": "",
  "start_time": "",
  "end_time": "",
  "interrupted": false,
  "participants_json": [],
  "hp_changes_json": [],
  "hit_dice_changes_json": [],
  "spell_slot_recovery_json": [],
  "class_resource_recovery_json": [],
  "condition_updates_json": [],
  "active_effect_updates_json": [],
  "form_overlay_updates_json": [],
  "attunement_changes_json": [],
  "item_charge_recovery_json": [],
  "consumables_used_json": [],
  "watch_and_alarm_json": [],
  "blocked_or_uncertain_json": []
}
```

The packet must separate character rest recovery from item recovery. If an item recovers at dawn, on a roll, or by another trigger, that trigger must be checked directly.

### Next-Combat State Snapshot

Before each new combat, create or refresh a snapshot:

- current HP/temp HP;
- current derived AC and equipment mode;
- active form overlay;
- active conditions/effects;
- concentration;
- spell slots/features/resources;
- item charges and attunement;
- companion/temporary ally/summon state;
- alarm and environment state;
- XP recipient eligibility.

If any required value is stale, unknown, or contradictory, run reconciliation before initiative.



## v3.1.10.5 Sheet-Sync and Certification State Gates

### Combat-Readiness Gate

Before consequential combat begins, the engine must confirm that each PC and full companion expected to act has a playable state packet or an explicitly provisional substitute approved for the scene.

Minimum packet:

- character ID and display name;
- current and maximum HP;
- AC derivation, including armor, shield, equipment mode, spells, cover, form overlays, and active effects;
- ability scores or modifiers needed for expected checks/saves/attacks;
- saving throw proficiencies;
- passive Perception and relevant senses;
- carried/wielded weapons and attack packets;
- ammunition or thrown-weapon counts when relevant;
- class/subclass resources expected to matter;
- Hit Dice and rest recovery state;
- current conditions, concentration, active effects, and attunement;
- inventory/currency/custody state needed for the scene.

If this packet is incomplete:

- do not silently invent HP, AC, attack bonus, money, arrows, spell slots, or item custody;
- create or update a sheet sync issue when Vault is available;
- either block combat until resolved or clearly mark the unresolved values as provisional and non-certified;
- mark any combat certification vector PARTIAL until the packet is complete.

### Vault Certification State Evidence

For tests and audits, every state-changing vector needs an evidence packet showing:

- prior durable state consulted;
- operation performed;
- resulting durable state written;
- route readback;
- visibility classification;
- unresolved sync issues;
- player-safe leakage check.

A statement of intended handling is not state evidence.



## v3.1.10.9 Legacy Condition Reconciliation Note

This revision preserves the v3.1.10.8 OpenAPI schema validation fixes and adds legacy condition reconciliation. When a character has a positive HP resource and active-only condition reads are requested, stale legacy `unconscious`/0 HP condition rows must be reconciled or excluded from active state. Condition close writes must preserve existing provenance/start data where the caller omits it, accept `source` or `source_context`, and write ended/inactive lifecycle fields with route-native `condition_id` readback.

Certification impact: after v3.1.10.9, the Condition Lifecycle Certification must verify both newly applied conditions and older Pass C/Pass D unconscious rows. Pass E is allowed only when no active unconscious condition conflicts with positive HP.

## v3.1.10.12 Clock and Social Delta Integrity

Clock values are state, not flavor. When a clock or pressure track uses a numeric value, the value must persist as a read-backable field, not only inside prose summary. If the numeric value is unavailable after readback, audits must flag the clock as degraded.

Relationship deltas are also state. Trust, fear, obligation, promises, grudges, faction pressure, and social consequences must be written as structured deltas when they can affect future NPC or faction behavior. Narrative-only relationship updates are acceptable for flavor but are PARTIAL for certification.
## v3.1.10.13 Scene and Companion Metadata Aliases

`scene_state` accepts `current_location` as an alias and companion to `location_id`. Prefer writing both when known.

`companion_state` preserves common top-level compact state fields (`level`, `role`, `current_hp`, `max_hp`) and can infer them from `resources_json` / sheet JSON if omitted. This keeps compact state reads useful without requiring the runtime to parse a large resource blob every time.

## v3.1.10.17 Specialized Gate State Packets

The specialized rules gates use existing Vault routes; no new universal campaign truth is added to engine files.

### Advancement and multiclass state evidence

A legal level-up write should preserve enough evidence to audit:
- prior and new level/class split;
- source policy;
- player-chosen options;
- prerequisite check status;
- HP/HD method;
- proficiency and feature changes;
- spellcasting derivation, including separate resource pools;
- sheet-sync issues if anything remains provisional.

Use `character_state`, `character_resource`, `character_spellcasting`, `inventory_item`, `currency`, `attunement`, and `sheet_sync_issue` as needed.

### Spellcasting and effect state evidence

A spellcasting write should preserve:
- spell or feature name/source;
- slot/resource spent;
- casting time/action/reaction marker;
- concentration ended/started;
- targets and visible effects;
- active effects/conditions;
- roll IDs for attack/save/check results;
- ruling ID for any table interpretation.

Use `character_resource`, `active_effect`, `character_condition`, `roll`, `ruling`, and scene/combat state.

### Revival and death-state evidence

Death and revival state must not be collapsed into prose. Preserve:
- death timestamp or scene marker;
- body/remains status;
- attempted revival source;
- time-window check;
- willingness/soul availability if established;
- spent slot/material/currency/service cost;
- resulting HP/conditions;
- lingering consequence, debt, quest, or clock.

Use character state/resources, conditions, inventory/currency, clocks/quests, and rulings. If revival is blocked, preserve the dead state and the block reason.

### Teleportation and planar state evidence

Magical relocation should preserve:
- origin, destination, route/anchor/sigil/familiarity status;
- passengers and carried objects when consequential;
- party split state;
- mishap/off-target result;
- new scene/location;
- player-known map update;
- DM-only destination/keyed truth.

Use `scene_state`, `known_map`, `travel_segment`, clocks, locations, and DM-only secrets where appropriate.

### Crafting and project state evidence

Crafting writes should preserve:
- item/project name and source;
- recipe/formula status;
- tools/proficiency/facility;
- materials/currency spent;
- progress clock and time spent;
- produced inventory or partial output;
- complications, legality, market/business impact.

Use `clock`, `inventory_item`, `currency`, `property_business`, `settlement_board`, and `ruling` as needed.

### Affliction and boss-resource state evidence

Disease, curse, poison, legendary/lair/recharge, and similar limited resources require structured evidence:
- source/effect name;
- active/inactive lifecycle;
- save DC/interval/stage or uses/recharge marker;
- due ticks and results;
- condition/resource changes;
- visibility class;
- readback status.

Use `active_effect`, `character_condition`, `character_resource`, combat state, rulings, and sync issues. Narrative-only tracking is PARTIAL for certification.
