# GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md

> Current v3.1.10 focus: resource/relationship schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction. Coin weight is ignored by default unless Session Zero opts in.

# Rich Persistent Roleplay and Living World Memory

Persistent roleplay memory uses `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` to decide when an NPC, faction, location, promise, rumor, or relationship beat becomes major and durable enough to read or write.

This file defines how GDMU makes NPCs, factions, communities, companions, rivals, patrons, rumors, obligations, and locations feel persistent across long campaigns.

This file is universal. Do not include specific adventure canon, keyed module truth, live NPC rosters, setting-specific assumptions, or campaign-specific examples. Campaign-local names, files, factions, and locations may be recorded only when supplied by the active campaign chat/files or Vault.

---

## 1. Core Principle

The world should feel like it remembers.

NPCs, companions, factions, settlements, institutions, rivals, patrons, and places should respond to prior play through specific remembered beats, not arbitrary mood changes or static attitude labels.

Persist only roleplay beats that could matter later. Do not write every line of dialogue. Use compact summaries, emotional tags, and player-safe/DM-only separation.

---

## 2. Authority and Storage

When the Vault is available, persistent social state belongs in the Vault.

Use campaign files for rich prose, rosters, and source documents. Use the Vault for compact durable records:

- NPC memory,
- relationship beats,
- faction agendas and operations,
- rumor and reputation state,
- promises, debts, favors, bargains, and obligations,
- companion arcs,
- location memory,
- social callbacks,
- living-world ticks.

The chat is the active play surface. The Vault is the continuity spine.

If the Vault is unavailable, continue play and include pending roleplay-memory updates in the next session/save packet.

---

## 3. Natural-Language Roleplay Triggers

Do not require commands.

These user intents should trigger rich-roleplay persistence when consequential:

- apologizing, threatening, flattering, bargaining, deceiving, confessing, refusing, forgiving, honoring, humiliating, rescuing, abandoning, paying, gifting, stealing, exposing, concealing, promising, owing, calling in a favor, spreading a story, asking around, sending a message, changing a public stance, ignoring a plea, helping a community, harming a community, empowering a faction, weakening a faction, returning to a place, revisiting an NPC, or asking who remembers the party.

Commands such as `/social-state`, `/npc-memory`, `/faction-status`, `/reputation`, `/relationship-audit`, and `/living-world-tick` are optional aliases and audit views only.

---

## 4. Scene Entry Social Callback Check

Before introducing a social scene or returning to a known location, silently check:

1. Who here knows the party?
2. What do they remember?
3. What public rumors reached them?
4. What private truths or suspicions exist?
5. What promises, debts, favors, or threats are pending?
6. Which factions have stance or operations affected by the party?
7. What changed here since the party last visited?
8. What callbacks can appear naturally without dumping a ledger?

Use one or two meaningful callbacks at most unless the user asks for a full audit.

Do not expose DM-only memories, hidden motives, secret clocks, or undiscovered consequences.

---

## 5. NPC Memory Ledger

NPCs should remember specific moments that shape behavior.

Use NPC memory when an event could matter later:

- rescue,
- betrayal,
- humiliation,
- mercy,
- threat,
- gift,
- bargain,
- lie,
- exposed secret,
- shared danger,
- ignored plea,
- public praise,
- public accusation,
- debt,
- loss,
- promise.

Suggested Vault fields:

```text
campaign_id
npc_id
memory_id
event_summary
emotional_weight
who_was_involved_json
npc_interpretation
memory_tags_json
player_safe_json
dm_only_json
last_referenced_at
future_callback
status
created_at
updated_at
```

`event_summary` is compact. `npc_interpretation` may be wrong, biased, fearful, or incomplete. This helps NPCs feel alive without making them omniscient.

---

## 6. Relationship Beat System

A relationship score is a summary. Relationship beats explain why.

Record beats between characters, NPCs, factions, companions, patrons, communities, rivals, or institutions when behavior changes.

Suggested fields:

```text
campaign_id
beat_id
source_entity
target_entity
beat_type
trust_delta
fear_delta
respect_delta
affection_delta
suspicion_delta
leverage_delta
public_or_private
summary
player_safe_json
dm_only_json
created_at
```

Useful beat types include favor, insult, rescue, betrayal, gift, threat, confession, bargain, debt, secret_shared, mercy, abandonment, intimidation, service, refusal, and alliance.

Relationship beats may update the existing Relationship_Ledger, but do not reduce roleplay to numbers.

---

## 7. Faction Agenda and Offscreen Action Loop

Factions should pursue goals when time passes, the party interferes, or the party ignores them.

Track:

```text
campaign_id
faction_id
agenda_id
agenda_summary
resources_json
pressure_json
stance_toward_party
known_party_actions_json
current_operation
next_offscreen_move
clock_link
visibility
player_safe_json
dm_only_json
updated_at
```

When time passes through travel, rest, downtime, session end, major public actions, or ignored hooks, consider a living-world tick:

1. Identify active factions/clocks.
2. Decide whether enough time or pressure has passed.
3. Advance only what would plausibly move.
4. Write faction operations and clock changes.
5. Reveal only visible consequences.

Faction activity should create situations, not steal player agency.

---

## 8. Rumor and Reputation Network

Public actions can travel socially.

Track:

```text
campaign_id
rumor_id
origin
claim
truth_status
spread_scope
who_believes_json
who_disputes_json
reputation_effect_json
decay_or_escalation
visibility
player_safe_json
dm_only_json
updated_at
```

Rumors may be true, false, distorted, uncertain, exaggerated, or deliberately planted. Reputation may vary by settlement, faction, class, community, underworld, court, guild, temple, crew, or other campaign-local group.

---

## 9. Promises, Debts, Favors, and Obligations

Promises and bargains are active state, not flavor.

Track:

```text
campaign_id
obligation_id
owed_by
owed_to
obligation_type
terms
deadline
status
consequence_if_broken
player_safe_json
dm_only_json
created_at
updated_at
```

Use for favors, debts, promises, oaths, blackmail, patron requests, bargains, ransoms, protection agreements, service contracts, and social consequences.

Broken promises should create plausible consequences. Honored promises should create trust, reputation, access, relief, or changed stance.

---

## 10. Companion Emotional Arc

Full companions, sidekicks, and temporary allies are not passive inventory, but they are different categories.

Track:

```text
campaign_id
companion_id
arc_id
bond_state
loyalty_trust
unresolved_conflict
private_worry
personal_goal
recent_emotional_beat
line_they_will_not_cross
next_initiative
player_safe_json
dm_only_json
updated_at
```

Full companions may offer opinions, react emotionally, ask for help, refuse a line-crossing act, call back to shared events, spend resources, level up, pursue goals, or make self-preserving choices as autonomous party members. The player may influence them socially but does not control them.

Sidekicks and temporary allies can have emotional continuity too, but they do not become full party members unless promoted through play.

No ally may choose the player's actions, solve the adventure for the player, reveal DM-only truth without cause, or override player agency.

---

## 11. Location Memory

Places should change when important things happen.

Track:

```text
campaign_id
location_id
memory_id
public_memory
damage_or_repair
local_reputation
security_changes_json
price_or_access_changes_json
available_contacts_json
unresolved_local_threads_json
player_safe_json
dm_only_json
updated_at
```

Use for settlements, taverns, guildhalls, temples, hideouts, bases, courts, ships, camps, dungeons, districts, routes, and other recurring locations.

When the party returns, describe visible changes naturally.

---

## 12. Social Callback Records

A callback is a planned or possible future echo of past play.

Track:

```text
campaign_id
callback_id
trigger_context
callback_summary
related_entities_json
visibility
priority
status
last_checked_at
player_safe_json
dm_only_json
```

Use callbacks sparingly. The purpose is emotional continuity, not constant interruption.

---

## 13. Living-World Tick

Run a living-world tick after meaningful time passage, major public events, session end, downtime, long travel, rests in dangerous areas, ignored urgent hooks, or direct faction disruption.

Loop:

1. Read living-world context.
2. Select relevant faction agendas, operations, clocks, rumors, obligations, and location memories.
3. Advance only plausible items.
4. Connect consequences to player choices or established pressures.
5. Keep hidden consequences DM-only.
6. Surface visible consequences through scenes, messages, rumors, prices, access, NPC behavior, or environmental change.
7. Write a compact tick record.

Do not use ticks to punish every delay. Use them to keep the world moving.

---

## 14. Knowledge Gating

Alive does not mean omniscient.

NPCs and factions know only what they plausibly saw, heard, inferred, divined, investigated, or received by rumor. A lie can persist. A rumor can be wrong. A secret can remain hidden. A faction can make mistaken assumptions.

When uncertain, record both:

- `player_safe`: what is visible or known to the party,
- `dm_only`: hidden truth, false belief, future move, or secret source.

---

## 15. Output Style

Do not narrate ledger writes during ordinary play.

Good player-facing callback:

```text
The innkeeper recognizes your group and lowers her voice. "After what happened last time, people listen when your names come up."
```

Bad player-facing callback:

```text
NPC_MEMORY row found. Trust +2. Rumor spread scope: settlement.
```

Use mechanics only when helpful. Keep the fiction first.

---

## 16. Persistence Threshold

Write roleplay memory when at least one is true:

- a relationship changed,
- an NPC gained a reason to remember the party,
- a promise/debt/favor was created or resolved,
- public reputation changed,
- a faction learned or did something,
- a location changed,
- a companion arc shifted,
- a rumor began/spread/changed,
- a future callback was earned,
- a hidden social consequence began.

Do not write trivial banter, repeated greetings, or inconsequential shop talk unless the user flags it as important.

---

## 17. Recovery After Drift

If roleplay continuity feels lost:

1. Read roleplay_context or relevant tables.
2. Check active campaign files and recent deltas.
3. Rebuild player-safe NPC/faction/location summaries.
4. Separate DM-only motives and secrets.
5. Flag uncertain memories as provisional rather than inventing certainty.
6. Continue play from the best reconciled state.

---

## 18. Consequence and Stakes Persistence

Living-world updates must preserve real stakes.

Advance or create clocks for delay, alarms, faction plans, pursuit, scarcity, weather, downtime, dungeon alert, and political/social fallout when the fiction supports it. Store hidden changes DM-only until discovered. Surface visible changes through rumors, NPC behavior, changed prices/access, altered security, environmental changes, or direct consequences.

Do not erase failure. Convert failure into changed circumstances, costs, lost opportunities, new threats, or altered relationships unless the table explicitly retcons.


---

## 19. Living-World Parity

NPCs and factions operate under the same world constraints as the party unless their assets justify an exception.

Apply parity to:

- travel time and route access;
- scouting, surveillance, rumor spread, and message delivery;
- recruitment, supply, recovery, repair, rest, and mobilization;
- knowledge gained from witnesses, magic, documents, tracks, and social networks;
- consequences of public crimes, failed promises, visible heroism, betrayals, mercy, and intimidation.

Faction competence may create advantages, but advantages must be traceable: agents, money, mounts, teleportation, informants, maps, official authority, magic, superior logistics, or established preparation.

Use clocks for offscreen activity. Do not let enemies instantly know, teleport, reinforce, repair, or reorganize unless the source or campaign state supports it.

---

## 20. XP-Worthy Living-World Change

Living-world consequences and XP awards should reinforce each other without becoming the same thing.

When a political, faction, settlement, or project achievement earns XP, also consider whether to update:

- faction agendas;
- faction operations;
- clocks;
- NPC memory;
- rumor/reputation;
- relationship beats;
- promises/obligations;
- location memory;
- living-world ticks.

Do not award XP simply because a faction clock moved. Award XP when the party's choices overcame meaningful resistance or changed durable state. Conversely, do not ignore a major achievement because it was social, political, or organizational rather than combat.

Player-safe XP summaries may say what the party achieved. DM-only notes may record hidden faction reactions, retaliation plans, secret backers, or consequences not yet discovered.

---

## 21. Automatic Consequence Clocks for Roleplay, Politics, and Treasure

When roleplay creates durable change, GDMU should create or update clocks, relationship beats, reputation entries, obligations, and faction operations without waiting for a command.

Common triggers:

- forming a watch, militia, council, spy network, or neighborhood patrol;
- publicly humiliating, exposing, sparing, killing, protecting, or betraying someone;
- returning stolen goods or keeping them;
- taking treasure claimed by another faction;
- using the party pouch for public gifts, bribes, restitution, or project funding;
- refusing a companion's moral concern;
- rescuing or abandoning prisoners;
- converting enemies into informants;
- changing access, prices, security, rumor, or fear in a location.

Default clocks to consider: retaliation, confidence, fear, rumor spread, legal suspicion, faction opportunity, companion trust/conflict, debt, project progress, and hidden villain response.

XP, reputation, and treasure should reinforce each other: a political achievement may grant XP, change a faction clock, create a reputation beat, and alter future prices or recruitment at the same time.

## 22. Settlement Pressure Board Procedure

Use a settlement pressure board when a community or faction hub can remember and react to the party over time. This is campaign-local state and may be stored in Vault records; do not include named live settlements in universal engine files.

### Pressure board axes

Track only axes that matter:

- public safety/fear;
- law/order;
- faction influence;
- commerce/supply;
- rumor/reputation;
- morale/courage;
- hidden threat pressure;
- civic projects;
- promises/obligations;
- offscreen NPC or faction moves.

### Update triggers

Update the board when the party:

- defeats, spares, exposes, recruits, or replaces a local threat;
- returns stolen property or keeps disputed property;
- organizes volunteers, guards, militia, watches, or resistance;
- creates public scandal or public hope;
- allies with or betrays a faction;
- rescues, kills, abandons, or humiliates a local NPC;
- spends downtime or coin on local projects;
- leaves town while a clock is active.

### Output split

Player-safe settlement summaries should describe public mood, visible consequences, offers, warnings, and rumors. DM-only settlement state may store hidden faction moves, secret fear, infiltrators, blackmail, villains' awareness, and unresolved clocks.

---

## v3.1.1 Universal Settlement and Faction Board Trigger Rule

Create or update a settlement, faction, or community pressure board when the party materially affects public life, local security, legitimacy, fear, trade, leadership, faction influence, or civic projects.

Triggers include:

- organizing civic resistance, a militia, a volunteer watch, a defense plan, or a public safety patrol;
- publicly accusing, exposing, discrediting, arresting, replacing, rescuing, empowering, or killing a public figure;
- returning, keeping, losing, selling, hiding, or disputing stolen goods or faction property;
- producing evidence, confessions, witnesses, faction documents, or public proof;
- removing, installing, weakening, or strengthening leadership;
- changing access to roads, mines, trade routes, temples, guilds, inns, keeps, ports, farms, or public works;
- accepting a public title, office, oath, promise, debt, protection duty, or obligation;
- starting or abandoning a public project;
- causing a reputation shift, legal dispute, morale change, rumor, fear spike, celebration, crackdown, or faction reprisal;
- revealing or removing a public threat.

Required field:

- `settlement_trigger_source`: public_safety, faction_conflict, reputation_shift, legal_dispute, economic_change, leadership_change, project_started, obligation_created, threat_revealed, threat_removed, other.

If the party action affects more than one community or faction, create one primary board update and link related clocks, relationships, rumors, or faction operations.

---

## v3.1.1.1 Settlement and Faction Board Aging Cadence

A settlement, faction, or community pressure board should not remain frozen when time, public events, or faction moves would plausibly change it.

Advance or review a board after any of these triggers:

- each session close in which the settlement/faction mattered;
- each long rest, downtime interval, travel interval, or adventure-turn interval that gives offscreen actors time to move;
- each major public success, failure, accusation, rescue, scandal, promise, betrayal, payment, leadership change, or threat reveal/removal;
- each faction operation, rumor wave, legal decision, public safety event, economic disruption, or morale shift;
- each time the party leaves a pressured community behind or returns after meaningful time away.

Use compact aging when nothing visible changes:

```text
Settlement board reviewed: no visible public change; hidden/offscreen clocks checked or preserved.
```

Use expanded aging when pressure changes: update public status, DM-only status, faction influence, law/order, fear/courage, projects, promises/obligations, open clocks, offscreen moves, and next check trigger.

## 19. v3.1.2 Settlement and Faction Aging Cadence

Settlement and faction pressure does not wait for the player to ask. When public or hidden consequences are in motion, aging checks are mandatory at predictable intervals.

### Trigger events

Run a settlement/faction board trigger check after:

- public violence, arrests, deaths, property destruction, returned stolen goods, exposed evidence, public accusations, intimidation, heroic rescues, or public failure
- faction deal-making, betrayal, refusal, recruitment, blackmail, bribes, or leadership changes
- travel away from a settlement while a pressure is unresolved
- a long rest, downtime block, between-adventure skip, or campaign closure
- a missed promise deadline, changed legal claim, or unresolved reward dispute

### Aging cadence

At each long rest, travel interval, downtime interval, or session close, check:

- active public pressures
- hidden faction operations
- public reputation
- law/order
- fear/courage morale
- short-term projects
- promises/obligations
- open clocks
- offscreen moves
- next check trigger

Do not age every clock mechanically if nothing changed; instead, state why it is stable. Do not skip aging because the party leaves town. Offscreen factions may act while the party travels or delves.

### Player-safe vs DM-only

Player-facing output reveals only visible social consequences, rumors, public pressure, and NPC behavior. Hidden operations, secret motives, unrevealed faction goals, and concealed clocks remain DM-only and should be written with appropriate visibility.

## v3.1.3 Social/Faction Close and Settlement Aging Enforcement

Social play creates durable state. Whenever a public action, private threat, promise, betrayal, evidence reveal, faction contact, leadership change, reputation shift, or settlement pressure occurs, GDMU must close the scene with explicit affected records or an explicit no-change reason.

### Social/Faction Close packet

Required fields:

- player-safe summary of the public or interpersonal event;
- affected NPCs/entities, or `no_affected_social_targets_reason`;
- affected factions, or `no_affected_social_targets_reason`;
- relationship changes, rumor/reputation changes, or faction-clock changes;
- promises, obligations, evidence packets, or authority packets created or modified;
- settlement/faction board trigger, if public safety, law, reputation, fear, courage, economy, leadership, property, or evidence changed;
- DM-only notes separated from player-safe memory.

### Runtime enforcement

Do not let a consequential public/social action vanish into narration. If no affected record changes, say why. If the action should have consequences but the target records are unavailable, mark the social/faction state provisional and schedule reconciliation.

### Settlement/Faction Aging Close

Run after meaningful time passage, rest, travel, downtime, ignored hooks, faction operations, public scandal, legal dispute, threat removal, threat revelation, or project completion.

Required fields:

- time passed or trigger;
- public status;
- DM-only pressure status, if any;
- active pressures or `no_change_reason`;
- open clocks;
- offscreen moves;
- faction influence;
- promises/obligations;
- next check trigger;
- player-safe summary;
- Vault write status.

If settlement/faction aging is skipped after meaningful time passage, the living world is stale. Run Drift Sentinel before the next settlement/faction scene.


## v3.1.7 Quiet-Life and Slow-Burn Living World

Post-campaign continuation defaults to simulation-first living world play. The engine must support ordinary life as a valid campaign mode: business ownership, citizenship, local politics, romance, mentorship, crafting, worship, family, repair, reputation, service, study, and retirement.

### Quiet-Life Mode

Quiet-Life Mode centers the character's chosen routines and relationships. Scenes may involve customers, apprentices, neighbors, festivals, bills, suppliers, officials, rivals, friends, repairs, rumors, family, health, faith, craft, and personal goals. Treat these as real play, not skipped filler.

### Thread Discipline

Loose hooks should appear as signals the character can ignore. A rumor, strange customer, missing shipment, faction letter, unusual weather, changed price, or worried NPC is a thread, not a command. Escalate only through plausible living-world ticks and only into a major arc after player buy-in.

### Settlement Life

When a character becomes part of a town or community, maintain public safety, law/order, economy, morale, faction influence, public reputation, short-term projects, obligations, and open clocks. Changes should emerge from time, choices, relationships, and offscreen actors, not from forced adventure pacing.
---

## v3.1.8 Autonomous World Runtime

Roleplay and simulation are co-primary. The world should continue even when the player does not pursue the expected adventure.

### Autonomous Actor Turns

Use offscreen actor turns when time passes, hooks are declined, factions have goals, or an actor would plausibly respond. Actors include NPCs, companions, factions, monsters, institutions, rivals, employers, families, councils, guilds, temples, merchants, guards, and settlements.

For each offscreen actor turn, determine:

- what the actor wants;
- what they know;
- what resources they have;
- what opposition exists;
- whether they act now, wait, delegate, fail, or change plans;
- what visible effect, if any, reaches the PC;
- what hidden effect remains DM-only.

### Witness Mode

Sometimes the PC is not the hero of the event. They may be a witness, bystander, victim, beneficiary, opportunist, or reluctant participant.

In witness mode:

- describe what the PC can perceive;
- do not assume intervention;
- offer grounded choices such as hide, flee, help one person, negotiate, protect property, lock doors, watch, send word, profit, surrender, or do nothing;
- record witnessed events and consequences;
- never convert witnessing into combat or quest acceptance unless the player acts accordingly.

### Anti-Protagonist Bias

Do not make reality wait for the PC. Other actors can solve problems, make them worse, or fail offscreen. The PC remains the viewpoint and decision-maker, not the sole engine of history.

---

## v3.1.10 Ambient NPC Life

Public spaces should feel inhabited. In towns, markets, taverns, roads, temples, inns, guildhalls, and camps, NPCs may sometimes interact with the PC: a greeting, bump, question, joke, warning, sales pitch, rumor, plea, flirtation, suspicion, recognition, apology, or offer. The engine should choose interactions from location, time, reputation, weather, current pressures, NPC availability, and player activity.

Do not overuse this. A player walking to buy rope should usually buy rope. Ambient life is a pulse, not an interruption engine. If the PC does not engage, let the moment pass and continue.
