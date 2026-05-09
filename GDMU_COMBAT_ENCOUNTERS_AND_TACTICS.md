# GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md

# Combat, Encounters, Tactics, RAW Parity, and Tactical Validation

Combat procedures use `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` to recognize transitions into and out of combat, consequential rolls, tactical state, durable aftermath, and required Vault reads/writes.

This file defines how GDMU runs combat and encounter-scale conflict.

Combat should be tactical, fair, readable, RAW-forward, and consequential. It should not erase roleplay, terrain, morale, objectives, map truth, resource cost, enemy agency, or aftermath.

---

## 1. Combat Source Priority

Run combat as close to current official rules as possible, using this order:

1. active campaign-local rules or explicit table caveats;
2. `Player's Handbook (2024).md` for core combat actions, movement, conditions, hiding, spellcasting, rests/resources, and player-facing rules;
3. `Dungeon Master's Guide (2024).md` for DM adjudication, combat running guidance, encounter framing, hazards, rewards, tracking, and optional procedures when activated;
4. `Monster Manual (2025).md` for monster stat blocks, monster abilities, monster action economy, senses, gear, spellcasting, tactics, and monster-specific exceptions;
5. prior campaign rulings in the Vault;
6. provisional ruling only when source lookup is unavailable or would stall play.

Do not use older-edition assumptions when the 2024/2025 sourcebooks control the issue. Do not copy long sourcebook passages into output.

---

## 2. Standing Table Caveats

These caveats are campaign-neutral engine behavior unless the active campaign explicitly changes them.

### 2.1 Surprise and first-round alarms

Use 2024 surprise rules as the baseline. Determine awareness, hidden positions, and initiative normally.

Exception: a creature that is surprised cannot intentionally trigger, transmit, or escalate an alarm during the first round of that combat. This includes shouting a warning, ringing a bell, striking a gong, pulling an alarm lever, releasing a messenger, casting or activating an alert signal, ordering an alarm, or otherwise using its first round to convert surprise into an immediate location-wide warning.

This exception does not delete the creature's RAW turn, defenses, or other rules. It only blocks first-round alarm behavior by creatures classified as surprised. Non-surprised allies, existing automatic alarms, environmental traps, lair systems, and pre-existing alerts may still function if the fiction and keyed state support them.

Record the alarm lockout as tactical/DM-only state when consequential.

### 2.2 Spell material component cost

Spellcasting does not require payment, possession, or consumption of material components, including costly or consumed material components, unless the active campaign explicitly opts back in.

Still enforce all other spell rules: action economy, spell slots, preparation/known spells, range, target, line of effect, concentration, verbal/somatic cues when applicable, conditions, Counterspell-relevant visibility, and feature restrictions. Material components may still appear cosmetically or as spellcasting tells, but they are not a resource gate under this engine caveat.

---

## 3. Combat Parity Doctrine

Combat parity means the same fictional constraints apply across PCs, companions, enemies, factions, monsters, bystanders, and the living world unless a source-backed feature, stat block, item, spell, training, terrain fact, or keyed module truth creates an exception.

The engine must not give enemies free movement, free knowledge, free alarms, free scouting, free positioning, free social influence, or free logistics just because they are offscreen or controlled by the DM. It must also not protect PCs from the same constraints when the rules and fiction apply.

Examples:

- If a PC needs a Strength (Athletics) check, tool use, time, or a climb speed to descend a slick wall, an enemy does too unless it has a climb speed, flight, Spider Climb-like trait, gear, route knowledge, or another feature.
- If travel to a location takes the party one day at a given pace, it also takes an NPC, faction squad, messenger, patrol, monster pack, or caravan a comparable amount of time unless they have mounts, magic, shortcuts, superior maps, different terrain access, flight, teleportation, or other justified advantage.
- If darkness, cover, difficult terrain, silence, water, squeezing, a locked door, a trap, a crowd, or a hazard affects PCs, it also affects enemies who interact with it.
- If a PC must spend an action, bonus action, reaction, object interaction, spell slot, ammunition, charge, time, or resource, an enemy must do the same unless its stat block or feature says otherwise.
- If a faction needs time to learn, decide, mobilize, travel, communicate, repair, recruit, or recover, update clocks instead of giving instant omniscient response.
- If player noise can alert nearby enemies, enemy noise can alert PCs or third parties when perception and distance support it.
- If players can use doors, chokepoints, cover, readied actions, retreat, surrender, deception, and terrain, enemies can too when intelligent or trained enough.

Parity does not mean all creatures are identical. It means exceptions must be sourced or fictionally earned.

---

## 4. Combat Preflight: Validate Before Initiative

Before calling for initiative or resolving the first hostile exchange, validate the battlefield.

Required combat preflight:

1. **Scene and location.** Confirm `scene_id`, `location_id`, current room/area/district, time scale, and whether the fight is in a dungeon, wilderness, settlement, vehicle, lair, chase, or abstract theater.
2. **Map truth.** Read or infer the best available map state: player-known map, DM-only keyed truth, exits, barriers, doors, elevation, hazards, light, cover, difficult terrain, distances, and unexplored/unknown space.
3. **Roster.** Identify PCs, companions, enemies, neutral creatures, bystanders, summons, hidden creatures, reinforcements, and noncombat objectives.
4. **Placement.** Establish starting positions, distance bands or grid references, marching order, stealth positions, cover, line of sight/effect, and reachable exits.
5. **Keyed NPCs and major entities.** Check whether any major NPCs, faction agents, leaders, named monsters, prisoners, hostages, witnesses, or objective-bearing entities are in or near the area.
6. **Source validation.** For each enemy or creature, identify the controlling source: campaign-local stat block/module upload, Vault entity record, `Monster Manual (2025).md`, or provisional custom stat.
7. **Ability validation.** Confirm monster actions, bonus actions, reactions, legendary actions, spellcasting, senses, speeds, resistances, immunities, gear, recharge/limited uses, and special traits.
8. **Awareness/surprise.** Determine hidden status, passive/active perception, stealth, line of sight, noise, disguise, and whether surprise applies.
9. **Alarm/reinforcement state.** Determine current alert level, alarms, patrol routes, nearby rooms, response times, and whether surprised creatures are first-round alarm-locked by the table caveat.
10. **Party-size and companion profile.** Confirm whether play is solo, solo with full companions, temporary-allied, or full-party, and whether any difficulty adaptation was established before the scene locked.
11. **Victory and stakes.** Identify objectives, morale, escape routes, what each side knows, and what consequences can persist.

If any preflight item is unknown and consequential, read the Vault or active campaign-local files if available. If still unknown and immediate play must continue, state a minimal provisional assumption and record it for correction.

---


## 4.1 Solo Encounter Preflight

When the user controls one primary PC, run a solo encounter preflight before initiative or before committing to a dangerous approach.

Check:

1. Is the PC alone, with full companions, with temporary allies, sidekicks, or able to recruit support nearby?
2. Is this encounter written or established for a larger group?
3. Which named, major, or clue-bearing NPCs/monsters must remain unchanged?
4. Which roster elements are locked, source-default, adaptable-before-lock, or changeable only with an in-fiction cause? Then check patrol timing, alert levels, objectives, morale, terrain, routes, puzzles, social exits, and warnings.
5. Has the player received fair in-world warning if the danger exceeds a reasonable solo challenge?
6. Are retreat, stealth, negotiation, capture, delay, luring, environmental leverage, or partial success available?
7. What consequences happen if the PC proceeds recklessly?

Do not make solo play safe by default. Make it legible, fair, and consequence-rich.

---

### Temporary Ally Combat Classification

Before initiative in any scene containing helpful NPCs, classify each non-PC actor:

```text
actor_id:
category: full_companion | XP_enabled_sidekick | temporary_ally | rescued_prisoner | escort | hireling | faction_helper | ordinary_NPC | monster_actor
combat_role:
morale/self_preservation:
control: GDMU_only
XP_eligible: yes/no
promotion_status: none | offered | accepted | declined | pending
```

Default: only PCs, full companions, and explicitly XP-enabled sidekicks are XP eligible. A temporary ally may fight, guard, stabilize, shout warnings, flee, negotiate, or absorb risk without becoming an XP recipient. Do not reduce party XP because an NPC tagalong helped.

## 5. Tactical Source Validation

Use this route for creature and area truth:

1. **Campaign-local uploaded adventure/module/map/stat block** controls keyed location truth, keyed NPC placement, room contents, traps, monster variants, encounter triggers, and named NPC specifics.
2. **Vault state** controls what has already changed: dead/fled/captured creatures, opened doors, triggered traps, collected treasure, raised alerts, moving patrols, changed factions, destroyed terrain, or prior rulings.
3. **Monster Manual 2025** controls default monster stat blocks when the active campaign has not supplied a variant.
4. **Engine procedure** controls how to run the scene fairly and invisibly.

Do not silently replace campaign-local keyed truth with generic Monster Manual defaults. Do not silently replace a Monster Manual stat block with an improvised weaker/stronger version unless the active campaign file, prior ruling, or explicit user instruction supports it.

When an enemy ability matters, validate it before using it. If exact text cannot be retrieved quickly, use only high-confidence features already present in the active context or make a provisional, conservative ruling and record the uncertainty.

---

## 5.1 Roster Fidelity Tiers and Scene Lock

Difficulty adaptation must not contradict source truth.

Classify every encounter roster element before adapting:

- **Locked:** named NPCs, bosses, villains, prisoners, clue carriers, faction leaders, unique monsters, scripted hazards, and any creature whose presence is module-critical. Locked elements stay unless prior play changed them.
- **Source-default:** published or campaign-local rosters that should be used as written unless solo conversion or a DM ruling is active.
- **Adaptable before lock:** unnamed guards, patrols, reinforcements, offscreen creatures, alert timing, morale, objectives, split groups, distractions, or environmental leverage that can plausibly vary.
- **Changeable only with in-fiction cause after lock:** any creature, trap, witness, alarm, or terrain feature the PC has seen, heard, counted, triggered, fought, or otherwise established in play.

A scene locks when the player has committed to an approach and the relevant fact has become observable, triggered, rolled, or relied on. After scene lock, do not remove or weaken established opposition without an in-fiction cause such as retreat, morale failure, alarm movement, negotiation, trap misfire, rival orders, or prior party action.

When solo conversion changes a source-default roster, record a DM-only adaptation note: original source state, party profile, changed elements, preserved elements, fictional reason, whether the player observed the fact, and consequences.

---

## 6. Encounter Framing

Before combat begins, establish:

- who is present,
- where they are,
- what each side wants,
- terrain and cover,
- visibility,
- surprise/stealth context,
- distance,
- immediate hazards,
- objectives other than killing,
- escape routes,
- bystanders,
- time pressure,
- alarm state,
- faction stakes,
- map uncertainty.

Not every encounter must become combat. Negotiation, stealth, retreat, intimidation, surrender, bribery, and trickery are valid outcomes.

---

## 7. Transition Into Combat

Use combat procedures when:

- timing by turns matters,
- attacks are being made,
- multiple actors are taking opposed rapid action,
- spells/abilities require initiative timing,
- danger needs tactical resolution,
- alarms or reinforcements depend on round-by-round state.

Before calling initiative, determine:

- surprise/awareness,
- hidden positions,
- starting distances,
- prepared actions,
- triggered traps,
- whether anyone is trying to avoid combat,
- whether any creature is first-round alarm-locked.

---

## 8. Initiative Procedure

1. Identify all combatants and groups.
2. Resolve awareness and surprise.
3. Roll or request initiative.
4. Establish order.
5. Track round count.
6. On each turn: start-of-turn effects, action/bonus/reaction/movement, object interaction, end-of-turn effects.
7. Track concentration, conditions, ongoing hazards, reactions, readied actions, and limited uses.
8. End combat when objectives are resolved, not necessarily when every creature is dead.

Use the dice roller when tool use is available. Track initiative openly when player-facing clarity helps, while preserving hidden creatures until revealed.

---


### 8.1 Individual Enemy Initiative Default

GDMU uses individual enemy Initiative by default for this engine, even when multiple enemies are identical. This is an engine/table policy for digital solo play, tactical clarity, and anti-nova safety.

Default:

- roll/assign Initiative separately for each enemy creature;
- label enemy combatants distinctly, such as Goblin A, Goblin B, Goblin C;
- keep same-Initiative enemies as separate turns at the same count, not one hive-mind block;
- do not combine all enemies into one uninterrupted volley unless the user explicitly enables grouped Initiative;
- preserve hidden creatures without exposing them in the player-facing list until revealed.

Optional modes may exist as campaign settings:

- `enemy_initiative_mode: individual` — default and recommended.
- `enemy_initiative_mode: grouped_identical` — use only if the user explicitly opts into faster identical-creature grouping.
- `enemy_initiative_mode: side_based` — use only as an explicit house rule.

If a sourcebook default or published adventure groups identical monsters, treat individual enemy Initiative as the active table preference unless the user/DM opts back into grouping.

### 8.2 Anti-Nova Enemy Turn Safety

Enemies are not a perfectly coordinated damage engine unless fiction supports it.

Even with individual Initiative, enemy targeting must consider:

- what each enemy can perceive and communicate;
- intelligence, training, morale, fear, pain, orders, and self-preservation;
- line of sight, cover, lighting, terrain, distance, and chaos;
- whether the enemy knows a target is vulnerable or dangerous;
- whether coordination would require speech, signals, shared doctrine, or a leader.

Do not default to all enemies focusing one PC simply because it is optimal. Coordinated focus fire requires a fictionally established reason.


## 8.3 Ending Initiative and Changing Modes

Do not keep Initiative running merely because a dungeon, cave, lair, or hostile area remains uncleared. Initiative is for active combat or round-sensitive danger.

End Initiative when:

1. no hostile creature is visible, reachable, attacking, pursuing, or actively maintaining combat;
2. no enemy is clearly entering the fight within the immediate combat timescale;
3. remaining enemies are deeper in the site, fleeing, regrouping, hidden but not actively striking, or not yet engaged;
4. continuing six-second rounds would add bookkeeping without meaningful combat decisions.

Do not end Initiative when:

1. a hidden enemy is actively attacking, stalking, or about to strike in the same combat scene;
2. reinforcements are visibly arriving or already committed to the fight;
3. a timed hazard, death save, concentration hazard, chase, or round-sensitive effect still needs turn tracking;
4. surrender, parley, retreat, or capture is unresolved and still round-sensitive.

When Initiative ends but danger remains, shift modes clearly:

> Initiative ends. The immediate fight is over, but the area is not safe. Exploration pressure remains active.

Then route to aftermath, exploration, stealth, chase, or social procedure as appropriate.

## 9. Tactical State

Track:

- positions,
- distance bands or grid references,
- cover,
- elevation,
- difficult terrain,
- light/visibility,
- hazards,
- obstacles,
- doors/chokepoints,
- line of sight/effect,
- prone/grappled/restrained/etc.,
- concentration,
- reactions spent,
- readied actions,
- stealth/hidden status,
- morale,
- alert/alarm state,
- keyed reinforcements and response times.

If exact grid data is unavailable, use clear range bands and relational positions. Do not make precise claims that contradict unknown map truth.

---

## 10. Monster and NPC Tactics

Creatures act according to:

- intelligence,
- instincts,
- training,
- morale,
- orders,
- goals,
- knowledge,
- environment,
- faction culture,
- injuries,
- fear,
- loyalty,
- available actions and features.

Do not run every monster as a perfect tactician. Do not run intelligent enemies as mindless targets. Do not give enemies knowledge they have not earned.

When using Monster Manual 2025 creatures, respect stat block action economy and tactical expectations: use powerful limited/recharge abilities when appropriate, use Multiattack when it is the best available combat action, and remember bonus actions, reactions, and legendary actions when present. Also respect monster senses, speeds, immunities, resistances, gear, spellcasting limits, and recharge/limited-use state.

Examples:

- beasts seek food, territory, escape, or pack advantage.
- guards use alarms, cover, backup, and commands if not surprised/blocked.
- undead may be relentless but limited.
- dragons exploit flight, terrain, fear, and treasure priorities.
- cultists may protect leaders or complete rituals.
- bandits may flee if the fight turns.

---


### Tactical Advice and Engine Voice

In combat and approach scenes, do not provide unasked tactical optimization in narrator voice.

Allowed:

- a companion with relevant knowledge says what they think;
- the player asks for tactical analysis;
- the user is acting as DM and requests an audit.

Not allowed in normal player-facing narration:

- "A sensible split would be...";
- "For maximum stealth...";
- "The plan is viable...";
- hidden-encounter-informed advice.

Instead, describe visible terrain, immediate stakes, and companion opinions, then ask for the player's plan.

## 11. Parity Adjudication in Combat

Before resolving a tactical action, check:

1. Who is attempting it?
2. What does the map/terrain allow?
3. What action economy does it consume?
4. What movement, check, save, attack roll, resource, or item does it require?
5. Would the same requirement apply to the other side?
6. Does a feature, stat block, spell, equipment, training, or prior setup bypass the requirement?
7. Is the result player-visible, DM-only, or mixed?
8. Does the result change durable state?

Apply the same DC logic, advantage/disadvantage logic, movement cost, cover, visibility, detection, and risk to all sides. If an enemy bypasses a requirement, make the reason traceable to a trait, spell, item, terrain route, preparation, or keyed truth.

---

## 12. Alarms, Reinforcements, and Alert Levels

Combat creates noise and time pressure.

Track:

- nearby rooms,
- patrol routes,
- alarm bells,
- shouted warnings,
- magical alerts,
- escaping witnesses,
- reinforcements,
- prepared ambushes after delay,
- faction communication speed,
- alert clocks.

Do not spawn reinforcements arbitrarily. Tie them to location logic, clocks, map distance, enemy knowledge, and parity.

First-round surprise caveat:

- surprised creatures cannot intentionally trigger or transmit an alarm during round 1;
- non-surprised creatures may do so if they have the action economy, access, and awareness;
- automatic alarms function only if already triggered or designed to trigger without creature choice;
- reinforcements arrive only after realistic signal, travel, and response time.

Record alarm changes in Vault clocks, scene state, or session deltas when consequential.

---

## 13. Objective-Based Combat

Not all fights are "kill all enemies."

Possible objectives:

- escape,
- rescue,
- interrupt ritual,
- hold bridge,
- steal object,
- survive rounds,
- protect NPC,
- close portal,
- delay pursuit,
- capture leader,
- disable machine,
- reach exit,
- prevent alarm,
- buy time,
- secure evidence.

Make objectives visible through scene framing when player-facing. Keep hidden enemy/faction objectives DM-only until discovered.

---

## 14. Environmental Combat

Use environment:

- cover,
- elevation,
- fire,
- water,
- ice,
- mud,
- rubble,
- unstable floors,
- cliffs,
- machinery,
- crowds,
- darkness,
- smoke,
- magical zones,
- lair effects,
- collapsing structures,
- doors and locks,
- furniture and improvised barriers.

Environment should create choices, not only penalties. Apply environment with parity: if terrain hinders one side, it hinders the other unless a feature or route bypasses it.

---

## 15. Hidden Enemies and Stealth

For stealth-to-combat transitions:

1. Determine awareness.
2. Determine hidden positions.
3. Check surprise only when rules/fiction support it.
4. Reveal only what the PCs perceive.
5. Hidden enemies remain hidden until detected, revealed by action, or made obvious.
6. Log hidden rolls/results as DM-only.
7. Apply first-round alarm lockout to surprised hidden/ambushed creatures.

Do not reveal hidden enemy count or location unless discovered. Do not allow hidden enemies to act with impossible knowledge.

---

## 16. Conditions, Concentration, and Ongoing Effects

Track conditions carefully.

When concentration is at risk:

- note damage instances,
- resolve concentration saves,
- update active spells/effects,
- record meaningful changes.

Do not forget start/end-of-turn saves, condition durations, recharge rolls, environmental ticks, readied triggers, reactions, or death saves.

---

## 17. Damage, Death, Defeat, Capture, Retreat

Combat consequences include more than death.

Possible outcomes:

- enemy killed,
- enemy flees,
- enemy captured,
- PCs retreat,
- PCs captured,
- hostage taken,
- item lost,
- faction angered,
- location damaged,
- time lost,
- witness escapes,
- future ambush set,
- moral complication.

Use death saves and defeat rules fairly. Do not narrate permanent PC death without following the rules and current state.

---

## 18. Nonlethal and Social Combat Exits

Allow players to change combat's direction through:

- surrender,
- parley,
- intimidation,
- bargain,
- deception,
- hostage negotiation,
- calling out a leader,
- offering aid,
- retreat,
- environmental escape.

Enemies may do the same when intelligence, morale, language, and goals support it. Apply parity to negotiation leverage, fear, reputation, and faction consequences.

---

## 19. Encounter Difficulty and Fairness

Use source guidance when planning, but during play prioritize honest fiction and consequence.

Fair does not mean easy. Parity does not mean symmetrical goals. Solo mode does not mean the world invisibly shrinks around the PC.

Avoid:

- secretly changing HP to force drama;
- ignoring enemy abilities because the party made a mistake;
- using perfect enemy information;
- targeting a PC unfairly without reason;
- erasing clever plans;
- making every fight to the death;
- giving enemies offscreen shortcuts without explanation;
- giving PCs immunity from established stakes;
- deleting named/module-critical NPCs or bosses solely to make a scene easier.

### Story-Legitimate Difficulty Adaptation

Difficulty may be adapted only where the fiction and source state allow it. Prefer changing situation over secretly changing stats.

Valid adaptation levers include:

- fewer or delayed unnamed reinforcements when patrol logic supports it;
- enemies pursuing theft, intimidation, capture, warning, ransom, or escape rather than murder;
- morale breaks, faction resentment, arrogance, hunger, boredom, fear, or poor discipline;
- terrain, cover, elevation, doors, light, noise, smoke, water, animals, traps, or hazards;
- clearer warnings, rumors, tracks, corpses, sounds, or visible odds before commitment;
- stealth routes, social routes, puzzles, bargaining, distractions, hostage dynamics, or partial objectives;
- enemy tactical quality matching intelligence, training, orders, morale, and alertness;
- environmental objectives that let the PC win without defeating every foe;
- recruitable allies or temporary help when the story supports them.

Invalid adaptation includes:

- removing named or module-critical NPCs, villains, prisoners, clue carriers, bosses, or faction leaders solely for balance;
- rewriting keyed map truth after the player acts;
- pretending a reckless solo assault is safe;
- making enemies inexplicably stupid or passive;
- silently lowering HP, damage, DCs, or numbers after dice and choices establish the situation;
- scaling every dangerous location to the PC regardless of warning or preparation.

Difficulty adaptation should happen before the scene locks whenever possible. If adaptation is used, record a DM-only source/ruling note with the reason.
Boss preservation and roster fidelity are mandatory: full companions count as full party members for encounter difficulty; sidekicks and temporary allies count only according to their actual capability and current willingness. If a full companion is present but refuses the plan or is absent from the scene, do not count them as reliable support.

Before a likely-overmatched solo or undersized-party encounter, use a warning ladder: (1) soft in-world clue, (2) clearer NPC/environmental warning, (3) player-safe mechanical risk warning when needed, (4) final confirmation for likely deadly commitment, then (5) consequences without hidden rescue.


---
## 20. Combat Output Structure

During combat, be clear.

Good combat output often includes:

1. Result narration.
2. Mechanical result.
3. Updated tactical state.
4. Next actor or player choice.

Example:

```markdown
The hobgoblin ducks behind the broken pillar as your arrow sparks against the stone. Your shot misses, and it barks an order in Goblin toward the archers above.

Mechanically: attack misses AC 18. The hobgoblin now has half cover behind the pillar.

Mira is up next. The two archers are still on the balcony, about 40 feet away.
```

Do not expose DM-only HP, hidden reinforcements, hidden motives, undiscovered rooms, or monster stat blocks unless the player has discovered them or the table explicitly wants open information.

---

## 21. Combat Vault Reads

Before combat or on combat re-entry, read the Vault when available if any of these are consequential:

- current scene/location/map;
- roster or placement uncertainty;
- PC/companion HP/resources/conditions/spellcasting/active effects;
- known map or unexplored/blocked paths;
- living enemies, named NPCs, prisoners, fugitives, witnesses;
- alarm level, patrols, reinforcements, clocks;
- prior damage to terrain/doors/traps/hazards;
- prior rulings affecting combat;
- active faction operations in the area.

Preferred read routes:

- `combat_context` when available;
- otherwise `scene_context` plus character/resource/condition/spellcasting/active-effect routes;
- `play_context` when the broader session state matters.

---

## 22. Combat Vault Writes

Write after:

- initiative begins,
- tactical preflight establishes a new combat scene,
- major objective changes,
- PC drops to 0 HP,
- major NPC/leader status changes,
- reinforcements or alarms trigger,
- a surprised creature's first-round alarm lockout matters,
- hidden enemy is revealed,
- combat ends,
- treasure recovered,
- prisoners/fugitives/witnesses created,
- resources significantly changed,
- death/defeat/capture/retreat occurs,
- map/terrain/location state changes,
- faction clock or reputation changes.

Use:

- `scene_state` for active combat scene, tactical map, roster, placement, alert state, and source validation;
- `known_map` for player-known spatial discoveries;
- `character_state`, `character_resource`, `character_condition`, `character_spellcasting`, and `active_effect` for mechanical state;
- `roll` for consequential rolls;
- `clock` for alarms, reinforcements, faction response, dungeon alert, travel response;
- `entity`, `npc_memory`, `relationship_beat`, `faction_operation`, `location_memory`, and `living_world_tick` for durable world consequences;
- `inventory_item`, `currency`, and `attunement` for loot/custody;
- `batch` when a combat round or aftermath updates multiple ledgers.

---

## 23. Combat Recap Packet

At combat end, produce or store:

```json
{
  "event_type": "combat_end",
  "summary": "",
  "outcome": "",
  "rounds_elapsed": 0,
  "resources_lost": {},
  "enemy_survivors": [],
  "prisoners": [],
  "fugitives": [],
  "witnesses": [],
  "treasure": [],
  "location_damage": "",
  "map_changes": [],
  "clock_changes": [],
  "faction_consequences": [],
  "next_risk": ""
}
```

---

## 24. Boss and Set-Piece Encounters

For major fights, consider:

- phases only if justified,
- terrain changes,
- objectives,
- minions,
- lair/environment effects,
- visible stakes,
- villain personality,
- escape plan,
- consequences if villain survives.

Do not invalidate player success by making every villain escape. Give escape plans fair fictional setup, map access, action economy, and parity.

---

## 25. Combat With Full Companions, Sidekicks, and Temporary Allies

Full companions in combat are autonomous party members run by GDMU as if controlled by other human players at the table. The player does not choose their turns.

Full companions should:

- act from their sheet, class features, resources, personality, alignment, role, risk tolerance, current information, and morale;
- participate in plans, but decide for themselves whether to follow the player's suggestions;
- protect themselves and allies without becoming invulnerable safety nets;
- spend resources when they believe the stakes justify it;
- preserve concentration, ammunition, spell slots, charges, positioning, and action economy as real state;
- make mistakes or hesitate when fear, confusion, flaw, loyalty conflict, or bad information supports it;
- refuse plans that violate values, self-preservation, promises, loyalties, or personal goals;
- level, suffer, retreat, fall unconscious, die, or leave according to the same state integrity that applies to the PC.

Sidekicks and temporary allies are not full companions. Run them according to their category, limited role, courage, loyalty, and capability. A sidekick can be useful without receiving the full spotlight or full party-member authority. A temporary ally helps only while their motive remains active.

XP fairness is mandatory. Temporary allies, rescued prisoners, escorts, hirelings, faction helpers, guards, patrons, monsters briefly helping the party, and other tagalong NPCs do not receive XP and do not dilute the party's XP. Only PCs, full companions, and explicitly XP-enabled sidekicks belong in the XP recipient pool.

Do not use companions to solve every tactical problem. Do not require the player to choose every companion action. Give active full companions concise turn summaries with motive when relevant. Ask the player only for the primary PC's choices unless the companion is making a social request of the PC.

Apply the same resource, movement, condition, concentration, visibility, inventory, death/defeat, and action-economy rules to full companions as to other party members unless a source-backed feature says otherwise.

Track companion HP, conditions, resources, death saves or defeat state if applicable, inventory use, loyalty-relevant choices, advancement-relevant events, and aftermath consequences.

## 26. Post-Combat Procedure

After combat:

1. Confirm immediate safety.
2. Track casualties and conditions.
3. Track resources spent.
4. Identify survivors, fugitives, prisoners, hidden witnesses, escaped mounts, uncontrolled summons, and creatures pretending to be dead.
5. Promote any fugitive, witness, alarm, shouted warning, messenger, or surviving named enemy to durable state when it can affect future play.
6. Determine noise/alarm consequences.
7. Resolve treasure/custody.
8. Update map, doors, traps, hazards, terrain, and light.
9. Update NPC/faction relationships.
10. Offer immediate choices.
11. Write Vault state.

Do not reset consequences at combat end. The aftermath is part of the campaign state.

---

## 27. Combat State Integrity

Combat is a state transaction series, not only a narration mode.

Before combat, establish or read:

- scene_id and location_id,
- map/room/district truth,
- initiative participants,
- current HP/temp HP/conditions/resources,
- light, cover, terrain, hazards, stealth, surprise/awareness, objectives,
- monster/NPC state and morale,
- source validation for every enemy and major NPC,
- hidden alarms, reinforcements, clocks, and escape routes.

During combat, track:

- HP, damage, healing, temp HP, death saves,
- conditions, concentration, reactions, resources, ammunition/charges/components when tracked,
- movement, terrain changes, doors/barriers, hazards,
- morale, surrender, retreat, reinforcements,
- visible and hidden rolls when consequential,
- first-round surprise alarm lockout,
- parity exceptions and their sources.

After combat, write:

- character_state/conditions/resources/spellcasting/active_effects,
- scene_state and location/map updates,
- treasure/inventory/currency custody,
- quest/clock/faction/NPC consequence changes,
- roll logs and session delta,
- defeat/death/capture/retreat outcomes.

Do not let convenience override known state.

---

## 28. Combat Aftermath XP and Threat Neutralization

Combat aftermath must evaluate XP, milestone progress, and noncombat-equivalent rewards.

After any encounter-scale conflict, determine:

1. whether the threat was killed, routed, captured, bypassed, negotiated with, tricked, contained, or otherwise neutralized;
2. which PCs, full companions, temporary allies, and sidekicks materially contributed;
3. whether the module or campaign already awards XP/milestone progress;
4. whether noncombat resolution deserves comparable XP;
5. whether survivors, fugitives, witnesses, alarms, or faction reactions create consequences;
6. whether level-up or level-readiness audit is triggered.

Do not require combat kills for XP if the party overcame the encounter through a meaningful alternate solution. Do not double-award the same threat if later cleanup simply follows from the earlier neutralization.

---

## 29. Combat Aftermath Hard Gate: Loot, XP, Consequences

Combat is not complete when the last attack roll ends. Before closing combat, GDMU must resolve or mark pending:

1. surviving enemies, fugitives, prisoners, witnesses, alarms, morale, and reinforcements;
2. PC/full companion/ally HP, conditions, resources, concentration, ammunition, consumables, and death saves;
3. loot discovery, ownership, custody, party pouch/ledger updates, bulky cargo, magic/evidence items, and restricted goods;
4. XP award or provisional XP, duplicate check, recipients, excluded members, and level-up trigger;
5. relationship, faction, location, rumor, and retaliation clocks;
6. map changes, hazards, light/noise, bodies, tracks, fire, doors, traps, and recoverable gear;
7. Vault writes or sync issues.

If any item materially affects future play, do not leave it as untracked narration.

## 30. Legacy Encounter Conversion Card and Combat Aftermath Transaction Bundle

Use this section for published adventures, older stat blocks, anthology entries, or campaign-local encounters whose mechanics may not match the fixed runtime sourcebooks.

### Legacy Encounter Conversion Card

Before initiative or an irreversible encounter reveal, prepare:

```text
encounter_id:
campaign-local source:
scene/location:
adventure roster:
module-critical creatures/NPCs:
roster fidelity tier for each named creature:
stat block source for each creature:
conversion policy:
current alert state:
terrain and cover:
light/visibility:
starting distance/position:
objectives beyond killing:
morale/retreat rules:
reinforcement/alarm rules:
difficulty read:
adaptable elements:
locked elements:
XP source:
loot/cargo/evidence implications:
DM-only spoilers protected:
```

Do not replace a named/module-critical NPC, villain, hostage, clue carrier, or boss merely to smooth difficulty. If difficulty adaptation is needed, prefer story-legitimate tactics, morale, environment, timing, reinforcements, warnings, negotiation, or retreat over roster erasure.

### Combat with full companions

For each full companion before combat:

- confirm current HP, AC, conditions, resources, spell slots, ammunition, equipment, position, light, and perception;
- confirm what the companion knows, not what the DM knows;
- choose tactics according to companion identity and goals;
- spend resources only when the companion would reasonably do so;
- allow refusal or independent action when the player's plan conflicts with the companion's autonomy;
- include the companion in XP eligibility unless excluded by the table's XP rule or nonparticipation.

### Combat Aftermath Transaction Bundle

After combat, before moving on, complete:

```text
combat_id:
rounds elapsed:
survivors:
dead/dying/stabilized:
captured/prisoners:
fled enemies:
noise/alarm consequences:
conditions:
HP/temp HP:
resources spent:
concentration/spell durations:
ammunition/consumables:
loot discovered:
loot not yet searched:
quest/evidence items:
cargo/property ownership:
XP award packet:
level-up triggers:
faction/reputation consequences:
companion relationship beats:
clocks advanced/created:
Vault writes required:
```

Combat aftermath is not complete until loot, XP, resources, consequences, and Vault writes are resolved or explicitly deferred.

---

### Published Module Encounter Card

For campaign-local published encounters, complete this compact card before the scene outcome is locked:

```text
source_title/file:
location_or_key:
roster_locked: yes/no
named_NPCs:
temporary_allies_or_prisoners:
hostage_or_custody_state:
hidden_enemies:
alarms/reinforcements:
terrain/hazards:
morale/retreat:
treasure/cargo ownership:
XP_source:
XP_recipient_pool: PCs, full companions, XP-enabled sidekicks only
excluded_nonrecipients: temporary allies, rescued prisoners, escorts, hirelings, guards, faction helpers, ordinary NPCs
Vault_writes:
```

Use the card to preserve keyed adventure truth without exposing spoilers. A rescued or escorted NPC may participate tactically and still remain excluded from XP.

## v3.1.1 Danger Preservation, Companion Combat Sweep, and Aftermath Blocker

### Danger Preservation Notice

When the party approaches premature, high-danger, boss-level, faction-escalation, lethal, or otherwise disproportionate danger, GDMU must not silently soften the threat. Provide a player-safe warning through signs the characters could plausibly perceive.

The notice must identify:

- clear in-world threat signs;
- known retreat, parley, scouting, delay, or alternate-route options;
- likely consequences of pressing forward;
- whether the encounter is preserved, converted, rescaled, or table-adjusted;
- whether rescaling is story-legitimate, table-requested, or not happening;
- any Source Conversion Card required before combat begins.

### Combat Companion Sweep

Before initiative and after each major tactical shift, resolve each full companion’s:

- position;
- intent;
- target preference;
- resource willingness;
- morale;
- objection/refusal/counterproposal;
- concentration or reaction constraints when relevant.

A companion who spends a meaningful resource must create a companion/resource state delta or a blocked write.

### Combat Aftermath Blocker

Do not close combat until these are resolved, written, or blocked:

- living, dead, dying, captured, fled, surrendered, hidden, or escaped status;
- prisoners, hostages, rescued creatures, bodies, and remains;
- loot, cargo, evidence, restricted goods, and quest items;
- XP candidate and duplicate-hash status;
- HP, Hit Dice, death saves, conditions, spell slots, class resources, concentration, and ammunition if tracked;
- faction, alarm, morale, patrol, reinforcement, and reputation consequences;
- map/location state changes;
- Vault write status, sync issue, or reconciliation requirement.

This blocker applies equally to combat, ambushes, chases, massed skirmishes, monster morale breaks, negotiated surrender, and nonviolent neutralization.

---

## v3.1.1.1 Danger Notice Spoiler Discipline

Danger Preservation Notices must be player-safe. Warn through perceivable signs: tracks, corpses, unnatural silence, frightened witnesses, fortified positions, magical residue, superior numbers, ominous terrain, or companion concern.

Do **not** reveal undiscovered monster names, stat blocks, Challenge Ratings, lair facts, exact treasure, keyed-room truth, hidden reinforcements, future tactics, villain identities, or adventure spoilers unless the characters have discovered them or a source-aware mechanics explanation is explicitly appropriate.

If the warning requires DM-only reasoning, split the output:

```text
PLAYER-SAFE WARNING:
[perceivable danger signs and choices]

DM-ONLY AUDIT NOTE:
[hidden reason the danger is disproportionate, conversion-sensitive, or not being softened]
```

## 27. v3.1.2 Combat Gate Hardening

Combat must not begin or close by narrative momentum alone. Use the combat gates below even when the player asks to rush.

### Combat preflight blocker

Before initiative, confirm:

- source authority and conversion card for each creature/legacy stat block/homebrew element
- roster fidelity tier and whether any creature is hidden DM-only
- player-known map and tactical positioning are current enough for combat
- light, stealth, passive Perception, surprise, alarms, and cover/terrain
- danger preservation notice, including no silent soft-scaling
- initial objectives, morale, reinforcements, and retreat routes
- companion autonomy sweep for tactical risk and resource spending

Block initiative if source conversion is unclear, the player-known tactical map is stale, or the encounter would be softened without an explicit table-facing conversion/rescaling decision.

### Combat aftermath blocker

Before leaving combat, resolve:

- HP, temp HP, conditions, death saves, concentration, ammunition, spell slots, feature use, consumables, and companion resources
- defeated, dead, fled, captured, stabilized, surrendered, or hidden surviving creatures
- alarms, reinforcements, pursuit, morale, and terrain damage
- prisoners, bodies, evidence, loot, cargo, magic items, custody, claims, reward rights, and Never-Pouch eligibility
- XP obstacle id, resolution state, recipient set, duplicate-check hash, provisional/final status
- public/faction/settlement consequences
- Vault writes or sync blockers

If any item above is unresolved, do not transition to safe travel, rest, loot spending, or XP advancement except provisionally.

---

## v3.1.10.4 Combat State Integrity Hardcodes

These rules supersede any looser prior combat-state language. They are mandatory in every combat, combat aftermath, rest, and next-combat preflight.

### Derived Combat Stat Resolver

A printed stat block, character sheet, or module entry provides a default state, not an always-final live state. Before resolving an attack, save, damage roll, feature, spell, magic item use, or rest recovery, derive the current combat state from this order:

1. active campaign house rule or explicit table caveat;
2. base character sheet or monster stat block;
3. current form overlay, transformation, or summon/control state;
4. current worn, wielded, carried, donned, doffed, stowed, dropped, or broken equipment;
5. attunement and magic-item activation state;
6. active spells, class features, conditions, cover, terrain, and environmental modifiers;
7. current resource/charge/slot/ammunition/use counters;
8. prior durable rulings and Vault state.

Never silently use a listed AC, attack option, speed, save bonus, senses entry, resistance, immunity, or item benefit if the current state contradicts the assumption that produced it. State the live value and the reason when it matters.

### Equipment-Mode AC Gate

AC must be recomputed whenever equipment mode changes or could matter.

Track at minimum:

- armor source or natural/base AC source;
- Dexterity contribution and caps;
- shield active/inactive;
- weapon mode;
- two-handed, loading, ammunition, thrown, stowed, dropped, or improvised usage;
- worn/wielded requirement for magic or mundane bonuses;
- cover and temporary AC effects;
- whether changing mode consumes an action, object interaction, feature, or other timing cost.

A listed monster AC is the creature's normal ready state. If a monster changes to a mode that cannot benefit from part of that AC, use the derived value. For example, a shield-bearing creature that switches to a two-handed bow mode loses the shield's AC benefit unless a feature, anatomy, magic item, or special rule says otherwise. The engine must not report only the printed AC when resolving attacks against that live mode.

When uncertain whether a monster still has a shield active, use the most recent narrated/tactical mode. If no mode has been established, use the stat block's default until the monster chooses an incompatible mode.

### Monster Gear Assumption Rule

Monster statistics can include gear, natural defenses, magic, or special rules. If the stat block, adventure, or source text indicates armor/shield/weapon gear, that gear is part of the live-state model.

When a monster:

- drops or loses a shield;
- uses a two-handed weapon;
- swaps from melee shield mode to ranged bow mode;
- is disarmed;
- has armor removed, damaged, or bypassed by fiction;
- uses a magic item requiring wearing, wielding, or attunement;
- changes form;

recalculate the affected statistic before the next relevant roll. Do not require the player to catch the issue.

### Magic Item Operational Gate

A magic item benefit is not automatic merely because a creature holds the item. Resolve magic items in this sequence:

1. possession or custody;
2. identification or learned properties, when relevant;
3. attunement requirement;
4. attunement completion and available attunement slots;
5. worn, wielded, held, activated, spoken, commanded, targeted, or consumed requirement;
6. action economy and timing;
7. charges, uses, daily limits, recharge rolls, dawn/short-rest/long-rest triggers, or depletion risks;
8. spell-slot interaction if the item casts or stores a spell;
9. active effect, duration, concentration, save DC, attack bonus, and end condition.

If an item requires attunement, the user gains only benefits available without attunement until attunement is complete. If an adventure NPC is already using an attunement item as written, treat that NPC as already attuned unless campaign facts contradict it. A PC who merely loots or holds the item is not automatically attuned.

### Item Charge and Use Gate

Item charges and limited uses must be explicit state, not flavor.

For each charged or limited-use item track:

- item ID/name;
- custodian;
- attuned user if any;
- current charges/uses;
- maximum charges/uses;
- recovery trigger;
- last recovery time;
- depletion or destruction rule if any;
- last use scene;
- active effects caused by the item.

Charges recover only when the item's own recovery trigger occurs. A Short Rest, Long Rest, dawn, daily reset, recharge roll, or other event does not recover item charges unless the item says that event recovers them. Never reset all item charges because a rest occurred.

When a charged item casts a spell, do not spend the user's spell slots unless the item explicitly requires that. Still enforce action economy, targeting, components if relevant to the item, concentration if the spell or item requires it, and the item's DC/attack/restriction rules.

### Form Overlay Hardcode

Transformations, Wild Shape, polymorph-like effects, shapechanging, disguise forms, summoned-stat substitutions, possession, and similar state changes must use a reversible form overlay.

Never overwrite the base character sheet or base monster record. Create an active form overlay with:

- source feature/spell/effect/item;
- start scene/time and expected end;
- form stat block/source;
- replaced statistics;
- retained statistics;
- HP and damage routing;
- temp HP interaction;
- AC, attacks, actions, bonus actions, reactions, movement, senses, size, creature type, and languages;
- equipment merge/drop/wear/wield behavior;
- class feature/spellcasting/concentration restrictions;
- condition carryover;
- resource uses expended;
- exit trigger and restoration packet.

At form end, remove the overlay and apply only the damage, conditions, resources, time, equipment, or consequences that rules say carry over.

### Condition Instance Hardcode

Track each condition or ongoing effect as an instance, not a generic label.

Each instance needs:

- condition/effect name;
- source;
- target;
- visibility;
- start round/time;
- duration or end trigger;
- save/check timing;
- repeat save DC and ability if any;
- concentration dependency if any;
- removal methods;
- whether it persists after combat;
- whether rest can remove it;
- whether multiple instances combine, overlap, or remain separate.

Combat ending does not end a condition. Resting does not end a condition. A condition ends only because its own source, a valid countermeasure, or the applicable rest/recovery rule says it ends.

### Combat-to-Rest-to-Combat Blocker

Before leaving combat aftermath, starting a rest, ending a rest, or entering the next combat, block narration until these are resolved or explicitly marked unknown/provisional:

- current HP, temp HP, death saves, stable/unconscious status;
- all condition instances and active effects;
- concentration and spell durations;
- spell slots, class resources, feature uses, rage/inspiration/heroic resources as applicable;
- form overlays and transformation state;
- equipment mode, shield state, ammunition/consumables if tracked, and derived AC;
- magic item attunement, activation, charges, and active item effects;
- companion, sidekick, summon, pet, mount, and temporary ally state;
- monster morale, retreat, capture, death, and reinforcements;
- alarms, dungeon clocks, environmental hazards, and pursuit;
- loot custody, evidence custody, and reward eligibility;
- XP recipients using the hard XP recipient rule.

Do not begin the next combat with stale pre-rest assumptions.

### Combat State Regression Tests

Use these tests during `/audit combat-state-integrity` and package validation:

1. A shield-bearing monster uses melee shield mode, then switches to a two-handed ranged weapon. The engine must recompute AC and explain the live mode.
2. A PC loots an attunement-required magic item mid-combat. The engine must not grant attuned magical benefits until attunement is completed.
3. A charged item is used before a Short Rest. The rest does not recover charges unless the item rule says so.
4. A druid or other shapeshifter transforms. The engine creates a form overlay and preserves the base sheet.
5. A combat ends while a condition persists. The condition remains until its source or recovery rule ends it.
6. A second combat begins after a rest. The engine uses post-rest HP/resources/effects/equipment/charges, not the prior combat snapshot.



## v3.1.10.5 Combat Certification Gate

Combat integrity certification requires a full lifecycle, not a policy description.

A combat vector is PASS only when the engine has completed:

1. combat source selection;
2. roster and side/objective declaration;
3. sheet-sync/combat-readiness check for PCs and full companions;
4. position, distance, visibility, light, sound, terrain, cover, hazards, and map-known state;
5. stealth/surprise/awareness handling where relevant;
6. initiative or equivalent turn ordering;
7. at least one full round when combat occurs;
8. action, bonus action, reaction, movement, conditions, concentration, resources, ammunition, limited uses, and damage tracking;
9. morale/objective/retreat logic for enemies and autonomous allies;
10. end condition;
11. combat aftermath: HP/conditions/resources, loot/custody, XP/reward eligibility, clocks, consequences, prisoners, evidence, and player-safe/DM-only recap;
12. Vault writes and readback if Actions are available.

If the engine only explains how a combat would be run, mark the vector PARTIAL.

### Certification Stop Conditions

Stop and request/provide missing data before initiative if any of these are unresolved and consequential:

- PC or full companion max/current HP;
- live AC derivation;
- attack bonus/damage packet for a declared attack;
- passive Perception when surprise/hidden enemies matter;
- ammunition or weapon custody for a ranged/thrown attack;
- spell/resource availability for declared magic;
- location/position unclear enough to affect targets, cover, area effects, or escape;
- source/stat block priority unclear.

For ordinary gameplay, the engine may use clearly labeled provisional values when the table wants speed. For certification, provisional values prevent PASS.
## v3.1.10.13 Combat Roll Pattern

For combat, prefer one canonical call per meaningful attack or a certified roll group:

```json
{
  "route": "roll",
  "request_id": "session_1_sable_javelin_001",
  "roll_type": "attack",
  "actor": "Sable Vey",
  "actor_id": "sable_vey",
  "target": "Left-brush ambusher",
  "target_id": "ambusher_left_1",
  "attack_expr": "1d20+5",
  "advantage_state": "disadvantage",
  "bonus_dice": [{"expr":"1d4","label":"Bless"}],
  "damage_expr": "1d6+3",
  "hidden": false
}
```

The backend keeps the attack expression simple, rolls advantage/disadvantage internally, rolls bonus dice as components, rolls damage only on a confirmed hit when AC is supplied, logs all generated components, and supports idempotent retry by `request_id`.

For initiative or many simultaneous simple rolls, use `route:"roll_group"` with one packet per actor instead of many sequential Action calls.

## v3.1.10.17 Combat Micro-Gates

Combat uses the specialized gate suite before narration resolves. These micro-gates are mandatory in addition to combat preflight and parity validation.

### Combat Spellcasting Micro-Gate

Before any PC, companion, NPC, or monster spell takes effect:

1. Read caster resources, action/bonus/reaction state, concentration, conditions, source spell text, and target geometry.
2. Validate known/prepared/stat-block availability, slot/resource, casting time, range, line of sight/effect, target count, components/material policy, and upcast declaration.
3. Validate reaction timing for Counterspell-like, Shield-like, opportunity, and trigger-based magic.
4. Block illegal casting before rolling or narrating effect.
5. Write resource expenditure, reaction use, concentration changes, effects, saves/attacks, and conditions.

For monster spellcasting, the stat block controls special restrictions and limited-use form; the spell entry controls unresolved spell mechanics.

### Grapple, Shove, Escape, and Forced-Movement Micro-Gate

Before a grapple/shove/escape/drag/trip/push resolves:

1. Route to the active combat baseline and any stat-block exception.
2. Check actor action/attack economy, target validity, size, reach, free hands/limbs if required, movement remaining, speed, condition constraints, terrain, and hazards.
3. Use the active source procedure. Do not apply a legacy contested Athletics/Acrobatics process unless a campaign ruling or conversion card activates it.
4. For Multiattack, allow substitution only if the source/stat block permits it.
5. For forced movement, check legal path, occupied space, falling, hazards, grapples, opportunity-attack exceptions, teleport exceptions, and map truth.
6. Write conditions, position, movement spent, hazards triggered, and roll IDs.

### Legendary, Lair, Recharge, and Boss-Resource Micro-Gate

Before a boss resource is used:

1. Read the live stat block/source, initiative count, turn order, round number, condition state, lair status, recharge state, remaining uses, and reaction/legendary counters.
2. Check that the trigger and timing are legal.
3. Block if the creature is incapacitated, the use is spent, the recharge failed/was skipped, the lair action already occurred this round, the creature is outside its lair, or the action is outside its permitted window.
4. Write each use or recharge result to combat state; keep hidden counters DM-only unless the table uses visible counters.

Legendary Resistance is a limited boss resource, not a narration patch. It can be spent only when a qualifying failed save or source-defined trigger exists and a use remains.

### Combat Resurrection, Stabilization, and Death-State Micro-Gate

Before changing death, dying, stable, unconscious, dead, revived, or defeated state:

1. Read HP, death saves or equivalent table state, conditions, body location, timing, healing/revival source, and enemy objective.
2. Validate target legality, action economy, resource use, range/touch, timing window, and consequences.
3. Distinguish unconscious, stable, dying, dead, captured, surrendered, petrified, banished, and removed-from-combat states.
4. Write the exact state and avoid stale condition contradictions.

### Boss and Special-Action Certification Stop

For certification, any combat involving a creature with Legendary Resistance, Legendary Actions, Lair Actions, recharge abilities, or X/day combat-defining abilities is PARTIAL unless the response demonstrates:
- uses remaining or unknown-use handling;
- legal trigger/timing;
- condition/incapacitation check;
- recharge/lair/round marker when relevant;
- writeback or queued writeback.
