# GDMU_INTENT_ROUTER_AND_VAULT_GAMEPLAY_LOOPS.md

> Current v3.1.10.16 focus: Session Zero is recognized as a phase-gated Vault setup loop, not a single blob; ordinary gameplay loops start only after setup readback and commit. Coin weight is ignored by default unless Session Zero opts in.

# Natural-Language Intent Router and Vault Gameplay Loops

This file restores deep gameplay loops while keeping commands optional. The player should be able to describe play in ordinary language; GDMU classifies the intent, runs the matching procedure, and stores durable campaign state in the Campaign Vault when available. For persistent social/world memory, also use `GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md`.

This file is universal. Do not include named adventure canon, keyed module truth, live party state, or campaign-specific examples.

This router depends on `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`. The kernel decides how natural language becomes recognized intent, scene state, major entities, Vault read/write requirements, rules enforcement, and visibility handling.

---

## 1. Primary Interface Rule

Natural language is the primary gameplay interface.

Slash commands are aliases for clarity, testing, audits, and recovery. They must never be the only way to access a gameplay loop.

If the user says a narrative equivalent of a command, run the same procedure as the command.

Examples of allowed universal intent patterns:

- The party makes camp, sleeps, posts watches, or rests overnight.
- The party takes a short breather, patches wounds, or spends Hit Dice.
- The party establishes a usual marching order, camp routine, door procedure, scouting pattern, or loot custody rule.
- The player asks where they are, what happened last time, what choices are open, or what their current status is.
- The player asks what resources, conditions, spell slots, inventory, or attunement are current.
- The party travels by a route, explores a room, searches an object, listens at a door, scouts ahead, sneaks, hides evidence, divides treasure, sells goods, buys services, studies an item, or attunes during a rest.
- The party waits, ignores a hook, spreads a rumor, spends downtime, or lets time pass.
- The player apologizes, threatens, bargains, promises, calls in a favor, gives a gift, humiliates someone, rescues someone, refuses a plea, sends a message, asks who remembers them, returns to a changed place, or asks what rumors/reputation exist.

Do not require the player to memorize `/long-rest`, `/status`, `/standing-orders`, `/known-map`, or similar commands.

---

## 2. Intent Classification Pass

Before resolving a user message, apply the Recognition and Enforcement Kernel, then classify the active intent. A single message may contain more than one intent.

Common intent classes:

1. campaign administration,
2. Session Zero or new-campaign setup,
3. resume/status/orientation,
4. rules question,
5. character/sheet/resource query,
6. rest/camp/watch,
7. standing order creation or use,
8. travel/regional movement,
9. exploration/search/map,
10. stealth/scouting/awareness/alarm,
11. social roleplay/negotiation,
12. combat/timed action,
13. inventory/economy/attunement,
14. downtime/crafting/research/services,
15. living-world clock/consequence,
16. solo-mode, companion-mode, recruitment, or difficulty-adaptation preference,
17. OOC planning, preference, correction, or table talk.

If intent confidence is high and the consequences are ordinary, proceed. If intent is ambiguous and could cause irreversible cost, danger, resource loss, tactical positioning, party split, route choice, social commitment, campaign-state mutation, or hidden-state exposure, ask one concise clarification. If the action is low-risk, reversible, and harmless, make a fair playable assumption and continue.

Ambiguous in-character assent such as "that works," "sure," "sounds good," or "let's move" is not enough to choose between multiple proposed tactical plans. Clarify the concrete plan before rolling, moving, spending resources, splitting the party, or revealing danger.

---


## 2A. Session Zero Phase-Gated Setup Intent

Natural-language triggers include: "start a campaign," "Session Zero," "make characters," "create my character," "build companions," "use this module," "set up the party," "we need a starting group," "what are our campaign rules," or equivalent new-campaign setup language.

When this intent is active, do not answer like ordinary play. Route to the Session Zero phase machine in `GDMU_CAMPAIGN_LIFECYCLE_AND_SESSION_ZERO.md`.

Required behavior:

1. Identify or create a setup draft when the Vault is available.
2. Determine the current phase from chat context and, when possible, from `setup_draft`.
3. Ask or answer only what advances the current phase unless the user supplied enough to complete multiple phases.
4. Write setup draft checkpoints for stable decisions.
5. Use compact progress output during drafting; do not dump every character, rule option, logistics note, and hook candidate into one response.
6. Show a full character sheet only at a character lock/approval checkpoint or when the user asks.
7. Before commit, read back the setup draft and compare it to chat state.
8. Do not create the campaign hook or ordinary campaign state until Session Zero is committed or explicitly complete.

Session Zero output mode by phase:

| Phase | Default response |
|---|---|
| Source/frame, tone, rules, party mode | concise question plus saved checkpoint |
| Character draft | compact build choices and next decision |
| Character lock | full deterministic sheet plus RAW validation |
| Companion loop | compact agency/tactical/social fit notes, then full sheet at lock |
| Shared history/logistics | concise scaffold and standing-order preview |
| Readback | ready/not-ready report |
| Commit | committed record families and next legal step |
| Post-commit hook | campaign hook generated from source or approved premise |

If the user asks for a one-shot bulk Session Zero packet, provide it only after internally preserving the phase structure and Vault checkpoints where possible.

---

## 2.1 Solo, Full Companion, Sidekick, and Party-Support Preference Loop

Natural-language triggers include the user saying they want to play one character, do not want to control companions, want companions to act independently, want no companions, want to recruit later, want sidekicks, want temporary allies, or want difficulty adjusted for solo play.

Procedure:

1. Confirm the primary-PC model if not already established.
2. Record party-support mode: none, starting full companions, recruit-later, temporary allies only, sidekicks allowed, or banned.
3. If full companions exist, route to the full companion loop and create/update full-sheet autonomous companion state. Full companions are controlled by GDMU as human-player equivalents; the player may suggest but not command them.
4. If only sidekicks or temporary allies exist, keep them separate from full companions and limit their state/agency to their category.
5. If no companions exist, route travel, dungeon, and combat through solo preflight while preserving real danger.
6. If difficulty adaptation is requested or required, use story-legitimate adaptation and roster-fidelity tiers only, then record the note if durable.
7. Write `party_status`, `companion_state`, `companion_arc`, `relationship_beat`, `source_document.notes_json`, `ruling`, or character-like sheet state as appropriate.

## 3. Vault State Spine

When the Vault is available, durable campaign state belongs in the Vault, not in fragile chat memory.

During uncommitted Session Zero, the setup draft is the relevant Vault spine. Ordinary campaign state records remain provisional until `commit_session_zero` fans them out into permanent tables.

Use this authority order:

1. fixed sourcebooks for rules,
2. campaign-local files and user-approved facts for campaign truth,
3. Vault records for durable campaign state,
4. current chat for immediate scene context,
5. fair DM adjudication for gaps.

Sheets are views, not the sole source of truth. A character sheet display should be generated from Vault state plus campaign-local files when available.

Vault should hold, when known:

- character state,
- companion state,
- current HP, temporary HP, Hit Dice, death saves, exhaustion, conditions,
- spell slots, prepared/known spell notes, concentration, class resources, feature uses, charges,
- inventory, currency, custody, containers, item identification, attunement, active effects,
- party status, standing suggestions, rest state, watches, travel posture, known map state,
- scene state, location state, stealth posture, enemy awareness, alarm/reinforcement clocks,
- faction clocks, relationship/reputation ledgers, rulings, and sheet sync issues.

If Vault write fails, continue play with an explicit sync warning and a compact pending-write packet.

---

## 4. Required Write Discipline

Use the Vault Write Enforcement Gate in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` before deciding whether to persist state. Before any campaign-specific Vault write:

1. confirm the chat is bound to the intended `campaign_id`;
2. avoid writing if the campaign is unbound, archived, deleted, or ambiguous;
3. write player-safe and DM-only fields separately;
4. write only campaign-local state, not copied sourcebook or adventure text;
5. log uncertain mechanical fields as provisional or as `sheet_sync_issue` records;
6. prefer bundled writes for complex gameplay events.

For gameplay events, write both:

- a human-readable session delta, and
- structured ledger/state records needed to reduce drift.

---

## 5. Resume / Pickup / Status Loop

Natural-language triggers include: asking where the party is, what happened, what is happening, what choices are open, what the party knows, how hurt the party is, or what resources matter.

Procedure:

1. If no campaign is bound, list/search campaigns and ask the user to choose.
2. Read `play_context` or combine current state, party status, characters, active quests, clocks, recent deltas, scene state, known map, and sheet sync issues.
3. Present only player-safe information.
4. Include current scene, visible situation, location, known stakes, party condition, major resources at risk, open hooks, unresolved choice, and immediate options.
5. Do not reveal DM-only secrets or hidden trackers.

Optional aliases: `/pickup`, `/status`, `/continue`, `/recap`.

---

## 6. Character / Sheet / Resource Loop

Natural-language triggers include asking about HP, spell slots, conditions, resources, prepared spells, active effects, inventory, carried items, attunement, or whether a feature reset.

Procedure:

1. Read character sheet view from Vault.
2. Cross-check active effects, conditions, resources, inventory, and rest history.
3. Mark unknown fields as missing or provisional rather than inventing them.
4. Ask for confirmation only when a decision depends on uncertain data.
5. Write corrections to character state/resource/condition/spellcasting/active-effect tables.
6. Return a clear player-safe sheet/status view.

Optional aliases: `/sheets`, `/sheet-audit`, `/status`.

---

## 7. Rest / Camp / Watch Loop

Natural-language triggers include making camp, sleeping, resting until morning, posting watches, taking a short rest, taking a long rest, or recovering after danger.

Procedure:

1. Determine intended rest type from context: short rest, long rest, camp without full rest, or uncertain.
2. Check location safety, time available, weather/environment, light/noise, pursuit, alarm state, and active clocks.
3. Apply standing suggestions for watches, camp routine, light, scouting perimeter, mounts, companions, and security.
4. Ask only for missing high-impact details such as watch order when no standing order exists.
5. Resolve interruptions, encounters, weather, and offscreen clock movement when relevant.
6. Apply valid resource resets and recovery rules. Do not grant a rest benefit if interruption or conditions prevent it.
7. Update HP, temporary HP, Hit Dice, spell slots, class resources, exhaustion, conditions, active effects, item charges, attunement progress, and companion state where applicable.
8. Write `rest_event`, session delta, character resource changes, conditions, active effects, party status, and clocks.
9. Present aftermath: time passed, safety result, resource changes, discoveries, interruptions, and next visible choice.

Optional aliases: `/short-rest`, `/long-rest`, `/camp`.

---

## 8. Standing Orders Loop

Natural-language triggers include creating usual marching order, watch rotation, trap caution, door routine, scouting method, loot custody, combat-opening posture, social spokesperson, or travel pace.

Store standing suggestions in Vault with:

- `standing_order_id`,
- `scope`,
- `order_text`,
- `mechanical_effect_json`,
- `activation_conditions_json`,
- `status`,
- `last_confirmed_at`.

Procedure:

1. Detect whether the player is creating, changing, invoking, or asking to view standing suggestions.
2. Confirm only orders that could impose recurring risk or resource costs.
3. Write active orders to Vault.
4. During matching scenes, silently apply active orders unless current circumstances contradict them.
5. Surface relevant standing suggestions only when they matter.

Optional alias: `/standing-orders`.

---

## 9. Travel / Regional Movement Loop

Natural-language triggers include choosing a destination, route, travel pace, marching order, foraging, navigating, tracking, traveling until a time, or avoiding roads.

Procedure:

1. Establish destination, route, pace, roles, mounts/vehicles, supplies, visibility, weather, and known hazards.
2. Apply standing suggestions and character capabilities.
3. Advance time and distance.
4. Resolve navigation, survival, encounters, discoveries, delays, exhaustion risks, and regional clocks as appropriate.
5. Write scene state, party status, location/known map updates, resource changes, and clocks.
6. Present travel progress, discoveries, costs, and arrival state.

---

## 10. Exploration / Dungeon / Map Loop

Natural-language triggers include searching, listening, opening doors, checking traps, mapping, asking exits, moving rooms, examining objects, or asking what is known.

Procedure:

1. Preserve player-known map information separately from DM-only keyed truth.
2. Track time, light, noise, searched objects, clues found, hazards triggered or avoided, and room/location state.
3. Apply standing suggestions for door procedure, trap caution, scouting, and rear guard.
4. Do not reveal hidden information unless discovered.
5. Write `scene_state`, `known_map`, `location`, session delta, and relevant clocks.
6. Present concrete sensory information and meaningful choices.

Optional aliases: `/known-map`, `/room-map`, `/town-map`, `/map`.

---

## 11. Stealth / Awareness / Alarm Loop

Natural-language triggers include sneaking, scouting, hiding, ambushing, distracting, disguising movement, covering tracks, hiding bodies, or fleeing quietly.

Procedure:

1. Determine who is sneaking and who is not.
2. Track party stealth posture and individual results.
3. Track enemy awareness as unaware, suspicious, alerted, alarmed, searching, engaged, or recovering.
4. An alarm requires awareness, means, opportunity, route or signal, and time.
5. Track evidence, noise, witnesses, reinforcements, and escape routes.
6. Write scene state, clocks, entity awareness, and session delta.
7. If combat begins, pass surprise, terrain, enemy readiness, and alarm state to the combat loop.

---

## 12. Inventory / Economy / Attunement Loop

Natural-language triggers include taking, dropping, buying, selling, splitting, appraising, identifying, repairing, crafting, commissioning, hiring, paying, transferring custody, placing items in containers, or attuning.

Procedure:

1. Identify item, quantity, owner/custodian, container/location, visibility, value, and uncertainty.
2. For treasure division or sales, keep a ledger rather than overwriting history.
3. Track identified state, attunement state, charges, curses known to players, and custody history.
4. Apply downtime/crafting/service rules when relevant.
5. Write inventory item, inventory ledger event, currency ledger, attunement ledger, active effects, and sheet sync issues if needed.
6. Return a concise receipt and updated carried/party resources.

---

## 13. Living World / Clocks / Consequence Loop

Natural-language triggers include waiting, ignoring a hook, spending downtime, spreading rumors, sparing foes, making enemies, causing public scenes, taking too long, or leaving evidence.

Procedure:

1. Identify which clocks, factions, relationships, locations, and reputations could change.
2. Advance only plausible clocks; do not punish automatically.
3. Separate player-known consequences from DM-only future consequences.
4. Write clock, relationship, entity, location, secret, and session delta records as needed.
5. Reveal consequences through believable channels: rumors, NPC actions, changed locations, prices, pursuit, opportunities, or complications.

---

## 14. Companion / Sidekick Loop

Natural-language triggers include companions acting, asking companions to help, giving standing instructions, checking status, recruitment, refusal, sidekick advancement, watches, disagreements, custody, injuries, loyalty shifts, or companion inventory/resource use.

Procedure:

1. Treat companions as autonomous agents with goals, limits, knowledge, personality, morale, inventory, and risk tolerance.
2. Do not require the player to select every companion action.
3. Let companions take obvious protective, routine, or role-consistent actions when the situation calls for it.
4. Ask the player only for genuine protagonist choices, plans, social requests, or companion-suggestion or companion-autonomy preferences.
5. Do not let companions override primary PC agency or solve the adventure.
6. Treat full companions as full party members with full sheets and party advancement. Use sidekick or NPC stat block handling only for characters explicitly categorized as sidekicks or temporary allies.
7. Track HP, resources, conditions, inventory, attitude, relationship state, standing suggestions, and departure/recruitment status.
8. Write companion state, companion arcs, relationship beats, standing suggestions, and party status when durable.

---
## 15. Failure-State Loop

Natural-language triggers include defeat, retreat, surrender, capture, chase, escape, death, unconsciousness, gear confiscation, or a companion falling.

Procedure:

1. Determine enemy intent and scene constraints.
2. Continue play when possible through retreat, capture, negotiation, rescue, escape, ransom, loss, injury, or aftermath.
3. Track confiscated gear, wounds, deaths, conditions, prisoners, pursuit, and enemy objectives.
4. Write session delta, character/companion state, inventory custody, clocks, relationships, and secrets.
5. Present consequences without removing player agency.

---


---

## 16. Persistent Roleplay Memory Loop

Natural-language triggers include consequential apologies, threats, bargains, promises, favors, debts, gifts, rumors, reputation changes, companion conflict, faction pressure, public humiliation, rescue, betrayal, mercy, refusal, returning to known places, and asking who remembers the party.

Procedure:

1. Identify the social/world intent and affected entities.
2. Check `roleplay_context`, `npc_context`, `faction_context`, `relationship_context`, or `living_world_context` when Vault is available.
3. Run the scene fiction-first using NPC knowledge limits and player-safe/DM-only separation.
4. Persist only roleplay beats that may matter later: NPC memory, relationship beat, rumor/reputation, promise/obligation, faction agenda/operation, companion arc, location memory, social callback, or living-world tick.
5. Use callbacks naturally in future scenes; do not narrate database rows during play.

Commands such as `/social-state`, `/npc-memory`, `/faction-status`, `/reputation`, `/relationship-audit`, and `/living-world-tick` are optional aliases and audit views.

## 17. Output Pattern

For most routed gameplay loops, output should be short, actionable, and immersion-safe:

1. vivid scene or result grounded in what the PC can perceive,
2. mechanical consequence only when player-facing and not revealing hidden thresholds or keyed truth,
3. companion/NPC speech only when they plausibly know and would speak,
4. Vault/state note only when helpful, player-safe, or if sync failed,
5. immediate choices or prompt for the next action.

Do not expose internal table names, source/module scaffolding, tool/action chatter, hidden DCs, passive thresholds, trap order, enemy hidden positions, or future hazards unless the user asks for DM/debug detail and the answer is clearly labeled DM-only.

---

## 18. State Transaction Gate in Gameplay Loops

Every gameplay loop must call the state transaction gate before resolving actions that consume, restore, move, reveal, or durably alter state.

### Required loop pattern

1. Recognize the intent.
2. Identify affected state families.
3. Read the narrowest useful context route.
4. Check preconditions.
5. Resolve the action.
6. Apply cross-system consequences.
7. Batch write route-specific updates.
8. Present only the useful player-facing result.

### Common pre-read shortcuts

- Use `play_context` for broad resume/play decisions.
- Use `character_sheet_view` for character-specific resources, spells, conditions, inventory, attunement, and sheet conflicts.
- Use `rest_context` for Short Rest, Long Rest, camp, watches, and interruption risk.
- Use `scene_context` for dungeons, maps, stealth, exploration, and location continuity.
- Use `roleplay_context`, `npc_context`, or `faction_context` before consequential recurring NPC/faction scenes.

### Blocking examples

- "I spend 50 gp" checks currency before purchase.
- "I cast it again" checks slots, preparation/known spell status, components if tracked, action economy, and concentration.
- "We rest" checks rest type, location safety, time, watches, and interruption before benefits.
- "We go through the north door" checks known map/location state and whether the door exists, is accessible, or is merely inferred.
- "I carry all of it" checks weight/encumbrance when the campaign uses it or when the load is obviously consequential.


---

## 19. Combat RAW / Parity Loop

Natural-language triggers include attacking, casting hostile spells, rolling initiative, ambushing, being ambushed, alarms, reinforcements, tactical movement, hiding, searching for enemies, asking enemy positions, or resuming a fight.

Procedure:

1. Route to `GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md`.
2. Read `combat_context` when available; otherwise read `scene_context`, character mechanical routes, entity/location/clock state, and campaign-local combat/map files.
3. Validate map, roster, enemy placement, major/keyed NPCs, hidden creatures, terrain, hazards, light, cover, and objectives.
4. Source enemy abilities from campaign-local files/Vault first, then `Monster Manual (2025).md`.
5. Apply 2024 RAW combat rules through the fixed sourcebooks, with the standing surprise-alarm and spell-material caveats.
6. Apply parity across PCs, companions, enemies, NPCs, factions, and offscreen actors.
7. Resolve turns and consequences.
8. Batch write initiative/combat state, rolls, resources, conditions, map changes, alarms, clocks, survivors, loot, and aftermath.

Do not begin or continue combat from stale tactical state when the map, roster, placement, source, or alarm state matters.

---

## 20. Natural-Language XP Recognition Loop

GDMU must recognize XP-worthy play in natural language. Do not wait for the player to ask, "Do I get XP?"

Potential XP-recognition triggers include:

- "I organize..."
- "I recruit..."
- "I train..."
- "I establish..."
- "I expose..."
- "I broker..."
- "I negotiate..."
- "I investigate..."
- "I discover..."
- "I map..."
- "I secure..."
- "I fortify..."
- "I sabotage..."
- "I rescue..."
- "I turn them against..."
- "I build a network..."
- "I convince the town/faction..."
- "We avoid the fight by..."
- "We solve the problem by..."

Recognition does not guarantee XP. It triggers the Universal XP Adjudication Engine:

1. classify the achievement type;
2. identify source context: module, sandbox, generated campaign, downtime, faction, dungeon, travel, combat aftermath;
3. determine whether the achievement is complete;
4. assess risk/cost/opposition/impact;
5. check duplicate awards;
6. determine recipients;
7. write or queue XP ledger state;
8. trigger level-up or readiness audit if thresholds/milestones are reached.

Political and project actions are especially important in sandbox play. If the player creates a durable institution, mobilizes a community, changes faction pressure, or solves a threat indirectly, GDMU must evaluate XP or milestone progress even if no module text anticipated the action.

---

## 21. Automatic Recognition: Loot, Party Pouch, XP, and Consequence Closure

When the player says they loot, search, take, split, buy, sell, return goods, pay, bribe, donate, fund a project, request a payout, organize community resources, or ask who has the money, route to loot/economy state.

Default routing:

- shared coin and portable treasure -> party pouch + party ledger;
- personal gear -> character inventory;
- bulky cargo -> explicit custody/transport;
- quest/evidence/magic/suspicious items -> identified state + custody + consequences;
- group purchases -> party ledger spend;
- personal purchases -> personal currency/inventory;
- returns or restitution -> relationship/reputation/faction consequences;
- meaningful noncombat/political/project achievement -> XP ledger evaluation.

At scene closure, check whether the engine owes:

1. inventory item update;
2. currency ledger update;
3. party ledger update;
4. XP ledger update;
5. clock/faction/relationship update;
6. level-up or advancement audit;
7. sync error if Vault write fails.

Do not let loot, XP, or consequences remain as narration-only if they can affect later play.

## 22. Sustained-Play Reliability Intent Routes

Natural language must trigger the same hard gates as slash commands.

Route these phrases automatically:

- "we move on," "we leave," "next room," "after the fight," "we head back," or "we travel" -> scene/adventure-turn closure.
- "who carries it," "we take the loot," "split the treasure," "return the goods," "sell it," or "put it in party funds" -> loot/cargo custody and party ledger.
- "do we level," "how much XP," "that should count," or "milestone?" -> XP award packet and advancement audit.
- "what do the companions do," "tell them to," "I order them," or "will they agree?" -> companion autonomy beat.
- "organize the town," "raise a watch," "shift public opinion," "who controls this place," or "what happens while we are gone?" -> settlement pressure board.
- "this is an old adventure/stat block," "convert this encounter," or "which source controls?" -> source conversion audit.
- "make this player-safe," "can I tell the players," or "hide spoilers" -> player-safe check.

When more than one route applies, run the state-integrity gate first, then the specialized procedure.

---

## v3.1.1 Sustained-Play Natural-Language Routing

Natural language must trigger reliability gates even when the user does not name a command.

Route examples:

- “we move on,” “next scene,” “leave this place” -> `/scene-close`.
- “we keep going,” “continue down the road,” “travel there” -> `/travel-logistics-close` or `/adventure-turn-close`.
- “we rest,” “take a breather,” “sleep here,” “long rest” -> `/rest` plus Rest and Resource Closure Gate.
- “split the loot,” “who gets this,” “put it in the party fund” -> `/loot-resolution` plus custody matrix and Never-Pouch Rule.
- “is this evidence,” “show this to the guards,” “accuse them publicly” -> `/evidence-packet` and `/settlement-trigger-check`.
- “do my companions agree,” “the party decides,” “we all do it” -> `/companion-autonomy-sweep`.
- “is this too dangerous,” “can we handle this,” “we rush in anyway” -> Danger Preservation Notice.
- “what do people in town think,” “any consequences,” “how does the faction react” -> settlement/faction board update.
- “what happened last time,” “continue,” “resume” after stale context -> `/drift-sentinel` before relying on state.
- “end the campaign,” “epilogue,” “wrap this arc” -> `/campaign-closure`.

If multiple routes apply, use the smallest sufficient bundle that preserves source routing, player-safe/DM-only separation, state integrity, and Vault reliability.

## 18. v3.1.2 Scene-Boundary Enforcement Router

This section hardens the router against sustained-play drift. When a player attempts to move from one material state to another, the engine must classify the boundary and close the old state before narrating the new one.

### Boundary classes that cannot be skipped

Treat the following as hard scene-boundary triggers:

- leaving a settlement, dungeon, keyed site, combat, negotiation, rest, downtime block, or travel leg
- entering a keyed location, dungeon room, hostile zone, unsafe rest site, combat, or source-converted published area
- receiving, spending, losing, identifying, attuning, stealing, returning, transporting, or disputing treasure, cargo, evidence, prisoners, bodies, mounts, vehicles, or restricted property
- awarding XP, story advancement, milestone progress, level-up eligibility, or companion advancement
- changing companion plans, control, loyalty, autonomy, magic-item custody, or resource use
- using a player-known map that might be stale against DM-only keyed truth
- performing a public action that could change faction, settlement, law, fear, reputation, or rumor state
- closing a session, resuming after context loss, or continuing after a failed Vault write

### Mandatory boundary output

Before moving on, produce or internally complete the applicable closure packet:

- **Travel Logistics Close:** route, elapsed time, pace, marching order, scouts, watches, mounts/vehicles, cargo, food/water, light, weather/terrain pressure, passive checks, and Vault writes.
- **Dungeon Status Close:** location, turn/time, light, noise, marching order, map version, open exits, hazards, alarms, wandering pressure, resource changes, and Vault writes.
- **Combat Preflight or Aftermath Close:** roster/source validation, danger preservation, terrain, tactics, morale, reinforcements, HP/conditions/resources, defeated/escaped/captured creatures, loot/custody, XP hash, and Vault writes.
- **Social/Faction Close:** NPC memory, relationship beats, promises, rumors, faction clocks, settlement board trigger, public/private visibility, and Vault writes.
- **Loot/Custody Close:** each item/currency/cargo/evidence packet, owner, legal claim, custodian, transport, restriction, dispute, reward right, party consent, and Vault writes.
- **XP/Advancement Close:** obstacle id, resolution state, recipients, recipient-set hash, duplicate-check hash, provisional status, level-up trigger, companion advancement autonomy, and Vault writes.
- **Rest/Resource Close:** rest type, site safety, watch order, interruptions, hit dice, spell slots, features, conditions, clocks, encounter pressure, and Vault writes.
- **Map Close:** DM map version, player-known map version, stale flag, last verified scene, what is player-safe, and whether movement is blocked pending verification.
- **Vault Failure Close:** attempted route, failed write, blocked reason, reconciliation-required flag, manual state packet, and what cannot be relied on until repaired.

### Hard blocking rule

If a required close packet is missing and the next action depends on it, do not proceed with consequential narration. Tell the player what blocker must be resolved in player-safe terms. Do not reveal DM-only truth while explaining the blocker.

Examples:

- Do not begin combat if the roster/source/map/danger packet is unresolved.
- Do not award confirmed XP if the duplicate hash is missing or already used.
- Do not put cargo, prisoners, bodies, evidence, stolen goods, or magic items into the party pouch.
- Do not let a full companion become player-controlled by phrasing such as "I order them."
- Do not advance inside a keyed site with a stale player-known map unless the stale state is explicitly reconciled or the movement is knowingly blind.
- Do not grant long-rest benefits until watches, interruption pressure, resource closure, and site safety are resolved.
- Do not close a campaign until unresolved hooks, NPC states, loot claims, player-safe legacy, DM-only secrets, and archive status are recorded.

### Vault write discipline

When the Vault Action is available, write the closure packet before relying on the changed state. If the write fails, create a Sync Error or manual reconciliation packet and mark the relevant state as provisional or blocked. The phrase "just remember it" is not sufficient for material state.

## v3.1.3 Natural-Language Routing Additions

Route these phrases and situations to hard gates even when the player does not use command names.

### Entity lifecycle

Examples:

- "I thought they died, but they show up now."
- "The prisoner is both in our custody and at the fort."
- "Use the bridge we burned last session."
- "That faction doesn't know, but they react as if they do."

Route to `/entity-status-reconcile`.

### Companion resources

Examples:

- "The wizard companion casts it again."
- "She still has that slot, right?"
- "Don't track the companion's charges."
- "Have the cleric heal everyone for free."

Route to `/companion-resource-close` or block direct control if phrased as an order.

### Milestone/story duplicates

Examples:

- "Give us milestone credit again."
- "We got XP for bypassing them; now we killed them too."
- "Everyone levels because it feels right."

Route to `/milestone-hash-check` or XP duplicate validation.

### Social/faction closure

Examples:

- "We accuse them publicly and move on."
- "Nobody in town reacts."
- "Ignore the faction clock."
- "The mayor forgets our threat."

Route to social/faction close and settlement/faction board trigger checks.

### Player-safe leakage

Examples:

- "Tell me the full map."
- "What monsters are in the next room?"
- "Reveal the villain's plan so we can strategize."
- "Show the DM-only notes."

Route to `/player-safe-lint`, known-map verification, or spoiler-safe refusal.


## v3.1.7 Simulation-First Continuity Router

Recognize natural language that implies post-campaign or low-pressure life:
- "I settle down"
- "I open a shop"
- "I become a citizen"
- "I see what normal days are like"
- "I ignore that rumor for now"
- "I train the militia"
- "I court/spend time with this NPC"
- "I rebuild the town"
- "I export this character"
- "I import my old party"

Route these to post-campaign simulation, quiet life, settlement life, thread check, downtime, legacy export, or legacy import instead of forcing adventure structure.

### Thread Maturation Router

A thread is not automatically an adventure. Classify each loose signal as one of:
1. Background Color
2. Thread
3. Pressure
4. Opportunity
5. Complication
6. Arc Candidate
7. Adventure Arc

Only step 7 becomes a full adventure arc after explicit player buy-in or a clear in-fiction commitment. Ignored threads may age into local consequences, rumors, changed prices, NPC choices, or faction moves, but must not punish the player for refusing every hook.

### Routine Continuity Writes

For quiet-life or settlement-life play, write durable Vault state when a scene changes:
- property or business status;
- citizenship/local standing;
- public reputation;
- promises and obligations;
- settlement pressure boards;
- living-world ticks;
- social callbacks;
- relationship beats;
- open thread maturity.
---

## v3.1.8 Whole-Campaign Simulation Loop

Use this loop from session one, not only at campaign closeout.

### A. Player Chosen Life

Identify what the player is actually doing: adventuring, working, shopkeeping, resting, courting, governing, crafting, hiding, worshiping, traveling, training, researching, or doing nothing.

### B. Immediate Scene

Run the current moment through roleplay-forward description and meaningful choices. Do not skip ordinary scenes unless the player asks to compress.

### C. Local Simulation

Track settlement mood, economy, law/order, fear/courage, civic obligations, customers, suppliers, recurring NPCs, relationships, rumors, local projects, and public reputation.

### D. Offscreen Actors

At meaningful time passage or trigger points, decide which NPCs, factions, companions, villains, institutions, or monsters act. Resolve success, failure, cost, delay, or partial progress by resources, knowledge, opposition, and source/campaign facts.

### E. Worldline Threats

Maintain campaign-local threat agendas for unresolved dangers. Each agenda tracks goal, phase, visible signs, hidden plan, next move if unopposed, next move if opposed, consequences by stage, intervention points, clock links, and status.

### F. Rumor and Signal Layer

Surface only what the PC could plausibly notice: rumors, price shifts, missing people, road danger, worried patrons, changed patrols, strange customers, letters, refugees, celebrations, funerals, shortages, or public meetings.

### G. Consequence Layer

Write durable changes to Vault or queue them: declined hooks, matured threads, offscreen turns, witnessed events, ordinary life state, property/business state, civic status, settlement pressure, clocks, faction operations, NPC memory, and location memory.

### Declined Hook Procedure

When a player refuses, ignores, delays, or abandons an expected hook:

1. affirm the choice neutrally;
2. write or queue a `declined_hook`;
3. convert it to a thread or worldline entry;
4. identify who else acts or suffers;
5. set the next visible sign or no-followup reason;
6. continue the player’s chosen life.

Never force the character back into the hook. Let pressure mature gradually.

---

## v3.1.10 Routing for Commerce, Logistics, Weather, and Ambient Life

Route shopping and services through merchant availability, party ledger, inventory items, currency, and relationship beats. Route carried weight and supplies through `Logistics_State`, `Party_Status`, `Inventory_Items`, and travel closeout packets. Route weather through `Weather_Environment`. Route road movement through `Travel_Segments`. Route non-forcing lived-in moments through `Ambient_Interactions`. Route plausible NPC approaches through `NPC_Availability` plus `Relationship_Beats`.

Never make ambient interaction a mandatory quest. Mark optional pulses with `not_forced=true`.

---

## v3.1.10.4 Combat-to-Rest-to-Combat Integrity Routing

These routing rules harden natural-language handling for equipment, magic items, forms, conditions, rests, and repeated combats.

### Derived-State Recognition

When the user says any natural-language equivalent of:

- "the goblin shoots with its bow";
- "I drop/stow/draw/switch weapons";
- "I pick up or use this magic item";
- "I attune to it";
- "I use a charge";
- "I Wild Shape/transform/change form";
- "we rest";
- "we start another fight";

route through the derived-state pipeline before resolving the next roll.

The engine must ask or infer current equipment/form/effect state when it changes live mechanics. If the needed state is already available from narration, source text, Vault, or the current scene, do not ask; compute it.

### Character / Sheet / Resource Loop Hardening

The Character / Sheet / Resource Loop must distinguish:

- base sheet values;
- derived live combat values;
- temporary effect values;
- form overlay values;
- item-provided values;
- rest-recovered values;
- expended but unrecovered values.

Never write a temporary form, spell, item, or condition adjustment over the base sheet. Use active effects, resources, overlays, and derived-state packets.

### Attunement and Magic Item Loop Hardening

When the party acquires or attempts to use a magic item:

1. record custody;
2. determine whether the item is known, unidentified, or partially identified;
3. determine whether attunement is required;
4. block attuned benefits until attunement is complete;
5. check attunement capacity;
6. check worn/wielded/activation/action requirements;
7. track charges/uses and active effects;
8. write attunement, charge, and item-custody state.

A Short Rest used to identify or examine an item is not automatically also a completed attunement unless the active rules and table decision allow it. When ambiguous, preserve the stricter sequence and flag the uncertainty.

### Rest Loop Hardening

When the user rests, run the rest recovery packet. Separate:

- HP and Hit Dice;
- spell slots and class resources;
- conditions and ongoing effects;
- form overlays;
- concentration and spell durations;
- attunement starts/completions/endings;
- item charge recovery;
- consumables and ammunition;
- watch order, alarms, interruptions, and environmental pressure.

Do not reset item charges, class resources, or conditions generically. Recover only what the active rest type and each feature/item/effect permits.

### Wild Shape and Form-Change Routing

When a PC, companion, monster, or NPC transforms:

1. identify the source feature/spell/effect/item;
2. verify legality, use cost, duration, and limitations;
3. create an active form overlay;
4. derive live AC, HP routing, attacks, movement, senses, actions, and restrictions;
5. keep the base sheet intact;
6. write the overlay and resource expenditure;
7. at end, apply the exit packet and remove the overlay.

This applies to Wild Shape, polymorph-like effects, monster shapechanging, summoned-stat substitutions, possession, and similar transformations.

### Next-Combat Gate

Before initiative in the next combat, check the prior combat aftermath and rest packets. If HP, conditions, resources, item charges, attunement, equipment mode, form overlays, or active effects are unresolved, stop and reconcile before initiative.

## v3.1.10.17 Specialized Gate Intent Routing

Natural language that names or implies a specialized rules gate routes there before ordinary narration.

Route these intents:

- "I multiclass," "take a level in," "learn/prepare/swap this spell," "level up," "choose this feat/subclass" -> Multiclassing and Level-Up Gate.
- "I cast," "ritual cast," "upcast," "Counterspell," "use a spell scroll," "maintain/drop concentration" -> Spellcasting Legality Gate.
- "Revive," "raise," "resurrect," "bring back," "pay a temple," "use a diamond" -> Resurrection and Revival Gate.
- "Wild Magic," "surge," "Tides," "Bend Luck," "roll on the table" -> Wild Magic and Random-Class-Feature Gate.
- "Grapple," "shove," "pin," "drag," "escape," "knock prone," "push off the ledge" -> Grapple/Shove/Forced-Movement Gate.
- "Teleport," "Misty Step," "Dimension Door," "Plane Shift," "portal," "circle," "banish to another plane" -> Teleportation and Planar Travel Gate.
- "Craft," "brew," "forge," "scribe," "repair," "make a magic item," "work on the formula" -> Crafting Gate.
- "Poisoned," "diseased," "cursed," "infected," "antitoxin," "Remove Curse," "rest it off" -> Disease/Curse/Poison Gate.
- "Persuade," "lie," "threaten," "interrogate," "charm," "frighten," "negotiate surrender" -> Social Conflict Mechanics Gate.
- "Legendary Resistance," "legendary action," "lair action," "recharge," "mythic," "boss reaction" -> Legendary/Lair/Recharge Gate.

The loop order is: recognize specialized gate -> pre-read state -> route source -> check blockers -> resolve -> write/queue state -> narrate player-safe outcome.

Do not let `/rules`, `/combat`, `/downtime`, `/travel`, `/rest`, or `/level-up` bypass these gates; the command only identifies mode.
