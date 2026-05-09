# GDMU_VAULT_SCHEMA_AND_ACTIONS_BUILD_GUIDE.md

> v3.1.10.12 patch: relationship/social beats must preserve first-class `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `trust_delta`, `fear_delta`, and `obligation_delta`; `route=state&compact=true` is the preferred long-campaign state read; sync issues/errors support closeout fields `status`, `resolved_at`, `resolution_summary`, and `superseded_by`.
> v3.1.10.2.1 Action compatibility patch: the OpenAPI write schema is compacted and explicitly typed so ChatGPT should expose both read and write Vault Actions.


> Current v3.1.10.16 focus: Session Zero setup drafts support phase-gated setup, readback, hook deferral, and commit fanout; coin weight remains ignored by default unless Session Zero opts in.

# Campaign Vault Schema and Actions Build Guide

Current Vault schema revision: **3.1.10.16 Session Zero Phase-Gate and Vault Spine Patch**.

This guide documents the private Campaign Vault used by GDMU.

The Vault is a Google Sheet plus Google Apps Script web app exposed to the Custom GPT through an OpenAPI Action.

This is a private engine package. The live deployment values from the prior working build are preserved so the engine can be recreated without losing continuity.

---

### v3.1.9 Player-Safe Simulation Mirrors

Simulation routes that store visible state in top-level columns or `*_json` fields must also populate `player_safe_json` with a compact summary and visible read-back fields. This applies to worldline, threat agenda, declined hook, offscreen actor turn, ordinary life, property/business, civic status, witnessed event, and thread maturation records. Hidden plans/effects/consequences and `dm_only_json` remain DM-only and must not be mirrored.

## 1. Live Private Deployment

Deployment ID:

```text
AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu
```

Web app URL:

```text
https://script.google.com/macros/s/AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu/exec
```

Library URL:

```text
https://script.google.com/macros/library/d/1sY6Lt89geNQ0LbpXYdrSS8SYeUWHOlwzhBDe2iM9NcAzvMzPeLaNT7Bm/5
```

The Action token is embedded in the private OpenAPI schema and Apps Script source. Do not print it into public chats or share this package.

---

## 2. Architecture

```text
Custom GPT
  -> Campaign Vault Action
    -> Google Apps Script Web App
      -> Google Sheet tabs
        -> Campaign registry and setup drafts
        -> Chat bindings
        -> Current_State
        -> Session_Index and Session_Deltas
        -> Roll_Log
        -> Entity/Quest/Clock/Location ledgers
        -> Source metadata, characters, safety/tone
```

The Vault is used for durable state and metadata, not for sourcebook/adventure text.

---



## 2C. v3.1.10.6 Route Readback Certification Fixes

Pass A exposed route/readback drift. This patch makes the following behavior canonical.

### GET read filters

The OpenAPI schema and Apps Script support these route-native read parameters:

```text
setup_id | item_id | issue_id | status_id | secret_id | transaction_id | attunement_id
quest_id | clock_id | ruling_id | topic | xp_event_id
```

Certification must use route-native filters before fallback search. Fallback search is acceptable for emergency play recovery, but it is `PARTIAL` for certification unless the route documents it as canonical.

### Stable write IDs

- `sheet_sync_issue.issue_id` is canonical. `status_id` and `target_id` are compatibility aliases.
- `secret.secret_id` is canonical. `target_id` is a compatibility alias.
- `currency.transaction_id` is canonical for currency ledger certification readback.
- `attunement.transaction_id` is canonical. `attunement_id` is a compatibility alias.

### State read JSON invariant

`route=state` must always return JSON. It now wraps optional table reads in per-table guards and returns a `read_errors` array when optional tables fail. A Google Drive HTML page, redirect body, or non-JSON state response remains a blocking deployment/runtime failure.

### Header migration note

`transaction_id` is appended to `Currency_Ledger` and `Attunement_Ledger` headers to avoid shifting older live rows. Existing older rows will have blank transaction IDs; new certification writes must include one.

### Known map stale-version rule

A stale player-known map write is supposed to be blocked unless the payload marks `stale_map_flag:true` and includes reconciliation context. The certification harness should expect the first stale write to block and the corrected write to pass.

## 2A. Action-Backed Dice Route

The live Custom GPT must use the Vault backend for consequential dice rolls.

POST route:

```text
route=roll
route=dice_roll
```

Supported `roll_type` values:

```text
roll | check | save | contest | attack | damage | healing
```

Important fields:

```text
campaign_id | session_id | scene_id | actor | roll_type | expression | dice_expression | attack_expr | damage_expr | label | name | dc | opposing_total | ac | advantage | disadvantage | hidden | visibility | notes
```

Rules:

- The Apps Script backend generates the random dice result and writes `Roll_Log`.
- The route rejects `precomputed=true` in boolean or string form, rejects supplied result fields (`total`, `rolls_json`, `hit`, `critical`, `success`, etc.), and rejects unsafe/malformed expressions.
- Any `ok:true` dice response must have a nonblank finite total and nonblank structured `rolls_json`; otherwise the route must throw and return `ok:false`.
- Advantage and disadvantage cancel when both are true.
- Attacks use natural 1/20 handling; critical hits double damage dice before rolling damage.
- Hidden rolls return a player-safe report while storing full details in `rolls_json`.
- `god_dm_dice_roller.py` is retained only as a local reference/test harness.

---

## 3. Google Sheet Tabs

Run `setupCampaignVault` in Apps Script to create or repair tabs.

### `Campaigns`

Campaign registry.

Headers:

```text
campaign_id | title | status | created_at | updated_at | last_session_id | default_visibility | notes_json | source_type | source_title | source_file_names_json | campaign_tone | party_summary | player_safe_summary | dm_only_ref | last_played_at
```

### `Campaign_Setup_Drafts`

Temporary Session Zero drafts. A draft is not a permanent campaign until committed.

```text
setup_id | campaign_id | draft_status | proposed_title | source_type | source_title | source_file_names_json | tone_json | safety_json | party_json | characters_json | rules_options_json | player_safe_premise | dm_only_notes_json | session_zero_summary | setup_phase_json | validation_json | hook_status | readback_status | created_at | updated_at | committed_campaign_id
```

### `Campaign_Chat_Bindings`

Metadata linking a user-facing chat label to a campaign. The platform might not expose a true chat ID, so this table is advisory and must be checked against active conversation context.

```text
binding_id | campaign_id | chat_label | binding_status | last_confirmed_at | last_seen_session_id | notes_json
```

### `Campaign_Source_Documents`

Campaign-local source/adventure/homebrew metadata. Store file names and titles, not copied source text.

```text
campaign_id | source_id | source_type | source_title | file_name | file_role | uploaded_at | notes_json
```

### `Campaign_Characters`

Character and party setup captured at Session Zero or later.

```text
campaign_id | character_id | character_name | player_name | level | class_summary | ancestry_background_summary | status | player_safe_json | dm_only_json | updated_at
```

### `Campaign_Safety_Tone`

Tone, safety, table expectations, and campaign-specific rules options.

```text
campaign_id | tone_json | safety_json | table_expectations_json | rules_options_json | updated_at
```


### `Character_State`

Durable character sheet state. Sheets are views over this data, not the sole source of truth.

```text
campaign_id | character_id | character_name | current_hp | temp_hp | max_hp | hit_dice_json | death_saves_json | exhaustion | armor_class | passive_scores_json | saving_throws_json | skills_json | status | sheet_confidence | last_verified_source | provisional_json | player_safe_json | dm_only_json | updated_at
```

### `Character_Resources`

Class features, limited uses, charges, and reset timing.

```text
campaign_id | character_id | resource_id | resource_name | current_value | max_value | reset_on | source_feature | charges_json | provisional | updated_at
```

### `Character_Conditions`

Active conditions, injuries, exhaustion notes, and visibility.

```text
campaign_id | character_id | condition_id | condition_name | status | source | started_at | ends_at | notes | visibility | updated_at
```

### `Character_Spellcasting`

Spell slots, pact slots, prepared/known spells, concentration, and spellcasting ability.

```text
campaign_id | character_id | spellcasting_id | slots_json | pact_slots_json | prepared_spells_json | known_spells_json | spellcasting_ability | concentration_json | ritual_notes | provisional | updated_at
```

### `Character_Active_Effects`

Active magical, environmental, item, condition, and feature effects.

```text
campaign_id | target_id | effect_id | effect_name | source | status | duration | concentration | mechanical_json | visibility | updated_at
```

### `Companion_State`

Mechanical and visible state for companions, familiars, retainers, mounts, and sidekicks.

```text
campaign_id | companion_id | companion_name | status | current_hp | temp_hp | max_hp | conditions_json | resources_json | inventory_json | attitude | role | control_mode | advancement_mode | risk_tolerance | recruitment_status | autonomy_json | moral_boundaries_json | loyalty_trigger | departure_trigger | player_safe_json | dm_only_json | updated_at
```

### `Party_Status`

Compact party state, posture, watches, resources, and current warnings.

```text
campaign_id | status_id | scene_id | location | party_condition | party_profile | primary_pc_id | companion_mode | recruit_later | difficulty_policy_json | solo_risk_warnings_json | marching_order_json | travel_posture_json | rest_state_json | watch_order_json | resources_json | visible_clocks_json | sync_warnings_json | updated_at
```

### `Sheet_Sync_Issues`

Open sheet/state uncertainties.

```text
campaign_id | issue_id | subject_type | subject_id | field_name | issue_type | description | status | provisional_value_json | required_confirmation | updated_at
```

### `Standing_Orders`

Durable default procedures for travel, dungeon movement, camp, combat starts, stealth, loot, and social posture.

```text
campaign_id | standing_order_id | scope | order_text | mechanical_effect_json | activation_conditions_json | status | last_confirmed_at | updated_at
```

### `Rest_Events`

Camp, short rest, long rest, watch, interruption, and resource reset log.

```text
timestamp | campaign_id | session_id | scene_id | rest_id | rest_type | location | watch_order_json | interruptions_json | resource_changes_json | clock_changes_json | outcome | notes | dm_only_json
```

### `Scene_State`

Current scene, awareness, stealth, hazards, exits, and DM-only scene facts.

```text
campaign_id | scene_id | active_scene | location_id | visible_situation | time_state_json | light_noise_json | stealth_state_json | awareness_state_json | hazards_json | exits_json | combat_roster_json | enemy_placement_json | initiative_state_json | tactical_map_json | source_validation_json | parity_notes_json | alert_state_json | dm_only_json | updated_at
```

### `Known_Map`

Player-known spatial state. Hidden keyed reality stays in campaign files or DM-only records.

```text
campaign_id | map_id | location_id | map_scope | player_known_json | open_questions_json | last_updated
```

### `Inventory_Items`

Current item custody and item lifecycle state.

```text
campaign_id | item_id | item_name | owner | container_location | quantity | identified_state | attunement_state | charges_json | value | visibility | custody_history_json | player_safe_json | dm_only_json | updated_at
```

### `Currency_Ledger`

Money changes, payments, purchases, sale/division, and shared funds.

```text
timestamp | campaign_id | session_id | owner | currency_json | change_type | reason | visibility | notes | dm_only_json
```

### `Attunement_Ledger`

Attunement starts, completions, broken attunement, and item effect notes.

```text
timestamp | campaign_id | session_id | character_id | item_id | item_name | attunement_status | started_at | completed_at | source_rest_id | effect_json | notes
```

### `NPC_Memory`

Persistent NPC memories and interpretations.

```text
campaign_id | npc_id | memory_id | event_summary | emotional_weight | who_was_involved_json | npc_interpretation | memory_tags_json | player_safe_json | dm_only_json | last_referenced_at | future_callback | status | created_at | updated_at
```

### `Relationship_Beats`

Specific social events that explain relationship movement.

```text
campaign_id | beat_id | source_entity | target_entity | beat_type | trust_delta | fear_delta | respect_delta | affection_delta | suspicion_delta | leverage_delta | public_or_private | summary | player_safe_json | dm_only_json | created_at
```

### `Faction_Agendas`

Durable faction goals, pressure, knowledge, and next offscreen move.

```text
campaign_id | faction_id | agenda_id | agenda_summary | resources_json | pressure_json | stance_toward_party | known_party_actions_json | current_operation | next_offscreen_move | clock_link | visibility | player_safe_json | dm_only_json | updated_at
```

### `Faction_Operations`

Offscreen faction operations and visible/hidden effects.

```text
campaign_id | operation_id | faction_id | operation_summary | status | pressure_source | clock_link | visible_effect_json | hidden_effect_json | started_at | updated_at
```

### `Rumor_Reputation`

Rumors, public claims, and reputation effects.

```text
campaign_id | rumor_id | origin | claim | truth_status | spread_scope | who_believes_json | who_disputes_json | reputation_effect_json | decay_or_escalation | visibility | player_safe_json | dm_only_json | updated_at
```

### `Promises_Obligations`

Promises, debts, favors, oaths, patron requests, bargains, and blackmail.

```text
campaign_id | obligation_id | owed_by | owed_to | obligation_type | terms | deadline | status | consequence_if_broken | player_safe_json | dm_only_json | created_at | updated_at
```

### `Companion_Arcs`

Persistent emotional arc state for companions and sidekicks.

```text
campaign_id | companion_id | arc_id | bond_state | loyalty_trust | unresolved_conflict | private_worry | personal_goal | recent_emotional_beat | line_they_will_not_cross | next_initiative | player_safe_json | dm_only_json | updated_at
```

### `Location_Memory`

How recurring places remember or change.

```text
campaign_id | location_id | memory_id | public_memory | damage_or_repair | local_reputation | security_changes_json | price_or_access_changes_json | available_contacts_json | unresolved_local_threads_json | player_safe_json | dm_only_json | updated_at
```

### `Social_Callbacks`

Future social/world echoes of prior events.

```text
campaign_id | callback_id | trigger_context | callback_summary | related_entities_json | visibility | priority | status | last_checked_at | player_safe_json | dm_only_json
```

### `Living_World_Ticks`

Living-world advances after time passes or pressure changes.

```text
timestamp | campaign_id | session_id | scene_id | tick_id | time_passed | trigger | visible_changes_json | hidden_changes_json | affected_entities_json | notes
```



### `Settlement_Pressure_Boards`

Campaign-local settlement, faction-hub, caravan, ship, bastion, dungeon-faction, or community pressure board.

```text
campaign_id | settlement_board_id | settlement_id | location_id | public_status | dm_only_status | active_pressures_json | faction_influence_json | public_reputation | law_order_status | fear_courage_status | short_term_projects_json | promises_obligations_json | open_clocks_json | offscreen_moves_json | next_check_trigger | player_safe_summary | dm_only_json | updated_at
```

### `Current_State`

Latest compact campaign snapshot.

```text
campaign_id | state_json | player_safe_json | dm_only_json | active_scene | current_location | session_id | updated_at
```

### `Session_Index`

Session summaries and resume points.

```text
campaign_id | session_id | started_at | ended_at | resume_point | player_safe_summary | dm_only_summary | major_events_json | updated_at
```

### `Session_Deltas`

Append-only campaign event log.

```text
timestamp | campaign_id | session_id | scene_id | visibility | event_type | summary | affected_trackers_json | state_patch_json | dm_only_json | source | actor
```

### `Roll_Log`

Auditable dice ledger.

```text
timestamp | campaign_id | session_id | scene_id | actor | label | expression | roll_type | total | rolls_json | dc | ac | advantage_state | success | visibility | notes
```

### `Entity_Index`

NPCs, factions, companions, recurring monsters, locations-as-actors, patrons, rivals.

```text
campaign_id | entity_id | name | entity_type | visibility | status | location | attitude | motivation | known_to_players | player_safe_json | dm_only_json | updated_at
```

### `Quest_Log`

Quest and hook state.

```text
campaign_id | quest_id | title | status | visibility | summary | current_step | stakes | related_entities_json | rewards_json | dm_only_json | updated_at
```

### `Clock_Log`

Hidden and visible clocks.

```text
campaign_id | clock_id | name | status | visibility | value | max_value | trigger | summary | dm_only_json | updated_at
```

### `Location_Index`

Location and map discovery state.

```text
campaign_id | location_id | name | parent_location | location_type | visibility | discovered | keyed_state_json | exits_json | hazards_json | dm_only_json | updated_at
```

### `Inventory_Ledger`

Inventory, treasure, debts, purchases, custody.

```text
timestamp | campaign_id | session_id | item_id | item_name | owner | change_type | quantity | rarity | value | visibility | notes | dm_only_json
```

### `Relationship_Ledger`

NPC/party/faction relationships.

```text
campaign_id | relationship_id | source_entity | target_entity | attitude | trust | leverage | promises_json | grudges_json | visibility | player_safe_json | dm_only_json | updated_at
```

### `Rules_Rulings_Ledger`

Recurring table rulings and house-rule decisions.

```text
timestamp | campaign_id | ruling_id | topic | source_basis | decision | scope | visibility | notes
```

### `Secrets_DM_Only`

Hidden truths and private state.

```text
campaign_id | secret_id | category | summary | truth_json | related_entities_json | active | updated_at
```

### `Sync_Errors`

Action failure and malformed payload logs.

```text
timestamp | campaign_id | route | error | message | payload_json
```

---

## 3.1 Solo, Full Companion, Sidekick, and Advancement Metadata

The 2.8 full companion patch extends existing Vault tabs without adding new routes.

Use `Party_Status` for the campaign's party profile:

```json
{
  "party_profile": "solo | solo_with_full_companions | sidekick_supported | temporary_allied | full_party",
  "primary_pc_id": "character_id",
  "companion_mode": "none | recruit_later | starting_full_companions | temporary_allies_only | sidekicks_allowed | banned",
  "recruit_later": true,
  "full_companion_ids": ["companion_or_character_id"],
  "sidekick_ids": ["sidekick_id"],
  "temporary_ally_ids": ["npc_id"],
  "difficulty_policy": {
    "mode": "story_legitimate_adaptation_only",
    "named_npc_preservation": true
  },
  "roster_fidelity_policy": {
    "locked": "named/module-critical actors",
    "source_default": "published rosters",
    "adaptable_before_lock": "unnamed/offscreen elements",
    "in_fiction_after_lock": "observed or triggered state"
  },
  "level_up_policy": {
    "primary_pc_choices": "player",
    "full_companion_choices": "gdm_as_human_player_equivalent",
    "sidekick_advancement": "only_when_classified_as_sidekick"
  }
}
```

Use `Campaign_Characters` and character-state tabs for full companion sheets when the companion is a full party member. Use `Companion_State` and `Companion_Arcs` for the companion's autonomy, relationship, category, sheet pointer, level-up notes, and party-member behavior.

Full companions are not sidekicks. Sidekicks and temporary allies must be categorized separately and should not receive full companion treatment unless promoted through play.

Existing sheets can be migrated by running `setupCampaignVault()` after deployment; missing headers are appended.

## 4. Apps Script Setup

1. Open the Campaign Vault Google Sheet.
2. Go to Extensions -> Apps Script.
3. Replace the code with `GDMU_VAULT_APPS_SCRIPT.js`.
4. Save.
5. Run `setupCampaignVault`.
6. Authorize if prompted.
7. Deploy -> Manage deployments -> Web app.
8. Execute as: yourself.
9. Who has access: whichever setting your private deployment uses.
10. Confirm the deployment ID matches the OpenAPI file.

If you redeploy and the ID changes, update `GDMU_VAULT_OPENAPI_SCHEMA.json`.

---

## 5. Custom GPT Action Setup

1. In the Custom GPT builder, open Actions.
2. Add an Action.
3. Paste `GDMU_VAULT_OPENAPI_SCHEMA.json`.
4. Authentication: `None`.
5. Test `readCampaignVault` with route `ping`.
6. Test `readCampaignVault` with route `campaigns`.
7. Test `readCampaignVault` with route `setup_drafts`.
8. Test `writeCampaignVault` route `setup_draft` with a harmless setup draft.
9. Test `writeCampaignVault` route `commit_session_zero` only with a disposable setup draft.
10. Test `writeCampaignVault` route `chat_binding` against a disposable campaign.
11. Test `writeCampaignVault` route `event` with a small test event.
12. Test `readCampaignVault` route `roleplay_context` against a disposable campaign.
13. Test `writeCampaignVault` route `xp_event` with a harmless disposable XP ledger event.
14. Test `writeCampaignVault` route `party_ledger` with a harmless disposable party-ledger transaction.
15. Test `writeCampaignVault` route `npc_memory` with a harmless disposable memory.
16. Test `writeCampaignVault` route `living_world_tick` with a harmless disposable tick.
17. Test `writeCampaignVault` route `roll` with a valid expression and confirm nonblank total plus structured roll details.
18. Test `writeCampaignVault` route `roll` with `precomputed: true` and confirm `ok:false`.
19. Test `writeCampaignVault` route `roll` with an unsafe expression such as `1d20+system` and confirm `ok:false`.
20. Test `readCampaignVault` route `vault_integrity_check` against a disposable/self-test campaign and confirm it is not `unknown_route`.
21. Test `writeCampaignVault` route `delete_campaign` only with `dry_run: true` unless intentionally deleting a test campaign.
22. For an intentionally disposable test campaign only, test hard delete and then read back `campaigns` to prove the registry row is absent.

The schema uses a query-string token because it is the proven working model for this private Apps Script deployment.

---

## 6. Browser Tests

Ping:

```text
https://script.google.com/macros/s/AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu/exec?token=57792d1d-39aa-4203-b6f4-debe25b54594-f6ba57fa-15f3-4708-b727-ccc528ec231d&route=ping
```

State:

```text
https://script.google.com/macros/s/AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu/exec?token=57792d1d-39aa-4203-b6f4-debe25b54594-f6ba57fa-15f3-4708-b727-ccc528ec231d&route=state&campaign_id=default
```

The actual token is intentionally not displayed in this guide section. It is present in the private OpenAPI schema and Apps Script source.

Expected ping response:

```json
{"ok":true,"message":"Campaign Vault is reachable.","route":"ping"}
```

---

## 7. Example State Event

```json
{
  "event_kind": "delta",
  "campaign_id": "default",
  "session_id": "test-session",
  "scene_id": "vault-test",
  "visibility": "player_safe",
  "event_type": "campaign_seed",
  "summary": "Created a test state event.",
  "affected_trackers": ["Current_State", "Session_Deltas"],
  "state_patch": {
    "player_safe": {
      "recap": "Test campaign state exists."
    },
    "dm_only": {}
  },
  "source": "manual-test"
}
```

---

## 8. Example Batch Event

```json
{
  "campaign_id": "default",
  "events": [
    {
      "event_kind": "delta",
      "event_type": "quest_update",
      "visibility": "player_safe",
      "summary": "The party accepted the missing scout quest.",
      "ledger_updates": {
        "quests": [
          {
            "quest_id": "missing-scout",
            "title": "Find the Missing Scout",
            "status": "active",
            "visibility": "player_safe",
            "summary": "The party agreed to search north of the mill."
          }
        ]
      }
    },
    {
      "event_kind": "roll",
      "visibility": "dm_only",
      "label": "Hidden patrol check",
      "expression": "1d20",
      "roll_type": "hidden",
      "total": 14,
      "success": true
    }
  ]
}
```

---

## 9. Example Session Zero Draft and Commit

Create or update a Session Zero draft:

```json
{
  "setup_id": "setup-working-title",
  "draft_status": "collecting",
  "proposed_title": "Working Campaign Title",
  "source_type": "uploaded_adventure",
  "source_title": "User-Supplied Source Title",
  "source_file_names": ["uploaded-file-name.md"],
  "tone": {"mood": "user-defined"},
  "safety": {"lines": [], "veils": []},
  "party": {"summary": "Initial party notes."},
  "characters": [],
  "rules_options": {},
  "player_safe_premise": "Player-facing premise.",
  "dm_only_notes": {},
  "session_zero_summary": "Session Zero setup so far."
}
```

Commit after user approval:

```json
{
  "setup_id": "setup-working-title",
  "campaign_title": "Working Campaign Title",
  "source_type": "uploaded_adventure",
  "source_title": "User-Supplied Source Title",
  "source_file_names": ["uploaded-file-name.md"],
  "session_zero_summary": "Approved Session Zero summary.",
  "player_safe_premise": "Player-facing premise.",
  "chat_label": "current campaign chat"
}
```

The commit route creates a permanent campaign_id, writes Session Zero as `session_0`, stores metadata, and binds the current chat. It does not store copied adventure text.

---

## 10. Example Campaign Deletion

Campaign deletion is for cleanup when old, test, duplicate, or abandoned campaigns are cluttering the Vault.

Dry run first:

```json
{
  "campaign_id": "old-test-campaign",
  "dry_run": true,
  "delete_mode": "hard_delete"
}
```

Permanent delete:

```json
{
  "campaign_id": "old-test-campaign",
  "confirm_campaign_id": "old-test-campaign",
  "dry_run": false,
  "delete_mode": "hard_delete",
  "include_sync_errors": true
}
```

The Apps Script deletes matching rows by exact `campaign_id` from every Vault tab with a `campaign_id` column. It does not remove campaign-local files uploaded to old campaign chats.

---

## 11. Migration from the Old Three-Tab Vault

The old build used:

- `Current_State`,
- `Session_Deltas`,
- `Roll_Log`.

These remain valid and are still core.

The new build adds ledgers, campaign registry metadata, Session Zero setup drafts, and chat bindings. You do not need to migrate everything immediately. Existing rows can remain. The engine can begin writing richer state going forward.

Suggested migration:

1. Run `setupCampaignVault` to create missing tabs.
2. Read existing `Current_State`.
3. Create campaign row in `Campaigns`.
4. Optionally create `Session_Index` rows from old logs.
5. Leave historical deltas intact.
6. Start using structured ledger updates from the next session onward.



### Combat Context

`combat_context` is a read bundle for tactical validation before initiative or when combat resumes. It should include current state, scene state, known map, locations, characters, resources, conditions, spellcasting, active effects, companions, party status, standing orders, inventory/currency/attunement ledgers, entities, quests, clocks, source document metadata, and recent deltas/errors.

Use it to validate map, roster, enemy placement, major/keyed NPCs, monster source authority, surprise/awareness, alarms, reinforcements, and parity before combat resolution.

---

## 12. Troubleshooting

### Action cannot reach Apps Script

Check:

- deployment is active,
- URL matches OpenAPI path,
- access settings allow the Custom GPT request,
- route is `ping`,
- token is present.

### Authentication fails

Check that the token in OpenAPI and Apps Script match.

Do not print the token in normal chat.

### OpenAPI import fails

Check:

- JSON parses,
- `openapi` is `3.1.0`,
- request body is an object schema,
- path begins with `/macros/s/.../exec`,
- server URL is `https://script.google.com`.

### Writes succeed but state does not update

Check:

- campaign_id present,
- route is `event`, `batch`, or `state`,
- state_patch is an object,
- setup function created all tabs.

### Data appears in deltas but not ledgers

Check that payload uses `ledger_updates` with plural keys:

- `entities`,
- `quests`,
- `clocks`,
- `locations`,
- `inventory`,
- `relationships`,
- `rulings`,
- `secrets`.

---

## 13. Security Notes

This is private hobby infrastructure.

The query-string token model is simple and proven for this private build, but it is not appropriate for a public service without stronger authentication, logging, and rotation.

If a token is exposed:

1. Change `DEFAULT_ACTION_TOKEN` in Apps Script.
2. Run `resetActionToken`.
3. Update `GDMU_VAULT_OPENAPI_SCHEMA.json`.
4. Redeploy if needed.
5. Re-test `/vault-health`.

---

## 14. Maintenance Checklist

- [ ] Apps Script has live token.
- [ ] OpenAPI has live token.
- [ ] Deployment path matches live Apps Script deployment.
- [ ] `setupCampaignVault` has been run.
- [ ] `readCampaignVault` route `ping` works.
- [ ] `readCampaignVault` route `state` works.
- [ ] `readCampaignVault` route `combat_context` works.
- [ ] `writeCampaignVault` route `event` works.
- [ ] `writeCampaignVault` route `delete_campaign` dry run works.
- [ ] Roll log writes work.
- [ ] No sourcebook text stored in Vault.
- [ ] No copied module text stored in Vault.
- [ ] Player-safe and DM-only fields remain separate.

---

## 15. State Integrity Action Notes

Version 2.6.0 of the private Vault Action supports combat parity and state-integrity transactions by:

- returning broader mechanical state from `state` and `play_context`,
- returning tactical validation bundles from `combat_context`,
- allowing `batch` events to dispatch route-specific writes when each event includes `route` or `write_route`,
- accepting optional transaction metadata in the OpenAPI schema,
- preserving compatibility while adding optional combat/tactical fields to `Scene_State`,

The engine, not the Vault script, remains responsible for D&D rules adjudication and precondition enforcement. The Vault stores state, ledgers, errors, and reconciliation records.

---

## 16. Version 2.9 XP Ledger Table

Version 2.9 adds the `XP_Ledger` table to support universal advancement across published modules, modified modules, sandbox campaigns, and GPT-generated campaigns.

Required headers:

```text
xp_event_id, campaign_id, session_id, scene_id, award_type, achievement_summary, source_context, difficulty_equivalent, base_xp, final_xp, recipients_json, excluded_members_json, reasoning_json, player_safe_summary, dm_only_notes, related_clock_ids_json, related_faction_ids_json, related_quest_ids_json, level_up_triggered, created_at
```

Use `setupCampaignVault()` after redeploying to append the table and headers. Existing campaigns remain compatible. Do not store copied module or sourcebook text in XP records. Store compact summaries and references only.

XP ledger entries are advancement-critical. They should be written after meaningful combat, noncombat, discovery, faction, project, quest, survival, moral, story, module, or sandbox achievements, and whenever an award triggers level-up or pending advancement.

---

## 17. Version 3.0 Party Ledger, Loot Closure, and Economy State

Version 3.0 adds a `Party_Ledger` table and strengthens shared treasure handling.

### `Party_Ledger`

Canonical shared party pouch and group-economy transaction ledger.

```text
transaction_id | timestamp | campaign_id | session_id | scene_id | owner | transaction_type | item_or_currency_json | value_json | delta_json | resulting_balance_json | carried_by | restricted | restriction_notes | source_context | related_item_ids_json | related_xp_event_ids_json | related_clock_ids_json | consent_or_dispute_json | player_safe_summary | dm_only_json
```

Rules:

- `owner` is usually `party_pouch`.
- `carried_by` defaults to the primary PC unless the party explicitly stores it elsewhere.
- Coin and gold ignore weight by default.
- Personal inventories and personal currency remain separate.
- Bulky cargo, magic items, evidence, and restricted goods still need `Inventory_Items` custody.
- Party pouch spends must be recorded as group purchases, payouts, reimbursements, donations, project funding, bribes, or other transaction types.

### Updated `Party_Status`

Add or preserve these optional headers if missing:

```text
party_pouch_json | party_ledger_policy_json | coin_weight_policy | restricted_funds_json | disputed_party_funds_json | last_loot_reconciliation_scene_id
```

### Loot Closure Validation

A treasure scene is incomplete until party ledger, inventory, currency, XP if relevant, and consequence clocks are updated or marked pending.

## 18. Version 3.1.0 Sustained-Play Reliability Schema

Revision 3.1.0 adds schema support for the sustained-play reliability patch.

### `Settlement_Pressure_Boards`

Stores campaign-local settlement, faction-hub, caravan, ship, bastion, dungeon-faction, or community pressure boards.

Headers:

```text
campaign_id
settlement_board_id
settlement_id
location_id
public_status
dm_only_status
active_pressures_json
faction_influence_json
public_reputation
law_order_status
fear_courage_status
short_term_projects_json
promises_obligations_json
open_clocks_json
offscreen_moves_json
next_check_trigger
player_safe_summary
dm_only_json
updated_at
```

Use this table only for campaign-local state. Do not store copied adventure text, copied sourcebook text, or universal engine instructions.

### Expanded `Companion_State`

Additional fields support full companion advancement:

```text
advancement_status
chosen_features_json
hp_method
advancement_rationale
player_advice_considered
```

These fields allow the runtime to distinguish eligibility, pending choices, legality checks, completed advancement, and blocked advancement.

### Expanded `Inventory_Items` and `Party_Ledger`

Additional custody fields support cargo/property disputes and transport obligations:

```text
legal_claim / legal_status
custodian
bulk_status
transport_status
dispute_status
reward_claim_json
restricted_use
source_context
```

Use these fields for patron cargo, stolen goods, quest items, evidence, bulky loads, heirlooms, faction property, shared treasure, and disputed claims.

### Expanded `XP_Ledger`

Additional fields support duplicate prevention and provisional XP:

```text
adjustments_json
duplicate_check_hash
provisional_status
```

A stable duplicate check hash should identify the achievement, source context, and resolution so the same obstacle is not accidentally awarded twice.

### New Action route

- Read: `settlement_board` or `settlement_boards`
- Write: `settlement_board`

The write route upserts by `campaign_id` and `settlement_board_id`.

---

## v3.1.1 Schema Migration Notes: Universal Sustained-Play Enforcement

v3.1.1 adds fields for universal source conversion, state blocking, map verification, custody/evidence, XP duplicate prevention, companion autonomy, settlement triggers, and reconciliation.

### Recommended column additions

#### `XP_Ledger`

- `resolution_state`
- `obstacle_id`
- `recipient_set_hash`
- `duplicate_check_hash`
- `provisional_status`

#### `Party_Ledger`

- `custody_class`
- `evidence_packet_json`
- `legal_authority`
- `return_or_reward_status`
- `blocked_reason`
- `reconciliation_required`

#### `Known_Map`

- `map_state_version`
- `player_known_map_version`
- `stale_map_flag`
- `last_verified_scene_id`
- `blocked_reason`
- `reconciliation_required`

#### `Settlement_Pressure_Boards`

- `settlement_trigger_source`
- `last_public_event_id`
- `last_dm_only_event_id`
- `blocked_reason`
- `reconciliation_required`

#### `Companion_State`

- `companion_advancement_json`
- `last_autonomy_beat_json`
- `blocked_reason`
- `reconciliation_required`

#### `Sheet_Sync_Issues` and `Sync_Errors`

- `blocked_reason`
- `reconciliation_required`
- `transaction_type`
- `state_preconditions_json`

#### `Session_Deltas`

- `transaction_type`
- `state_preconditions_json`
- `conversion_register_json`
- `blocked_reason`
- `reconciliation_required`

### Migration behavior

Existing sheets remain valid. Setup or repair routines should append missing headers without destroying existing data. Runtime may be stricter than storage: Apps Script can accept incomplete provisional data, while GDMU must mark missing required state as provisional, blocked, or reconciliation-required.

---

## v3.1.1.1 Hotfix Notes: Campaign Closure and Deployment Verification

### Transaction preset addition

Add `campaign_closure` to the recognized transaction-type presets. Use it for campaign endings, season endings, major arc pauses, handoffs, archive preparation, and restart-ready closeout packets.

A `campaign_closure` packet should preserve:

- player-safe legacy and recap;
- DM-only unresolved truth;
- recurring NPC/entity status;
- faction/settlement board state;
- treasure, custody, evidence, and claim closeout;
- XP and advancement closeout;
- promises, obligations, and open hooks;
- map/archive readiness;
- blocked reasons and reconciliation requirements.

### v3.1.1+ deployment verification checklist

After deploying the Apps Script and updating the Action schema, verify the live Vault with harmless test data:

1. confirm Apps Script deployment version or timestamp;
2. confirm Action schema version shown to the Custom GPT;
3. run `ping`;
4. run a harmless session delta write/read;
5. run a harmless XP write/read containing `duplicate_check_hash`;
6. run a harmless known-map write/read containing `map_state_version` and `player_known_map_version`;
7. run a harmless companion-state write/read containing `last_autonomy_beat_json` or `companion_advancement_json`;
8. run a harmless settlement-board write/read containing `settlement_trigger_source`;
9. run a harmless event or state write/read with `transaction_type: campaign_closure`;
10. verify no sourcebook text, adventure text, secrets, or unrelated user data were stored in test rows.

If any field is dropped, treat the Vault as partially deployed and use `blocked_reason` plus `reconciliation_required` until the schema/script is repaired.

## 18. v3.1.2 Validation and Integrity-Check Deployment Notes

The v3.1.2 Action adds sustained-play invariant validation to Apps Script and the OpenAPI schema. Deploy both together.

### New read route

`vault_integrity_check` is a non-destructive read route. It reports:

- duplicate or missing XP duplicate hashes
- inventory items without custodian/owner/container
- party pouch ownership/custody violations
- stale or mismatched player-known maps
- open sheet sync issues

### Hardened write behavior

The Apps Script rejects high-risk writes that would previously have been accepted as loose records:

- XP awards without obstacle id, recipient-set hash, duplicate-check hash, and recipients
- duplicate confirmed XP hashes
- Never-Pouch violations
- significant inventory without custody
- stale-map writes without blocked reason
- combat aftermath without validation
- dungeon/rest closure without status/precondition data
- full-companion advancement without autonomy/legal packet
- campaign closure without closure fields

#
## v3.1.10.7 Schema Additions

Apps Script headers append new columns without deleting existing rows:

- `Character_State`: `summary`, `derived_ac_json`, `attacks_json`, `resources_json`, `inventory_summary_json`.
- `Character_Resources`: `resource_label`.
- `Character_Conditions`: `ended_at`, `end_reason`, `active`.
- `Character_Active_Effects`: `active`.
- `Party_Status`: `visibility`.
- `Scene_State`: `summary`, `player_safe_json`, `visibility`.
- `Sync_Errors`: `error_id`.

OpenAPI read filters added:

- `condition_id`
- `effect_id`
- `resource_id`
- `error_id`
- `active_only`
- `include_history`

OpenAPI write fields added/clarified:

- `default_visibility`
- `resource_label`
- `condition`
- `ended_at`
- `end_reason`
- `active`
- `party_status_id`
- `party_id`
- `error_id`
- `derived_ac`
- `attacks`
- `inventory_summary`
- `player_safe`

Certification standard: a condition lifecycle pass must prove active write, active readback, close write, active-only exclusion, and optional history readback before Pass E proceeds after defeat recovery.


## Deployment checklist

After updating Apps Script:

1. Run `setupCampaignVault()`.
2. Redeploy the Web App.
3. Update the Custom GPT Action schema with the matching OpenAPI file.
4. Run `ping`.
5. Run `vault_integrity_check` on a harmless test campaign or current campaign.
6. Run one harmless internal write.
7. Confirm rejected-write behavior with a private test payload that contains no sourcebook text, adventure text, secrets, or campaign canon.

## v3.1.3 Schema and Apps Script Hardening Notes

This revision adds route-level/state-transaction validation for the remaining sustained-play drift risks identified in adversarial audit.

### Added OpenAPI fields

- entity lifecycle: `entity_status`, `new_status`, `prior_status`, `status_conflict_flag`, `status_resolution_json`
- milestone/story advancement: `milestone_id`, `story_award_key`
- travel logistics: `travel_supplies_json`, `marching_order_json`, `travel_posture_json`, `light_fuel_json`
- social/faction close: `affected_entities_json`, `affected_factions_json`, `relationship_changes_json`, `faction_clock_changes_json`, `no_affected_social_targets_reason`
- settlement aging: `time_passed`, `no_change_reason`
- player-safe lint: `dm_only_review_status`, `checked_text_summary`
- campaign closure: `closure_dm_only_secrets_status`

### Added transaction presets

`milestone_award`, `travel_logistics_close`, `social_faction_close`, `settlement_aging_close`, `entity_status_reconcile`, `companion_resource_close`, and `player_safe_lint`.

### Apps Script validation additions

The Apps Script validator now blocks:

- entity lifecycle contradictions without a status-resolution packet or blocked reason;
- campaign closure without DM-only secret archive status;
- milestone/story advancement without duplicate-prevention keys;
- travel close without watches, posture, supplies, light/fuel, and time passage;
- companion resource close without companion identity, resource/spellcasting delta, and autonomy context;
- social/faction close without affected records or an explicit no-change reason;
- settlement aging close without time/trigger, next check trigger, and pressure/clock/no-change state;
- player-safe lint that attempts to publish DM-only/secret payload without redaction.


---

## v3.1.4 Targeted Regression Schema Notes

The OpenAPI write payload remains permissive with `additionalProperties: true`, but the following fields are now documented for hard-gated validation:

- Lifecycle: `prior_attitude`, `new_attitude`, `custody_status`, `prior_custody_status`, `evidence_status`, `prior_evidence_status`.
- Companion resources: `resource_changes_json`, `before_value`, `prior_value`, `after_value`, `reset_on`, `recovery_rule`, `rest_event_id`.
- Travel/dungeon logistics: `passive_checks_json`, `scouting`, `navigation`, `cargo_transport_json`, `mounts_json`, `encumbrance_json`.

Apps Script v3.1.4 validates hostile/allied, custody, and evidence contradictions through the entity lifecycle gate; requires a player-safe recap for campaign closure; and rejects travel, dungeon, companion-resource, or companion-advancement closeouts that omit material state packets or explicit blocked/reconciliation reasons.

## 19. v3.1.6 Semantic Proof-Gate Deployment Notes

Deploy `GDMU_VAULT_APPS_SCRIPT.js` and `GDMU_VAULT_OPENAPI_SCHEMA.json` together.

Required semantic checks after deployment:

- Valid dice must return `ok:true` with nonblank finite total and nonblank structured roll details.
- `precomputed:true`, `precomputed:"true"`, supplied result fields, and unsafe expressions must return `ok:false`.
- `delete_campaign dry_run=true` must return affected row counts by table.
- `delete_campaign dry_run=false` must be used only against a disposable confirmed campaign and must prove `remaining_rows: 0` / `verified_absent: true`.
- `campaign_archive`, `campaign_restore`, and `campaign_rename` must return before/after values and `verified: true`.
- `vault_integrity_check` and `integrity_check` must be live read routes; `unknown_route` means the deployment is stale.

If any of these checks fail, treat Vault automation as partially deployed and block consequential reliance on the failing route until repaired.


## 20. v3.1.7 Simulation-First Continuity and Legacy Transfer Notes

v3.1.7 adds two Vault tables:

### `Legacy_Exports`
Fields: `export_id`, `campaign_id`, `export_type`, `scope`, `character_id`, `party_ids_json`, `player_safe_json`, `dm_only_json`, `source_policy_json`, `validation_status`, `created_at`, `updated_at`.

### `Legacy_Imports`
Fields: `import_id`, `campaign_id`, `source_campaign_id`, `target_campaign_id`, `import_type`, `scope`, `character_id`, `party_ids_json`, `player_safe_json`, `dm_only_json`, `source_policy_json`, `validation_status`, `approval_status`, `conversion_notes_json`, `created_at`, `updated_at`.

New read routes:
- `legacy_exports`, `character_exports`, `party_exports`
- `legacy_imports`, `character_imports`, `party_imports`

New write routes:
- `legacy_export`, `character_export`, `party_export`
- `legacy_import`, `character_import`, `party_import`

New transaction presets:
- `campaign_continuation`
- `post_campaign_simulation`
- `quiet_life`
- `settlement_life`
- `thread_maturation`
- `legacy_export`
- `legacy_import`

Deployment note: after updating Apps Script, run `setupCampaignVault()` once or allow the first Action call to create the new sheets/headers automatically.
---

## v3.1.8 Schema Additions

Run `setupCampaignVault()` after deployment to add these sheets if missing:

- `Worldline_State`
- `Threat_Agendas`
- `Declined_Hooks`
- `Offscreen_Actor_Turns`
- `Ordinary_Life_State`
- `Property_Business`
- `Civic_Status`
- `Witnessed_Events`
- `Thread_Maturation`

These tables let the Action persist ignored hooks, autonomous actor turns, ordinary life, business/property play, civic life, witnessed consequences, and staged hook maturation.

After deployment, smoke test:

1. write/read `worldline_state`;
2. write/read `threat_agenda`;
3. write `declined_hook`;
4. write `offscreen_actor_turn`;
5. write/read `ordinary_life_state`;
6. write/read `property_business`;
7. write/read `civic_status`;
8. write `witnessed_event`;
9. confirm `thread_maturation` rejects `Adventure Arc` without buy-in;
10. confirm `vault_integrity_check` flags any existing Adventure Arc without accepted buy-in.

---

## v3.1.10 Schema and Action Changes

Expose resource fields (`current_value`, `max_value`, `charges`, `max_charges`, `spent`, `recovered`, `provisional`, `resource_type`, `resource_label`), relationship beat fields (`source_entity`, `target_entity`, deltas, attitude fields), party logistics fields (`party_pouch_json`, `party_ledger_policy_json`, `coin_weight_policy`, `resources_json`), richer inventory fields, and new weather/logistics/travel/ambient/NPC/merchant routes.

After deployment, run `setupCampaignVault()` to create/extend tables. Refresh the Custom GPT Action from the v3.1.10 OpenAPI schema so the UI exposes the new fields.


## v3.1.10.5 Route ID Exposure and Certification Notes

### OpenAPI Fields Added

The write schema must expose these route-native fields at top level:

- `quest_id`
- `clock_id`
- `ruling_id`
- `topic`

The read schema should expose the same fields where useful. Until every client has refreshed the Action schema, the Apps Script keeps compatibility fallback from `target_id`:

- on `route=quest`, `target_id` may populate `quest_id` if `quest_id` is absent;
- on `route=clock`, `target_id` may populate `clock_id` if `clock_id` is absent;
- on `route=ruling`, `target_id` may populate `ruling_id` if `ruling_id` is absent;
- on `route=ruling`, `summary`/`label`/`name` may populate `topic` if `topic` is absent.

Prefer native fields in new engine instructions and tests.

### Readback Filter Compatibility

Route certification should read back records by native ID when the refreshed Action exposes it. If an older Action schema exposes only `target_id`, Apps Script should treat `target_id` as an alias for route-native ID on route tables whose headers include `quest_id`, `clock_id`, `ruling_id`, `secret_id`, `map_id`, `item_id`, `relationship_id`, or `xp_event_id`.

### XP Ledger Required Fields

For final XP awards, the Apps Script validator requires:

- `campaign_id`
- `achievement_summary` or `summary`
- `resolution_state`
- `obstacle_id`, except milestone/story awards may use `milestone_id` or `story_award_key`
- `recipients` or `recipients_json`
- `recipient_set_hash`
- `duplicate_check_hash`

A compact placeholder without these fields should fail. That failure is correct. The engine must know the required packet before writing XP.

### Certification Readback Rule

A route is not certified by write success alone. Certification requires:

1. write;
2. readback using native ID or reliable search;
3. verification of campaign ID, visibility, route-native ID, and expected durable fields;
4. PASS/PARTIAL/FAIL/BLOCKED result.


### Zero-XP Preservation

XP writes must preserve numeric `0` in `base_xp` and `final_xp`. Apps Script must use defined-value checks rather than truthy `||` fallback for numeric fields, otherwise zero-XP audit events read back as blank and cannot certify duplicate-prevention behavior.


## v3.1.10.9 Legacy Condition Reconciliation Note

This revision preserves the v3.1.10.8 OpenAPI schema validation fixes and adds legacy condition reconciliation. When a character has a positive HP resource and active-only condition reads are requested, stale legacy `unconscious`/0 HP condition rows must be reconciled or excluded from active state. Condition close writes must preserve existing provenance/start data where the caller omits it, accept `source` or `source_context`, and write ended/inactive lifecycle fields with route-native `condition_id` readback.

Certification impact: after v3.1.10.9, the Condition Lifecycle Certification must verify both newly applied conditions and older Pass C/Pass D unconscious rows. Pass E is allowed only when no active unconscious condition conflicts with positive HP.

## v3.1.10.12 Clock and Relationship Persistence Rule

Clock writes must preserve numeric/string pressure values. `current_value` is a write alias for `Clock_Log.value`; `value` remains accepted. Certification must write a concrete clock value, read it back by `clock_id`, and confirm the value survives. If only summary/status survives, the clock route is PARTIAL.

Relationship writes must preserve first-class social deltas when provided: `trust_delta`, `fear_delta`, `obligation_delta`, `beat_type`, `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `affected_entities_json`, `affected_factions_json`, `player_safe_summary`, and `no_affected_social_targets_reason`.

Party-ledger social/faction closeouts must include affected entities/factions/relationship changes/clock changes or an explicit `no_affected_social_targets_reason`. This validation is intentional; use it to prevent vague social ledger writes, but preserve the supplied affected-target fields for readback.

OpenAPI/Apps Script deployment note: v3.1.10.12 updates the Action schema descriptions for `current_value`, `value`, `relationship_delta_json`, `relationship_changes_json`, affected-target packets, and social/faction ledger closeout fields. Redeploy Apps Script and update the Action schema together.



## v3.1.10.12 Sync Error Lifecycle Readback Rule

`Sync_Errors` supports stable `error_id` lifecycle history. Resolution writes may append a later resolved row rather than deleting earlier open rows. Read behavior is now latest-row-aware: `active_only:true` suppresses stale older open rows when the newest row for the same `error_id` is resolved. Use `include_history:true` for maintenance audits that need to see all rows.
## v3.1.10.16 Session Zero Phase-Gate Schema Notes

This patch adds setup draft columns:

```text
setup_phase_json | validation_json | hook_status | readback_status
```

Purpose:

- `setup_phase_json`: current phase, completed phases, blocked phases, open questions, provisional fields, and last readback status.
- `validation_json`: RAW sheet status, companion agency status, secret-authorship status, source policy status, and ready-to-commit flag.
- `hook_status`: must remain `deferred_until_after_session_zero` during setup.
- `readback_status`: `not_yet_read_back`, `ready`, `stale`, `blocked`, or equivalent compact status.

OpenAPI change:

- `campaign_id` is no longer globally required in the write request body because `setup_draft` and `validate_payload` may run before permanent campaign commit.
- Apps Script route-specific validation still requires `campaign_id` for ordinary campaign-owned writes.

Commit fanout:

- `commit_session_zero` should return evidence for written, skipped, and errored record families.
- Expected fanout families include campaign, session_0, current state, source documents, safety/tone, campaign characters, character state, character resources, spellcasting, inventory, currency, companion state, companion arcs, party status, logistics state, standing orders, relationship beats, sheet sync issues, setup draft committed status, and chat binding where supplied.

## v3.1.10.13 Schema Notes

Action schema additions:

- routes: `roll_group`, `bulk_roll`, `validate_payload`
- roll idempotency: `request_id`
- roll grouping: `batch_id`, `roll_id`, `roll_group`, `rolls_json`
- roll metadata: `actor_id`, `target`, `target_id`, `entity_id`, `entity_type`
- roll modifiers: `advantage_state`, `bonus_dice`, `bonus_label`
- scene alias: `current_location`

Roll_Log columns added at the end for backward-compatible sheet upgrades: `request_id`, `batch_id`, `roll_id`, `actor_id`, `target`, `target_id`, `entity_id`, `entity_type`, and `roll_group_json`.

Do not remove `dice_roll` from existing Actions; keep it as an alias while runtime documentation treats `roll` as canonical.
