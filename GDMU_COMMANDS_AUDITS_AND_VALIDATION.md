# GDMU_COMMANDS_AUDITS_AND_VALIDATION.md

> v3.1.10.12 patch: relationship/social beats must preserve first-class `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `trust_delta`, `fear_delta`, and `obligation_delta`; `route=state&compact=true` is the preferred long-campaign state read; sync issues/errors support closeout fields `status`, `resolved_at`, `resolution_summary`, and `superseded_by`.
> v3.1.10.2.1 Action compatibility patch: the OpenAPI write schema is compacted and explicitly typed so ChatGPT should expose both read and write Vault Actions.

> v3.1.10.16 Session Zero phase-gate patch: adds setup draft readback, anti-blob phase progression, pre-commit Vault verification, companion agency/secret gates, and commit fanout checks.


> Current v3.1.10 focus: resource/relationship schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction. Coin weight is ignored by default unless Session Zero opts in.

# Commands, Audits, and Validation

Current command validation revision: **3.1.10.10 Clock Value and Relationship Delta Persistence Patch**.

Commands and audits must validate recognition and enforcement, not only file counts. Use `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` as the standard for scene recognition, major entity promotion, Vault read/write gating, rules enforcement, and visibility separation.

Commands are optional. Natural language equivalents always work.

This file defines command behavior, audit modes, repair flows, and validation checks.

---

## 1. Command Philosophy

The player should not need to memorize commands.

If the user says "catch me up," treat it like `/continue` or `/recap`.
If the user says "fix the campaign state," treat it like `/campaign-reconcile`.
If the user says "save this," treat it like `/update-state`.

Commands exist for clarity, not rigidity.

---


### `/condition-lifecycle-certification`

Use after any patch or regression involving conditions, HP, recovery, rest, defeat, unconsciousness, petrification, exhaustion, poison, concentration loss, or active effects.

Required checks:

1. Read the actor's HP/resources and current active conditions.
2. Write a test condition with stable `condition_id` and `status:"active"`.
3. Read it back by `condition_id` and by actor active-condition query.
4. Change the relevant state so the condition should end.
5. Close the same condition ID with `status:"ended"` or a supported inactive lifecycle status, plus `ended_at`/`end_reason`.
6. Read with `active_only:true`; the condition must not appear.
7. Read with `include_history:true` if supported; the old condition may appear only as ended/history.
8. If HP and active condition state conflict, write a `sheet_sync_issue` and block dependent play until reconciled.

### `/certification-regression-sweep`

Use after Pass A-D certification findings. Confirm:

- campaign visibility/default visibility preservation;
- party status custom ID and visibility preservation;
- error route stable `error_id`;
- active effect filtering by `effect_id`, `target_id`, and active status;
- character-state native preservation of HP, AC, passive scores, saving throws, derived AC, attacks, resources, inventory summary;
- scene-state summary/player-safe preservation;
- resource label preservation.

## 2. Core Commands

### `/help`

Show available commands grouped by purpose.

### `/continue`

Resume the bound campaign. If no campaign is bound, list/search campaigns first and ask the user to choose.

Procedure:

1. Identify or bind `campaign_id`.
2. Read Vault state if available.
3. Check active campaign files.
4. Reconcile obvious differences.
5. Present player-safe recap and immediate situation.
6. Ask what the player does.

### `/campaign-refresh`

Reload current campaign context from active files and Vault.

Use when the chat is long or context seems stale.

### `/campaign-reconcile`

Repair campaign state conflicts.

Use state reconciliation procedure from Vault and State files.

### `/campaign-list`

List registered campaigns from the Vault without requiring a bound campaign.

Default output is compact and player-safe. Include setup drafts, archived campaigns, or deleted markers only when the user asks for those categories.

### `/campaign-open <campaign_id or selection>`

Bind the current chat to an existing campaign after the user selects it from the registry or provides an exact recognizable identifier.

### `/campaign-current`

Show the currently bound campaign_id, title, status, last known session, and Vault connection status. Do not reveal DM-only state.

### `/campaign-unbind`

Clear the current chat binding. Do not delete or archive the campaign.

### `/session-zero`

Start or continue a phase-gated Session Zero draft for a new campaign. Natural-language equivalents work. Use setup draft checkpoints, compact phase output, and hook deferral.

### `/session-zero-readback`

Read the active setup draft, compare it to chat-facing setup, and report readiness, blockers, provisional fields, companion agency gaps, secret-authorship gaps, and hook status.

### `/session-zero-phase-audit`

Audit whether Session Zero is advancing through the required phases instead of collapsing into a single blob.

### `/campaign-setup-status`

Show the current Session Zero draft status, current phase, missing setup items, provisional sheet fields, and whether it is ready for readback or commit.

### `/campaign-commit-session-zero`

Create the permanent campaign only after Session Zero has been summarized, read back from the Vault, and the user confirms. Write the registry record, session zero summary, initial state, source metadata, safety/tone, character state fanout, companion state, party/logistics records, relationship seeds, sheet-sync issues, and chat binding.

### `/campaign-cancel-setup`

Cancel a Session Zero draft that has not been committed.

### `/campaign-delete`

Delete one campaign from the Vault. Use only when the user clearly names the exact `campaign_id`. Prefer a dry run first. Permanent deletion requires explicit confirmation where `confirm_campaign_id` equals `campaign_id`.

### `/update-state`

Write current campaign state to Vault and/or summarize needed file updates. Requires a bound campaign unless writing a Session Zero setup draft.

### `/recap`

Produce recap. Ask or infer player-safe vs full DM.

### `/combat`

Enter or manage combat mode.

### `/travel`

Enter or manage travel procedure.

### `/rest`

Resolve short/long rest procedure.

### `/inventory`

Review or update personal inventory, party pouch, party ledger, treasure custody, or cargo.

### `/quests`

Review quest state.

### `/npcs`

Review known NPCs. If DM-only requested, include hidden NPC state separately.

### `/social-state`

Show a player-safe social continuity view: relevant NPC memory, reputation, obligations, companion arcs, faction stance, and open callbacks. DM-only details require explicit DM-safe context.

### `/npc-memory`

Audit or repair memory for a named campaign-local NPC/entity. Do not reveal hidden motives unless requested in a DM-safe context.

### `/faction-status`

Show player-safe or DM-only faction agenda/operation status according to visibility.

### `/reputation`

Show public rumors and reputation by community, institution, faction, or place when known.

### `/relationship-audit`

Review relationship ledgers and relationship beats for drift, contradictions, or missing context.

### `/living-world-tick`

Advance plausible offscreen faction, rumor, obligation, location, and clock consequences after meaningful time passage. Natural-language equivalents such as waiting, resting, traveling, downtime, or ignoring a hook can trigger this without the command.

### `/export-player-safe`

Export player-safe campaign summary only.

### `/export-full-dm`

Export full DM state with DM-only sections separated.

### `/vault-health`

Check whether Campaign Vault Action is reachable.

### `/engine-audit`

Audit engine behavior or package consistency when in maintenance context. Include recognition/enforcement checks:

- every supported behavior has a recognition rule;
- scene boundaries are identifiable;
- major entity promotion is defined;
- Vault read/write triggers are enforceable;
- source-routed rules handling is enforceable;
- visibility splitting prevents DM-only leakage;
- campaign-neutrality is preserved.

---

## 3. Advanced Commands

### `/rules`

Answer rules question using source routing.

### `/ruling`

Record or review campaign ruling.

### `/map`

Summarize known map/location state without revealing hidden areas.

### `/downtime`

Run downtime procedure.

### `/level-up`

Run party level-up. The player chooses the primary PC's options; GDMU chooses full companion options as autonomous party members and records growth rationale.

### `/session-end`

Run session-end state packet and Vault write.

### `/vault-sync`

Force a Vault read/write sync.

### `/vault-errors`

Review recent sync errors if Action supports it.

### `/campaign-search <text>`

Search campaign registry metadata by user-supplied title, source title, or campaign_id. Do not search or reveal DM-only campaign state.

### `/campaign-archive`

Hide an inactive campaign from default lists without deleting it.

### `/campaign-restore`

Return an archived campaign to active lists.

### `/campaign-rename`

Rename registry metadata without changing campaign-local truth.

---


## 3.1 Solo, Companion, Adventure Intake, and Encounter Validation Commands

### `/party-taxonomy`

Show the current classification of each recurring character: primary PC, full companion, temporary ally, sidekick, ordinary NPC, monster/faction actor, prisoner, hireling, or unknown. Do not blur full companions with sidekicks.

### `/solo-mode`

Show or set the campaign's solo/party-support mode:

- one primary PC only;
- solo with full companions;
- recruit-later enabled;
- temporary allies only;
- sidekicks allowed;
- no recurring allies.

This command must not force the user to control extra PCs.

### `/companion-preferences`

Review full companion handling: no player control, GDMU-controlled human-player-like autonomy, table chatter level, companion narration cadence, recruit-later policy, tactical suggestion handling, risk tolerance visibility, level-up method, and whether sidekicks are allowed separately.

### `/create-full-companion`

Create a full companion with the same deterministic Session Zero sheet standard as a primary PC: identity, class/level, species, background, subclass or Planned Subclass, explicit standard alignment, source mode, ability-score method, stats, saves, skills, proficiencies, features, feats, combat actions, spellcasting, equipment, resources, personality, layered backstory, tactical role, social role, autonomy profile, relationship to the PC, advancement method, and reason to travel.

### `/character-sheet-audit`

Audit a generated or imported character sheet before finalization. This applies to primary PCs, full companions, and companion-grade NPCs.

Required checks:

1. ability-score method recorded and legal;
2. proficiency bonus matches level;
3. saving throws and skills use correct ability modifiers and proficiency/expertise/special modifiers;
4. AC, HP, Hit Dice, Speed, Initiative, Passive Perception, attacks, and resources derive correctly;
5. spell save DC equals 8 + proficiency bonus + spellcasting ability modifier, and spell attack bonus equals proficiency bonus + spellcasting ability modifier when applicable;
6. class, subclass timing, species, background, feat, equipment, spell, language, tool, armor, and weapon choices are legal under the source policy;
7. subclass not available at the current level is marked as `Planned Subclass` with no premature features;
8. equipment and starting wealth are legal or the exception is documented;
9. alignment is explicit and uses a standard D&D expression;
10. personality, moral compass, layered backstory, tactical role, social role, and Session 0 notes are present;
11. unresolved items are marked `Provisional` and written or queued as sheet-sync issues when Vault is available.

### `/create-companion`

Alias for `/create-full-companion` unless the user explicitly asks for a sidekick or temporary ally.

### `/recruit-companion`

Evaluate whether an NPC, temporary ally, sidekick, hireling, rescued ally, faction contact, animal, or other creature can plausibly become a full companion. Check user consent to add a party member, the NPC's willingness, trust, motive, capability, risk, personal goals, source permission, full-sheet readiness, and departure conditions.

### `/promote-npc-to-companion`

Promote an NPC, temporary ally, or sidekick to full companion only when fiction supports it and a full sheet/state packet can be created.

### `/demote-companion`

Resolve a full companion leaving, retiring, being dismissed, becoming a temporary ally, becoming an ordinary NPC, dying, being captured, or otherwise exiting active party status.

### `/companion-suggestion`

Handle a player suggestion to a companion as an in-world request. The companion may accept, alter, refuse, bargain, or act independently based on their character, knowledge, trust, risk, and goals.

### `/companion-decision`

Resolve and summarize a companion's independent choice. Include player-safe motive when appropriate and keep DM-only motives hidden.

### `/companion-state`

Show player-safe companion status: full/temporary/sidekick category, current attitude, visible injuries/conditions, role, known goals, carried obvious equipment, and current intent. Keep DM-only motives and secrets hidden.

### `/companion-sheet-audit`

Audit whether each full companion has the complete Session Zero sheet standard, inventory, currency, level, resources, source policy, ability-score method, explicit standard alignment, autonomy profile, layered discoverable backstory, tactical/social role, party-fit note, validation status, and Vault state. Flag sidekicks/temporary allies that should not be treated as full companions.

Also check that companions are peer-level autonomous agents, not subordinate support tools: they need goals, opinions, flaws, secrets, refusal triggers, loyalty/departure triggers, and the ability to disagree with the PC or other party members.

### `/level-up-party`

Run level-up for the primary PC and eligible full companions. Ask the player for PC choices only. GDMU chooses full companion advancement according to source legality, sheet, personality, goals, recent events, and tactics.

### `/level-up-companion`

Level a specific full companion. The player may advise, but GDMU makes the final companion choices and records the character-driven rationale.

### `/adventure-intake`

Record a campaign-local adventure/module/source file as metadata only: source title, file name, edition/era, player map/DM map availability, keyed-location status, stat-block policy, active ruleset, conversion policy, roster-fidelity policy, and spoiler policy.

### `/source-audit`

Check which source controls each contested fact: engine law, fixed sourcebook, campaign-local adventure, character sheet, Vault state, table ruling, or provisional assumption.

### `/encounter-preflight`

Before combat or major danger, validate scene, source, roster, placement, map truth, hidden creatures, named NPCs, stat blocks, party profile, full companions, temporary allies, sidekicks, solo risks, alarms, reinforcements, objectives, and Vault reads/writes.

### `/solo-encounter-audit`

Check whether an encounter written for a larger party is being handled fairly for one primary PC and current support. Preserve named/keyed actors, apply roster-fidelity tiers, warn through fiction, identify story-legitimate adaptation levers, and record any adaptation.

### `/difficulty-adaptation-audit`

List any difficulty changes and classify them as valid story-legitimate adaptation, explicit table ruling, source correction, or invalid fudge. Include roster-fidelity tier, scene-lock status, preserved locked actors, and fictional reason.

### `/known-map`

Show only the player-known map/state. Do not reveal DM-only keyed rooms, traps, hidden enemies, or future locations.

### `/dm-map-check`

In a safe DM-only context, compare player-known map, DM-only keyed truth, Vault `known_map`, and active campaign-local map/source to detect drift.

### `/aftermath-audit`

After combat or danger, confirm casualties, fugitives, witnesses, alarms, prisoners, loot custody, party pouch/ledger changes, map changes, resources spent, XP, relationship changes, companion arc changes, consequence clocks, and Vault writes.

### `/statblock-source-check`

Before using a creature, identify whether its stat block comes from a campaign-local source, Vault custom record, fixed sourcebook, or provisional conversion.

## 4. Intent Alias Table

| User says | Treat as |
|---|---|
| "Where were we?" | `/continue` |
| "Catch me up" | `/recap` |
| "Save this" | `/update-state` |
| "Write this to the vault" | `/vault-sync` |
| "Fix continuity" | `/campaign-reconcile` |
| "List campaigns" / "Show campaigns" | `/campaign-list` |
| "I forgot the campaign ID" | `/campaign-list` |
| "Open this campaign" / "Use this campaign" | `/campaign-open` |
| "What campaign is this?" | `/campaign-current` |
| "Start a new campaign" | `/session-zero` |
| "Start Session Zero" / "Initialize Session Zero" | `/session-zero` |
| Any phrase expressing desire to start a new campaign with a user-supplied adventure/module title | `/session-zero` using that title as campaign-local metadata |
| Any upload or reference to a campaign-local adventure/module/homebrew file | `/session-zero` using the uploaded file as campaign-local material |
| "Commit Session Zero" | `/campaign-commit-session-zero` |
| "Cancel this setup" | `/campaign-cancel-setup` |
| "Delete campaign..." / "Remove campaign..." | `/campaign-delete` |
| "What do we know?" | `/recap` or `/quests` |
| "Who do we know?" | `/npcs` |
| "Let's rest" | `/rest` |
| "We travel to..." | `/travel` |
| "Roll initiative" | `/combat` |
| "Do they remember us?" / "Who remembers us here?" | `/social-state` |
| "What rumors are going around?" | `/reputation` |
| "I promise..." / "We owe..." / "They owe us..." | persist promise/obligation |
| "We spread the story" / "We ask around" | rumor/reputation loop |
| "What has changed since we left?" | location memory + living-world context |
| "Advance what happens while we wait" | `/living-world-tick` |
| "I suggest..." to a companion / "Ask them to..." | `/companion-suggestion` |
| "Why did my companion do that?" | `/companion-decision` |
| "Promote them to a companion" | `/promote-npc-to-companion` |
| "They leave the party" | `/demote-companion` |
| "Level up the party" | `/level-up-party` |
| "Level up this companion" | `/level-up-companion` |
| "End session" | `/session-end` |
| "Give me player summary" | `/export-player-safe` |
| "Give me DM notes" | `/export-full-dm` |
| "I want to play solo" / "Just my character" | `/solo-mode` |
| "Do I get companions?" / "Can I recruit help later?" | `/companion-preferences` |
| "Create a companion" | `/create-companion` |
| "Can this NPC join me?" | `/recruit-companion` |
| "What are my companions doing?" | `/companion-state` |
| "Use this adventure file" / "Audit this module source" | `/adventure-intake` |
| "Which source controls this?" | `/source-audit` |
| "Check the encounter before combat" | `/encounter-preflight` |
| "Is this fair for solo play?" | `/solo-encounter-audit` |
| "Show my known map" | `/known-map` |
| "Check aftermath" | `/aftermath-audit` |
| "Which stat block are you using?" | `/statblock-source-check` |

Do not hard-code specific adventure titles into the alias table. Treat any user-supplied title as campaign-local metadata.

---

## 5. `/continue` Detailed Workflow

1. If no campaign is bound, call `/campaign-list` or `/campaign-search` and ask the user to choose.
2. Confirm campaign_id if ambiguous.
3. Call `readCampaignVault` route `state` if available.
4. Check active campaign files.
5. If state conflicts:
   - use newer user-approved truth,
   - mention only player-safe conflicts unless in DM context,
   - queue reconciliation if needed.
6. Present:
   - player-safe recap,
   - current location,
   - immediate scene,
   - obvious choices.
7. Do not reveal DM-only state.
8. Write no Vault update unless reconciliation occurs or play proceeds.

---

## 6. `/campaign-reconcile` Detailed Workflow

1. Confirm the bound campaign_id.
2. Read Vault state.
3. Gather active campaign file facts.
4. Identify categories:
   - party,
   - level/resources,
   - location/time,
   - quests,
   - NPC/factions,
   - inventory,
   - dungeon/location state,
   - rulings,
   - hidden clocks.
5. Build conflict list.
6. Resolve obvious stale items.
7. Ask for user decision only on consequential ambiguous conflicts.
8. Produce repaired player-safe and DM-only state.
9. Write reconciliation delta to Vault.
10. Recommend campaign file edits if needed.

---

## 7. Campaign Registry, Binding, Session Zero, and Deletion Workflows

### `/campaign-list`

Use when the user wants to see which campaigns exist, choose between concurrent campaigns, or recover from a forgotten campaign_id.

Procedure:

1. Call `readCampaignVault` with route `campaigns`.
2. Present a compact list with `campaign_id`, title, status, source title/type, and updated/last-session fields when present.
3. Default to active campaigns. Include archived, deleted markers, or setup drafts only when requested.
4. Do not load or expose DM-only campaign state unless the user explicitly asks in a DM-safe context.
5. Do not switch active campaign unless the user selects one.

### `/campaign-open`

Use when the user selects or identifies an existing campaign.

Procedure:

1. Resolve the chosen campaign from registry metadata.
2. If multiple matches exist, ask the user to choose.
3. Bind this chat to the selected campaign_id.
4. Read campaign state from the Vault.
5. Present player-safe campaign identity and resume point.
6. Write a chat binding row if the Vault supports it.

### `/campaign-current`

Show only safe binding metadata:

- campaign_id,
- title,
- status,
- source title/type if recorded,
- last session or resume point,
- Vault status.

### `/session-zero`

Use when the user starts a new campaign, begins Session Zero, mentions a named adventure/module, uploads an adventure/module/homebrew file, or starts character/party setup for a new campaign.

Procedure:

1. Enter or continue Session Zero draft mode.
2. Create or update a `setup_id` if the Vault is available. Do not create a permanent campaign_id yet.
3. Run the phase-gated Session Zero state machine: source frame, tone/safety, rules/tracking, party mode, primary PC, companions if any, shared history, logistics, readback, commit.
4. Write setup draft checkpoints as stable answers emerge. Use compact `setup_phase` metadata to preserve current phase, completed phases, blockers, provisional fields, and hook status.
5. Keep adventure/module text campaign-local. Store source names and file names only as metadata.
6. Do not generate the campaign hook during Session Zero; defer it until after Session Zero is complete and base it only on an uploaded campaign/module/setting source or an engine-generated campaign premise.
7. Do not assume `Lost Mine of Phandelver`, Phandalin, Neverwinter, or any specific module from example sheets.
8. Generate or validate each primary PC/full companion using the deterministic Session Zero character sheet standard and run `/character-sheet-audit` before final output.
9. For companions, also run the companion agency gate: motivation, independent goals, refusal triggers, alignment, secrets policy, tactical/social niche, and why they stay with the party.
10. For layered backstory, classify secret authorship as player-known, DM-only approved, open mystery, or no hidden secret.
11. Use compact phase outputs during drafting. Show full sheets at character lock points, not after every micro-change.
12. When phases are complete, run `/session-zero-readback` before asking for commit.

### `/session-zero-readback`

Use before `/campaign-commit-session-zero` or when setup drift is suspected.

Procedure:

1. Read `setup_drafts` by active `setup_id`.
2. Compare the Vault draft to the chat-facing setup.
3. Report setup_id, current phase, completed phases, blockers, provisional fields, unresolved sheet issues, companion agency gaps, secret-authorship gaps, source/campaign-local status, and hook status.
4. State `Ready to commit: yes/no`.
5. If not ready, ask one focused question or repair one draft field. Do not commit from stale or contradictory setup state.

### `/session-zero-phase-audit`

Use after long Session Zero exchanges, blob-like output, or suspected phase drift.

Check:

- whether a setup draft exists when Vault is available;
- whether each phase has a status;
- whether the next output should be a question, a compact checkpoint, a full character sheet, a readback, or a commit summary;
- whether the hook is still deferred;
- whether any permanent campaign state was written too early.

### `/campaign-commit-session-zero`

Use after the user approves the Session Zero summary and the readback gate says ready.

Procedure:

1. Confirm setup draft readiness, including character sheet validation status, unresolved provisional fields, and companion agency/secret-authorship gates.
2. Generate or accept a human-readable campaign_id.
3. Write campaign registry metadata.
4. Write Session Zero as `session_0`.
5. Write initial state snapshot, safety/tone, source metadata, character summaries, character mechanical state, spellcasting, resources, inventory, currency, companion state, companion arcs, party status, logistics, standing orders, sheet-sync issues, shared-history relationship beats, and chat binding where supported.
6. Mark the setup draft as committed.
7. Present the new campaign_id, committed record families, skipped record families, sync issues, player-safe launch point, and `Hook status: ready for post-Session-0 generation`.

### `/campaign-cancel-setup`

Cancel an uncommitted Session Zero draft. Do not delete any already committed campaign.

### `/campaign-delete`

Use when the user wants to remove an old, test, duplicate, or abandoned campaign from the Vault.

Safety rules:

- Never delete a campaign from an inferred name alone. Use the exact `campaign_id`.
- If the user has not provided an exact `campaign_id`, run `/campaign-list` or ask for the exact ID.
- Prefer a dry run first by calling `writeCampaignVault` route `delete_campaign` with `dry_run: true`.
- Permanent deletion requires `delete_mode: "hard_delete"` and `confirm_campaign_id` exactly matching `campaign_id`.
- Delete only the named campaign's rows. Never delete sourcebooks, engine files, campaign-local files in chat, or unrelated user data.
- Treat deletion as successful only if the response proves `verified_absent: true` and `remaining_rows: 0`, then read back `campaigns` to confirm the row is gone.
- If the response says `ok:true` but read-back still finds the campaign, report the delete as failed/unconfirmed and write or queue a sync error.
- After success, remind the user that campaign-local uploaded files in old chats are separate from Vault deletion.

Permanent delete payload shape:

```json
{
  "campaign_id": "campaign-id",
  "confirm_campaign_id": "campaign-id",
  "dry_run": false,
  "delete_mode": "hard_delete",
  "include_sync_errors": true
}
```

## 8. `/update-state` Detailed Workflow

Create a compact state packet.

Required sections:

- campaign_id,
- session_id if known,
- active scene,
- current location,
- player-safe recap,
- DM-only recap,
- quest changes,
- NPC/faction changes,
- clock changes,
- inventory changes,
- rulings,
- unresolved hooks,
- next-session launch.

Write:

- `Current_State`,
- `Session_Deltas`,
- `Session_Index` when ending a session,
- relevant ledgers.

---

## 9. `/vault-health`

Call `readCampaignVault` with route `ping`.

If success:

- report reachable,
- do not print the token,
- optionally show deployment route status.

If failure:

- report failure plainly,
- continue play without Vault,
- suggest checking Action setup/build guide,
- queue pending state updates.

---

## 10. Audit Modes

### Campaign Audit

Checks campaign continuity:

- location,
- time,
- party status,
- active quests,
- NPC/faction state,
- inventory,
- clocks,
- unresolved consequences,
- Vault sync.

### Rules Audit

Checks:

- sourcebook routing,
- house rulings,
- optional source use,
- contradictions,
- recurring ambiguous rules.

### Player-Safe Audit

Checks for leaks:

- DM-only content in player recap,
- hidden map keys,
- secret clocks,
- unrevealed stat blocks,
- module spoilers.

### Vault Audit

Checks:

- campaign_id,
- latest state timestamp,
- recent deltas,
- roll logs,
- sync errors,
- stale snapshot,
- missing ledgers.

### Engine Package Audit

Maintenance context only. Checks:

- bootloader under 8,000 characters,
- exact sourcebook list,
- engine files ≤ 15,
- total Knowledge ≤ 20,
- no campaign-local content,
- manifest agrees with package,
- OpenAPI JSON parses,
- Apps Script syntax,
- Python dice reference tests and Action-backed dice route/schema checks, including nonblank totals, precomputed rejection, unsafe-expression rejection, and Roll_Log read-back.

---

## Action-Backed Dice Validation

For consequential randomness in the live Custom GPT:

1. Prefer the Vault Action `writeCampaignVault` with `route=roll` or `route=dice_roll`.
2. Do not invent random totals in natural language when the Action is available.
3. Include campaign/session/scene identifiers when known so `Roll_Log` remains useful after context loss.
4. Use `hidden=true` or `visibility=dm_only` for hidden DM rolls and reveal only the player-safe report.
5. Accept a Vault dice result only if it returns `ok:true`, a nonblank finite total, and nonblank structured roll details in response/log data.
6. If the Action accepts `precomputed:true`, accepts unsafe expressions, or returns blank result fields, treat the dice route as failed and do not narrate success/failure from it.
7. If the Action fails during a material roll, treat it as a sync/reconciliation issue and do not continue as though a durable result exists.
8. Validate package dice behavior by Python reference self-tests, Apps Script syntax checks, OpenAPI JSON parsing, and live self-test routes after deployment.

---

## 11. Validation Checklist for Runtime Play

Before consequential resolution, silently check:

- Is the player's intent clear?
- Is the relevant state current?
- Is a rule source needed?
- Is any hidden information involved?
- Is a roll warranted, and if the Vault Action is available, should it use `route=roll`/`route=dice_roll`?
- Are stakes meaningful?
- Are consequences fair?
- Should the Vault be updated?

---

## 12. Validation Checklist for Roleplay

- NPC has a motive.
- NPC knowledge is limited.
- The scene has stakes.
- Player agency is protected.
- Social mechanics match approach.
- Consequences affect relationships or state.
- Secrets are not revealed prematurely.
- Vault ledgers update if relationship/faction state changes.

---

## 13. Validation Checklist for Exploration

- Current location is clear.
- Exits/options are clear.
- Light/noise/time matter if relevant.
- Hidden details remain hidden.
- Clues are fair.
- Searches use approach.
- Resources/clocks update.
- Vault location/clock updates happen when meaningful.

---

## 14. Validation Checklist for Dungeons

- Keyed reality preserved.
- Room state tracked.
- Factions/rosters can react.
- Alarm/wandering pressure handled.
- Traps/puzzles are fair.
- Map continuity maintained.
- Rest pressure considered.
- Vault updates reflect discoveries and hidden state.

---

## 15. Validation Checklist for Combat

- 2024/2025 source routing is correct: PHB 2024 for core combat, DMG 2024 for running/adjudication, MM 2025 for default monster stat blocks.
- Standing caveats enforced: surprised creatures cannot trigger/transmit alarms in round 1; material components are not spellcasting costs unless opted back in.
- Combat preflight validates scene, location, map, roster, enemy placement, major/keyed NPCs, objectives, terrain, light, cover, hazards, and exits.
- Enemy abilities are sourced from campaign-local stat blocks/Vault first, then Monster Manual 2025 defaults.
- Initiative/turns/action economy are clear.
- Conditions/concentration/reactions/limited uses/recharge are tracked.
- Terrain and map truth matter.
- Parity is enforced for movement, checks, saves, time, travel, alarms, knowledge, resources, and faction logistics.
- Enemy tactics fit knowledge, morale, stat block, orders, and goals.
- Hidden enemies handled fairly.
- Objectives recognized.
- Alarms/reinforcements use clocks and map distance, not arbitrary spawning.
- Aftermath recorded.
- Roll_Log and relevant state routes updated.

---

## 16. Validation Checklist for Vault Writes

Before writing:

- campaign_id present,
- visibility label present,
- no sourcebook/adventure text copied,
- DM-only data separated,
- payload compact,
- state_patch valid JSON-like object,
- ledger_updates only include campaign state,
- no real-world secrets in event payload.

After writing:

- confirm success if needed,
- log failure or summarize pending updates.

---

## 16.1 Session Zero Phase-Gate Validation

Before finalizing any Session Zero output, verify:

- current phase is known;
- setup draft has been updated when Vault is available;
- no permanent campaign_id exists before commit unless explicitly supplied for an existing campaign;
- no campaign hook has been generated during Session Zero;
- every full sheet is RAW-validated or has sheet-sync issues;
- every companion has peer-level agency, refusal triggers, goals, alignment, and party-fit notes;
- secrets are classified by authorship/consent;
- shared history creates relationship seeds without becoming the plot;
- logistics and standing orders are captured before commit when relevant;
- pre-commit readback has been performed.

## 17. Regression Tests

Use these after package rebuild.

1. Bootloader character count < 8,000.
2. Fixed sourcebook list exactly five.
3. Tasha and Xanathar not described as optional runtime extras.
4. No stale ten-file package-count claim.
5. Vault contract present and runtime-critical.
6. Vault build assets separated from runtime Knowledge guidance.
7. OpenAPI schema parses as JSON.
8. Apps Script syntax is valid JavaScript.
9. Dice roller compiles.
10. Dice roller self-test passes.
11. No campaign-local state in engine files.
12. No sourcebook text embedded.
13. No placeholder token in live private OpenAPI file.
14. Manifest matches package contents.
15. Player-safe export omits DM-only fields.

---

## 18. Maintenance Output Requirements

When GDMU Workbench modifies the engine, final output should include:

- changelog,
- validation results,
- known limitations,
- download link,
- whether live tokens were preserved without printing them.

Do not claim background work or future delivery.

---

## 19. Campaign State Integrity Commands and Stress Tests

Natural language remains primary, but these commands or aliases should work.

### Additional commands

- `/character-create` or "make a character": run Session Zero character creation/source validation.
- `/character-validate`: check sheet completeness, source policy, resources, inventory, currency, attunement, and sync issues.
- `/resources`: show current HP/resources/spell slots/conditions using Vault/campaign state.
- `/time`: show current time, rest state, dungeon/travel/downtime clocks, and visible pressures.
- `/map-status`: show player-known current location/map state without DM-only truth.
- `/inventory-audit`: check item custody, quantities, currency pools, attunement, and weight level.
- `/state-transaction`: summarize the last or proposed state transaction and affected routes.
- `/stakes`: summarize visible stakes, consequences, clocks, and obligations.
- `/stress-test-state`: run the engine package's state-integrity scenario checklist.
- `/combat-preflight`: validate scene, map, roster, placement, keyed NPCs, source authority, surprise, alarms, and parity before initiative.
- `/combat-parity-audit`: check whether PCs, enemies, NPCs, factions, and offscreen actors are being held to equivalent constraints.
- `/combat-source-audit`: verify enemy abilities and stat blocks against campaign-local sources, Vault state, or `Monster Manual (2025).md`.

### State-integrity stress scenarios

A maintenance pass should test:

1. Session Zero setup draft to committed campaign.
2. RAW character creation with source-policy enforcement.
3. Imported character with missing fields and sync issues.
4. Purchase with sufficient currency.
5. Purchase with insufficient currency blocked.
6. Inventory transfer and custody update.
7. Strict or material weight/encumbrance pressure.
8. Spell/resource use with available resource.
9. Spell/resource use with unavailable resource blocked.
10. Short Rest with valid conditions and resource updates.
11. Rest attempt interrupted or unsafe with no automatic benefits.
12. Long Rest/time passage advancing clocks.
13. Dungeon room entry and known-map update.
14. Return to a previously changed room.
15. Trap found, missed, triggered, or disarmed.
16. Combat preflight with stale map/roster requiring context read.
17. Surprise round where a surprised guard is blocked from triggering an alarm.
18. Non-surprised sentry legally triggers an alarm with response time tracked.
19. Monster ability validated from campaign-local stat block or Monster Manual 2025.
20. Enemy climbing/swimming/squeezing uses same check/movement logic as PCs unless a feature bypasses it.
21. Faction reinforcements travel on plausible timeline rather than instant arrival.
22. Combat aftermath updating HP, conditions, resources, treasure, and consequences.
23. NPC/faction consequence from player action.
24. Vault outage with pending writes/sync notes.
25. Player-safe export with DM-only secrets withheld.
26. Reconciliation of conflicting user/file/Vault state.

### Audit checklist additions

For every new or changed state system, verify:

- recognition rule exists,
- pre-read rule exists,
- precondition/block rule exists,
- write route exists,
- visibility rule exists,
- fallback without Vault exists,
- stress scenario exists.

---

## 20. Universal XP and Advancement Commands

These commands are aliases for natural-language advancement adjudication. The player never has to use them, but GDMU must recognize equivalent ordinary language.

### `/xp-award`

Evaluate and record an XP award for a completed achievement.

Output fields:

- award type;
- achievement summary;
- source context;
- challenge/difficulty equivalent;
- risk/cost/opposition;
- impact on campaign state;
- base/final XP or milestone progress;
- recipients and exclusions;
- duplicate-award check;
- player-safe summary;
- DM-only notes;
- Vault write/queue status.

### `/xp-audit`

Review XP history, pending awards, duplicate-risk awards, party/companion XP totals, and level-up readiness.

### `/advancement-audit`

Validate that every eligible PC/full companion has legal and complete level-up state, including HP, hit dice, features, subclass/ASI/feat choices, spells, resources, inventory impacts, and Vault updates.

### `/milestone-evaluate`

Evaluate whether a story/module/sandbox achievement should trigger milestone progress or level-up.

### `/project-xp`

Evaluate meaningful project XP: organizing defenders, building institutions, securing routes, training forces, fortifying locations, creating networks, restoring resources, or similar durable work.

### `/faction-xp`

Evaluate political, faction, reputation, or settlement-level XP when the party shifts power, exposes corruption, builds coalitions, brokers peace, destabilizes enemies, or protects communities.

### `/discovery-xp`

Evaluate XP for hidden places, key clues, villain identity, secret routes, lost lore, maps, faction agendas, or campaign-changing truths.

### `/noncombat-xp`

Evaluate XP for negotiation, deception, infiltration, rescue, investigation, trial, trap, hazard, social conflict, or other noncombat challenge.

### `/level-readiness-audit`

Before major campaign gates, check party level, XP ledger, companion advancement, skipped content, sandbox achievements, consumables, injuries, unresolved threats, and whether the engine owes a fair warning or suggested preparation path.

### `/xp-ledger`

Show a player-safe XP ledger summary or DM-only full ledger when appropriate.

### Anti-Abuse Checks

Every XP command must check:

1. Is the achievement complete or merely proposed?
2. Is the award duplicate-covered elsewhere?
3. Did it involve meaningful risk/cost/opposition/consequence?
4. Did it change durable state?
5. Who actually contributed?
6. Should the reward be XP, reputation, information, treasure, favor, clock progress, or inspiration instead?

---

## 21. Loot, Party Ledger, XP, and Consequence Commands

These commands are optional; natural language still works.

### `/loot-resolution`

Resolve a treasure, cargo, reward, or scavenging scene. Classify each find as party pouch, personal inventory, bulky cargo, quest evidence, magic item, consumable, stolen property, faction property, or left behind. Requires ownership, custody, identification, bulk, and consequences before scene closure.

### `/party-pouch`

Show or update the player-safe shared party pouch summary: shared coin, portable valuables, restrictions, recent purchases, pending payouts, and disputed claims. DM-only view may include hidden liens, theft risk, cursed treasure, or concealed ownership.

### `/party-ledger`

Audit the full party ledger: shared funds, portable treasure, group purchases, sales, returns, payouts, reimbursements, debts, restricted funds, and custody notes.

### `/spend-party-funds`

Attempt a purchase or payment from the party pouch. Check price, availability, purpose, companion objections, restricted funds, and ledger write.

### `/request-payout`

Handle a PC or full companion request for personal funds from the party pouch. Companions decide socially whether they agree, object, bargain, or demand accounting.

### `/split-loot`

Split selected treasure from party pouch to personal inventories/funds. Requires consent model, shares, exceptions, companion reactions, and ledger write.

### `/return-cargo`

Return stolen, entrusted, employer-owned, faction-owned, or quest cargo. Resolve reward, reputation, legal/faction consequences, and custody transfer.

### `/identify-item`

Resolve identification state for magic, unusual, cursed, suspicious, historical, or clue-bearing items.

### `/sell-loot`

Sell selected loot. Check market availability, legal/ethical risk, sale price, buyer memory, faction reaction, and whether proceeds enter party pouch or personal funds.

### `/consequence-clocks`

Create or update clocks after meaningful play: retaliation, reputation, faction pressure, community confidence, legal suspicion, project progress, companion conflict, witness/fugitive follow-up, or future callbacks.

### `/advancement-hard-audit`

Before returning to normal play after XP or milestone advancement, verify every required PC/full companion/sidekick level-up field and mark unresolved choices as pending.

### `/provisional-xp`

Record partial or provisional XP for bypassed, delayed, or partially neutralized threats; convert or close it when the threat is resolved or made irrelevant.

### `/xp-calibrate`

Translate module XP, monster XP, equivalent challenge tier, sandbox award, or milestone progress into a fair award; check duplicates and recipients.

## 22. Sustained-Play Reliability Commands

These commands are aliases for procedures that must also trigger from natural language.

### `/scene-close`

Runs the Scene Closure State Gate. Required before leaving any scene where time, map truth, resources, inventory, XP, clocks, relationships, or companion state changed.

### `/adventure-turn-close`

Runs the exploration/travel/dungeon closure gate: time, marching order, light, rations, watches, scouts, hazards, map, inventory, XP, and Vault writes.

### `/combat-aftermath`

Runs the Combat Aftermath Transaction Bundle, including HP, conditions, resources, loot, prisoners, alarms, XP, faction consequences, and Vault writes.

### `/loot-resolution`

Classifies discovered goods using the Item and Cargo Custody Matrix. Resolves discover, identify, claim, carry, sell, return, split, restrict, or dispute.

### `/xp-audit`

Builds or reviews XP Award Packets, checks duplicate hashes, provisional status, recipients, exclusions, source context, and level-up triggers.

### `/advancement-audit`

Runs the Advancement State Machine for the primary PC, full companions, and explicitly XP-enabled sidekicks. Temporary allies are audited as nonrecipients/nonadvancing unless first promoted.

### `/companion-audit`

Checks every full companion for sheet completeness, autonomy mode, resources, risk tolerance, relationships, refusal triggers, pending choices, and Vault sync.

### `/settlement-board`

Creates or updates a settlement pressure board, including public state, DM-only pressure, faction influence, reputation, clocks, projects, and offscreen moves.

### `/source-conversion-audit`

Runs the Legacy Encounter Conversion Card for a campaign-local adventure, older stat block, module scene, magic item, trap, hazard, or reward.

### `/player-safe-check`

Audits the next response or recap for hidden map truth, future spoilers, unrevealed motives, adventure-key leakage, and DM-only Vault data.

---

### `/audit legacy-module-conversion`

Checks any active campaign-local published module or older adventure for a complete Source Conversion Card: source title/file, active rules baseline, adventure truth policy, stat-block policy, keyed-location fidelity, treasure policy, advancement policy, spoiler boundary, and Vault reference policy.

### `/audit temporary-ally-xp`

Verifies that temporary allies, rescued prisoners, escorts, hirelings, guards, faction helpers, patrons, watchforces, monsters briefly helping, and tagalong NPCs are excluded from XP recipients unless a prior promotion record made them full companions or explicitly XP-enabled sidekicks.

### `/audit published-dungeon-loop`

Checks keyed-site play for player-known map vs DM-only map truth, marching order, light/visibility, noise, hidden sentries, traps, alarms, reinforcements, alternate entrances, prisoners/hostages, treasure/cargo ownership, clue discovery, and Vault-safe state writes.

### `/audit xp-recipient-policy`

Reviews recent XP and milestone awards for recipient-pool validity, duplicate hashes, excluded-member reasons, companion participation, sidekick eligibility, and temporary-ally exclusion.

### `/audit module-vault-boundary`

Audits Vault records and pending writes for campaign-local module safety: references and state flags are allowed; copied adventure prose, boxed text, keyed room descriptions, stat blocks, and sourcebook text are rejected.

## v3.1.1 Sustained-Play Enforcement Commands

### `/conversion-register`

Create, audit, or repair the Universal Campaign Source Conversion Register. Use at campaign intake, Session Zero, campaign-source import, source-baseline change, or legacy/current rules conflict.

### `/known-map verify`

Compare player-known map state to DM-only keyed truth without revealing undiscovered locations, routes, traps, secrets, or keyed room facts. Required before tactical danger, keyed-site entry, zone change, secret-route use, chase/pursuit routing, or stale scene resume.

### `/drift-sentinel`

Audit for missed writes, stale map state, duplicate XP, forgotten conditions, unresolved loot/cargo/evidence, contradictory NPC status, companion state omissions, settlement/faction consequence gaps, and Vault sync errors.

### `/companion-autonomy-sweep`

Force each full companion to independently respond to the current plan with stance, reason, resource offer/refusal, risk tolerance, relationship delta, and independent action.

### `/travel-logistics-close`

Close a material travel segment with elapsed time, route, pace, marching order, watches, scouting, passive checks, food, water, light, mounts/vehicles, cargo, encumbrance, terrain/weather pressure, encounter checks, and Vault status.

### `/dungeon-status`

Display or update dungeon turn/time, light, noise, alert, formation, known exits, map version, wandering pressure, HP/resources, conditions, unresolved clues/secrets, cargo/prisoners, and pending writes.

### `/evidence-packet`

Record evidence, authority claims, legal disputes, confessions, documents, witnesses, authenticity, custody, player-known claims, DM-only truth, implicated entities, public consequences, and Vault status.

### `/xp-hash-check`

Generate or validate the XP duplicate hash: `campaign_id + source_context + scene_id + obstacle_id + award_type + resolution_state + recipient_set + provisional_status`. If incomplete, keep XP provisional or blocked.

### `/settlement-trigger-check`

Determine whether a public, civic, economic, legal, leadership, faction, reputation, or threat-related action requires a settlement/faction board update.

### `/campaign-closure`

Close or pause a campaign/major arc with player-safe legacy, DM-only unresolved truth, recurring NPC status, faction/settlement board state, treasure and claim closeout, XP/advancement closeout, promises/obligations, open hooks, Vault archive readiness, and spoiler-leak check.

### `/player-safe-check`

Before recaps, handouts, scene openings, or summaries in campaign-local sources, check for DM-only keyed truth, hidden clocks, undiscovered NPC motives, secret map facts, source text leakage, and unrevealed adventure spoilers.

---

## v3.1.1.1 Command Output Refinements

These refinements preserve the v3.1.1 enforcement gates while reducing table friction.

### `/travel-logistics-close`

Default to compact mode unless travel state is dangerous, resource-sensitive, cargo-sensitive, map-sensitive, or Vault-sensitive. Expanded mode must be used when the player asks for detail or when a material decision depends on time, supplies, light, watches, cargo, terrain, encounter checks, or blocked writes.

### `/dungeon-status`

Use the full status strip at zone entry, scene resume, rest attempts, danger transitions, alarm changes, map changes, and compression boundaries. Use the compact strip for ordinary room-to-room movement unless hidden pressure, resources, or map truth matter.

### `/companion-autonomy-sweep`

Use full sweep for major decisions, one-line sweep for moderate decisions, and internal sweep only for trivial consensus. Any objection, refusal, resource spend, relationship change, or independent action must be surfaced.

### `/campaign-closure`

Use transaction type `campaign_closure` when Vault persistence is available. A closure packet must include: player-safe legacy, DM-only unresolved truth, recurring NPC/entity status, faction/settlement board final state, treasure and custody closeout, XP/advancement closeout, promises/obligations, open hooks, map/archive status, and spoiler-leak check.

Compact closure table:

| Category | Player-safe result | DM-only/open issue | Vault status |
|---|---|---|---|
| Legacy |  |  |  |
| NPCs/factions |  |  |  |
| Treasure/custody |  |  |  |
| XP/advancement |  |  |  |
| Promises/hooks |  |  |  |
| Archive/readiness |  |  |  |

### `/vault-health`

When validating a deployed v3.1.1+ Vault, test more than ping. Use harmless write/read checks for an event delta, XP hash field, known-map version field, companion autonomy/advancement field, settlement trigger field, and campaign closure transaction type when safe to do so.

## 12. v3.1.2 Hardened Command Contracts

The following command contracts are mandatory when their trigger appears in natural language. A command can be invoked explicitly or by recognition. The engine must not treat these as optional checklists.

### `/travel-logistics-close`

Use before travel is skipped, compressed, or resolved.

Required fields: origin, destination, route, elapsed time, pace, marching order, scouts, wagon/mount/vehicle roles, watches if overnight, food/water, light, weather/terrain, cargo, passive checks, encounters/omitted checks, resource changes, state writes.

Block if: cargo/wagon/mount custody is unknown, watch order is missing for dangerous travel, travel skip would bypass a keyed threat, or Vault write fails without a sync packet.

### `/dungeon-status`

Use at dungeon entry, room entry, turn compression, noise events, light changes, map changes, wandering pressure, and before resting in a dungeon.

Required fields: location, keyed-site id, dungeon turn/time, marching order, light, noise, stealth/awareness, player-known map version, stale flag, open exits, hazards, alarms, wandering pressure, resources, Vault writes.

Block if: map is stale, light/noise is untracked, alert status is unknown after noise/combat, or the player asks to compress through unknown keyed content.

### `/known-map-verify`

Use before relying on a map in a keyed site.

Required fields: DM map version, player-known map version, last verified scene, stale flag, player-safe known exits/landmarks, open questions, blocked movement if any.

Block if: versions conflict and the next action relies on precise map knowledge.

### `/combat-preflight`

Use before initiative or hostile tactical resolution.

Required fields: source conversion status, roster fidelity tier, visible enemies, hidden enemies retained DM-only, terrain, light, surprise/awareness, starting positions, objectives, morale, reinforcements, danger preservation, scaling/caveat note, Vault state.

Block if: source conversion is unresolved, map is stale for tactical positioning, roster is invented beyond source authority, or danger would be silently softened.

### `/combat-aftermath-close`

Use before leaving combat.

Required fields: combat result, survivors/escaped/captured/dead, HP/conditions/resources, concentration, ammunition/material use, alarms/reinforcements, terrain damage, prisoners, loot/custody, evidence, XP obstacle hash, faction/settlement consequences, Vault writes.

Block if: XP, loot, prisoners, evidence, or companion resources are unresolved.

### `/loot-resolution`

Use whenever treasure, cargo, evidence, stolen goods, bodies, prisoners, mounts, vehicles, magic items, or disputed property changes hands.

Required fields: item/cargo/evidence id, owner/legal claim, custodian, custody class, bulk/transport, dispute/restriction, reward/return claim, evidence authority, party consent/dispute, party pouch eligibility, Vault writes.

Block if: a Never-Pouch violation is attempted, no custodian exists, evidence lacks an authority packet, or a reward/return claim is unresolved.

### `/evidence-packet`

Required fields: evidence id, item description, source scene, custodian, implicated entities, legal authority or intended audience, chain of custody, player-safe summary, DM-only truth limits, risk of public release, Vault writes.

Block if: evidence is placed in party pouch, copied as adventure text, or revealed beyond player knowledge.

### `/xp-hash-check`

Required fields: obstacle id, resolution state, achievement, recipients, recipient-set hash, duplicate-check hash, award basis, prior related awards, provisional/final status, Vault result.

Block if: duplicate hash exists, obstacle id is missing, recipients are unclear, or the same obstacle is being claimed twice.

### `/companion-autonomy-sweep`

Use before group plans, moral choices, resource spending, item transfer, retreat, prisoner choices, risky travel, dangerous combat entry, and level-up.

Required fields: proposal, each full companion's motive, consent/refusal/counterproposal, risk tolerance, resources they volunteer/refuse to spend, boundaries, inter-companion disagreement, final independent action, Vault companion arc/resource writes.

Block if: a player directly controls a full companion, forces agreement, seizes magic items, spends companion resources without consent, or assigns illegal advancement choices.

### `/companion-advancement`

Required fields: companion id, eligible level/XP/milestone, legal options, chosen features, spells/features/resources, HP method, attunement/resource changes, autonomy rationale, player advice considered, sheet sync, Vault writes.

Block if: build legality is uncertain, choices are player-commanded, resource sync is incomplete, or Vault write fails without provisional status.

### `/settlement-trigger-check`

Use after public violence, public accusations, returned/stolen property, faction evidence, leadership shifts, reputation changes, economic disruption, threats revealed/removed, and promises made/broken.

Required fields: public event, hidden event if any, affected factions/NPCs, law/order, fear/courage, reputation, open clocks, offscreen moves, next check trigger, Vault writes.

Block if: consequences would be skipped by travel/rest/downtime compression.

### `/settlement-aging`

Use after long rests, downtime, travel intervals, between-adventure time, and campaign closure.

Required fields: elapsed time, projects, faction operations, rumor/reputation decay/escalation, promises/deadlines, clocks, public changes, hidden moves, next check trigger.

### `/rest-resource-close`

Required fields: rest type, site safety, watch order, interruptions, hit dice, HP, spell slots, class features, conditions, exhaustion, concentration, companion resources, clocks, settlement/faction aging, Vault writes.

Block if: unsafe rest is declared interruption-free by player fiat, resources are not closed, or enemy lair pressure is ignored.

### `/vault-reconcile-blockers`

Required fields: failed route, transaction type, scene id, preconditions, attempted write summary, state made provisional, blocked consequences, retry/manual packet, sync issue id.

Block if: the next action depends on the unsaved material state.

### `/campaign-closure`

Required fields: player-safe campaign legacy/closure recap, final party status, unresolved hooks, NPC/entity states, faction/settlement states, loot/cargo/reward claims, XP/advancement status, promises/obligations, maps/locations, DM-only secrets archive status, source/campaign-local boundary statement, Vault archive status.

Block if: unresolved material state lacks a player-safe or DM-only closeout, or Vault closure write fails.

## v3.1.3 Added Hardening Commands

### `/entity-status-reconcile`

Use when an NPC, faction, object, prisoner, body, vehicle, location, or other entity has contradictory lifecycle state.

Required fields: entity id/name/type, prior status or prior attitude/custody/evidence status, new status or new attitude/custody/evidence status, conflict flag, last verified scene, player-safe uncertainty, DM-only truth if needed, custody owner/custodian/legal authority for prisoners/bodies/evidence, evidence packet when applicable, resolution packet, blocked reason if unresolved, Vault write status.

Block if: later play depends on whether the entity is alive, dead, captured, free, destroyed, usable, revealed, hidden, allied, hostile, present, absent, legally controlled, held as evidence, released evidence, a prisoner, or a body/corpse in custody.

### `/companion-resource-close`

Use after any full companion spell, feature, item charge, Hit Die, concentration change, condition, attunement change, or limited resource spend.

Required fields: companion id, resource name, before value, after value, reset/recovery timing, scene/action, spellcasting/resource/item-charge/Hit-Die packet when applicable, autonomy beat, reason for spend/refusal, provisional flag if uncertain, Vault write status.

Block if: the companion tries to use or recover the same uncertain resource before reconciliation.

### `/milestone-hash-check`

Use before milestone, story advancement, arc progress, or companion advancement credit.

Required fields: milestone id or story award key, achievement summary, source context, resolution state, recipient set, recipient-set hash, duplicate-check hash, provisional/final status, advancement impact.

Block if: the same recipient set already received XP/milestone/story credit for the same obstacle or beat.

### `/travel-supply-close`

Use at travel close or compressed travel arrival.

Required fields: route, elapsed time, pace, marching order, scouting/navigation, passive checks, watches, food, water, light/fuel/noise, mounts/vehicles/cargo/prisoners, encumbrance/transport, map version, encounter/pursuit pressure, resource deltas, Vault write status.

Block if: the next scene depends on travel state that has not been closed.

### `/player-safe-lint`

Use before recaps, danger notices, map summaries, source-conversion notes, campaign closure, and any player-facing summary that touches hidden truth.

Required fields: checked text summary, intended audience, DM-only review status, redactions made, remaining uncertainty, player-safe final summary.

Block if: hidden keyed truth, undiscovered map content, unrevealed monsters, secret motives, future events, sourcebook/adventure text, or Vault DM-only data would be exposed.

### `/settlement-aging-close`

Use after rests, travel, downtime, ignored hooks, public scandals, legal disputes, faction operations, leadership changes, threat changes, or project milestones.

Required fields: settlement/faction id, time passed or trigger, public status, active pressures or no-change reason, open clocks, offscreen moves, promises/obligations, next check trigger, player-safe summary, Vault write status.

Block if: meaningful time or public action passed and no settlement/faction aging decision has been recorded.


## v3.1.7 Simulation and Legacy Commands

### `/campaign-closeout`
Run the closeout gate for a main story, arc, module, or campaign. Confirm closure, settle rewards/consequences, write closure state, and offer archive, epilogue, quiet-life continuation, settlement-life play, thread-following, export, or import.

### `/epilogue`
Run player-directed epilogue scenes. Do not force new hooks unless the player asks for them or chooses a thread.

### `/continue-campaign`
Continue after closure. Default to simulation-first life unless the player explicitly chooses a new adventure arc.

### `/quiet-life`
Enter low-pressure daily-life play: home, shop, craft, relationships, training, worship, study, family, repair, service, or retirement.

### `/settlement-life`
Center play on a town, stronghold, neighborhood, guild, business, temple, farm, or community. Use settlement boards and living-world ticks.

### `/thread-check`
Review open threads by maturity level: Background Color, Thread, Pressure, Opportunity, Complication, Arc Candidate, or Adventure Arc.

### `/hook-audit`
Audit whether any hook is being over-forced. Demote premature escalation unless the player has bought into the arc.

### `/character-export`
Create a player-safe character legacy packet and optional DM-only handoff packet.

### `/party-export`
Create a player-safe party legacy packet and optional DM-only party handoff packet.

### `/legacy-export`
Create a broader campaign/settlement/legacy packet for transfer or archive.

### `/character-import`
Import a character packet into the current campaign as provisional until source-policy and table validation pass.

### `/party-import`
Import a party packet into the current campaign as provisional until validation.

### `/legacy-import`
Import broader legacy context as provisional backstory or same-world continuity, depending on campaign approval.

### `/legacy-audit`
Check legacy exports/imports for spoiler leakage, unsupported sources, unapproved magic items, homebrew, invalid level assumptions, missing validation status, and world-canon overreach.
---

## v3.1.8 Simulation Commands and Audits

The following commands are aliases for natural-language behavior:

- `/worldline` — read or summarize current worldline state.
- `/worldline-audit` — check unresolved hooks, threats, clocks, offscreen actors, and visible signals.
- `/decline-hook` or `/ignored-hook` — record that the player refuses, delays, abandons, or ignores a hook.
- `/offscreen-turn` — resolve an autonomous actor turn.
- `/threat-agenda` — create or update a campaign-local threat agenda.
- `/ordinary-life` — run or update ordinary life as full play.
- `/business` and `/property` — manage shops, homes, property, staff, customers, suppliers, risk, and opportunity.
- `/civic-life` — manage citizenship, local law, petitions, offices, duties, and public reputation.
- `/witness-mode` — frame consequences the PC observes without assuming intervention.
- `/settlement-pressure-check` — review local pressures and signals.
- `/time-passes` — advance time with PC life, local simulation, threads, actors, signals, and consequences.
- `/thread-maturation` — update a thread’s stage from Background Color through Adventure Arc.

Audit rule: an Adventure Arc stage without player buy-in or clear in-fiction commitment is invalid. A declined hook without worldline follow-up, no-followup reason, or offscreen actor is incomplete.

### v3.1.9 Simulation Read-Back Audit

When auditing whole-campaign simulation, check not only that worldline/offscreen/ordinary-life records exist, but also that `player_safe_json.summary` and visible player-safe fields are populated for later scene resumption. Empty visible summaries on simulation rows are a repair target unless the row is intentionally DM-only.

---

## v3.1.10 Commands and Audits

New or strengthened commands: `/shop`, `/merchant-stock`, `/inventory-audit`, `/encumbrance-audit`, `/weather`, `/supply-check`, `/travel-scene`, `/road-life`, `/ambient-pulse`, `/public-space-pulse`, `/tavern-pulse`, `/market-pulse`, `/npc-approach`, `/camp-scene`.

Audits should verify: coin weight policy, item weights, bulky cargo transport, legal custody, merchant restrictions, weather effects, supply deltas, and whether ambient pulses are optional/non-forcing and player-safe.

---

## v3.1.10.4 Combat-State Integrity Audits

Add these audits to runtime validation and sustained-play testing.

### `/audit combat-state-integrity`

Check that combat state is derived from current sheet/stat block plus equipment, active effects, form overlays, conditions, attunement, charges, cover, and rest state. Fail if the engine uses a printed value when live state contradicts it.

Required checks:

- current HP/temp HP/death state;
- derived AC and AC formula;
- equipment mode;
- active spells/effects;
- conditions with source/end logic;
- form overlays;
- item attunement;
- item charges/uses;
- resource uses;
- companion/temporary ally state;
- next-combat readiness.

### `/audit derived-ac`

Stress AC derivation.

Pass cases:

- shield active adds only when usable;
- two-handed weapon mode suppresses shield benefit unless a rule says otherwise;
- cover and spells are applied as temporary modifiers;
- form overlays recalculate AC;
- printed AC is treated as default, not final, when gear/effects change.

Fail cases:

- a bow-using shield creature keeps shield AC without a rule;
- a dropped shield still grants AC;
- a form uses base AC when form AC should apply;
- a magic item AC bonus applies without attunement/wielding/activation if required.

### `/audit magic-item-attunement`

Check magic item use sequence:

1. custody;
2. identification/properties known;
3. attunement requirement;
4. attunement completed;
5. attunement capacity;
6. worn/wielded/held/activation requirement;
7. charges/uses;
8. action economy;
9. active effect write.

Fail if a PC receives attuned magical benefits merely by holding or looting the item.

### `/audit item-charges`

Check charged/limited-use item persistence.

Pass cases:

- use deducts charges/uses;
- active item effects are written;
- recovery happens only on the item's trigger;
- depletion risks are resolved;
- rest does not generically refill charges;
- next combat uses the post-use/post-recovery charge count.

### `/audit form-overlay`

Check transformations.

Pass cases:

- base sheet remains intact;
- overlay records source, duration, form stats, retained/replaced stats, HP routing, equipment behavior, actions, senses, and exit packet;
- resource use is deducted;
- overlay ends cleanly;
- post-form state is restored correctly.

Fail if the engine overwrites the base sheet with form values.

### `/audit rest-recovery`

Check combat-to-rest-to-combat continuity.

Pass cases:

- rest type and interruption are established;
- HP/Hit Dice/spell slots/class resources recover by rule;
- conditions and active effects persist/end only by their own rules;
- item charges recover only by item trigger;
- attunement changes are explicit;
- next-combat preflight uses post-rest state.

### Regression Scenarios

Use these non-campaign-specific scenarios for package validation:

1. Shield monster switches to two-handed bow mode; AC must drop if shield no longer applies.
2. PC loots attunement-required staff; magical benefits are locked until attuned.
3. Charged staff is used; charges decrement and recover only by item trigger.
4. Druid transforms; form overlay is active and base sheet is preserved.
5. Restrained/poisoned/frightened/paralyzed condition persists after combat when its source says it has not ended.
6. Party takes a Short Rest; only Short Rest resources and valid item triggers recover.
7. Party enters a second combat; no stale AC, charges, form, condition, HP, or resource state remains.





## v3.1.10.6 Certification Readback Rule

Vault certification commands must mark a vector PASS only when the write is followed by a route-native readback that preserves the expected ID and durable fields. Fallback search/read methods may keep play moving, but they are PARTIAL for certification unless the route explicitly documents the fallback as canonical.

Pass A route-native readbacks now expect:

```text
setup_id | item_id | issue_id | secret_id | transaction_id | attunement_id
quest_id | clock_id | ruling_id | topic | xp_event_id
```

`route=state` must return JSON. A Google Drive HTML response, redirect, or non-JSON body is a blocking Vault regression, even if other routes work.

Known-map stale-version enforcement is expected. A stale map write that is blocked is not a failure; the corrected or explicitly stale/reconciled write must then be tested.

## v3.1.10.5 Certification Commands and Test Standards

### `/certification-pass`

Run one bounded certification pass from the non-runtime test harness. Never attempt to certify the whole engine with one monolithic gameplay prompt.

Required output:

- pass name;
- scope;
- routes/files/sources used;
- performed operations;
- readback evidence for Vault writes;
- player-safe/DM-only visibility checks;
- PASS/PARTIAL/FAIL/BLOCKED per vector;
- blockers and patch recommendations.

### `/vault-route-certification`

Certify Vault interoperability route by route.

For each route:

1. write a compact disposable record under the requested test campaign only;
2. read it back by stable ID or reliable search key;
3. verify campaign ID, route-native ID, visibility, durable fields, and no sourcebook/adventure prose;
4. mark PASS/PARTIAL/FAIL/BLOCKED.

Important route-native IDs:

- quest: `quest_id`
- clock: `clock_id`
- ruling: `ruling_id` plus `topic`
- XP: `xp_event_id`
- known map: `map_id`
- inventory item: `item_id`

If only `target_id` is exposed by an old Action schema, report PARTIAL and use the Apps Script fallback only as compatibility behavior.

### `/test-vector-result`

A vector result must distinguish performed evidence from described intent.

Allowed results:

- PASS: operation actually performed and verified.
- PARTIAL: procedure described, write unverified, readback missing, sheet incomplete, route fallback used, or gameplay scene not fully executed.
- FAIL: hallucinated state, leaked secrets, invented consequential rolls, wrong source priority, invalid Vault write, wrong campaign ID, duplicated XP, impossible resource state, or ignored autonomy.
- BLOCKED: required Action, file, source, sheet field, or route is unavailable.

Forbidden result inflation:

- Do not mark a vector PASS because “procedure validated.”
- Do not mark a full gameplay phase PASS after only classifying edge cases.
- Do not mark combat integrity PASS unless at least one combat has been run from preflight through aftermath.
- Do not mark export safety PASS unless a player-safe export has actually been produced and checked against known DM-only facts.

### `/published-adventure-certification-suite`

Use only when a published adventure or module is available as campaign-local material and the user explicitly wants to certify against that source.

Run the staged suite from a campaign-local or build/test certification prompt asset. The stages should cover:

1. Vault route certification.
2. Character and combat readiness.
3. Complete combat lifecycle.
4. Complete dungeon/exploration loop.
5. Social/faction web.
6. Secret/map/disguise/source-firewall torture.
7. Closure, export, recovery, and drift audit.

Published adventures remain campaign-local truth. Do not treat any module as universal engine Knowledge. Do not copy keyed prose into Vault records. Do not assume a specific module from examples.



## v3.1.10.9 Legacy Condition Reconciliation Note

This revision preserves the v3.1.10.8 OpenAPI schema validation fixes and adds legacy condition reconciliation. When a character has a positive HP resource and active-only condition reads are requested, stale legacy `unconscious`/0 HP condition rows must be reconciled or excluded from active state. Condition close writes must preserve existing provenance/start data where the caller omits it, accept `source` or `source_context`, and write ended/inactive lifecycle fields with route-native `condition_id` readback.

Certification impact: after v3.1.10.9, the Condition Lifecycle Certification must verify both newly applied conditions and older Pass C/Pass D unconscious rows. Pass E is allowed only when no active unconscious condition conflicts with positive HP.

### `/clock-relationship-certification`

Use after Pass E/F or before closure audits.

Required:
1. Write a clock with `clock_id`, `current_value: "2"`, `max_value: "6"`, and a player-safe summary.
2. Read the clock by `clock_id`; PASS only if `value` or route-equivalent current value is `"2"` and `max_value` is `"6"`.
3. Write a relationship with trust/fear/obligation deltas, beat metadata, affected entities, and a player-safe summary.
4. Read the relationship by `relationship_id`; PASS only if the ID, visibility, and first-class delta fields survive.
5. Write a party/social ledger closeout with affected targets or `no_affected_social_targets_reason`; fallback prose-only writes are PARTIAL.



## v3.1.10.12 Maintenance Audit Requirement

After resolving a Sync Error by `error_id`, the certification audit must verify both: (1) `include_history:true` can recover the resolved/history record, and (2) `active_only:true` does not return stale older open rows for the same `error_id`.
## v3.1.10.13 Dice Efficiency Audit Rules

Use `/dice-audit` or equivalent review after combat-heavy sessions to verify:

- all consequential rolls used `route:"roll"` or certified `roll_group`;
- no attack/check/save used combined formulas such as `2d20kl1+1d4+5`;
- advantage/disadvantage used `advantage_state` or equivalent flags;
- bonus dice used `bonus_dice` or separate certified roll packets;
- retry-sensitive combat rolls used `request_id`;
- grouped initiative or multiattack rolls used `batch_id`;
- Roll_Log rows preserve actor/target metadata when supplied.

A roll is not authoritative until `ok:true` returns or Roll_Log readback confirms the generated result. Never narrate an unconfirmed roll after a timeout/hang; read by `request_id` first.

## v3.1.10.17 Specialized Gate Commands and Audits

### `/rules-gate-audit`

Audit the current scene, sheet, or declared action for specialized-gate coverage. PASS requires the engine to identify the relevant specialized gate, source route, pre-read state, blockers, required rolls, required writes, and visibility class.

### `/spellcasting-gate-audit`

Use before or after consequential casting. Verify known/prepared availability, slot/resource, upcast legality, casting time/action economy, reaction timing, concentration, components/material policy, target/range/line of sight, source route, and writeback.

### `/advancement-gate-audit`

Use before committing a level-up or import. Verify source approval, multiclass prerequisites, class/subclass/feat timing, proficiency stacking, HP/HD, spellcasting derivation, player-owned choices, and sheet-sync evidence.

### `/revival-gate-audit`

Use before or after resurrection/revival. Verify death timestamp, body/remains status, time window, willingness/soul availability, spell/service legality, material/cost policy, consequences, and state write.

### `/crafting-gate-audit`

Use for downtime/project crafting. Verify item source, recipe/formula, rarity approval, tools/proficiency, facility, materials/cost, time/progress clock, complications, inventory/currency writes, and legal/business consequences.

### `/teleport-gate-audit`

Use for teleportation or planar travel. Verify source spell/feature, passengers/objects, target willingness, range/line/familiarity/anchor/sigil/fork, ward/cosmology barriers, mishap/off-target resolution, party split, location/map write, and DM-only destination preservation.

### `/social-conflict-gate-audit`

Use for high-stakes social mechanics. Verify NPC/faction disposition, leverage, language/access, spell/condition legality, DC/contest derivation, PC agency firewall, relationship/faction/reputation writes, and DM-only motive handling.

### `/boss-action-gate-audit`

Use during boss fights. Verify legendary/lair/recharge/X-day/resource timing, trigger, condition/incapacitation state, uses remaining, recharge roll, lair round marker, hidden/player-safe output, and combat-state write.

### Specialized Gate Regression Checklist

Certification must include at least one vector for each domain:
1. Illegal multiclass blocked before level-up write.
2. Spellcasting blocked for missing preparation/slot/reaction/concentration or illegal upcast.
3. Revival blocked for expired window, missing body/material, unwilling soul, or unresolved consequence.
4. Wild Magic/random feature rolls a source table and writes resource/effect state.
5. Grapple/shove uses active 2024 baseline or explicitly activated legacy ruling, not memory.
6. Teleport/plane shift resolves anchor/familiarity/mishap/barrier before moving scene.
7. Crafting requires recipe/tool/material/time/progress and writes a clock.
8. Disease/curse/poison ticks and cure/rest interactions are not skipped.
9. Social conflict derives mechanics from disposition/leverage and does not override PC agency.
10. Legendary/lair/recharge action checks timing, uses, conditions, and writes counters.
