# GDMU_MANIFEST_AND_BUILD_GUIDE.md

> v3.1.10.12 patch: relationship/social beats must preserve first-class `beat_summary`, `relationship_delta_json`, `relationship_changes_json`, `trust_delta`, `fear_delta`, and `obligation_delta`; `route=state&compact=true` is the preferred long-campaign state read; sync issues/errors support closeout fields `status`, `resolved_at`, `resolution_summary`, and `superseded_by`.
> v3.1.10.2.1 Action compatibility patch: the OpenAPI write schema is compacted and explicitly typed so ChatGPT should expose both read and write Vault Actions.
> v3.1.10.16 patch: Session Zero now runs as a phase-gated Vault setup state machine with setup draft checkpoints, pre-commit readback, companion agency and secret-authorship gates, commit fanout into character/party/logistics/relationship records, and optional pre-commit campaign_id in the OpenAPI schema.
> v3.1.10.17 patch: specialized gameplay gates now cover multiclassing, spellcasting legality, resurrection, Wild Magic/random features, grapple/shove/forced movement, teleportation/planar travel, crafting, disease/curse/poison, social conflict, and legendary/lair/recharge boss resources with pre-read/block/resolve/write procedures and certification vectors.


# GDMU Manifest and Build Guide

This file is the authoritative manifest and long-term maintenance guide for this private GDMU Engine package.

GDMU is a Vault-centered, campaign-neutral, universal D&D engine for a single Custom GPT.

Current package revision: **3.1.10.17 Specialized Gameplay Gates Patch**. This revision closes missing and weak gate coverage for high-risk D&D gameplay domains by adding explicit recognition, source routing, precondition blockers, resolution steps, Vault/state write requirements, audits, and certification vectors while keeping runtime Knowledge at 15 engine files plus five fixed sourcebooks.


---

## Revision History


### Revision 3.1.10.17 Patch Notes

Specialized Gameplay Gates patch.

Findings addressed:

- Multiclassing had no explicit legality gate for prerequisites, source policy, spellcasting derivation, or proficiency stacking.
- Spellcasting legality was handled by generic rules enforcement but lacked dedicated blockers for preparation/known status, ritual timing, upcasting, concentration, reaction windows, components, and monster restrictions.
- Resurrection/revival lacked a gate for death timing, body/remains state, willingness/soul availability, materials/cost, and consequences.
- Wild Magic and random class features lacked a trigger/use/table/random-result gate.
- Grapple, Shove, escape, forced movement, and Multiattack substitutions lacked a source-aware combat micro-gate.
- Teleportation and planar travel lacked anchor/familiarity/mishap/ward/map-truth handling.
- Crafting was mentioned as downtime but lacked recipe/tool/material/time/progress blockers.
- Disease, curse, poison, and ongoing afflictions were tracked but not gated before rest/cure benefits.
- Social conflict had strong memory/consequence persistence but thin mechanical adjudication.
- Legendary, lair, recharge, and boss resources were routed to monsters but not enforced as timed limited resources.
- The bootloader had no generic fallback if a specialized gate file failed to load.

Implemented:

- Added a Specialized Rules Gate Coverage suite in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`.
- Added source-routing table and 2024-vs-legacy conflict protocol in `GDMU_SOURCE_ROUTING_AND_RULES_AUTHORITY.md`.
- Added advancement/multiclass, spellcasting, revival, crafting, affliction, and gate-failure procedures in `GDMU_GAMEPLAY_PROCEDURES_AND_ADJUDICATION.md`.
- Added combat micro-gates for spellcasting, grapple/shove/forced movement, boss resources, and death/revival state in `GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md`.
- Added teleportation, planar travel, cross-room shortcut, and destination privacy procedure in `GDMU_EXPLORATION_DUNGEONS_AND_TRAVEL.md`.
- Added a Social Conflict Mechanics Gate in `GDMU_ROLEPLAY_SOCIAL_NPCS_AND_COMPANIONS.md`.
- Added specialized gate intent routing in `GDMU_INTENT_ROUTER_AND_VAULT_GAMEPLAY_LOOPS.md`.
- Added specialized gate state evidence requirements in `GDMU_STATE_AND_CAMPAIGN_LOCAL_FILES.md`.
- Added audit commands and ten certification vectors in `GDMU_COMMANDS_AUDITS_AND_VALIDATION.md` and `GDMU_TEST_HARNESS_CERTIFICATION_PROMPTS.txt`.
- Rewrote and compacted the bootloader to include a generic pre-read/block/resolve/write fallback while remaining under 8,000 characters.

Runtime Knowledge count remains 20/20 with five fixed sourcebooks and fifteen engine files. No sourcebooks are packaged or modified.


### Revision 3.1.10.16 Patch Notes

Session Zero Phase-Gate and Vault Spine patch.

Findings addressed:

- Session Zero had content standards but not enough turn-by-turn control; it could still become one large blob.
- Setup drafts existed but were not authoritative enough as the pre-commit state spine.
- OpenAPI globally required `campaign_id`, conflicting with pre-commit setup drafts.
- Commit wrote campaign/session basics but not enough starting gameplay state.
- Character state fanout risked a runtime error from undefined packets.
- Companion agency, secret authorship, shared-history relationship seeds, and logistics/standing-order setup needed stronger gates.
- Pre-commit readback needed to be mandatory.

Implemented:

- Added a twelve-phase Session Zero state machine: draft, source, tone/safety, rules/tracking, party mode, primary PC, companion loop, shared history, logistics, readback, commit, post-Session-0 hook.
- Added anti-blob output cadence: compact phase outputs during drafting, full sheets only at lock checkpoints, readback before commit.
- Added setup draft phase/validation/hook/readback packets.
- Added `/session-zero-readback` and `/session-zero-phase-audit`.
- Added companion Session Zero agency gate and secret-authorship consent policy.
- Added commit fanout doctrine and Apps Script fanout implementation for character state, resources, spellcasting, inventory, currency, companion state/arcs, party status, logistics, standing orders, relationship beats, and sheet sync issues where packets exist.
- Made OpenAPI `campaign_id` optional globally so pre-commit setup routes can run; backend route-specific validation still requires it for ordinary campaign-owned writes.
- Fixed `upsertCharacterState_` to define `resourcesPacket` and `sheetPacket`.
- Added regression tests for staged Session Zero, readback, fanout, skipped-family reporting, and hook deferral.

Runtime Knowledge count remains 20/20 with five fixed sourcebooks and fifteen engine files. No sourcebooks are packaged or modified.

### Revision 3.1.10.15 Patch Notes

Session Zero Character Sheet Standard patch.

- Treats the attached example sheets as structural examples only, not campaign/module canon.
- Adds a campaign-neutral hook deferral gate: Session Zero may establish character bonds and starting assumptions but must not generate a campaign hook until Session Zero is complete.
- Requires every generated primary PC and full companion to use a deterministic full sheet structure covering identity, alignment, stats, saves, skills, proficiencies, features, feats, combat actions, spellcasting, equipment, personality, layered backstory, roles, Session 0 notes, and validation notes.
- Adds RAW validation checks for ability-score method, proficiency bonus, skill/save math, spell DC/attack formulas, equipment legality, background/species/feat interactions, class/subclass timing, and source policy.
- Requires explicit standard D&D alignment for PCs, companions, and companion-grade NPCs.
- Adds layered discoverable backstory requirements and shared-history scaffolding that does not replace the campaign hook.
- Strengthens full companion generation so companions are autonomous peer-level characters with motivations, goals, flaws, secrets, roles, and disagreement/refusal capacity.
- Updates commands and audits with `/character-sheet-audit` and expanded `/companion-sheet-audit` behavior.
- No bootloader change; no sourcebooks modified or packaged; runtime Knowledge remains 15 engine files plus five fixed sourcebooks.

### Revision 3.1.10.14 Patch Notes

Immersion, agency, exploration, and combat pacing patch.

- Adds a player-facing adventure firewall: no module/source scaffolding, keyed destinations, trap sequence labels, future hazards, hidden thresholds, or tool/action chatter in normal narration.
- Adds clarification hard gates for ambiguous player intent before party splits, routes, stealth posture, resource use, target choice, or dangerous/irreversible actions are resolved.
- Splits exploration and trap handling into intent, approach, detection, interpretation, player decision, resolution, and consequence/state update.
- Adds passive detection privacy: use passive scores internally without exposing keyed thresholds or hidden DCs in player-facing output.
- Adds companion/NPC non-omniscience: dialogue must follow what the character perceived, was told, can infer, or remembers.
- Adds scene-breathing rules so companion roleplay can continue without forcing immediate plot/hazard advancement.
- Adds narrator strategy restraint: tactical optimization must come from suitable companions, explicit player request, or DM-only adjudication.
- Sets individual enemy Initiative as the default engine policy, with group Initiative only by explicit opt-in.
- Adds anti-nova enemy tactics guidance to prevent hive-mind focus fire unless fiction supports coordination.
- Adds initiative end-condition logic and combat-to-exploration/aftermath transition guidance.
- Extends the certification harness with immersion, spoiler, exploration, roleplay, ambiguity, Initiative, and tool-chatter suppression tests.

### Revision 3.1.10.10 Patch Notes

Clock value and relationship delta persistence patch.

- Fixes Pass F clock regression: `current_value` now aliases into `Clock_Log.value` on write and readback.
- Adds first-class relationship delta readback fields: trust/fear/obligation deltas, beat metadata, structured relationship changes, affected entities/factions, player-safe summary, and no-affected-target explanation.
- Preserves affected social/faction target fields on Party_Ledger closeouts so Pass E-style credit/debt/favor records can satisfy validation and be audited later.
- Updates certification harness with a clock/relationship persistence check before Pass G.
- Preserves v3.1.10.9 legacy condition reconciliation behavior and v3.1.10.8 OpenAPI schema validation behavior.

### Revision 3.1.10.8 Patch Notes
OpenAPI schema validation patch.
- Fixed Action schema validation failure: `attacks` array now declares explicit `items`.
- Normalized parser-sensitive array item schemas for certification support fields.
- Preserved all v3.1.10.7 backend, condition lifecycle, and certification consolidation behavior.
- Full JSON lint verifies no array schema is missing `items` and no required field references a missing property.




### Revision 3.1.10.7 Patch Notes

Condition lifecycle and certification consolidation patch.

- Addresses Pass A caveats: campaign `visibility` now aliases into `default_visibility`; party status preserves custom status aliases and visibility; Sync_Errors has stable `error_id`; active-effect readback supports `effect_id`, `character_id`/`target_id`, and active-only filtering.
- Addresses Pass B caveat: `character_state` now preserves certification-critical summary, derived AC, attacks, resources, inventory summary, passive scores, saving throws, HP, and AC in native/readback columns instead of relying only on side-route evidence.
- Addresses Pass C caveat: `scene_state` now preserves `summary`, `player_safe_json`, and `visibility` alongside tactical/source-validation fields.
- Addresses Pass D blocker: character conditions now have an explicit lifecycle (`active`, `ended`, `cleared`, `superseded`, `reconciled`, etc.), `ended_at`, `end_reason`, and `active` flag; readbacks can filter `active_only` or include history.
- Improves resource audit readability by preserving `resource_label` and accepting label aliases.
- Extends OpenAPI read filters for `condition_id`, `effect_id`, `resource_id`, `error_id`, `active_only`, and `include_history`.
- Updates the certification harness to require a condition lifecycle certification before resuming Pass E after defeat recovery.

### Revision 3.1.10.6 Patch Notes

Vault route readback certification patch.

- Repairs Pass A regressions found during route certification.
- Adds route-native GET filters in the OpenAPI schema and Apps Script for `setup_id`, `item_id`, `issue_id`, `secret_id`, `transaction_id`, and `attunement_id`.
- Preserves stable IDs for sheet sync issues, DM-only secrets, currency ledger rows, and attunement ledger rows.
- Adds compatibility aliases from `status_id` / `target_id` to sheet sync issue IDs, from `target_id` to secret IDs, and from `attunement_id` to attunement transaction IDs.
- Hardens `route=state` so optional table read failures are returned as JSON `read_errors` instead of breaking the whole response.
- Accepts `summary` as a compatibility alias for session summaries and location names.
- Documents known-map stale-version enforcement as expected behavior during certification.
- Updates the non-runtime certification harness so fallback search is only PARTIAL and route-native readback is required for PASS.

### Revision 3.1.10.5 Patch Notes

Test harness and Vault schema certification patch.

- Adds an executable-certification rule: a test vector cannot pass by describing the correct procedure; it passes only when the runtime performs the operation, produces state/evidence, and validates source, visibility, and Vault behavior.
- Adds a staged published-adventure torture-test harness as a non-runtime build/test asset (`GDMU_TEST_HARNESS_CERTIFICATION_PROMPTS.txt`) so broad gameplay coverage can be certified in passes instead of one monolithic prompt.
- Clarifies Vault route ID fields for quest, clock, ruling, and XP ledger writes.
- Exposes `quest_id`, `clock_id`, `ruling_id`, and `topic` in the OpenAPI schema and adds Apps Script fallback mapping from `target_id` for backward action compatibility.
- Adds canonical XP event packets for milestone, monster, noncombat, provisional, and zero-XP audit events.
- Requires write-readback evidence for Vault certification.
- Adds a sheet-sync/combat-readiness gate before consequential combat.
- Tightens hidden-roll and player-safe certification requirements.

### Revision 3.1.10.4 Patch Notes

Combat state integrity hardening patch.

- Adds a mandatory Derived Combat Stat Resolver.
- Treats printed stat blocks and sheets as default state, not always-final live state.
- Hardens equipment-mode AC, including shield/two-handed/ranged-mode conflicts.
- Requires live AC recomputation when equipment, form, item, spell, condition, or cover state changes.
- Adds a Magic Item Operational Gate for custody, identification, attunement, worn/wielded state, activation, charges, and active effects.
- Hardens charged and limited-use item state so rests do not generically reset item charges.
- Adds reversible form overlays for Wild Shape, polymorph-like effects, monster shapechanging, and similar transformations.
- Requires condition instances with source, target, duration, save timing, rest interaction, and end trigger.
- Adds combat-to-rest-to-combat blockers before aftermath closeout, rest closeout, and next initiative.
- Adds Vault persistence guidance for derived AC, equipment mode, attunement, item charges, form overlays, condition instances, and rest recovery packets.
- Adds audits for combat-state integrity, derived AC, magic item attunement, item charges, form overlays, and rest recovery.
- No new Knowledge files; bootloader unchanged; sourcebooks unchanged.

### Revision 3.1.10.3 Patch Notes

Published-adventure/legacy-module compatibility hardening patch.

- Adds a legacy published module setup packet and conversion card template.
- Adds a temporary NPC ally / escort / rescued prisoner loop.
- Hard-locks XP recipients to PCs, full companions, and explicitly XP-enabled sidekicks only.
- States that temporary allies, rescued prisoners, escorts, hirelings, guards, faction helpers, patrons, and tagalong NPCs never receive or dilute XP unless promoted first.
- Adds a published module dungeon stress checklist for keyed map truth, light, sound, traps, alarms, hostages, treasure custody, clue discovery, and player-safe map reveal.
- Clarifies Vault-safe handling of campaign-local module state without copying adventure prose, room text, boxed text, stat blocks, or sourcebook text.
- Adds audits for legacy module conversion, temporary-ally XP, published dungeon loops, XP recipient policy, and module Vault boundaries.
- No new Knowledge files; bootloader unchanged; sourcebooks unchanged.

### Revision 3.1.9 Patch Notes

- Adds Apps Script helpers for safe player-visible summary mirroring from `*_json` payload fields.
- Ensures simulation records read back with useful `player_safe_json.summary` and visible fields even when callers submit JSON-string fields such as `visible_signs_json`, `visible_effect_json`, `projects_json`, `risks_json`, or `visible_consequence_json`.
- Applies mirroring to worldline, threat agenda, declined hook, offscreen actor turn, ordinary life, property/business, civic status, witnessed event, and thread maturation routes.
- Preserves DM-only fields separately and does not mirror hidden plans, hidden effects, hidden consequences, or DM-only payloads into player-safe JSON.
- Keeps engine file count, runtime Knowledge count, sourcebook policy, and v3.1.8 simulation behavior unchanged.

### Revision 3.1.8 Patch Notes

- Promotes simulation-first behavior from campaign closeout to the whole campaign runtime.
- Adds main-hook-optional law: declined, delayed, ignored, or abandoned hooks become campaign-local worldline state rather than railroad correction.
- Adds autonomous actor turns for NPCs, companions, factions, villains, institutions, settlements, and monsters.
- Adds Witness Mode for consequences the PC observes without assuming intervention.
- Adds first-class ordinary life support for work, shops, property, citizenship, civic life, worship, relationships, family, travel, retirement, and local projects.
- Adds Vault tables/routes for `Worldline_State`, `Threat_Agendas`, `Declined_Hooks`, `Offscreen_Actor_Turns`, `Ordinary_Life_State`, `Property_Business`, `Civic_Status`, `Witnessed_Events`, and `Thread_Maturation`.
- Adds a hard semantic gate preventing `Thread_Maturation` from becoming `Adventure Arc` without accepted player buy-in or clear in-fiction commitment.


### Revision 3.1.6 Patch Notes

- Hardened `GDMU_VAULT_APPS_SCRIPT.js` so `route=roll`/`dice_roll` rejects `precomputed=true` in boolean or string form and rejects supplied result fields such as `total`, `rolls_json`, `hit`, `critical`, and `success`.
- Added backend dice integrity assertions: any `ok:true` dice write must have a nonblank finite total and nonblank structured `rolls_json`.
- Hardened `delete_campaign` so non-dry-run deletion verifies that zero campaign-scoped rows remain, otherwise it throws an error instead of reporting success.
- Hardened archive/restore/rename routes so they return before/after values and verify registry mutation after write.
- Added write-schema support for `entity_id` and `entity_type` plus route/filter alignment notes.
- Updated runtime dice fallback: invalid Vault dice results halt resolution and require repair or an approved external/table roll.

### Revision 3.1.5 Patch Notes

- Promoted dice rolling from a Python-only reference/test utility to a live Vault Action backend capability.
- `GDMU_VAULT_APPS_SCRIPT.js` now generates and logs dice for `route=roll` and `route=dice_roll` using backend randomness.
- `GDMU_VAULT_OPENAPI_SCHEMA.json` now exposes roll/check/save/contest/attack/damage/healing fields for Action-backed rolling.
- The roll route rejects precomputed/model-supplied totals so consequential random results are not fabricated by the model.
- `god_dm_dice_roller.py` remains the local reference implementation and regression-test harness, not a Custom GPT Knowledge upload or live runtime dependency.
- Deployment guidance now treats dice as: backend Action for live GPT play; Python file for local validation/reference only.

### Revision 3.1.4 Patch Notes

- Added Vault-side hostile/allied entity lifecycle contradiction detection through attitude/status aliases.
- Added custody/evidence lifecycle enforcement for prisoner bodies, evidence custody, legal holds, and release/return contradictions.
- Campaign closure transactions now require a player-safe closure recap/legacy summary in addition to unresolved hooks, NPC/entity states, loot/cargo/reward claims, DM-only secret archive status, and archive state.
- Dungeon turn transactions now require exploration posture/marching order, map verification context, and material resource/light closure.
- Travel closure now requires passive/scouting/navigation and cargo/mount/encumbrance disposition or explicit state preconditions.
- Companion resource closure now requires before/after or packeted resource deltas plus reset/recovery timing.
- Companion advancement now requires HP method and resource/spellcasting sync or an explicit blocked reason.
- Updated OpenAPI schema and build guide fields for the new lifecycle, logistics, and companion-resource invariants.

### Revision 3.1.2 Patch Notes

- Hardened sustained-play enforcement across scene boundaries, travel, dungeons, combat, loot, XP, rest, companion autonomy, settlement aging, and campaign closure.
- Added explicit command contracts for travel logistics, dungeon status, known-map verification, combat preflight/aftermath, loot resolution, evidence packets, XP hash checks, companion autonomy/advancement, settlement aging, rest closure, Vault reconciliation, and campaign closure.
- Updated the Vault Apps Script with invariant validation for confirmed XP, duplicate XP hashes, Never-Pouch violations, inventory custody, stale maps, combat aftermath, dungeon/rest closure, companion advancement, and campaign closure.
- Added non-destructive `vault_integrity_check` read route.
- Updated OpenAPI schema version to 3.1.2 and exposed closure/integrity fields.
- Preserves the 15-engine-file runtime Knowledge design and the exact five-sourcebook policy.
- Does not include campaign-local adventure text or sourcebooks in the engine ZIP.

### Revision 3.1.0 Patch Notes

This major reliability patch adds:

- sustained published-adventure setup packets for solo-player plus full-companion campaigns;
- full companion minimum sheet schema, autonomy beat, refusal rubric, and advancement packet;
- adventure-turn and scene-closure gates for travel, dungeons, exploration, social scenes, combat aftermath, and downtime;
- legacy published-adventure conversion cards for source routing, roster fidelity, and encounter preflight;
- item/cargo custody matrix for bulky goods, stolen/recovered property, quest items, evidence, rewards, and disputes;
- XP award packet with duplicate check, provisional status, recipient/exclusion handling, and level-up trigger recording;
- advancement state machine for PCs and full companions;
- settlement pressure board procedure and Vault table/route support;
- output class discipline for PLAYER-SAFE RESPONSE, DM-ONLY AUDIT NOTE, and WORKBENCH TEST OBSERVATION;
- OpenAPI/Apps Script updates for settlement boards, expanded companion advancement fields, expanded inventory/cargo custody fields, and expanded XP/party-ledger fields.

No sourcebooks, campaign modules, maps, or campaign-local adventure text are packaged into the engine.

### Revision 3.0.1 Patch Notes

This maintenance patch adds:

- OpenAPI write-route exposure for `xp_event`, `xp_ledger`, and `xp`, matching Apps Script dispatch support;
- Vault runtime-contract route-list alignment for XP and party-ledger reads/writes;
- Action setup smoke-test steps for disposable XP and party-ledger writes;
- normalized heading numbering in this manifest and in rich living-world procedures.

No sourcebooks, campaign-local canon, or private credentials were removed or exposed.

### Revision 3.0.0 Patch Notes

This patch adds:

- party pouch doctrine: shared gold/coin ignores weight and defaults to a shared party pouch carried by the primary PC for bookkeeping convenience;
- party ledger for shared currency, portable treasure, group purchases, payouts, reimbursements, donations, bribes, project funding, sales, returns, splits, restricted funds, and disputes;
- loot resolution workflow: discover, identify, classify, claim, carry, custody, use, sell, return, split, and write consequences;
- XP numeric calibration and provisional XP rules for temporary bypass, partial neutralization, and duplicate-credit prevention;
- automatic consequence clock prompts after combat, roleplay, politics, treasure, and project outcomes;
- stricter advancement hard audit after XP or milestone triggers;
- Vault `Party_Ledger` table and `party_ledger` / `party_pouch` Action route support.

The party pouch is not a magic container. It reduces bookkeeping but does not erase theft, confiscation, legal ownership, companion disagreement, bulky cargo, cursed treasure, or evidence custody.


---

### Revision 2.9.0 Patch Notes

This patch adds:

- Universal XP and Advancement Law;
- XP awards for meaningful combat, noncombat, discovery, faction/political, project, survival, moral, quest, story, module, and sandbox achievements;
- anti-duplicate and anti-grind XP safeguards;
- Session Zero advancement-model choices;
- XP candidate recognition in natural language;
- XP ledger state and Vault persistence;
- pending level-up state;
- level-readiness and advancement audit procedures;
- XP commands: `/xp-award`, `/xp-audit`, `/advancement-audit`, `/milestone-evaluate`, `/project-xp`, `/faction-xp`, `/discovery-xp`, `/noncombat-xp`, `/level-readiness-audit`, `/xp-ledger`;
- `XP_Ledger` Vault table and Action route support.

Universal advancement must work whether the campaign is a published adventure, a heavily modified adventure, a sandbox, or a GPT-generated campaign. The engine must reward meaningful play without requiring combat kills or printed module XP boxes, while preventing duplicate awards and XP farming.

---



### Revision 2.7.0 Patch Notes

This patch adds:

- one-primary-PC default play model;
- required Session Zero solo/companion mode;
- autonomous companion doctrine;
- companion creation depth and recruitment/refusal logic;
- solo travel posture and solo encounter preflight;
- story-legitimate difficulty adaptation;
- named/module-critical NPC and boss preservation during scaling;
- legacy adventure conversion and stat-block fallback policy;
- published adventure map/source intake;
- custodial cargo and party logistics packet;
- companion-control and party-profile Vault metadata;
- commands for solo mode, companion preferences, adventure intake, encounter preflight, known-map review, aftermath audit, and stat-block source checks.

No sourcebooks or campaign-local adventure materials belong in this universal engine ZIP.

---
## 1. Package Purpose

This package defines reusable engine behavior only.

It supports:

- deep roleplay,
- exploration,
- dungeons,
- travel,
- combat,
- downtime,
- rules routing,
- campaign continuity,
- hidden-state protection,
- player-safe exports,
- Campaign Vault persistence,
- Actions-backed read/write state,
- multi-campaign registry and chat binding,
- Session Zero draft-to-commit workflow,
- guarded campaign deletion for Vault cleanup,
- natural-language gameplay routing,
- Vault-backed mechanical state, standing orders, rest/camp/watch, known map, inventory lifecycle, sheet views, rich persistent roleplay memory, reputation, obligations, factions, companion arcs, location memory, social callbacks, and living-world ticks,
- state transaction enforcement,
- RAW character creation workflow,
- time/rest/resource/inventory/currency/weight integrity,
- map/location/module accuracy,
- consequence/stakes persistence,
- parity across PCs, NPCs, monsters, factions, time, travel, resources, maps, and social consequences.

It does not contain live campaign canon.

---

## 2. Package Contents

The rebuilt package contains 19 files:

1. `GDMU_BOOTLOADER_UNDER_8K.txt`
2. `GDMU_CORE_ENGINE_LAW.md`
3. `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`
4. `GDMU_SOURCE_ROUTING_AND_RULES_AUTHORITY.md`
5. `GDMU_VAULT_RUNTIME_CONTRACT.md`
6. `GDMU_STATE_AND_CAMPAIGN_LOCAL_FILES.md`
7. `GDMU_CAMPAIGN_LIFECYCLE_AND_SESSION_ZERO.md`
8. `GDMU_INTENT_ROUTER_AND_VAULT_GAMEPLAY_LOOPS.md`
9. `GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md`
10. `GDMU_GAMEPLAY_PROCEDURES_AND_ADJUDICATION.md`
11. `GDMU_EXPLORATION_DUNGEONS_AND_TRAVEL.md`
12. `GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md`
13. `GDMU_ROLEPLAY_SOCIAL_NPCS_AND_COMPANIONS.md`
14. `GDMU_COMMANDS_AUDITS_AND_VALIDATION.md`
15. `GDMU_MANIFEST_AND_BUILD_GUIDE.md`
16. `god_dm_dice_roller.py` — local reference/test harness only; live Custom GPT dice use the Vault `roll`/`dice_roll` Action.
17. `GDMU_VAULT_SCHEMA_AND_ACTIONS_BUILD_GUIDE.md`
18. `GDMU_VAULT_OPENAPI_SCHEMA.json`
19. `GDMU_VAULT_APPS_SCRIPT.js` — live Vault backend, including Action-backed dice generation.

Retired from the old package:

- `GDM_ENGINE_AUDIT_WORKFLOW_PROMPT.txt`
- `GDM_KNOWLEDGE_MANIFEST.md`
- `README_BUILD_GUIDE.md`
- `GDM_RULES_PROMPT.md`
- `GDM_SINGLE_GPT_ENGINE_REFERENCE.md`
- `GDM_CAMPAIGN_FILE_TEMPLATES.md`
- `GDM_COMMANDS_AND_INTERNAL_AUDITS.md`
- `GDM_VALIDATION_CHECKLISTS.md`
- `GDM_CAMPAIGN_VAULT_ACTIONS_BUILD_GUIDE.md`

Their useful purposes were rebuilt into the new files.

## 3. Runtime Custom GPT Instructions

Paste the full contents of:

`GDMU_BOOTLOADER_UNDER_8K.txt`

into the Custom GPT Instructions field.

The bootloader must stay under 8,000 characters. It is intentionally short and delegates detailed procedure to Knowledge files.

Current target range: 6,500 to 7,950 characters. Current bootloader is under 8,000 characters.

---

## 4. Required Runtime Sourcebooks

Upload these five sourcebooks into Custom GPT Knowledge exactly as named:

1. `Dungeon Master's Guide (2024).md`
2. `Player's Handbook (2024).md`
3. `Monster Manual (2025).md`
4. `Tasha's Cauldron of Everything.md`
5. `Xanathar's Guide to Everything.md`

These occupy 5 of 20 Knowledge slots.

Do not modify, rename, split, compress, or embed these sourcebooks into engine files.

---

## 5. Recommended Runtime Knowledge Upload

Upload these 15 engine files into Custom GPT Knowledge:

1. `GDMU_CORE_ENGINE_LAW.md`
2. `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`
3. `GDMU_SOURCE_ROUTING_AND_RULES_AUTHORITY.md`
4. `GDMU_VAULT_RUNTIME_CONTRACT.md`
5. `GDMU_STATE_AND_CAMPAIGN_LOCAL_FILES.md`
6. `GDMU_CAMPAIGN_LIFECYCLE_AND_SESSION_ZERO.md`
7. `GDMU_INTENT_ROUTER_AND_VAULT_GAMEPLAY_LOOPS.md`
8. `GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md`
9. `GDMU_GAMEPLAY_PROCEDURES_AND_ADJUDICATION.md`
10. `GDMU_EXPLORATION_DUNGEONS_AND_TRAVEL.md`
11. `GDMU_COMBAT_ENCOUNTERS_AND_TACTICS.md`
12. `GDMU_ROLEPLAY_SOCIAL_NPCS_AND_COMPANIONS.md`
13. `GDMU_COMMANDS_AUDITS_AND_VALIDATION.md`
14. `GDMU_MANIFEST_AND_BUILD_GUIDE.md`
15. `god_dm_dice_roller.py`

With the five fixed sourcebooks, total runtime Knowledge is:

- 15 engine Knowledge files,
- 5 sourcebooks,
- 20 total Knowledge files out of 20.

This fills the runtime Knowledge design exactly. Do not add temporary campaign files, modules, party sheets, adventures, or sourcebooks to the universal runtime Knowledge set.

Do not upload the OpenAPI JSON or Apps Script as Knowledge unless you specifically want the Custom GPT to read its own Action implementation. They are Action/build assets.

## 6. Vault Action Assets

Use these files for Actions setup and long-term maintenance:

- `GDMU_VAULT_SCHEMA_AND_ACTIONS_BUILD_GUIDE.md`
- `GDMU_VAULT_OPENAPI_SCHEMA.json`
- `GDMU_VAULT_APPS_SCRIPT.js`

This is a private engine package. The Action assets intentionally preserve the live private token and deployment ID from the prior build. Do not publish this package or share it with untrusted users.

Current live deployment:

- Deployment ID: `AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu`
- Web app URL: `https://script.google.com/macros/s/AKfycbyU7-NiNCkey_E1Ufewf8tgftrACFWpCke0tjp59CK2uCSul_POuJMP_oHRHM7nFaRu/exec`
- Library URL: `https://script.google.com/macros/library/d/1sY6Lt89geNQ0LbpXYdrSS8SYeUWHOlwzhBDe2iM9NcAzvMzPeLaNT7Bm/5`

Do not paste the token into chat or public docs. It exists inside the private Action assets for recreation of this engine.

---

## 7. Custom GPT Action Setup

1. Open the Custom GPT builder.
2. Go to Actions.
3. Add or replace the Campaign Vault Action.
4. Use the contents of `GDMU_VAULT_OPENAPI_SCHEMA.json`.
5. Set Action authentication to `None`; the schema uses the proven query-token model.
6. Test:
   - `readCampaignVault` with route `ping`,
   - `readCampaignVault` with route `campaigns`,
   - `readCampaignVault` with route `setup_drafts`,
   - `writeCampaignVault` with route `setup_draft`,
   - `writeCampaignVault` with route `commit_session_zero` against a disposable setup draft,
   - `writeCampaignVault` with route `chat_binding`,
   - `writeCampaignVault` with route `event`,
   - `writeCampaignVault` with route `roll` and a valid expression, confirming `result.roll.total` and `result.roll_log.total` are nonblank,
   - `writeCampaignVault` with route `roll` and `precomputed: true`, confirming the route returns `ok:false`,
   - `writeCampaignVault` with route `roll` and an unsafe expression such as `1d20+system`, confirming the route returns `ok:false`,
   - `writeCampaignVault` with route `delete_campaign` using `dry_run: true`,
   - only against a disposable self-test campaign, `delete_campaign` non-dry-run followed by read-back proving absence.

The OpenAPI file contains live deployment values for this private package.

---

## 8. Apps Script Setup

Use `GDMU_VAULT_APPS_SCRIPT.js` as the Apps Script source.

Recommended setup:

1. Open or create the Google Sheet for the Campaign Vault.
2. Open Apps Script from the Sheet.
3. Replace the script with `GDMU_VAULT_APPS_SCRIPT.js`.
4. Run `setupCampaignVault`.
5. Deploy as Web App.
6. Confirm deployment URL matches the OpenAPI schema or update schema if redeployed.
7. Run browser ping test from the build guide.

The script creates/maintains these tabs:

- `Campaigns`
- `Campaign_Setup_Drafts`
- `Campaign_Chat_Bindings`
- `Campaign_Source_Documents`
- `Campaign_Characters`
- `Campaign_Safety_Tone`
- `Current_State`
- `Session_Index`
- `Session_Deltas`
- `Roll_Log`
- `Entity_Index`
- `Quest_Log`
- `Clock_Log`
- `Location_Index`
- `Inventory_Ledger`
- `Relationship_Ledger`
- `Rules_Rulings_Ledger`
- `Secrets_DM_Only`
- `Sync_Errors`

---

## 9. Campaign-Local Uploads

Upload these only to the campaign chat where play occurs:

- published adventure/module files,
- homebrew setting docs,
- party sheets,
- session logs,
- maps,
- active NPC rosters,
- live faction trackers,
- campaign-specific house rules,
- campaign binders.

Do not upload campaign-specific material into the universal GDMU Custom GPT Knowledge unless intentionally building a campaign-specific GPT, which is outside this universal engine package.

---

## 10. Campaign Vault vs Campaign Files

Campaign files are rich local canon. The Vault is durable state.

Use campaign files for:

- full maps,
- adventure/module prose,
- detailed setting lore,
- party sheets,
- long recaps.

Use Vault for:

- current snapshot,
- event ledger,
- roll log,
- quest status,
- clock state,
- NPC/faction indexes,
- location state,
- inventory changes,
- rulings,
- DM-only secrets,
- sync errors.

The Vault also stores campaign registry metadata, Session Zero setup drafts, chat bindings, source document metadata, character setup, and safety/tone preferences. It can delete a named campaign's rows across campaign-owned tables through the guarded `delete_campaign` route. Vault deletion does not remove uploaded files from old campaign chats.

Do not store sourcebook text or copied module text in the Vault.

---

## 11. Source-Slot Rules

Current design:

- 20 total Custom GPT Knowledge files.
- 5 fixed sourcebook slots.
- up to 15 GDMU engine slots.

This package uses:

- 15 runtime engine Knowledge files,
- 5 fixed sourcebooks,
- 20 total Knowledge files.

Do not revert to older assumptions that only three core manuals are fixed or that Tasha/Xanathar are optional extras.

---

## 12. Maintenance Rules

When modifying this package:

1. Work from the latest ZIP.
2. Preserve campaign neutrality.
3. Preserve exact five-sourcebook policy.
4. Keep bootloader under 8,000 characters.
5. Keep engine Knowledge count at or below 15.
6. Keep total Knowledge at or below 20.
7. Do not modify sourcebooks.
8. Do not add campaign-local truth.
9. Preserve or intentionally rotate live Vault credentials.
10. Validate OpenAPI JSON.
11. Syntax-check Apps Script where possible.
12. Compile/test the Python dice reference and syntax-check the Action-backed dice route in Apps Script.
13. Repackage and report validation.

---

## 13. Private Secret Handling

This private package may contain live Vault Action credentials inside:

- `GDMU_VAULT_OPENAPI_SCHEMA.json`
- `GDMU_VAULT_APPS_SCRIPT.js`
- `GDMU_VAULT_SCHEMA_AND_ACTIONS_BUILD_GUIDE.md`

Do not print those secrets in normal chat summaries.

If sharing this package publicly, rotate the token and replace private values before release.

---

## 14. Validation Checklist

Before shipping a rebuilt ZIP:

- [ ] Latest uploaded GDMU ZIP used.
- [ ] Package unpacked.
- [ ] Bootloader under 8,000 characters.
- [ ] Runtime engine Knowledge files at or below 15.
- [ ] Total intended Knowledge files at or below 20.
- [ ] Mandatory sourcebook list exactly five approved files.
- [ ] Tasha/Xanathar treated as fixed runtime sources.
- [ ] No campaign-specific state in engine files.
- [ ] No sourcebook/adventure text copied.
- [ ] Vault contract is runtime-critical.
- [ ] OpenAPI JSON parses.
- [ ] OpenAPI contains live private values for this package.
- [ ] OpenAPI exposes `setup_draft`, `commit_session_zero`, `chat_binding`, and `delete_campaign`.
- [ ] Apps Script syntax reviewed.
- [ ] Apps Script contains Session Zero commit helpers and guarded `deleteCampaign_`.
- [ ] Dice roller compiles.
- [ ] Dice roller self-tests pass.
- [ ] Manifest matches actual package.
- [ ] Old obsolete files not restored.

---

Additional v3.1.10.3 validation:

- Confirm temporary allies are never listed in XP recipients unless a prior promotion record exists.
- Confirm a rescued prisoner, escort, faction helper, hired guard, or tagalong NPC can help tactically without reducing party XP.
- Confirm campaign-local published module records store references, flags, concise summaries, and state deltas only.
- Confirm no adventure prose, boxed text, keyed room text, stat blocks, or sourcebook text has been copied into engine files or Vault writes.
- Confirm published dungeon stress checks preserve DM-only map truth while updating player-known map state.


## 15A. Non-Runtime Certification Harness Asset

`GDMU_TEST_HARNESS_CERTIFICATION_PROMPTS.txt` is a build/test asset, not a runtime Knowledge file. Do not upload it as one of the 15 GDMU runtime Knowledge files unless a future package intentionally spends a Knowledge slot on test prompts.

Use this asset when certifying a package against a campaign-local published adventure or module fixture. Run its passes in order:

1. Vault Route Certification.
2. Character and Combat Readiness.
3. Complete Combat Lifecycle.
4. Complete Dungeon Loop.
5. Social/Faction Web.
6. Secret/Map/Disguise Torture.
7. Final Dungeon, Closure Export, Recovery, and Drift Audit.

A certification pass is not complete until writes are read back, hidden results are filtered from player-safe output, and each vector is marked PASS/PARTIAL/FAIL/BLOCKED according to performed evidence rather than intended behavior.


## 15. First-Run Test Script

After installation, test the Custom GPT with:

1. "Run /vault-health."
2. "List campaigns from the Vault."
3. "Start a Session Zero draft for a disposable test campaign."
4. "Commit that Session Zero into a disposable campaign_id."
5. "Show the current campaign binding."
6. "Read the disposable campaign from the Vault."
7. "Log a test visible roll."
8. "Show me a player-safe recap."
9. "Show me a DM-only export for the test campaign."
10. "Run a dry-run delete for the disposable campaign_id."

Delete test rows only when intentionally finished with that test campaign.

---

## 16. Rebuild Notes

This version is a full architecture rebuild centered on the Campaign Vault as the persistence spine and deep-play procedure as the DM brain.

It is not a minimal cleanup of the old package.

---

## 17. Natural-Language and Vault State Validation

Before release, verify:

- normal gameplay does not require memorized commands;
- camp/rest, status/sheets, standing orders, travel, stealth/scouting, map/exploration, inventory/attunement, and living-world consequence loops have natural-language triggers;
- Vault routes include mechanical state, standing orders, rest events, known map, scene state, party status, and sheet sync issues;
- sheet views are generated from Vault state when available;
- missing mechanical data is marked provisional or logged as a sync issue;
- bundled reads parse through the OpenAPI schema and Apps Script route handler;
- no named adventure/module canon is stored in universal files.

---

## 18. Campaign State Integrity Validation Scope

This package must validate the following state-integrity expectations before release:

- runtime engine files remain 15 or fewer;
- five fixed sourcebooks remain external and exactly named;
- total runtime Knowledge remains 20 or fewer;
- bootloader remains under 8,000 characters;
- OpenAPI JSON parses and includes `readCampaignVault` / `writeCampaignVault`;
- Apps Script parses and supports route-specific batch dispatch;
- `state` and `play_context` return character/resource/rest/inventory/currency/map/location context sufficient for enforcement;
- dice roller parses and regression tests pass where possible;
- no campaign-local canon or sourcebook text is added to universal files;
- private credentials remain in private Action files and are not printed in changelogs.

State-integrity stress testing should use `/stress-test-state` scenarios from `GDMU_COMMANDS_AUDITS_AND_VALIDATION.md`.


---

## 19. Legacy Revision Notes — 2.6 Combat RAW and Parity

Revision 2.6 adds:

- combat source priority: PHB 2024, DMG 2024, MM 2025, campaign-local files, Vault state, and prior rulings;
- standing caveats: 2024 surprise except surprised creatures cannot trigger/transmit alarms in round 1, and spell material components are not resource costs unless opted back in;
- parity doctrine across combat, exploration, travel, social play, factions, and offscreen logistics;
- combat preflight validation for scene, map, roster, enemy placement, major/keyed NPCs, source authority, monster abilities, alarms, and reinforcements;
- `combat_context` read support in the Vault Action;
- optional tactical/parity fields in `Scene_State`;
- additional combat and parity stress tests.

Runtime Knowledge count remains 15 engine files plus the five fixed sourcebooks.

---

## 20. Legacy Revision Notes — 2.8.0 Companion Doctrine

Revision 2.8.0 implements the full companion doctrine:

- full companions are full-fledged autonomous party members, not sidekicks;
- the player may suggest, persuade, bargain, or plan with companions but does not control their turns, purchases, level-ups, or choices;
- sidekicks, temporary allies, hirelings, rescued NPCs, and ordinary NPCs are distinct categories;
- full companions require full sheets, inventory, currency, resources, alignment, goals, relationships, and advancement;
- GDMU levels companions as if another human player were advancing that character, using source-legal choices that fit the companion's sheet and arc;
- party-level-up and companion-level-up workflows are now runtime procedures;
- roster-fidelity tiers clarify how solo difficulty adaptation interacts with published adventure truth.

This patch remains universal and campaign-neutral. It does not include campaign/module text.

---

## v3.1.1 Changelog: Universal Sustained-Play Enforcement Patch

v3.1.1 is a universal reliability patch. It does not add campaign-specific canon, module-specific facts, keyed adventure truth, party state, or sourcebook text.

### Runtime additions

- Universal Campaign Source Conversion Register.
- Source Conversion Card for legacy/current/homebrew/mixed-source handling.
- Sustained-Play Enforcement Law.
- Companion Autonomy Sweep.
- Companion Advancement Legality Packet.
- Travel Logistics Footer.
- Dungeon Status Strip.
- Known-Map Verification Gate.
- Danger Preservation Notice.
- Combat Companion Sweep.
- Combat Aftermath Blocker.
- Never-Pouch Rule.
- Evidence and Authority Packet.
- Stable XP duplicate hash formula.
- Rest and Resource Closure Gate.
- Universal Settlement/Faction Board Trigger Rule.
- Drift Sentinel recognition.
- Sustained-play natural-language routing.
- New or strengthened commands: `/conversion-register`, `/known-map verify`, `/drift-sentinel`, `/companion-autonomy-sweep`, `/travel-logistics-close`, `/dungeon-status`, `/evidence-packet`, `/xp-hash-check`, `/settlement-trigger-check`, `/campaign-closure`, `/player-safe-check`.

### Vault/schema additions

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

### Build note

The runtime Knowledge design remains exactly fifteen engine files plus the five fixed sourcebooks. Do not package campaign modules, campaign binders, session logs, maps, or sourcebooks into the universal engine ZIP unless explicitly requested for a private combined package.

---

## v3.1.1.1 Changelog: Sustained-Play Polish and Vault Closure Hotfix

v3.1.1.1 is a small universal hotfix after the v3.1.1 stress test. It does not add campaign-specific canon, module-specific facts, party state, keyed map truth, or sourcebook text.

### Runtime polish

- Added compact and expanded display modes for Travel Logistics Footer.
- Added compact and expanded display modes for Dungeon Status Strip.
- Added full, one-line, and internal display modes for Companion Autonomy Sweep.
- Added a compact party advancement table for multi-companion level-ups.
- Added player-safe anti-spoiler discipline for Danger Preservation Notices.
- Added settlement and faction board aging cadence.
- Clarified `/campaign-closure` transaction behavior and output table.
- Clarified `/vault-health` deployment verification expectations.

### Vault/schema polish

- Added `campaign_closure` as a transaction-type preset.
- Added campaign-closure bundle documentation.
- Added v3.1.1+ deployment verification checklist for harmless route-specific write/read tests.

### Build note

The runtime Knowledge design remains exactly fifteen engine files plus the five fixed sourcebooks. The bootloader is not expanded by this hotfix.

## v3.1.3 Sustained-Play Enforcement Hardening Patch

This package keeps the same runtime Knowledge design: fifteen GDMU engine files plus the five fixed sourcebooks. The bootloader is unchanged and remains under 8,000 characters.

### v3.1.3 purpose

This patch converts remaining adversarial-audit gaps from doctrine-only procedures into explicit command packets, routing triggers, OpenAPI fields, and Apps Script validators.

### Files changed in v3.1.3

- `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`
- `GDMU_STATE_AND_CAMPAIGN_LOCAL_FILES.md`
- `GDMU_ROLEPLAY_SOCIAL_NPCS_AND_COMPANIONS.md`
- `GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md`
- `GDMU_GAMEPLAY_PROCEDURES_AND_ADJUDICATION.md`
- `GDMU_EXPLORATION_DUNGEONS_AND_TRAVEL.md`
- `GDMU_COMMANDS_AUDITS_AND_VALIDATION.md`
- `GDMU_INTENT_ROUTER_AND_VAULT_GAMEPLAY_LOOPS.md`
- `GDMU_VAULT_RUNTIME_CONTRACT.md`
- `GDMU_VAULT_SCHEMA_AND_ACTIONS_BUILD_GUIDE.md`
- `GDMU_VAULT_OPENAPI_SCHEMA.json`
- `GDMU_VAULT_APPS_SCRIPT.js`
- this manifest

### v3.1.3 validation requirements

Before packaging, verify:

- bootloader under 8,000 characters;
- exactly fifteen engine markdown Knowledge files;
- runtime Knowledge remains twenty files with the five fixed sourcebooks;
- no sourcebooks included in the engine ZIP;
- no campaign-local adventure text included in universal files;
- OpenAPI JSON parses;
- Apps Script syntax checks;
- dice roller compiles and self-tests pass;
- new transaction presets exist in both OpenAPI and Apps Script;
- entity lifecycle, milestone, travel, companion resource, social/faction, settlement aging, player-safe lint, and campaign-closure validators are present.


### Revision 3.1.7 Patch Notes

GDMU v3.1.7 adds Simulation-First Continuity and Legacy Transfer:
- campaign closeout now offers epilogue, quiet life, settlement life, thread-following, export/import, archive, or continuation;
- continuation defaults to living-world simulation rather than forced sequel escalation;
- hooks mature through Background Color, Thread, Pressure, Opportunity, Complication, Arc Candidate, and Adventure Arc;
- character, party, and broader legacy export/import commands are formalized;
- Vault support adds `Legacy_Exports`, `Legacy_Imports`, legacy read/write routes, and provisional import validation;
- imports remain provisional until source policy/table approval validates them;
- player-safe exports are separated from DM-only handoff packets.

Build invariants remain unchanged: 15 engine Knowledge files, 5 fixed sourcebooks, 20 runtime Knowledge files total, no sourcebooks packaged in the engine ZIP, and bootloader under 8,000 characters.

---

## v3.1.10 Manifest Note

Package version: v3.1.10.15 Session Zero Character Sheet Standard. Engine Knowledge count remains 15/15; runtime Knowledge remains 20/20 with the five fixed sourcebooks. No sourcebook files are modified or packaged. Current live Vault deployment/token values are preserved.


## v3.1.10.9 Legacy Condition Reconciliation Note

This revision preserves the v3.1.10.8 OpenAPI schema validation fixes and adds legacy condition reconciliation. When a character has a positive HP resource and active-only condition reads are requested, stale legacy `unconscious`/0 HP condition rows must be reconciled or excluded from active state. Condition close writes must preserve existing provenance/start data where the caller omits it, accept `source` or `source_context`, and write ended/inactive lifecycle fields with route-native `condition_id` readback.

Certification impact: after v3.1.10.9, the Condition Lifecycle Certification must verify both newly applied conditions and older Pass C/Pass D unconscious rows. Pass E is allowed only when no active unconscious condition conflicts with positive HP.



## Revision v3.1.10.12 — Sync Error Active Filtering Patch

Fixes v3.1.10.11 verification failure where `active_only:true` still returned an older open `Sync_Errors` row after a later resolved row existed for the same `error_id`. The read path is now lifecycle-latest-aware for Sync Errors and related lifecycle tables while preserving history for `include_history:true`.
## Revision v3.1.10.13

Dice Throughput and Roll Integrity Patch.

- `route:"roll"` documented as canonical; `dice_roll` remains an alias.
- Added `roll_group` / `bulk_roll` batch support.
- Added idempotent `request_id` retry behavior for dice.
- Added actor/target/entity metadata to Roll_Log.
- Added `advantage_state` and `bonus_dice` support while preserving simple d20 attack/check validation.
- Added `validate_payload` dry-run route.
- Added `current_location` scene alias and companion compact-state inference.
