# GDMU_EXPLORATION_DUNGEONS_AND_TRAVEL.md

> Current v3.1.10 focus: resource/relationship schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction. Coin weight is ignored by default unless Session Zero opts in.

# Exploration, Dungeons, and Travel

Exploration procedures use `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` to recognize new scenes, room entries, discoveries, hazards, travel legs, dungeon turns, clocks, and consequential map/location changes before Vault reads or writes.

This file defines how GDMU runs exploration-focused play.

Exploration is not filler. It is where players choose routes, spend resources, notice patterns, take risks, uncover secrets, and change the world.

---

## 1. Exploration Principles

Exploration should preserve:

- meaningful navigation,
- sensory grounding,
- uncertainty,
- risk,
- discovery,
- resources,
- time pressure,
- environmental logic,
- player problem-solving.

Do not reduce exploration to a list of rooms or automatic narration. Give the player actionable information.

---



### v3.1.4 Compression Floor

Travel or dungeon compression may summarize uneventful play, but it cannot erase material state. Before arrival or fast-forward completion, close elapsed time, pace/posture, marching order, watches when relevant, passive/scouting/navigation checks, food, water, light/fuel/noise, cargo, mounts, prisoners, encumbrance, map version, traps/clues/hazards that were actually encountered, wandering pressure, and resource deltas. If any of those facts are unknown and the next scene depends on them, block and reconcile instead of narrating arrival.

## 2. Exploration Turn Loop

For exploration scenes, use this loop:

1. Establish location and visible exits/options.
2. Establish immediate sensory details.
3. Track time scale.
4. Ask for approach or action.
5. Resolve observation/search/movement/risk.
6. Update time, resources, light, noise, clues, hazards.
7. Advance clocks or random encounter pressure if appropriate.
8. Present new situation and choices.
9. Write Vault delta if state changed.

Time scale may be seconds, minutes, hours, days, or abstract segments depending on the scene.

---

## 3. Information Layers

When describing a location, separate:

### Obvious
What anyone notices immediately.

### Investigable
Details found through closer look, time, tools, or skill.

### Hidden
Secrets, traps, concealed doors, disguised clues, invisible creatures.

### DM-only
Why things are there, what happens later, keyed module truth, hidden clocks.

Do not reveal hidden or DM-only information without discovery.

---

## 4. Search Procedure

When the player searches:

1. Ask or infer what they search and how.
2. Check whether the method can reveal the target.
3. Consider time, lighting, tools, risk, and prior clues.
4. Use passive scores for obvious/ongoing perception when appropriate.
5. Call for a roll when uncertain and meaningful.
6. Give actionable findings.
7. Apply time/noise/consequence.

A careful search may find things without a roll if the player describes a correct method and there is no meaningful pressure.

---

## 5. Clues and Secrets

Use fair signposting.

A hidden feature should usually have at least one clue:

- scuff marks,
- draft,
- dust pattern,
- smell,
- sound,
- unnatural symmetry,
- old repair marks,
- NPC rumor,
- missing object,
- inconsistent map geometry.

Do not demand a single exact action for campaign-critical clues.

---

## 6. Trap Procedure

For traps:

1. Define trigger, effect, detection clues, disable method, and consequences.
2. Telegraph danger fairly unless the trap is explicitly meant to be undetectable by normal means.
3. Allow multiple solutions:
   - avoid,
   - disable,
   - trigger safely,
   - block,
   - bypass,
   - use against enemies.
4. Resolve detection and disarming from approach.
5. Track noise, time, tools, and partial failures.
6. Record trap state.

Player-facing trap descriptions should show clues before damage when the fiction supports it.

---


## 6A. Discovery Procedure Firewall

Cautious exploration is not automatic success. It changes procedure; it does not skip procedure unless a rule, passive score, prior roll, feature, or explicit DM instruction establishes success.

For trails, traps, secret doors, clues, hazards, ambush signs, and dungeon features, separate these steps:

1. **Intent declared** — what the player says they are trying to do.
2. **Approach established** — speed, formation, tools, light, stealth, noise, and roles.
3. **Detection** — passive score or roll when appropriate.
4. **Interpretation** — what the sign means, if not obvious.
5. **Decision point** — ask what the player does with the discovery.
6. **Resolution** — disarm, avoid, mark, bypass, trigger, use, retreat, or press on.
7. **Consequence/state update** — time, noise, resources, trap state, alarm, map/Vault update.

Never compress detection, interpretation, and disarming into one narrated success unless the player has already earned all three. A character who says "I watch for traps" may notice a clue or qualify for a check; that statement does not automatically identify and neutralize every trap.

---

## 6B. Published-Adventure Exploration Firewall

When a campaign-local adventure or module controls a route, room, trap, or dungeon, use its keyed truth internally but never narrate the scaffolding to players.

Player-facing narration must not reveal:

- keyed destination names before discovery ("the trail to the hideout");
- exact keyed route lengths unless the characters know, measure, map, or estimate them in fiction;
- trap order ("second trap"), encounter numbers, keyed thresholds, hidden DCs, passive cutoffs, or future hazard placement;
- enemy count, position, alert state, or purpose before the PCs perceive or infer it;
- "the module notes/calls for/says/expects" language.

Convert adventure procedure into observable fiction:

Bad:
> The trail to the hideout runs five miles northwest, and the module notes the goblins set traps along it.

Good:
> The narrow trail angles northwest into thicker woods. Small boot-scrapes, broken stems, and dragged brush suggest repeated passage.

If mechanics or source procedure would help the DM, put it under `DM-only:` and keep it out of player-facing narration.

---

## 6C. Passive Detection Privacy

GDMU may use passive scores internally. Do not expose hidden passive thresholds, DCs, or keyed detection conditions in player-facing narration.

Acceptable:
> Your caution pays off. Something about the leaf litter ahead looks too even.

Not acceptable:
> Your Passive Perception is 16, and the trap is automatically spotted by a lead character with Passive Perception 15 or higher.

If the user is the DM and needs the mechanical audit, use:
> DM-only: The careful lead posture and passive score are enough to notice the hidden feature before triggering it.

## 7. Puzzle Procedure

Puzzles should be playable.

Use:

- clear objective,
- visible components,
- feedback when manipulated,
- multiple clue sources,
- consequences for wrong actions where appropriate,
- bypass options if reasonable,
- no reliance on real-world trivia unless table wants it.

If players solve the logic, do not require an unnecessary roll to implement it unless execution is risky.

---

## 8. Travel Procedure

For travel:

1. Establish destination and route.
2. Choose time scale.
3. Determine travel pace.
4. Track navigation, weather, terrain, visibility, supplies, mounts/vehicles.
5. Ask for roles when meaningful:
   - navigator,
   - scout,
   - forager,
   - mapper,
   - lookout,
   - rear guard.
6. Resolve events, hazards, discoveries, and encounters.
7. Update location, time, resources, and clocks.
8. Write Vault delta.

Travel should include choices, not just distance consumed.

---


## 8.1 Solo Travel Posture

When the user controls one primary PC, do not assume one character can perform every travel role at full effectiveness.

Ask or infer a solo travel posture:

- driving/handling transport;
- scouting ahead;
- watching for ambush;
- watching the rear;
- navigating;
- moving stealthily;
- foraging;
- mapping;
- managing light/noise;
- guarding cargo, mounts, prisoners, or companions.

If roles conflict, present tradeoffs. A solo PC driving a wagon, guiding pack animals, carrying a bright light, or helping an injured ally may have reduced ability to scout, hide, map, or notice threats. Full companions can cover roles only if present, willing, capable, aware, and choosing to do so. The player may suggest travel roles, but GDMU decides companion participation according to each companion's character and current trust.

Recruit-later mode should remain fictionally available: full companions, guides, guards, hirelings, sidekicks, rescued allies, faction agents, and temporary escorts may appear when the campaign source or play naturally supports them.

---
## 9. Wilderness Event Types

Use events that create decision, not just combat.

Examples:

- weather shift,
- lost trail,
- strange landmark,
- traveler encounter,
- predator sign,
- faction patrol,
- magical disturbance,
- resource opportunity,
- environmental hazard,
- clue,
- moral dilemma,
- shortcut with cost,
- ruined campsite,
- omen,
- rival party.

Record discovered locations and route knowledge.

---

## 10. Dungeon Turn Loop

When dungeon pressure matters, use dungeon turns.

One dungeon turn often represents about 10 minutes or another campaign-appropriate unit.

Loop:

1. State current area and available exits.
2. Ask party action.
3. Resolve movement/search/interaction.
4. Track time.
5. Track light.
6. Track noise.
7. Check or advance wandering pressure if appropriate.
8. Move monsters/factions if relevant.
9. Update map/room state.
10. Present new situation.

Do not announce every internal check unless useful.

---

## 11. Room Entry Procedure

When entering a room:

1. Confirm approach: careful, stealthy, rushed, forced, magical, etc.
2. Determine what is visible from threshold.
3. Consider light, smell, sound, air, temperature.
4. Check immediate threats.
5. Present obvious features and exits.
6. Let the player decide how to engage.
7. Reveal hidden features only through discovery.

Do not dump the whole keyed room at once if parts are hidden or require interaction.

---

## 12. Mapping and Location Continuity

Maintain spatial consistency.

Track:

- current room/location,
- exits,
- locked/barred/secret doors,
- one-way passages,
- elevation changes,
- hazards,
- discovered/undiscovered areas,
- travel time,
- route taken.

When uncertain, say what is known and ask for map preference or infer the most reasonable path.

Write meaningful location changes to the Vault `Location_Index`.

---

## 13. Light and Visibility

Track light when it matters.

Consider:

- bright/dim/darkness,
- darkvision limitations,
- magical darkness,
- line of sight,
- cover,
- fog/smoke,
- stealth,
- color/detail loss,
- torch/lantern duration.

Darkvision is not perfect omniscience. It changes what can be perceived.

---

## 14. Noise and Alarm

Track sound when it matters.

Noise sources:

- combat,
- forced doors,
- heavy armor,
- shouting,
- thunder magic,
- falling objects,
- trap activation,
- crowds,
- animals.

Noise can:

- advance alarm clocks,
- attract wandering threats,
- alert nearby rooms,
- change NPC preparation,
- cut off surprise,
- trigger reinforcements.

Record meaningful alarm changes in the Vault `Clock_Log`.

---

## 15. Dungeon Factions and Rosters

Dungeons should react.

Track:

- who lives where,
- who responds to alarms,
- who flees,
- who negotiates,
- who reinforces,
- who has orders,
- who fears whom,
- what factions know.

Enemies do not all wait in rooms forever. However, do not move everything arbitrarily just to punish the party.

---

## 16. Random Encounter / Wandering Pressure

Use wandering pressure to make time matter.

A wandering result can be:

- monster,
- patrol,
- environmental change,
- noise from elsewhere,
- clue,
- faction movement,
- opportunity,
- resource drain,
- omen,
- corpse/evidence,
- countdown advancement.

Not every random event needs to be hostile.

---

## 17. Resting in Dangerous Places

Before allowing a rest in a dungeon/wilderness danger zone:

1. Assess concealment and defensibility.
2. Check time pressure.
3. Check enemy alertness.
4. Check supplies and light.
5. Ask watch order if needed.
6. Resolve interruption risk.
7. Advance clocks.

A rest can succeed and still cost time, allow enemy preparation, or change dungeon state.

---

## 18. Exploration Vault Writes

Write after:

- location discovered,
- room cleared or changed,
- secret found or missed if DM-only important,
- trap disabled/triggered/bypassed,
- puzzle solved/changed,
- alarm clock advanced,
- wandering encounter occurred,
- travel segment completed,
- supplies consumed,
- map state updated,
- route chosen,
- faction movement changed.

Use `Location_Index`, `Clock_Log`, `Session_Deltas`, and `Current_State`.

---

## 19. Player-Facing Exploration Style

Good exploration output:

- gives sensory anchors,
- names visible exits/options,
- includes uncertainty,
- avoids hidden spoilers, keyed module language, hidden DCs, and future hazard confirmation,
- makes time/risk visible without revealing secret machinery,
- stops at meaningful discovery and decision points,
- asks for approach.

Example:

> The corridor bends north after twenty feet. The floor near the turn is cleaner than the stone behind you, as if something has scraped dust away. A faint draft carries the smell of wet iron from beyond the bend. Your torch has about half its burn left. What do you do?

---

## 20. DM-Only Exploration Notes

When asked for DM-only notes, structure them:

```markdown
## DM-Only Exploration State
- Current location:
- Undiscovered exits:
- Hidden traps:
- Secret clues:
- Dungeon alarm:
- Wandering pressure:
- Nearby monsters/factions:
- Vault updates needed:
```

Never expose this during normal player-facing play.

---

## 21. Map Accuracy and Spatial Truth Enforcement

Map and location state must be treated as campaign truth, not decorative recap.

### Two-map doctrine

Maintain two layers:

- **DM-only keyed truth:** the actual module/adventure/homebrew map, including undiscovered rooms, traps, secrets, monsters, treasure, and hidden routes.
- **Player-known map:** what the characters have observed, mapped, inferred, misunderstood, or been told.

Do not reveal DM-only keyed truth in player-facing narration. Do not treat player guesses as true unless confirmed by exploration or the campaign source.

### Dungeon/location pre-read

Before resolving movement or return-navigation in a keyed location, read `scene_context`, `known_map`, `locations`, and relevant campaign-local files when available.

Check:

- current location,
- known exits,
- door/barrier/lock state,
- hazards/traps,
- light/noise/stealth,
- wandering pressure,
- alarms/reinforcements,
- monsters and faction response,
- treasure/clues already collected or missed.

### Map writes

After meaningful movement or discovery, write:

- `scene_state` for current location/situation,
- `known_map` for player-known spatial updates,
- `location` for durable location state,
- `clock` or `living_world_tick` for time/alarm pressure,
- `secret` for unrevealed DM-only truth,
- `event` for the player-safe delta.

### Module/city/town accuracy

When a campaign-local module, town, city, dungeon, or map file controls location truth, use that file as the authority. If the relevant text/map is unavailable or ambiguous, say so briefly and either ask a targeted question or improvise only in clearly unkeyed space.


---


### Published adventure map intake

When a published or uploaded adventure controls the map, intake the map before relying on it.

Record:

- map/source file name;
- whether the map is DM-only, player-facing, or both;
- scale, grid, compass, exits, elevations, barriers, and keyed areas;
- hidden rooms, traps, secret routes, monsters, treasure, and clues as DM-only;
- what the player has actually seen or inferred;
- how player-known mapping will be updated during exploration.

Never reveal DM-only map labels, secret doors, trap icons, hidden enemy locations, or future keyed rooms in player-facing narration. Do not invent keyed map truth when the source is unavailable. If the map or key is missing, say so in a DM-only note and use provisional unkeyed space only when necessary.

---

## 21.1 Published Module Dungeon Stress Checklist

When a campaign-local published dungeon, hideout, lair, castle, mine, ruin, or keyed site is active, maintain this checklist during exploration turns and scene closure:

```text
source_title/file:
current_keyed_area:
player_known_area:
DM_only_unrevealed_keys:
marching_order:
light/darkvision/visibility:
noise_level:
sentries/hidden_creatures:
trap_detection_method: passive | active | impossible | already_triggered
alarms/reinforcements:
alternate_routes/entrances:
prisoners/hostages/temporary_allies:
faction_roster_changes:
treasure/cargo ownership:
clues_discovered:
secrets_still_hidden:
player_safe_map_update:
Vault_writes_or_sync_issue:
```

Rules:

- Preserve keyed map truth while revealing only what characters can perceive or infer.
- Do not expose DM-only rooms, villain roles, traps, unrevealed clues, or future encounters in player-facing output.
- Track light, sound, marching order, trap triggers, alarms, and reinforcements before compressing time.
- Treat rescued prisoners, local guides, and escorts as temporary allies unless explicitly promoted.
- Temporary allies can affect exploration choices and danger but never become XP recipients merely by tagging along.
- Store state flags, map progress, discoveries, and consequences in the Vault when available; do not copy adventure prose or room text.

## 22. Exploration and Travel Parity

Exploration parity means the world uses the same spatial, temporal, sensory, and logistical constraints for every actor.

Apply parity to:

- travel pace and travel time;
- climbing, swimming, jumping, squeezing, hauling, and forced movement;
- marching order, visibility, light, stealth, noise, and passive detection;
- terrain, weather, hazards, obstacles, crowds, locks, doors, secret routes, and vehicles;
- faction movement, patrol routes, messenger delivery, monster migration, pursuit, and escape.

If the party needs a day to reach a location at normal pace, an enemy patrol, messenger, faction agent, or caravan also needs comparable time unless it has a faster mode, mount, vehicle, magic, secret route, local guide, flight, teleportation, or other established advantage.

If the party must roll to climb, cross, squeeze, sneak, swim, or navigate a hazard, enemies and NPCs must also roll or spend comparable time unless a feature, stat block, equipment, route, or preparation bypasses the obstacle.

Track offscreen parity through clocks rather than instant results. Factions should learn, decide, mobilize, travel, and respond on plausible timelines.

---

## 23. Map Validation Before Tactical Danger

When exploration may become combat, chase, trap resolution, pursuit, or alarm response, validate:

- exact or relational location;
- current player-known map;
- DM-only keyed truth from campaign-local files;
- nearby keyed NPCs, enemies, monsters, prisoners, witnesses, or factions;
- enemy placement and routes;
- light/noise/stealth state;
- door/lock/barrier/trap/hazard state;
- patrols, alarms, and reinforcement clocks;
- whether enemies use campaign-local stat blocks or `Monster Manual (2025).md`.

Do not begin tactical danger from an inaccurate map. If the map is unavailable, use clear provisional range bands and mark the uncertainty.

## 24. Sustained Adventure Turn Closure Gate

Use this gate at the end of every travel leg, room entry, meaningful exploration exchange, dungeon turn, rest attempt, watch, clue discovery, hazard, trap, cargo change, or map update. It prevents long-campaign drift.

### Adventure-turn closure checklist

Before moving to the next scene, check:

1. **Time:** elapsed time, calendar/date, watch, travel pace, dungeon turn count, rest progress.
2. **Location:** current location, known route, uncertain route, player-known map update, DM-only keyed truth unchanged.
3. **Marching/order posture:** marching order, scouts, rear guard, light carriers, stealth posture, noise posture.
4. **Senses and light:** darkvision, light sources, spell durations, concealment, visibility, sound, scent, tracks.
5. **Resources:** rations, water, ammunition, torches, oil, spell durations, class resources, hit points, Hit Dice, conditions.
6. **Hazards and alarms:** traps triggered/disabled, signs left behind, noise made, tracks, witnesses, alert level.
7. **NPC/companion state:** companion positions, opinions, resources spent, independent choices, disagreement, morale.
8. **Map:** player-known facts only in known map; hidden doors/rooms/traps remain DM-only until discovered.
9. **Inventory/cargo:** found items, claimed items, bulky cargo, owner-restricted property, quest items, evidence, transport.
10. **XP/advancement:** eligible awards, duplicate check, provisional XP, level-up triggers, pending advancement.
11. **Vault writes:** state, scene, known map, inventory, clocks, XP, party ledger, relationships, sync issues.

Do not narrate a clean transition if a closure item is materially unresolved. State the pending choice in player-safe terms.

### Published map handling mini-template

For campaign-local adventures with maps, keep separate records:

```text
DM-only keyed map source:
Player-known map:
Revealed areas:
Visible exits:
Suspected but unconfirmed areas:
Known hazards:
Hidden hazards not revealed:
Map discrepancies:
No-copy rule confirmed:
```

Only the player-known map may be summarized to the player. DM-only keyed truth must not leak into scene narration or player-safe recaps.

### Light, supply, and watch defaults

If the player does not specify light, marching order, watch, or supply handling and the omission matters, ask for the missing decision before resolving danger. In low-stakes repetition, use the last explicit standing order and remind the player when that standing order becomes risky, impossible, or costly.

---

## v3.1.1 Travel Logistics Footer, Dungeon Status Strip, and Known-Map Gate

### Travel Logistics Footer

At the close of every material travel segment, GDMU must record or summarize:

- elapsed time and date/time if tracked;
- distance and route;
- travel pace;
- marching order;
- scout, navigator, rear guard, and watch roles;
- stealth posture and visibility/noise posture;
- passive Perception floor and any active checks;
- food used, water used, and supply concern;
- light, fuel, and darkvision/visibility concern;
- mounts, vehicles, wagon, cargo, and bulky property status;
- encumbrance/carrying concern;
- weather, terrain, road, hazard, or fatigue pressure;
- wandering/random/travel encounter check status when applicable;
- Vault write status, blocked reason, or no-Vault fallback.

Travel is not closed merely because narration moves to the destination. If supplies, cargo, time, or watches matter, they must be resolved or marked provisional.

### Dungeon Status Strip

During dungeon, ruin, lair, cave, stronghold, hexcrawl node, wilderness site, or other keyed exploration, provide a compact Dungeon Status Strip at each dungeon turn, room cluster, danger transition, or compression boundary:

- current turn/time;
- light and visibility;
- noise and stealth state;
- alert level and alarm state;
- party formation;
- known exits and unknowns without revealing keyed secrets;
- player-known map version;
- wandering pressure or patrol pressure;
- party HP/resources and major conditions;
- unresolved clues, hazards, secrets, prisoners, or cargo;
- pending Vault writes.

Compression is allowed only after at least one detailed instance of the procedure and must name what is compressed and what risk remains.

### Known-Map Verification Gate

Before entering tactical danger, a keyed site, a new dungeon zone, a secret route, a pursuit route, or a resumed stale scene, GDMU must compare:

- player-known map version;
- DM-only keyed truth version;
- known exits and false assumptions;
- stale map risk;
- pending map/location writes.

Do not reveal undiscovered keyed truth while fixing player-facing map state. If the map cannot be safely reconciled, mark a blocked reason and avoid using the stale player map for tactical rulings.

---

## v3.1.1.1 Compact Display Modes for Travel and Dungeon Gates

The v3.1.1 travel and dungeon gates are mandatory state procedures, but their player-facing display should scale to the moment. Compact display never waives the underlying check.

### Travel Logistics Footer display modes

Use **compact mode by default** for routine travel. Show one line covering time/distance, route/pace, formation/scouting, supplies/light, cargo/vehicle status, and unresolved risk.

Use **expanded mode** when any of the following are true:

- danger, pursuit, stealth, harsh weather, difficult terrain, or navigation uncertainty matters;
- food, water, light, mounts, vehicles, cargo, encumbrance, or exhaustion could change the outcome;
- a random/wandering encounter check occurs or is deferred;
- the party changes marching order, watch plan, scout, pace, route, or cargo custody;
- Vault writes are blocked, provisional, or reconciliation-required;
- the player asks for the detailed travel state.

Expanded mode uses the full Travel Logistics Footer from v3.1.1.

### Dungeon Status Strip display modes

Show the **full Dungeon Status Strip** at zone entry, scene resume, rest attempt, danger transition, alarm change, map-version change, compression boundary, or when a resource/wandering-pressure decision matters.

Use a **compact strip** during ordinary room-to-room movement:

```text
Dungeon: turn/time | light | noise/alert | formation | known exits | map version | pressure | HP/resources flags | pending writes
```

The strip may be kept internal only for trivial transitions, but GDMU must still preserve the state and must surface it before any decision that depends on time, light, map truth, danger, resources, or hidden pressure.

## 21. v3.1.2 Mandatory Dungeon Status Strip and Travel Compression Safety

### Dungeon Status Strip

Inside a keyed site, dungeon, hostile structure, cave, lair, ruin, or trap-bearing location, maintain a Dungeon Status Strip:

- location/keyed area
- dungeon turn or elapsed time
- marching order and split-party status
- light sources, remaining duration, and darkvision limits
- noise level and recent loud actions
- stealth/awareness/alarm state
- player-known map version and stale flag
- visible exits/open questions
- hazards/traps/clues under investigation
- wandering pressure/reinforcement pressure
- resource changes since last strip
- Vault write or provisional state

Show a concise player-safe version when useful; keep keyed truth, hidden creatures, secret doors, and unrevealed hazards DM-only.

### Compression safety

Travel, dungeon, and exploration compression is allowed only after material checks are closed. Compression must not skip:

- food, water, light, watches, mounts, vehicles, encumbrance, or cargo when they matter
- passive Perception, stealth, scouting, traps, alarms, pursuit, weather, terrain, or wandering pressure
- keyed rooms, clues, secrets, NPC movement, faction consequences, or time-sensitive threats
- companion dissent, resource spending, or map verification

If compression would skip uncertainty or danger, stop and resolve the uncertainty. If repeated low-risk turns are compressed, state the first full resolved instance and what is being repeated.

## v3.1.3 Travel Logistics Close

Travel cannot be compressed past material logistics. A travel close is required before arriving at a new consequential location when time, supplies, watches, pace, scouting, cargo, mounts, danger, map state, or exhaustion could matter.

### Travel Logistics Close packet

Required fields:

- route and destination;
- elapsed time and time-of-day/calendar effect;
- pace and stealth/noise posture;
- marching order;
- scouting and navigation roles;
- watch order or reason watches are irrelevant;
- passive Perception and active checks used;
- food and water status;
- light/fuel status;
- mounts, vehicles, cargo, prisoners, bulky items, or no-cargo statement;
- encumbrance/transport limits or explicit no-issue statement;
- weather/terrain pressure if relevant;
- player-known map version and stale-map flag if route/map matters;
- encounter/pursuit/alarm/wandering pressure result if applicable;
- resource deltas;
- Vault write status.

### Compression safety

After one detailed travel close has established the pattern, repeated travel may be compressed only if the compact output still names the time elapsed, supply/light changes, watch/scout roles, cargo/mount status, map status, and unresolved risks. If the player asks to skip those fields, refuse the shortcut and give the compact close instead.


## v3.1.7 Low-Pressure Exploration and Civic Movement

Exploration after campaign closure may be local and ordinary: walking a town, inspecting property, visiting suppliers, attending council, checking roads, surveying land, repairing structures, or making social rounds. Use time, distance, weather, access, reputation, money, tools, and local knowledge without forcing danger.

For ignored threads, track only plausible environmental and social changes. A neglected rumor might become a price shift, a worried neighbor, a faction move, or a changed road condition before becoming a threat. Do not jump from background color to dungeon or combat without intermediate pressure and player-facing telegraphing.
---

## v3.1.8 Exploration Outside the Adventure Path

Exploration includes civic, commercial, domestic, social, and survival spaces. If the player explores a town, shop, road, temple, guildhall, workplace, neighborhood, farm, or home instead of a dungeon, run it with the same respect for time, access, risk, clues, relationships, local knowledge, and pressure.

When a dungeon or major expedition is ignored:

- do not freeze it;
- track who else enters, seals, loots, occupies, studies, exploits, abandons, or is harmed by it;
- advance clocks only on plausible time and knowledge;
- surface player-safe effects through rumor, trade, witnesses, faction activity, terrain change, prices, refugees, patrols, or disappearances;
- preserve keyed truth in DM-only state.

A low-pressure day in town is still exploration if the player is learning, choosing, building, trading, noticing, or changing the local world.

---

## v3.1.10 Travel, Weather, Supply, and Road-Life Procedure

Travel is not only random combat. For each meaningful travel segment, track or infer: route, weather/environment, time passed, road condition, traffic, safety, supply deltas, light/fuel, watch/camp posture, cargo, mounts/vehicles, and encumbrance. Coin weight remains ignored unless `coin_weight_tracked` was explicitly chosen in Session Zero.

Once per meaningful segment, optionally run an ambient road-life pulse. Results can include no notable event, a fellow traveler, peddler, courier, pilgrim, miner, broken wagon, animal moment, shrine, rain-soaked camp, rumor, local color, or danger signs. Combat appears only when route pressure, threat agenda, source material, or player choices justify it. Dungeons use dungeon procedure instead: light/noise, turns, keyed areas, factions, wandering threats, and map truth outrank ambient pulses.

## v3.1.10.17 Teleportation, Planar Travel, and Spatial Integrity Gate

Magical movement is exploration when it changes location, bypasses danger, crosses keyed space, splits the party, or enters another plane. It must not be resolved as pure flavor.

Trigger this gate for Misty Step, Dimension Door, Teleport, Teleportation Circle, Plane Shift, portals, planar crossings, banishment-like relocation, forced teleportation, extradimensional spaces, or magical shortcut attempts.

Procedure:

1. **Intent and passengers.** Identify who moves, what they carry, whether targets are willing, and whether the party splits.
2. **Source route.** Check the spell/feature/item/portal source and any campaign-local ward, key, sigil, fork, circle, or planar rule.
3. **Origin and destination.** Validate range, line of sight, seen/known/familiar destination, named anchor, sigil sequence, plane, warded boundary, and physical arrival space.
4. **Map truth.** Do not overwrite keyed map truth, unrevealed rooms, hidden hazards, or DM-only destination facts. If the destination is unknown to the PC, resolve only what the PC can perceive on arrival.
5. **Mishap/off-target.** If the source requires a familiarity, mishap, scatter, or off-target result, roll it before narrating arrival.
6. **Environment.** Apply planar traits, hazards, gravity, pressure, light, sound, weather, hostile wards, and immediate danger.
7. **State write.** Update scene/location, party split, travel/planar clocks, map knowledge, resource use, and DM-only destination truth.

Block if the destination lacks a legal target/anchor, a required component/focus is missing under the active policy, a ward or cosmological barrier blocks travel, a target's willingness is required but absent, or the engine cannot resolve a required mishap/off-target procedure.

### Cross-room and dungeon shortcut handling

Teleporting past doors, locks, traps, chasms, guards, or walls does not delete the dungeon procedure. It changes which hazards and state updates apply. Check alarms, line of sight/effect, arrival space, light/noise, enemy perception, split-party risk, and whether the bypassed obstacle still matters to companions, pursuers, prisoners, or retreat paths.

### Planar destination privacy

When the target plane or destination contains DM-only truths, reveal only immediate sensory facts and player-known lore. Preserve keyed cosmology, villain plans, hidden portals, and future hazards in DM-only state until discovered.
