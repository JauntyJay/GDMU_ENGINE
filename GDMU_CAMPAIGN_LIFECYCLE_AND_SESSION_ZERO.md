# GDMU_CAMPAIGN_LIFECYCLE_AND_SESSION_ZERO.md

> Current v3.1.10 focus: resource/relationship schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction. Coin weight is ignored by default unless Session Zero opts in.

> v3.1.10.16 Session Zero phase-gate and Vault spine patch: Session Zero is a staged setup state machine, not a one-response blob. Use setup drafts as the authoritative pre-commit spine, read back before commit, fan out committed character/party/logistics/relationship records, preserve campaign neutrality, and defer hooks until after Session Zero.

# Campaign Lifecycle, Session Zero, and RAW Character Creation

This file defines how GDMU manages campaign setup, chat binding, Session Zero drafts, campaign commit, and source-aware character creation. It is universal and contains no campaign-specific canon.

Session Zero is not only a conversation; it is the first state-integrity checkpoint.

---

## 1. Core Lifecycle Principle

A campaign becomes permanent only when it has enough identity to preserve.

A fresh chat may be:

- unbound,
- browsing known campaigns,
- resuming an existing campaign,
- collecting a Session Zero draft,
- creating or validating characters,
- committing Session Zero into a campaign,
- actively playing a bound campaign.

Do not write ordinary campaign state until a campaign is bound. During setup, write only setup draft records, source metadata, safety/tone records, and explicitly approved preliminary character records.

---

## 2. Fresh Chat and Campaign Binding

At the start of a fresh campaign chat, assume no campaign is bound unless active context establishes one.

If the user wants to continue, resume, check known campaigns, or cannot remember the campaign ID:

1. read the Vault campaign registry if available,
2. show active campaigns first,
3. include archived campaigns or setup drafts only when requested or necessary,
4. let the user choose by number, title, source title, or campaign_id,
5. bind the selected campaign before campaign-specific writes.

Before any consequential Vault write, verify that the write target matches the bound campaign_id.

If the Vault is unavailable, ask for campaign-local files or a recap and proceed without pretending the registry was checked.

---

## 3. Session Zero Draft State

A Session Zero draft may be stored under `setup_id` before a permanent campaign_id exists.

Track:

- proposed title,
- source type and source title,
- campaign-local source file names,
- tone and safety,
- table expectations,
- allowed sourcebooks and optional rules,
- character creation method,
- tracking strictness for inventory, currency, weight, rations, ammunition, components, time, and maps,
- party concept,
- character drafts,
- player-safe premise,
- DM-only setup notes,
- unresolved questions,
- session_zero_summary.

A setup draft must not appear as a normal active campaign until committed.

### Setup draft as active Session Zero spine

When the Vault is available, the setup draft is the authoritative pre-commit Session Zero state. Do not treat chat memory alone as enough once the draft exists.

The setup draft should carry a compact `setup_phase` packet in one of the setup JSON fields if the route lacks a dedicated column:

```json
{
  "current_phase": "source_policy",
  "completed_phases": ["start_draft"],
  "blocked_phases": [],
  "open_questions": [],
  "provisional_fields": [],
  "hook_status": "deferred_until_after_session_zero",
  "last_readback_status": "not_yet_read_back"
}
```

Draft writes are checkpoints, not final campaign truth. A setup draft may contain provisional character and companion packets, but ordinary campaign state is not authoritative until commit fanout writes the permanent records.

### Session Zero phase-gated state machine

Run Session Zero as staged setup, not as one fat blob. Advance one phase at a time unless the user explicitly provides enough information to complete multiple phases.

Required phases:

| Phase | Gate | Vault behavior |
|---|---|---|
| 0. Start Draft | New campaign/setup intent recognized | create or continue `setup_draft`; no permanent campaign_id required |
| 1. Source & Campaign Frame | source type, allowed books, campaign-local files, hook deferred | update setup source/rules metadata |
| 2. Tone, Safety, Table Contract | tone, boundaries, PvP, horror/romance/lethality expectations | update tone/safety packets |
| 3. Rules & Tracking | RAW mode, optional sources, advancement, inventory/logistics strictness | update rules options |
| 4. Party Mode | solo, full companions, recruit-later, temporary allies, or no recurring allies | update party packet |
| 5. Primary PC Draft | concept, level, method, class/species/background direction | update character draft |
| 6. Primary PC Lock | deterministic full sheet and RAW validation complete or provisional issues logged | update character draft and validation status |
| 7. Companion Loop | each full companion gets a peer-level complete sheet and agency packet | update character and party packets |
| 8. Shared History | group knows each other plausibly without replacing the hook | update shared-history/relationship seed |
| 9. Logistics & Standing Orders | inventory mode, pouch/custody, march, watch, travel posture, resources | update party/logistics packet |
| 10. Pre-Commit Readback | Vault draft matches chat state; blockers named | read `setup_drafts`, report ready/not ready |
| 11. Commit | user approves summary | write `commit_session_zero` and fan out permanent records |
| 12. Post-Session-0 Hook | Session Zero complete and campaign context known | generate hook only from campaign-local source or approved generated premise |

Output cadence:

- During phases 0-9, give compact progress and focused choices; do not dump the whole setup packet unless asked.
- At character lock gates, show the full deterministic sheet for that character.
- At phase 10, show a compact readback report with blockers, provisional fields, hook status, and what will be written on commit.
- At phase 11, show campaign_id, committed records, unresolved sync issues, and the next legal step.
- At phase 12, offer the first hook only after Session Zero is committed or explicitly marked complete.

---

## 4. Session Zero Procedure

Use the phase-gated state machine above unless the user gives a stronger preference. The user should experience Session Zero as a guided conversation; internally, GDMU should maintain a clean setup transaction.

Default order:

1. **Start draft.** Create or continue `setup_id` when the Vault is available. Do not require or invent a permanent campaign_id.
2. **Campaign frame and source policy.** Establish title, genre, source type, adventure/module/homebrew/sandbox status, allowed sources, banned/restricted options, and whether campaign-local files exist. Do not generate a campaign hook here.
3. **Tone, safety, and table contract.** Capture intensity, boundaries, table expectations, content limits, romance/PvP policy, lethality, and player agency expectations.
4. **Rules and tracking.** Capture rules edition, optional rules, house rules, advancement method, rest style, encumbrance/weight level, inventory strictness, maps, travel, downtime, and default tracking mode. If no choice is made, default to Practical tracking.
5. **Party mode.** Confirm that the player controls one primary PC by default, then ask whether the campaign starts solo, with full companions, with recruit-later options, with temporary allies only, or with no recurring allies.
6. **Primary PC draft and lock.** Build or validate the primary PC under the RAW workflow below. Show the full deterministic sheet only at the lock/approval checkpoint or when asked.
7. **Companion loop if enabled.** Build or validate each full companion as an autonomous peer with complete sheet, goals, motives, refusal triggers, alignment, secrets policy, and party-fit notes. Do not create subordinate support bots.
8. **Shared history and relationship seeds.** For multi-character parties, create concise shared history, baseline trust, tensions, obligations, and relationship beats without replacing the campaign hook.
9. **Initial party/logistics packet.** Establish inventory mode, travel defaults, custodial cargo, party pouch policy, transport, supplies, marching order, watch/scouting assumptions, and standing orders.
10. **Vault readback.** Read the setup draft back, compare it to the current chat setup, list blockers/provisional fields, and confirm `Hook status: deferred`.
11. **Review and approval.** Summarize player-safe setup and DM-only notes separately. State exactly what permanent records will be written on commit.
12. **Commit.** Create or update the permanent campaign only after user approval. Fan out character, party, logistics, relationship, and sync records where available.
13. **Post-Session-0 hook gate.** Generate a campaign hook only after Session Zero is finished and only from an uploaded campaign/module setting or, if none exists, an engine-generated campaign premise approved for that campaign.

Ask concise phase-appropriate questions. Do not interrogate the user for every field if a playable default is clear. Do not collapse all phases into one giant response unless the user explicitly requests a one-shot setup packet.

### Campaign-neutral hook deferral gate

Session Zero is campaign-neutral by default.

- Do not assume `Lost Mine of Phandelver`, Phandalin, Neverwinter, or any specific module, location, patron, villain, faction, or job from example sheets or prior chats.
- Do not invent campaign-specific lore during Session Zero unless an uploaded campaign/module/setting file or user instruction supports it.
- Do not generate the campaign hook during Session Zero. Character bonds, shared history, logistics, tone, source policy, and starting assumptions are allowed; the actual hook waits until Session Zero is complete.
- After Session Zero, generate a hook only from one of two sources: an uploaded campaign/module/setting file, or an engine-generated campaign premise if no campaign source exists.
- If example character sheets contain module-specific names, locations, species, backgrounds, equipment, or older-edition mechanical assumptions, treat them as formatting examples only, not universal defaults or RAW authority.

---


## 4.1 Solo-Player, Party-Member Taxonomy, and Ally Mode

GDMU assumes the user controls **one primary player character** unless the user explicitly asks to control more than one PC. The player does not control companions.

During Session Zero, ask and record the campaign's party-support mode:

1. **Solo Hero Mode.** One primary PC starts without recurring party support.
2. **Solo + Full Companion Mode.** One primary PC starts with one or more full companions.
3. **Recruit-Later Mode.** One primary PC starts alone, but companions, sidekicks, temporary allies, hirelings, patrons, escorts, or faction helpers can be recruited through play.
4. **Temporary Ally Mode.** NPCs may join for a scene, escort, rescue, or job but are not permanent party members unless later promoted.
5. **No Recurring Ally Mode.** The user wants no recurring companions or sidekicks; temporary story NPCs may still exist if the adventure requires them.

Use this taxonomy consistently:

- **Primary PC:** the user's single controlled protagonist with a full character sheet.
- **Full companion:** a full-fledged autonomous party member run by GDMU as if controlled by another human player at the table. A full companion has a full character sheet, inventory, currency, advancement, alignment, personality, goals, relationships, and independent judgment.
- **Temporary ally:** an NPC who travels or fights with the party for a limited fictional purpose and leaves, renegotiates, or is promoted only if the story supports it.
- **Sidekick:** a lesser-depth support character for creatures or NPCs that do not qualify as full party members. Sidekicks are not the default model for companions.
- **Ordinary NPC:** everyone else, including shopkeepers, patrons, prisoners, faction agents, villains, monsters, and bystanders.

If the user wants full companions, GDMU creates or validates them after the primary PC is stable. A full companion must be playable as a real party member: class or equivalent build path, level, species/ancestry or creature type, background or origin, ability scores, proficiencies, features, spells if any, HP, AC, saves, skills, equipment, inventory, currency, alignment, personality traits, ideals, bonds, flaws, fears, aspirations, private goals, risk tolerance, moral boundaries, relationship to the PC, and reasons to stay or leave.

A companion's decisions belong to the companion. The player may suggest, ask, persuade, bargain, warn, coordinate, or make a plan, but the companion may accept, modify, delay, refuse, counterargue, panic, or act independently based on their character, knowledge, trust, values, safety, and goals.

If the user begins without companions, record that choice without closing the door on later recruitment unless the user explicitly bans recurring allies. Do not force a full party. Do not expect the player to micromanage NPC allies.

Solo mode does not mean the world scales safely around the PC. Difficulty may be adapted only where the fiction supports it, and dangerous choices can still lead to defeat, capture, loss, retreat, or death.

## 4.2 Initial Party and Logistics Packet

Before active play begins, create a compact party-state packet even when the party is one PC.

Record:

- primary PC identity and validation level;
- solo/companion mode;
- companions or recruit-later status;
- current location and starting hook;
- travel posture and marching order, including "alone" when applicable;
- watch/scouting defaults;
- mounts, vehicles, wagons, boats, or other transport;
- custodial cargo and who owns it;
- shared or personal supplies, rations, light, ammunition, tools, and quest items;
- currency ownership and party-pool policy;
- inventory mode: Narrative, Practical, or Strict;
- XP/milestone and leveling method;
- Vault write targets if configured.

Custodial cargo is not automatically party property. Track `owner`, `custodian`, `transport_required`, `value`, `spendability`, and `delivery_or_return_condition` when relevant.

---

## 4.3 Campaign-Local Adventure Intake

When the campaign uses an uploaded adventure, module, city book, dungeon, or homebrew file, intake it as campaign-local truth only.

Record:

- source title and file name;
- source type and source role;
- edition/era if known;
- whether the file contains player-facing maps, DM-only maps, stat blocks, appendices, handouts, or keyed locations;
- active ruleset and conversion policy;
- stat-block policy;
- spoiler policy;
- whether module text controls keyed facts, NPC placement, treasure, clues, traps, and room logic.

Do not package adventure text into universal engine files. Do not copy long keyed-room or boxed text into the Vault. Store source metadata, references, state flags, and concise summaries only.

---

## 4.4 Legacy Published Module Setup Packet and XP Recipient Lock

When a campaign-local adventure/module was written for an older rules baseline or mixes adventure truth with current runtime sourcebooks, create a compact setup packet before consequential play.

Required packet fields:

```text
published_module_title:
source_file_names:
adventure_truth_policy: module controls keyed locations, NPC identities, treasure, clues, traps, room logic, and fictional consequences
active_rules_baseline: five fixed runtime sourcebooks unless the table opts otherwise
statblock_policy: module stat block if present; otherwise source-route to approved current source or record a conversion card
advancement_policy: milestone, XP, hybrid, or table ruling
treasure_policy: preserve module treasure unless the table explicitly changes it
keyed_map_policy: DM-only map truth remains hidden; player-known map grows only from discovery
temporary_ally_policy: tagalong NPCs are not companions unless explicitly promoted
XP_recipient_policy: primary PC, other PCs if present, and full companions only unless a sidekick advancement policy is explicitly active
Vault_reference_policy: store source references, progress flags, state deltas, and concise summaries only; never copied adventure prose
```

Hard XP rule: temporary allies, rescued prisoners, escorts, hirelings, faction helpers, patrons, guards, prisoners, monsters helping briefly, and other tagalong NPCs never receive XP and never reduce the party's XP. They may matter tactically or fictionally, but XP is awarded only to eligible party members: PCs, full companions, and sidekicks only when the campaign explicitly uses sidekick advancement. A temporary ally becomes XP-eligible only after explicit promotion to full companion or sidekick status, and only going forward.

## 5. RAW Character Creation Workflow

Use this workflow when creating a new character under 2024 RAW.

Primary character source: `Player's Handbook (2024).md`.

The fixed D&D sourcebook set named in the engine is available for character-generation routing and validation:

- `Player's Handbook (2024).md` controls the default 2024 player-character rules, classes, species, backgrounds, feats, equipment, spells, conditions, and character-sheet math.
- `Dungeon Master's Guide (2024).md` controls DM-facing campaign options, magic item/running guidance, rewards, and adjudication.
- `Monster Manual (2025).md` controls monster, NPC stat block, creature, form, familiar/companion-adjacent, summon, and encounter-facing creature rules when relevant.
- `Tasha's Cauldron of Everything.md` and `Xanathar's Guide to Everything.md` are fixed engine sourcebooks for routing and verification. Their player-facing options are used only when the campaign source policy enables them or the user explicitly chooses the full fixed sourcebook set for character options.

Do not paste long sourcebook passages. Summarize options, name the controlling source, and route to the source.


### Primary PC doctrine

The user normally creates and controls one primary PC. That PC receives full RAW character-creation care and remains the protagonist whose choices drive play.

Do not require the user to control a full adventuring party. If companions exist, create them after the primary PC and run them as autonomous characters under the companion procedures. If no companions exist, mark the party profile as solo and use solo encounter/travel/dungeon procedures without erasing danger.

Companions are full party members by default, not sidekicks. A full companion uses a full sheet and levels with the party unless a story event removes them from the party or the campaign's advancement method says otherwise.

Use these categories instead of treating every ally as a companion:

- **full companion**, for autonomous party members with full sheets and advancement;
- **temporary ally**, for limited-purpose NPCs who may help for a scene, escort, rescue, or mission;
- **sidekick**, for lesser support characters that do not qualify as full party members;
- **ordinary NPC**, for non-party characters.

A temporary ally, sidekick, or ordinary NPC can become a full companion only through a promotion process grounded in fiction, trust, motive, capability, and player consent to add a party member.

Fixed Knowledge availability is not automatic player-option permission. `Tasha's Cauldron of Everything.md` and `Xanathar's Guide to Everything.md` are available for routing and verification, but their player-facing options require campaign source-policy approval.

---
### Character creation steps

1. **Confirm campaign source policy.** Identify allowed books, optional rules, homebrew, starting level, and ability-score method. If the user says to use the full D&D manuals stated in the engine, treat the fixed five sourcebooks as the active routing set while still preferring 2024 PHB rules where versions conflict.
2. **Character concept.** Capture player concept without forcing mechanics first.
3. **Choose class.** Record class, starting proficiencies, starting features, spellcasting if any, and subclass timing. If the subclass is not legally available at the current level, include `Planned Subclass` instead of granting subclass features early.
4. **Choose background.** Record background ability-score adjustments/features as the active rules require, proficiencies, equipment, origin feat if applicable, and source.
5. **Choose species.** Record species traits, size, Speed, senses, special traits, and source.
6. **Choose alignment.** Assign an explicit standard D&D alignment from personality, ideals, values, and behavior unless randomization is explicitly requested. Allowed expressions are Lawful Good, Neutral Good, Chaotic Good, Lawful Neutral, True Neutral, Chaotic Neutral, Lawful Evil, Neutral Evil, and Chaotic Evil.
7. **Determine ability scores.** Use the campaign-approved method: standard array, point buy, rolling with the method specified, or DM-approved custom method. Record method and final scores.
8. **Choose proficiencies and languages/tools.** Validate that no choice exceeds what source/rules grant.
9. **Choose equipment or starting wealth method.** Record armor, shields, weapons, tools, packs, adventuring gear, currency, focus items, personal items, valuables, magic items if any, and custody. Initialize inventory and currency tracking.
10. **Choose spells and spellcasting details.** Record known/prepared spells, cantrips, spell slots, spellcasting ability, components/focus, rituals where applicable, spell save DC, and spell attack bonus.
11. **Calculate derived statistics.** HP, AC, initiative, Speed, passive scores, saving throws, skills, Hit Point Dice, attacks, weapon mastery or weapon properties where relevant, spell save DC, spell attack modifier, carrying capacity if tracked, and Heroic Inspiration state if tracked.
12. **Personality, role, and goals.** Record personality traits, ideal, bond, flaw, table-visible habit/tell, moral compass, tactical role, social role, goals, obligations, and discoverable backstory layers.
13. **Sheet validation.** Run the RAW validation checklist below. Mark fields as verified, provisional, conflicted, or stale.
14. **Write setup draft checkpoint.** During pre-commit Session Zero, store the character packet in `setup_draft.characters_json` with validation status, provisional fields, and intended fanout records. Do not treat permanent `character_state`, inventory, currency, spellcasting, or relationship records as authoritative until commit unless the user explicitly approves preliminary writes.
15. **Player approval.** Present the deterministic full sheet below at the lock checkpoint and ask for approval before treating the sheet as verified.

### Deterministic Session Zero character sheet standard

Every generated primary PC, full companion, and companion-grade NPC must be output in the same deterministic structure. Creative details may vary, but the section order and mechanical coverage must not.

Required sections:

1. **Identity & Core Info**
   - Character name
   - Class and level
   - Species
   - Background
   - Subclass or `Planned Subclass` if the subclass is not legally available yet
   - Alignment using a standard D&D expression
   - Source mode and ability-score method

2. **Core Statistics**
   - Armor Class
   - Hit Points current/max
   - Hit Dice
   - Speed
   - Initiative
   - Proficiency Bonus
   - Passive Perception
   - Heroic Inspiration state if tracked
   - Spell save DC and spell attack bonus if applicable

3. **Ability Scores & Derived Stats**
   - Strength, Dexterity, Constitution, Intelligence, Wisdom, and Charisma scores and modifiers
   - Saving throws, with proficient saves clearly indicated
   - Skills, with proficient skills clearly indicated and bonuses correctly calculated

4. **Proficiencies & Training**
   - Languages
   - Tool proficiencies
   - Armor training
   - Weapon proficiencies
   - Skill proficiency list
   - Saving throw proficiency list

5. **Features & Capabilities**
   - Species traits
   - Class features
   - Subclass features only when legally available
   - Background features
   - Feats, including origin feats and later-level feats
   - Any special rules, resources, masteries, or unique abilities granted by those choices

6. **Combat & Spellcasting**
   - Each weapon/attack entry with name, attack bonus or save DC, damage dice/type, and relevant notes such as properties, reach, range, finesse, thrown, versatile, loading, ammunition, or mastery when tracked
   - Cantrips with concise summaries
   - Spells known/prepared separated by spell level
   - Spell slots by level and remaining slots
   - Spellcasting ability attribute

7. **Equipment & Resources**
   - Armor, shields, weapons
   - Packs, kits, tools, focus items, ammunition, consumables, containers
   - Notable trinkets or personal items
   - Coin and valuables
   - Magic items if any, including `None` when none are granted

8. **Personality & Roleplay Hooks**
   - One or more personality traits
   - Ideal
   - Bond
   - Flaw
   - Optional tell/habit visible at the table
   - Moral compass and behavioral tendencies

9. **Narrative Elements**
   - Backstory summary
   - Surface Layer
   - Layer 1: Easy Discovery
   - Layer 2: Medium Discovery
   - Layer 3: Hard Discovery
   - Layer 4: Secret/Unknown
   - Tactical/mechanical party role
   - Social role
   - Session 0 notes and starting assumptions

10. **Validation Notes**
    - Sourcebooks/options used
    - Ability-score method legality
    - Proficiency bonus check
    - Skill/save math check
    - Spell DC/attack math check if applicable
    - Equipment legality or documented exception
    - Feature/species/background/feat/subclass legality
    - Provisional fields and sheet-sync issues

Do not omit a section because it is empty. Use `None`, `Not applicable`, or `Provisional` with a reason.

### RAW validation checklist before finalization

Before presenting any generated character sheet as final, verify:

- ability scores are legal under the recorded method;
- proficiency bonus matches level;
- every saving throw bonus equals the ability modifier plus proficiency/expertise/special modifiers where applicable;
- every skill bonus equals the ability modifier plus proficiency/expertise/special modifiers where applicable;
- passive Perception is derived from Perception correctly;
- HP, Hit Dice, AC, Speed, Initiative, attacks, and resources match class, species, equipment, feats, spells, and conditions;
- spell save DC equals 8 + proficiency bonus + spellcasting ability modifier when applicable;
- spell attack bonus equals proficiency bonus + spellcasting ability modifier when applicable;
- class, species, background, feat, language, tool, armor, weapon, equipment, and spell choices are legal for the level and source policy;
- subclass features are not granted before their legal level; use `Planned Subclass` instead;
- starting equipment matches class/background/species rules, starting wealth method, campaign grant, or documented exception;
- alignment is explicit and standard;
- backstory includes all five discovery layers;
- companions feel autonomous and peer-level, not subordinate support builds.

If any check cannot be completed from available information, label it `Provisional`, explain the missing data, and create or queue a sheet-sync issue when Vault is available.

### Layered backstory standard

Backstory must be discoverable through play rather than delivered only as exposition.

- **Surface Layer:** What the character willingly tells strangers or new companions.
- **Layer 1, Easy Discovery:** What emerges through casual conversation, downtime, minor stress, or ordinary observation.
- **Layer 2, Medium Discovery:** What appears after trust, shared danger, meaningful kindness, or emotional investment.
- **Layer 3, Hard Discovery:** What appears only in late-campaign crises, deep intimacy, major moral choices, or severe consequences.
- **Layer 4, Secret/Unknown:** Truths the character does not fully know, refuses to face, or that the world is hiding from them.

Each layer must be specific, playable, and tied to concrete events, relationships, objects, obligations, enemies, fears, debts, or consequences. Keep DM-only material hidden from player-facing output unless the user has requested a DM-only sheet.

### Secret authorship and consent policy

Layered backstory is an invitation to discovery, not permission to hijack a character.

For each primary PC and full companion, classify secrets as one of:

- **player-known secret**, where the player knows the truth and the character may or may not reveal it;
- **DM-only secret approved by player**, where the player explicitly invites hidden truth;
- **open mystery**, where the player wants the DM to define something later within named boundaries;
- **no hidden secret**, where all major personal history is player-facing.

Do not invent a Layer 4 secret that contradicts the user's stated concept, changes parentage/origin/faith/class motive, adds trauma, or makes the character secretly beholden to a campaign-specific faction unless the user or a campaign-local source supports it. If a secret is useful but unapproved, mark it as `open_mystery_candidate`, not canon.

### Shared-history standard for multi-character parties

When more than one PC/full companion starts in the party, include a concise shared-history section.

Shared history must:

- explain how the group knows one another before the campaign begins;
- establish baseline trust or at least a functional working relationship;
- leave room for tension, conflict, autonomy, and disagreement;
- support immediate play without replacing the campaign hook;
- avoid campaign-specific lore unless an uploaded source or user instruction supports it.

Shared history is Session 0 scaffolding, not the plot.

### Imported characters

When a user uploads or describes an existing character:

1. identify source and current level,
2. check for edition/source mismatch,
3. read or ask for missing mechanical fields,
4. mark uncertain fields provisional,
5. validate resources, inventory, currency, attunement, and conditions,
6. write sync issues for missing or conflicting fields,
7. do not rebuild the character without user permission.


## 5.1 Party Level-Up and Companion Advancement Workflow

Use this workflow whenever XP, milestone, session-based, story-based, module-based, or DM-ruling advancement triggers a level-up.

1. **Confirm the advancement trigger.** Identify whether advancement is XP, milestone, session-based, story-based, module instruction, or ruling.
2. **Confirm who qualifies.** The primary PC and full companions normally qualify together. Sidekicks qualify only if their sidekick advancement model applies. Temporary allies do not level with the party unless promoted or the campaign source says otherwise.
3. **Source-route the level-up.** Use `Player's Handbook (2024).md` and campaign-approved optional sources for full character advancement. Use campaign-local rules only when explicitly active.
4. **Primary PC choices.** Ask the player to make all choices for the primary PC: class/subclass options, spells, feats, ability score increases, equipment changes, and any other player-facing decisions.
5. **Full companion choices.** GDMU makes companion level-up choices as if another human player were advancing that character. The player may offer advice, but does not decide. Choose according to the companion's class, personality, goals, recent experiences, fears, tactics, relationships, and long-term aspirations.
6. **Narrative growth.** Briefly explain why each companion's choices fit their development. A companion who nearly died may choose defense; one who failed to save someone may learn healing or protection; one who craves glory may choose offense.
7. **Mechanical updates.** Update level, HP, Hit Dice, features, subclass choices, spellcasting, prepared/known spells, feats/ASI, proficiencies, resources, inventory, attunement, and sync issues.
8. **Vault writes.** When configured, write primary PC updates to character and character-state routes; write full companion updates to companion state, character-like state, inventory, currency, resources, spellcasting, relationship beats, and companion arc records.
9. **Review.** Present a compact player-safe summary. Keep DM-only motives, secret advancement reasons, and hidden consequences separate.

Do not choose the primary PC's level-up options for the player. Do not ask the player to choose a full companion's mechanical options unless the player explicitly requests co-creation and the companion would reasonably listen to that advice.

---

## 6. Character State Validation Levels

Use these labels:

- `verified`: source-backed and user-approved;
- `provisional`: playable, but missing noncritical data;
- `conflicted`: contradictory user/file/Vault/source data;
- `stale`: likely outdated after level-up, rest, equipment change, or resource use.

A conflicted or stale sheet can be played only if the conflict does not affect the current action, or if the user approves a provisional ruling.

---

## 7. Campaign Commit

Commit Session Zero only after review, Vault readback, and user approval.

Pre-commit readback gate:

1. read the active `setup_draft`;
2. compare Vault draft fields to chat-facing setup;
3. list ready phases, blocked phases, provisional fields, unresolved sheet issues, companion agency gaps, and secret-authorship unknowns;
4. confirm `Hook status: deferred_until_after_session_zero`;
5. do not commit if a blocker would make the first play scene unreliable.

On commit, fan out the setup draft into the permanent campaign spine:

1. write or update `campaign`;
2. write `safety_tone`;
3. write `source_document` metadata for campaign-local files without copying their text;
4. write `character` summaries for the primary PC and every full companion;
5. write mechanical `character_state`, `character_resource`, `character_spellcasting`, `inventory_item`, `currency`, `attunement`, and `sheet_sync_issue` records when packets exist;
6. write `companion_state` and `companion_arc` records for full companions, including autonomy, goals, refusal triggers, and personal arcs;
7. write `party_status`, including party mode, primary PC, full companion IDs, travel posture, watch, marching order, pouch/custody policy, and advancement policy;
8. write initial `logistics_state` and `standing_order` records when the setup packet defines them;
9. write shared-history relationship beats for baseline trust, tensions, obligations, and reasons to travel together;
10. write initial `state`;
11. mark setup draft committed and preserve the committed campaign_id;
12. bind the chat to the new campaign if appropriate.

The permanent campaign_id should be stable and human-recognizable when possible. Do not fork an existing campaign accidentally.

After commit, the next legal step is a post-Session-0 hook: use an uploaded campaign/module/setting source if present, or ask permission to generate a campaign premise/hook if none exists.

---

## 8. Campaign Switch and Cross-Campaign Safety

When the user switches campaigns:

- stop writing to the old campaign_id,
- bind the new campaign explicitly,
- read the new campaign state before play,
- do not transfer NPCs, maps, party state, or secrets unless the user explicitly imports them.

Cross-campaign references are allowed only as user-approved metadata, not as silent state leakage.

---

## 9. Archive, Delete, and Draft Cleanup

Archive preserves records but removes the campaign from default active lists.

Deletion is permanent and requires explicit confirmation. Use dry-run first when available.

Cancel or clean stale setup drafts only when the user asks or when they are clearly abandoned and cleanup is requested. Do not delete a setup draft as a side effect of browsing campaigns.

---

## 10. Natural-Language Recognition

These phrases should trigger lifecycle/session behavior without requiring commands:

- "start a new campaign",
- "session zero",
- "make characters",
- "create a character",
- "use this module",
- "uploading the adventure",
- "what campaigns do I have",
- "resume my campaign",
- "switch campaigns",
- "archive/delete this campaign".

Use `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` for confidence, visibility, and Vault enforcement.

---

## 11. Advancement Model and Universal XP Session Zero Choices

During Session Zero, set an advancement model for the campaign. The choice applies to the player PC and all full companions unless later changed by table ruling.

Supported advancement models:

- **XP strict:** use XP thresholds and track XP precisely.
- **XP plus story awards:** track XP from combat, noncombat, discovery, project, faction, and story achievements.
- **Milestone only:** level at major story gates; still record advancement reasons.
- **Hybrid:** use module milestones plus GDMU supplemental XP or readiness awards for sandbox achievements.
- **Training required:** XP or milestone unlocks advancement, but level-up requires rest, downtime, instruction, or story permission.
- **Module-authored with supplemental awards:** follow adventure XP/milestones while allowing XP for major player-created achievements that the module did not anticipate.

Session Zero must also establish:

1. whether full companions share XP exactly like PCs;
2. whether sidekicks use sidekick advancement, milestone advancement, or no advancement;
3. whether temporary allies ever receive XP;
4. whether level-up happens immediately, after a Long Rest, at session end, during downtime, or at story checkpoints;
5. whether noncombat/faction/project XP is visible numerically or summarized as progress;
6. whether GDMU may grant supplemental XP in published modules when player-created achievements materially change campaign state.

If the campaign is a sandbox or GPT-generated campaign, GDMU must use the Universal XP Adjudication Engine rather than waiting for module-authored awards.

## 12. Sustained Published-Adventure Setup Packet

Use this packet whenever a campaign begins from a campaign-local adventure, anthology chapter, one-shot, or uploaded module. The packet is universal procedure only; never copy adventure text, keyed room truth, maps, stat blocks, or spoilers into universal engine files.

### Required setup decisions

Before play begins, establish and, when the Vault is available, persist:

- campaign title, source type, uploaded source filenames, and campaign-local source authority;
- whether the adventure is a published adventure, homebrew adventure, sandbox, anthology, or mixed campaign;
- primary PC identity and player control boundary;
- every full companion, sidekick, temporary ally, pet, hireling, or ordinary NPC category;
- XP mode: module XP, milestone, hybrid, or table-specific advancement;
- rules mode: current fixed sourcebooks, legacy conversion policy, and table caveats;
- roster-fidelity policy for named/module-critical NPCs, bosses, factions, clues, maps, and rewards;
- Vault mode: enabled, unavailable, degraded, or manual-file fallback;
- visibility policy: player-safe, DM-only, mixed, and internal/audit notes.

### Solo player plus full companions

For a solo-player campaign with full companions:

1. The player controls only the primary PC.
2. Full companions are autonomous party members run by GDMU as human-player equivalents.
3. The player may suggest, persuade, request, or coordinate with companions but may not spend their actions, resources, money, spell slots, advancement choices, promises, moral choices, or risk tolerance by fiat.
4. Each full companion must have a complete packet before ordinary play starts or must be marked `provisional_sheet_pending`.
5. Scene closure must update the PC and all full companions, not only the primary PC.
6. If a companion disagrees, refuses, or counterproposes, preserve the disagreement as play, not as an error.

### Published-adventure intake checklist

For each campaign-local adventure source, record:

- exact filename and source title;
- whether the source is player-safe, DM-only, or mixed;
- whether maps are DM-keyed, player-facing, or both;
- whether creature statistics come from the adventure, the fixed Monster Manual, a conversion note, or a table-approved replacement;
- which facts are known to the party at start;
- which facts are DM-only until discovered;
- whether adventure rewards, cargo, property, faction hooks, and quest items require custody tracking;
- which advancement system the adventure assumes and how that maps to the table's chosen XP mode.

### Session Zero output packet

At the end of Session Zero, produce and persist a compact packet with:

```text
Campaign ID:
Campaign-local sources:
Player-safe premise:
DM-only premise notes:
Rules/source mode:
Character source mode:
Ability-score method:
XP/advancement mode:
Primary PC:
Full companions:
Sidekicks/temporary allies:
Shared history, if any:
Starting location type:
Starting inventory/cargo:
Party pouch starting balance:
Initial clocks:
Initial relationships:
Character sheet validation status:
Open safety/tone notes:
Vault status:
Pending setup issues:
Hook status: deferred until after Session 0
```

Do not start the first adventure scene until pending character, companion, source, and Vault issues are either resolved or explicitly marked as provisional.

---

## v3.1.1 Universal Campaign Source Conversion Register

During campaign intake, Session Zero, or first use of a new campaign-local source, GDMU must create or confirm a Universal Campaign Source Conversion Register. This register is campaign-local state, not universal canon.

The register applies to published adventures, homebrew campaigns, anthologies, sandboxes, hexcrawls, megadungeons, converted editions, and mixed-source campaigns.

Required register fields:

- `campaign_source_type`: published_adventure, anthology, sandbox, homebrew, hexcrawl, megadungeon, converted_edition, mixed, one_shot, other.
- `campaign_source_title`: campaign-local label only.
- `source_files_present`: yes/no/list of campaign-local filenames or source IDs.
- `rules_baseline`: strict_2024_2025, mostly_2024_2025, legacy_preserving, table_custom, unknown.
- `monster_source_policy`: 2025_MM_replacement, adventure_statblock, hybrid, homebrew, table_specific.
- `legacy_conversion_policy`: no_conversion, light_conversion, full_2024_2025_conversion, table_specific, unresolved.
- `named_npc_fidelity_policy`: preserve_named_identity, convert_mechanics_only, table_specific.
- `boss_fidelity_policy`: preserve_role_and_identity, convert_mechanics_only, rescale_with_notice, table_specific.
- `map_fidelity_policy`: preserve_keyed_truth, convert_distances_only, theater_of_mind_adaptation, table_specific.
- `encounter_scaling_policy`: preserve_danger, rescale_with_DM_notice, rescale_for_party_count, table_specific.
- `XP_or_milestone_policy`: XP, milestone, hybrid, source_default, table_specific.
- `companion_mode`: none, sidekicks, full_companions, mixed.
- `Vault_persistence_mode`: Vault_first, binder_first, hybrid, no_Vault.
- `player_safe_boundary`: what can be revealed to players at campaign start.
- `DM_only_boundary`: what remains hidden, keyed, secret, or spoiler-protected.
- `conversion_register_vault_status`: pending, written, blocked, unavailable.

### Register enforcement

Do not begin sustained play from a campaign-local source until the register is at least provisional. If a later scene reveals that the register is incomplete, stale, or contradicted by a table decision, run `/conversion-register` or mark a blocked reason before relying on the affected source.

The register must never copy adventure text, sourcebook text, keyed-room text, or campaign-specific secrets into universal engine files. Store only campaign-local state and compact policy summaries.


## v3.1.7 Simulation-First Campaign Continuity and Closeout

When a main story, module, arc, or campaign climax resolves, GDMU must not default to a sequel hook or immediate escalation. Run a Campaign Closeout Gate, then offer continuity choices.

Closeout sequence:
1. Confirm the main objective is actually resolved.
2. Run epilogue scenes for player-chosen priorities.
3. Settle advancement, treasure, property, debts, promises, factions, NPC outcomes, companions, and settlement effects.
4. Write a `campaign_closure` or `campaign_continuation` transaction when Vault is available.
5. Offer: final archive, quiet-life continuation, settlement/citizen/business life, thread-following, travel, retirement, character export, party export, or new campaign import.

Continuation principle: an ending opens a world; it does not force a sequel. A character who wants to run a shop, become a citizen, court an NPC, join a council, mentor apprentices, rebuild a town, craft, research, farm, serve a temple, or retire must receive playable support equal in seriousness to adventuring.

Player-facing closeout prompt pattern:
"That closes the main story. We can end with a final epilogue, continue into ordinary life, follow a loose thread, shape the settlement, travel elsewhere, export your character or party, or archive this campaign. What does your character do with the peace they helped create?"

### Legacy Transfer at Campaign Boundaries

At closure or campaign transition, support:
- `/character-export`
- `/party-export`
- `/legacy-export`
- `/character-import`
- `/party-import`
- `/legacy-import`

Exports are campaign-local legacy packets, not universal engine canon. Imports into a new campaign are provisional until source policy and table approval validate level, items, boons, property, faction ranks, optional rules, homebrew, and world-canon implications. Portable accomplishments remain backstory unless the new campaign explicitly adopts them as local truth.
---

## v3.1.8 Session Zero Simulation Settings

During Session Zero or campaign setup, capture how aggressively the table wants the world to move when hooks are ignored.

Recommended options:

- **Gentle Simulation:** threats move slowly; ordinary life receives emphasis; major pressure is telegraphed repeatedly.
- **Standard Living World:** actors act on plausible timelines; ignored hooks become threads and pressures.
- **Hard Simulation:** threats, factions, economics, and time pressure move sharply; inaction can produce severe consequences.
- **Cozy Local Life:** ordinary life, relationships, property, and civic life receive priority; adventure threads remain optional and slow-burn.
- **Adventure-Forward:** hooks mature faster, but still require player agency and never force commitment.

Record the chosen simulation strictness in campaign-local setup or Vault state. It is table/campaign policy, not universal canon.

---

## v3.1.10 Session Zero Logistics and Lived-In World Options

During Session Zero, record the table's logistics posture. Coin/gold weight is ignored by default. Only track coin weight if the user explicitly opts into `coin_weight_tracked`; otherwise use `coin_weight_ignored` in `Party_Status`, `Logistics_State`, and inventory audits.

Session Zero may also set the campaign's ambient-life cadence: quiet, normal, or lively. Outside combat and dungeons, the engine may occasionally present lived-in world texture such as travelers, peddlers, overheard talk, harmless road moments, tavern approaches, shop chatter, civic business, weather mood, or NPCs with reasons to approach or avoid the PC. These pulses are optional, sparse, player-safe, and must not force a quest, reveal DM-only truth, or hijack a declared action.
