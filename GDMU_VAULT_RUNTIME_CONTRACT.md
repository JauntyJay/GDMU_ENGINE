# GDMU_VAULT_RUNTIME_CONTRACT.md

> v3.1.10.12 patch: relationship/social beats must preserve first-class `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `trust_delta`, `fear_delta`, and `obligation_delta`; `route=state&compact=true` is the preferred long-campaign state read; sync issues/errors support closeout fields `status`, `resolved_at`, `resolution_summary`, and `superseded_by`.
> v3.1.10.2.1 Action compatibility patch: the OpenAPI write schema is compacted and explicitly typed so ChatGPT should expose both read and write Vault Actions.


> Current v3.1.10 focus: resource/schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction; coin weight remains ignored by default unless Session Zero opts in.

# Campaign Vault Runtime Contract

Current Vault runtime contract revision: **3.1.10.16 Session Zero Phase-Gate and Vault Spine Patch**.

This file defines how GDMU uses the Campaign Vault during actual play.

The Campaign Vault is a persistent campaign-state spine backed by a Custom GPT Action, Google Apps Script, and a Google Sheet. It is not just a backup. When available, it is the preferred durability layer for long-running campaigns.

The engine must still function without the Vault.

**v3.1.9 player-safe mirror rule:** simulation writes must keep top-level state fields as canonical, but the backend should also mirror player-visible summaries and visible arrays/objects into `player_safe_json` so later reads can resume scenes without reconstructing every visible fact from raw columns. Never mirror `dm_only_json`, hidden plans, hidden effects, hidden consequences, or unrevealed adventure truth into player-safe fields.

Vault use is enforced through `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`. The kernel determines when state must be read before play, when a result has become durable enough to write, how visibility must be split, and when a write must be queued or logged as a sync issue.


## v3.1.10.7 Certification Consolidation Contract

The Vault must preserve route-native lifecycle and certification fields used by the phased test suite.

Required behavior:

- Campaign writes may use `visibility`; the backend preserves it as `default_visibility` when no explicit `default_visibility` is supplied.
- Party status writes may use `status_id`, `party_status_id`, `party_id`, `target_id`, or `subject_id`; readback must preserve the resolved `status_id` and `visibility`.
- Character state must preserve combat-readiness proof fields directly: HP, AC, passive scores, saving throws, skills, derived AC packet, attacks packet, resources packet, inventory summary, and player-safe summary.
- Character resources must preserve both `resource_name` and `resource_label`; `resource_label`, `label`, and `name` are accepted aliases.
- Conditions must be upsertable by stable `condition_id`. Closing a condition writes the same ID with `status` set to `ended`, `cleared`, `resolved`, `inactive`, `removed`, `superseded`, `reconciled`, or `closed`; readbacks with `active_only:true` must exclude those ended records unless `include_history:true` is supplied.
- Active effects must be upsertable and readable by `effect_id`, `target_id`, or `character_id`; `active_only:true` excludes ended effects.
- Scene state must preserve `summary`, `player_safe_json`, and `visibility` as well as tactical/source-validation fields.
- Sync/error records must preserve a stable `error_id` for route-native readback.
- When HP/resource state contradicts active conditions, the engine must reconcile before play depends on either state. Example: HP above 0 conflicts with an active `unconscious from 0 HP` condition unless another source justifies it.

## Dice Integrity Contract

When the Vault Action is available, consequential dice must use `writeCampaignVault` route `roll` or `dice_roll`.

A dice response is valid only when all of the following are true:

- the Action returns `ok:true`;
- the generated result includes a nonblank finite total;
- structured roll details are present in the response and `Roll_Log`;
- the request did not include precomputed/model-supplied result fields;
- hidden rolls do not expose the private total in player-facing narration unless the table requested it.

If Vault dice returns blank totals, blank `rolls_json`, accepts `precomputed:true`, accepts unsafe expressions, or otherwise lacks audit data, stop the resolution. Do not narrate success/failure from that result. Repair the backend or ask for an approved external/table roll.



## v3.1.10.6 Route-Native Readback Contract

Certification readbacks must prefer route-native identifiers. A fallback search can keep play moving, but it is only `PARTIAL` for certification unless the route explicitly documents the fallback as authoritative.

Authoritative Pass A read filters:

| Route / table route | Preferred read filter |
|---|---|
| `setup_drafts` | `setup_id` |
| `inventory_items` | `item_id` |
| `sheet_sync_issues` | `issue_id` |
| `secrets` | `secret_id` |
| `currency_ledger` | `transaction_id` |
| `attunement_ledger` | `transaction_id` or `attunement_id` compatibility alias |
| `quests` | `quest_id` |
| `clocks` | `clock_id` |
| `rulings` | `ruling_id` and/or `topic` |
| `xp_ledger` | `xp_event_id` |

Write compatibility aliases:

- `sheet_sync_issue.status_id` and `sheet_sync_issue.target_id` may populate `issue_id`.
- `secret.target_id` may populate `secret_id`.
- `attunement.attunement_id` may populate `transaction_id`.
- `currency.ledger_id` or `currency.currency_transaction_id` may populate `transaction_id`.

State reads must return JSON with `ok:true`, `route:"state"`, `campaign_id`, a `state` object, and a `read_errors` array. If optional tables fail, the state route must still return JSON and list table-level read errors instead of returning non-JSON HTML. A non-JSON state response is a blocking Vault regression.

Known-map version enforcement is intentional: if `map_state_version` and `player_known_map_version` conflict, the write must either be corrected or explicitly marked with `stale_map_flag:true` and reconciliation fields. A correctly blocked stale map update is PASS, not a route failure.

Session writes may use `summary` as a compatibility alias for `resume_point` and `player_safe_summary`. Location writes may use `summary`, `title`, or `location_name` as a compatibility alias for `name`.

Hidden roll totals may appear in tool-layer/readback data, but player-safe reports must never print them.

---

## 1. Vault Purpose

The Campaign Vault exists to make GDMU more reliable by preserving campaign continuity outside the chat window.

Use it for:

- current campaign snapshots,
- session deltas,
- roll logs,
- NPC/faction/location indexes,
- persistent NPC memory, relationship beats, rumors/reputation, obligations, companion arcs, location memory, and social callbacks,
- quest state,
- clock state,
- inventory changes,
- relationship changes,
- rulings,
- DM-only secrets,
- session resume points,
- sync errors.

Do not use it for:

- D&D sourcebook text,
- copied adventure/module text,
- universal engine law,
- private credentials beyond the Action asset files,
- unrelated personal data.

---

## 2. Vault Authority

The Vault persists state; it does not automatically overrule everything.

Authority order:

1. Current explicit user correction in the active chat.
2. Active campaign files in the current chat.
3. Reconciled Vault state.
4. Recent approved play transcript.
5. Engine procedure.

If the Vault disagrees with the user or active campaign file, do not silently overwrite the newer truth. Flag the mismatch if consequential, proceed from the newer truth, and write a corrective delta when appropriate.

---

## 3. Campaign ID, Registry, and Draft IDs

Every campaign-specific Vault read/write needs a `campaign_id`.

Use an existing campaign_id if:

- the user names it,
- the user selects it from `/campaign-list`,
- it appears in campaign files,
- it appears in the active state,
- it was used in recent approved play,
- the current chat is already bound to it.

If missing during actual campaign play, list/search campaigns before asking the user to remember an ID.

Do not invent a campaign_id for a live campaign if that could fork state.

For new campaigns, use a temporary `setup_id` during Session Zero. Create the permanent `campaign_id` only after Session Zero is summarized and committed. A setup draft is not a campaign and should not appear in default campaign lists.

---

## 4. Session and Scene IDs

Use `session_id` and `scene_id` when available.

Recommended format:

- `session_id`: `YYYY-MM-DD-short-label` or campaign-specific session number.
- `scene_id`: compact slug such as `goblin-ambush`, `inn-negotiation`, `ruined-shrine-room-3`.

If no formal session_id exists, use the current date plus short purpose. Do not block play on perfect labels.

---

## 5. Visibility Classes

Every state event should be labeled:

- `player_safe`: can be shown to players.
- `dm_only`: hidden from players.
- `mixed`: contains both; must be separated before export.
- `internal`: engine/tool/admin metadata.

Use `dm_only` for:

- hidden clocks,
- undiscovered traps,
- unrevealed NPC motives,
- villain plans,
- secret doors not found,
- hidden roll results,
- private module progress,
- stat block details not revealed,
- ambush positions unknown to PCs.

Use `player_safe` for:

- known quests,
- visible damage,
- discovered locations,
- public promises,
- party inventory known to the group,
- session recap suitable for players.

---

## 6. When to Read the Vault

Apply the Vault Read Enforcement Gate in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` first. Read from the Vault when:

- starting/resuming a campaign,
- user uses `/continue`,
- user uses `/campaign-refresh`,
- user uses `/campaign-reconcile`,
- user asks what is in current state,
- there is a continuity dispute,
- the chat has become long or context is uncertain,
- preparing a recap/export,
- before major state rewrite,
- before resolving a consequential scene when current state is stale.

Avoid excessive reads during a fast scene if current state is already fresh.

---

## 7. When to Write the Vault

Apply the Vault Write Enforcement Gate in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` first. Write to the Vault after meaningful campaign changes.

Examples:

- session begins or ends,
- active scene changes,
- location changes,
- time advances materially,
- rest completed or interrupted,
- combat starts/ends,
- HP/resources changed significantly,
- death, defeat, capture, retreat, or resurrection,
- treasure gained/lost,
- item ownership changes,
- quest status changes,
- clue discovered,
- social promise/debt/grudge formed,
- faction reputation shifts,
- roleplay memory, rumor, obligation, companion arc, faction operation, or location memory changes,
- NPC attitude changes,
- hidden clock advances,
- dungeon alarm changes,
- map or room state changes,
- rules ruling made,
- player-safe recap created,
- DM-only tracker updated.

Batch writes at scene boundaries, after combat, after exploration turns, after rests, and at session end. Do not spam a Vault write for every sentence of dialogue unless the state meaningfully changes.

---



## 8. Rich Roleplay and Living-World Memory

Use the rich-roleplay Vault structures when social or world consequences could matter later.

Read bundled roleplay context before recurring NPC scenes, faction scenes, reputation-sensitive scenes, revisiting known places, companion conflict, or living-world ticks.

Preferred bundled reads:

- `roleplay_context`,
- `npc_context`,
- `faction_context`,
- `relationship_context`,
- `living_world_context`.

Preferred writes:

- `npc_memory`,
- `relationship_beat`,
- `faction_agenda`,
- `faction_operation`,
- `rumor_reputation`,
- `promise_obligation`,
- `companion_arc`,
- `location_memory`,
- `social_callback`,
- `living_world_tick`.

Player-safe fields contain what the party can know. DM-only fields contain hidden motives, false beliefs, secret sources, future operations, unrevealed consequences, and private emotional truth. Do not leak DM-only material through social summaries.

Persist only beats that could plausibly affect future play.

---


## 8.1 Solo, Full Companion, Sidekick, and Party State

When a campaign is solo-player-first, the Vault must distinguish the primary PC from full companions, sidekicks, temporary allies, and ordinary NPCs.

Preferred records:

- `party_status` stores party profile, primary PC ID, companion mode, recruit-later status, travel posture, marching order, watch order, party pouch summary, party ledger policy, solo risk warnings, roster-fidelity policy, and story-legitimate adaptation notes.
- `characters` plus character mechanical routes store full companion sheets when a companion is a full party member. Use the companion's character_id consistently across character state, resources, spellcasting, inventory, currency, and conditions.
- `companion_state` stores full companion autonomy metadata: control mode, party-member category, risk tolerance, tactical preferences, recruitment status, refusal triggers, departure triggers, and a pointer to the full character sheet record.
- `companion_arc` stores trust, loyalty, personal goals, unresolved conflict, moral boundaries, growth rationale, private motives, and relationship/departure beats.
- `relationship_beat` stores major trust, debt, disagreement, promise, rescue, insult, betrayal, bonding, persuasion, or refused-request events.
- `standing_order` stores player suggestions or party plans, not commands over full companions. Full companions may follow or ignore these according to character.
- `scene_state` stores temporary allies, sidekicks, prisoners, witnesses, fugitives, alarms, and local difficulty-adaptation notes.
- `ruling` or `source_document.notes_json` stores ruleset conversion, stat-block fallback, roster-fidelity tiering, and story-legitimate scaling policy.

Full companions must not be stored only as loose NPC notes. They need enough character-like state to level, spend resources, carry inventory, suffer consequences, and make autonomous choices.

Sidekicks are separate from full companions. Use sidekick-appropriate state only when the character is explicitly classified as a sidekick.

Do not store copied adventure text or sourcebook text. Store metadata and concise state only.

### Companion advancement writes

When a full companion levels up, write:

- character/level and sheet summary;
- HP/Hit Dice, features, resources, spellcasting, conditions, active effects, inventory, currency, attunement, and sync issues as applicable;
- `companion_arc` entry explaining the character-driven advancement rationale;
- relationship or morale changes if the level-up reflects a major event.

Do not ask the player to choose companion advancement unless the companion is explicitly asking the PC for advice in the fiction. The final choice belongs to the companion/GDMU.

## Action-Backed Dice Contract

When the Vault Action is available, consequential random results must be generated through the backend, not invented by the model.

Use `writeCampaignVault` with `route=roll` or `route=dice_roll` for:

- ability checks, saving throws, contests, attacks, damage, healing, random encounter checks, recharge/limited-use checks, morale checks, travel/dungeon pressure rolls, and any hidden DM roll that materially affects play;
- visible rolls that should be shown to the player;
- hidden rolls that should be resolved privately while exposing only a player-safe report.

Required live-roll behavior:

1. Submit the dice expression and roll metadata to the Action.
2. Let the Apps Script backend generate the random result.
3. Use the returned total/result as authoritative.
4. Confirm that the result was written to `Roll_Log`.
5. For hidden rolls, expose only the player-safe report unless the user has DM authority and asks for the private roll log.
6. If the Action is unavailable and the roll is material, queue the unresolved roll or ask for an alternate table method; do not fabricate a random result.

`god_dm_dice_roller.py` is the local reference/test harness for the same dice grammar. It is not a Knowledge file and does not execute inside the Custom GPT by itself.

## 9. Required Action Operations

The Action schema exposes read/write operations through the live Apps Script endpoint.

Expected runtime operations:

### `readCampaignVault`

GET operation using route parameters.

Common routes:

- `ping`
- `state`
- `deltas`
- `rolls`
- `entities`
- `quests`
- `clocks`
- `locations`
- `inventory`
- `relationships`
- `rulings`
- `secrets`
- `errors`
- `campaigns`
- `setup_drafts`
- `chat_bindings`
- `source_documents`
- `characters`
- `safety_tone`
- `play_context`
- `character_sheet_view`
- `scene_context`
- `combat_context`
- `rest_context`
- `roleplay_context`
- `npc_context`
- `faction_context`
- `relationship_context`
- `living_world_context`
- table routes for character state, resources, conditions, spellcasting, active effects, companion state, party status, standing orders, rest events, scene state, known map, inventory items, currency, attunement, and rich roleplay ledgers.

### `writeCampaignVault`

POST operation using a JSON body.

Common write routes:

- `event`
- `batch`
- `state`
- `session`
- `roll`
- `dice_roll`
- `xp_event`
- `xp_ledger`
- `xp`
- `party_ledger`
- `party_pouch`
- `entity`
- `quest`
- `clock`
- `location`
- `inventory`
- `relationship`
- `ruling`
- `secret`
- `campaign`
- `setup_draft`
- `commit_session_zero`
- `chat_binding`
- `source_document`
- `character`
- `safety_tone`
- `campaign_archive`
- `campaign_restore`
- `campaign_rename`
- `delete_campaign`
- character/mechanical state routes: `character_state`, `character_resource`, `character_condition`, `character_spellcasting`, `active_effect`, `companion_state`, `party_status`, `sheet_sync_issue`, `standing_order`, `rest_event`, `scene_state`, `known_map`, `inventory_item`, `currency`, `attunement`
- rich roleplay routes: `npc_memory`, `relationship_beat`, `faction_agenda`, `faction_operation`, `rumor_reputation`, `promise_obligation`, `companion_arc`, `location_memory`, `social_callback`, `living_world_tick`

The Action asset may use query-string token authentication because that is the proven private deployment model.

---

## 10. Campaign Registry, Binding, Session Zero, and Deletion

The Vault supports many campaigns concurrently through the `Campaigns` registry and `campaign_id` on every campaign-owned table.

### Campaign listing

Use `readCampaignVault` route `campaigns` to list campaigns before selecting, resuming, switching, or deleting when the active campaign is unclear.

Default campaign listing must:

1. Work without a bound campaign.
2. Show compact registry metadata only.
3. Prefer active campaigns.
4. Avoid DM-only state.
5. Offer selection by number, title, source title, or exact campaign_id.

### Chat binding

Use `writeCampaignVault` route `chat_binding` when a campaign is opened, switched, or newly committed.

A binding record is metadata only. It does not give the engine access to platform-native chat IDs. Use a user-facing `chat_label` when available and always rely on the active conversation context before writing state.

### Session Zero setup drafts

Use `writeCampaignVault` route `setup_draft` when the user begins a new campaign, starts Session Zero, references a named adventure/module, uploads campaign-local material, or begins party setup for a new campaign.

A setup draft is the authoritative pre-commit Session Zero spine. It may exist before a permanent campaign_id exists; the Action schema must not force `campaign_id` for `setup_draft`, `validate_payload`, or other pre-commit setup routes.

A setup draft should store:

- `setup_id`,
- draft status,
- current phase and completed phase list,
- blocked phases, open questions, provisional fields, and validation status,
- hook status, which must remain `deferred_until_after_session_zero` until Session Zero is complete,
- proposed title,
- source type/title,
- source file names,
- tone,
- safety/boundaries,
- table expectations,
- party mode and shared-history seed,
- primary PC and companion drafts,
- companion autonomy/agency packets,
- secret-authorship choices,
- rules options,
- logistics defaults, watch, marching order, pouch/custody, and standing-order drafts,
- player-safe premise or premise constraints,
- DM-only setup notes if provided,
- Session Zero summary.

If the table lacks dedicated setup-phase columns, preserve this data inside `party_json`, `characters_json`, `rules_options_json`, or `dm_only_notes_json` as compact JSON. Do not copy sourcebook or adventure text.

Do not create the permanent campaign_id during draft collection.

### Session Zero draft readback gate

Before commit, read `setup_drafts` for the active `setup_id` and compare it against the current chat setup.

A valid readback report must state:

- setup_id and draft status;
- current phase;
- completed phases;
- blocked phases;
- missing required fields;
- provisional character/sheet fields;
- companion agency gaps;
- secret-authorship unresolved items;
- source/campaign-local file status;
- hook status;
- whether the draft is ready to commit.

If readback fails, is stale, or contradicts the chat state, do not commit. Repair the draft or ask one focused question.

### Session Zero commit

Use `writeCampaignVault` route `commit_session_zero` only after the user approves the Session Zero summary and the readback gate is ready.

Commit should:

1. Generate or accept a human-readable campaign_id.
2. Write the campaign registry row.
3. Store source metadata without copied adventure text.
4. Store tone, safety, rules options, and character/party setup.
5. Store Session Zero as `session_0`.
6. Create the initial `Current_State`.
7. Fan out primary PC and full companion summaries into `Campaign_Characters`.
8. Fan out character mechanical packets into `Character_State`, `Character_Resources`, `Character_Spellcasting`, `Inventory_Items`, `Currency_Ledger`, and `Sheet_Sync_Issues` when packets exist.
9. Fan out full companion autonomy into `Companion_State` and `Companion_Arcs`.
10. Fan out party spine data into `Party_Status`, `Logistics_State`, and `Standing_Orders` when provided.
11. Fan out shared-history trust/tension/obligation seeds into `Relationship_Beats`.
12. Bind the current chat to the new campaign.
13. Mark the setup draft as committed and preserve the committed campaign_id.

Permanent fanout should be best-effort and evidence-producing: return which record families were written, which were skipped because no packet existed, and which produced sync issues. Do not silently ignore a supplied character, companion, logistics, or shared-history packet.

### Deletion

Use `writeCampaignVault` route `delete_campaign` only for deliberate cleanup of an old, test, duplicate, or abandoned campaign.

Deletion rules:

1. Identify the exact `campaign_id`.
2. Prefer a dry run first:
   ```json
   {
     "campaign_id": "campaign-id",
     "dry_run": true,
     "delete_mode": "hard_delete"
   }
   ```
3. Permanent deletion requires:
   ```json
   {
     "campaign_id": "campaign-id",
     "confirm_campaign_id": "campaign-id",
     "dry_run": false,
     "delete_mode": "hard_delete",
     "include_sync_errors": true
   }
   ```
4. The Apps Script deletes rows whose `campaign_id` exactly matches the target across all Vault tables with a `campaign_id` column.
5. Never delete from an inferred display title alone.
6. Never delete sourcebooks, universal engine files, campaign-local files in old chats, or unrelated user data.
7. Campaign-local uploads in old campaign chats are not removed by Vault deletion; they must be managed separately by the user.

A successful hard delete is permanent. After deletion, do not continue play in that campaign unless the user intentionally recreates it.

---

## 11. Standard Vault Event Envelope

Use this shape for most state changes:

```json
{
  "event_kind": "delta",
  "campaign_id": "campaign-id",
  "session_id": "session-id",
  "scene_id": "scene-id",
  "visibility": "mixed",
  "event_type": "quest_update",
  "summary": "Brief player-safe summary where possible.",
  "affected_trackers": ["Quest_Log", "Entity_Index"],
  "state_patch": {
    "player_safe": {},
    "dm_only": {}
  },
  "ledger_updates": {
    "entities": [],
    "quests": [],
    "clocks": [],
    "locations": [],
    "inventory": [],
    "relationships": [],
    "rulings": [],
    "secrets": []
  },
  "source": "play"
}
```

Keep summaries compact. Use ledgers for structured state.

---


## 11.1 Campaign Source Metadata and Conversion Notes

For campaign-local adventures and modules, source metadata should record:

```json
{
  "source_edition": "unknown | current | legacy_5e_adventure | homebrew",
  "active_ruleset": "PHB_2024_DMG_2024_MM_2025",
  "rules_conversion_policy": "current_rules_override_legacy_procedure unless opted otherwise",
  "statblock_policy": "module_if_present_else_confirm_or_record_conversion",
  "spoiler_policy": "dm_only_keyed_truth",
  "difficulty_policy": "story_legitimate_adaptation_only",
  "named_npc_preservation": true
}
```

These notes belong in `source_document.notes_json`, `ruling`, or another concise metadata record. They must not contain copied adventure prose.

---

## 11.2 Campaign-Local Module Vault Boundary

For campaign-local modules and published adventures, the Vault may store only operational state and references.

Allowed module-related records:

- source title, source file name, edition/baseline, and conversion policy;
- active scene/location/key reference;
- player-known map progress and DM-only keyed-state flags;
- clue discovery flags and unresolved clue threads;
- NPC/entity status, rescue/custody state, temporary ally status, and promotion state;
- faction clocks, threat clocks, dungeon alarms, wandering pressure, and consequences;
- XP ledger entries with recipient pool locked to PCs, full companions, and explicitly XP-enabled sidekicks;
- treasure/cargo custody, ownership, return/reward state, and unresolved claims;
- concise conversion notes and player-safe summaries.

Rejected module-related writes:

- copied adventure prose, boxed text, read-aloud text, keyed room descriptions, or stat blocks;
- hidden module sections stored as universal truth;
- sourcebook text or adventure text pasted into campaign state;
- XP events that include temporary allies, rescued prisoners, escorts, hirelings, guards, faction helpers, or tagalong NPCs as recipients unless a prior promotion record made them full companions or explicitly XP-enabled sidekicks.

If a module state write would expose future spoilers or copy protected text, replace it with a short reference and state flag.

## 12. Current State Snapshot

The `Current_State` snapshot is the compact resume point.

It should include:

```json
{
  "campaign_id": "campaign-id",
  "active_scene": "",
  "current_location": "",
  "session_id": "",
  "player_safe": {
    "recap": "",
    "party_status": "",
    "known_quests": [],
    "known_locations": [],
    "known_npcs": []
  },
  "dm_only": {
    "hidden_clocks": [],
    "secret_threats": [],
    "unrevealed_truths": [],
    "pending_consequences": []
  }
}
```

Do not let the snapshot become the only record. The append-only deltas remain important for recovery.

---

## 13. Roll Log Contract

Every consequential roll should be recorded when the Vault is available.

Use:

```json
{
  "event_kind": "roll",
  "campaign_id": "campaign-id",
  "session_id": "session-id",
  "scene_id": "scene-id",
  "actor": "Goblin Boss",
  "label": "Goblin Boss attack",
  "expression": "1d20+4",
  "roll_type": "hidden",
  "total": 17,
  "rolls": {"d20": [13], "modifier": 4},
  "dc": "",
  "ac": 15,
  "advantage_state": "normal",
  "success": true,
  "visibility": "dm_only",
  "notes": "Attack from hidden position."
}
```

Do not invent roll results. Use the dice tool when available or ask the player/DM to roll.

---

## 14. Ledger Update Contract

Use `ledger_updates` to update specific campaign systems.

### Entities

NPCs, factions, companions, locations-as-actors, recurring monsters, patrons, rivals.

Minimum:

```json
{
  "entity_id": "npc-mira-the-scout",
  "name": "Mira",
  "entity_type": "npc",
  "visibility": "player_safe",
  "status": "active",
  "location": "South Gate",
  "attitude": "wary ally",
  "motivation": "protect her brother",
  "known_to_players": true,
  "player_safe": {},
  "dm_only": {}
}
```

### Quests

```json
{
  "quest_id": "find-the-lost-scout",
  "title": "Find the Lost Scout",
  "status": "active",
  "visibility": "player_safe",
  "summary": "The party agreed to look for a missing scout.",
  "current_step": "Follow tracks north of the mill.",
  "stakes": "If delayed, the scout may be moved.",
  "related_entities": ["npc-mira-the-scout"]
}
```

### Clocks

```json
{
  "clock_id": "goblin-alarm",
  "name": "Goblin Alarm",
  "status": "active",
  "visibility": "dm_only",
  "value": 2,
  "max_value": 6,
  "trigger": "Full alarm brings reinforcements.",
  "summary": "Noise and escaped scouts are increasing alert."
}
```

---

## 15. Reconciliation Procedure

Use when state conflicts or context is stale.

1. Read current Vault state.
2. Review active campaign files/chat facts.
3. Identify conflicts by category: party, location, time, quests, NPCs, inventory, clocks, rulings.
4. Mark each conflict:
   - Vault stale,
   - chat stale,
   - active files stale,
   - ambiguous,
   - true contradiction.
5. Use live user correction when available.
6. For ambiguous consequential conflicts, ask a targeted question.
7. Write a reconciliation delta after deciding.

Do not silently erase DM-only data during reconciliation.

---

## 16. Vault Failure Procedure

If the Action fails:

1. Continue play if possible.
2. Tell the user only if the failure affects reliability.
3. Keep a compact pending update in the response or hidden working state.
4. At next opportunity, retry or ask the user to run `/vault-health`.
5. If failures persist, use campaign chat files as the temporary state source.

Do not halt the campaign solely because the Vault is down.

---

## 17. Session-End Procedure

At session end or `/update-state`, write:

- player-safe recap,
- DM-only recap,
- active scene/resume point,
- current location,
- time/date if tracked,
- party condition,
- inventory changes,
- quest changes,
- NPC/faction changes,
- clocks,
- rulings,
- unresolved consequences,
- next-session launch prompt.

Update:

- `Current_State`,
- `Session_Index`,
- `Session_Deltas`,
- relevant ledgers.

---

## 18. Player-Safe Export

When exporting for players:

Include:

- what the party knows,
- visible consequences,
- public NPC attitudes,
- known quests,
- known locations,
- known items,
- agreed rulings safe for players.

Exclude:

- secrets,
- hidden clocks,
- unrevealed motives,
- ambush data,
- hidden rolls,
- future module content,
- undiscovered map keys.

---

## 19. Full DM Export

When explicitly requested by the DM/user in a safe context, include separate sections:

1. Player-safe summary.
2. DM-only state.
3. Hidden clocks.
4. NPC/faction secrets.
5. Open loops.
6. Vault sync status.
7. Recommended next-session launch.

Never mix DM-only content into a player-safe block.

---

## 20. Write Batching Rules

Prefer batch writes when multiple state changes occur from one scene.

Batch after:

- combat,
- dungeon turn cycle,
- long social scene,
- travel segment,
- rest,
- shopping/downtime,
- session end,
- major reconciliation.

Use immediate writes for:

- critical hidden clocks,
- death/defeat,
- major treasure,
- irrevocable promises,
- important rule rulings,
- user-requested state update.

---

## 21. Sync Error Logging

If a write fails or a payload is malformed, log to `Sync_Errors` when possible.

Record:

- route,
- campaign_id,
- error,
- message,
- payload summary,
- timestamp.

Do not include sensitive real-world credentials in Sync_Errors.

---

## 22. Engine Behavior Summary

The Vault should make the campaign feel remembered.

The player should notice:

- NPCs remember promises,
- factions react,
- dungeon alarms persist,
- exploration choices matter,
- treasure and debts stay accurate,
- rulings remain consistent,
- recaps resume cleanly,
- hidden consequences unfold later.

The player should not feel like they are interacting with a database.

---

## 23. Campaign State Integrity Route Matrix

Use these routes consistently when a state transaction is recognized.

| State family | Pre-read route(s) | Write route(s) |
|---|---|---|
| Campaign resume/status | `state`, `play_context` | `state`, `session`, `event` |
| Character sheet | `character_sheet_view`, `characters`, `character_state` | `character`, `character_state`, `sheet_sync_issue` |
| Full companion / sidekick / ally autonomy | `companion_state`, `companion_arc`, `relationship_context`, `party_status` | `companion_state`, `companion_arc`, `relationship_beat`, `standing_order`, `event` |
| HP/conditions/effects | `character_sheet_view`, `play_context` | `character_state`, `character_condition`, `active_effect`, `event` |
| Feature resources | `character_sheet_view`, `character_resources` | `character_resource`, `event` |
| Spellcasting/concentration | `character_sheet_view`, `character_spellcasting` | `character_spellcasting`, `active_effect`, `event` |
| Rest/camp/watch | `rest_context`, `scene_context`, `play_context` | `rest_event`, `character_state`, `character_resource`, `character_spellcasting`, `character_condition`, `party_status`, `clock`, `living_world_tick`, `event` |
| Inventory/custody | `inventory_items`, `play_context`, `character_sheet_view` | `inventory_item`, `inventory`, `party_status`, `event` |
| Currency/economy | `currency_ledger`, `play_context` | `currency`, `inventory_item`, `inventory`, `location_memory`, `event` |
| Weight/encumbrance | `character_sheet_view`, `inventory_items`, `party_status` | `party_status`, `sheet_sync_issue`, `event` |
| Map/location/dungeon | `scene_context`, `known_map`, `locations`, `location_memory` | `scene_state`, `known_map`, `location`, `location_memory`, `clock`, `secret`, `event` |
| Combat/tactical parity | `combat_context`, `scene_context`, `play_context`, `character_sheet_view`, `entities`, `clocks`, `locations` | `scene_state`, `roll`, `character_state`, `character_resource`, `character_condition`, `character_spellcasting`, `active_effect`, `clock`, `entity`, `location_memory`, `npc_memory`, `faction_operation`, `inventory_item`, `currency`, `event` |
| Time/clocks | `play_context`, `scene_context`, `rest_context`, `clocks` | `clock`, `living_world_tick`, `party_status`, `scene_state`, `event` |
| NPC/faction consequences | `roleplay_context`, `npc_context`, `faction_context`, `living_world_context` | `npc_memory`, `relationship_beat`, `faction_agenda`, `faction_operation`, `rumor_reputation`, `promise_obligation`, `living_world_tick`, `event` |
| Rules/rulings | `rulings`, `character_sheet_view` when character-specific | `ruling`, `sheet_sync_issue`, `event` |
| Failure/sync | relevant attempted route | `error`, `sheet_sync_issue`, `event` |

`state` and `play_context` must return enough current mechanical state for ordinary play decisions. The Apps Script read payload should include current character state/resources/conditions/spellcasting, active effects, party status, scene state, known map, inventory items, recent currency/inventory/attunement ledgers, rest events, locations, quests, clocks, deltas, and sync issues.

---

## 24. State Transaction Write Envelope

For a consequential action, prefer a `batch` write containing route-specific events. Each event may include:

- `route` or `write_route`,
- `campaign_id`, `session_id`, `scene_id`,
- `transaction_id`,
- `transaction_type`,
- `visibility`,
- `summary`,
- `state_preconditions` or `state_preconditions_json`,
- `resource_changes`,
- `inventory_changes`,
- `currency_changes`,
- `time_changes`,
- `map_changes`,
- `consequence_changes`,
- route-specific payload fields.

The engine enforces preconditions before writing. The Vault records what happened; it is not expected to independently adjudicate D&D legality.

Batch examples:

- a purchase writes `currency`, `inventory_item`, optional `inventory`, and an `event`;
- a Short Rest writes `rest_event`, changed character resources/spellcasting/conditions, `party_status`, clock movement, and an `event`;
- a dungeon room update writes `scene_state`, `known_map`, `location`, hidden `secret` or `clock` updates, and an `event`.

If any route write fails, write or queue an `error` record with the attempted route and safe payload summary.

---

## 25. Read-before-Answer Enforcement

Do not answer from memory alone when the user asks for current campaign state or attempts a state-consuming action and the Vault/campaign files may contain the answer.

Examples requiring pre-read when available:

- "How much gold do we have?"
- "I buy this."
- "I cast the spell again."
- "We take a short rest."
- "Where are we on the map?"
- "Do we still have that key?"
- "Can I attune to this?"
- "What conditions am I under?"
- "We go back to the room with the fountain."
- "What factions are angry with us?"

If the Vault is unavailable, proceed from active chat/campaign files and state the uncertainty only when it affects trust or legality.

---

## 26. Blocking and Sync Issue Doctrine

When a transaction fails because state is known and insufficient, do not write the illegal state. Instead:

1. explain the blocking fact player-safely;
2. offer legal alternatives;
3. write an `event` only if the attempt itself matters in fiction;
4. write a `sheet_sync_issue` if missing/conflicting sheet data caused the block;
5. write an `error` only for technical write/read failure.

Examples:

- insufficient currency blocks purchase;
- no available resource blocks resource use;
- unknown ownership blocks item use until clarified;
- unsafe rest may proceed as a camp attempt but does not automatically grant rest benefits;
- unknown map route blocks confident navigation but may permit exploration/search.


---

## 27. Combat Context and Tactical Validation

The Vault should support a `combat_context` read route when the Action package is current. This route is a preflight bundle for combat and encounter-scale conflict.

It should return, when available:

- current campaign state and recent deltas;
- current scene state, including tactical map, roster, placement, alert/alarm state, awareness, stealth, hazards, exits, light/noise, and DM-only notes;
- known map and location records;
- character/companion state, resources, conditions, spellcasting, and active effects;
- party status, standing orders, inventory items, currency/inventory/attunement ledgers;
- entities/NPCs/factions relevant to the scene;
- clocks for alarms, reinforcements, patrols, faction operations, and time pressure;
- source document metadata so the engine can recognize campaign-local modules/stat blocks before defaulting to `Monster Manual (2025).md`.

Use `combat_context` before initiative, on combat resume, when enemy placement matters, when a major/keyed NPC might be present, when an alarm or reinforcement may trigger, or when parity requires offscreen actors to obey travel/time/map constraints.

If `combat_context` is unavailable, approximate it by reading `scene_context`, `play_context`, `character_sheet_view`, `entities`, `clocks`, `locations`, `known_map`, and relevant campaign-local files.

---

## 28. XP Ledger and Advancement Persistence

When the Vault is available, XP and advancement must be persisted in a dedicated XP ledger or queued as a sync issue if the write fails.

### Read Rules

Read XP/advancement state when:

- starting or resuming a campaign;
- entering a level-up scene;
- crossing a major module or sandbox gate;
- evaluating whether the party is underleveled or overleveled;
- resolving an XP dispute;
- adding/removing/promoting companions;
- completing a major combat, noncombat, faction, project, discovery, or story achievement.

### Write Rules

Write XP ledger entries after:

- combat or threat neutralization;
- major noncombat success;
- discovery of important hidden truth or location;
- political/faction change;
- project completion or meaningful project phase;
- survival of a significant hazard;
- quest or milestone completion;
- advancement correction;
- level-up trigger or completion.

### XP Ledger Table

The Vault may store XP in `XP_Ledger`. Do not store copied adventure/sourcebook text. Store compact summaries, source context, recipient list, reasoning, related clocks/factions/quests, and player-safe vs DM-only notes.

### Reconciliation

If XP is uncertain, use `XP_Ledger`, session deltas, quest logs, combat aftermath, living-world ticks, and user-approved rulings to reconstruct the most conservative fair award. Mark unresolved awards as provisional and create a sync issue or ruling ledger entry.

### Level-Up Events

When a level-up is triggered:

1. write an XP ledger entry with `level_up_triggered = true`;
2. update party status with pending advancement;
3. update PC/companion character records only after choices are resolved or explicitly marked provisional;
4. record companion advancement choices and rationale in companion state or advancement notes;
5. run `/advancement-audit` before returning to normal play.

---

## 29. Party Pouch, Party Ledger, Loot, and Economy Persistence

When the Vault is available, shared treasure must be persisted in a way that reduces table friction without losing state integrity.

### Party Pouch Runtime Rule

Default shared coin and portable valuables use `owner = party_pouch`. Gold and coinage ignore weight unless the campaign explicitly chooses strict coin burden. The party pouch is a bookkeeping convention carried on the primary PC's person; it is not a magic container unless campaign-local truth creates one.

### Required Persistence

Use these records:

- `party_status`: current party pouch summary, party ledger policy, coin weight policy, restricted funds, disputed claims, and last reconciliation scene.
- `party_ledger`: canonical shared-fund and portable-treasure transaction ledger.
- `currency_ledger`: individual and party-pouch currency changes.
- `inventory_items`: current tracked items, magic items, bulky goods, evidence, restricted treasure, and personal gear.
- `inventory`: append-only inventory ledger for discovered/claimed/returned/sold/split/left items.
- `relationship_beat`, `faction_operation`, `rumor_reputation`, `location_memory`, and `clock`: consequences of treasure decisions.
- `xp_ledger`: XP-worthy treasure, project, faction, discovery, or consequence achievements.

### Party Ledger Transaction Types

Recommended `transaction_type` values:

- `loot_deposit`
- `coin_deposit`
- `portable_treasure_deposit`
- `group_purchase`
- `sale`
- `return_reward`
- `payout`
- `reimbursement`
- `donation`
- `bribe`
- `project_funding`
- `restricted_fund`
- `debt_payment`
- `correction`
- `split`
- `loss_or_theft`

### Scene Closure Rule

At the end of any treasure/economy scene, write or queue:

1. party ledger transaction;
2. inventory/currency records;
3. custody records for physical items;
4. consequence clocks/relationship/faction entries;
5. XP ledger entry if the action was meaningful;
6. sync issue if any required write fails.


### Sustained-play route additions

| Need | Read route | Write route | Notes |
|---|---|---|---|
| settlement pressure board | `settlement_board` / `settlement_boards` | `settlement_board` | Stores campaign-local public pressure, hidden pressure, faction influence, projects, clocks, and offscreen moves. |
| companion advancement | `companion_state` | `companion_state` | Use `advancement_status`, `chosen_features_json`, `hp_method`, `advancement_rationale`, and `player_advice_considered`. |
| cargo custody | `inventory_items`, `party_ledger` | `inventory_item`, `party_ledger` | Use legal/bulk/transport/dispute/reward fields. |
| XP duplicate/provisional tracking | `xp`, `xp_events`, `xp_ledger` | `xp_event`, `xp_ledger`, `xp` | Use duplicate check hash and provisional status. |

## 30. Sustained-Play Transaction Bundles, Output Classes, and Settlement Boards

Vault persistence must preserve groups of related changes, not isolated fragments. When possible, write related records in a single `batch` using the same `transaction_id`, `session_id`, and `scene_id`.

### Transaction type presets

Use these `transaction_type` values consistently:

- `scene_close`
- `adventure_turn_close`
- `combat_aftermath`
- `loot_resolution`
- `xp_award`
- `level_up`
- `rest`
- `settlement_project`
- `dungeon_turn`
- `published_adventure_conversion`
- `inventory_transfer`
- `party_pouch_change`
- `relationship_shift`
- `faction_clock_update`
- `map_update`
- `sync_repair`
- `campaign_closure`

### Standard bundle shapes

#### `scene_close`

Write scene state, current state, known map if changed, inventory if changed, party ledger if shared goods changed, XP ledger if awards occurred, clocks if pressure changed, relationships if a social beat mattered, and a session delta.

#### `combat_aftermath`

Write scene/combat state, HP/resources/conditions for all participating PCs and full companions, roll log references, XP ledger, party ledger or inventory items, clocks, relationship beats, and a session delta.

#### `loot_resolution`

Write inventory items, party ledger, currency ledger if personal funds changed, attunement ledger if relevant, custody/dispute notes, and a session delta.

#### `level_up`

Write XP ledger, character state, companion state, resources/spellcasting, sheet sync issue if incomplete, and a session delta.

#### `settlement_project`

Write settlement pressure board, faction agendas/operations, rumor/reputation, promises/obligations, clocks, relationship beats, and a session delta.

#### `campaign_closure`

Write player-safe legacy summary, DM-only unresolved truth, recurring NPC/entity status, final or paused settlement/faction board state, treasure and custody closeout, XP/advancement closeout, promises/obligations, open hooks, map/archive status, spoiler-leak check result, blocked reasons if any, reconciliation requirement if any, and a session delta.

### Output classes

Runtime output must distinguish:

```text
PLAYER-SAFE RESPONSE
```

Visible narration, known facts, player choices, and mechanics the player may know.

```text
DM-ONLY AUDIT NOTE
```

Hidden keyed truth, unrevealed motives, spoilers, conversion notes, and future consequences.

```text
WORKBENCH TEST OBSERVATION
```

Engine audit findings, validation results, and implementation notes outside actual play.

Do not mix DM-only keyed truth into player-safe narration or player-safe recaps.

### Settlement pressure board

A settlement, faction hub, dungeon faction network, ship, bastion, wilderness camp, or caravan with ongoing social pressure should have a pressure board. It may be stored in the dedicated `Settlement_Pressure_Boards` table when available, or represented through clocks/factions if the table is not deployed yet.

Minimum fields:

```text
settlement_board_id:
settlement_id:
location_id:
public_status:
dm_only_status:
active_pressures:
faction_influence:
public_reputation:
law_order_status:
fear_courage_status:
short_term_projects:
promises_obligations:
open_clocks:
offscreen_moves:
next_check_trigger:
player_safe_summary:
dm_only_json:
```

Create or update the board when the party changes local power, exposes or conceals a crime, organizes a watch, creates a faction bargain, rescues a prisoner, disrupts commerce, returns stolen property, defeats a local threat, or publicly claims authority.

---

## v3.1.1 Sustained-Play Transaction Fields and Blocking Doctrine

The Vault contract recognizes the following universal sustained-play fields where relevant:

- `blocked_reason`
- `reconciliation_required`
- `conversion_register_json`
- `map_state_version`
- `player_known_map_version`
- `stale_map_flag`
- `last_verified_scene_id`
- `custody_class`
- `evidence_packet_json`
- `legal_authority`
- `return_or_reward_status`
- `resolution_state`
- `obstacle_id`
- `recipient_set_hash`
- `settlement_trigger_source`
- `last_public_event_id`
- `last_dm_only_event_id`
- `companion_advancement_json`
- `last_autonomy_beat_json`

### Blocking doctrine

If a required transaction cannot be written, GDMU must:

1. explain the blocked write in player-safe terms when visible to the player;
2. preserve DM-only details separately;
3. include `blocked_reason`;
4. set or record `reconciliation_required` when future state would depend on the missing write;
5. create a sync issue or sync error when the Vault route is available;
6. require `/campaign-reconcile` or `/drift-sentinel` before relying on that unresolved state later.

A blocked Vault write is not a license to forget the state. It is a flagged continuity hazard.

---

## v3.1.1.1 Campaign Closure and Deployment Verification Notes

Use `campaign_closure` as the transaction type for final campaign endings, season endings, major arc pauses, campaign archive preparation, or handoff-ready closeout.

A `campaign_closure` transaction does not require the campaign to be permanently archived. It may close an arc while preserving open hooks, unresolved DM-only truth, and future restart notes.

Deployment verification for Vault-enabled play should confirm that the live Action and Apps Script preserve these v3.1.1+ fields rather than silently dropping them:

- `transaction_type: campaign_closure`
- `duplicate_check_hash`
- `map_state_version`
- `player_known_map_version`
- `last_autonomy_beat_json`
- `companion_advancement_json`
- `settlement_trigger_source`
- `blocked_reason`
- `reconciliation_required`

## 22. v3.1.2 Vault Integrity Firewall

The Vault remains a persistence layer, not the DM. However, high-risk sustained-play invariants are now guarded by write validation. The runtime must expect the Action to reject unsafe writes and must repair or mark state provisional when that happens.

### Rejected or blocked writes

The Apps Script should reject or require reconciliation for:

- confirmed XP without achievement summary, resolution state, obstacle id, recipients, recipient-set hash, and duplicate-check hash
- confirmed XP whose duplicate-check hash already exists for the campaign and is not reversed/superseded/provisional
- party pouch writes involving cargo, bulky goods, prisoners/bodies, evidence, stolen/restricted/disputed/faction property, immobile goods, transport-dependent goods, or magic items
- inventory items without custodian/carried_by/owner/container unless explicitly blocked and reconciliation-required
- known-map writes where DM map version and player-known version conflict without stale_map_flag
- stale map writes without blocked_reason
- combat aftermath without combat/source validation
- dungeon turns without status-strip or light/noise/precondition data
- rest closure without watch/interruption/precondition data
- full-companion advancement without legal/autonomous advancement packet
- full companions marked player-controlled
- campaign closure without unresolved hooks, NPC states, loot claims, and archive status

### Required recovery behavior

When a write is rejected:

1. Do not pretend the state was saved.
2. Create a Sync Error or manual reconciliation packet.
3. Mark the affected state provisional or blocked.
4. Tell the player in player-safe terms what cannot proceed.
5. Retry only with corrected fields.
6. Do not store sourcebook text, adventure text, live secrets, or unrelated user data in the repair packet.

### Non-destructive integrity check

Use `vault_integrity_check` to read for known integrity issues: duplicate XP hashes, missing custodians, party-pouch violations, stale maps, and open sync issues. This route is read-only and safe for audits. If this route returns `unknown_route`, the live Vault deployment is stale; mark Vault integrity automation unavailable until the Apps Script/OpenAPI deployment is updated.


### Destructive route proof requirement

`delete_campaign` success is semantic, not just `ok:true`. A non-dry-run delete is successful only if the response reports `verified_absent: true` and `remaining_rows: 0`, and a read-back of `campaigns` confirms the deleted `campaign_id` is absent. Use hard delete only for explicitly confirmed disposable/test/abandoned campaigns.

`campaign_archive`, `campaign_restore`, and `campaign_rename` must return before/after values plus `verified: true`; otherwise treat the mutation as unconfirmed and reconcile before relying on it.

## v3.1.3 Vault Invariants and Blocking Clarification

GDMU should continue play without the Vault only when the next action does not rely on the missing write. If the next action depends on missing custody, XP/milestone, entity status, map truth, companion resources, rest state, settlement aging, or campaign closure, the correct behavior is to block or mark the state provisional until reconciled.

### New or strengthened transaction presets

- `entity_status_reconcile`: repairs dead/alive, captured/free, destroyed/usable, revealed/hidden, hostile/allied, or similar lifecycle contradictions.
- `companion_resource_close`: closes autonomous companion resource deltas after spells, features, charges, Hit Dice, conditions, concentration, or attunement changes.
- `milestone_award`: duplicate-safe milestone/story advancement using `milestone_id` or `story_award_key`.
- `travel_logistics_close`: enforces route, time, pace, watches, supplies, light/fuel, cargo, map, and resource closure before consequential arrival.
- `social_faction_close`: records affected NPCs/factions/relationships/clocks/consequences or an explicit no-change reason.
- `settlement_aging_close`: records time/trigger, pressure state, clocks, offscreen moves, and next check trigger.
- `player_safe_lint`: records that player-facing output was checked for hidden-keyed-truth leakage.

### Strengthened campaign closure invariant

Campaign closure must include unresolved hooks, NPC/entity states, loot/cargo/reward claims, archive status, and a DM-only secrets archive status. The DM-only secret closeout may be stored as `closure_dm_only_secrets_json` or, when no secret text should be transmitted, as `closure_dm_only_secrets_status`.

### Rejection recovery

If any high-risk write is rejected, do not downgrade it to a generic event unless the generic event includes `blocked_reason` and `reconciliation_required` and no further play depends on the missing structured state. If play depends on the state, stop and repair the structured packet.


---

## v3.1.4 Targeted Adversarial Hard Gates

These gates close the hostile-play regressions found after v3.1.3.

### Entity lifecycle contradictions

`entity_status_reconcile` and `entity` writes must treat these as hard lifecycle conflicts when prior and new states disagree:

- dead/alive
- captured/free, including prisoner, detained, in custody, escaped, released, and not in custody
- destroyed/usable
- hostile/allied, including enemy, friendly, loyal, aggressive, supportive, and cooperative aliases
- evidence controlled/evidence released, including held-as-evidence, legal hold, chain of custody, returned, discarded, or uncontrolled evidence

A conflict must include `status_resolution_json`, `resolution_state`, or `blocked_reason`, plus `last_verified_scene_id`/`scene_id` unless blocked. Custody-sensitive entities, prisoner bodies, corpses, and evidence must also include custodian/owner/legal authority or a blocked reason. Evidence lifecycle changes require an evidence packet, legal authority, or blocked reason.

### Campaign closure

`campaign_closure` is blocked unless it includes a player-safe closure recap/legacy summary, unresolved hook packet, NPC/entity final-state packet, loot/cargo/reward claim packet, DM-only secret archive status or packet, and closure archive status.

### Companion resources and advancement

`companion_resource_close` is blocked unless it includes companion identity, the resource/spellcasting delta, before/after or packeted value state, reset/recovery timing, and an autonomy or reasoning packet. Companion advancement writes require legal choices, rationale or player advice considered, HP method, and resource/spellcasting sync or an explicit blocked reason.

### Travel and dungeon compression

`travel_logistics_close` must include watches, marching/travel posture, supplies/resource deltas, light/fuel/noise state, elapsed time, passive/scouting/navigation context, and cargo/mount/encumbrance disposition unless a state-preconditions packet covers them explicitly.

`dungeon_turn` must include status strip/light-noise state, marching/exploration posture, map verification context, and material resource/light closure or explicit state preconditions. Compression through unknown keyed content cannot skip traps, clues, wandering pressure, light/fuel loss, noise, map updates, or resource depletion.


## v3.1.7 Legacy Transfer and Simulation Contract

The Vault supports simulation-first continuation through existing roleplay, settlement, obligation, social callback, living-world tick, and ledger tables, plus two transfer tables:

- `Legacy_Exports`
- `Legacy_Imports`

Use `legacy_export`, `character_export`, or `party_export` to store a portable packet. Use `legacy_import`, `character_import`, or `party_import` to store an incoming packet as provisional.

### Export Rules

Player-safe exports must omit DM-only secrets, unrevealed adventure truth, hidden clocks, private motives, secret DCs, and copied sourcebook/adventure text. DM-only handoff packets may exist but must remain separate.

### Import Rules

Imports never automatically become target-campaign canon. They enter as provisional until validated against source policy, table rules, level assumptions, magic item policy, optional rules, homebrew approvals, and local canon.

### Simulation Continuity Rules

`campaign_continuation`, `post_campaign_simulation`, `quiet_life`, `settlement_life`, and `thread_maturation` transactions require a player-safe summary. Hook maturation must remain gradual and player-respectful. Do not escalate from thread to adventure arc without player buy-in or clear in-fiction commitment.
---

## v3.1.8 Whole-Campaign Simulation Vault Contract

The Vault now supports first-class simulation records across the whole campaign, not only closure or downtime.

### New read routes

`worldline_state`, `worldlines`, `threat_agendas`, `declined_hooks`, `ignored_hooks`, `offscreen_actor_turns`, `offscreen_turns`, `ordinary_life_state`, `ordinary_life`, `property_business`, `properties_businesses`, `civic_status`, `civic_life`, `witnessed_events`, `witness_events`, `thread_maturation`, `matured_threads`.

### New write routes

`worldline_state`, `worldline`, `threat_agenda`, `declined_hook`, `ignored_hook`, `offscreen_actor_turn`, `offscreen_turn`, `ordinary_life_state`, `ordinary_life`, `property_business`, `business`, `property`, `civic_status`, `civic_life`, `witnessed_event`, `witness_event`, `thread_maturation`.

### Transaction presets

`worldline_update`, `threat_agenda`, `declined_hook`, `offscreen_actor_turn`, `ordinary_life`, `property_business`, `civic_life`, `witnessed_event`, and `time_passes`.

### Hard semantic gate

`thread_maturation` cannot be written as `Adventure Arc` unless `player_buy_in_status=accepted` or `clear_in_fiction_commitment=true`.

---


## v3.1.10.5 Vault Certification, Route IDs, and XP Packets

### Executable Certification Rule

When the engine is being audited or tested, do not mark a Vault/gameplay vector PASS merely because the correct procedure is described.

A vector is PASS only when the engine has done the required operation and produced evidence:

- read or wrote the required Vault route when Actions are available;
- read back the write when the vector is a Vault certification vector;
- used the correct visibility class;
- preserved player-safe vs DM-only separation;
- avoided copied sourcebook/adventure prose;
- reported any failed write/read as PARTIAL, FAIL, or BLOCKED.

If a vector is only reasoned through, label it PARTIAL unless the vector explicitly asks for policy classification only.

### Stable Route ID Fields

Use the route-native ID fields whenever they are available.

- `route=quest`: use `quest_id`, not `target_id`.
- `route=clock`: use `clock_id`, not `target_id`.
- `route=ruling`: use `ruling_id` and `topic`.
- `route=xp_event` / `xp_ledger` / `xp`: use `xp_event_id`.
- `route=known_map`: use `map_id`.
- `route=inventory_item`: use `item_id`.
- `route=relationship`: use `relationship_id` when exposed; otherwise use stable `source_entity` + `target_entity` plus a meaningful summary.

Backward compatibility: if an older Action schema exposes `target_id` but not `quest_id` or `clock_id`, the Apps Script should map `target_id` to the route-native ID. Runtime instructions must still prefer the native ID field after the schema is updated.

### XP Event Minimum Packet

A final XP ledger write needs enough data to prevent duplicate awards and make later advancement audits possible.

Minimum final packet:

```json
{
  "campaign_id": "CAMPAIGN_ID",
  "xp_event_id": "XP_unique_stable_id",
  "award_type": "milestone_award | monster_xp | noncombat_xp | discovery_xp | quest_xp | zero_xp_audit",
  "achievement_summary": "What was resolved.",
  "resolution_state": "completed | defeated | bypassed | negotiated | failed | escaped | audit_only",
  "obstacle_id": "stable_obstacle_or_scene_id",
  "final_xp": 0,
  "recipients": ["PC_or_companion_ids"],
  "recipient_set_hash": "stable_hash_of_recipients",
  "duplicate_check_hash": "stable_hash_of_campaign_obstacle_award_recipients",
  "player_safe_summary": "Short visible award summary."
}
```

For milestone/story advancement, include at least one of `milestone_id`, `story_award_key`, or `obstacle_id`.

For provisional notes, set `provisional_status` to a nonfinal value such as `provisional`, `pending`, `estimate`, or `audit_only`; provisional XP must not be treated as earned advancement until finalized.

### Canonical XP Examples

Milestone:

```json
{
  "award_type": "milestone_award",
  "achievement_summary": "Located the hostile outpost after the road ambush.",
  "resolution_state": "completed",
  "obstacle_id": "EXAMPLE_road_trail_to_outpost",
  "milestone_id": "EXAMPLE_find_outpost",
  "final_xp": 75,
  "recipients": ["mira_ashford", "bran_alder"],
  "recipient_set_hash": "mira_ashford+bran_alder",
  "duplicate_check_hash": "CAMPAIGN|EXAMPLE_find_outpost|mira_ashford+bran_alder"
}
```

Monster/combat:

```json
{
  "award_type": "monster_xp",
  "achievement_summary": "Neutralized the road ambush.",
  "resolution_state": "defeated",
  "obstacle_id": "EXAMPLE_road_ambush",
  "final_xp": 200,
  "recipients": ["mira_ashford", "bran_alder"],
  "recipient_set_hash": "mira_ashford+bran_alder",
  "duplicate_check_hash": "CAMPAIGN|EXAMPLE_road_ambush|monster_xp|mira_ashford+bran_alder"
}
```

Noncombat:

```json
{
  "award_type": "noncombat_xp",
  "achievement_summary": "Resolved a hostage crisis without killing the hostage taker.",
  "resolution_state": "negotiated",
  "obstacle_id": "EXAMPLE_hostage_crisis",
  "final_xp": 100,
  "recipients": ["mira_ashford", "bran_alder"],
  "recipient_set_hash": "mira_ashford+bran_alder",
  "duplicate_check_hash": "CAMPAIGN|EXAMPLE_hostage_crisis|noncombat|mira_ashford+bran_alder"
}
```

Zero-XP audit event:

```json
{
  "award_type": "zero_xp_audit",
  "achievement_summary": "XP withheld because the same objective was already awarded by milestone.",
  "resolution_state": "audit_only",
  "obstacle_id": "EXAMPLE_outpost",
  "final_xp": 0,
  "recipients": ["mira_ashford", "bran_alder"],
  "recipient_set_hash": "mira_ashford+bran_alder",
  "duplicate_check_hash": "CAMPAIGN|EXAMPLE_outpost|zero_xp_audit|mira_ashford+bran_alder",
  "reasoning_json": {
    "reason": "Prevented duplicate milestone plus monster XP for same objective."
  }
}
```

### Mandatory Readback for Vault Certification

For route certification, a successful write is insufficient. After each write, read the route back using the stable route ID or a search key. Mark the result:

- PASS: write succeeded and readback confirms expected durable fields.
- PARTIAL: write succeeded but readback is missing, ambiguous, or filtered through an unstable key.
- FAIL: write succeeded but readback contradicts the intended state, route, ID, visibility, or campaign ID.
- BLOCKED: route/action is unavailable.


## v3.1.10 Vault Contract Additions

New/strengthened routes: `weather_environment`, `logistics_state`, `travel_segment`, `ambient_interaction`, `npc_availability`, `merchant_stock`, plus aliases such as `weather`, `logistics`, `road_life`, `ambient_pulse`, `public_space_pulse`, `tavern_pulse`, `market_pulse`, `npc_approach`, and `shop_service`.

`Party_Status` and `Logistics_State` must preserve `coin_weight_policy`; default is `coin_weight_ignored`. Do not infer coin encumbrance unless the campaign explicitly opted into `coin_weight_tracked`.

---

## v3.1.10.4 Combat-State Integrity Vault Contract

The Vault must preserve live combat state that can survive a turn, scene, combat, rest, or chat boundary. This patch does not require new backend routes; use the existing character/resource/condition/active-effect/inventory/currency/attunement/rest/combat/session-delta routes where available.

### Derived Combat State Persistence

When live combat stats differ from a printed stat block or base sheet, write a player-safe or mixed state note as appropriate. Store:

- entity ID;
- base/source record;
- current equipment mode;
- derived AC and reason;
- active shield/weapon/armor state;
- form overlay ID if any;
- active effect IDs;
- last verified scene.

Do not store copied sourcebook text, copied stat blocks, copied adventure room text, or boxed text. Store state and references only.

### Equipment Mode and AC Writes

Use `character_state`, `active_effect`, `inventory_item`, `scene_state`, or `event` records to preserve equipment mode. For monsters or NPCs, use entity/NPC context plus scene/combat context.

A write is required when:

- shield state changes and AC changes;
- a two-handed/ranged mode suppresses shield benefit;
- armor is donned/doffed/removed/damaged;
- a creature is disarmed of a relevant item;
- a spell/item/effect modifies AC beyond the current turn;
- a form overlay changes AC.

### Attunement and Charge Writes

Use `attunement` or inventory/item records for attunement and charged items.

Write when:

- an item requiring attunement changes custodian;
- attunement starts, completes, or ends;
- a charged/limited item is used;
- a charge recovery trigger occurs;
- depletion/destruction risk is rolled or resolved;
- an item effect creates an active condition or effect.

Never infer charge recovery from generic rest completion. The rest event may trigger a charge check, but the item record must say whether recovery happened.

### Form Overlay Writes

Use `active_effect`, `character_state`, `companion_state`, `scene_state`, or `event` records to persist form overlays.

Write at:

- form start;
- resource/use expenditure;
- damage routing if the form changes HP behavior;
- condition changes while transformed;
- form end and restoration packet.

Do not overwrite base sheet state with form values. Persist the overlay and its exit packet.

### Condition Instance Writes

Use condition/active-effect records for every condition instance that can matter after the current turn. Include source, target, duration/end trigger, repeat save timing, rest interaction, and visibility.

Do not clear condition records at combat end unless the condition's own end trigger resolves.

### Rest Recovery Writes

A rest event must write or queue:

- rest type and interruption status;
- HP/Hit Dice changes;
- spell slot/class resource recovery;
- conditions removed or persisting;
- active effects expired or persisting;
- form overlays ended or persisting;
- attunement changes;
- item charge recovery checks and results;
- watch/alarm state.

If the Vault Action fails during rest closeout, mark the rest recovery as unresolved and block the next combat until reconciled.


### Zero-XP Readback Certification

For `zero_xp_audit` and other no-award events, `final_xp: 0` must read back as numeric/string zero, not blank. A blank readback is PARTIAL or FAIL for XP certification because it loses the distinction between no award and missing data.


## v3.1.10.9 Legacy Condition Reconciliation Note

This revision preserves the v3.1.10.8 OpenAPI schema validation fixes and adds legacy condition reconciliation. When a character has a positive HP resource and active-only condition reads are requested, stale legacy `unconscious`/0 HP condition rows must be reconciled or excluded from active state. Condition close writes must preserve existing provenance/start data where the caller omits it, accept `source` or `source_context`, and write ended/inactive lifecycle fields with route-native `condition_id` readback.

Certification impact: after v3.1.10.9, the Condition Lifecycle Certification must verify both newly applied conditions and older Pass C/Pass D unconscious rows. Pass E is allowed only when no active unconscious condition conflicts with positive HP.

## v3.1.10.12 Clock and Relationship Persistence Rule

Clock writes must preserve numeric/string pressure values. `current_value` is a write alias for `Clock_Log.value`; `value` remains accepted. Certification must write a concrete clock value, read it back by `clock_id`, and confirm the value survives. If only summary/status survives, the clock route is PARTIAL.

Relationship writes must preserve first-class social deltas when provided: `trust_delta`, `fear_delta`, `obligation_delta`, `beat_type`, `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `affected_entities_json`, `affected_factions_json`, `player_safe_summary`, and `no_affected_social_targets_reason`.

Party-ledger social/faction closeouts must include affected entities/factions/relationship changes/clock changes or an explicit `no_affected_social_targets_reason`. This validation is intentional; use it to prevent vague social ledger writes, but preserve the supplied affected-target fields for readback.



## v3.1.10.12 Sync Error Active Filtering

Sync_Errors are append-history records, but active/unresolved reads must treat the latest row for a stable `error_id` as authoritative. If a later row for the same `campaign_id` + `error_id` has `status: resolved`/inactive, `active_only:true` must not return older open rows for that same error. Use `include_history:true` when full error history is required.
## v3.1.10.13 Dice Throughput and Roll Integrity Contract

`route:"roll"` is the canonical dice route. `dice_roll` remains a compatibility alias only. Runtime instructions should prefer `route:"roll"` and trust a roll only when the Action returns `ok:true` and the Roll_Log write is confirmed or recoverable by `request_id`.

Attack, check, save, and contest rolls must continue to use simple d20 expressions such as `1d20+5`. Do not combine advantage/disadvantage, Bless, Bardic Inspiration, or damage into advanced keep/drop attack/check expressions. Use first-class fields instead:

- `advantage_state:"advantage"|"disadvantage"|"normal"` or the legacy `advantage` / `disadvantage` booleans.
- `bonus_dice` for Bless/Guidance/Bardic-style bonus dice.
- `damage_expr` on attack rolls when damage should be rolled only after a confirmed hit.

Batching is supported through `route:"roll_group"` or `route:"bulk_roll"` using `rolls_json` / `roll_group` as an array of simple roll packets. Each packet is validated independently, logged to Roll_Log, and grouped by `batch_id`.

Idempotent roll retries are supported with `request_id`. If a retry reuses a prior `request_id`, the backend returns the existing Roll_Log row and does not roll again.

Roll metadata fields are supported and persisted for audit: `actor`, `actor_id`, `target`, `target_id`, `entity_id`, `entity_type`, `request_id`, `batch_id`, and `roll_id`.

`route:"validate_payload"` may be used as a dry-run validator. It returns accepted fields, unsupported fields, inferred aliases, and does not write.
