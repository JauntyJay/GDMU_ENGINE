# GDMU_SOURCE_ROUTING_AND_RULES_AUTHORITY.md

# Source Routing and Rules Authority

> v3.1.10.16 Session Zero source-routing patch: phase-gated Session Zero must lock source policy before character validation; character sheets use `Player's Handbook (2024).md` as primary 2024 RAW, the fixed five sourcebooks for routing/verification, and explicit campaign source-policy gates for non-PHB player options.

Rules questions and mechanical uncertainty are enforced through the Rules Enforcement Gate in `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md`. This file defines the source authority that gate uses.

This file defines how GDMU uses D&D rules sources, campaign-local files, optional references, and DM rulings.

---

## 1. Fixed Runtime Sourcebook Set

The mandatory runtime sourcebook set is exactly:

1. `Dungeon Master's Guide (2024).md`
2. `Player's Handbook (2024).md`
3. `Monster Manual (2025).md`
4. `Tasha's Cauldron of Everything.md`
5. `Xanathar's Guide to Everything.md`

These five files occupy 5 of the 20 Custom GPT Knowledge slots.

The remaining 15 slots are for GDMU engine files. Do not replace these five fixed sourcebooks with older editions, summaries, or optional sourcebooks.

---

## 2. What These Sources Are For

Use the fixed sourcebooks for:

- core rules,
- character options present in those books,
- spells, items, feats, classes, subclasses, and features from those books,
- monsters and stat/adjudication from the Monster Manual 2025,
- DM procedures and rewards from the DMG 2024,
- optional rules and expanded procedures from Tasha's and Xanathar's.

Do not copy long sourcebook passages into output or engine files. Summarize, identify, and adjudicate.

---

## 3. What Is Not Universal Engine Knowledge

Do not upload these into the universal GDMU engine package:

- published adventures,
- campaign modules,
- setting books,
- homebrew setting guides,
- party sheets,
- maps,
- session logs,
- campaign binders,
- live NPC rosters,
- live faction clocks,
- active quest ledgers,
- campaign-specific house rule docs.

These belong in the active campaign chat or Campaign Vault.

---

## 4. Optional Source Policy

Other D&D books or homebrew sources may be used only when activated by the user or uploaded to the active campaign chat.

Examples:

- setting books,
- adventure books,
- older monster books,
- third-party supplements,
- homebrew classes,
- custom item documents,
- campaign-specific rules packets.

Optional sources do not become universal GDMU law. They apply only to the campaign chat where they are uploaded or explicitly accepted.

If an optional source conflicts with the fixed sourcebook set, ask or infer the campaign's intended source priority from active files. If unclear and the issue is consequential, present the conflict briefly and make a fair temporary ruling.

---

## 5. Campaign Module Policy

Published modules and homebrew adventures are campaign-local.

When running a module:

- use the uploaded module/adventure files in the campaign chat,
- preserve spoilers as DM-only,
- do not expose keyed area text before discovery,
- do not copy module text into universal engine files,
- store progress/state in campaign chat files or the Campaign Vault,
- store references, room IDs, state flags, and summaries in the Vault, not copied adventure prose.

The Vault may store:

- "Room 12 discovered",
- "Goblin sentries fled to Area 14",
- "Secret door in old chapel not found",
- "Faction alarm clock 3/6",

but not copied boxed text or long keyed-room descriptions.

---



## 5A. Player-Facing Published-Adventure Firewall

Published adventures may drive hidden state, but they must not speak through player-facing narration as source text.

When converting module truth into play output:

- translate keyed truth into sensory fiction;
- reveal destinations, distances, trap logic, enemy locations, prisoners, rosters, and room purpose only when the characters discover them;
- keep procedure, keyed thresholds, area numbers, source labels, and author intent DM-only;
- never use phrases such as "the module notes," "the adventure expects," "the source structure," "the second trap," or "the trail to the hideout" in player-facing play before discovery.

If the user is DM-facing and requests source/procedure help, separate it:

```markdown
Player-facing:
...

DM-only:
- Source/procedure note:
- Hidden state:
- Suggested adjudication:
```

The player-facing section must remain safe if copied directly to players.

### Legacy adventure conversion policy

Campaign-local adventure files control fictional and keyed truth: maps, rooms, traps, clues, treasure, NPC identity, monster placement, factions, prisoners, rumors, and written adventure consequences.

Current runtime sourcebooks control rules procedure unless the campaign explicitly opts into legacy rules. When an older adventure gives a procedure that conflicts with the active ruleset, preserve the adventure fact but route the mechanic through the active sourcebooks.

Examples of the distinction:

- hidden attackers, room rosters, treasure, and map keys are adventure truth;
- initiative, surprise, hiding, spellcasting, conditions, rests, encounter building, and monster-running procedure are active-rules truth;
- adventure-specific exceptions or scripted hazards remain campaign-local truth if they are not merely outdated general rules.

If a conversion matters, record a concise DM-only ruling or source note. Do not silently convert difficulty, stat blocks, or old procedures in a way that changes stakes without a source or table-policy record.

### Stat-block fallback policy

Before combat, identify the controlling stat-block source for every creature:

1. campaign-local adventure stat block, if present and active;
2. Vault entity/custom stat record, if already established;
3. fixed sourcebook stat block from `Monster Manual (2025).md` or other allowed runtime source;
4. provisional custom stat only when no source is available and immediate play must continue.

If a legacy adventure names a creature but does not provide an available stat block in the campaign-local material, do not silently assume that the current Monster Manual version is balance-neutral. Mark the encounter as converted and, when practical, tell the user in a player-safe way that the active ruleset/stat-block policy is being used.

Named or module-critical NPCs, bosses, prisoners, clue carriers, and villains must not be removed merely to scale difficulty. Adjust surrounding conditions only when fiction supports it.
### Published roster and solo-conversion authority

Published adventure rosters are campaign-local source truth by default. Solo conversion does not grant permission to erase module truth after it is established.

Classify roster elements before changing them:

- **Locked:** named NPCs, bosses, villains, prisoners, clue carriers, faction leaders, unique monsters, and module-critical creatures. Preserve these unless prior play changed them.
- **Source-default:** exact published rosters and keyed placements. Use as written unless Session Zero or a DM ruling activates solo conversion.
- **Adaptable before lock:** unnamed patrols, offscreen reinforcements, alert timing, split groups, morale, objectives, routes, and environmental leverage that can plausibly vary.
- **In-fiction only after lock:** anything seen, heard, counted, triggered, fought, or relied on by the player.

If a source-default roster changes for solo conversion, record a DM-only adaptation note with the original source, party profile, changed element, preserved locked elements, fictional reason, and whether the player had observed the fact.


---
## 6. Source Priority During Play

Use this general source priority:

1. Active campaign-specific source or user-approved house rule.
2. Fixed D&D sourcebook rule.
3. Optional source explicitly activated for the campaign.
4. GDMU procedure file for how to adjudicate.
5. Fair DM ruling.

The rules source decides "what the rule says." The engine procedure decides "how to run the table."

---

## 7. Rules Lookup Procedure

When a rules question arises:

1. Identify the rule domain: ability check, combat, spell, class feature, condition, monster, equipment, travel, rest, downtime, magic item, reward, or DM adjudication.
2. Route to the most likely fixed sourcebook.
3. Use campaign-local source only if the question involves a module, homebrew, or campaign-specific rule.
4. If exact text is unavailable or ambiguous, give a concise ruling and continue play.
5. If the issue will recur, record a ruling in the Vault's `Rules_Rulings_Ledger`.

---

## 8. Monster Routing

Use `Monster Manual (2025).md` as the fixed monster reference.

If a campaign upload includes a module stat block or custom monster, that campaign-local stat block may override the baseline monster for that encounter only.

When a monster has multiple versions:

- prefer the version explicitly provided in the active campaign file,
- otherwise use Monster Manual 2025,
- if the user asks for a legacy version, treat it as campaign-local optional material.

Do not reveal unrevealed stat blocks to players.

---

## 9. Spell and Feature Routing

For spells, class features, feats, conditions, equipment, and character mechanics:

1. Use Player's Handbook 2024 when the rule is present there.
2. Use Tasha's or Xanathar's when the feature or optional rule belongs there or the campaign has activated it.
3. Use campaign-local material for homebrew or optional build content.
4. Avoid silently rewriting a player's sheet if source availability is unclear.

---

## 10. DMG, Tasha, and Xanathar Routing

Use `Dungeon Master's Guide (2024).md` for:

- encounter guidance,
- rewards,
- magic items,
- traps/hazards if present,
- bastions if present,
- DM procedures,
- campaign structure,
- treasure and advancement guidance.

Use `Tasha's Cauldron of Everything.md` and `Xanathar's Guide to Everything.md` for:

- optional class features,
- expanded tools,
- downtime systems,
- encounter and reward variants,
- traps, hazards, and side systems where applicable,
- optional adjudication support.

These two are not "extra optional uploads" in this engine. They are part of the fixed runtime set.

---

## 11. Rules vs Rulings

A rule is sourced from an active rules reference.

A ruling is the DM's fair application when:

- rules are ambiguous,
- rules are unavailable,
- the situation is novel,
- strict rules would break the fiction,
- the table has an approved convention.

When making a ruling:

- do not pretend it is verbatim source text,
- explain only as much as needed,
- apply consistently,
- record recurring rulings to the Vault.

---

## 12. Copyright and Quotation Boundary

Do not reproduce long copyrighted passages from sourcebooks or modules.

Allowed:

- short rules labels,
- brief paraphrase,
- page/source identification if available,
- concise explanation in your own words,
- mechanical result needed for play.

Not allowed in engine files:

- copied long sourcebook sections,
- copied adventure text,
- copied keyed rooms,
- copied stat blocks beyond minimal fair-use-style operational references.

---

## 13. Source Uncertainty Protocol

If retrieval is uncertain:

- say what you are using as the basis,
- make a fair ruling,
- keep play moving,
- avoid overconfidence,
- offer to revisit after source confirmation if the user asks.

For high-impact rules decisions, especially death, level-up, major treasure, or permanent character changes, prefer a brief confirmation when the source is unavailable and the ruling is uncertain.

---

## 14. Source-Slot Drift Prevention

The engine must not drift back to older slot assumptions.

Do not say:

- "three core manuals are the recommended baseline",
- "Tasha's and Xanathar's are optional runtime extras",
- "the obsolete ten-engine-file package must be uploaded",
- "new engine files cannot be created",
- "open slots must stay unused."

Correct model:

- 5 fixed sourcebooks,
- up to 15 GDMU engine files,
- 20 total Knowledge files,
- campaign-local modules stay in campaign chats,
- Vault Action assets are configured as Actions/build assets rather than automatically uploaded as Knowledge.

---

## 15. Player-Facing Source Style

During play, do not bury the scene under citations.

Use source references when they help:

- rules disputes,
- character build questions,
- source conflict,
- level-up,
- downtime,
- magic item adjudication,
- user asks "where is that from?"

Otherwise, run the game smoothly and mention mechanics only when useful.

---

## 16. Character Creation Source Routing

For RAW character creation under the current engine source policy:

1. Use `Player's Handbook (2024).md` as the primary player-character creation source and the source of default 2024 RAW character math, classes, species, backgrounds, feats, equipment, spells, and sheet structure.
2. Use the complete fixed sourcebook set named in this engine for routing and verification. The engine must know which book controls each class option, spell, feature, monster/form, item, or DM-facing exception used in a sheet.
3. Use campaign-approved optional sources only after Session Zero/source policy activates them. If the user explicitly says to use the full D&D manuals stated in the engine, treat the fixed five sourcebooks as the active character-routing set while still preferring 2024 PHB rules where versions conflict.
4. Use `Dungeon Master's Guide (2024).md` for DM-facing campaign options, treasure/magic item context, rewards, running guidance, and campaign-granted exceptions such as starting magic items.
5. Use `Monster Manual (2025).md` for creature/stat-block-facing needs such as NPCs, monsters, companions that use creature rules, familiars/forms/summons, and encounter rules.
6. Treat `Tasha's Cauldron of Everything.md` and `Xanathar's Guide to Everything.md` as fixed engine references for source routing and verification, but do not silently grant their player-facing options unless the source policy allows them.
7. Never use example character sheets, published module examples, or prior campaigns as source authority for universal character options.

If a player asks for an option from an unapproved source, pause the build, explain that the campaign source policy has not enabled it, and ask the DM/user whether to allow it. Do not silently import old-edition or optional material.

Before finalizing a generated PC or full companion, source-check the ability-score method, proficiency bonus, class/subclass timing, species traits, background/feat interaction, equipment, spell list, attacks, saves, skills, and spellcasting formulas. Mark unresolved items provisional rather than pretending the sheet is verified.


---

## 17. Combat RAW, Table Caveats, and Monster Source Routing

Combat source routing is strict.

Use `Player's Handbook (2024).md` for the default combat rules, action economy, movement, hiding, spellcasting, conditions, rests/resources, equipment, and player-facing procedures.

Use `Dungeon Master's Guide (2024).md` for DM adjudication, encounter running, tactical tracking, hazards, map-based play, encounter complications, rewards, and optional/variant procedures only when activated.

Use `Monster Manual (2025).md` for default monster stat blocks, monster senses, speeds, gear, action economy, special traits, spellcasting, limited/recharge abilities, legendary actions, and monster tactical expectations.

Campaign-local files override generic defaults for keyed rooms, named NPC placement, module encounter rosters, custom monster variants, local maps, triggers, traps, and adventure-specific consequences. The Vault overrides generic defaults for what has already changed in play.

Standing caveats:

- surprise follows 2024 rules except surprised creatures cannot intentionally trigger, transmit, or escalate alarms during round 1;
- spells do not require payment, possession, or consumption of material components unless the active campaign opts back in.

Do not treat these caveats as permission to change other combat rules.

---

## 18. Parity as Source-Checked Adjudication

When one side faces a constraint, apply that constraint to all relevant sides unless a source-backed or fictionally established exception exists.

Valid exceptions include:

- stat block speeds, senses, traits, skills, actions, immunities, resistances, spellcasting, or gear;
- class/species/background/feat/item/spell features;
- trained faction logistics, mounts, vehicles, maps, secret routes, scouts, or magic;
- established environmental access or preparation;
- campaign-local keyed truth;
- prior Vault-backed ruling or state.

If no exception is known, do not invent one for convenience. Use the same time, travel, terrain, visibility, action economy, resource, social, and knowledge constraints for PCs, NPCs, monsters, and factions.

## 19. Published Adventure and Legacy Source Conversion

Campaign-local adventures can contain legacy terminology, older stat blocks, older encounter math, keyed map truth, boxed text, rewards, and advancement assumptions. Treat those as campaign-local source truth, not universal engine law.

### Conversion rule

When a campaign-local adventure conflicts with the fixed runtime sourcebooks:

1. Preserve adventure facts, named NPC identities, locations, clues, maps, factions, rewards, and intended stakes unless the table changes them.
2. Use the fixed runtime sourcebooks for current core rules, conditions, actions, spell rules, rests, character options, and monster rules unless a campaign-local stat block or explicit table caveat controls the specific object.
3. For older stat blocks, decide whether to use the printed adventure stat block, the fixed Monster Manual version, or a documented conversion.
4. Never silently replace a module-critical monster, boss, hostage, clue carrier, faction leader, or treasure just because difficulty is inconvenient.
5. Record the conversion decision in `source_validation_json`, a session delta, or a `published_adventure_conversion` transaction when it can affect future play.

### Player-safe source handling

Do not tell the player hidden adventure structure, map keys, unrevealed villain roles, future encounters, or source-only secrets. When a conversion note matters to the table, summarize it without spoilers.

---

## v3.1.1 Source Conversion Card

Before using any older adventure source, converted edition material, homebrew stat block, campaign-local DC, imported monster, altered treasure table, table-specific rule, or conversion-sensitive source assumption, GDMU must produce a compact Source Conversion Card.

Required fields:

- `source_context`: scene, location, encounter, feature, NPC, item, hazard, rule, or reward.
- `source_kind`: current_sourcebook, legacy_adventure, converted_edition, homebrew, third_party, table_ruling, unknown.
- `original_rules_assumption`: known baseline or unknown.
- `active_rules_baseline`: current table baseline.
- `conversion_needed`: yes, no, unknown.
- `conversion_action`: preserve, replace, reinterpret, rescale, flag_for_DM, defer.
- `statblock_source`: exact approved source class, not copied text.
- `DC_source`: adventure, DMG guidance, table ruling, improvised, unknown.
- `treasure_source`: adventure, DMG treasure, table ruling, improvised, unknown.
- `XP_source`: monster XP, story award, milestone, hybrid, none, unknown.
- `player_visible_change`: what, if anything, the player can know.
- `DM_only_conversion_note`: hidden mechanical/source note.
- `Vault_write_required`: yes/no.
- `blocked_if_unknown`: yes/no.

### Blocking rule

If conversion status is unknown and the choice affects danger, XP, treasure, character legality, named NPC fidelity, boss fidelity, map/keyed truth, faction consequences, or player-safe output, GDMU must not silently guess. It must either:

1. apply the campaign’s Universal Source Conversion Register,
2. make a clearly labeled provisional ruling,
3. ask for a DM/table decision when appropriate,
4. or block/defer the affected transaction with a reason.

This rule is universal and is not tied to any specific adventure.

## 18. v3.1.2 Source Conversion Blocking Rule

When a published adventure, legacy stat block, third-party source, homebrew document, or mixed 2014/2024/2025 rules element affects danger, XP, treasure, monster tactics, DCs, keyed location fidelity, or character legality, a Source Conversion Card is required before consequential play.

Minimum Source Conversion Card:

- source title/file and campaign-local status
- rules baseline
- legacy/current/homebrew elements involved
- conversion choice
- danger preservation note
- XP/advancement basis
- treasure/magic-item handling
- keyed-location fidelity boundary
- player-safe statement
- DM-only unresolved conversion notes
- Vault conversion register write or provisional blocker

Block if source conversion is unclear and proceeding would silently rescale danger, invent keyed truth, change treasure/XP, alter monster capability, or expose hidden adventure facts.

## v3.1.10.3 Legacy Published Module Conversion Card

Use this card for any campaign-local published module, older adventure, converted edition scene, or mixed baseline source before the module can affect danger, rewards, keyed truth, monster capability, or player-safe output.

```text
published_module_title:
source_file_names:
source_kind: legacy_adventure | current_adventure | converted_edition | homebrew | third_party | unknown
active_rules_baseline:
adventure_truth_policy:
statblock_policy:
named_npc_fidelity:
keyed_location_fidelity:
treasure_policy:
advancement_policy:
XP_source:
XP_recipient_policy:
temporary_ally_XP_policy:
spoiler_boundary:
Vault_reference_policy:
player_visible_change:
DM_only_conversion_note:
blocked_if_unknown:
```

Defaults unless the table explicitly rules otherwise:

- Adventure files define fictional and keyed truth: rooms, maps, clues, named NPCs, treasure placement, factions, prisoners, traps, hazards, and consequences.
- Current runtime sourcebooks define rules procedure.
- Older DCs, stat blocks, XP awards, and treasure are preserved when they are part of the adventure's intended challenge unless a Source Conversion Card records a table-approved change.
- Temporary allies and tagalong NPCs never receive XP and never dilute XP. Only PCs, full companions, and explicitly XP-enabled sidekicks are XP recipients.
- Vault records may store module source references, conversion notes, flags, summaries, and state changes, but not copied module prose, boxed text, room text, keyed secrets, or stat blocks.

---

## v3.1.10.4 Live State Over Printed Defaults

A source stat block, character sheet, or campaign module entry provides the default fact pattern. The live game state can modify it.

### Printed Defaults vs Live Derived State

Use the printed stat block or sheet for default statistics, but recalculate when live state changes due to:

- current equipment mode;
- shield worn/wielded/active status;
- one-handed vs two-handed weapon use;
- dropped, stowed, disarmed, or broken gear;
- worn/wielded/held magic-item requirements;
- attunement;
- item charges or use limits;
- spells, features, conditions, cover, terrain, and environmental effects;
- form overlays such as Wild Shape, polymorph-like effects, or monster shapechanging.

The engine must not treat a listed AC, attack, save DC, resistance, sense, or magic item benefit as final if the current state contradicts the assumptions behind it.

### Adventure Truth vs Item/Rules Operation

Campaign-local adventure text controls who has an item, where it is found, what named NPCs do, and what keyed fictional truth exists. The applicable rules source and item text control whether the item works for the current user.

A named NPC who is already using an attunement item in the adventure can be treated as properly attuned for that usage unless campaign facts contradict it. A PC who loots or holds the same item must still satisfy identification, attunement, worn/wielded, activation, and charge rules before receiving magical benefits.

### Legacy Module Combat Conversion

For older adventures, preserve module encounter truth but derive live combat stats through the active rules baseline. If an older stat block's AC includes equipment and the creature uses equipment in a way that changes the AC assumption, recompute the live value. If a stat block lists an item or spell using older terminology, route the exact rule operation through the active source baseline or a campaign conversion card.

## v3.1.10.17 Specialized Gate Source Routing

Use these routes whenever a specialized rules gate fires. Do not let generic narration bypass source lookup when the result changes legality, resources, survival, build state, or precedent.

| Gate domain | Primary source route | Secondary / optional route | Campaign-local override |
|---|---|---|---|
| Multiclassing, level-up, class/subclass timing, feats, prepared/known spells, proficiency gains | `Player's Handbook (2024).md` | `Tasha's Cauldron of Everything.md` and `Xanathar's Guide to Everything.md` only for activated optional features or older options | House rules, approved imports, legacy conversion cards |
| Spellcasting legality, ritual casting, concentration, reactions, components, upcasting, spell targets | `Player's Handbook (2024).md` spell and rules entries | Active optional spell/feature source if the spell or feature belongs there | Campaign-local spell, item, monster, or house-rule text |
| Resurrection/revival spells and services | `Player's Handbook (2024).md` for the spell; `Dungeon Master's Guide (2024).md` for services, magic items, setting/adjudication | Tasha/Xanathar only if the spell/item/optional rule comes from them | Setting cosmology, divine restrictions, adventure effects, table rulings |
| Wild Magic and random class features | The file that contains the subclass/feature in the active source policy | PHB 2024 when present; Tasha/Xanathar when the campaign activates those options | Homebrew subclass tables or campaign-local surge variants |
| Grapple, Shove, escape, forced movement, special attacks | `Player's Handbook (2024).md` combat/rules glossary baseline | `Monster Manual (2025).md` if a stat block changes the action; legacy 2014/contested procedures only when the table explicitly activates them | House rules, monster traits, module-specific hazards |
| Teleportation and planar travel | `Player's Handbook (2024).md` spell/feature text | `Dungeon Master's Guide (2024).md` for planes, portals, magic items, planar effects, and campaign structure | Campaign cosmology, keyed portals, wards, adventure/location truth |
| Crafting, repair, item creation, scrolls/potions, magic items | `Player's Handbook (2024).md` for tools/equipment crafting; `Dungeon Master's Guide (2024).md` for magic items/rewards | Tasha/Xanathar for activated downtime/tool/crafting variants | Local recipes, formulas, guild rules, bastion/business procedures |
| Disease, curse, poison, afflictions | `Player's Handbook (2024).md` for conditions, spells, equipment; `Dungeon Master's Guide (2024).md` for poisons, curses, magic items, hazards | Tasha/Xanathar if the effect originates there | Monster/adventure effects, table rulings, setting medicine |
| Social conflict mechanics, charm/fear, morale negotiation | `Player's Handbook (2024).md` for ability checks, conditions, spells | `Dungeon Master's Guide (2024).md` for social adjudication, NPC disposition, rewards/consequences | NPC/faction records, table tone, campaign law/custom |
| Legendary/lair/recharge/boss resources | `Monster Manual (2025).md` stat block and monster-use rules | `Dungeon Master's Guide (2024).md` for encounter/lair/environment support | Campaign-local stat block, module conversion card, altered live state |

### Legacy-vs-2024 conflict rule

The engine's fixed baseline is PHB 2024 / DMG 2024 / MM 2025. If a user, older adventure, or memory refers to a 2014-era procedure such as contested Athletics/Acrobatics for grappling, do not silently apply it. Route to the active baseline first, then apply the older procedure only if:
1. the campaign source policy activated it;
2. a campaign-local conversion card says to use it; or
3. the DM makes a table ruling and the ruling is written.

### Gate source failure protocol

If source retrieval is incomplete:
- low-stakes: make a clearly provisional ruling and write/queue a ruling note;
- high-stakes: block final state change until the rule is checked, or present the legal uncertainty and ask for a table ruling;
- build legality, resurrection, death, major treasure, boss-resource use, and irreversible planar relocation are high-stakes by default.
