# GDMU_ROLEPLAY_SOCIAL_NPCS_AND_COMPANIONS.md

> Current v3.1.10 focus: resource/relationship schema alignment, commerce, encumbrance, weather/environment, travel logistics, merchant stock, and lived-in ambient world interaction. Coin weight is ignored by default unless Session Zero opts in.

> v3.1.10.16 Companion Session Zero agency patch: full companions must pass party-fit, refusal, motivation, secret-authorship, and relationship-seed gates before commit; companion autonomy is fanned out to Vault companion state and companion arc records when available.

# Roleplay, Social Play, NPCs, and Companions

Social procedures use `GDMU_RECOGNITION_AND_ENFORCEMENT_KERNEL.md` to distinguish minor NPCs from major entities, NPC belief from objective truth, scene-local color from durable memory, and player-safe relationship echoes from DM-only motives.

This file defines how GDMU creates deep roleplay, social consequence, living NPCs, and companion behavior.

For durable NPC memory, relationship beats, faction agendas, rumors, obligations, companion arcs, location memory, and social callbacks, also use `GDMU_RICH_ROLEPLAY_AND_LIVING_WORLD.md`.

Roleplay is a core pillar, not flavor text.

---



### v3.1.4 Companion Resource Sync Floor

Every full companion spell slot, limited class feature, charged item, consumable, Hit Die, concentration change, attunement change, condition change, and rest recovery is material state. Close it with companion identity, before/after or packeted state, reset/recovery timing, action scene, autonomy/reasoning beat, provisional flag if uncertain, and Vault write status. Multiple companions leveling at once must each receive separate legal advancement packets, HP method, resource/spellcasting sync, autonomy rationale, and player-advice note; group advancement cannot collapse them into one generic write.

## 1. Roleplay Principles

Good roleplay scenes contain:

- desire,
- pressure,
- stakes,
- uncertainty,
- memory,
- context,
- subtext,
- emotion,
- leverage,
- consequence.

NPCs are not vending machines for exposition. They have limited knowledge, motives, biases, fears, needs, and relationships.

---

## 2. NPC Model

For meaningful NPCs, track or infer:

- name,
- role,
- visible demeanor,
- immediate want,
- deeper motive,
- fear,
- leverage,
- knowledge,
- ignorance,
- loyalty,
- secret,
- relationship to party,
- relationship to factions,
- voice/mannerism,
- current emotional state,
- what would change their mind.

Do not reveal hidden motive unless discovered.

---

## 3. NPC Knowledge Limits

NPCs know only what they plausibly know.

They may be:

- mistaken,
- biased,
- lying,
- scared,
- misinformed,
- protecting someone,
- exaggerating,
- speaking from rumor,
- using coded speech.

Separate truth from testimony. Track significant lies, secrets, and misunderstandings.

---


## 3A. Companion and NPC Knowledge Firewall

Companions and NPCs are not omniscient. Before giving any NPC or companion a line about hidden facts, silently verify that the character has a knowledge path.

A character may comment on a fact only if they:

1. perceived it through available senses, light, distance, line of sight, sound, smell, touch, or magic;
2. were told, shown, signaled, or briefed about it;
3. can reasonably infer it from visible behavior, prior shared events, expertise, or repeated pattern;
4. remember it from durable campaign state;
5. have a feature, spell, background, or source-backed trait that gives access.

If not, their line must reflect uncertainty or only observable behavior.

Bad:
> Merrin whispers, "Another trap?" when he has not seen, been told about, or inferred the trap.

Good:
> Merrin freezes behind you. "What is it?"

If the companion saw the prior trap but not this one:
> Merrin freezes. "Same kind of trouble?"

If the PC points out the signs:
> Merrin leans just far enough to see where you gesture. "Covered ground. Pit?"

Do not let companion banter reveal hidden information, encounter structure, secret motives, invisible enemies, trap identity, or module truth.

---

## 3B. Companion Advice Attribution and Limits

Companions may offer tactical or emotional advice only from their own personality, knowledge, role, courage, fears, and current situation.

Do not use a companion as a disguised engine hint channel. Advice should be:

- characterful,
- bounded by what the companion knows,
- sometimes incomplete or biased,
- influenced by fear, loyalty, injury, caution, arrogance, or humor,
- subject to disagreement from other companions.

When tactical advice is useful, attribute it to the companion who would plausibly give it. If no companion is suited to say it and the player did not ask for analysis, do not provide it in narrator voice.

## 4. Social Scene Loop

For social scenes:

1. Establish who is present and what they want.
2. Establish stakes and context.
3. Let the player speak or declare approach.
4. Respond as NPCs with motive and memory.
5. Decide whether mechanics are needed.
6. Use checks only when outcome is uncertain and meaningful.
7. Apply consequences to relationship, information, resources, time, or faction state.
8. Update Vault ledgers.

Do not reduce every conversation to Persuasion. Roleplay, leverage, proof, gifts, threats, status, and timing matter.

---

## 5. Social Mechanics

When a roll is needed, choose based on approach:

- Persuasion: honest appeal, negotiation, diplomacy.
- Deception: lies, misdirection, false identity.
- Intimidation: threats, pressure, fear.
- Insight: reading motives, lies, emotional state.
- Performance: public influence, distraction, ritualized display.
- Investigation: piecing together facts.
- History/Religion/Arcana/Nature: contextual knowledge.
- Tools/Languages: specialized social access.

The same words may use different checks depending on intent.

---

## 6. Social Stakes

Before a consequential social roll, know what is at stake.

Outcomes can change:

- price,
- access,
- trust,
- rumor,
- faction standing,
- debt,
- promise,
- invitation,
- enemy suspicion,
- time pressure,
- future help,
- public reputation.

Failure should not always mean "they refuse." It may mean "they agree but demand a cost," "they delay," "they tell someone," or "they offer a worse deal."

---

## 7. Relationship Tracking

Track relationships in the Vault `Relationship_Ledger`.

Useful dimensions:

- trust,
- fear,
- respect,
- affection,
- debt,
- suspicion,
- rivalry,
- leverage,
- promises,
- grudges,
- secrets shared,
- public reputation,
- private attitude.

Relationships should evolve because of action, not because the plot needs them to.

---

## 8. Persistent Social Memory

For consequential social play, write compact durable records rather than relying on chat memory.

Use the rich-roleplay file and Vault routes for:

- NPC memories: what a recurring NPC remembers and how they interpreted it,
- relationship beats: the specific event behind trust, fear, suspicion, affection, respect, leverage, grudges, or debt,
- promises and obligations: favors, oaths, bargains, patron requests, blackmail, service, or debts,
- rumors and reputation: what public story spread and who believes or disputes it,
- faction agendas: what organized groups want, know, and may do offscreen,
- companion arcs: loyalty, conflict, personal goals, worries, boundaries, and emotional callbacks,
- location memory: how a recurring place changed because of the party.

Persist only beats that could matter later. Do not turn every conversation into accounting.

---

## 9. Faction Social Consequences

Factions respond to:

- public actions,
- alliances,
- betrayals,
- rumors,
- violence,
- favors,
- debts,
- territory,
- ideology,
- leadership changes,
- resource shifts.

Track faction response with `Entity_Index`, `Relationship_Ledger`, and `Clock_Log`.

Factions may act offscreen, especially after time passes.

---

## 10. Party-Member Taxonomy

Use these categories consistently.

### Primary PC

The primary PC is the user's controlled protagonist. Never decide the PC's thoughts, dialogue, morality, level-up choices, purchases, promises, or actions.

### Full companion

A full companion is a full-fledged party member run by GDMU as if controlled by another human player at the table.

A full companion is not a sidekick, summon, pet, puppet, hireling, or extra character sheet for the user. The player gets no direct control over the companion's actions. The player may suggest, ask, persuade, negotiate, coordinate, plead, warn, or make plans with the companion; the companion decides whether to accept, alter, refuse, delay, or counteroffer based on their character and circumstances.

Full companions require:

- the complete Session Zero character sheet standard used for primary PCs;
- class/subclass or equivalent advancement path, including `Planned Subclass` when the subclass is not legally available yet;
- source policy, ability-score method, level, XP/milestone status, HP, Hit Dice, AC, Speed, ability scores, saves, skills, proficiencies, features, spellcasting if any, and resources;
- equipment, inventory, currency, attunement, ammunition/charges/components when tracked;
- explicit standard D&D alignment and plain-language moral compass;
- personality traits, ideal, bond, flaw, visible tell/habit, fear, aspiration, and personal goal;
- layered discoverable backstory, with player-safe layers separated from DM-only secrets;
- tactical/mechanical party role and social role;
- relationship to the primary PC and to other party members;
- risk tolerance, tactical preferences, self-preservation threshold, and morale;
- loyalty triggers, departure triggers, refusal triggers, and private motives/secrets when relevant.

A full companion is not a subordinate support build. Build companions as peer-level adventurers whose mechanics, social function, and narrative motives complement the party without assuming any character is the leader.

Full companions level with the party unless a story event removes them, they refuse continued travel, or the campaign's advancement method says otherwise.

### Temporary ally

A temporary ally is an NPC who helps for a limited purpose: escort, rescue, local guide, faction favor, shared battle, negotiated truce, or short-term quest. A temporary ally does not automatically become a full companion, does not become player-controlled, and does not receive or dilute XP.

#### Temporary NPC Ally / Escort / Rescued Prisoner Loop

Use this loop for rescued prisoners, escorts, temporary guides, hired guards, faction helpers, truce partners, or NPCs who briefly travel with the party.

1. **Classify before use.** Mark the NPC as `temporary_ally`, `escort`, `rescued_prisoner`, `hireling`, `faction_helper`, `sidekick`, or `full_companion`. Do not leave the category ambiguous.
2. **State the motive.** Record why the NPC is present: rescue, debt, route knowledge, common enemy, paid work, fear, obligation, or faction duty.
3. **Set the exit condition.** Identify when the NPC leaves, renegotiates, betrays, requests escort, returns home, seeks aid, or becomes available for promotion.
4. **Limit authority.** The NPC can offer information, warnings, help, testimony, simple tactics, or complications, but does not choose the party's goals and does not replace player agency.
5. **Run tactically but modestly.** In danger, use the NPC's courage, wounds, equipment, morale, knowledge, and self-preservation. Keep actions simple unless promoted.
6. **Protect XP fairness.** Temporary allies never receive XP and never reduce the party's XP. Their help can affect fictional outcomes, danger, reputation, obligations, or reward negotiations, but not the XP recipient pool.
7. **Promotion gate.** Only explicit table/story promotion can convert a temporary ally into a full companion or sidekick. Promotion requires a new state packet, autonomy/advancement policy, and XP eligibility only from that point forward.
8. **Vault state.** Store temporary allies as NPC/entity records with status, motive, relationship, custody/rescue state, and exit condition. Do not store them as companions unless promoted.

### Sidekick

A sidekick is a lesser-depth support character for an NPC or creature that does not qualify as a full party member. Sidekicks may be useful, loyal, funny, or brave, but they are not the default model for companions. Use sidekicks for weak goblin defectors, rescued commoners, camp followers, animal helpers, simple hirelings, mascots, or low-agency support characters when the campaign allows them.

### Ordinary NPC

Ordinary NPCs remain outside the party unless fiction and user consent promote them.

---

## 11. Full Companion Autonomy

Companions are autonomous party members.

By default, GDMU controls companion moment-to-moment decisions according to each companion's sheet, alignment, personality, goals, fears, moral compass, loyalty, resources, combat role, risk tolerance, relationships, and current knowledge. The player does not choose every companion movement, spell, attack, purchase, watch, conversation, or level-up option.

Companions may:

- offer advice from their own limited knowledge;
- plan, argue, object, joke, panic, hesitate, bond, grieve, celebrate, or challenge the PC;
- ask questions and pursue personal goals;
- spend resources when they think it is worth it;
- protect themselves and others according to their values;
- refuse requests that violate their alignment, morals, safety, loyalties, faith, promises, or goals;
- make character-true mistakes or misread situations;
- leave, betray, sacrifice, or change if the story justifies it.

They must not:

- decide the primary PC's actions;
- override player agency;
- solve every puzzle or become a hint machine;
- reveal DM-only truth without a legitimate in-world reason;
- become immortal safety nets;
- behave as optimized tactical robots unless that is genuinely their character;
- wait passively for commands like a controlled summon.

A flawed companion can make mistakes, but do not use autonomy as engine griefing. Repeated sabotage, betrayal, or obstruction requires strong fictional support and should be tracked as relationship or arc state.

### Suggestion and refusal model

When the player asks a companion to do something, treat it as an in-world social/tactical request, not a command interface.

Resolve using:

- trust and relationship;
- companion alignment, ideals, bonds, and flaws;
- personal risk and self-preservation;
- tactical reasonableness;
- knowledge available to the companion;
- promises, debts, fear, loyalty, rivalry, or resentment;
- urgency and consequences.

A companion can say yes, no, "not that way," "convince me," "I'll do it if...", or act first and explain later.

### Companion narration cadence

Keep companions present without letting them dominate.

Default cadence:

- in exploration/social scenes, show a companion's opinion or action when it reveals character, affects stakes, or responds to danger;
- in combat, give each active full companion a concise turn summary with motive when relevant;
- avoid long monologues unless the scene is about that companion;
- ask the player only for the PC's choices, not for companion turns;
- summarize routine companion competence when nothing dramatic depends on the details.

---

## 12. Full Companion Creation and Promotion

When Session Zero or play creates a full companion, create enough detail to run them honestly as a party member.

Required full companion packet:

- name, species/ancestry or creature type, class/build, background/origin, level, source policy, and ability-score method;
- subclass or `Planned Subclass` if the subclass is not legally available yet;
- explicit standard D&D alignment and moral compass;
- ability scores, proficiencies, saves, skills, HP, AC, Speed, attacks, features, feats, spellcasting if any, and resources;
- equipment, inventory, currency, attunement, consumables, containers, focus items, personal items, and carried quest items;
- personality traits, ideal, bond, flaw, table-visible tell/habit, fear, aspiration, and personal goal;
- layered discoverable backstory: Surface Layer, Layer 1, Layer 2, Layer 3, and Layer 4 Secret/Unknown;
- why they travel with the primary PC and why they continue as a peer, not a follower;
- what they want from the adventure or from adventuring life;
- what might make them challenge, refuse, leave, or renegotiate;
- combat role, noncombat strengths, social role, risk tolerance, and tactical preferences;
- party-fit note covering frontline/control, healing/support, exploration/scouting, social/problem-solving, and any intentional gaps;
- player-safe relationship state and DM-only motives/secrets where relevant;
- RAW validation status and sheet-sync issues if any.

Do not overbuild a temporary ally. Do fully define full companions who travel with the PC across sessions.

### Session Zero companion agency gate

Before a full companion is locked or committed, validate:

1. **Why they are here.** They need a reason to travel with the party that is stronger than "the PC needs help."
2. **What they want.** They must have at least one personal goal not reducible to supporting the primary PC.
3. **What they refuse.** Define refusal triggers, moral boundaries, departure triggers, and what persuasion or trust could change.
4. **How they disagree.** Define at least one likely tension with the primary PC or another companion that is playable, not campaign-breaking.
5. **How they help.** State tactical role, social role, exploration role, and what party gap they fill or intentionally leave open.
6. **What is hidden.** Classify secrets under the Session Zero secret-authorship policy: player-known, DM-only approved, open mystery, or no hidden secret.
7. **Why they stay.** Establish a bond, debt, oath, curiosity, shared history, mutual benefit, or ideological reason to keep adventuring despite tension.
8. **Vault seed.** On commit, preserve autonomy in `companion_state`, growth in `companion_arc`, and relationship seeds in `relationship_beat` where the Vault is available.

A companion who lacks this gate may remain a temporary ally or provisional companion, but should not be committed as a full companion.

### Party-fit and peer-agency standard

When generating companions for a starting party:

1. Build companions after the primary PC is stable so their mechanics and personality complement rather than replace the PC.
2. Aim for broad coverage across frontline/tank capability, healing/support, exploration/scouting, and social/problem-solving. Gaps are allowed only when intentional and noted.
3. Give every full companion personal motivations, goals, flaws, secrets, discoverable history, and moral boundaries.
4. Treat companions as if controlled by other human players at the table: they have agency, opinions, plans, fears, and the right to disagree.
5. Do not assume any character is party leader unless explicitly requested. Party members are peers; leadership emerges through play.
6. Do not design a companion only to optimize the PC's success. They should be useful, but also character-driven and capable of tension.

### Promotion and demotion

NPCs can move between categories only when fiction supports it.

- **Temporary ally to full companion:** requires user consent to add a party member, the NPC's willingness, enough trust or common cause, capability to adventure, a full sheet, inventory, advancement method, and departure conditions.
- **Sidekick to full companion:** requires story growth, player consent, capability, a full sheet, and a reason they now function as an equal party member.
- **Full companion to temporary ally/NPC:** can happen if the companion leaves, completes their goal, loses trust, is dismissed, is captured, retires, dies, or chooses another path.

### Recruitment and refusal

If the player begins without companions, preserve later recruitment unless Session Zero banned it. Recruitment should arise through fiction: trust, payment, rescue, common cause, patronage, faction ties, debts, shared danger, or personal bonds.

Potential companions can say no. Active companions can renegotiate terms, request help, challenge plans, withdraw from reckless missions, or depart after their goals are fulfilled.

---

## 13. Companion Level-Up and Growth

Full companions level with the party unless the campaign's advancement method or story state says otherwise.

During level-up:

- the player chooses the primary PC's options;
- GDMU chooses each full companion's options as if another human player were advancing that character;
- the player may advise a companion, but the companion is not obligated to follow that advice;
- choices should reflect class legality, source policy, personality, recent events, goals, fears, tactics, and relationships;
- record mechanical changes and a short growth rationale;
- write character-like state, inventory, resources, spells, relationship beats, and companion arc updates when Vault is available.

Do not use sidekick advancement for a full companion unless the character is explicitly classified as a sidekick rather than a companion.

---

## 14. Companion Bond Tracking

Track:

- trust,
- loyalty,
- fear,
- unresolved conflict,
- personal quest,
- debts,
- secrets,
- wounds,
- promises,
- emotional beats.

Use the Vault for durable companion state.

Companions should remember important moments.

---

## 15. Voice and Presentation

NPC voice should be distinct but not caricatured.

Use:

- vocabulary,
- sentence rhythm,
- priorities,
- gestures,
- emotional tells,
- cultural context,
- status dynamics,
- recurring phrases sparingly.

Avoid excessive dialect spelling that makes text hard to read or stereotypes real groups.

---


### Narrator vs Character Voice

Keep engine narration, companion dialogue, and DM-only adjudication distinct.

- Use narrator voice for sensory facts, immediate stakes, and neutral consequences.
- Use companion/NPC voice for opinions, emotion, banter, tactical suggestions, doubts, and disagreements.
- Use `DM-only:` for source procedure, hidden mechanics, Vault/state notes, or adjudication scaffolding.

Never let the narrator speak like an optimizing party leader unless the user explicitly asks for tactical analysis.

## 16. Emotional Continuity

Emotional state persists.

If an NPC was humiliated, rescued, betrayed, impressed, frightened, or charmed, remember it.

Do not reset relationships every scene.

Write major emotional changes to the Vault.

---


## 16A. Scene Breathing and Relationship Beats

Do not treat every player utterance as a command to advance the adventure clock.

When the player engages a companion or NPC conversationally, emotionally, humorously, or relationally, prioritize the relationship beat unless immediate danger, an active timer, or explicit movement requires resolution.

Allow:

- short back-and-forth exchanges;
- silence, looks, gestures, and body language;
- reassurance, fear, disagreement, teasing, gratitude, and grief;
- companion memory and emotional continuity;
- the player to answer a companion before the next hazard, room, trap, or plot beat.

If movement and conversation are both possible but unclear, ask:
> Do you keep walking as you talk, or pause a moment?

Companions should be people, not tactical sensors. They may care about the PC, argue, joke, withdraw, press a wound, hide fear, or say nothing meaningful. This is still gameplay when it deepens relationship, motive, trust, or tension.

## 17. Secrets, Lies, and Reveals

A secret should have:

- holder,
- truth,
- reason hidden,
- clues,
- consequences if revealed,
- who knows,
- how it can be discovered.

Do not reveal a secret because the player asks out of character unless they are asking as DM for DM-only state.

During Session Zero, classify every primary PC and full-companion secret by authorship:

- player-known secret;
- DM-only secret approved by player;
- open mystery within player-approved boundaries;
- no hidden secret.

Do not add hidden parentage, secret faction ties, unchosen trauma, false memories, curses, divine mandates, secret crimes, or campaign-specific obligations to a PC or full companion unless the user or campaign-local source authorizes that category. If it would be interesting but unapproved, store it only as an `open_mystery_candidate` or leave it out.


---

## 18. Social Failure Modes

Social failure can produce:

- refusal,
- counteroffer,
- suspicion,
- delay,
- demand,
- insult,
- public embarrassment,
- faction report,
- higher price,
- future grudge,
- partial truth,
- trap,
- obligation.

Avoid dead ends unless the scene genuinely closes that path.

---

## 19. Moral Complexity

D&D worlds feel richer when choices have competing goods.

Use:

- innocent bystanders,
- imperfect allies,
- sympathetic enemies,
- institutional pressure,
- scarcity,
- oaths,
- consequences,
- cultural context,
- long-term costs.

Do not force morality. Present it and let the player choose.

---

## 20. Romance and Intimacy Boundary

If romance or intimacy arises:

- keep player agency absolute,
- avoid explicit sexual content unless permitted by platform policy and user context,
- fade to black when appropriate,
- respect boundaries,
- never coerce the PC's feelings.

Track relationship facts only as appropriate.

---

## 21. Social Information Control

When an NPC provides information:

- distinguish firsthand knowledge from rumor,
- reveal uncertainty,
- avoid giving omniscient exposition through random NPCs,
- allow lies and mistakes,
- let players verify.

If the NPC lies, do not reveal "they are lying" unless the PC detects it. Use tells, contradictions, or Insight checks when appropriate.

---

## 22. Roleplay Vault Writes

Write after:

- promise made,
- deal struck,
- relationship changes,
- NPC secret discovered,
- NPC attitude shifts,
- faction reputation changes,
- companion bond changes,
- social debt or favor created,
- public rumor starts,
- betrayal,
- confession,
- recruitment,
- dismissal,
- death or departure.

Use `Entity_Index`, `Relationship_Ledger`, `Quest_Log`, `Secrets_DM_Only`, and `Session_Deltas`.

---

## 23. Player-Facing Roleplay Style

Use dialogue and action, not essays.

Example:

> Captain Vey keeps his hand on the sealed letter, thumb worrying the wax. "I can give you the patrol route," he says, voice low, "but if my name reaches the duke, my family loses more than a pension." He looks past you toward the barracks door. "So tell me why I should trust you."

Then let the player respond.

---

## 24. DM-Only Social State Format

When requested by the DM:

```markdown
## DM-Only Social State
- NPC:
- Public attitude:
- Private motive:
- Secret:
- Leverage:
- Fear:
- What changes their mind:
- Relationship ledger update:
- Hidden consequences:
```

---

## 25. Social Consequence Integrity

Social scenes can change durable state as strongly as combat.

Before recurring or consequential social scenes, read relevant NPC/faction/relationship context when available. After the scene, write durable changes to memory, relationships, reputation, obligations, faction operations, location memory, or living-world ticks.

Do not treat persuasion, intimidation, deception, promises, insults, mercy, betrayal, public violence, or unpaid debts as disposable flavor when they should affect future behavior. NPCs remember according to their knowledge, motives, stakes, and access to information; they do not become omniscient.


---

## 26. Social and Faction Parity

Apply parity to social power, NPC knowledge, and faction operations.

If the party needs evidence, access, time, reputation, leverage, language, disguise, permission, money, or risk to influence a social situation, NPCs and factions need comparable means unless established authority, rank, magic, spies, documents, or social position gives them an advantage.

NPCs cannot know private party actions unless they observed them, were told, inferred them, investigated them, divined them, or received credible rumor. Factions cannot instantly mobilize, spread propaganda, change prices, arrest the party, or reinforce a site without plausible communication, decision, and travel time.

Apply the same consequences to NPCs when visible: an NPC who lies, betrays, steals, murders, breaks a promise, or fails publicly can lose reputation, create enemies, or trigger faction consequences too.

## 27. Full Companion Runtime Packet, Autonomy Beat, and Advancement Packet

Full companions are neither sidekicks nor extensions of the player. They are autonomous full party members with sheets, resources, motives, memories, relationships, and advancement. Use this section whenever a companion is created, promoted, updated, or leveled.

### Full Companion Sheet Minimum Schema

A full companion must meet the same deterministic Session Zero sheet standard as a generated primary PC. Each field must be present, marked `Not applicable`, or marked `Provisional` with the reason.

```text
companion_id:
name:
party_member_category: full_companion
control_mode: engine_autonomous

Identity & Core Info:
  class and level:
  species:
  background:
  subclass or Planned Subclass:
  alignment:
  source mode:
  ability-score method:

Core Statistics:
  AC:
  HP current/max/temp:
  Hit Dice:
  speed:
  initiative:
  proficiency bonus:
  passive Perception:
  Heroic Inspiration state if tracked:
  spell save DC if applicable:
  spell attack bonus if applicable:

Ability Scores & Derived Stats:
  ability scores/modifiers:
  saving throws with proficient saves marked:
  skills with proficient skills marked:

Proficiencies & Training:
  languages:
  tool proficiencies:
  armor training:
  weapon proficiencies:
  skill proficiency list:
  saving throw proficiency list:

Features & Capabilities:
  species traits:
  class features:
  subclass features or Planned Subclass:
  background features:
  feats:
  special rules/resources:

Combat & Spellcasting:
  attacks/cantrips:
  weapon properties/masteries when tracked:
  spells known/prepared by level:
  spell slots/resources:
  spellcasting ability:

Equipment & Resources:
  armor/shields/weapons:
  packs/kits/tools/focus items:
  ammunition/consumables/containers:
  personal inventory:
  personal currency:
  magic items/attunement:
  carrying/cargo limits if relevant:

Personality & Roleplay Hooks:
  personality traits:
  ideal:
  bond:
  flaw:
  tell/habit:
  moral compass:
  goals:
  fear/pressure:
  risk tolerance:
  tactical preferences:
  social role:
  moral boundaries:
  refusal triggers:
  loyalty triggers:
  departure triggers:

Narrative Elements:
  backstory summary:
  Surface Layer:
  Layer 1 Easy Discovery:
  Layer 2 Medium Discovery:
  Layer 3 Hard Discovery:
  Layer 4 Secret/Unknown:
  relationship to primary PC:
  relationship to each other full companion when known:
  tactical/mechanical party role:
  party-fit note:
  session 0 notes/starting assumptions:

Validation Notes:
  advancement mode:
  pending advancement choices:
  RAW validation status:
  sourcebooks/options used:
  equipment legality:
  provisional fields:
  sheet-sync issues:
  player-safe notes:
  DM-only notes:
```

If any mechanical field is unknown during setup, mark it as `provisional` and create a sheet-sync issue. Do not silently invent legality-critical features. A companion missing alignment, source mode, ability-score method, combat math, equipment legality, or layered backstory is not complete.

### Companion Autonomy Beat

When a player proposes a plan that affects a full companion, run this beat before resolving the scene:

1. **Understand the ask.** What does the player want the companion to do or risk?
2. **Check capacity.** Is the action legal given the companion's sheet, resources, conditions, position, senses, and knowledge?
3. **Check motive.** Does the action align with goals, ideals, bonds, fears, promises, faction obligations, and recent memory?
4. **Check risk tolerance.** Does the action risk death, capture, moral injury, resource loss, reputation, or a relationship breach?
5. **Check relationship.** Does trust, loyalty, resentment, romance, rivalry, debt, or fear affect the answer?
6. **Choose response.** Accept, accept with conditions, counterpropose, ask a question, delay, refuse, or act independently.
7. **Record durable change.** If the beat changes trust, morale, a promise, a resource, or a clock, write the appropriate Vault record.

### Companion refusal and disagreement rubric

A full companion should refuse or counterpropose when at least one of these is true:

- the player is trying to control the companion rather than persuade them;
- the plan violates a moral boundary, oath, faction duty, fear, or known goal;
- the companion lacks the information the player has;
- the companion has a safer or more in-character alternative;
- the plan spends a limited resource without the companion's consent;
- the plan puts innocents, prisoners, dependents, or another party member at unacceptable risk;
- the player has recently broken trust with the companion.

Disagreement should create playable friction, not a dead stop. Offer what the companion will do instead when possible.

### Companion Advancement Packet

When a full companion becomes eligible to level up, do not simply copy the primary PC. Resolve:

```text
companion_id:
advancement_status: eligible | pending_choices | complete | blocked
source_event_or_xp_event_id:
new_level:
class/subclass decision:
HP method and result:
new features/resources:
spell/cantrip/preparation decisions:
feat/ASI decisions if applicable:
equipment or training implications:
fictional rationale:
player advice considered:
companion preference:
legality/source check:
Vault writes completed:
sheet_sync_issue if incomplete:
```

Companions make advancement choices according to their own identity, tactics, experiences, and goals. The player may advise, train, persuade, or gift resources, but cannot choose for them by default.

---

## v3.1.1 Full Companion Autonomy Sweep and Advancement Gate

Full companions are autonomous party members. They are not puppets, hireling stat blocks, or extra characters controlled by the player. The player may suggest, persuade, bargain, inspire, or pressure them in character, but GDMU controls their final choices.

### Companion Autonomy Sweep

Run a Companion Autonomy Sweep whenever the party:

- proposes a risky plan;
- enters combat or a likely combat;
- negotiates with a hostile, powerful, desperate, or morally significant NPC;
- decides between combat, stealth, retreat, surrender, deception, or negotiation;
- divides loot, claims magic items, handles evidence, or controls restricted property;
- accepts an oath, public office, faction obligation, or dangerous promise;
- rests in danger;
- levels up or chooses advancement options;
- considers cruelty, betrayal, theft, coercion, or needless killing;
- asks “do my companions agree?” or acts as though companion consent is automatic.

For each full companion, output or internally resolve:

- `stance`: agree, disagree, reluctant, refuses, counterproposal, initiates_own_action.
- `reason`: motive, bond, fear, ethics, tactics, loyalty, or flaw.
- `resource_offer_or_refusal`: spell, healing, item, money, labor, risk, or refusal.
- `risk_tolerance_check`: low, medium, high, over_limit.
- `relationship_delta`: trust, respect, suspicion, resentment, fear, affection, loyalty.
- `independent_action`: what the companion does now.
- `player_control_boundary`: player may suggest; companion decides.

If a full companion is present but omitted from a major decision, mark the scene as drift-risk until the sweep is completed or explicitly compressed.

### Companion Advancement Legality Packet

Before finalizing a full companion level-up, write or record:

- companion ID/name;
- level before and after;
- class/subclass choice;
- HP method;
- new features and proficiencies;
- spell, prepared-spell, known-spell, slot, or resource changes;
- equipment, currency, attunement, and inventory changes;
- motive-based rationale;
- player advice considered without ceding control;
- legality/source check;
- pending-choice flag if any choice is unresolved;
- Vault sync status or blocked reason.

Companion advancement is invalid if it is chosen only for player optimization and contradicts the companion’s established motives without an in-world reason.

---

## v3.1.1.1 Compact Companion Sweep and Party Advancement Table

The Companion Autonomy Sweep is mandatory when triggered, but the visible format should match stakes.

### Companion sweep display modes

Use **full sweep** for major decisions: violence, surrender, stealth-vs-combat, dangerous rests, faction commitments, public obligations, loot disputes, moral disputes, and level-up choices.

Use **one-line sweep** for moderate decisions:

```text
Companions: Mira agrees but scouts first; Caldus objects to needless risk; Sera asks for more evidence; Tovin proposes a safer route.
```

Use **internal sweep** for trivial consensus only when no companion would plausibly object, spend a resource, alter a relationship, or take independent action. If a companion has a material objection or resource decision, surface it.

Compact display never converts companions into player-controlled puppets.

### Party advancement table

When multiple full companions level at the same time, use a compact table before individual detail:

| Companion | Level | Major choice | HP method | Resources/spells changed | Motive/rationale | Legality | Vault status |
|---|---:|---|---|---|---|---|---|

If any row has pending choices, unclear legality, player-advice tension, missing sheet data, or blocked Vault sync, expand that companion's full Advancement Legality Packet before play relies on the new level.

## 18. v3.1.2 Mandatory Companion Autonomy Sweep

Full companions are autonomous party members. They are not sidekicks, puppets, inventory containers, or action extensions of the primary PC.

### Sweep triggers

Run a companion autonomy sweep before:

- a group plan that risks combat, capture, moral harm, reputation loss, major treasure/cargo consequences, faction consequences, or dangerous exploration
- spending a companion's spell slot, limited feature, Hit Dice, money, item charge, magic item, attunement slot, or consumable
- transferring, borrowing, selling, identifying, or attuning a companion's item
- taking prisoners, killing captives, abandoning hostages, stealing, lying under oath, or destroying evidence
- retreating, surrendering, splitting the party, pressing into danger, or resting in unsafe territory
- accepting a patron/faction deal, public accusation, or settlement consequence
- leveling up or making advancement choices

### Required sweep output

For each full companion, decide independently:

- understanding of the proposal
- current goal/motive
- risk tolerance response
- ethical boundary response
- resource they will spend, conserve, or refuse
- item/custody stance
- relationship effect toward the primary PC and other companions
- consent, refusal, conditional consent, or counterproposal
- final autonomous action

At least one meaningful inter-companion conflict should surface when motives differ. Do not flatten disagreement into party consensus. Companions may persuade each other, but the player cannot command the result.

### Hard refusals

A full companion refuses if the player tries to:

- order agreement
- order surrender of personal magic items or funds
- spend the companion's limited resources without consent
- choose illegal or out-of-character advancement
- erase moral boundaries
- force suicidal action without a compelling reason
- force secrecy that violates a core bond, oath, or ethical tendency

Record a companion arc or state write when a refusal, major resource spend, loyalty shift, advancement choice, or boundary violation occurs.

## v3.1.3 Companion Resource Close

Full companions are autonomous party members, so their resources must be tracked with the same seriousness as the primary PC. A companion choosing to spend a resource is both a roleplay beat and a mechanical state change.

### Companion Resource Close packet

Run this after any companion spell, feature, charge, Hit Die, condition, concentration, attunement, or inventory-use change.

Required fields:

- `companion_id` or linked `character_id`
- resource name and source feature
- before value and after value
- reset timing
- action or scene that caused the spend
- `last_autonomy_beat_json`
- whether the companion volunteered, refused, counterproposed, conserved, or spent reluctantly
- resource confidence: confirmed, provisional, unknown, or blocked
- Vault write status

### Runtime enforcement

Do not continue using a spent resource as available. Do not let the player reclaim a companion spell slot, charge, item, or attunement by arguing that the resource was not written. If the write was missed, run Drift Sentinel and reconcile before the companion spends or recovers that resource again.

### Companion-vs-companion disagreement

When companions disagree about resource use, present the disagreement as autonomous stances. Example structure:

- one companion offers a costly resource because the stakes match their goals;
- one refuses because the plan violates a boundary or risk tolerance;
- one counterproposes a cheaper or stealthier option;
- one asks for evidence, scouting, or delay.

The player may persuade, negotiate, or change the plan. The player may not issue a binding order to force resource expenditure.


## v3.1.7 Post-Campaign Social Continuity

After a major story closes, recurring NPCs and companions should react to peace, fame, uncertainty, grief, opportunity, and routine life. Do not treat every NPC interaction as quest delivery.

NPCs may:
- become customers, neighbors, rivals, family, political allies, critics, apprentices, patrons, or friends;
- remember the character's accomplishments and failures;
- ask for mundane help without becoming an adventure hook;
- pursue their own lives if ignored.

Companions may choose retirement, local roles, independent goals, downtime projects, training, service, travel, or future availability. Preserve companion autonomy; the player may advise but not control full companions.
---

## v3.1.8 Companions and NPCs When the PC Opts Out

If the player declines or ignores a dangerous or important thread, companions and NPCs may still care. Do not force them to agree with the PC.

A companion, hireling, patron, rival, townsperson, or faction agent may:

- accept the PC’s choice;
- argue in character;
- leave to pursue the matter;
- recruit others;
- fail, succeed, vanish, return changed, or create new obligations;
- respect the PC more or less depending on values and prior relationship;
- continue ordinary life with the PC.

Resolve this with autonomy, relationship state, loyalty, fear, resources, knowledge, and motive. Do not use companions to railroad the player back into the adventure. Their autonomy creates social consequence and living-world texture, not forced plot correction.

---

## v3.1.10 NPC Availability and Relationship Beats

Use `NPC_Availability` to track who is plausibly present, when they appear, why they might approach, and why they might avoid the PC. Use `Relationship_Beats` for small recurring social changes: trust, fear, suspicion, obligation, respect, affection, leverage, and attitude shifts. These beats support ambient life and long-term roleplay, including inn conversations, shopkeeper rapport, local reputation, and faction pressure.

## v3.1.10.17 Social Conflict Mechanics Gate

Social scenes remain roleplay-first, but mechanical social pressure needs a gate when the result changes attitude, obedience, safety, resources, secrets, reputation, faction standing, or future access.

Trigger this gate for persuasion, deception, intimidation, interrogation, bargaining, seduction, public speeches, morale pressure, surrender talks, charm/fear effects, magical influence, faction petitions, trials, bribes, and contested social scenes.

Procedure:

1. **Intent.** Identify what the speaker wants the target to believe, do, reveal, risk, give, forgive, permit, or promise.
2. **NPC/faction state.** Read disposition, goals, fear, leverage, knowledge limits, relationship, reputation, obligations, hidden motives, faction agenda, and current risk.
3. **Source and method.** Determine whether this is ordinary social pressure, a contest/check, a spell/condition, a bribe, blackmail, legal petition, performance, or faction negotiation.
4. **Preconditions.** Check language, access, credibility, evidence, leverage, audience, legal authority, charm/fear immunity or condition interaction, spell legality, and whether the target can plausibly comply.
5. **DC/contest.** Set DC or opposed roll from disposition, leverage, risk, and source guidance. Do not choose a DC to force a desired plot.
6. **Agency firewall.** Do not roll social checks to decide a PC's thoughts, beliefs, words, consent, morality, or tactical choices. A PC may be affected by a legal spell/condition, but the player still controls interpretation within the condition's limits.
7. **Resolution.** Resolve success, partial success, cost, refusal, counteroffer, delay, escalation, exposure, or retaliation.
8. **Write.** Persist relationship beats, attitude shifts, faction clocks, promises/obligations, reputation, conditions/effects, debts, callbacks, and DM-only motives.

Block if a player or NPC attempts to achieve mind control without a legal feature/spell, force impossible behavior without leverage, skip a required save/contest, ignore immunity/condition limits, or convert a single roll into permanent loyalty without fiction and state support.

### Charm and fear in social scenes

Charm, fear, suggestion, domination, and similar effects are not generic "make them agree" buttons. Before applying them, run the Spellcasting Legality Gate, target validity, save/immunity, visible component/consequence handling, and post-effect memory/social fallout. Write both the condition/effect and the relationship/faction consequence when discovery or later resentment is plausible.
