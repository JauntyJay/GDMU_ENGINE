// GDMU Vault Apps Script v3.1.10.16 Session Zero phase-gate and Vault spine patch; preserves v3.1.10.13 dice throughput, idempotent roll groups, and roll metadata package. Backend logic preserves v3.1.10.8 OpenAPI schema validation and v3.1.10.7 condition lifecycle/certification consolidation, resources, logistics, weather, lived-in world, whole-campaign simulation, autonomous world runtime, legacy transfer, semantic proof gates, dice integrity, and sustained-play invariant enforcement.

const TRANSACTION_TYPE_PRESETS = [
  "scene_close", "adventure_turn_close", "combat_aftermath", "loot_resolution",
  "xp_award", "milestone_award", "level_up", "rest", "settlement_project",
  "dungeon_turn", "travel_logistics_close", "published_adventure_conversion",
  "inventory_transfer", "party_pouch_change", "relationship_shift",
  "faction_clock_update", "social_faction_close", "settlement_aging_close",
  "map_update", "entity_status_reconcile", "companion_resource_close",
  "player_safe_lint", "sync_repair", "campaign_closure",
  "campaign_continuation", "post_campaign_simulation", "quiet_life",
  "settlement_life", "thread_maturation", "worldline_update", "threat_agenda",
  "declined_hook", "offscreen_actor_turn", "ordinary_life", "property_business",
  "civic_life", "witnessed_event", "time_passes", "ambient_interaction", "travel_segment", "weather_environment", "logistics_update", "supply_check", "merchant_stock", "npc_availability", "legacy_export", "legacy_import"
];

const HARD_BLOCKED_PARTY_POUCH_CUSTODY_CLASSES = [
  "bulky", "stolen", "restricted", "evidence", "quest", "prisoner_body",
  "magic", "immobile", "transport_dependent", "disputed", "faction_property",
  "vehicle", "mount", "corpse", "prisoner", "cargo"
];

const HARD_BLOCKED_PARTY_POUCH_BULK_STATUS = [
  "bulky", "wagon", "vehicle", "immobile", "transport_dependent",
  "transport_required", "oversized", "prisoner", "body", "corpse"
];

const ENTITY_STATUS_CONFLICT_CLASSES = {
  dead: ["dead", "deceased", "slain", "killed", "executed", "destroyed_creature", "corpse", "body"],
  alive: ["alive", "active", "available", "present", "missing_but_alive", "fled", "escaped"],
  captured: ["captured", "imprisoned", "jailed", "bound", "hostage", "detained", "in_custody", "still_in_custody", "prisoner"],
  free: ["free", "available", "at_large", "escaped", "released", "not_in_custody"],
  destroyed: ["destroyed", "ruined", "burned", "collapsed", "unusable", "broken", "spent"],
  usable: ["usable", "active", "available", "intact", "operational", "working"],
  hostile: ["hostile", "enemy", "antagonistic", "aggressive", "attacking", "opposed"],
  allied: ["allied", "ally", "friendly", "friend", "supportive", "loyal", "cooperative"],
  evidence_controlled: ["evidence", "evidence_controlled", "held_as_evidence", "chain_of_custody", "legal_hold"],
  evidence_released: ["evidence_released", "returned", "released_evidence", "uncontrolled_evidence", "discarded"]
};

const ENTITY_STATUS_CONFLICT_PAIRS = [
  ["dead", "alive"],
  ["captured", "free"],
  ["destroyed", "usable"],
  ["hostile", "allied"],
  ["evidence_controlled", "evidence_released"]
];

const FINAL_XP_STATUSES = ["", "confirmed", "complete", "awarded", "final"];
const NONFINAL_XP_STATUSES = ["pending", "provisional", "blocked", "reversed", "superseded", "adjusted"];

const DEFAULT_ACTION_TOKEN = "57792d1d-39aa-4203-b6f4-debe25b54594-f6ba57fa-15f3-4708-b727-ccc528ec231d";

const TABLES = {
  CAMPAIGNS: "Campaigns",
  CAMPAIGN_SETUP_DRAFTS: "Campaign_Setup_Drafts",
  CAMPAIGN_CHAT_BINDINGS: "Campaign_Chat_Bindings",
  CAMPAIGN_SOURCE_DOCUMENTS: "Campaign_Source_Documents",
  CAMPAIGN_CHARACTERS: "Campaign_Characters",
  CAMPAIGN_SAFETY_TONE: "Campaign_Safety_Tone",
  CHARACTER_STATE: "Character_State",
  CHARACTER_RESOURCES: "Character_Resources",
  CHARACTER_CONDITIONS: "Character_Conditions",
  CHARACTER_SPELLCASTING: "Character_Spellcasting",
  CHARACTER_ACTIVE_EFFECTS: "Character_Active_Effects",
  COMPANION_STATE: "Companion_State",
  PARTY_STATUS: "Party_Status",
  SHEET_SYNC_ISSUES: "Sheet_Sync_Issues",
  STANDING_ORDERS: "Standing_Orders",
  REST_EVENTS: "Rest_Events",
  SCENE_STATE: "Scene_State",
  KNOWN_MAP: "Known_Map",
  INVENTORY_ITEMS: "Inventory_Items",
  CURRENCY_LEDGER: "Currency_Ledger",
  ATTUNEMENT_LEDGER: "Attunement_Ledger",
  NPC_MEMORY: "NPC_Memory",
  RELATIONSHIP_BEATS: "Relationship_Beats",
  FACTION_AGENDAS: "Faction_Agendas",
  FACTION_OPERATIONS: "Faction_Operations",
  RUMOR_REPUTATION: "Rumor_Reputation",
  PROMISES_OBLIGATIONS: "Promises_Obligations",
  COMPANION_ARCS: "Companion_Arcs",
  LOCATION_MEMORY: "Location_Memory",
  SOCIAL_CALLBACKS: "Social_Callbacks",
  LIVING_WORLD_TICKS: "Living_World_Ticks",
  SETTLEMENT_PRESSURE_BOARDS: "Settlement_Pressure_Boards",
  WORLDLINE_STATE: "Worldline_State",
  THREAT_AGENDAS: "Threat_Agendas",
  DECLINED_HOOKS: "Declined_Hooks",
  OFFSCREEN_ACTOR_TURNS: "Offscreen_Actor_Turns",
  ORDINARY_LIFE_STATE: "Ordinary_Life_State",
  PROPERTY_BUSINESS: "Property_Business",
  CIVIC_STATUS: "Civic_Status",
  WITNESSED_EVENTS: "Witnessed_Events",
  THREAD_MATURATION: "Thread_Maturation",
  WEATHER_ENVIRONMENT: "Weather_Environment",
  LOGISTICS_STATE: "Logistics_State",
  TRAVEL_SEGMENTS: "Travel_Segments",
  AMBIENT_INTERACTIONS: "Ambient_Interactions",
  NPC_AVAILABILITY: "NPC_Availability",
  MERCHANT_STOCK: "Merchant_Stock",
  CURRENT_STATE: "Current_State",
  SESSION_INDEX: "Session_Index",
  SESSION_DELTAS: "Session_Deltas",
  ROLL_LOG: "Roll_Log",
  XP_LEDGER: "XP_Ledger",
  PARTY_LEDGER: "Party_Ledger",
  ENTITY_INDEX: "Entity_Index",
  QUEST_LOG: "Quest_Log",
  CLOCK_LOG: "Clock_Log",
  LOCATION_INDEX: "Location_Index",
  INVENTORY_LEDGER: "Inventory_Ledger",
  RELATIONSHIP_LEDGER: "Relationship_Ledger",
  RULES_RULINGS_LEDGER: "Rules_Rulings_Ledger",
  SECRETS_DM_ONLY: "Secrets_DM_Only",
  LEGACY_EXPORTS: "Legacy_Exports",
  LEGACY_IMPORTS: "Legacy_Imports",
  SYNC_ERRORS: "Sync_Errors"
};

const HEADERS = {
  Campaigns: ["campaign_id", "title", "status", "created_at", "updated_at", "last_session_id", "default_visibility", "notes_json", "source_type", "source_title", "source_file_names_json", "campaign_tone", "party_summary", "player_safe_summary", "dm_only_ref", "last_played_at"],
  Campaign_Setup_Drafts: ["setup_id", "campaign_id", "draft_status", "proposed_title", "source_type", "source_title", "source_file_names_json", "tone_json", "safety_json", "party_json", "characters_json", "rules_options_json", "player_safe_premise", "dm_only_notes_json", "session_zero_summary", "setup_phase_json", "validation_json", "hook_status", "readback_status", "created_at", "updated_at", "committed_campaign_id"],
  Campaign_Chat_Bindings: ["binding_id", "campaign_id", "chat_label", "binding_status", "last_confirmed_at", "last_seen_session_id", "notes_json"],
  Campaign_Source_Documents: ["campaign_id", "source_id", "source_type", "source_title", "file_name", "file_role", "uploaded_at", "notes_json"],
  Campaign_Characters: ["campaign_id", "character_id", "character_name", "player_name", "level", "class_summary", "ancestry_background_summary", "status", "player_safe_json", "dm_only_json", "updated_at"],
  Campaign_Safety_Tone: ["campaign_id", "tone_json", "safety_json", "table_expectations_json", "rules_options_json", "updated_at"],
  Character_State: ["campaign_id", "character_id", "character_name", "current_hp", "temp_hp", "max_hp", "hit_dice_json", "death_saves_json", "exhaustion", "armor_class", "passive_scores_json", "saving_throws_json", "skills_json", "status", "sheet_confidence", "last_verified_source", "provisional_json", "player_safe_json", "dm_only_json", "updated_at", "summary", "derived_ac_json", "attacks_json", "resources_json", "inventory_summary_json"],
  Character_Resources: ["campaign_id", "character_id", "resource_id", "resource_name", "current_value", "max_value", "reset_on", "source_feature", "charges_json", "provisional", "updated_at", "resource_label"],
  Character_Conditions: ["campaign_id", "character_id", "condition_id", "condition_name", "status", "source", "started_at", "ends_at", "notes", "visibility", "updated_at", "ended_at", "end_reason", "active"],
  Character_Spellcasting: ["campaign_id", "character_id", "spellcasting_id", "slots_json", "pact_slots_json", "prepared_spells_json", "known_spells_json", "spellcasting_ability", "concentration_json", "ritual_notes", "provisional", "updated_at"],
  Character_Active_Effects: ["campaign_id", "target_id", "effect_id", "effect_name", "source", "status", "duration", "concentration", "mechanical_json", "visibility", "updated_at", "active"],
  Companion_State: ["campaign_id", "companion_id", "companion_name", "status", "party_member_category", "sheet_character_id", "level", "xp", "milestone_status", "advancement_status", "chosen_features_json", "hp_method", "advancement_rationale", "player_advice_considered", "current_hp", "temp_hp", "max_hp", "conditions_json", "resources_json", "spellcasting_json", "inventory_json", "currency_json", "attunement_json", "attitude", "role", "control_mode", "advancement_mode", "risk_tolerance", "tactical_preferences_json", "recruitment_status", "autonomy_json", "moral_boundaries_json", "refusal_triggers_json", "loyalty_trigger", "departure_trigger", "level_up_notes_json", "companion_advancement_json", "last_autonomy_beat_json", "blocked_reason", "reconciliation_required", "player_safe_json", "dm_only_json", "updated_at"],
  Party_Status: ["campaign_id", "status_id", "scene_id", "location", "party_condition", "party_profile", "primary_pc_id", "companion_mode", "recruit_later", "full_companion_ids_json", "sidekick_ids_json", "temporary_ally_ids_json", "difficulty_policy_json", "roster_fidelity_policy_json", "solo_risk_warnings_json", "party_level_json", "level_up_policy_json", "party_pouch_json", "party_ledger_policy_json", "coin_weight_policy", "restricted_funds_json", "disputed_party_funds_json", "last_loot_reconciliation_scene_id", "marching_order_json", "travel_posture_json", "rest_state_json", "watch_order_json", "resources_json", "visible_clocks_json", "sync_warnings_json", "updated_at", "visibility"],
  Sheet_Sync_Issues: ["campaign_id", "issue_id", "subject_type", "subject_id", "field_name", "issue_type", "description", "status", "provisional_value_json", "required_confirmation", "blocked_reason", "reconciliation_required", "transaction_type", "state_preconditions_json", "updated_at", "resolved_at", "resolution_summary", "superseded_by"],
  Standing_Orders: ["campaign_id", "standing_order_id", "scope", "order_text", "mechanical_effect_json", "activation_conditions_json", "status", "last_confirmed_at", "updated_at"],
  Rest_Events: ["timestamp", "campaign_id", "session_id", "scene_id", "rest_id", "rest_type", "location", "watch_order_json", "interruptions_json", "resource_changes_json", "clock_changes_json", "outcome", "notes", "dm_only_json"],
  Scene_State: ["campaign_id", "scene_id", "active_scene", "location_id", "current_location", "visible_situation", "time_state_json", "light_noise_json", "stealth_state_json", "awareness_state_json", "hazards_json", "exits_json", "combat_roster_json", "enemy_placement_json", "initiative_state_json", "tactical_map_json", "source_validation_json", "parity_notes_json", "alert_state_json", "dm_only_json", "updated_at", "summary", "player_safe_json", "visibility"],
  Known_Map: ["campaign_id", "map_id", "location_id", "map_scope", "player_known_json", "open_questions_json", "map_state_version", "player_known_map_version", "stale_map_flag", "last_verified_scene_id", "blocked_reason", "reconciliation_required", "last_updated"],
  Inventory_Items: ["campaign_id", "item_id", "item_name", "owner", "legal_claim", "custodian", "container_location", "quantity", "identified_state", "attunement_state", "charges_json", "value", "bulk_status", "transport_status", "dispute_status", "reward_claim_json", "restricted_use", "source_context", "visibility", "custody_history_json", "player_safe_json", "dm_only_json", "updated_at", "unit_weight_lb", "total_weight_lb", "value_json", "item_tags_json", "consumable", "uses_or_days", "merchant_source", "purchase_price_json"],
  Currency_Ledger: ["timestamp", "campaign_id", "session_id", "owner", "currency_json", "change_type", "reason", "visibility", "notes", "dm_only_json", "transaction_id"],
  Attunement_Ledger: ["timestamp", "campaign_id", "session_id", "character_id", "item_id", "item_name", "attunement_status", "started_at", "completed_at", "source_rest_id", "effect_json", "notes", "transaction_id"],
  NPC_Memory: ["campaign_id", "npc_id", "memory_id", "event_summary", "emotional_weight", "who_was_involved_json", "npc_interpretation", "memory_tags_json", "player_safe_json", "dm_only_json", "last_referenced_at", "future_callback", "status", "created_at", "updated_at"],
  Relationship_Beats: ["campaign_id", "beat_id", "source_entity", "target_entity", "beat_type", "trust_delta", "fear_delta", "obligation_delta", "respect_delta", "affection_delta", "suspicion_delta", "leverage_delta", "public_or_private", "summary", "beat_summary", "relationship_delta_json", "relationship_changes_json", "affected_entities_json", "affected_factions_json", "player_safe_summary", "player_safe_json", "dm_only_json", "created_at", "visibility"],
  Faction_Agendas: ["campaign_id", "faction_id", "agenda_id", "agenda_summary", "resources_json", "pressure_json", "stance_toward_party", "known_party_actions_json", "current_operation", "next_offscreen_move", "clock_link", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Faction_Operations: ["campaign_id", "operation_id", "faction_id", "operation_summary", "status", "pressure_source", "clock_link", "visible_effect_json", "hidden_effect_json", "started_at", "updated_at"],
  Rumor_Reputation: ["campaign_id", "rumor_id", "origin", "claim", "truth_status", "spread_scope", "who_believes_json", "who_disputes_json", "reputation_effect_json", "decay_or_escalation", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Promises_Obligations: ["campaign_id", "obligation_id", "owed_by", "owed_to", "obligation_type", "terms", "deadline", "status", "consequence_if_broken", "player_safe_json", "dm_only_json", "created_at", "updated_at"],
  Companion_Arcs: ["campaign_id", "companion_id", "arc_id", "bond_state", "loyalty_trust", "unresolved_conflict", "private_worry", "personal_goal", "recent_emotional_beat", "line_they_will_not_cross", "next_initiative", "player_safe_json", "dm_only_json", "updated_at"],
  Location_Memory: ["campaign_id", "location_id", "memory_id", "public_memory", "damage_or_repair", "local_reputation", "security_changes_json", "price_or_access_changes_json", "available_contacts_json", "unresolved_local_threads_json", "player_safe_json", "dm_only_json", "updated_at"],
  Social_Callbacks: ["campaign_id", "callback_id", "trigger_context", "callback_summary", "related_entities_json", "visibility", "priority", "status", "last_checked_at", "player_safe_json", "dm_only_json"],
  Living_World_Ticks: ["timestamp", "campaign_id", "session_id", "scene_id", "tick_id", "time_passed", "trigger", "visible_changes_json", "hidden_changes_json", "affected_entities_json", "notes"],
  Settlement_Pressure_Boards: ["campaign_id", "settlement_board_id", "settlement_id", "location_id", "public_status", "dm_only_status", "active_pressures_json", "faction_influence_json", "public_reputation", "law_order_status", "fear_courage_status", "short_term_projects_json", "promises_obligations_json", "open_clocks_json", "offscreen_moves_json", "next_check_trigger", "settlement_trigger_source", "last_public_event_id", "last_dm_only_event_id", "blocked_reason", "reconciliation_required", "player_safe_summary", "dm_only_json", "updated_at"],
  Worldline_State: ["campaign_id", "worldline_id", "scope", "current_baseline", "player_chosen_life", "active_threads_json", "threats_json", "settlement_pressures_json", "next_tick_trigger", "time_state_json", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Threat_Agendas: ["campaign_id", "threat_id", "threat_name", "goal", "current_phase", "resources_json", "known_opposition_json", "visible_signs_json", "hidden_plan_json", "next_move_if_unopposed", "next_move_if_opposed", "consequences_by_stage_json", "intervention_points_json", "clock_link", "status", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Declined_Hooks: ["campaign_id", "hook_id", "hook_summary", "player_choice", "declined_at", "converted_to_thread_id", "who_else_cares_json", "next_offscreen_actor", "visible_followup_json", "status", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Offscreen_Actor_Turns: ["timestamp", "campaign_id", "turn_id", "actor_id", "actor_type", "actor_goal", "action_summary", "resources_used_json", "opposition_json", "outcome_state", "visible_effect_json", "hidden_effect_json", "linked_thread_id", "linked_threat_id", "next_move", "visibility", "player_safe_json", "dm_only_json"],
  Ordinary_Life_State: ["campaign_id", "life_id", "character_id", "location_id", "life_mode", "daily_routine_json", "relationships_json", "income_expense_json", "projects_json", "risks_json", "joys_json", "current_scene_seed", "next_check_trigger", "status", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Property_Business: ["campaign_id", "property_id", "owner_id", "location_id", "property_type", "business_name", "business_status", "staff_json", "customers_json", "suppliers_json", "inventory_json", "income_expense_json", "risks_json", "opportunities_json", "next_check_trigger", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Civic_Status: ["campaign_id", "civic_id", "character_id", "settlement_id", "status_summary", "rights_obligations_json", "public_reputation", "council_factions_json", "local_law_json", "active_petitions_json", "next_check_trigger", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Witnessed_Events: ["timestamp", "campaign_id", "event_id", "scene_id", "location_id", "event_summary", "what_pc_can_notice", "player_response", "visible_consequence_json", "hidden_consequence_json", "linked_thread_id", "linked_threat_id", "visibility", "player_safe_json", "dm_only_json"],
  Thread_Maturation: ["campaign_id", "thread_id", "thread_summary", "maturity_stage", "previous_stage", "visible_signs_json", "pressure_json", "opportunity_json", "complication_json", "arc_candidate_json", "player_buy_in_status", "next_check_trigger", "status", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Weather_Environment: ["campaign_id", "weather_id", "location_id", "route_id", "time_period", "weather_condition", "temperature_band", "visibility_level", "wind", "precipitation", "road_condition", "travel_effect_json", "camp_effect_json", "supply_effect_json", "mood_json", "source", "player_safe_json", "dm_only_json", "updated_at"],
  Logistics_State: ["campaign_id", "logistics_id", "party_id", "coin_weight_policy", "food_days", "water_days", "light_sources_json", "carried_weight_json", "containers_json", "mounts_vehicles_json", "bulky_cargo_json", "travel_warnings_json", "player_safe_json", "dm_only_json", "updated_at"],
  Travel_Segments: ["campaign_id", "segment_id", "origin", "destination", "route", "distance", "time_passed", "weather_id", "road_condition", "traffic_level", "safety_level", "ambient_pulse_json", "threat_pressure_json", "supply_delta_json", "result_summary", "player_safe_json", "dm_only_json", "updated_at"],
  Ambient_Interactions: ["campaign_id", "interaction_id", "location_id", "route_id", "scene_id", "interaction_type", "trigger", "npc_id", "npc_role", "tone", "player_safe_summary", "possible_hooks_json", "not_forced", "followup_status", "visibility", "dm_only_json", "created_at"],
  NPC_Availability: ["campaign_id", "npc_id", "location_id", "usual_places_json", "active_hours_json", "current_mood", "relationship_to_pc", "reason_to_approach_json", "reason_to_avoid_json", "last_seen", "next_possible_contact", "visibility", "player_safe_json", "dm_only_json", "updated_at"],
  Merchant_Stock: ["campaign_id", "merchant_id", "location_id", "merchant_name", "stock_json", "services_json", "restrictions_json", "restock_cadence", "supply_pressure_json", "price_modifiers_json", "refusal_reasons_json", "player_safe_json", "dm_only_json", "updated_at"],
  Current_State: ["campaign_id", "state_json", "player_safe_json", "dm_only_json", "active_scene", "current_location", "session_id", "updated_at"],
  Session_Index: ["campaign_id", "session_id", "started_at", "ended_at", "resume_point", "player_safe_summary", "dm_only_summary", "major_events_json", "updated_at"],
  Session_Deltas: ["timestamp", "campaign_id", "session_id", "scene_id", "visibility", "event_type", "summary", "affected_trackers_json", "state_patch_json", "dm_only_json", "source", "actor", "transaction_type", "state_preconditions_json", "conversion_register_json", "blocked_reason", "reconciliation_required", "closure_unresolved_hooks_json", "closure_npc_states_json", "closure_loot_claims_json", "closure_dm_only_secrets_json", "closure_archive_status", "travel_supplies_json", "encumbrance_json", "cargo_transport_json", "light_fuel_json", "mounts_json", "watch_order_json", "time_passed", "ambient_pulse_json", "weather_environment_json"],
  Roll_Log: ["timestamp", "campaign_id", "session_id", "scene_id", "actor", "label", "expression", "roll_type", "total", "rolls_json", "dc", "ac", "advantage_state", "success", "visibility", "notes", "request_id", "batch_id", "roll_id", "actor_id", "target", "target_id", "entity_id", "entity_type", "roll_group_json"],
  XP_Ledger: ["xp_event_id", "campaign_id", "session_id", "scene_id", "award_type", "achievement_summary", "source_context", "resolution_state", "obstacle_id", "milestone_id", "story_award_key", "difficulty_equivalent", "base_xp", "adjustments_json", "final_xp", "recipients_json", "excluded_members_json", "recipient_set_hash", "duplicate_check_hash", "provisional_status", "reasoning_json", "player_safe_summary", "dm_only_notes", "related_clock_ids_json", "related_faction_ids_json", "related_quest_ids_json", "level_up_triggered", "created_at"],
  Party_Ledger: ["transaction_id", "timestamp", "campaign_id", "session_id", "scene_id", "owner", "transaction_type", "item_or_currency_json", "value_json", "delta_json", "resulting_balance_json", "carried_by", "legal_status", "custody_class", "evidence_packet_json", "legal_authority", "return_or_reward_status", "bulk_status", "transport_status", "dispute_status", "reward_claim_json", "restricted", "restriction_notes", "source_context", "related_item_ids_json", "related_xp_event_ids_json", "related_clock_ids_json", "consent_or_dispute_json", "blocked_reason", "reconciliation_required", "player_safe_summary", "dm_only_json", "affected_entities_json", "affected_factions_json", "relationship_changes_json", "faction_clock_changes_json", "no_affected_social_targets_reason"],
  Entity_Index: ["campaign_id", "entity_id", "name", "entity_type", "visibility", "status", "prior_status", "status_conflict_flag", "status_resolution_json", "last_verified_scene_id", "location", "attitude", "motivation", "known_to_players", "player_safe_json", "dm_only_json", "updated_at"],
  Quest_Log: ["campaign_id", "quest_id", "title", "status", "visibility", "summary", "current_step", "stakes", "related_entities_json", "rewards_json", "dm_only_json", "updated_at"],
  Clock_Log: ["campaign_id", "clock_id", "name", "status", "visibility", "value", "max_value", "trigger", "summary", "dm_only_json", "updated_at"],
  Location_Index: ["campaign_id", "location_id", "name", "parent_location", "location_type", "visibility", "discovered", "keyed_state_json", "exits_json", "hazards_json", "dm_only_json", "updated_at"],
  Inventory_Ledger: ["timestamp", "campaign_id", "session_id", "item_id", "item_name", "owner", "change_type", "quantity", "rarity", "value", "visibility", "notes", "dm_only_json"],
  Relationship_Ledger: ["campaign_id", "relationship_id", "source_entity", "target_entity", "attitude", "trust", "leverage", "promises_json", "grudges_json", "visibility", "player_safe_json", "dm_only_json", "updated_at", "trust_delta", "fear_delta", "obligation_delta", "beat_type", "beat_summary", "relationship_delta_json", "relationship_changes_json", "affected_entities_json", "affected_factions_json", "player_safe_summary", "no_affected_social_targets_reason"],
  Rules_Rulings_Ledger: ["timestamp", "campaign_id", "ruling_id", "topic", "source_basis", "decision", "scope", "visibility", "notes"],
  Secrets_DM_Only: ["campaign_id", "secret_id", "category", "summary", "truth_json", "related_entities_json", "active", "updated_at"],
  Legacy_Exports: ["export_id", "campaign_id", "export_type", "scope", "character_id", "party_ids_json", "player_safe_json", "dm_only_json", "source_policy_json", "validation_status", "created_at", "updated_at"],
  Legacy_Imports: ["import_id", "campaign_id", "source_campaign_id", "target_campaign_id", "import_type", "scope", "character_id", "party_ids_json", "player_safe_json", "dm_only_json", "source_policy_json", "validation_status", "approval_status", "conversion_notes_json", "created_at", "updated_at"],
  Sync_Errors: ["timestamp", "campaign_id", "route", "error", "message", "blocked_reason", "reconciliation_required", "transaction_type", "state_preconditions_json", "payload_json", "error_id", "status", "resolved_at", "resolution_summary", "superseded_by"]
};

const ROUTE_TO_TABLE = {
  campaigns: TABLES.CAMPAIGNS,
  setup_drafts: TABLES.CAMPAIGN_SETUP_DRAFTS,
  chat_bindings: TABLES.CAMPAIGN_CHAT_BINDINGS,
  source_documents: TABLES.CAMPAIGN_SOURCE_DOCUMENTS,
  characters: TABLES.CAMPAIGN_CHARACTERS,
  safety_tone: TABLES.CAMPAIGN_SAFETY_TONE,
  character_state: TABLES.CHARACTER_STATE,
  character_resources: TABLES.CHARACTER_RESOURCES,
  character_conditions: TABLES.CHARACTER_CONDITIONS,
  character_spellcasting: TABLES.CHARACTER_SPELLCASTING,
  active_effects: TABLES.CHARACTER_ACTIVE_EFFECTS,
  companion_state: TABLES.COMPANION_STATE,
  party_status: TABLES.PARTY_STATUS,
  sheet_sync_issues: TABLES.SHEET_SYNC_ISSUES,
  standing_orders: TABLES.STANDING_ORDERS,
  rest_events: TABLES.REST_EVENTS,
  scene_state: TABLES.SCENE_STATE,
  known_map: TABLES.KNOWN_MAP,
  inventory_items: TABLES.INVENTORY_ITEMS,
  currency_ledger: TABLES.CURRENCY_LEDGER,
  attunement_ledger: TABLES.ATTUNEMENT_LEDGER,
  npc_memory: TABLES.NPC_MEMORY,
  relationship_beats: TABLES.RELATIONSHIP_BEATS,
  faction_agendas: TABLES.FACTION_AGENDAS,
  faction_operations: TABLES.FACTION_OPERATIONS,
  rumor_reputation: TABLES.RUMOR_REPUTATION,
  promises_obligations: TABLES.PROMISES_OBLIGATIONS,
  companion_arcs: TABLES.COMPANION_ARCS,
  location_memory: TABLES.LOCATION_MEMORY,
  social_callbacks: TABLES.SOCIAL_CALLBACKS,
  living_world_ticks: TABLES.LIVING_WORLD_TICKS,
  settlement_board: TABLES.SETTLEMENT_PRESSURE_BOARDS,
  settlement_boards: TABLES.SETTLEMENT_PRESSURE_BOARDS,
  worldline_state: TABLES.WORLDLINE_STATE,
  worldlines: TABLES.WORLDLINE_STATE,
  threat_agendas: TABLES.THREAT_AGENDAS,
  threat_agenda: TABLES.THREAT_AGENDAS,
  declined_hooks: TABLES.DECLINED_HOOKS,
  declined_hook: TABLES.DECLINED_HOOKS,
  ignored_hooks: TABLES.DECLINED_HOOKS,
  offscreen_actor_turns: TABLES.OFFSCREEN_ACTOR_TURNS,
  offscreen_turns: TABLES.OFFSCREEN_ACTOR_TURNS,
  ordinary_life_state: TABLES.ORDINARY_LIFE_STATE,
  ordinary_life: TABLES.ORDINARY_LIFE_STATE,
  property_business: TABLES.PROPERTY_BUSINESS,
  properties_businesses: TABLES.PROPERTY_BUSINESS,
  civic_status: TABLES.CIVIC_STATUS,
  civic_life: TABLES.CIVIC_STATUS,
  witnessed_events: TABLES.WITNESSED_EVENTS,
  witness_events: TABLES.WITNESSED_EVENTS,
  thread_maturation: TABLES.THREAD_MATURATION,
  matured_threads: TABLES.THREAD_MATURATION,
  weather_environment: TABLES.WEATHER_ENVIRONMENT,
  weather: TABLES.WEATHER_ENVIRONMENT,
  environment_state: TABLES.WEATHER_ENVIRONMENT,
  logistics_state: TABLES.LOGISTICS_STATE,
  logistics: TABLES.LOGISTICS_STATE,
  travel_segments: TABLES.TRAVEL_SEGMENTS,
  travel_segment: TABLES.TRAVEL_SEGMENTS,
  ambient_interactions: TABLES.AMBIENT_INTERACTIONS,
  ambient_interaction: TABLES.AMBIENT_INTERACTIONS,
  ambient_pulses: TABLES.AMBIENT_INTERACTIONS,
  npc_availability: TABLES.NPC_AVAILABILITY,
  merchant_stock: TABLES.MERCHANT_STOCK,
  shop_services: TABLES.MERCHANT_STOCK,
  state: TABLES.CURRENT_STATE,
  deltas: TABLES.SESSION_DELTAS,
  rolls: TABLES.ROLL_LOG,
  xp_ledger: TABLES.XP_LEDGER,
  xp_events: TABLES.XP_LEDGER,
  xp: TABLES.XP_LEDGER,
  party_ledger: TABLES.PARTY_LEDGER,
  party_pouch: TABLES.PARTY_LEDGER,
  entities: TABLES.ENTITY_INDEX,
  quests: TABLES.QUEST_LOG,
  clocks: TABLES.CLOCK_LOG,
  locations: TABLES.LOCATION_INDEX,
  inventory: TABLES.INVENTORY_LEDGER,
  relationships: TABLES.RELATIONSHIP_LEDGER,
  rulings: TABLES.RULES_RULINGS_LEDGER,
  secrets: TABLES.SECRETS_DM_ONLY,
  legacy_exports: TABLES.LEGACY_EXPORTS,
  character_exports: TABLES.LEGACY_EXPORTS,
  party_exports: TABLES.LEGACY_EXPORTS,
  legacy_imports: TABLES.LEGACY_IMPORTS,
  character_imports: TABLES.LEGACY_IMPORTS,
  party_imports: TABLES.LEGACY_IMPORTS,
  errors: TABLES.SYNC_ERRORS
};

function setupCampaignVault() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HEADERS).forEach(function(sheetName) {
    const sheet = ensureSheet_(ss, sheetName);
    ensureHeaders_(sheet, HEADERS[sheetName]);
  });
  const props = PropertiesService.getScriptProperties();
  if (!props.getProperty("ACTION_TOKEN")) {
    props.setProperty("ACTION_TOKEN", DEFAULT_ACTION_TOKEN);
  }
  return { ok: true, message: "Campaign Vault setup complete.", tables: Object.keys(HEADERS) };
}

function resetActionToken() {
  PropertiesService.getScriptProperties().setProperty("ACTION_TOKEN", DEFAULT_ACTION_TOKEN);
  return { ok: true, message: "Action token reset to private package token." };
}


function validateHardenedWrite_(route, payload) {
  route = String(route || "event").toLowerCase();
  payload = payload || {};

  if (route === "batch") return;

  const item = effectivePayloadForRoute_(route, payload);
  validateTransactionEnvelope_(route, item);

  if (route === "xp_event" || route === "xp_ledger" || route === "xp" || item.transaction_type === "xp_award") {
    validateXpAward_(item);
  }

  if (route === "party_ledger" || route === "party_pouch" || item.transaction_type === "party_pouch_change" || item.transaction_type === "loot_resolution" || item.transaction_type === "inventory_transfer") {
    validatePartyLedgerWrite_(route, item);
  }

  if (route === "inventory_item") {
    validateInventoryItemWrite_(item);
  }

  if (route === "known_map" || item.transaction_type === "map_update") {
    validateKnownMapWrite_(item);
  }

  if (route === "scene_state" || item.transaction_type === "combat_aftermath" || item.transaction_type === "dungeon_turn") {
    validateSceneStateWrite_(item);
  }

  if (route === "character_resource") {
    validateCharacterResourceWrite_(item);
  }

  if (route === "companion_state" || (item.transaction_type === "level_up" && (item.companion_id || item.companion_name || item.companion_state))) {
    validateCompanionStateWrite_(item);
  }

  if (route === "rest_event" || item.transaction_type === "rest") {
    validateRestClosureWrite_(item);
  }

  if (route === "settlement_board" || item.settlement_trigger_source || item.transaction_type === "settlement_aging_close") {
    validateSettlementBoardWrite_(item);
  }

  if (route === "entity" || item.transaction_type === "entity_status_reconcile") {
    validateEntityLifecycleWrite_(item);
  }

  if (route === "worldline_state" || route === "worldline" || item.transaction_type === "worldline_update") {
    validateWorldlineWrite_(item);
  }

  if (route === "threat_agenda" || item.transaction_type === "threat_agenda") {
    validateThreatAgendaWrite_(item);
  }

  if (route === "declined_hook" || route === "ignored_hook" || item.transaction_type === "declined_hook") {
    validateDeclinedHookWrite_(item);
  }

  if (route === "offscreen_actor_turn" || route === "offscreen_turn" || item.transaction_type === "offscreen_actor_turn") {
    validateOffscreenActorTurnWrite_(item);
  }

  if (route === "ordinary_life_state" || route === "ordinary_life" || item.transaction_type === "ordinary_life") {
    validateOrdinaryLifeWrite_(item);
  }

  if (route === "property_business" || route === "business" || route === "property" || item.transaction_type === "property_business") {
    validatePropertyBusinessWrite_(item);
  }

  if (route === "civic_status" || route === "civic_life" || item.transaction_type === "civic_life") {
    validateCivicStatusWrite_(item);
  }

  if (route === "witnessed_event" || route === "witness_event" || item.transaction_type === "witnessed_event") {
    validateWitnessedEventWrite_(item);
  }

  if (route === "thread_maturation" || item.transaction_type === "thread_maturation") {
    validateThreadMaturationWrite_(item);
  }

  if (route === "legacy_export" || route === "character_export" || route === "party_export" || item.transaction_type === "legacy_export") {
    validateLegacyExportWrite_(route, item);
  }

  if (route === "legacy_import" || route === "character_import" || route === "party_import" || item.transaction_type === "legacy_import") {
    validateLegacyImportWrite_(route, item);
  }

  if (item.transaction_type === "travel_logistics_close") {
    validateTravelLogisticsClose_(item);
  }

  if (item.transaction_type === "companion_resource_close") {
    validateCompanionResourceClose_(item);
  }

  if (item.transaction_type === "social_faction_close") {
    validateSocialFactionClose_(item);
  }

  if (item.transaction_type === "settlement_aging_close") {
    validateSettlementAgingClose_(item);
  }

  if (item.transaction_type === "player_safe_lint") {
    validatePlayerSafeLint_(item);
  }
}

function effectivePayloadForRoute_(route, payload) {
  if (!payload) return {};
  if (route === "xp_event" || route === "xp_ledger" || route === "xp") return payload.xp_event || payload.xp_ledger || payload.xp || payload;
  if (route === "party_ledger" || route === "party_pouch") return payload.party_ledger || payload.party_pouch || payload;
  if (route === "inventory_item") return payload.inventory_item || payload;
  if (route === "known_map") return payload.known_map || payload;
  if (route === "scene_state") return payload.scene_state || payload;
  if (route === "character_resource") return payload.character_resource || payload;
  if (route === "companion_state") return payload.companion_state || payload;
  if (route === "rest_event") return payload.rest_event || payload;
  if (route === "settlement_board") return payload.settlement_board || payload;
  if (route === "worldline_state" || route === "worldline") return payload.worldline_state || payload.worldline || payload;
  if (route === "threat_agenda") return payload.threat_agenda || payload;
  if (route === "declined_hook" || route === "ignored_hook") return payload.declined_hook || payload.ignored_hook || payload;
  if (route === "offscreen_actor_turn" || route === "offscreen_turn") return payload.offscreen_actor_turn || payload.offscreen_turn || payload;
  if (route === "ordinary_life_state" || route === "ordinary_life") return payload.ordinary_life_state || payload.ordinary_life || payload;
  if (route === "property_business" || route === "business" || route === "property") return payload.property_business || payload.business || payload.property || payload;
  if (route === "civic_status" || route === "civic_life") return payload.civic_status || payload.civic_life || payload;
  if (route === "witnessed_event" || route === "witness_event") return payload.witnessed_event || payload.witness_event || payload;
  if (route === "thread_maturation") return payload.thread_maturation || payload;
  if (route === "entity") return payload.entity || payload;
  if (route === "legacy_export" || route === "character_export" || route === "party_export") return payload.legacy_export || payload.character_export || payload.party_export || payload;
  if (route === "legacy_import" || route === "character_import" || route === "party_import") return payload.legacy_import || payload.character_import || payload.party_import || payload;
  return payload;
}

function validateTransactionEnvelope_(route, item) {
  const tx = String(item.transaction_type || "").toLowerCase();
  if (!tx) return;

  if (TRANSACTION_TYPE_PRESETS.indexOf(tx) < 0) {
    throw new Error("Unknown transaction_type: " + tx + ". Use a registered GDMU transaction preset or write a sync error.");
  }

  if (tx === "campaign_closure") {
    requireAny_(item, ["player_safe_summary", "checked_text_summary", "summary"], "campaign_closure requires a player-safe closure recap/legacy summary.");
    requireAny_(item, ["closure_unresolved_hooks", "closure_unresolved_hooks_json"], "campaign_closure requires closure_unresolved_hooks_json.");
    requireAny_(item, ["closure_npc_states", "closure_npc_states_json"], "campaign_closure requires closure_npc_states_json.");
    requireAny_(item, ["closure_loot_claims", "closure_loot_claims_json"], "campaign_closure requires closure_loot_claims_json.");
    requireAny_(item, ["closure_dm_only_secrets", "closure_dm_only_secrets_json", "closure_dm_only_secrets_status"], "campaign_closure requires a DM-only secret archive status or closure_dm_only_secrets_json.");
    requireAny_(item, ["closure_archive_status"], "campaign_closure requires closure_archive_status.");
  }

  if (tx === "campaign_continuation" || tx === "post_campaign_simulation" || tx === "quiet_life" || tx === "settlement_life" || tx === "thread_maturation" ||
      tx === "worldline_update" || tx === "threat_agenda" || tx === "declined_hook" || tx === "offscreen_actor_turn" ||
      tx === "ordinary_life" || tx === "property_business" || tx === "civic_life" || tx === "witnessed_event" || tx === "time_passes" ||
      tx === "ambient_interaction" || tx === "travel_segment" || tx === "weather_environment" || tx === "logistics_update" ||
      tx === "supply_check" || tx === "merchant_stock" || tx === "npc_availability") {
    requireAny_(item, ["player_safe_summary", "summary", "checked_text_summary", "player_safe_json"], tx + " requires a player-safe simulation or continuation summary.");
  }

  if (tx === "milestone_award") {
    validateMilestoneAward_(item);
  }

  if (tx === "entity_status_reconcile") {
    requireAny_(item, ["entity_id", "npc_id", "target_id", "subject_id"], "entity_status_reconcile requires entity_id/npc_id/target_id/subject_id.");
    requireAny_(item, ["status", "entity_status", "new_status"], "entity_status_reconcile requires status/entity_status/new_status.");
    requireAny_(item, ["last_verified_scene_id", "scene_id", "resolution_state", "blocked_reason"], "entity_status_reconcile requires last_verified_scene_id, resolution_state, or blocked_reason.");
  }

  if (tx === "travel_logistics_close") {
    validateTravelLogisticsClose_(item);
  }

  if (tx === "companion_resource_close") {
    validateCompanionResourceClose_(item);
  }

  if (tx === "social_faction_close") {
    validateSocialFactionClose_(item);
  }

  if (tx === "settlement_aging_close") {
    validateSettlementAgingClose_(item);
  }

  if (tx === "player_safe_lint") {
    validatePlayerSafeLint_(item);
  }

  if (tx === "published_adventure_conversion") {
    requireAny_(item, ["conversion_register", "conversion_register_json"], "published_adventure_conversion requires conversion_register_json.");
  }

  if (tx === "combat_aftermath") {
    requireAny_(item, ["combat_validation", "combat_roster", "state_preconditions", "state_preconditions_json"], "combat_aftermath requires combat validation or state preconditions.");
    requireAny_(item, ["source_validation", "source_validation_json"], "combat_aftermath requires source_validation.");
  }

  if (tx === "dungeon_turn") {
    requireAny_(item, ["state_preconditions", "state_preconditions_json", "light_noise", "light_noise_json"], "dungeon_turn requires status strip/state preconditions or light/noise state.");
    requireAny_(item, ["marching_order", "marching_order_json", "travel_posture", "travel_posture_json"], "dungeon_turn requires marching order or exploration posture.");
    requireAny_(item, ["map_state_version", "player_known_map_version", "last_verified_scene_id", "blocked_reason"], "dungeon_turn requires map verification context or blocked_reason.");
    requireAny_(item, ["resource_changes", "resource_changes_json", "light_fuel_json", "travel_supplies_json", "state_preconditions_json"], "dungeon_turn requires material resource/light closure or state preconditions.");
  }

  if (tx === "rest") {
    requireAny_(item, ["watch_order", "watch_order_json", "interruptions", "interruptions_json", "state_preconditions", "state_preconditions_json"], "rest closure requires watches/interruptions or state preconditions.");
  }
}

function validateXpAward_(event) {
  event = event || {};
  const status = String(event.provisional_status || "").toLowerCase();
  if (NONFINAL_XP_STATUSES.indexOf(status) >= 0) return;

  required_(event.campaign_id, "campaign_id");
  requireAny_(event, ["achievement_summary", "summary"], "XP award requires achievement_summary.");
  requireAny_(event, ["resolution_state"], "XP award requires resolution_state.");
  if (String(event.award_type || event.transaction_type || "").toLowerCase().indexOf("milestone") >= 0) {
    requireAny_(event, ["milestone_id", "story_award_key", "obstacle_id"], "Milestone/story advancement requires milestone_id, story_award_key, or obstacle_id.");
  } else {
    requireAny_(event, ["obstacle_id"], "XP award requires obstacle_id.");
  }
  requireAny_(event, ["recipient_set_hash"], "XP award requires recipient_set_hash.");
  requireAny_(event, ["duplicate_check_hash"], "XP award requires duplicate_check_hash.");

  const recipients = event.recipients || event.recipients_json || [];
  if (!hasContent_(recipients)) {
    throw new Error("XP award requires nonempty recipients or recipients_json.");
  }

  const duplicate = findDuplicateXpHash_(event.campaign_id, event.duplicate_check_hash, event.xp_event_id || event.event_id || "");
  if (duplicate) {
    throw new Error("Duplicate XP blocked by duplicate_check_hash. Existing xp_event_id: " + duplicate.xp_event_id + ".");
  }
}

function findDuplicateXpHash_(campaignId, duplicateHash, currentEventId) {
  if (!duplicateHash) return null;
  setupCampaignVault();
  const records = readTable_(TABLES.XP_LEDGER, { campaign_id: campaignId, limit: 200 }).records || [];
  for (let i = 0; i < records.length; i++) {
    const row = records[i];
    if (String(row.duplicate_check_hash || "") !== String(duplicateHash)) continue;
    if (currentEventId && String(row.xp_event_id || "") === String(currentEventId)) continue;
    const status = String(row.provisional_status || "").toLowerCase();
    if (NONFINAL_XP_STATUSES.indexOf(status) < 0) return row;
  }
  return null;
}

function validatePartyLedgerWrite_(route, item) {
  item = item || {};
  const owner = String(item.owner || (route === "party_pouch" ? "party_pouch" : "") || "").toLowerCase();
  const custodyClass = String(item.custody_class || "").toLowerCase();
  const bulkStatus = String(item.bulk_status || "").toLowerCase();
  const transportStatus = String(item.transport_status || "").toLowerCase();
  const evidencePacket = item.evidence_packet || item.evidence_packet_json || "";
  const isPartyPouch = route === "party_pouch" || owner === "party_pouch" || String(item.transaction_type || "").toLowerCase() === "party_pouch_change";

  if (isPartyPouch) {
    if (HARD_BLOCKED_PARTY_POUCH_CUSTODY_CLASSES.indexOf(custodyClass) >= 0) {
      throw new Error("Never-Pouch Rule blocked this party pouch write: custody_class " + custodyClass + " must be tracked as custody/cargo/evidence, not as pouch contents.");
    }
    if (HARD_BLOCKED_PARTY_POUCH_BULK_STATUS.indexOf(bulkStatus) >= 0 || HARD_BLOCKED_PARTY_POUCH_BULK_STATUS.indexOf(transportStatus) >= 0) {
      throw new Error("Never-Pouch Rule blocked this party pouch write: bulky or transport-dependent material needs custodian and transport status.");
    }
    if (hasContent_(evidencePacket)) {
      throw new Error("Never-Pouch Rule blocked this party pouch write: evidence requires an Evidence and Authority Packet with a custodian.");
    }
    if (custodyClass && ["currency", "coin", "funds", "abstract_ledger"].indexOf(custodyClass) < 0 && !item.carried_by) {
      throw new Error("Party pouch physical item writes require carried_by or must be stored as inventory_item/custody records.");
    }
  }

  if ((custodyClass || bulkStatus || transportStatus || hasContent_(evidencePacket)) && !item.carried_by && !item.custodian && !item.blocked_reason) {
    throw new Error("Loot/cargo/evidence transaction requires carried_by/custodian, or a blocked_reason with reconciliation_required.");
  }
}

function validateInventoryItemWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["item_name", "name", "item_id"], "inventory_item requires item_name or item_id.");

  const custodian = item.custodian || item.carried_by || item.owner || item.container_location || "";
  if (!custodian && !truthy_(item.reconciliation_required) && !item.blocked_reason) {
    throw new Error("Inventory item write requires custodian/carried_by/owner/container_location, or blocked_reason with reconciliation_required.");
  }

  if (String(item.owner || "").toLowerCase() === "party_pouch") {
    const custodyClass = String(item.custody_class || "").toLowerCase();
    if (HARD_BLOCKED_PARTY_POUCH_CUSTODY_CLASSES.indexOf(custodyClass) >= 0) {
      throw new Error("Inventory item cannot be owned by party_pouch with custody_class " + custodyClass + ".");
    }
  }
}

function validateKnownMapWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["map_id", "location_id"], "known_map requires map_id or location_id.");
  const stale = truthy_(item.stale_map_flag);
  const dmVersion = item.map_state_version || "";
  const playerVersion = item.player_known_map_version || "";
  if (dmVersion && playerVersion && String(dmVersion) !== String(playerVersion) && !stale) {
    throw new Error("Known map version mismatch must set stale_map_flag=true before keyed-site progress.");
  }
  if (stale && !item.blocked_reason) {
    throw new Error("Stale known map write requires blocked_reason for reconciliation.");
  }
}

function validateSceneStateWrite_(item) {
  item = item || {};
  const tx = String(item.transaction_type || "").toLowerCase();
  if (tx === "combat_aftermath") {
    requireAny_(item, ["combat_validation", "combat_roster", "combat_roster_json"], "combat aftermath requires combat roster/validation.");
    requireAny_(item, ["source_validation", "source_validation_json"], "combat aftermath requires source validation.");
  }
  if (tx === "dungeon_turn") {
    requireAny_(item, ["light_noise", "light_noise_json", "state_preconditions", "state_preconditions_json"], "dungeon turn requires Dungeon Status Strip or state preconditions.");
  }
  if (truthy_(item.stale_map_flag) && !item.blocked_reason) {
    throw new Error("Scene advancement with stale_map_flag requires blocked_reason and reconciliation.");
  }
}

function validateCharacterResourceWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  required_(item.character_id || item.character_name || item.name, "character_id");
  requireAny_(item, ["resource_id", "resource_name", "name"], "character_resource requires resource_id or resource_name.");
  if (!defined_(item.current_value) && !defined_(item.charges) && !defined_(item.charges_json) && !truthy_(item.provisional)) {
    throw new Error("character_resource requires current_value/charges, or provisional=true.");
  }
}

function validateCompanionStateWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  required_(item.companion_id || item.companion_name || item.name, "companion_id");
  const status = String(item.advancement_status || "").toLowerCase();
  if (["eligible", "pending_choices", "legality_check", "sheet_update", "resource_sync", "vault_sync", "complete", "blocked"].indexOf(status) >= 0) {
    requireAny_(item, ["companion_advancement", "companion_advancement_json", "chosen_features", "chosen_features_json"], "companion advancement requires a companion_advancement_json or chosen_features_json packet.");
    requireAny_(item, ["advancement_rationale", "player_advice_considered"], "companion advancement requires rationale or player_advice_considered.");
    requireAny_(item, ["hp_method", "companion_advancement_json", "blocked_reason"], "companion advancement requires hp_method, companion_advancement_json, or blocked_reason.");
    requireAny_(item, ["resources", "resources_json", "spellcasting", "spellcasting_json", "level_up_notes", "level_up_notes_json", "blocked_reason"], "companion advancement requires resource/spellcasting sync packet or blocked_reason.");
  }
  if (String(item.control_mode || "engine_autonomous") !== "engine_autonomous" && item.party_member_category === "full_companion") {
    throw new Error("Full companions cannot be player-controlled. Use engine_autonomous control_mode or mark as primary_pc/sidekick per party taxonomy.");
  }
}


function validateEntityLifecycleWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  const entityId = item.entity_id || item.npc_id || item.target_id || item.subject_id || slug_(item.name || "entity");
  required_(entityId, "entity_id");

  const explicitNew = item.status || item.entity_status || item.new_status || item.attitude || item.new_attitude || item.relationship_status || item.custody_status || item.evidence_status || "";
  const newStatus = canonicalEntityStatus_(explicitNew);
  const conflictFlag = truthy_(item.status_conflict_flag);
  if (!newStatus && !conflictFlag) return;

  let prior = item.prior_status || item.previous_status || item.prior_attitude || item.previous_attitude || item.prior_custody_status || item.prior_evidence_status || "";
  try {
    const existing = findFirstByKeys_(TABLES.ENTITY_INDEX, { campaign_id: item.campaign_id, entity_id: entityId });
    if (existing && !prior) prior = existing.status || existing.attitude || "";
  } catch (err) {
    // If the table cannot be read during setup, continue with explicit prior_status validation only.
  }
  const priorStatus = canonicalEntityStatus_(prior);

  const conflict = entityStatusesConflict_(priorStatus, newStatus);
  if ((conflict || conflictFlag) && !item.status_resolution && !item.status_resolution_json && !item.resolution_state && !item.blocked_reason) {
    throw new Error("Entity lifecycle contradiction requires status_resolution_json, resolution_state, or blocked_reason before play can rely on the new status.");
  }
  if ((conflict || conflictFlag) && !item.last_verified_scene_id && !item.scene_id && !item.blocked_reason) {
    throw new Error("Entity lifecycle contradiction requires last_verified_scene_id/scene_id or a blocked_reason.");
  }

  const custodyClass = String(item.custody_class || "").toLowerCase();
  const custodySensitive = ["prisoner_body", "corpse", "prisoner", "evidence", "legal_hold"].indexOf(custodyClass) >= 0 ||
    newStatus === "captured" || newStatus === "evidence_controlled" || priorStatus === "captured" || priorStatus === "evidence_controlled";
  if (custodySensitive) {
    requireAny_(item, ["custodian", "owner", "legal_authority", "blocked_reason"], "custody-sensitive entity lifecycle changes require custodian/owner/legal_authority or blocked_reason.");
    if ((custodyClass === "evidence" || newStatus === "evidence_controlled" || priorStatus === "evidence_controlled") && !item.evidence_packet_json && !item.legal_authority && !item.blocked_reason) {
      throw new Error("Evidence lifecycle changes require evidence_packet_json, legal_authority, or blocked_reason.");
    }
  }
}

function canonicalEntityStatus_(status) {
  status = String(status || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (!status) return "";
  const keys = Object.keys(ENTITY_STATUS_CONFLICT_CLASSES);
  for (let i = 0; i < keys.length; i++) {
    const group = keys[i];
    if (ENTITY_STATUS_CONFLICT_CLASSES[group].indexOf(status) >= 0) return group;
  }
  return status;
}

function entityStatusesConflict_(priorStatus, newStatus) {
  if (!priorStatus || !newStatus || priorStatus === newStatus) return false;
  for (let i = 0; i < ENTITY_STATUS_CONFLICT_PAIRS.length; i++) {
    const a = ENTITY_STATUS_CONFLICT_PAIRS[i][0];
    const b = ENTITY_STATUS_CONFLICT_PAIRS[i][1];
    if ((priorStatus === a && newStatus === b) || (priorStatus === b && newStatus === a)) return true;
  }
  return false;
}

function validateMilestoneAward_(item) {
  item = item || {};
  const status = String(item.provisional_status || "").toLowerCase();
  if (NONFINAL_XP_STATUSES.indexOf(status) >= 0) return;
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["achievement_summary", "summary"], "milestone_award requires achievement_summary.");
  requireAny_(item, ["milestone_id", "story_award_key", "obstacle_id"], "milestone_award requires milestone_id, story_award_key, or obstacle_id.");
  requireAny_(item, ["recipient_set_hash"], "milestone_award requires recipient_set_hash.");
  requireAny_(item, ["duplicate_check_hash"], "milestone_award requires duplicate_check_hash.");
  if (!hasContent_(item.recipients || item.recipients_json)) {
    throw new Error("milestone_award requires recipients or recipients_json.");
  }
  const duplicate = findDuplicateXpHash_(item.campaign_id, item.duplicate_check_hash, item.xp_event_id || item.event_id || "");
  if (duplicate) {
    throw new Error("Duplicate milestone/story advancement blocked by duplicate_check_hash. Existing xp_event_id: " + duplicate.xp_event_id + ".");
  }
}

function validateTravelLogisticsClose_(item) {
  item = item || {};
  requireAny_(item, ["watch_order", "watch_order_json"], "travel_logistics_close requires watch_order_json.");
  requireAny_(item, ["marching_order", "marching_order_json", "travel_posture", "travel_posture_json", "state_preconditions", "state_preconditions_json"], "travel_logistics_close requires marching order/travel posture or state preconditions.");
  requireAny_(item, ["travel_supplies", "travel_supplies_json", "resource_changes", "resource_changes_json"], "travel_logistics_close requires travel_supplies_json or resource_changes.");
  requireAny_(item, ["light_noise", "light_noise_json", "light_fuel_json", "state_preconditions", "state_preconditions_json"], "travel_logistics_close requires light/fuel/noise state or state preconditions.");
  requireAny_(item, ["time_changes", "time_changes_json", "elapsed_time", "travel_time", "time_passed"], "travel_logistics_close requires time passage.");
  requireAny_(item, ["passive_checks", "passive_checks_json", "scouting", "navigation", "travel_posture_json", "state_preconditions_json"], "travel_logistics_close requires passive checks/scouting/navigation or state preconditions.");
  requireAny_(item, ["cargo_transport", "cargo_transport_json", "mounts", "mounts_json", "encumbrance", "encumbrance_json", "travel_supplies_json", "state_preconditions_json"], "travel_logistics_close requires cargo/mount/encumbrance disposition or state preconditions.");
}

function validateCompanionResourceClose_(item) {
  item = item || {};
  requireAny_(item, ["companion_id", "character_id", "character_name"], "companion_resource_close requires companion_id or character_id.");
  requireAny_(item, ["resource_changes", "resource_changes_json", "character_resource", "resource_id", "resource_name", "spellcasting", "spellcasting_json", "character_spellcasting"], "companion_resource_close requires resource/spellcasting delta.");
  requireAny_(item, ["before_value", "prior_value", "after_value", "current_value", "resource_changes_json", "spellcasting_json", "character_spellcasting"], "companion_resource_close requires before/after value, spellcasting packet, or resource_changes_json.");
  requireAny_(item, ["reset_on", "recovery_rule", "rest_event_id", "resource_changes_json", "spellcasting_json", "character_spellcasting"], "companion_resource_close requires reset/recovery timing or a resource packet.");
  requireAny_(item, ["last_autonomy_beat", "last_autonomy_beat_json", "state_preconditions", "state_preconditions_json", "reasoning_json"], "companion_resource_close requires autonomy beat, state preconditions, or reasoning.");
}

function validateSocialFactionClose_(item) {
  item = item || {};
  const hasAffected = hasContent_(item.affected_entities || item.affected_entities_json) ||
    hasContent_(item.affected_factions || item.affected_factions_json) ||
    hasContent_(item.relationship_changes || item.relationship_changes_json) ||
    hasContent_(item.faction_clock_changes || item.faction_clock_changes_json) ||
    hasContent_(item.consequence_changes || item.consequence_changes_json);
  if (!hasAffected && !item.no_affected_social_targets_reason && !item.blocked_reason) {
    throw new Error("social_faction_close requires affected entities/factions/relationships/clocks/consequences, or no_affected_social_targets_reason.");
  }
  requireAny_(item, ["player_safe_summary", "summary", "state_preconditions", "state_preconditions_json"], "social_faction_close requires player-safe summary or state preconditions.");
}

function validateSettlementAgingClose_(item) {
  item = item || {};
  requireAny_(item, ["time_passed", "time_changes", "time_changes_json", "trigger", "settlement_trigger_source"], "settlement_aging_close requires time passage or trigger.");
  requireAny_(item, ["next_check_trigger"], "settlement_aging_close requires next_check_trigger.");
  const hasPressure = hasContent_(item.active_pressures || item.active_pressures_json) ||
    hasContent_(item.open_clocks || item.open_clocks_json) ||
    hasContent_(item.offscreen_moves || item.offscreen_moves_json) ||
    hasContent_(item.no_change_reason);
  if (!hasPressure && !item.blocked_reason) {
    throw new Error("settlement_aging_close requires pressures/clocks/offscreen moves/no_change_reason, or blocked_reason.");
  }
}

function validatePlayerSafeLint_(item) {
  item = item || {};
  requireAny_(item, ["player_safe_summary", "checked_text_summary", "summary"], "player_safe_lint requires player_safe_summary or checked_text_summary.");
  requireAny_(item, ["dm_only_review_status", "dm_only_status", "visibility"], "player_safe_lint requires dm_only_review_status/dm_only_status/visibility.");
  const visibility = String(item.visibility || "").toLowerCase();
  if (visibility === "player_safe" && hasContent_(item.dm_only_json || item.dm_only || item.secret || item.secret_json) && !truthy_(item.redacted)) {
    throw new Error("player_safe_lint blocked: player_safe output contains DM-only/secret payload without redacted=true.");
  }
}

function validateRestClosureWrite_(item) {
  item = item || {};
  requireAny_(item, ["watch_order", "watch_order_json", "interruptions", "interruptions_json", "state_preconditions", "state_preconditions_json"], "rest write requires watches/interruptions/resource closure or state preconditions.");
}

function validateSettlementBoardWrite_(item) {
  item = item || {};
  requireAny_(item, ["next_check_trigger"], "settlement board writes require next_check_trigger.");
  requireAny_(item, ["settlement_trigger_source", "last_public_event_id", "last_dm_only_event_id"], "settlement board writes require trigger source or linked event id.");
}



function validateWorldlineWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["current_baseline", "player_chosen_life", "active_threads", "active_threads_json", "threats", "threats_json", "player_safe_summary", "player_safe_json"], "worldline writes require baseline/life/threads/threats or a player-safe summary.");
  requireAny_(item, ["next_tick_trigger", "time_state", "time_state_json", "no_change_reason", "blocked_reason"], "worldline writes require next_tick_trigger, time_state, no_change_reason, or blocked_reason.");
}

function validateThreatAgendaWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["threat_id", "threat_name", "goal"], "threat_agenda requires threat_id/threat_name/goal.");
  requireAny_(item, ["goal", "current_phase", "next_move_if_unopposed", "consequences_by_stage", "consequences_by_stage_json"], "threat_agenda requires goal/current phase or consequences.");
  requireAny_(item, ["visible_signs", "visible_signs_json", "player_safe_json", "player_safe_summary"], "threat_agenda requires player-visible signs or player_safe_json.");
}

function validateDeclinedHookWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["hook_id", "hook_summary", "summary"], "declined_hook requires hook_id or hook_summary.");
  requireAny_(item, ["player_choice", "choice", "status"], "declined_hook requires player_choice/choice/status.");
  requireAny_(item, ["converted_to_thread_id", "who_else_cares", "who_else_cares_json", "next_offscreen_actor", "visible_followup", "visible_followup_json", "no_followup_reason"], "declined_hook requires thread conversion, offscreen actors, visible followup, or no_followup_reason.");
}

function validateOffscreenActorTurnWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["actor_id", "actor_type", "actor", "faction_id", "npc_id"], "offscreen actor turns require an actor.");
  requireAny_(item, ["action_summary", "summary", "actor_goal"], "offscreen actor turns require action_summary or actor_goal.");
  requireAny_(item, ["outcome_state", "visible_effect", "visible_effect_json", "hidden_effect", "hidden_effect_json", "blocked_reason"], "offscreen actor turns require outcome/effect or blocked_reason.");
}

function validateOrdinaryLifeWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["character_id", "life_id", "life_mode", "daily_routine", "daily_routine_json", "player_safe_summary"], "ordinary_life requires character/life mode/routine or summary.");
  requireAny_(item, ["next_check_trigger", "projects", "projects_json", "relationships", "relationships_json", "risks", "risks_json", "joys", "joys_json"], "ordinary_life requires next_check_trigger or life texture.");
}

function validatePropertyBusinessWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["property_id", "business_name", "property_type", "summary"], "property_business requires property/business identity.");
  requireAny_(item, ["business_status", "next_check_trigger", "income_expense", "income_expense_json", "risks", "risks_json", "opportunities", "opportunities_json"], "property_business requires status/check trigger or operating state.");
}

function validateCivicStatusWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["civic_id", "character_id", "settlement_id", "status_summary", "summary"], "civic_status requires civic/character/settlement identity or status summary.");
  requireAny_(item, ["rights_obligations", "rights_obligations_json", "public_reputation", "next_check_trigger", "local_law", "local_law_json"], "civic_status requires civic obligations/reputation/law or next_check_trigger.");
}

function validateWitnessedEventWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["event_id", "event_summary", "summary"], "witnessed_event requires event_id or event_summary.");
  requireAny_(item, ["what_pc_can_notice", "player_safe_summary", "player_safe_json"], "witnessed_event requires what the PC can notice/player-safe summary.");
}

function validateThreadMaturationWrite_(item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  requireAny_(item, ["thread_id", "thread_summary", "summary"], "thread_maturation requires thread_id or thread_summary.");
  requireAny_(item, ["maturity_stage"], "thread_maturation requires maturity_stage.");
  const stage = String(item.maturity_stage || "").toLowerCase();
  const allowed = ["background_color", "background color", "thread", "pressure", "opportunity", "complication", "arc_candidate", "arc candidate", "adventure_arc", "adventure arc", "resolved", "dormant"];
  if (stage && allowed.indexOf(stage) < 0) {
    throw new Error("thread_maturation maturity_stage must be Background Color, Thread, Pressure, Opportunity, Complication, Arc Candidate, Adventure Arc, Dormant, or Resolved.");
  }
  if ((stage === "adventure_arc" || stage === "adventure arc") && String(item.player_buy_in_status || "").toLowerCase() !== "accepted" && !truthy_(item.clear_in_fiction_commitment)) {
    throw new Error("thread_maturation cannot become Adventure Arc without accepted player buy-in or clear_in_fiction_commitment=true.");
  }
}

function validateLegacyExportWrite_(route, item) {
  item = item || {};
  required_(item.campaign_id, "campaign_id");
  const exportType = String(item.export_type || route || "").toLowerCase();
  if (exportType === "character_export") {
    requireAny_(item, ["character_id", "player_safe_json", "player_safe_packet", "player_safe_summary"], "character_export requires character_id or a player-safe character packet.");
  }
  if (exportType === "party_export") {
    requireAny_(item, ["party_ids", "party_ids_json", "player_safe_json", "player_safe_packet", "player_safe_summary"], "party_export requires party_ids or a player-safe party packet.");
  }
  requireAny_(item, ["player_safe_json", "player_safe_packet", "player_safe_summary", "accomplishments_summary"], "legacy export requires player-safe legacy content.");
  const validationStatus = String(item.validation_status || "provisional").toLowerCase();
  if (validationStatus === "approved" && !hasContent_(item.source_policy || item.source_policy_json)) {
    throw new Error("approved legacy exports require source_policy_json.");
  }
}

function validateLegacyImportWrite_(route, item) {
  item = item || {};
  required_(item.campaign_id || item.target_campaign_id, "campaign_id");
  const importType = String(item.import_type || route || "").toLowerCase();
  if (importType === "character_import") {
    requireAny_(item, ["character_id", "player_safe_json", "player_safe_packet", "export_id"], "character_import requires character_id, export_id, or a player-safe character packet.");
  }
  requireAny_(item, ["player_safe_json", "player_safe_packet", "export_id", "player_safe_summary"], "legacy import requires an export_id or player-safe import packet.");
  const approvalStatus = String(item.approval_status || "provisional").toLowerCase();
  const validationStatus = String(item.validation_status || "needs_review").toLowerCase();
  if ((approvalStatus === "approved" || validationStatus === "verified") && !hasContent_(item.source_policy || item.source_policy_json)) {
    throw new Error("approved/verified legacy imports require source_policy_json.");
  }
}

function getVaultIntegrityCheck_(campaignId, params) {
  setupCampaignVault();
  const findings = [];
  const xp = readTable_(TABLES.XP_LEDGER, { campaign_id: campaignId, limit: 200 }).records || [];
  const seenXp = {};
  xp.forEach(function(row) {
    const hash = row.duplicate_check_hash || "";
    if (!hash) {
      findings.push({ severity: "high", table: TABLES.XP_LEDGER, issue: "missing_duplicate_check_hash", xp_event_id: row.xp_event_id || "" });
      return;
    }
    const status = String(row.provisional_status || "").toLowerCase();
    if (NONFINAL_XP_STATUSES.indexOf(status) >= 0) return;
    if (seenXp[hash]) findings.push({ severity: "critical", table: TABLES.XP_LEDGER, issue: "duplicate_xp_hash", duplicate_check_hash: hash, first_xp_event_id: seenXp[hash], second_xp_event_id: row.xp_event_id || "" });
    seenXp[hash] = row.xp_event_id || "";
  });

  const items = readTable_(TABLES.INVENTORY_ITEMS, { campaign_id: campaignId, limit: 200 }).records || [];
  items.forEach(function(row) {
    if (!row.custodian && !row.owner && !row.container_location) {
      findings.push({ severity: "high", table: TABLES.INVENTORY_ITEMS, issue: "missing_custodian", item_id: row.item_id || "" });
    }
    if (String(row.owner || "").toLowerCase() === "party_pouch") {
      findings.push({ severity: "high", table: TABLES.INVENTORY_ITEMS, issue: "party_pouch_item_owner", item_id: row.item_id || "" });
    }
  });

  const ledger = readTable_(TABLES.PARTY_LEDGER, { campaign_id: campaignId, limit: 200 }).records || [];
  ledger.forEach(function(row) {
    const custodyClass = String(row.custody_class || "").toLowerCase();
    const owner = String(row.owner || "").toLowerCase();
    if (owner === "party_pouch" && HARD_BLOCKED_PARTY_POUCH_CUSTODY_CLASSES.indexOf(custodyClass) >= 0) {
      findings.push({ severity: "critical", table: TABLES.PARTY_LEDGER, issue: "never_pouch_violation", transaction_id: row.transaction_id || "", custody_class: custodyClass });
    }
  });

  const maps = readTable_(TABLES.KNOWN_MAP, { campaign_id: campaignId, limit: 200 }).records || [];
  maps.forEach(function(row) {
    if (truthy_(row.stale_map_flag) || (row.map_state_version && row.player_known_map_version && String(row.map_state_version) !== String(row.player_known_map_version))) {
      findings.push({ severity: "medium", table: TABLES.KNOWN_MAP, issue: "stale_or_mismatched_known_map", map_id: row.map_id || "" });
    }
  });

  const issues = readTable_(TABLES.SHEET_SYNC_ISSUES, { campaign_id: campaignId, status: "open", limit: 200 }).records || [];
  issues.forEach(function(row) {
    findings.push({ severity: "medium", table: TABLES.SHEET_SYNC_ISSUES, issue: "open_sync_issue", subject_id: row.subject_id || "", field_name: row.field_name || "" });
  });

  const threads = readTable_(TABLES.THREAD_MATURATION, { campaign_id: campaignId, limit: 200 }).records || [];
  threads.forEach(function(row) {
    const stage = String(row.maturity_stage || "").toLowerCase();
    if ((stage === "adventure_arc" || stage === "adventure arc") && String(row.player_buy_in_status || "").toLowerCase() !== "accepted") {
      findings.push({ severity: "high", table: TABLES.THREAD_MATURATION, issue: "adventure_arc_without_player_buy_in", thread_id: row.thread_id || "" });
    }
  });

  const declined = readTable_(TABLES.DECLINED_HOOKS, { campaign_id: campaignId, limit: 200 }).records || [];
  declined.forEach(function(row) {
    if (!row.converted_to_thread_id && !row.next_offscreen_actor && !row.visible_followup_json) {
      findings.push({ severity: "medium", table: TABLES.DECLINED_HOOKS, issue: "declined_hook_without_worldline_followup", hook_id: row.hook_id || "" });
    }
  });

  return { ok: true, route: "vault_integrity_check", campaign_id: campaignId, finding_count: findings.length, findings: findings };
}

function requireAny_(obj, keys, message) {
  obj = obj || {};
  for (let i = 0; i < keys.length; i++) {
    if (hasContent_(obj[keys[i]])) return true;
  }
  throw new Error(message || ("Required one of: " + keys.join(", ")));
}

function hasContent_(value) {
  if (value === undefined || value === null) return false;
  if (typeof value === "string") return value.trim() !== "" && value.trim() !== "{}" && value.trim() !== "[]" && value.trim() !== "null";
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function truthy_(value) {
  if (value === true) return true;
  const text = String(value || "").toLowerCase().trim();
  return ["true", "1", "yes", "y", "stale", "blocked"].indexOf(text) >= 0;
}


function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    requireToken_(params.token);
    const route = String(params.route || "ping").toLowerCase();

    if (route === "ping") {
      return json_({ ok: true, message: "Campaign Vault is reachable.", route: "ping" });
    }

    if (route === "state") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getCampaignState_(campaignId, params));
    }

    if (route === "table") {
      const tableName = required_(params.table, "table");
      return json_(readTable_(tableName, params));
    }

    if (route === "play_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getPlayContext_(campaignId, params));
    }

    if (route === "character_sheet_view") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getCharacterSheetView_(campaignId, params));
    }

    if (route === "scene_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getSceneContext_(campaignId, params));
    }

    if (route === "combat_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getCombatContext_(campaignId, params));
    }

    if (route === "rest_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getRestContext_(campaignId, params));
    }

    if (route === "roleplay_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getRoleplayContext_(campaignId, params));
    }

    if (route === "npc_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getNpcContext_(campaignId, params));
    }

    if (route === "faction_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getFactionContext_(campaignId, params));
    }

    if (route === "relationship_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getRelationshipContext_(campaignId, params));
    }

    if (route === "living_world_context") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getLivingWorldContext_(campaignId, params));
    }

    if (route === "vault_integrity_check" || route === "integrity_check") {
      const campaignId = required_(params.campaign_id, "campaign_id");
      return json_(getVaultIntegrityCheck_(campaignId, params));
    }

    if (ROUTE_TO_TABLE[route]) {
      return json_(readTable_(ROUTE_TO_TABLE[route], params));
    }

    return json_({ ok: false, error: "unknown_route", route: route });
  } catch (err) {
    return json_({ ok: false, error: "get_failed", message: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  let payload = {};
  let route = "";
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    requireToken_(params.token);
    route = String(params.route || "").toLowerCase();
    payload = parseBody_(e);
    route = route || String(payload.route || payload.event_kind || "event").toLowerCase();

    const result = dispatchVaultWrite_(route, payload);
    if (result && result.ok === false) {
      throw new Error(result.message || result.error || "Vault write route returned ok:false.");
    }

    return json_({ ok: true, route: route, campaign_id: payload.campaign_id || (result && result.campaign_id) || "", result: result });
  } catch (err) {
    try {
      writeSyncError_({
        campaign_id: payload && payload.campaign_id ? payload.campaign_id : "",
        route: route || "unknown",
        error: "post_failed",
        message: String(err && err.message ? err.message : err),
        payload_json: safeJson_(payload)
      });
    } catch (ignore) {}
    return json_({ ok: false, error: "post_failed", route: route, message: String(err && err.message ? err.message : err) });
  }
}


function dispatchVaultWrite_(route, payload) {
  validateHardenedWrite_(route, payload);
  let result;
  if (route === "batch") {
    result = handleBatch_(payload);
  } else if (route === "state") {
    result = writeCurrentState_(payload);
  } else if (route === "session") {
    result = writeSession_(payload);
  } else if (route === "roll" || route === "dice_roll") {
    result = handleRollAction_(payload.roll || payload);
  } else if (route === "roll_group" || route === "bulk_roll") {
    result = handleRollGroupAction_(payload);
  } else if (route === "validate_payload") {
    result = handleValidatePayload_(payload);
  } else if (route === "xp_event" || route === "xp_ledger" || route === "xp") {
    result = writeXpEvent_(payload.xp_event || payload.xp_ledger || payload.xp || payload);
  } else if (route === "party_ledger" || route === "party_pouch") {
    result = writePartyLedger_(payload.party_ledger || payload.party_pouch || payload);
  } else if (route === "delete_campaign") {
    result = deleteCampaign_(payload);
  } else if (route === "campaign") {
    result = writeCampaign_(payload.campaign || payload);
  } else if (route === "setup_draft") {
    result = writeSetupDraft_(payload.setup_draft || payload);
  } else if (route === "commit_session_zero") {
    result = commitSessionZero_(payload);
  } else if (route === "chat_binding") {
    result = writeChatBinding_(payload.chat_binding || payload);
  } else if (route === "source_document") {
    result = upsertSourceDocument_(payload.source_document || payload);
  } else if (route === "character") {
    result = upsertCharacter_(payload.character || payload);
  } else if (route === "safety_tone") {
    result = upsertSafetyTone_(payload.safety_tone || payload);
  } else if (route === "character_state") {
    result = upsertCharacterState_(payload.character_state || payload);
  } else if (route === "character_resource") {
    result = upsertCharacterResource_(payload.character_resource || payload);
  } else if (route === "character_condition") {
    result = upsertCharacterCondition_(payload.character_condition || payload);
  } else if (route === "character_spellcasting") {
    result = upsertCharacterSpellcasting_(payload.character_spellcasting || payload);
  } else if (route === "active_effect") {
    result = upsertActiveEffect_(payload.active_effect || payload);
  } else if (route === "companion_state") {
    result = upsertCompanionState_(payload.companion_state || payload);
  } else if (route === "party_status") {
    result = upsertPartyStatus_(payload.party_status || payload);
  } else if (route === "sheet_sync_issue") {
    result = upsertSheetSyncIssue_(payload.sheet_sync_issue || payload);
  } else if (route === "standing_order") {
    result = upsertStandingOrder_(payload.standing_order || payload);
  } else if (route === "rest_event") {
    result = writeRestEvent_(payload.rest_event || payload);
  } else if (route === "scene_state") {
    result = upsertSceneState_(payload.scene_state || payload);
  } else if (route === "known_map") {
    result = upsertKnownMap_(payload.known_map || payload);
  } else if (route === "inventory_item") {
    result = upsertInventoryItem_(payload.inventory_item || payload);
  } else if (route === "currency") {
    result = writeCurrency_(payload.currency || payload);
  } else if (route === "attunement") {
    result = writeAttunement_(payload.attunement || payload);
  } else if (route === "npc_memory") {
    result = upsertNpcMemory_(payload.npc_memory || payload);
  } else if (route === "relationship_beat") {
    result = writeRelationshipBeat_(payload.relationship_beat || payload);
  } else if (route === "faction_agenda") {
    result = upsertFactionAgenda_(payload.faction_agenda || payload);
  } else if (route === "faction_operation") {
    result = upsertFactionOperation_(payload.faction_operation || payload);
  } else if (route === "rumor_reputation") {
    result = upsertRumorReputation_(payload.rumor_reputation || payload);
  } else if (route === "promise_obligation") {
    result = upsertPromiseObligation_(payload.promise_obligation || payload);
  } else if (route === "companion_arc") {
    result = upsertCompanionArc_(payload.companion_arc || payload);
  } else if (route === "location_memory") {
    result = upsertLocationMemory_(payload.location_memory || payload);
  } else if (route === "social_callback") {
    result = upsertSocialCallback_(payload.social_callback || payload);
  } else if (route === "living_world_tick") {
    result = writeLivingWorldTick_(payload.living_world_tick || payload);
  } else if (route === "settlement_board") {
    result = upsertSettlementPressureBoard_(payload.settlement_board || payload);
  } else if (route === "worldline_state" || route === "worldline") {
    result = upsertWorldlineState_(payload.worldline_state || payload.worldline || payload);
  } else if (route === "threat_agenda") {
    result = upsertThreatAgenda_(payload.threat_agenda || payload);
  } else if (route === "declined_hook" || route === "ignored_hook") {
    result = upsertDeclinedHook_(payload.declined_hook || payload.ignored_hook || payload);
  } else if (route === "offscreen_actor_turn" || route === "offscreen_turn") {
    result = writeOffscreenActorTurn_(payload.offscreen_actor_turn || payload.offscreen_turn || payload);
  } else if (route === "ordinary_life_state" || route === "ordinary_life") {
    result = upsertOrdinaryLifeState_(payload.ordinary_life_state || payload.ordinary_life || payload);
  } else if (route === "property_business" || route === "business" || route === "property") {
    result = upsertPropertyBusiness_(payload.property_business || payload.business || payload.property || payload);
  } else if (route === "civic_status" || route === "civic_life") {
    result = upsertCivicStatus_(payload.civic_status || payload.civic_life || payload);
  } else if (route === "witnessed_event" || route === "witness_event") {
    result = writeWitnessedEvent_(payload.witnessed_event || payload.witness_event || payload);
  } else if (route === "thread_maturation") {
    result = upsertThreadMaturation_(payload.thread_maturation || payload);
  } else if (route === "weather_environment" || route === "weather" || route === "environment_state") {
    result = upsertWeatherEnvironment_(payload.weather_environment || payload.weather || payload.environment_state || payload);
  } else if (route === "logistics_state" || route === "logistics") {
    result = upsertLogisticsState_(payload.logistics_state || payload.logistics || payload);
  } else if (route === "travel_segment" || route === "travel_scene" || route === "road_life") {
    result = upsertTravelSegment_(payload.travel_segment || payload.travel_scene || payload.road_life || payload);
  } else if (route === "ambient_interaction" || route === "ambient_pulse" || route === "public_space_pulse" || route === "tavern_pulse" || route === "market_pulse" || route === "npc_approach" || route === "camp_scene") {
    result = writeAmbientInteraction_(payload.ambient_interaction || payload.ambient_pulse || payload.public_space_pulse || payload.tavern_pulse || payload.market_pulse || payload.npc_approach || payload.camp_scene || payload, route);
  } else if (route === "npc_availability") {
    result = upsertNpcAvailability_(payload.npc_availability || payload);
  } else if (route === "merchant_stock" || route === "shop_service") {
    result = upsertMerchantStock_(payload.merchant_stock || payload.shop_service || payload);
  } else if (route === "legacy_export" || route === "character_export" || route === "party_export") {
    result = writeLegacyExport_(payload.legacy_export || payload.character_export || payload.party_export || payload, route);
  } else if (route === "legacy_import" || route === "character_import" || route === "party_import") {
    result = writeLegacyImport_(payload.legacy_import || payload.character_import || payload.party_import || payload, route);
  } else if (route === "campaign_archive") {
    result = updateCampaignStatus_(payload, "archived");
  } else if (route === "campaign_restore") {
    result = updateCampaignStatus_(payload, "active");
  } else if (route === "campaign_rename") {
    result = renameCampaign_(payload);
  } else if (route === "entity") {
    result = upsertEntity_(payload.entity || payload);
  } else if (route === "quest") {
    result = upsertQuest_(payload.quest || payload);
  } else if (route === "clock") {
    result = upsertClock_(payload.clock || payload);
  } else if (route === "location") {
    result = upsertLocation_(payload.location || payload);
  } else if (route === "inventory") {
    result = writeInventory_(payload.inventory || payload);
  } else if (route === "relationship") {
    result = upsertRelationship_(payload.relationship || payload);
  } else if (route === "ruling") {
    result = writeRuling_(payload.ruling || payload);
  } else if (route === "secret") {
    result = upsertSecret_(payload.secret || payload);
  } else if (route === "error") {
    result = writeSyncError_(payload);
  } else {
    result = handleEvent_(payload);
  }
  return result;
}

function getCampaignState_(campaignId, params) {
  setupCampaignVault();
  params = params || {};
  const compactMode = bool_(params.compact || params.compact_state, false);
  const stateLimit = Math.min(Math.max(Number(params.state_limit || params.limit || (compactMode ? 10 : 50)), 1), 200);
  const readErrors = [];

  function safeRecords(tableName, params) {
    try {
      params = params || {};
      params.campaign_id = params.campaign_id || campaignId;
      return readTable_(tableName, params).records || [];
    } catch (err) {
      readErrors.push({
        table: tableName,
        message: String(err && err.message ? err.message : err)
      });
      return [];
    }
  }

  function safeLatest(tableName) {
    try {
      return findLatestByCampaign_(tableName, campaignId);
    } catch (err) {
      readErrors.push({
        table: tableName,
        message: String(err && err.message ? err.message : err)
      });
      return null;
    }
  }

  let campaign = null;
  try {
    campaign = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId);
  } catch (err) {
    readErrors.push({ table: TABLES.CAMPAIGNS, message: String(err && err.message ? err.message : err) });
  }

  const syncIssues = safeRecords(TABLES.SHEET_SYNC_ISSUES, { status: "open", limit: compactMode ? stateLimit : 50 });
  const stateSnapshot = safeLatest(TABLES.CURRENT_STATE) || defaultState_(campaignId);

  if (compactMode) {
    return {
      ok: true,
      route: "state",
      mode: "compact",
      campaign_id: campaignId,
      campaign: campaign || null,
      state: stateSnapshot,
      characters: safeRecords(TABLES.CAMPAIGN_CHARACTERS, { limit: stateLimit }),
      party_status: playerSafeRows_(safeRecords(TABLES.PARTY_STATUS, { limit: 3 })),
      scene_state: safeRecords(TABLES.SCENE_STATE, { limit: Math.min(stateLimit, 5) }),
      quests: safeRecords(TABLES.QUEST_LOG, { limit: stateLimit }),
      clocks: safeRecords(TABLES.CLOCK_LOG, { limit: stateLimit }),
      known_map: safeRecords(TABLES.KNOWN_MAP, { limit: stateLimit }),
      character_resources: safeRecords(TABLES.CHARACTER_RESOURCES, { limit: stateLimit }),
      character_conditions: safeRecords(TABLES.CHARACTER_CONDITIONS, { active_only: true, limit: stateLimit }),
      active_effects: safeRecords(TABLES.CHARACTER_ACTIVE_EFFECTS, { active_only: true, limit: stateLimit }),
      relationships: safeRecords(TABLES.RELATIONSHIP_LEDGER, { limit: stateLimit }),
      sheet_sync_issues: syncIssues,
      recent_rolls: safeRecords(TABLES.ROLL_LOG, { limit: Math.min(stateLimit, 10) }),
      recent_xp_ledger: safeRecords(TABLES.XP_LEDGER, { limit: Math.min(stateLimit, 10) }),
      recent_party_ledger: safeRecords(TABLES.PARTY_LEDGER, { limit: Math.min(stateLimit, 10) }),
      read_errors: readErrors
    };
  }

  return {
    ok: true,
    route: "state",
    campaign_id: campaignId,
    campaign: campaign || null,
    state: stateSnapshot,
    bindings: safeRecords(TABLES.CAMPAIGN_CHAT_BINDINGS, { limit: 20 }),
    source_documents: safeRecords(TABLES.CAMPAIGN_SOURCE_DOCUMENTS, { limit: 50 }),
    characters: safeRecords(TABLES.CAMPAIGN_CHARACTERS, { limit: 100 }),
    safety_tone: (safeRecords(TABLES.CAMPAIGN_SAFETY_TONE, { limit: 1 }) || [])[0] || null,
    recent_deltas: safeRecords(TABLES.SESSION_DELTAS, { limit: 20 }),
    recent_rolls: safeRecords(TABLES.ROLL_LOG, { limit: 20 }),
    recent_xp_ledger: safeRecords(TABLES.XP_LEDGER, { limit: 50 }),
    recent_party_ledger: safeRecords(TABLES.PARTY_LEDGER, { limit: 100 }),
    entities: safeRecords(TABLES.ENTITY_INDEX, { limit: 100 }),
    quests: safeRecords(TABLES.QUEST_LOG, { limit: 100 }),
    clocks: safeRecords(TABLES.CLOCK_LOG, { limit: 100 }),
    party_status: playerSafeRows_(safeRecords(TABLES.PARTY_STATUS, { limit: 5 })),
    scene_state: safeRecords(TABLES.SCENE_STATE, { limit: 5 }),
    known_map: safeRecords(TABLES.KNOWN_MAP, { limit: 10 }),
    character_state: safeRecords(TABLES.CHARACTER_STATE, { limit: 100 }),
    character_resources: safeRecords(TABLES.CHARACTER_RESOURCES, { limit: 300 }),
    character_conditions: safeRecords(TABLES.CHARACTER_CONDITIONS, { limit: 300 }),
    character_spellcasting: safeRecords(TABLES.CHARACTER_SPELLCASTING, { limit: 100 }),
    active_effects: safeRecords(TABLES.CHARACTER_ACTIVE_EFFECTS, { limit: 200 }),
    companion_state: safeRecords(TABLES.COMPANION_STATE, { limit: 100 }),
    inventory_items: safeRecords(TABLES.INVENTORY_ITEMS, { limit: 300 }),
    recent_currency: safeRecords(TABLES.CURRENCY_LEDGER, { limit: 100 }),
    recent_inventory_ledger: safeRecords(TABLES.INVENTORY_LEDGER, { limit: 100 }),
    recent_attunement: safeRecords(TABLES.ATTUNEMENT_LEDGER, { limit: 100 }),
    recent_rests: safeRecords(TABLES.REST_EVENTS, { limit: 20 }),
    locations: safeRecords(TABLES.LOCATION_INDEX, { limit: 100 }),
    relationships: safeRecords(TABLES.RELATIONSHIP_LEDGER, { limit: 100 }),
    rulings: safeRecords(TABLES.RULES_RULINGS_LEDGER, { limit: 100 }),
    legacy_exports: safeRecords(TABLES.LEGACY_EXPORTS, { limit: 50 }),
    legacy_imports: safeRecords(TABLES.LEGACY_IMPORTS, { limit: 50 }),
    worldline_state: safeRecords(TABLES.WORLDLINE_STATE, { limit: 20 }),
    threat_agendas: safeRecords(TABLES.THREAT_AGENDAS, { limit: 100 }),
    declined_hooks: safeRecords(TABLES.DECLINED_HOOKS, { limit: 100 }),
    recent_offscreen_actor_turns: safeRecords(TABLES.OFFSCREEN_ACTOR_TURNS, { limit: 100 }),
    ordinary_life_state: safeRecords(TABLES.ORDINARY_LIFE_STATE, { limit: 100 }),
    property_business: safeRecords(TABLES.PROPERTY_BUSINESS, { limit: 100 }),
    civic_status: safeRecords(TABLES.CIVIC_STATUS, { limit: 100 }),
    recent_witnessed_events: safeRecords(TABLES.WITNESSED_EVENTS, { limit: 100 }),
    thread_maturation: safeRecords(TABLES.THREAD_MATURATION, { limit: 100 }),
    sheet_sync_issues: syncIssues,
    read_errors: readErrors
  };
}

function handleBatch_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const events = Array.isArray(payload.events) ? payload.events : [];
  const results = events.map(function(event) {
    event.campaign_id = event.campaign_id || campaignId;
    event.session_id = event.session_id || payload.session_id || "";
    event.scene_id = event.scene_id || payload.scene_id || "";
    const eventRoute = String(event.route || event.write_route || event.event_kind || "").toLowerCase();
    if (eventRoute && eventRoute !== "event" && eventRoute !== "delta" && eventRoute !== "batch") {
      return dispatchVaultWrite_(eventRoute, event);
    }
    validateHardenedWrite_("event", event);
    return handleEvent_(event);
  });
  return { count: results.length, results: results };
}

function handleEvent_(event) {
  const kind = String(event.event_kind || "delta").toLowerCase();
  if (kind === "roll") {
    return handleRollAction_(event);
  }

  const delta = writeDelta_(event);
  applyStatePatchIfPresent_(event);
  applyLedgerUpdates_(event);
  return delta;
}


function deleteCampaign_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const dryRun = bool_(payload.dry_run, false);
  const deleteMode = String(payload.delete_mode || payload.mode || "hard_delete").toLowerCase();
  const confirmCampaignId = payload.confirm_campaign_id || payload.confirm || "";
  const includeSyncErrors = bool_(payload.include_sync_errors, true);

  if (deleteMode !== "hard_delete" && deleteMode !== "hard" && deleteMode !== "permanent") {
    throw new Error("Unsupported delete_mode. Use hard_delete with confirm_campaign_id.");
  }

  if (!dryRun && String(confirmCampaignId) !== String(campaignId)) {
    throw new Error("Campaign deletion requires confirm_campaign_id matching campaign_id.");
  }

  setupCampaignVault();

  const tableNames = Object.keys(HEADERS).filter(function(tableName) {
    const hasCampaignId = HEADERS[tableName].indexOf("campaign_id") >= 0;
    const isSyncErrors = tableName === TABLES.SYNC_ERRORS;
    return hasCampaignId && (includeSyncErrors || !isSyncErrors);
  });

  const tables = [];
  let totalRows = 0;
  let remainingRows = 0;

  tableNames.forEach(function(tableName) {
    const beforeCount = countRowsByCampaign_(tableName, campaignId);
    const affectedRows = dryRun ? beforeCount : deleteRowsByCampaign_(tableName, campaignId);
    const afterCount = countRowsByCampaign_(tableName, campaignId);
    totalRows += affectedRows;
    remainingRows += afterCount;
    tables.push({
      table: tableName,
      campaign_id: campaignId,
      before_rows: beforeCount,
      rows: affectedRows,
      after_rows: afterCount,
      action: dryRun ? "would_delete" : "deleted",
      verified_absent: dryRun ? false : afterCount === 0
    });
  });

  if (!dryRun && remainingRows > 0) {
    throw new Error("delete_campaign semantic verification failed: " + remainingRows + " campaign-scoped row(s) remain after deletion.");
  }

  return {
    deleted_campaign_id: campaignId,
    dry_run: dryRun,
    mode: "hard_delete",
    include_sync_errors: includeSyncErrors,
    total_rows: totalRows,
    remaining_rows: remainingRows,
    verified_absent: dryRun ? false : remainingRows === 0,
    tables: tables,
    message: dryRun
      ? "Dry run only. Repeat with dry_run=false and confirm_campaign_id equal to campaign_id to permanently delete."
      : "Campaign and all matching Vault rows were permanently deleted and verified absent."
  };
}

function countRowsByCampaign_(tableName, campaignId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(tableName);
  if (!sheet) return 0;

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return 0;

  const headers = values[0].map(String);
  const campaignIdx = headers.indexOf("campaign_id");
  if (campaignIdx < 0) return 0;

  let count = 0;
  for (let r = 1; r < values.length; r++) {
    if (String(values[r][campaignIdx]) === String(campaignId)) {
      count++;
    }
  }
  return count;
}

function deleteRowsByCampaign_(tableName, campaignId) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(tableName);
  if (!sheet) return 0;

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return 0;

  const headers = values[0].map(String);
  const campaignIdx = headers.indexOf("campaign_id");
  if (campaignIdx < 0) return 0;

  const rowNumbers = [];
  for (let r = values.length - 1; r >= 1; r--) {
    if (String(values[r][campaignIdx]) === String(campaignId)) {
      rowNumbers.push(r + 1);
    }
  }

  deleteRowNumbers_(sheet, rowNumbers);
  return rowNumbers.length;
}

function deleteRowNumbers_(sheet, rowNumbers) {
  rowNumbers.sort(function(a, b) { return b - a; });

  let i = 0;
  while (i < rowNumbers.length) {
    let top = rowNumbers[i];
    let count = 1;

    while (i + count < rowNumbers.length && rowNumbers[i + count] === top - count) {
      count++;
    }

    const bottom = top - count + 1;
    sheet.deleteRows(bottom, count);
    i += count;
  }
}



function writeLegacyExport_(payload, route) {
  payload = payload || {};
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const type = normalizeLegacyType_(payload.export_type || route || "legacy_export", "export");
  const scope = payload.scope || (type === "character" ? "character" : (type === "party" ? "party" : "legacy"));
  const characterId = payload.character_id || "";
  const partyIds = payload.party_ids || payload.party_ids_json || (characterId ? [characterId] : []);
  const now = now_();
  const seed = campaignId + "-" + type + "-" + (characterId || scope);
  const exportId = payload.export_id || ("EXPORT_" + slug_(seed).toUpperCase().replace(/-/g, "_").slice(0, 50) + "_" + shortId_());

  const packet = payload.player_safe_packet || payload.player_safe || payload.player_safe_json || buildLegacyExportPacket_(campaignId, type, payload);
  const dmPacket = payload.dm_only_packet || payload.dm_only || payload.dm_only_json || {};
  const sourcePolicy = payload.source_policy || payload.source_policy_json || buildLegacySourcePolicy_(campaignId, payload);
  const validationStatus = payload.validation_status || "provisional";

  const row = {
    export_id: exportId,
    campaign_id: campaignId,
    export_type: type,
    scope: scope,
    character_id: characterId,
    party_ids_json: safeJson_(partyIds),
    player_safe_json: safeJson_(packet),
    dm_only_json: safeJson_(dmPacket),
    source_policy_json: safeJson_(sourcePolicy),
    validation_status: validationStatus,
    created_at: payload.created_at || now,
    updated_at: now
  };

  const result = upsertByKeys_(TABLES.LEGACY_EXPORTS, ["export_id"], row);
  return {
    written: TABLES.LEGACY_EXPORTS,
    mode: result.mode,
    keys: result.keys,
    export_id: exportId,
    export_type: type,
    validation_status: validationStatus,
    player_safe_json_nonblank: hasContent_(row.player_safe_json),
    dm_only_json_nonblank: hasContent_(row.dm_only_json),
    source_policy_json_nonblank: hasContent_(row.source_policy_json),
    message: "Legacy export packet stored. Player-safe packet is portable; DM-only packet is for handoff only."
  };
}

function writeLegacyImport_(payload, route) {
  payload = payload || {};
  const targetCampaignId = required_(payload.target_campaign_id || payload.campaign_id, "campaign_id");
  const type = normalizeLegacyType_(payload.import_type || route || "legacy_import", "import");
  const scope = payload.scope || (type === "character" ? "character" : (type === "party" ? "party" : "legacy"));
  const characterId = payload.character_id || "";
  const now = now_();
  const seed = targetCampaignId + "-" + type + "-" + (payload.export_id || characterId || scope);
  const importId = payload.import_id || ("IMPORT_" + slug_(seed).toUpperCase().replace(/-/g, "_").slice(0, 50) + "_" + shortId_());

  const exportRow = payload.export_id ? findFirstByKey_(TABLES.LEGACY_EXPORTS, "export_id", payload.export_id) : null;
  const playerSafePacket = payload.player_safe_packet || payload.player_safe || payload.player_safe_json || (exportRow ? exportRow.player_safe_json : {});
  const dmPacket = payload.dm_only_packet || payload.dm_only || payload.dm_only_json || {};
  const sourcePolicy = payload.source_policy || payload.source_policy_json || (exportRow ? exportRow.source_policy_json : {});
  const validationStatus = payload.validation_status || "needs_review";
  const approvalStatus = payload.approval_status || "provisional";

  const row = {
    import_id: importId,
    campaign_id: targetCampaignId,
    source_campaign_id: payload.source_campaign_id || (exportRow ? exportRow.campaign_id : ""),
    target_campaign_id: targetCampaignId,
    import_type: type,
    scope: scope,
    character_id: characterId || (exportRow ? exportRow.character_id : ""),
    party_ids_json: safeJson_(payload.party_ids || payload.party_ids_json || (exportRow ? parseJsonCell_(exportRow.party_ids_json, []) : [])),
    player_safe_json: safeJson_(playerSafePacket),
    dm_only_json: safeJson_(dmPacket),
    source_policy_json: safeJson_(sourcePolicy),
    validation_status: validationStatus,
    approval_status: approvalStatus,
    conversion_notes_json: safeJson_(payload.conversion_notes || payload.conversion_notes_json || {
      import_rule: "Imported legacy is provisional until source-policy/table approval. Portable achievements are backstory unless target campaign canon explicitly adopts them."
    }),
    created_at: payload.created_at || now,
    updated_at: now
  };

  const result = upsertByKeys_(TABLES.LEGACY_IMPORTS, ["import_id"], row);
  return {
    written: TABLES.LEGACY_IMPORTS,
    mode: result.mode,
    keys: result.keys,
    import_id: importId,
    source_campaign_id: row.source_campaign_id,
    target_campaign_id: targetCampaignId,
    import_type: type,
    validation_status: validationStatus,
    approval_status: approvalStatus,
    player_safe_json_nonblank: hasContent_(row.player_safe_json),
    message: "Legacy import packet stored as provisional until validation and table approval."
  };
}

function normalizeLegacyType_(routeOrType, mode) {
  const text = String(routeOrType || "").toLowerCase();
  if (text.indexOf("character") >= 0) return "character";
  if (text.indexOf("party") >= 0) return "party";
  return mode === "import" ? "legacy_import" : "legacy";
}

function buildLegacySourcePolicy_(campaignId, payload) {
  const campaign = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  const safety = readTable_(TABLES.CAMPAIGN_SAFETY_TONE, { campaign_id: campaignId, limit: 1 }).records;
  return {
    campaign_id: campaignId,
    source_type: campaign.source_type || "",
    source_title: campaign.source_title || "",
    source_file_names: parseJsonCell_(campaign.source_file_names_json, []),
    rules_options: safety && safety.length ? parseJsonCell_(safety[0].rules_options_json, {}) : {},
    export_policy: "No copied sourcebook/adventure text. Campaign-local legacy only; target campaigns validate before canonizing."
  };
}


function playerSafeRows_(records) {
  return (records || []).map(function(row) {
    const clean = {};
    Object.keys(row || {}).forEach(function(key) {
      const lower = String(key).toLowerCase();
      if (lower.indexOf("dm_only") >= 0 || lower.indexOf("secret") >= 0 || lower.indexOf("truth_json") >= 0 || lower.indexOf("hidden") >= 0 || lower === "keyed_state_json") {
        return;
      }
      clean[key] = row[key];
    });
    return clean;
  });
}

function buildLegacyExportPacket_(campaignId, type, payload) {
  payload = payload || {};
  const characterId = payload.character_id || "";
  const campaign = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  const characterParams = characterId ? { campaign_id: campaignId, character_id: characterId, limit: 20 } : { campaign_id: campaignId, limit: 100 };
  const ownerParams = characterId ? { campaign_id: campaignId, owner: characterId, limit: 100 } : { campaign_id: campaignId, limit: 100 };

  return {
    export_version: "3.1.7",
    export_type: type,
    campaign: {
      campaign_id: campaignId,
      title: campaign.title || "",
      source_type: campaign.source_type || "",
      source_title: campaign.source_title || "",
      player_safe_summary: campaign.player_safe_summary || ""
    },
    character_id: characterId,
    party_ids: payload.party_ids || payload.party_ids_json || (characterId ? [characterId] : []),
    legacy_summary: payload.player_safe_summary || payload.accomplishments_summary || "Player-safe legacy export packet.",
    accomplishments: payload.accomplishments || payload.accomplishments_json || [],
    public_reputation: payload.public_reputation || "",
    citizenship_property_business: payload.citizenship_property_business || payload.property_business_citizenship || {},
    open_threads: payload.open_threads || payload.open_threads_json || [],
    validation_status: payload.validation_status || "provisional",
    campaign_characters: playerSafeRows_(readTable_(TABLES.CAMPAIGN_CHARACTERS, characterParams).records),
    character_state: playerSafeRows_(readTable_(TABLES.CHARACTER_STATE, characterParams).records),
    character_resources: playerSafeRows_(readTable_(TABLES.CHARACTER_RESOURCES, characterParams).records),
    character_conditions: playerSafeRows_(readTable_(TABLES.CHARACTER_CONDITIONS, characterParams).records),
    character_spellcasting: playerSafeRows_(readTable_(TABLES.CHARACTER_SPELLCASTING, characterParams).records),
    inventory_items: playerSafeRows_(readTable_(TABLES.INVENTORY_ITEMS, ownerParams).records),
    recent_currency: playerSafeRows_(readTable_(TABLES.CURRENCY_LEDGER, ownerParams).records),
    party_status: playerSafeRows_(readTable_(TABLES.PARTY_STATUS, { campaign_id: campaignId, limit: 5 }).records),
    recent_xp_ledger: playerSafeRows_(readTable_(TABLES.XP_LEDGER, { campaign_id: campaignId, limit: 100 }).records),
    relationships: playerSafeRows_(readTable_(TABLES.RELATIONSHIP_LEDGER, { campaign_id: campaignId, limit: 100 }).records),
    promises_obligations: playerSafeRows_(readTable_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: campaignId, limit: 100 }).records),
    settlement_boards: playerSafeRows_(readTable_(TABLES.SETTLEMENT_PRESSURE_BOARDS, { campaign_id: campaignId, limit: 50 }).records)
  };
}

function writeCampaign_(campaign) {
  campaign.campaign_id = required_(campaign.campaign_id, "campaign_id");
  const now = now_();
  const existing = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaign.campaign_id) || {};
  const row = {
    campaign_id: campaign.campaign_id,
    title: campaign.title || campaign.name || campaign.campaign_title || existing.title || "",
    status: campaign.status || existing.status || "active",
    created_at: campaign.created_at || existing.created_at || now,
    updated_at: now,
    last_session_id: campaign.last_session_id || campaign.session_id || existing.last_session_id || "",
    default_visibility: campaign.default_visibility || campaign.visibility || existing.default_visibility || "mixed",
    notes_json: safeJson_(campaign.notes || campaign.notes_json || parseJsonCell_(existing.notes_json, {})),
    source_type: campaign.source_type || existing.source_type || "",
    source_title: campaign.source_title || existing.source_title || "",
    source_file_names_json: safeJson_(campaign.source_file_names || campaign.source_file_names_json || parseJsonCell_(existing.source_file_names_json, [])),
    campaign_tone: campaign.campaign_tone || campaign.tone_summary || existing.campaign_tone || "",
    party_summary: campaign.party_summary || existing.party_summary || "",
    player_safe_summary: campaign.player_safe_summary || campaign.player_safe_premise || existing.player_safe_summary || "",
    dm_only_ref: campaign.dm_only_ref || existing.dm_only_ref || "",
    last_played_at: campaign.last_played_at || existing.last_played_at || ""
  };
  return upsertByKeys_(TABLES.CAMPAIGNS, ["campaign_id"], row);
}

function writeSetupDraft_(draft) {
  const now = now_();
  const setupId = draft.setup_id || makeSetupId_(draft.proposed_title || draft.campaign_title || draft.source_title || "setup");
  const existing = findFirstByKey_(TABLES.CAMPAIGN_SETUP_DRAFTS, "setup_id", setupId) || {};
  const row = {
    setup_id: setupId,
    campaign_id: draft.campaign_id || existing.campaign_id || "",
    draft_status: draft.draft_status || draft.status || existing.draft_status || "collecting",
    proposed_title: draft.proposed_title || draft.campaign_title || draft.title || existing.proposed_title || "",
    source_type: draft.source_type || existing.source_type || "",
    source_title: draft.source_title || existing.source_title || "",
    source_file_names_json: safeJson_(draft.source_file_names || draft.source_file_names_json || parseJsonCell_(existing.source_file_names_json, [])),
    tone_json: safeJson_(draft.tone || draft.tone_json || parseJsonCell_(existing.tone_json, {})),
    safety_json: safeJson_(draft.safety || draft.safety_json || parseJsonCell_(existing.safety_json, {})),
    party_json: safeJson_(draft.party || draft.party_json || parseJsonCell_(existing.party_json, {})),
    characters_json: safeJson_(draft.characters || draft.characters_json || parseJsonCell_(existing.characters_json, [])),
    rules_options_json: safeJson_(draft.rules_options || draft.rules_options_json || parseJsonCell_(existing.rules_options_json, {})),
    player_safe_premise: draft.player_safe_premise || existing.player_safe_premise || "",
    dm_only_notes_json: safeJson_(draft.dm_only_notes || draft.dm_only_notes_json || parseJsonCell_(existing.dm_only_notes_json, {})),
    session_zero_summary: draft.session_zero_summary || existing.session_zero_summary || "",
    setup_phase_json: safeJson_(draft.setup_phase || draft.setup_phase_json || parseJsonCell_(existing.setup_phase_json, {})),
    validation_json: safeJson_(draft.validation || draft.validation_json || parseJsonCell_(existing.validation_json, {})),
    hook_status: draft.hook_status || draft.hookStatus || (parseJsonCell_(safeJson_(draft.setup_phase || draft.setup_phase_json || {}), {}).hook_status) || existing.hook_status || "deferred_until_after_session_zero",
    readback_status: draft.readback_status || draft.readbackStatus || (parseJsonCell_(safeJson_(draft.setup_phase || draft.setup_phase_json || {}), {}).last_readback_status) || existing.readback_status || "",
    created_at: existing.created_at || draft.created_at || now,
    updated_at: now,
    committed_campaign_id: draft.committed_campaign_id || existing.committed_campaign_id || ""
  };
  const result = upsertByKeys_(TABLES.CAMPAIGN_SETUP_DRAFTS, ["setup_id"], row);
  result.setup_id = setupId;
  return result;
}

function commitSessionZero_(payload) {
  const now = now_();
  const setupId = payload.setup_id || "";
  const draft = setupId ? (findFirstByKey_(TABLES.CAMPAIGN_SETUP_DRAFTS, "setup_id", setupId) || {}) : {};

  const campaignTitle = payload.campaign_title || payload.title || draft.proposed_title || payload.source_title || draft.source_title || "Campaign";
  const campaignId = payload.campaign_id || makeCampaignId_(campaignTitle);
  if (campaignExists_(campaignId) && !bool_(payload.allow_existing, false)) {
    throw new Error("Campaign already exists. Use a different campaign_id or set allow_existing true.");
  }

  const sourceType = payload.source_type || draft.source_type || "";
  const sourceTitle = payload.source_title || draft.source_title || "";
  const sourceFileNames = payload.source_file_names || payload.source_file_names_json || parseJsonCell_(draft.source_file_names_json, []);
  const tone = payload.tone || payload.tone_json || parseJsonCell_(draft.tone_json, {});
  const safety = payload.safety || payload.safety_json || parseJsonCell_(draft.safety_json, {});
  const party = payload.party || payload.party_json || parseJsonCell_(draft.party_json, {});
  const characters = payload.characters || payload.characters_json || parseJsonCell_(draft.characters_json, []);
  const rulesOptions = payload.rules_options || payload.rules_options_json || parseJsonCell_(draft.rules_options_json, {});
  const playerSafePremise = payload.player_safe_premise || draft.player_safe_premise || "";
  const dmOnlyNotes = payload.dm_only_notes || payload.dm_only_notes_json || parseJsonCell_(draft.dm_only_notes_json, {});
  const sessionZeroSummary = payload.session_zero_summary || draft.session_zero_summary || playerSafePremise || "Session Zero committed.";

  const campaignResult = writeCampaign_({
    campaign_id: campaignId,
    title: campaignTitle,
    status: "active",
    created_at: now,
    updated_at: now,
    last_session_id: "session_0",
    default_visibility: "mixed",
    source_type: sourceType,
    source_title: sourceTitle,
    source_file_names: sourceFileNames,
    campaign_tone: summarizeValue_(tone),
    party_summary: summarizeValue_(party),
    player_safe_summary: playerSafePremise,
    notes: {
      setup_id: setupId,
      session_zero_summary: sessionZeroSummary,
      rules_options: rulesOptions
    }
  });

  const stateResult = writeCurrentState_({
    campaign_id: campaignId,
    session_id: "session_0",
    active_scene: payload.launch_point || "",
    current_location: payload.current_location || "",
    state: {
      campaign_id: campaignId,
      campaign_title: campaignTitle,
      source_type: sourceType,
      source_title: sourceTitle,
      session_zero_complete: true,
      session_id: "session_0",
      player_safe: {
        premise: playerSafePremise,
        session_zero_summary: sessionZeroSummary,
        party: party
      },
      dm_only: {
        setup_notes: dmOnlyNotes
      }
    },
    player_safe: {
      premise: playerSafePremise,
      session_zero_summary: sessionZeroSummary,
      party: party
    },
    dm_only: {
      setup_notes: dmOnlyNotes
    }
  });

  const sessionResult = writeSession_({
    campaign_id: campaignId,
    session_id: "session_0",
    started_at: payload.session_zero_started_at || "",
    ended_at: payload.session_zero_ended_at || now,
    resume_point: payload.launch_point || "",
    player_safe_summary: sessionZeroSummary,
    dm_only_summary: safeJson_(dmOnlyNotes),
    major_events: [{ type: "session_zero_commit", summary: sessionZeroSummary }]
  });

  const sourceResults = upsertSourceDocumentsFromList_(campaignId, sourceType, sourceTitle, sourceFileNames);
  const safetyResult = upsertSafetyTone_({
    campaign_id: campaignId,
    tone: tone,
    safety: safety,
    table_expectations: payload.table_expectations || {},
    rules_options: rulesOptions
  });
  const characterResults = upsertCharactersFromList_(campaignId, characters);
  const fanoutResult = fanoutSessionZeroSetup_(campaignId, payload, draft, party, characters, rulesOptions);
  const bindingResult = writeChatBinding_({
    campaign_id: campaignId,
    chat_label: payload.chat_label || "current campaign chat",
    binding_status: "active",
    last_seen_session_id: "session_0",
    notes: { setup_id: setupId }
  });

  let draftResult = null;
  if (setupId) {
    draftResult = writeSetupDraft_({
      setup_id: setupId,
      campaign_id: campaignId,
      draft_status: "committed",
      proposed_title: campaignTitle,
      source_type: sourceType,
      source_title: sourceTitle,
      source_file_names: sourceFileNames,
      tone: tone,
      safety: safety,
      party: party,
      characters: characters,
      rules_options: rulesOptions,
      player_safe_premise: playerSafePremise,
      dm_only_notes: dmOnlyNotes,
      session_zero_summary: sessionZeroSummary,
      committed_campaign_id: campaignId
    });
  }

  return {
    campaign_id: campaignId,
    setup_id: setupId,
    campaign: campaignResult,
    current_state: stateResult,
    session_zero: sessionResult,
    source_documents: sourceResults,
    safety_tone: safetyResult,
    characters: characterResults,
    session_zero_fanout: fanoutResult,
    chat_binding: bindingResult,
    setup_draft: draftResult
  };
}


function fanoutSessionZeroSetup_(campaignId, payload, draft, party, characters, rulesOptions) {
  const result = {
    campaign_id: campaignId,
    party_status: null,
    logistics_state: null,
    character_state: [],
    character_resources: [],
    character_spellcasting: [],
    inventory_items: [],
    currency: [],
    sheet_sync_issues: [],
    companion_state: [],
    companion_arcs: [],
    standing_orders: [],
    relationship_beats: [],
    skipped: [],
    errors: []
  };

  const partyPacket = parseJsonCell_(safeJson_(party || {}), {});
  const rulesPacket = parseJsonCell_(safeJson_(rulesOptions || {}), {});
  const charactersList = asArray_(characters).filter(function(character) {
    return character && typeof character === "object";
  });

  const fullCompanionIds = deriveFullCompanionIds_(partyPacket, charactersList);
  const primaryPcId = partyPacket.primary_pc_id || derivePrimaryPcId_(charactersList);

  safeFanoutSet_(result, "party_status", function() {
    return upsertPartyStatus_(Object.assign({}, partyPacket, {
      campaign_id: campaignId,
      status_id: partyPacket.status_id || "current",
      primary_pc_id: primaryPcId || "",
      full_companion_ids: fullCompanionIds,
      party_profile: partyPacket.party_profile || partyPacket.party_mode || "",
      companion_mode: partyPacket.companion_mode || partyPacket.party_mode || "",
      level_up_policy: partyPacket.level_up_policy || rulesPacket.advancement || rulesPacket.advancement_mode || {}
    }));
  }, { family: "party_status" });

  const logisticsPacket = parseJsonCell_(safeJson_(partyPacket.logistics || payload.logistics || payload.logistics_json || {}), {});
  if (hasMeaningfulValue_(logisticsPacket)) {
    safeFanoutSet_(result, "logistics_state", function() {
      return upsertLogisticsState_(Object.assign({}, logisticsPacket, {
        campaign_id: campaignId,
        logistics_id: logisticsPacket.logistics_id || "current",
        party_id: logisticsPacket.party_id || "party",
        coin_weight_policy: logisticsPacket.coin_weight_policy || partyPacket.coin_weight_policy || "coin_weight_ignored"
      }));
    }, { family: "logistics_state" });
  } else {
    result.skipped.push({ family: "logistics_state", reason: "no logistics packet supplied" });
  }

  asArray_(partyPacket.standing_orders || partyPacket.standing_orders_json || payload.standing_orders || []).forEach(function(order, index) {
    const orderPacket = typeof order === "string" ? { order_text: order } : (order || {});
    safeFanoutPush_(result, "standing_orders", function() {
      return upsertStandingOrder_(Object.assign({}, orderPacket, {
        campaign_id: campaignId,
        standing_order_id: orderPacket.standing_order_id || orderPacket.order_id || slug_("session-zero-standing-" + index + "-" + (orderPacket.order_text || orderPacket.summary || "order"))
      }));
    }, { family: "standing_orders", index: index });
  });

  charactersList.forEach(function(character, index) {
    const normalized = normalizeSessionZeroCharacter_(campaignId, character);
    const characterId = normalized.character_id;

    safeFanoutPush_(result, "character_state", function() {
      return upsertCharacterState_(normalized);
    }, { family: "character_state", character_id: characterId });

    asArray_(normalized.character_resources || normalized.resource_records || normalized.resources_list || []).forEach(function(resource, rIndex) {
      const resourcePacket = typeof resource === "string" ? { resource_name: resource } : (resource || {});
      safeFanoutPush_(result, "character_resources", function() {
        return upsertCharacterResource_(Object.assign({}, resourcePacket, {
          campaign_id: campaignId,
          character_id: characterId
        }));
      }, { family: "character_resources", character_id: characterId, index: rIndex });
    });

    const spellcastingPacket = normalized.spellcasting || normalized.character_spellcasting || normalized.magic || null;
    if (hasMeaningfulValue_(spellcastingPacket)) {
      safeFanoutPush_(result, "character_spellcasting", function() {
        return upsertCharacterSpellcasting_(Object.assign({}, spellcastingPacket, {
          campaign_id: campaignId,
          character_id: characterId
        }));
      }, { family: "character_spellcasting", character_id: characterId });
    }

    asArray_(normalized.inventory_items || normalized.inventory || normalized.equipment || []).forEach(function(item, iIndex) {
      const itemPacket = normalizeInventorySeed_(campaignId, characterId, item, iIndex);
      safeFanoutPush_(result, "inventory_items", function() {
        return upsertInventoryItem_(itemPacket);
      }, { family: "inventory_items", character_id: characterId, index: iIndex });
    });

    const currencyPacket = normalized.currency || normalized.coins || normalized.starting_currency || null;
    if (hasMeaningfulValue_(currencyPacket)) {
      safeFanoutPush_(result, "currency", function() {
        return writeCurrency_({
          campaign_id: campaignId,
          session_id: "session_0",
          owner: characterId,
          currency: currencyPacket,
          change_type: "session_zero_starting_funds",
          reason: "Session Zero starting currency",
          visibility: "player_safe"
        });
      }, { family: "currency", character_id: characterId });
    }

    asArray_(normalized.sheet_sync_issues || normalized.validation_issues || normalized.provisional_fields || []).forEach(function(issue, sIndex) {
      const issuePacket = typeof issue === "string" ? {
        field_name: issue,
        issue_type: "provisional_field",
        description: issue
      } : (issue || {});
      safeFanoutPush_(result, "sheet_sync_issues", function() {
        return upsertSheetSyncIssue_(Object.assign({}, issuePacket, {
          campaign_id: campaignId,
          subject_type: issuePacket.subject_type || "character",
          subject_id: issuePacket.subject_id || characterId,
          issue_id: issuePacket.issue_id || slug_(characterId + "-session-zero-" + sIndex + "-" + (issuePacket.field_name || issuePacket.issue_type || "issue")),
          status: issuePacket.status || "open",
          transaction_type: issuePacket.transaction_type || "session_zero_commit"
        }));
      }, { family: "sheet_sync_issues", character_id: characterId, index: sIndex });
    });

    if (isFullCompanionSeed_(normalized)) {
      const companionId = normalized.companion_id || characterId;
      safeFanoutPush_(result, "companion_state", function() {
        return upsertCompanionState_(Object.assign({}, normalized.companion_state || {}, {
          campaign_id: campaignId,
          companion_id: companionId,
          companion_name: normalized.companion_name || normalized.character_name || normalized.name || "",
          sheet_character_id: characterId,
          party_member_category: "full_companion",
          level: normalized.level,
          role: normalized.tactical_role || normalized.role || "",
          resources: normalized.resources || normalized.character_resources || {},
          spellcasting: normalized.spellcasting || {},
          inventory: normalized.inventory || normalized.equipment || [],
          currency: normalized.currency || {},
          autonomy: normalized.autonomy || normalized.agency || {},
          moral_boundaries: normalized.moral_boundaries || [],
          refusal_triggers: normalized.refusal_triggers || [],
          departure_trigger: normalized.departure_trigger || "",
          player_safe: normalized.player_safe || {},
          dm_only: normalized.dm_only || {}
        }));
      }, { family: "companion_state", companion_id: companionId });

      const arcPacket = normalized.companion_arc || normalized.arc || normalized.autonomy || {};
      safeFanoutPush_(result, "companion_arcs", function() {
        return upsertCompanionArc_(Object.assign({}, arcPacket, {
          campaign_id: campaignId,
          companion_id: companionId,
          bond_state: arcPacket.bond_state || normalized.bond || "",
          personal_goal: arcPacket.personal_goal || normalized.personal_goal || normalized.goal || "",
          unresolved_conflict: arcPacket.unresolved_conflict || normalized.tension || "",
          line_they_will_not_cross: arcPacket.line_they_will_not_cross || normalized.line_they_will_not_cross || summarizeValue_(normalized.refusal_triggers || ""),
          player_safe: arcPacket.player_safe || normalized.player_safe || {},
          dm_only: arcPacket.dm_only || normalized.dm_only || {}
        }));
      }, { family: "companion_arcs", companion_id: companionId });
    }
  });

  const relationshipSeeds = []
    .concat(asArray_(partyPacket.relationship_seeds || partyPacket.relationship_beats || []))
    .concat(asArray_((partyPacket.shared_history || {}).relationship_seeds || []))
    .concat(asArray_(payload.relationship_seeds || []));
  relationshipSeeds.forEach(function(seed, index) {
    const seedPacket = typeof seed === "string" ? { beat_summary: seed } : (seed || {});
    safeFanoutPush_(result, "relationship_beats", function() {
      return writeRelationshipBeat_(Object.assign({}, seedPacket, {
        campaign_id: campaignId,
        beat_id: seedPacket.beat_id || slug_("session-zero-relationship-" + index + "-" + (seedPacket.beat_summary || seedPacket.summary || "seed")),
        beat_type: seedPacket.beat_type || "session_zero_shared_history",
        visibility: seedPacket.visibility || "mixed",
        player_safe_summary: seedPacket.player_safe_summary || seedPacket.beat_summary || seedPacket.summary || ""
      }));
    }, { family: "relationship_beats", index: index });
  });

  if (!charactersList.length) {
    result.skipped.push({ family: "character_fanout", reason: "no character packets supplied" });
  }
  if (!relationshipSeeds.length) {
    result.skipped.push({ family: "relationship_beats", reason: "no relationship seed packet supplied" });
  }

  return result;
}

function normalizeSessionZeroCharacter_(campaignId, character) {
  const sheetPacket = parseJsonCell_(safeJson_(character.sheet || character.sheet_json || character.character_sheet || {}), {});
  const out = Object.assign({}, sheetPacket, character);
  out.campaign_id = campaignId;
  out.character_id = out.character_id || out.sheet_character_id || out.companion_id || slug_(out.character_name || out.name || "character");
  out.character_name = out.character_name || out.name || sheetPacket.character_name || sheetPacket.name || out.character_id;
  if (!out.resources && sheetPacket.resources) out.resources = sheetPacket.resources;
  if (!out.inventory && sheetPacket.inventory) out.inventory = sheetPacket.inventory;
  if (!out.equipment && sheetPacket.equipment) out.equipment = sheetPacket.equipment;
  if (!out.spellcasting && sheetPacket.spellcasting) out.spellcasting = sheetPacket.spellcasting;
  return out;
}

function derivePrimaryPcId_(charactersList) {
  for (let i = 0; i < charactersList.length; i++) {
    const c = charactersList[i] || {};
    const roleText = String(c.party_member_category || c.character_type || c.control_mode || c.role || "").toLowerCase();
    if (roleText.indexOf("primary") >= 0 || roleText.indexOf("pc") >= 0 || c.primary_pc === true) {
      return c.character_id || c.sheet_character_id || slug_(c.character_name || c.name || "primary-pc");
    }
  }
  return charactersList.length ? (charactersList[0].character_id || charactersList[0].sheet_character_id || slug_(charactersList[0].character_name || charactersList[0].name || "primary-pc")) : "";
}

function deriveFullCompanionIds_(partyPacket, charactersList) {
  const existing = asArray_(partyPacket.full_companion_ids || partyPacket.full_companion_ids_json || []);
  const out = existing.slice();
  charactersList.forEach(function(c) {
    if (isFullCompanionSeed_(c)) {
      const id = c.companion_id || c.character_id || c.sheet_character_id || slug_(c.character_name || c.name || "companion");
      if (out.indexOf(id) < 0) out.push(id);
    }
  });
  return out;
}

function isFullCompanionSeed_(character) {
  const text = String(character.party_member_category || character.character_type || character.control_mode || character.role || "").toLowerCase();
  if (character.full_companion === true || character.companion_id) return true;
  if (text.indexOf("full_companion") >= 0 || text.indexOf("full companion") >= 0) return true;
  if (text.indexOf("companion") >= 0 && text.indexOf("temporary") < 0 && text.indexOf("sidekick") < 0) return true;
  return false;
}

function normalizeInventorySeed_(campaignId, ownerId, item, index) {
  const packet = typeof item === "string" ? { item_name: item } : (item || {});
  const itemName = packet.item_name || packet.name || "item";
  return Object.assign({}, packet, {
    campaign_id: campaignId,
    item_id: packet.item_id || slug_(ownerId + "-" + itemName + "-" + index),
    item_name: itemName,
    owner: packet.owner || ownerId,
    custodian: packet.custodian || packet.carried_by || packet.owner || ownerId,
    source_context: packet.source_context || "session_zero_starting_equipment",
    visibility: packet.visibility || "player_safe"
  });
}

function hasMeaningfulValue_(value) {
  if (!defined_(value) || value === "") return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function safeFanoutPush_(result, key, fn, context) {
  try {
    result[key].push(fn());
  } catch (err) {
    recordFanoutError_(result, key, err, context);
  }
}

function safeFanoutSet_(result, key, fn, context) {
  try {
    result[key] = fn();
  } catch (err) {
    recordFanoutError_(result, key, err, context);
  }
}

function recordFanoutError_(result, key, err, context) {
  const errorPacket = {
    family: key,
    context: context || {},
    error: String(err && err.message ? err.message : err)
  };
  result.errors.push(errorPacket);
  try {
    upsertSheetSyncIssue_({
      campaign_id: (context && context.campaign_id) || result.campaign_id || "",
      subject_type: "session_zero_fanout",
      subject_id: key,
      issue_id: slug_("session-zero-fanout-" + key + "-" + now_()),
      issue_type: "fanout_error",
      description: errorPacket.error,
      status: "open",
      transaction_type: "session_zero_commit",
      provisional_value: errorPacket,
      reconciliation_required: true
    });
  } catch (ignored) {
    // If sync issue logging itself cannot run, keep the structured error in the commit response.
  }
}


function writeChatBinding_(binding) {
  const campaignId = required_(binding.campaign_id, "campaign_id");
  const chatLabel = binding.chat_label || "current campaign chat";
  const bindingId = binding.binding_id || slug_(campaignId + "-" + chatLabel);
  const row = {
    binding_id: bindingId,
    campaign_id: campaignId,
    chat_label: chatLabel,
    binding_status: binding.binding_status || binding.status || "active",
    last_confirmed_at: binding.last_confirmed_at || now_(),
    last_seen_session_id: binding.last_seen_session_id || binding.session_id || "",
    notes_json: safeJson_(binding.notes || binding.notes_json || {})
  };
  return upsertByKeys_(TABLES.CAMPAIGN_CHAT_BINDINGS, ["binding_id"], row);
}

function upsertSourceDocument_(doc) {
  const campaignId = required_(doc.campaign_id, "campaign_id");
  const sourceId = doc.source_id || slug_((doc.source_title || "source") + "-" + (doc.file_name || doc.file || "metadata"));
  const row = {
    campaign_id: campaignId,
    source_id: sourceId,
    source_type: doc.source_type || "",
    source_title: doc.source_title || "",
    file_name: doc.file_name || doc.file || "",
    file_role: doc.file_role || "campaign_local",
    uploaded_at: doc.uploaded_at || now_(),
    notes_json: safeJson_(doc.notes || doc.notes_json || {})
  };
  return upsertByKeys_(TABLES.CAMPAIGN_SOURCE_DOCUMENTS, ["campaign_id", "source_id"], row);
}

function upsertCharacter_(character) {
  const campaignId = required_(character.campaign_id, "campaign_id");
  const name = character.character_name || character.name || "character";
  const characterId = character.character_id || slug_(name);
  const row = {
    campaign_id: campaignId,
    character_id: characterId,
    character_name: name,
    player_name: character.player_name || character.player || "",
    level: character.level || "",
    class_summary: character.class_summary || character.class || "",
    ancestry_background_summary: character.ancestry_background_summary || character.species_background || "",
    status: character.status || "active",
    player_safe_json: safeJson_(character.player_safe || character.player_safe_json || {}),
    dm_only_json: safeJson_(character.dm_only || character.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.CAMPAIGN_CHARACTERS, ["campaign_id", "character_id"], row);
}

function upsertSafetyTone_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const row = {
    campaign_id: campaignId,
    tone_json: safeJson_(payload.tone || payload.tone_json || {}),
    safety_json: safeJson_(payload.safety || payload.safety_json || {}),
    table_expectations_json: safeJson_(payload.table_expectations || payload.table_expectations_json || {}),
    rules_options_json: safeJson_(payload.rules_options || payload.rules_options_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.CAMPAIGN_SAFETY_TONE, ["campaign_id"], row);
}

function updateCampaignStatus_(payload, status) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const before = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  if (!before.campaign_id) throw new Error("Unknown campaign_id: " + campaignId);
  const next = Object.assign({}, before);
  next.status = status;
  next.updated_at = now_();
  const writeResult = writeCampaign_(next);
  const after = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  if (String(after.status || "") !== String(status)) {
    throw new Error("Campaign status mutation failed semantic verification for campaign_id: " + campaignId);
  }
  return {
    ok: true,
    written: TABLES.CAMPAIGNS,
    campaign_id: campaignId,
    mutation: "campaign_status",
    before_status: before.status || "",
    after_status: after.status || "",
    verified: true,
    write_result: writeResult
  };
}

function renameCampaign_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const title = required_(payload.title || payload.campaign_title || payload.new_title, "title");
  const before = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  if (!before.campaign_id) throw new Error("Unknown campaign_id: " + campaignId);
  const next = Object.assign({}, before);
  next.title = title;
  next.updated_at = now_();
  const writeResult = writeCampaign_(next);
  const after = findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || {};
  if (String(after.title || "") !== String(title)) {
    throw new Error("Campaign rename failed semantic verification for campaign_id: " + campaignId);
  }
  return {
    ok: true,
    written: TABLES.CAMPAIGNS,
    campaign_id: campaignId,
    mutation: "campaign_rename",
    before_title: before.title || "",
    after_title: after.title || "",
    verified: true,
    write_result: writeResult
  };
}

function upsertSourceDocumentsFromList_(campaignId, sourceType, sourceTitle, sourceFileNames) {
  const names = asArray_(sourceFileNames);
  if (!names.length && !sourceTitle) return [];
  if (!names.length) {
    return [upsertSourceDocument_({
      campaign_id: campaignId,
      source_type: sourceType,
      source_title: sourceTitle,
      file_name: "",
      file_role: "source_metadata"
    })];
  }
  return names.map(function(fileName) {
    return upsertSourceDocument_({
      campaign_id: campaignId,
      source_type: sourceType,
      source_title: sourceTitle,
      file_name: fileName,
      file_role: "campaign_local"
    });
  });
}

function upsertCharactersFromList_(campaignId, characters) {
  const list = asArray_(characters);
  return list.filter(function(character) {
    return character && typeof character === "object";
  }).map(function(character) {
    character.campaign_id = character.campaign_id || campaignId;
    return upsertCharacter_(character);
  });
}

function writeCurrentState_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const now = now_();
  const state = payload.state || payload.state_patch || payload;
  const playerSafe = state.player_safe || payload.player_safe || {};
  const dmOnly = state.dm_only || payload.dm_only || {};
  const row = {
    campaign_id: campaignId,
    state_json: safeJson_(state),
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(dmOnly),
    active_scene: payload.active_scene || state.active_scene || "",
    current_location: payload.current_location || state.current_location || "",
    session_id: payload.session_id || state.session_id || "",
    updated_at: now
  };
  return upsertByKeys_(TABLES.CURRENT_STATE, ["campaign_id"], row);
}

function writeSession_(payload) {
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const sessionId = required_(payload.session_id, "session_id");
  const now = now_();
  const row = {
    campaign_id: campaignId,
    session_id: sessionId,
    started_at: payload.started_at || "",
    ended_at: payload.ended_at || "",
    resume_point: payload.resume_point || payload.summary || "",
    player_safe_summary: payload.player_safe_summary || payload.summary || "",
    dm_only_summary: payload.dm_only_summary || payload.dm_only || "",
    major_events_json: safeJson_(payload.major_events || payload.major_events_json || payload.events || []),
    updated_at: now
  };
  return upsertByKeys_(TABLES.SESSION_INDEX, ["campaign_id", "session_id"], row);
}

function writeDelta_(event) {
  const campaignId = required_(event.campaign_id, "campaign_id");
  const row = {
    timestamp: now_(),
    campaign_id: campaignId,
    session_id: event.session_id || "",
    scene_id: event.scene_id || "",
    visibility: event.visibility || "mixed",
    event_type: event.event_type || event.event_kind || "delta",
    summary: event.summary || "",
    affected_trackers_json: safeJson_(event.affected_trackers || event.affected_trackers_json || []),
    state_patch_json: safeJson_(event.state_patch || {}),
    dm_only_json: safeJson_(event.dm_only || (event.state_patch && event.state_patch.dm_only) || {}),
    source: event.source || "gdmu",
    actor: event.actor || "",
    transaction_type: event.transaction_type || "",
    state_preconditions_json: safeJson_(event.state_preconditions || event.state_preconditions_json || {}),
    conversion_register_json: safeJson_(event.conversion_register || event.conversion_register_json || {}),
    blocked_reason: event.blocked_reason || "",
    reconciliation_required: defined_(event.reconciliation_required) ? event.reconciliation_required : "",
    closure_unresolved_hooks_json: safeJson_(event.closure_unresolved_hooks || event.closure_unresolved_hooks_json || []),
    closure_npc_states_json: safeJson_(event.closure_npc_states || event.closure_npc_states_json || []),
    closure_loot_claims_json: safeJson_(event.closure_loot_claims || event.closure_loot_claims_json || []),
    closure_dm_only_secrets_json: safeJson_(event.closure_dm_only_secrets || event.closure_dm_only_secrets_json || {}),
    closure_archive_status: event.closure_archive_status || "",
    travel_supplies_json: safeJson_(event.travel_supplies || event.travel_supplies_json || {}),
    encumbrance_json: safeJson_(event.encumbrance || event.encumbrance_json || {}),
    cargo_transport_json: safeJson_(event.cargo_transport || event.cargo_transport_json || {}),
    light_fuel_json: safeJson_(event.light_fuel || event.light_fuel_json || {}),
    mounts_json: safeJson_(event.mounts || event.mounts_json || {}),
    watch_order_json: safeJson_(event.watch_order || event.watch_order_json || {}),
    time_passed: event.time_passed || "",
    ambient_pulse_json: safeJson_(event.ambient_pulse || event.ambient_pulse_json || {}),
    weather_environment_json: safeJson_(event.weather_environment || event.weather_environment_json || event.weather || {})
  };
  appendRowObject_(TABLES.SESSION_DELTAS, row);
  return { written: TABLES.SESSION_DELTAS, event_type: row.event_type };
}



const DICE_MAX_EXPRESSION_CHARS = 500;
const DICE_MAX_TERMS = 50;
const DICE_MAX_DICE_PER_TERM = 1000;
const DICE_MAX_SIDES = 10000;

function handleRollAction_(roll) {
  roll = roll || {};
  const campaignId = required_(roll.campaign_id, "campaign_id");
  const requestId = roll.request_id || "";
  if (requestId) {
    const existing = findRollByRequestId_(campaignId, requestId);
    if (existing) {
      return {
        ok: true,
        idempotent: true,
        canonical_route: "roll",
        campaign_id: campaignId,
        request_id: requestId,
        roll_log: existing,
        total: existing.total,
        visibility: existing.visibility || "mixed",
        message: "Existing Roll_Log row returned for duplicate request_id; no new dice rolled."
      };
    }
  }

  const rollType = String(roll.roll_type || roll.type || "roll").toLowerCase();
  const hidden = bool_(roll.hidden, String(roll.visibility || "").toLowerCase() === "dm_only");
  let resolved;

  rejectPrecomputedDiceInput_(roll);

  if (rollType === "check" || rollType === "save" || rollType === "contest") {
    resolved = resolveDiceCheck_(roll, hidden);
  } else if (rollType === "attack") {
    resolved = resolveDiceAttack_(roll, hidden);
  } else if (rollType === "damage" || rollType === "healing") {
    resolved = resolveDiceDamage_(roll, hidden);
  } else {
    resolved = resolveDiceRoll_(roll.expression || roll.dice || roll.dice_expression, {
      label: roll.label || roll.name || "",
      hidden: hidden
    });
    resolved.type = "roll";
  }

  resolved.generated_by = "vault_action";
  resolved.random_source = "Apps Script Math.random";
  resolved.canonical_route = "roll";
  resolved.campaign_id = campaignId;
  resolved.session_id = roll.session_id || "";
  resolved.scene_id = roll.scene_id || "";
  resolved.actor = roll.actor || "";
  resolved.actor_id = roll.actor_id || roll.entity_id || "";
  resolved.target = roll.target || "";
  resolved.target_id = roll.target_id || "";
  resolved.entity_id = roll.entity_id || roll.actor_id || "";
  resolved.entity_type = roll.entity_type || "";
  resolved.request_id = requestId;
  resolved.batch_id = roll.batch_id || "";
  resolved.roll_id = roll.roll_id || "";
  resolved.visibility = roll.visibility || (hidden ? "dm_only" : "mixed");

  const primaryRoll = resolved.roll || resolved.attack_roll || resolved.damage_roll || resolved;
  assertDiceResultIntegrity_(resolved, primaryRoll, rollType);

  const logPayload = {
    campaign_id: campaignId,
    session_id: roll.session_id || "",
    scene_id: roll.scene_id || "",
    actor: roll.actor || "",
    actor_id: roll.actor_id || roll.entity_id || "",
    target: roll.target || "",
    target_id: roll.target_id || "",
    entity_id: roll.entity_id || roll.actor_id || "",
    entity_type: roll.entity_type || "",
    request_id: requestId,
    batch_id: roll.batch_id || "",
    roll_id: roll.roll_id || "",
    label: roll.label || roll.name || resolved.name || primaryRoll.label || "",
    expression: primaryRoll.expression || roll.expression || roll.attack_expr || roll.damage_expr || "",
    roll_type: rollType,
    total: defined_(primaryRoll.total) ? primaryRoll.total : "",
    rolls: resolved,
    roll_group_json: roll.roll_group_json || "",
    dc: defined_(roll.dc) ? roll.dc : "",
    ac: defined_(roll.ac) ? roll.ac : "",
    advantage_state: advantageStateFromRoll_(roll),
    success: defined_(resolved.success) ? resolved.success : (defined_(resolved.hit) ? resolved.hit : ""),
    visibility: resolved.visibility,
    notes: roll.notes || "Generated and logged by Vault dice Action."
  };
  const logResult = writeRoll_(logPayload);
  if (!defined_(logResult.total) || String(logResult.total).trim() === "") {
    throw new Error("Dice roll failed integrity check: Roll_Log total is blank after write.");
  }
  resolved.roll_log = logResult;
  return resolved;
}




function handleRollGroupAction_(payload) {
  payload = payload || {};
  const campaignId = required_(payload.campaign_id, "campaign_id");
  const batchId = payload.batch_id || payload.request_id || ("ROLLBATCH_" + shortId_());
  const rawRolls = payload.rolls || payload.roll_group || payload.rolls_json || payload.batch_rolls_json;
  const rolls = parseRollArray_(rawRolls, "rolls_json");
  if (!rolls.length) throw new Error("roll_group requires at least one roll packet.");
  if (rolls.length > 25) throw new Error("roll_group exceeds safe limit of 25 roll packets per request.");
  const results = [];
  for (let i = 0; i < rolls.length; i++) {
    const roll = Object.assign({}, rolls[i] || {});
    roll.campaign_id = roll.campaign_id || campaignId;
    roll.session_id = roll.session_id || payload.session_id || "";
    roll.scene_id = roll.scene_id || payload.scene_id || "";
    roll.visibility = roll.visibility || payload.visibility || "";
    roll.hidden = defined_(roll.hidden) ? roll.hidden : payload.hidden;
    roll.actor = roll.actor || payload.actor || "";
    roll.actor_id = roll.actor_id || payload.actor_id || "";
    roll.entity_id = roll.entity_id || payload.entity_id || roll.actor_id || "";
    roll.entity_type = roll.entity_type || payload.entity_type || "";
    roll.batch_id = batchId;
    roll.roll_id = roll.roll_id || ("roll_" + (i + 1));
    roll.request_id = roll.request_id || (batchId + "_" + roll.roll_id);
    roll.roll_group_json = {
      batch_id: batchId,
      index: i + 1,
      count: rolls.length,
      group_label: payload.label || payload.name || ""
    };
    try {
      const result = handleRollAction_(roll);
      results.push({
        roll_id: roll.roll_id,
        request_id: roll.request_id,
        ok: true,
        roll_type: result.type || roll.roll_type || "roll",
        label: roll.label || roll.name || "",
        total: extractPrimaryTotal_(result),
        hit: defined_(result.hit) ? result.hit : "",
        success: defined_(result.success) ? result.success : "",
        visibility: result.visibility || roll.visibility || "mixed",
        result: result
      });
    } catch (err) {
      results.push({
        roll_id: roll.roll_id,
        request_id: roll.request_id,
        ok: false,
        error: "roll_failed",
        message: String(err && err.message ? err.message : err),
        visibility: roll.visibility || (bool_(roll.hidden, false) ? "dm_only" : "mixed")
      });
    }
  }
  const anyFailed = results.some(function(r) { return r.ok === false; });
  return {
    ok: true,
    all_ok: !anyFailed,
    canonical_route: "roll_group",
    campaign_id: campaignId,
    batch_id: batchId,
    count: results.length,
    failed_count: results.filter(function(r) { return r.ok === false; }).length,
    results: results
  };
}

function handleValidatePayload_(payload) {
  payload = payload || {};
  const targetRoute = String(payload.target_route || payload.route_to_validate || payload.validate_route || "").toLowerCase() || "roll";
  const rawPayload = payload.payload || payload.test_payload || payload.roll || {};
  const acceptedByRoute = {
    roll: ["campaign_id","session_id","scene_id","request_id","batch_id","roll_id","roll_type","type","expression","dice","dice_expression","attack_expr","damage_expr","label","name","hidden","visibility","advantage","disadvantage","advantage_state","bonus_dice","bonus_label","dc","ac","opposing_total","actor","actor_id","target","target_id","entity_id","entity_type","notes"],
    roll_group: ["campaign_id","session_id","scene_id","batch_id","request_id","label","name","rolls","roll_group","rolls_json","batch_rolls_json","hidden","visibility","actor","actor_id","entity_id","entity_type"],
    scene_state: ["campaign_id","session_id","scene_id","location_id","current_location","summary","player_safe_summary","dm_only_json","visibility","status","source_validation"]
  };
  const accepted = acceptedByRoute[targetRoute] || [];
  const keys = Object.keys(rawPayload || {});
  const unsupported = keys.filter(function(k) { return accepted.indexOf(k) < 0; });
  return {
    ok: true,
    would_write: false,
    target_route: targetRoute,
    accepted_fields: keys.filter(function(k) { return accepted.indexOf(k) >= 0; }),
    unsupported_fields: unsupported,
    inferred_aliases: inferPayloadAliases_(targetRoute, rawPayload),
    message: "Payload validation only; no Vault write performed."
  };
}

function inferPayloadAliases_(targetRoute, payload) {
  payload = payload || {};
  const aliases = {};
  if (targetRoute === "roll" || targetRoute === "dice_roll") {
    if (payload.expression && !payload.attack_expr && String(payload.roll_type || "").toLowerCase() === "attack") aliases.expression = "attack_expr";
    if (payload.expression && !payload.damage_expr && String(payload.roll_type || "").toLowerCase() === "damage") aliases.expression = "damage_expr";
    if (payload.advantage_state && !payload.advantage && !payload.disadvantage) aliases.advantage_state = "advantage/disadvantage flags";
    if (payload.entity_id && !payload.actor_id) aliases.entity_id = "actor_id metadata";
  }
  if (targetRoute === "scene_state" && payload.current_location && !payload.location_id) aliases.current_location = "location_id/current_location";
  return aliases;
}

function parseRollArray_(raw, fieldName) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string" && raw.trim()) {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.rolls)) return parsed.rolls;
  }
  if (raw && Array.isArray(raw.rolls)) return raw.rolls;
  throw new Error("Invalid " + fieldName + ": expected an array of roll packets or a JSON array string.");
}

function extractPrimaryTotal_(result) {
  if (!result) return "";
  if (defined_(result.total)) return result.total;
  if (result.attack_roll && defined_(result.attack_roll.total)) return result.attack_roll.total;
  if (result.roll && defined_(result.roll.total)) return result.roll.total;
  if (result.damage_roll && defined_(result.damage_roll.total)) return result.damage_roll.total;
  if (result.roll_log && defined_(result.roll_log.total)) return result.roll_log.total;
  return "";
}

function normalizeBonusDiceList_(roll) {
  const raw = roll.bonus_dice || roll.bonusDice || roll.bonus_die || "";
  let items = [];
  if (Array.isArray(raw)) {
    items = raw;
  } else if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      items = Array.isArray(parsed) ? parsed : [parsed];
    } catch (err) {
      items = raw.split(",").map(function(expr) { return { expr: expr.trim(), label: roll.bonus_label || "Bonus die" }; }).filter(function(x) { return x.expr; });
    }
  } else if (raw && typeof raw === "object") {
    items = [raw];
  }
  return items.map(function(item, index) {
    if (typeof item === "string") return { expr: item, label: (roll.bonus_label || ("Bonus die " + (index + 1))) };
    return {
      expr: item.expr || item.expression || item.dice || item.dice_expression || "",
      label: item.label || item.name || roll.bonus_label || ("Bonus die " + (index + 1)),
      source: item.source || ""
    };
  }).filter(function(item) { return item.expr; });
}

function resolveBonusDice_(roll, hidden, name) {
  const items = normalizeBonusDiceList_(roll);
  const components = [];
  let total = 0;
  items.forEach(function(item) {
    const result = resolveDiceRoll_(item.expr, {
      label: (item.label || "Bonus") + " for " + (name || "roll"),
      hidden: hidden
    });
    total += result.total;
    components.push({
      label: item.label || "Bonus",
      expression: result.expression,
      total: result.total,
      dice: result.dice,
      kept: result.kept,
      dropped: result.dropped,
      source: item.source || ""
    });
  });
  return { total: total, components: components };
}

function findRollByRequestId_(campaignId, requestId) {
  if (!requestId) return null;
  try {
    const result = readTable_(TABLES.ROLL_LOG, { campaign_id: campaignId, request_id: requestId, limit: 1 });
    return result.records && result.records.length ? result.records[0] : null;
  } catch (err) {
    return null;
  }
}

function rejectPrecomputedDiceInput_(roll) {
  roll = roll || {};
  if (truthy_(roll.precomputed)) {
    throw new Error("Rejected precomputed dice: route=roll/dice_roll must generate random dice in the Vault backend.");
  }
  const generatedBy = String(roll.generated_by || "").toLowerCase().trim();
  if (generatedBy && generatedBy !== "client_request" && generatedBy !== "user_request") {
    throw new Error("Rejected externally generated dice payload: generated_by must be omitted for Vault dice generation.");
  }
  const forbidden = [
    "total", "subtotal", "result", "roll_result", "rolls", "rolls_json",
    "kept", "dropped", "natural", "natural_roll", "d20",
    "hit", "critical", "automatic_miss", "success", "damage_total", "damage_roll"
  ];
  forbidden.forEach(function(field) {
    if (Object.prototype.hasOwnProperty.call(roll, field) && defined_(roll[field]) && String(roll[field]).trim() !== "") {
      throw new Error("Rejected precomputed dice field: " + field + ". Submit only expressions and target metadata.");
    }
  });
}

function assertDiceResultIntegrity_(resolved, primaryRoll, rollType) {
  if (!primaryRoll || !defined_(primaryRoll.total) || String(primaryRoll.total).trim() === "") {
    throw new Error("Dice roll failed integrity check: generated result total is blank.");
  }
  if (!isFinite(Number(primaryRoll.total))) {
    throw new Error("Dice roll failed integrity check: generated result total is not finite.");
  }
  const rollsJson = safeJson_(resolved || {});
  if (!rollsJson || rollsJson === "{}") {
    throw new Error("Dice roll failed integrity check: structured rolls_json is blank.");
  }
  if ((rollType === "attack") && (!resolved.attack_roll || !defined_(resolved.attack_roll.total))) {
    throw new Error("Attack roll failed integrity check: missing attack_roll.total.");
  }
  if ((rollType === "damage" || rollType === "healing") && (!resolved.roll || !defined_(resolved.roll.total))) {
    throw new Error("Damage/healing roll failed integrity check: missing roll.total.");
  }
}

function requireDiceLogIntegrity_(row) {
  if (!row || !defined_(row.total) || String(row.total).trim() === "") {
    throw new Error("Roll_Log integrity violation: total must be nonblank for ok:true dice writes.");
  }
  if (!isFinite(Number(row.total))) {
    throw new Error("Roll_Log integrity violation: total must be finite.");
  }
  if (!row.rolls_json || String(row.rolls_json).trim() === "" || String(row.rolls_json).trim() === "{}") {
    throw new Error("Roll_Log integrity violation: rolls_json must contain the generated dice structure.");
  }
}

function resolveDiceRoll_(expression, options) {
  options = options || {};
  const label = options.label || "";
  const hidden = bool_(options.hidden, false);
  const parsed = parseDiceExpression_(expression);
  const terms = parsed.terms.map(function(term) { return rollDiceTerm_(term); });
  let dice = [];
  let kept = [];
  let dropped = [];
  let total = parsed.modifier;
  terms.forEach(function(term) {
    dice = dice.concat(term.dice);
    kept = kept.concat(term.kept);
    dropped = dropped.concat(term.dropped);
    total += term.sign * term.subtotal;
  });
  const result = {
    expression: parsed.cleaned,
    dice: dice,
    kept: kept,
    dropped: dropped,
    modifier: parsed.modifier,
    total: total,
    hidden: hidden,
    label: label,
    terms: terms
  };
  result.report = hidden ? hiddenRollReport_(label) : visibleRollReport_(result);
  return result;
}

function resolveDiceCheck_(roll, hidden) {
  const name = roll.name || roll.label || "Check";
  const expression = roll.expression || roll.dice || roll.dice_expression;
  const base = resolveD20MaybeAdvantage_(expression, {
    label: name,
    hidden: hidden,
    advantage: roll.advantage,
    disadvantage: roll.disadvantage,
    advantage_state: roll.advantage_state
  });
  const bonus = resolveBonusDice_(roll, hidden, name);
  const finalTotal = base.total + bonus.total;
  const finalRoll = Object.assign({}, base, {
    base_total: base.total,
    bonus_total: bonus.total,
    bonus_dice: bonus.components,
    total: finalTotal
  });
  const target = defined_(roll.dc) ? Number(roll.dc) : (defined_(roll.opposing_total) ? Number(roll.opposing_total) : null);
  const success = target === null ? null : finalTotal >= target;
  const report = hidden ? hiddenRollReport_(name) : checkReport_(name, finalRoll, roll, success);
  return {
    type: String(roll.roll_type || roll.type || "check").toLowerCase(),
    name: name,
    roll: Object.assign({}, finalRoll, { report: report }),
    dc: defined_(roll.dc) ? Number(roll.dc) : null,
    opposing_total: defined_(roll.opposing_total) ? Number(roll.opposing_total) : null,
    target_type: roll.target_type || "",
    source_or_basis: roll.source_or_basis || "",
    consequence: roll.consequence || "",
    bonus_dice: bonus.components,
    bonus_total: bonus.total,
    success: success,
    report: report
  };
}


function resolveDiceAttack_(roll, hidden) {
  const name = roll.name || roll.label || "Attack";
  const attackExpr = roll.attack_expr || roll.expression || roll.dice || roll.dice_expression;
  const baseAttackRoll = resolveD20MaybeAdvantage_(attackExpr, {
    label: name + " attack",
    hidden: hidden,
    advantage: roll.advantage,
    disadvantage: roll.disadvantage,
    advantage_state: roll.advantage_state
  });
  const bonus = resolveBonusDice_(roll, hidden, name);
  const attackRoll = Object.assign({}, baseAttackRoll, {
    base_total: baseAttackRoll.total,
    bonus_total: bonus.total,
    bonus_dice: bonus.components,
    total: baseAttackRoll.total + bonus.total
  });
  const natural = baseAttackRoll.kept && baseAttackRoll.kept.length ? baseAttackRoll.kept[0] : baseAttackRoll.dice[0];
  const critical = natural === 20;
  const automaticMiss = natural === 1;
  let hit = null;
  if (defined_(roll.ac)) {
    const ac = Number(roll.ac);
    hit = automaticMiss ? false : (critical ? true : attackRoll.total >= ac);
  }
  let damageRoll = null;
  if (roll.damage_expr && hit) {
    const damageExpr = critical ? doubleDamageDice_(roll.damage_expr) : String(roll.damage_expr);
    damageRoll = resolveDiceRoll_(damageExpr, {
      label: name + " damage" + (critical ? " (critical dice doubled)" : ""),
      hidden: hidden
    });
  }
  const report = hidden ? hiddenRollReport_(name + " attack") : attackReport_(name, attackRoll, roll.ac, hit, critical, automaticMiss, damageRoll);
  return {
    type: "attack",
    name: name,
    attack_roll: Object.assign({}, attackRoll, { report: report }),
    ac: defined_(roll.ac) ? Number(roll.ac) : null,
    hit: hit,
    critical: critical,
    automatic_miss: automaticMiss,
    bonus_dice: bonus.components,
    bonus_total: bonus.total,
    damage_roll: damageRoll,
    report: report
  };
}


function resolveDiceDamage_(roll, hidden) {
  const name = roll.name || roll.label || "Damage";
  const result = resolveDiceRoll_(roll.expression || roll.damage_expr || roll.dice || roll.dice_expression, {
    label: name,
    hidden: hidden
  });
  return {
    type: String(roll.roll_type || roll.type || "damage").toLowerCase(),
    name: name,
    roll: result,
    report: result.report
  };
}

function resolveD20MaybeAdvantage_(expression, options) {
  options = options || {};
  const parsed = parseDiceExpression_(expression);
  if (parsed.terms.length !== 1 || parsed.terms[0].sides !== 20 || parsed.terms[0].count !== 1 || parsed.terms[0].keep_type) {
    throw new Error("Advantage/disadvantage checks and attacks require a simple d20 expression such as 1d20+5.");
  }
  let modifierText = parsed.modifier ? (parsed.modifier > 0 ? "+" + parsed.modifier : String(parsed.modifier)) : "+0";
  let expr = "1d20" + modifierText;
  const advState = normalizedAdvantageState_(options);
  if (advState === "advantage") expr = "2d20kh1" + modifierText;
  if (advState === "disadvantage") expr = "2d20kl1" + modifierText;
  const resolved = resolveDiceRoll_(expr, { label: options.label || "", hidden: bool_(options.hidden, false) });
  resolved.advantage_state = advState;
  return resolved;
}


function parseDiceExpression_(expression) {
  const cleaned = String(required_(expression, "expression")).replace(/\s+/g, "");
  if (!cleaned) throw new Error("Dice expression cannot be empty.");
  if (cleaned.length > DICE_MAX_EXPRESSION_CHARS) throw new Error("Dice expression exceeds safe limit of " + DICE_MAX_EXPRESSION_CHARS + " characters.");
  if (/(__proto__|prototype|constructor|system|fetch|urlfetch|eval|function|script|properties|secret|token|spreadsheet|app)/i.test(cleaned)) {
    throw new Error("Unsafe or non-dice token rejected in dice expression.");
  }

  const tokenRe = /([+-]?)(?:(\d*)d(\d+)(?:(kh|kl)(\d+))?|(\d+))/ig;
  let pos = 0;
  let first = true;
  let terms = [];
  let modifier = 0;
  let match;
  while (pos < cleaned.length) {
    tokenRe.lastIndex = pos;
    match = tokenRe.exec(cleaned);
    if (!match || match.index !== pos) {
      throw new Error("Unsupported dice expression: " + expression + ". Use forms like 1d20+5, 2d6+3, 4d6kh3, d20, or 1d6+2d6+3.");
    }
    const signText = match[1] || "";
    if (!first && signText === "") {
      throw new Error("Unsupported dice expression: " + expression + ". Missing operator before " + cleaned.slice(pos) + ".");
    }
    const sign = signText === "-" ? -1 : 1;
    if (defined_(match[6]) && match[6] !== "") {
      modifier += sign * Number(match[6]);
    } else {
      const count = Number(match[2] || 1);
      const sides = Number(match[3]);
      const keepType = match[4] || "";
      const keepCount = match[5] ? Number(match[5]) : null;
      validateDiceTerm_(count, sides, keepCount);
      terms.push({
        expression: cleaned.slice(pos, tokenRe.lastIndex),
        sign: sign,
        count: count,
        sides: sides,
        keep_type: keepType,
        keep_count: keepCount
      });
      if (terms.length > DICE_MAX_TERMS) throw new Error("Dice expression exceeds safe limit of " + DICE_MAX_TERMS + " dice terms.");
    }
    pos = tokenRe.lastIndex;
    first = false;
  }
  if (!terms.length) throw new Error("Dice expression must include at least one dice term.");
  return { cleaned: cleaned, terms: terms, modifier: modifier };
}

function validateDiceTerm_(count, sides, keepCount) {
  if (count <= 0) throw new Error("Dice count must be positive.");
  if (count > DICE_MAX_DICE_PER_TERM) throw new Error("Dice count exceeds safe limit of " + DICE_MAX_DICE_PER_TERM + " per term.");
  if (sides <= 0) throw new Error("Dice sides must be positive.");
  if (sides > DICE_MAX_SIDES) throw new Error("Dice sides exceed safe limit of d" + DICE_MAX_SIDES + ".");
  if (keepCount !== null && (keepCount <= 0 || keepCount > count)) throw new Error("Keep count must be between 1 and the number of dice.");
}

function rollDiceTerm_(term) {
  const dice = [];
  for (let i = 0; i < term.count; i++) {
    dice.push(Math.floor(Math.random() * term.sides) + 1);
  }
  let kept = dice.slice();
  let dropped = [];
  if (term.keep_type) {
    const sorted = dice.slice().sort(function(a, b) {
      return term.keep_type.toLowerCase() === "kh" ? b - a : a - b;
    });
    kept = sorted.slice(0, term.keep_count);
    dropped = sorted.slice(term.keep_count);
  }
  return {
    expression: term.expression,
    sign: term.sign,
    count: term.count,
    sides: term.sides,
    dice: dice,
    kept: kept,
    dropped: dropped,
    subtotal: kept.reduce(function(sum, value) { return sum + value; }, 0),
    keep_type: term.keep_type || null,
    keep_count: term.keep_count || null
  };
}

function doubleDamageDice_(expression) {
  const parsed = parseDiceExpression_(expression);
  const pieces = parsed.terms.map(function(term, idx) {
    const sign = term.sign < 0 ? "-" : (idx > 0 ? "+" : "");
    let piece = sign + String(term.count * 2) + "d" + String(term.sides);
    if (term.keep_type && term.keep_count) piece += term.keep_type + String(term.keep_count * 2);
    return piece;
  });
  if (parsed.modifier) pieces.push(parsed.modifier > 0 ? "+" + parsed.modifier : String(parsed.modifier));
  return pieces.join("");
}

function advantageState_(advantage, disadvantage) {
  return normalizedAdvantageState_({ advantage: advantage, disadvantage: disadvantage });
}

function normalizedAdvantageState_(rollOrOptions) {
  const raw = String((rollOrOptions && (rollOrOptions.advantage_state || rollOrOptions.advantageState)) || "").toLowerCase().trim();
  if (raw === "advantage" || raw === "adv" || raw === "with_advantage") return "advantage";
  if (raw === "disadvantage" || raw === "dis" || raw === "with_disadvantage") return "disadvantage";
  if (raw === "normal" || raw === "flat" || raw === "none") return "normal";
  const adv = bool_(rollOrOptions && rollOrOptions.advantage, false);
  const dis = bool_(rollOrOptions && rollOrOptions.disadvantage, false);
  if (adv && dis) return "normal";
  if (adv) return "advantage";
  if (dis) return "disadvantage";
  return "normal";
}

function advantageStateFromRoll_(roll) {
  return normalizedAdvantageState_(roll || {});
}


function visibleRollReport_(result) {
  const label = result.label ? result.label + ": " : "";
  return label + result.expression + " => " + result.total + " (dice " + JSON.stringify(result.dice) + ", kept " + JSON.stringify(result.kept) + (result.modifier ? ", modifier " + result.modifier : "") + ")";
}

function hiddenRollReport_(label) {
  return (label ? label + ": " : "") + "hidden result recorded privately.";
}

function checkReport_(name, result, roll, success) {
  const lines = [visibleRollReport_(result)];
  if (defined_(roll.dc)) lines.push("DC: " + roll.dc);
  if (defined_(roll.opposing_total)) lines.push("Opposing total: " + roll.opposing_total);
  if (roll.target_type) lines.push("Target type: " + roll.target_type);
  if (roll.source_or_basis) lines.push("Source/Basis: " + roll.source_or_basis);
  if (roll.consequence) lines.push("Consequence: " + roll.consequence);
  if (success !== null) lines.push("Result: " + (success ? "Success" : "Failure"));
  return lines.join("\n");
}

function attackReport_(name, attackRoll, ac, hit, critical, automaticMiss, damageRoll) {
  const lines = [visibleRollReport_(attackRoll)];
  if (defined_(ac)) lines.push("Target AC: " + ac);
  if (automaticMiss) lines.push("Result: Natural 1 — automatic miss");
  else if (critical) lines.push("Result: Natural 20 — critical hit");
  else if (hit !== null) lines.push("Result: " + (hit ? "Hit" : "Miss"));
  if (damageRoll) {
    lines.push("");
    lines.push(visibleRollReport_(damageRoll));
  }
  return lines.join("\n");
}


function writeRoll_(roll) {
  const campaignId = required_(roll.campaign_id, "campaign_id");
  const row = {
    timestamp: now_(),
    campaign_id: campaignId,
    session_id: roll.session_id || "",
    scene_id: roll.scene_id || "",
    actor: roll.actor || "",
    label: roll.label || "",
    expression: roll.expression || "",
    roll_type: roll.roll_type || "",
    total: defined_(roll.total) ? roll.total : "",
    rolls_json: safeJson_(roll.rolls || roll.rolls_json || {}),
    dc: defined_(roll.dc) ? roll.dc : "",
    ac: defined_(roll.ac) ? roll.ac : "",
    advantage_state: roll.advantage_state || "",
    success: defined_(roll.success) ? roll.success : "",
    visibility: roll.visibility || "mixed",
    notes: roll.notes || "",
    request_id: roll.request_id || "",
    batch_id: roll.batch_id || "",
    roll_id: roll.roll_id || "",
    actor_id: roll.actor_id || "",
    target: roll.target || "",
    target_id: roll.target_id || "",
    entity_id: roll.entity_id || "",
    entity_type: roll.entity_type || "",
    roll_group_json: safeJson_(roll.roll_group || roll.roll_group_json || {})
  };
  requireDiceLogIntegrity_(row);
  appendRowObject_(TABLES.ROLL_LOG, row);
  return {
    written: TABLES.ROLL_LOG,
    label: row.label,
    total: row.total,
    request_id: row.request_id,
    batch_id: row.batch_id,
    roll_id: row.roll_id,
    actor_id: row.actor_id,
    target_id: row.target_id,
    rolls_json_nonblank: true,
    visibility: row.visibility
  };
}


function writeXpEvent_(event) {
  event = event || {};
  event.campaign_id = required_(event.campaign_id, "campaign_id");
  const now = now_();
  const xpEventId = event.xp_event_id || event.event_id || ("XP_" + shortId_());
  const row = {
    xp_event_id: xpEventId,
    campaign_id: event.campaign_id,
    session_id: event.session_id || "",
    scene_id: event.scene_id || "",
    award_type: event.award_type || event.type || "sandbox_award",
    achievement_summary: event.achievement_summary || event.summary || "",
    source_context: event.source_context || "",
    resolution_state: event.resolution_state || "",
    obstacle_id: event.obstacle_id || "",
    milestone_id: event.milestone_id || "",
    story_award_key: event.story_award_key || "",
    difficulty_equivalent: event.difficulty_equivalent || "",
    base_xp: defined_(event.base_xp) ? event.base_xp : "",
    adjustments_json: safeJson_(event.adjustments || event.adjustments_json || {}),
    final_xp: defined_(event.final_xp) ? event.final_xp : (defined_(event.xp) ? event.xp : ""),
    recipients_json: safeJson_(event.recipients || event.recipients_json || []),
    excluded_members_json: safeJson_(event.excluded_members || event.excluded_members_json || []),
    recipient_set_hash: event.recipient_set_hash || "",
    duplicate_check_hash: event.duplicate_check_hash || "",
    provisional_status: event.provisional_status || "",
    reasoning_json: safeJson_(event.reasoning || event.reasoning_json || {}),
    player_safe_summary: event.player_safe_summary || "",
    dm_only_notes: event.dm_only_notes || event.dm_only || "",
    related_clock_ids_json: safeJson_(event.related_clock_ids || event.related_clock_ids_json || []),
    related_faction_ids_json: safeJson_(event.related_faction_ids || event.related_faction_ids_json || []),
    related_quest_ids_json: safeJson_(event.related_quest_ids || event.related_quest_ids_json || []),
    level_up_triggered: String(event.level_up_triggered || false),
    created_at: event.created_at || now
  };
  return upsertByKeys_(TABLES.XP_LEDGER, ["xp_event_id"], row);
}


function applyStatePatchIfPresent_(event) {
  if (!event.state_patch) return null;
  const existing = findLatestByCampaign_(TABLES.CURRENT_STATE, event.campaign_id);
  let existingState = {};
  if (existing && existing.state_json) {
    existingState = parseJsonCell_(existing.state_json, {});
  }
  const merged = deepMerge_(existingState, event.state_patch);
  merged.campaign_id = event.campaign_id;
  merged.session_id = event.session_id || merged.session_id || "";
  merged.active_scene = event.active_scene || merged.active_scene || "";
  merged.current_location = event.current_location || merged.current_location || "";
  return writeCurrentState_({
    campaign_id: event.campaign_id,
    session_id: merged.session_id,
    active_scene: merged.active_scene,
    current_location: merged.current_location,
    state: merged
  });
}

function applyLedgerUpdates_(event) {
  const updates = event.ledger_updates || {};
  asArray_(updates.entities).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertEntity_(item); });
  asArray_(updates.quests).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertQuest_(item); });
  asArray_(updates.clocks).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertClock_(item); });
  asArray_(updates.locations).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertLocation_(item); });
  asArray_(updates.inventory).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; item.session_id = item.session_id || event.session_id || ""; writeInventory_(item); });
  asArray_(updates.relationships).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertRelationship_(item); });
  asArray_(updates.rulings).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; writeRuling_(item); });
  asArray_(updates.secrets).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertSecret_(item); });
  asArray_(updates.character_state).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertCharacterState_(item); });
  asArray_(updates.character_resources).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertCharacterResource_(item); });
  asArray_(updates.character_conditions).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertCharacterCondition_(item); });
  asArray_(updates.character_spellcasting).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertCharacterSpellcasting_(item); });
  asArray_(updates.active_effects).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertActiveEffect_(item); });
  asArray_(updates.companions).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertCompanionState_(item); });
  asArray_(updates.party_status).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertPartyStatus_(item); });
  asArray_(updates.sheet_sync_issues).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertSheetSyncIssue_(item); });
  asArray_(updates.standing_orders).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertStandingOrder_(item); });
  asArray_(updates.rest_events).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; item.session_id = item.session_id || event.session_id || ""; writeRestEvent_(item); });
  asArray_(updates.scene_state).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertSceneState_(item); });
  asArray_(updates.known_map).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertKnownMap_(item); });
  asArray_(updates.inventory_items).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; upsertInventoryItem_(item); });
  asArray_(updates.currency).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; item.session_id = item.session_id || event.session_id || ""; writeCurrency_(item); });
  asArray_(updates.attunement).forEach(function(item) { item.campaign_id = item.campaign_id || event.campaign_id; item.session_id = item.session_id || event.session_id || ""; writeAttunement_(item); });
}

function upsertEntity_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.entity_id = item.entity_id || slug_(item.name || item.entity_type || "entity");
  const row = {
    campaign_id: item.campaign_id,
    entity_id: item.entity_id,
    name: item.name || "",
    entity_type: item.entity_type || "",
    visibility: item.visibility || "mixed",
    status: item.status || item.entity_status || item.new_status || "",
    prior_status: item.prior_status || "",
    status_conflict_flag: defined_(item.status_conflict_flag) ? item.status_conflict_flag : "",
    status_resolution_json: safeJson_(item.status_resolution || item.status_resolution_json || {}),
    last_verified_scene_id: item.last_verified_scene_id || item.scene_id || "",
    location: item.location || "",
    attitude: item.attitude || "",
    motivation: item.motivation || "",
    known_to_players: defined_(item.known_to_players) ? item.known_to_players : "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_(),
    summary: item.summary || item.player_safe_summary || "",
    derived_ac_json: safeJson_(item.derived_ac || item.derived_ac_json || {}),
    attacks_json: safeJson_(item.attacks || item.attacks_json || {}),
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    inventory_summary_json: safeJson_(item.inventory_summary || item.inventory_summary_json || {})
  };
  return upsertByKeys_(TABLES.ENTITY_INDEX, ["campaign_id", "entity_id"], row);
}

function upsertQuest_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.quest_id = item.quest_id || item.target_id || slug_(item.title || "quest");
  const row = {
    campaign_id: item.campaign_id,
    quest_id: item.quest_id,
    title: item.title || "",
    status: item.status || "active",
    visibility: item.visibility || "player_safe",
    summary: item.summary || "",
    current_step: item.current_step || "",
    stakes: item.stakes || "",
    related_entities_json: safeJson_(item.related_entities || item.related_entities_json || []),
    rewards_json: safeJson_(item.rewards || item.rewards_json || []),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.QUEST_LOG, ["campaign_id", "quest_id"], row);
}

function upsertClock_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.clock_id = item.clock_id || item.target_id || slug_(item.name || "clock");
  const row = {
    campaign_id: item.campaign_id,
    clock_id: item.clock_id,
    name: item.name || "",
    status: item.status || "active",
    visibility: item.visibility || "dm_only",
    value: defined_(item.current_value) ? item.current_value : (defined_(item.value) ? item.value : ""),
    max_value: defined_(item.max_value) ? item.max_value : "",
    trigger: item.trigger || "",
    summary: item.summary || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.CLOCK_LOG, ["campaign_id", "clock_id"], row);
}

function upsertLocation_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.location_id = item.location_id || slug_(item.name || "location");
  const row = {
    campaign_id: item.campaign_id,
    location_id: item.location_id,
    name: item.name || item.location_name || item.title || item.summary || "",
    parent_location: item.parent_location || item.parent_id || "",
    location_type: item.location_type || item.type || "",
    visibility: item.visibility || "mixed",
    discovered: defined_(item.discovered) ? item.discovered : "",
    keyed_state_json: safeJson_(item.keyed_state || item.keyed_state_json || {}),
    exits_json: safeJson_(item.exits || item.exits_json || []),
    hazards_json: safeJson_(item.hazards || item.hazards_json || []),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.LOCATION_INDEX, ["campaign_id", "location_id"], row);
}

function writeInventory_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    item_id: item.item_id || slug_(item.item_name || item.name || "item"),
    item_name: item.item_name || item.name || "",
    owner: item.owner || "",
    change_type: item.change_type || "",
    quantity: defined_(item.quantity) ? item.quantity : "",
    rarity: item.rarity || "",
    value: defined_(item.value) ? item.value : "",
    visibility: item.visibility || "player_safe",
    notes: item.notes || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {})
  };
  appendRowObject_(TABLES.INVENTORY_LEDGER, row);
  return { written: TABLES.INVENTORY_LEDGER, item_name: row.item_name };
}

function upsertRelationship_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const relationshipId = item.relationship_id || item.beat_id || slug_((item.source_entity || "source") + "-" + (item.target_entity || "target"));
  const now = now_();
  const beatSummary = item.beat_summary || item.summary || item.player_safe_summary || item.event_summary || "";
  const relationshipDelta = defined_(item.relationship_delta_json) ? item.relationship_delta_json :
    (defined_(item.relationship_delta) ? item.relationship_delta : {});
  const relationshipChanges = defined_(item.relationship_changes_json) ? item.relationship_changes_json :
    (defined_(item.relationship_changes) ? item.relationship_changes : {});
  const playerSafePayload = deepMerge_(
    parseJsonCell_(item.player_safe_json || item.player_safe || {}, {}),
    {
      beat_summary: beatSummary,
      relationship_delta_json: parseJsonCell_(safeJson_(relationshipDelta), relationshipDelta || {}),
      relationship_changes_json: parseJsonCell_(safeJson_(relationshipChanges), relationshipChanges || {}),
      trust_delta: defined_(item.trust_delta) ? item.trust_delta : "",
      fear_delta: defined_(item.fear_delta) ? item.fear_delta : "",
      obligation_delta: defined_(item.obligation_delta) ? item.obligation_delta : "",
      beat_type: item.beat_type || item.type || ""
    }
  );
  const row = {
    campaign_id: item.campaign_id,
    relationship_id: relationshipId,
    source_entity: item.source_entity || "",
    target_entity: item.target_entity || "",
    attitude: item.attitude || "",
    trust: defined_(item.trust) ? item.trust : "",
    leverage: item.leverage || "",
    promises_json: safeJson_(item.promises || item.promises_json || []),
    grudges_json: safeJson_(item.grudges || item.grudges_json || []),
    visibility: item.visibility || "mixed",
    player_safe_json: safeJson_(playerSafePayload),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now,
    trust_delta: defined_(item.trust_delta) ? item.trust_delta : "",
    fear_delta: defined_(item.fear_delta) ? item.fear_delta : "",
    obligation_delta: defined_(item.obligation_delta) ? item.obligation_delta : "",
    beat_type: item.beat_type || item.type || "",
    beat_summary: beatSummary,
    relationship_delta_json: safeJson_(relationshipDelta),
    relationship_changes_json: safeJson_(relationshipChanges),
    affected_entities_json: safeJson_(item.affected_entities || item.affected_entities_json || []),
    affected_factions_json: safeJson_(item.affected_factions || item.affected_factions_json || []),
    player_safe_summary: item.player_safe_summary || beatSummary,
    no_affected_social_targets_reason: item.no_affected_social_targets_reason || ""
  };
  return upsertByKeys_(TABLES.RELATIONSHIP_LEDGER, ["campaign_id", "relationship_id"], row);
}

function writeRuling_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const resolvedTopic = item.topic || item.label || item.name || item.summary || item.decision || "";
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    ruling_id: item.ruling_id || item.target_id || slug_(resolvedTopic || "ruling"),
    topic: resolvedTopic,
    source_basis: item.source_basis || "",
    decision: item.decision || "",
    scope: item.scope || "campaign",
    visibility: item.visibility || "player_safe",
    notes: item.notes || ""
  };
  appendRowObject_(TABLES.RULES_RULINGS_LEDGER, row);
  return { written: TABLES.RULES_RULINGS_LEDGER, topic: row.topic };
}

function upsertSecret_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.secret_id = item.secret_id || item.target_id || item.status_id || slug_(item.category || item.summary || "secret");
  const row = {
    campaign_id: item.campaign_id,
    secret_id: item.secret_id,
    category: item.category || "",
    summary: item.summary || "",
    truth_json: safeJson_(item.truth || item.truth_json || {}),
    related_entities_json: safeJson_(item.related_entities || item.related_entities_json || []),
    active: defined_(item.active) ? item.active : true,
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.SECRETS_DM_ONLY, ["campaign_id", "secret_id"], row);
}


function upsertCharacterState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.character_id = required_(item.character_id || item.character_name || item.name, "character_id");
  const resourcesPacket = parseJsonCell_(safeJson_(item.resources || item.resources_json || {}), {});
  const sheetPacket = parseJsonCell_(safeJson_(item.sheet || item.sheet_json || item.character_sheet || {}), {});
  const row = {
    campaign_id: item.campaign_id,
    character_id: item.character_id,
    character_name: item.character_name || item.name || "",
    current_hp: defined_(item.current_hp) ? item.current_hp : (defined_(resourcesPacket.current_hp) ? resourcesPacket.current_hp : (defined_(resourcesPacket.hp_current) ? resourcesPacket.hp_current : (defined_(sheetPacket.current_hp) ? sheetPacket.current_hp : ""))),
    temp_hp: defined_(item.temp_hp) ? item.temp_hp : "",
    max_hp: defined_(item.max_hp) ? item.max_hp : (defined_(resourcesPacket.max_hp) ? resourcesPacket.max_hp : (defined_(resourcesPacket.hp_max) ? resourcesPacket.hp_max : (defined_(sheetPacket.max_hp) ? sheetPacket.max_hp : ""))),
    hit_dice_json: safeJson_(item.hit_dice || item.hit_dice_json || {}),
    death_saves_json: safeJson_(item.death_saves || item.death_saves_json || {}),
    exhaustion: defined_(item.exhaustion) ? item.exhaustion : "",
    armor_class: defined_(item.armor_class) ? item.armor_class : "",
    passive_scores_json: safeJson_(item.passive_scores || item.passive_scores_json || item.passives || {}),
    saving_throws_json: safeJson_(item.saving_throws || item.saving_throws_json || item.saves || {}),
    skills_json: safeJson_(item.skills || item.skills_json || {}),
    status: item.status || "active",
    sheet_confidence: item.sheet_confidence || "provisional",
    last_verified_source: item.last_verified_source || "",
    provisional_json: safeJson_(item.provisional || item.provisional_json || {}),
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_(),
    summary: item.summary || item.player_safe_summary || "",
    derived_ac_json: safeJson_(item.derived_ac || item.derived_ac_json || {}),
    attacks_json: safeJson_(item.attacks || item.attacks_json || {}),
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    inventory_summary_json: safeJson_(item.inventory_summary || item.inventory_summary_json || {})
  };
  return upsertByKeys_(TABLES.CHARACTER_STATE, ["campaign_id", "character_id"], row);
}

function upsertCharacterResource_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.character_id = required_(item.character_id || item.character_name || item.name, "character_id");
  const resourceName = item.resource_name || item.resource_label || item.label || item.name || "resource";
  item.resource_id = item.resource_id || slug_(item.character_id + "-" + resourceName);
  const row = {
    campaign_id: item.campaign_id,
    character_id: item.character_id,
    resource_id: item.resource_id,
    resource_name: resourceName,
    current_value: defined_(item.current_value) ? item.current_value : "",
    max_value: defined_(item.max_value) ? item.max_value : "",
    reset_on: item.reset_on || "",
    source_feature: item.source_feature || item.source || item.source_context || "",
    charges_json: safeJson_(item.charges || item.charges_json || {}),
    provisional: defined_(item.provisional) ? item.provisional : "",
    updated_at: now_(),
    resource_label: item.resource_label || item.label || resourceName
  };
  const result = upsertByKeys_(TABLES.CHARACTER_RESOURCES, ["campaign_id", "character_id", "resource_id"], row);
  if (isHpResource_(row) && Number(row.current_value) > 0) {
    result.reconciled_conditions = reconcileHpConditionContradictions_(row.campaign_id, row.character_id);
  }
  return result;
}

function isHpResource_(row) {
  const text = String((row && (row.resource_id || row.resource_name || row.resource_label)) || "").toLowerCase();
  if (!text) return false;
  if (text.indexOf("hit die") >= 0 || text.indexOf("hit_die") >= 0 || text.indexOf("hit-die") >= 0) return false;
  return text === "hp" || text.endsWith("_hp") || text.endsWith("-hp") || text.indexOf("hit points") >= 0 || text.indexOf("health") >= 0 || /\bhp\b/.test(text);
}

function getPositiveCurrentHp_(campaignId, characterId) {
  setupCampaignVault();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, TABLES.CHARACTER_RESOURCES);
  const headers = ensureHeaders_(sheet, HEADERS[TABLES.CHARACTER_RESOURCES]);
  const values = sheet.getDataRange().getValues();
  const campaignIdx = headers.indexOf("campaign_id");
  const characterIdx = headers.indexOf("character_id");
  let best = null;
  for (let r = 1; r < values.length; r++) {
    const row = rowToObject_(headers, values[r]);
    if (campaignIdx >= 0 && String(values[r][campaignIdx]) !== String(campaignId)) continue;
    if (characterIdx >= 0 && String(values[r][characterIdx]) !== String(characterId)) continue;
    if (!isHpResource_(row)) continue;
    const current = Number(row.current_value);
    if (isNaN(current)) continue;
    if (best === null || String(row.resource_id || "").toLowerCase().endsWith("_hp") || String(row.resource_id || "").toLowerCase().endsWith("-hp")) {
      best = current;
    }
  }
  return best;
}

function isUnconsciousConditionRow_(row) {
  const text = String((row && (row.condition_id || row.condition_name || row.condition || row.notes)) || "").toLowerCase();
  return text.indexOf("unconscious") >= 0 || text.indexOf("0 hp") >= 0 || text.indexOf("zero hp") >= 0;
}

function conditionRowIsActive_(row) {
  if (!row) return false;
  if (isInactiveStatus_(row.status)) return false;
  if (String(row.active).toLowerCase() === "false") return false;
  return true;
}

function reconcileHpConditionContradictions_(campaignId, characterId) {
  const hp = getPositiveCurrentHp_(campaignId, characterId);
  if (!(Number(hp) > 0)) return { checked: true, changed: 0, reason: "hp_not_positive_or_unknown" };

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, TABLES.CHARACTER_CONDITIONS);
  const headers = ensureHeaders_(sheet, HEADERS[TABLES.CHARACTER_CONDITIONS]);
  const values = sheet.getDataRange().getValues();
  const now = now_();
  const idx = {};
  headers.forEach(function(h, i) { idx[h] = i; });

  let changed = 0;
  for (let r = 1; r < values.length; r++) {
    const row = rowToObject_(headers, values[r]);
    if (String(row.campaign_id) !== String(campaignId)) continue;
    if (String(row.character_id) !== String(characterId)) continue;
    if (!conditionRowIsActive_(row)) continue;
    if (!isUnconsciousConditionRow_(row)) continue;

    const sheetRow = r + 1;
    if (idx.status >= 0) sheet.getRange(sheetRow, idx.status + 1).setValue("reconciled");
    if (idx.active >= 0) sheet.getRange(sheetRow, idx.active + 1).setValue(false);
    if (idx.ended_at >= 0) sheet.getRange(sheetRow, idx.ended_at + 1).setValue(row.ended_at || now);
    if (idx.end_reason >= 0) sheet.getRange(sheetRow, idx.end_reason + 1).setValue(row.end_reason || "Auto-reconciled: HP resource is above 0.");
    if (idx.updated_at >= 0) sheet.getRange(sheetRow, idx.updated_at + 1).setValue(now);
    changed++;
  }
  return { checked: true, changed: changed, reason: "hp_positive_unconscious_reconciliation", hp: hp };
}


function normalizeLifecycleStatus_(status) {
  const s = String(status || "active").toLowerCase();
  if (["ended", "cleared", "resolved", "inactive", "removed", "superseded", "reconciled", "closed"].indexOf(s) >= 0) return s;
  return s || "active";
}

function isInactiveStatus_(status) {
  const s = String(status || "").toLowerCase();
  return ["ended", "cleared", "resolved", "inactive", "removed", "superseded", "reconciled", "closed"].indexOf(s) >= 0;
}

function upsertCharacterCondition_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.character_id = required_(item.character_id || item.target_id || item.character_name || "party", "character_id");
  const conditionName = item.condition_name || item.condition || item.name || "condition";
  item.condition_id = item.condition_id || slug_(item.character_id + "-" + conditionName);
  const requestedStatus = item.status || (defined_(item.active) && !bool_(item.active, true) ? "ended" : "active");
  const normalizedStatus = normalizeLifecycleStatus_(requestedStatus);
  const existing = findFirstByKeys_(TABLES.CHARACTER_CONDITIONS, {
    campaign_id: item.campaign_id,
    character_id: item.character_id,
    condition_id: item.condition_id
  }) || {};
  const inactive = isInactiveStatus_(normalizedStatus);
  const row = {
    campaign_id: item.campaign_id,
    character_id: item.character_id,
    condition_id: item.condition_id,
    condition_name: conditionName || existing.condition_name || "condition",
    status: normalizedStatus,
    source: item.source || item.source_context || item.source_feature || existing.source || "",
    started_at: item.started_at || existing.started_at || now_(),
    ends_at: item.ends_at || item.ended_at || existing.ends_at || "",
    notes: item.notes || existing.notes || "",
    visibility: item.visibility || existing.visibility || "player_safe",
    updated_at: now_(),
    ended_at: item.ended_at || item.ends_at || (inactive ? (existing.ended_at || now_()) : ""),
    end_reason: item.end_reason || item.reason || existing.end_reason || "",
    active: !inactive
  };
  return upsertByKeys_(TABLES.CHARACTER_CONDITIONS, ["campaign_id", "character_id", "condition_id"], row);
}

function upsertCharacterSpellcasting_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.character_id = required_(item.character_id || item.character_name || item.name, "character_id");
  item.spellcasting_id = item.spellcasting_id || slug_(item.character_id + "-spellcasting");
  const row = {
    campaign_id: item.campaign_id,
    character_id: item.character_id,
    spellcasting_id: item.spellcasting_id,
    slots_json: safeJson_(item.slots || item.slots_json || {}),
    pact_slots_json: safeJson_(item.pact_slots || item.pact_slots_json || {}),
    prepared_spells_json: safeJson_(item.prepared_spells || item.prepared_spells_json || []),
    known_spells_json: safeJson_(item.known_spells || item.known_spells_json || []),
    spellcasting_ability: item.spellcasting_ability || "",
    concentration_json: safeJson_(item.concentration || item.concentration_json || {}),
    ritual_notes: item.ritual_notes || "",
    provisional: defined_(item.provisional) ? item.provisional : "",
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.CHARACTER_SPELLCASTING, ["campaign_id", "character_id", "spellcasting_id"], row);
}

function upsertActiveEffect_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.target_id = required_(item.target_id || item.character_id || item.companion_id || "party", "target_id");
  const effectName = item.effect_name || item.name || "effect";
  item.effect_id = item.effect_id || slug_(item.target_id + "-" + effectName);
  const row = {
    campaign_id: item.campaign_id,
    target_id: item.target_id,
    effect_id: item.effect_id,
    effect_name: effectName,
    source: item.source || "",
    status: normalizeLifecycleStatus_(item.status || (defined_(item.active) && !bool_(item.active, true) ? "ended" : "active")),
    duration: item.duration || "",
    concentration: defined_(item.concentration) ? item.concentration : "",
    mechanical_json: safeJson_(item.mechanical || item.mechanical_json || {}),
    visibility: item.visibility || "mixed",
    updated_at: now_(),
    active: !isInactiveStatus_(item.status || (defined_(item.active) && !bool_(item.active, true) ? "ended" : "active"))
  };
  return upsertByKeys_(TABLES.CHARACTER_ACTIVE_EFFECTS, ["campaign_id", "target_id", "effect_id"], row);
}

function upsertCompanionState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.companion_id = required_(item.companion_id || item.companion_name || item.name, "companion_id");
  const resourcesPacket = parseJsonCell_(safeJson_(item.resources || item.resources_json || {}), {});
  const sheetPacket = parseJsonCell_(safeJson_(item.sheet || item.sheet_json || item.character_sheet || {}), {});
  const row = {
    campaign_id: item.campaign_id,
    companion_id: item.companion_id,
    companion_name: item.companion_name || item.name || "",
    status: item.status || "active",
    party_member_category: item.party_member_category || "full_companion",
    sheet_character_id: item.sheet_character_id || "",
    level: defined_(item.level) ? item.level : (defined_(resourcesPacket.level) ? resourcesPacket.level : (defined_(sheetPacket.level) ? sheetPacket.level : "")),
    xp: defined_(item.xp) ? item.xp : "",
    milestone_status: item.milestone_status || "",
    advancement_status: item.advancement_status || "",
    chosen_features_json: safeJson_(item.chosen_features || item.chosen_features_json || {}),
    hp_method: item.hp_method || "",
    advancement_rationale: item.advancement_rationale || "",
    player_advice_considered: item.player_advice_considered || "",
    current_hp: defined_(item.current_hp) ? item.current_hp : "",
    temp_hp: defined_(item.temp_hp) ? item.temp_hp : "",
    max_hp: defined_(item.max_hp) ? item.max_hp : "",
    conditions_json: safeJson_(item.conditions || item.conditions_json || []),
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    spellcasting_json: safeJson_(item.spellcasting || item.spellcasting_json || {}),
    inventory_json: safeJson_(item.inventory || item.inventory_json || []),
    currency_json: safeJson_(item.currency || item.currency_json || {}),
    attunement_json: safeJson_(item.attunement || item.attunement_json || []),
    attitude: item.attitude || "",
    role: item.role || resourcesPacket.role || sheetPacket.role || "",
    control_mode: item.control_mode || "engine_autonomous",
    advancement_mode: item.advancement_mode || "",
    risk_tolerance: item.risk_tolerance || "",
    tactical_preferences_json: safeJson_(item.tactical_preferences || item.tactical_preferences_json || {}),
    recruitment_status: item.recruitment_status || item.status || "active",
    autonomy_json: safeJson_(item.autonomy || item.autonomy_json || {}),
    moral_boundaries_json: safeJson_(item.moral_boundaries || item.moral_boundaries_json || []),
    refusal_triggers_json: safeJson_(item.refusal_triggers || item.refusal_triggers_json || []),
    loyalty_trigger: item.loyalty_trigger || "",
    departure_trigger: item.departure_trigger || "",
    level_up_notes_json: safeJson_(item.level_up_notes || item.level_up_notes_json || {}),
    companion_advancement_json: safeJson_(item.companion_advancement || item.companion_advancement_json || {}),
    last_autonomy_beat_json: safeJson_(item.last_autonomy_beat || item.last_autonomy_beat_json || {}),
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.COMPANION_STATE, ["campaign_id", "companion_id"], row);
}

function upsertPartyStatus_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.status_id = item.status_id || item.party_status_id || item.party_id || item.target_id || item.subject_id || "current";
  const row = {
    campaign_id: item.campaign_id,
    status_id: item.status_id,
    scene_id: item.scene_id || "",
    location: item.location || "",
    party_condition: item.party_condition || "",
    party_profile: item.party_profile || "",
    primary_pc_id: item.primary_pc_id || "",
    companion_mode: item.companion_mode || "",
    recruit_later: defined_(item.recruit_later) ? item.recruit_later : "",
    full_companion_ids_json: safeJson_(item.full_companion_ids || item.full_companion_ids_json || []),
    sidekick_ids_json: safeJson_(item.sidekick_ids || item.sidekick_ids_json || []),
    temporary_ally_ids_json: safeJson_(item.temporary_ally_ids || item.temporary_ally_ids_json || []),
    difficulty_policy_json: safeJson_(item.difficulty_policy || item.difficulty_policy_json || {}),
    roster_fidelity_policy_json: safeJson_(item.roster_fidelity_policy || item.roster_fidelity_policy_json || {}),
    solo_risk_warnings_json: safeJson_(item.solo_risk_warnings || item.solo_risk_warnings_json || []),
    party_level_json: safeJson_(item.party_level || item.party_level_json || {}),
    level_up_policy_json: safeJson_(item.level_up_policy || item.level_up_policy_json || {}),
    party_pouch_json: safeJson_(item.party_pouch || item.party_pouch_json || {}),
    party_ledger_policy_json: safeJson_(item.party_ledger_policy || item.party_ledger_policy_json || {}),
    coin_weight_policy: item.coin_weight_policy || "coin_weight_ignored",
    restricted_funds_json: safeJson_(item.restricted_funds || item.restricted_funds_json || []),
    disputed_party_funds_json: safeJson_(item.disputed_party_funds || item.disputed_party_funds_json || []),
    last_loot_reconciliation_scene_id: item.last_loot_reconciliation_scene_id || "",
    marching_order_json: safeJson_(item.marching_order || item.marching_order_json || []),
    travel_posture_json: safeJson_(item.travel_posture || item.travel_posture_json || {}),
    rest_state_json: safeJson_(item.rest_state || item.rest_state_json || {}),
    watch_order_json: safeJson_(item.watch_order || item.watch_order_json || []),
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    visible_clocks_json: safeJson_(item.visible_clocks || item.visible_clocks_json || []),
    sync_warnings_json: safeJson_(item.sync_warnings || item.sync_warnings_json || []),
    updated_at: now_(),
    visibility: item.visibility || "mixed"
  };
  return upsertByKeys_(TABLES.PARTY_STATUS, ["campaign_id", "status_id"], row);
}

function upsertSheetSyncIssue_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.issue_id = item.issue_id || item.status_id || item.target_id || slug_((item.subject_id || "subject") + "-" + (item.field_name || item.issue_type || "sync"));
  const row = {
    campaign_id: item.campaign_id,
    issue_id: item.issue_id,
    subject_type: item.subject_type || "",
    subject_id: item.subject_id || "",
    field_name: item.field_name || "",
    issue_type: item.issue_type || "unknown",
    description: item.description || "",
    status: item.status || "open",
    provisional_value_json: safeJson_(item.provisional_value || item.provisional_value_json || {}),
    required_confirmation: defined_(item.required_confirmation) ? item.required_confirmation : "",
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    transaction_type: item.transaction_type || "",
    state_preconditions_json: safeJson_(item.state_preconditions || item.state_preconditions_json || {}),
    updated_at: now_(),
    resolved_at: item.resolved_at || (isInactiveStatus_(item.status || "") ? now_() : ""),
    resolution_summary: item.resolution_summary || item.resolution_notes || item.summary || "",
    superseded_by: item.superseded_by || item.superseded_by_issue_id || ""
  };
  return upsertByKeys_(TABLES.SHEET_SYNC_ISSUES, ["campaign_id", "issue_id"], row);
}

function upsertStandingOrder_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const scope = item.scope || "general";
  item.standing_order_id = item.standing_order_id || item.order_id || slug_(scope + "-" + (item.order_text || item.summary || "order"));
  const row = {
    campaign_id: item.campaign_id,
    standing_order_id: item.standing_order_id,
    scope: scope,
    order_text: item.order_text || item.summary || "",
    mechanical_effect_json: safeJson_(item.mechanical_effect || item.mechanical_effect_json || {}),
    activation_conditions_json: safeJson_(item.activation_conditions || item.activation_conditions_json || {}),
    status: item.status || "active",
    last_confirmed_at: item.last_confirmed_at || now_(),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.STANDING_ORDERS, ["campaign_id", "standing_order_id"], row);
}

function writeRestEvent_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    scene_id: item.scene_id || "",
    rest_id: item.rest_id || slug_((item.rest_type || "rest") + "-" + now_()),
    rest_type: item.rest_type || "rest",
    location: item.location || "",
    watch_order_json: safeJson_(item.watch_order || item.watch_order_json || []),
    interruptions_json: safeJson_(item.interruptions || item.interruptions_json || []),
    resource_changes_json: safeJson_(item.resource_changes || item.resource_changes_json || {}),
    clock_changes_json: safeJson_(item.clock_changes || item.clock_changes_json || []),
    outcome: item.outcome || "",
    notes: item.notes || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {})
  };
  appendRowObject_(TABLES.REST_EVENTS, row);
  return { written: TABLES.REST_EVENTS, rest_id: row.rest_id, rest_type: row.rest_type };
}

function upsertSceneState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.scene_id = item.scene_id || "current";
  const row = {
    campaign_id: item.campaign_id,
    scene_id: item.scene_id,
    active_scene: item.active_scene || item.scene || "",
    location_id: item.location_id || item.current_location || "",
    current_location: item.current_location || item.location_id || "",
    visible_situation: item.visible_situation || "",
    time_state_json: safeJson_(item.time_state || item.time_state_json || {}),
    light_noise_json: safeJson_(item.light_noise || item.light_noise_json || {}),
    stealth_state_json: safeJson_(item.stealth_state || item.stealth_state_json || {}),
    awareness_state_json: safeJson_(item.awareness_state || item.awareness_state_json || {}),
    hazards_json: safeJson_(item.hazards || item.hazards_json || []),
    exits_json: safeJson_(item.exits || item.exits_json || []),
    combat_roster_json: safeJson_(item.combat_roster || item.combat_roster_json || []),
    enemy_placement_json: safeJson_(item.enemy_placement || item.enemy_placement_json || {}),
    initiative_state_json: safeJson_(item.initiative_state || item.initiative_state_json || {}),
    tactical_map_json: safeJson_(item.tactical_map || item.tactical_map_json || {}),
    source_validation_json: safeJson_(item.source_validation || item.source_validation_json || {}),
    parity_notes_json: safeJson_(item.parity_notes || item.parity_notes_json || []),
    alert_state_json: safeJson_(item.alert_state || item.alert_state_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_(),
    summary: item.summary || item.player_safe_summary || item.visible_situation || "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || { summary: item.summary || item.player_safe_summary || item.visible_situation || "" }),
    visibility: item.visibility || "mixed"
  };
  return upsertByKeys_(TABLES.SCENE_STATE, ["campaign_id", "scene_id"], row);
}

function upsertKnownMap_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.map_id = item.map_id || slug_(item.location_id || item.map_scope || "known-map");
  const row = {
    campaign_id: item.campaign_id,
    map_id: item.map_id,
    location_id: item.location_id || "",
    map_scope: item.map_scope || "local",
    player_known_json: safeJson_(item.player_known || item.player_known_json || {}),
    open_questions_json: safeJson_(item.open_questions || item.open_questions_json || []),
    map_state_version: item.map_state_version || "",
    player_known_map_version: item.player_known_map_version || "",
    stale_map_flag: defined_(item.stale_map_flag) ? item.stale_map_flag : "",
    last_verified_scene_id: item.last_verified_scene_id || "",
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    last_updated: now_()
  };
  return upsertByKeys_(TABLES.KNOWN_MAP, ["campaign_id", "map_id"], row);
}

function upsertInventoryItem_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.item_id = item.item_id || slug_(item.item_name || item.name || "item");
  const row = {
    campaign_id: item.campaign_id,
    item_id: item.item_id,
    item_name: item.item_name || item.name || "",
    owner: item.owner || "",
    legal_claim: item.legal_claim || item.legal_status || "",
    custodian: item.custodian || item.carried_by || item.owner || "",
    container_location: item.container_location || item.location || "",
    quantity: defined_(item.quantity) ? item.quantity : "",
    identified_state: item.identified_state || "",
    attunement_state: item.attunement_state || "",
    charges_json: safeJson_(item.charges || item.charges_json || {}),
    value: defined_(item.value) ? item.value : "",
    bulk_status: item.bulk_status || "",
    transport_status: item.transport_status || "",
    dispute_status: item.dispute_status || "",
    reward_claim_json: safeJson_(item.reward_claim || item.reward_claim_json || {}),
    restricted_use: item.restricted_use || item.restriction_notes || "",
    source_context: item.source_context || "",
    visibility: item.visibility || "player_safe",
    custody_history_json: safeJson_(item.custody_history || item.custody_history_json || []),
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || mirrorInventoryPlayerSafe_(item)),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_(),
    unit_weight_lb: defined_(item.unit_weight_lb) ? item.unit_weight_lb : "",
    total_weight_lb: defined_(item.total_weight_lb) ? item.total_weight_lb : "",
    value_json: safeJson_(item.value_json || item.value_detail || item.value || {}),
    item_tags_json: safeJson_(item.item_tags || item.item_tags_json || []),
    consumable: defined_(item.consumable) ? item.consumable : "",
    uses_or_days: defined_(item.uses_or_days) ? item.uses_or_days : "",
    merchant_source: item.merchant_source || "",
    purchase_price_json: safeJson_(item.purchase_price || item.purchase_price_json || {})
  };
  return upsertByKeys_(TABLES.INVENTORY_ITEMS, ["campaign_id", "item_id"], row);
}


function mirrorInventoryPlayerSafe_(item) {
  return {
    summary: item.summary || item.item_name || item.name || "",
    item_name: item.item_name || item.name || "",
    quantity: defined_(item.quantity) ? item.quantity : "",
    owner: item.owner || "",
    custodian: item.custodian || item.carried_by || item.owner || "",
    bulk_status: item.bulk_status || "",
    transport_status: item.transport_status || "",
    total_weight_lb: defined_(item.total_weight_lb) ? item.total_weight_lb : "",
    consumable: defined_(item.consumable) ? item.consumable : "",
    uses_or_days: defined_(item.uses_or_days) ? item.uses_or_days : "",
    merchant_source: item.merchant_source || ""
  };
}

function upsertWeatherEnvironment_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const weatherId = item.weather_id || slug_((item.location_id || item.route_id || "weather") + "-" + (item.time_period || now_()));
  const playerSafe = item.player_safe || item.player_safe_json || {
    summary: item.summary || item.weather_condition || "Weather/environment state.",
    weather_condition: item.weather_condition || "",
    visibility_level: item.visibility_level || item.visibility || "",
    road_condition: item.road_condition || "",
    travel_effect: parseJsonish_(item.travel_effect || item.travel_effect_json || {}, {}),
    camp_effect: parseJsonish_(item.camp_effect || item.camp_effect_json || {}, {}),
    supply_effect: parseJsonish_(item.supply_effect || item.supply_effect_json || {}, {}),
    mood: parseJsonish_(item.mood || item.mood_json || {}, {})
  };
  const row = {
    campaign_id: item.campaign_id,
    weather_id: weatherId,
    location_id: item.location_id || "",
    route_id: item.route_id || "",
    time_period: item.time_period || item.time_passed || "",
    weather_condition: item.weather_condition || item.condition || "",
    temperature_band: item.temperature_band || "",
    visibility_level: item.visibility_level || item.visibility || "",
    wind: item.wind || "",
    precipitation: item.precipitation || "",
    road_condition: item.road_condition || "",
    travel_effect_json: safeJson_(item.travel_effect || item.travel_effect_json || {}),
    camp_effect_json: safeJson_(item.camp_effect || item.camp_effect_json || {}),
    supply_effect_json: safeJson_(item.supply_effect || item.supply_effect_json || {}),
    mood_json: safeJson_(item.mood || item.mood_json || {}),
    source: item.source || "generated",
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.WEATHER_ENVIRONMENT, ["campaign_id", "weather_id"], row);
}

function upsertLogisticsState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const logisticsId = item.logistics_id || item.party_id || item.status_id || "current";
  const coinPolicy = item.coin_weight_policy || "coin_weight_ignored";
  const playerSafe = item.player_safe || item.player_safe_json || {
    summary: item.summary || "Logistics state updated.",
    coin_weight_policy: coinPolicy,
    food_days: defined_(item.food_days) ? item.food_days : "",
    water_days: defined_(item.water_days) ? item.water_days : "",
    carried_weight: parseJsonish_(item.carried_weight || item.carried_weight_json || {}, {}),
    travel_warnings: parseJsonish_(item.travel_warnings || item.travel_warnings_json || [], [])
  };
  const row = {
    campaign_id: item.campaign_id,
    logistics_id: logisticsId,
    party_id: item.party_id || "party",
    coin_weight_policy: coinPolicy,
    food_days: defined_(item.food_days) ? item.food_days : "",
    water_days: defined_(item.water_days) ? item.water_days : "",
    light_sources_json: safeJson_(item.light_sources || item.light_sources_json || {}),
    carried_weight_json: safeJson_(item.carried_weight || item.carried_weight_json || {}),
    containers_json: safeJson_(item.containers || item.containers_json || {}),
    mounts_vehicles_json: safeJson_(item.mounts_vehicles || item.mounts_vehicles_json || item.mounts || item.mounts_json || {}),
    bulky_cargo_json: safeJson_(item.bulky_cargo || item.bulky_cargo_json || {}),
    travel_warnings_json: safeJson_(item.travel_warnings || item.travel_warnings_json || []),
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.LOGISTICS_STATE, ["campaign_id", "logistics_id"], row);
}

function upsertTravelSegment_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const segmentId = item.segment_id || slug_((item.origin || "origin") + "-" + (item.destination || "destination") + "-" + (item.time_passed || now_()));
  const playerSafe = item.player_safe || item.player_safe_json || {
    summary: item.result_summary || item.summary || "Travel segment updated.",
    origin: item.origin || "",
    destination: item.destination || "",
    route: item.route || "",
    weather_id: item.weather_id || "",
    road_condition: item.road_condition || "",
    traffic_level: item.traffic_level || "",
    ambient_pulse: parseJsonish_(item.ambient_pulse || item.ambient_pulse_json || {}, {}),
    supply_delta: parseJsonish_(item.supply_delta || item.supply_delta_json || {}, {})
  };
  const row = {
    campaign_id: item.campaign_id,
    segment_id: segmentId,
    origin: item.origin || "",
    destination: item.destination || "",
    route: item.route || "",
    distance: item.distance || "",
    time_passed: item.time_passed || "",
    weather_id: item.weather_id || "",
    road_condition: item.road_condition || "",
    traffic_level: item.traffic_level || "",
    safety_level: item.safety_level || "",
    ambient_pulse_json: safeJson_(item.ambient_pulse || item.ambient_pulse_json || {}),
    threat_pressure_json: safeJson_(item.threat_pressure || item.threat_pressure_json || {}),
    supply_delta_json: safeJson_(item.supply_delta || item.supply_delta_json || {}),
    result_summary: item.result_summary || item.summary || "",
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.TRAVEL_SEGMENTS, ["campaign_id", "segment_id"], row);
}

function writeAmbientInteraction_(item, route) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const interactionId = item.interaction_id || slug_((item.location_id || item.route_id || route || "ambient") + "-" + (item.interaction_type || item.type || "pulse") + "-" + now_());
  const row = {
    campaign_id: item.campaign_id,
    interaction_id: interactionId,
    location_id: item.location_id || "",
    route_id: item.route_id || "",
    scene_id: item.scene_id || "",
    interaction_type: item.interaction_type || item.type || route || "ambient_pulse",
    trigger: item.trigger || item.next_check_trigger || "",
    npc_id: item.npc_id || "",
    npc_role: item.npc_role || "",
    tone: item.tone || "",
    player_safe_summary: item.player_safe_summary || item.summary || "",
    possible_hooks_json: safeJson_(item.possible_hooks || item.possible_hooks_json || []),
    not_forced: defined_(item.not_forced) ? item.not_forced : true,
    followup_status: item.followup_status || "optional",
    visibility: item.visibility || "player_safe",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    created_at: item.created_at || now_()
  };
  appendRowObject_(TABLES.AMBIENT_INTERACTIONS, row);
  return { written: TABLES.AMBIENT_INTERACTIONS, interaction_id: interactionId, player_safe_json_nonblank: !!row.player_safe_summary, not_forced: row.not_forced };
}

function upsertNpcAvailability_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.npc_id = required_(item.npc_id || item.name || item.npc_name, "npc_id");
  const playerSafe = item.player_safe || item.player_safe_json || {
    summary: item.summary || item.npc_id || "",
    location_id: item.location_id || "",
    current_mood: item.current_mood || "",
    relationship_to_pc: item.relationship_to_pc || "",
    next_possible_contact: item.next_possible_contact || ""
  };
  const row = {
    campaign_id: item.campaign_id,
    npc_id: item.npc_id,
    location_id: item.location_id || "",
    usual_places_json: safeJson_(item.usual_places || item.usual_places_json || []),
    active_hours_json: safeJson_(item.active_hours || item.active_hours_json || {}),
    current_mood: item.current_mood || "",
    relationship_to_pc: item.relationship_to_pc || "",
    reason_to_approach_json: safeJson_(item.reason_to_approach || item.reason_to_approach_json || []),
    reason_to_avoid_json: safeJson_(item.reason_to_avoid || item.reason_to_avoid_json || []),
    last_seen: item.last_seen || "",
    next_possible_contact: item.next_possible_contact || "",
    visibility: item.visibility || "mixed",
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.NPC_AVAILABILITY, ["campaign_id", "npc_id", "location_id"], row);
}

function upsertMerchantStock_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const merchantId = item.merchant_id || slug_(item.merchant_name || item.name || "merchant");
  const playerSafe = item.player_safe || item.player_safe_json || {
    summary: item.summary || item.merchant_name || merchantId,
    merchant_name: item.merchant_name || item.name || "",
    stock: parseJsonish_(item.stock || item.stock_json || {}, {}),
    restrictions: parseJsonish_(item.restrictions || item.restrictions_json || {}, {}),
    supply_pressure: parseJsonish_(item.supply_pressure || item.supply_pressure_json || {}, {}),
    price_modifiers: parseJsonish_(item.price_modifiers || item.price_modifiers_json || {}, {})
  };
  const row = {
    campaign_id: item.campaign_id,
    merchant_id: merchantId,
    location_id: item.location_id || "",
    merchant_name: item.merchant_name || item.name || "",
    stock_json: safeJson_(item.stock || item.stock_json || {}),
    services_json: safeJson_(item.services || item.services_json || {}),
    restrictions_json: safeJson_(item.restrictions || item.restrictions_json || {}),
    restock_cadence: item.restock_cadence || "",
    supply_pressure_json: safeJson_(item.supply_pressure || item.supply_pressure_json || {}),
    price_modifiers_json: safeJson_(item.price_modifiers || item.price_modifiers_json || {}),
    refusal_reasons_json: safeJson_(item.refusal_reasons || item.refusal_reasons_json || []),
    player_safe_json: safeJson_(playerSafe),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.MERCHANT_STOCK, ["campaign_id", "merchant_id", "location_id"], row);
}



function writePartyLedger_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const row = {
    transaction_id: item.transaction_id || ("PL_" + shortId_()),
    timestamp: item.timestamp || now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    scene_id: item.scene_id || "",
    owner: item.owner || "party_pouch",
    transaction_type: item.transaction_type || item.change_type || "",
    item_or_currency_json: safeJson_(item.item_or_currency || item.item_or_currency_json || item.currency || item.items || {}),
    value_json: safeJson_(item.value || item.value_json || {}),
    delta_json: safeJson_(item.delta || item.delta_json || {}),
    resulting_balance_json: safeJson_(item.resulting_balance || item.resulting_balance_json || {}),
    carried_by: item.carried_by || item.primary_pc_id || "",
    legal_status: item.legal_status || item.legal_claim || "",
    custody_class: item.custody_class || "",
    evidence_packet_json: safeJson_(item.evidence_packet || item.evidence_packet_json || {}),
    legal_authority: item.legal_authority || "",
    return_or_reward_status: item.return_or_reward_status || "",
    bulk_status: item.bulk_status || "",
    transport_status: item.transport_status || "",
    dispute_status: item.dispute_status || "",
    reward_claim_json: safeJson_(item.reward_claim || item.reward_claim_json || {}),
    restricted: defined_(item.restricted) ? item.restricted : "",
    restriction_notes: item.restriction_notes || "",
    source_context: item.source_context || "",
    related_item_ids_json: safeJson_(item.related_item_ids || item.related_item_ids_json || []),
    related_xp_event_ids_json: safeJson_(item.related_xp_event_ids || item.related_xp_event_ids_json || []),
    related_clock_ids_json: safeJson_(item.related_clock_ids || item.related_clock_ids_json || []),
    consent_or_dispute_json: safeJson_(item.consent_or_dispute || item.consent_or_dispute_json || {}),
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    player_safe_summary: item.player_safe_summary || item.summary || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    affected_entities_json: safeJson_(item.affected_entities || item.affected_entities_json || []),
    affected_factions_json: safeJson_(item.affected_factions || item.affected_factions_json || []),
    relationship_changes_json: safeJson_(item.relationship_changes || item.relationship_changes_json || {}),
    faction_clock_changes_json: safeJson_(item.faction_clock_changes || item.faction_clock_changes_json || {}),
    no_affected_social_targets_reason: item.no_affected_social_targets_reason || ""
  };
  appendRowObject_(TABLES.PARTY_LEDGER, row);
  return { written: TABLES.PARTY_LEDGER, transaction_id: row.transaction_id, owner: row.owner };
}


function writeCurrency_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const txId = item.transaction_id || item.currency_transaction_id || item.ledger_id || slug_((item.owner || "owner") + "-" + (item.change_type || "currency") + "-" + now_());
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    owner: item.owner || "",
    currency_json: safeJson_(item.currency || item.currency_json || item.delta_json || item.value_json || {}),
    change_type: item.change_type || item.transaction_type || "",
    reason: item.reason || item.summary || item.player_safe_summary || "",
    visibility: item.visibility || "player_safe",
    notes: item.notes || item.summary || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    transaction_id: txId
  };
  appendRowObject_(TABLES.CURRENCY_LEDGER, row);
  return { written: TABLES.CURRENCY_LEDGER, owner: row.owner, transaction_id: txId };
}

function writeAttunement_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const txId = item.transaction_id || item.attunement_id || item.status_id || slug_((item.character_id || "character") + "-" + (item.item_id || item.item_name || "item") + "-" + (item.attunement_status || item.status || "attunement") + "-" + now_());
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    character_id: item.character_id || "",
    item_id: item.item_id || slug_(item.item_name || "item"),
    item_name: item.item_name || "",
    attunement_status: item.attunement_status || item.status || "",
    started_at: item.started_at || "",
    completed_at: item.completed_at || "",
    source_rest_id: item.source_rest_id || "",
    effect_json: safeJson_(item.effect || item.effect_json || {}),
    notes: item.notes || item.summary || "",
    transaction_id: txId
  };
  appendRowObject_(TABLES.ATTUNEMENT_LEDGER, row);
  return { written: TABLES.ATTUNEMENT_LEDGER, item_id: row.item_id, status: row.attunement_status, transaction_id: txId };
}


function upsertNpcMemory_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.npc_id = required_(item.npc_id || item.entity_id || item.npc_name || item.name, "npc_id");
  const now = now_();
  const memoryId = item.memory_id || slug_(item.npc_id + "-" + (item.event_summary || item.summary || now));
  const existing = findFirstByKeys_(TABLES.NPC_MEMORY, { campaign_id: item.campaign_id, npc_id: item.npc_id, memory_id: memoryId }) || {};
  const row = {
    campaign_id: item.campaign_id,
    npc_id: item.npc_id,
    memory_id: memoryId,
    event_summary: item.event_summary || item.summary || existing.event_summary || "",
    emotional_weight: defined_(item.emotional_weight) ? item.emotional_weight : (existing.emotional_weight || ""),
    who_was_involved_json: safeJson_(item.who_was_involved || item.who_was_involved_json || parseJsonCell_(existing.who_was_involved_json, [])),
    npc_interpretation: item.npc_interpretation || existing.npc_interpretation || "",
    memory_tags_json: safeJson_(item.memory_tags || item.tags || item.memory_tags_json || parseJsonCell_(existing.memory_tags_json, [])),
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || parseJsonCell_(existing.player_safe_json, {})),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || parseJsonCell_(existing.dm_only_json, {})),
    last_referenced_at: item.last_referenced_at || existing.last_referenced_at || "",
    future_callback: item.future_callback || existing.future_callback || "",
    status: item.status || existing.status || "active",
    created_at: existing.created_at || item.created_at || now,
    updated_at: now
  };
  return upsertByKeys_(TABLES.NPC_MEMORY, ["campaign_id", "npc_id", "memory_id"], row);
}

function writeRelationshipBeat_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const now = now_();
  const beatId = item.beat_id || item.relationship_id || slug_((item.source_entity || "source") + "-" + (item.target_entity || "target") + "-" + (item.beat_type || "beat") + "-" + now);
  const beatSummary = item.beat_summary || item.summary || item.event_summary || item.player_safe_summary || "";
  const relationshipDelta = defined_(item.relationship_delta_json) ? item.relationship_delta_json :
    (defined_(item.relationship_delta) ? item.relationship_delta : {});
  const relationshipChanges = defined_(item.relationship_changes_json) ? item.relationship_changes_json :
    (defined_(item.relationship_changes) ? item.relationship_changes : {});
  const row = {
    campaign_id: item.campaign_id,
    beat_id: beatId,
    source_entity: item.source_entity || "",
    target_entity: item.target_entity || "",
    beat_type: item.beat_type || item.type || "",
    trust_delta: defined_(item.trust_delta) ? item.trust_delta : "",
    fear_delta: defined_(item.fear_delta) ? item.fear_delta : "",
    obligation_delta: defined_(item.obligation_delta) ? item.obligation_delta : "",
    respect_delta: defined_(item.respect_delta) ? item.respect_delta : "",
    affection_delta: defined_(item.affection_delta) ? item.affection_delta : "",
    suspicion_delta: defined_(item.suspicion_delta) ? item.suspicion_delta : "",
    leverage_delta: defined_(item.leverage_delta) ? item.leverage_delta : "",
    public_or_private: item.public_or_private || item.visibility_scope || item.visibility || "",
    summary: beatSummary,
    beat_summary: beatSummary,
    relationship_delta_json: safeJson_(relationshipDelta),
    relationship_changes_json: safeJson_(relationshipChanges),
    affected_entities_json: safeJson_(item.affected_entities || item.affected_entities_json || []),
    affected_factions_json: safeJson_(item.affected_factions || item.affected_factions_json || []),
    player_safe_summary: item.player_safe_summary || beatSummary,
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    created_at: item.created_at || now,
    visibility: item.visibility || item.public_or_private || "mixed"
  };
  appendRowObject_(TABLES.RELATIONSHIP_BEATS, row);
  return { written: TABLES.RELATIONSHIP_BEATS, beat_id: beatId };
}

function upsertFactionAgenda_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.faction_id = required_(item.faction_id || item.name || item.faction_name, "faction_id");
  const agendaId = item.agenda_id || slug_(item.faction_id + "-" + (item.agenda_summary || item.agenda || "agenda"));
  const row = {
    campaign_id: item.campaign_id,
    faction_id: item.faction_id,
    agenda_id: agendaId,
    agenda_summary: item.agenda_summary || item.agenda || "",
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    pressure_json: safeJson_(item.pressure || item.pressure_json || {}),
    stance_toward_party: item.stance_toward_party || item.stance || "",
    known_party_actions_json: safeJson_(item.known_party_actions || item.known_party_actions_json || []),
    current_operation: item.current_operation || "",
    next_offscreen_move: item.next_offscreen_move || "",
    clock_link: item.clock_link || "",
    visibility: item.visibility || "mixed",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.FACTION_AGENDAS, ["campaign_id", "faction_id", "agenda_id"], row);
}

function upsertFactionOperation_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const operationId = item.operation_id || slug_((item.faction_id || "faction") + "-" + (item.operation_summary || item.summary || "operation"));
  const row = {
    campaign_id: item.campaign_id,
    operation_id: operationId,
    faction_id: item.faction_id || "",
    operation_summary: item.operation_summary || item.summary || "",
    status: item.status || "active",
    pressure_source: item.pressure_source || "",
    clock_link: item.clock_link || "",
    visible_effect_json: safeJson_(item.visible_effect || item.visible_effect_json || {}),
    hidden_effect_json: safeJson_(item.hidden_effect || item.hidden_effect_json || item.dm_only || {}),
    started_at: item.started_at || now_(),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.FACTION_OPERATIONS, ["campaign_id", "operation_id"], row);
}

function upsertRumorReputation_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const rumorId = item.rumor_id || slug_((item.claim || item.summary || "rumor") + "-" + (item.spread_scope || "scope"));
  const row = {
    campaign_id: item.campaign_id,
    rumor_id: rumorId,
    origin: item.origin || "",
    claim: item.claim || item.summary || "",
    truth_status: item.truth_status || "unknown",
    spread_scope: item.spread_scope || "",
    who_believes_json: safeJson_(item.who_believes || item.who_believes_json || []),
    who_disputes_json: safeJson_(item.who_disputes || item.who_disputes_json || []),
    reputation_effect_json: safeJson_(item.reputation_effect || item.reputation_effect_json || {}),
    decay_or_escalation: item.decay_or_escalation || "",
    visibility: item.visibility || "mixed",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.RUMOR_REPUTATION, ["campaign_id", "rumor_id"], row);
}

function upsertPromiseObligation_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const obligationId = item.obligation_id || slug_((item.owed_by || "owed-by") + "-" + (item.owed_to || "owed-to") + "-" + (item.terms || item.summary || "obligation"));
  const existing = findFirstByKeys_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: item.campaign_id, obligation_id: obligationId }) || {};
  const row = {
    campaign_id: item.campaign_id,
    obligation_id: obligationId,
    owed_by: item.owed_by || existing.owed_by || "",
    owed_to: item.owed_to || existing.owed_to || "",
    obligation_type: item.obligation_type || item.type || existing.obligation_type || "",
    terms: item.terms || item.summary || existing.terms || "",
    deadline: item.deadline || existing.deadline || "",
    status: item.status || existing.status || "active",
    consequence_if_broken: item.consequence_if_broken || existing.consequence_if_broken || "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || parseJsonCell_(existing.player_safe_json, {})),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || parseJsonCell_(existing.dm_only_json, {})),
    created_at: existing.created_at || item.created_at || now_(),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.PROMISES_OBLIGATIONS, ["campaign_id", "obligation_id"], row);
}

function upsertCompanionArc_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.companion_id = required_(item.companion_id || item.companion_name || item.name, "companion_id");
  const arcId = item.arc_id || slug_(item.companion_id + "-" + (item.bond_state || item.recent_emotional_beat || "arc"));
  const row = {
    campaign_id: item.campaign_id,
    companion_id: item.companion_id,
    arc_id: arcId,
    bond_state: item.bond_state || "",
    loyalty_trust: defined_(item.loyalty_trust) ? item.loyalty_trust : "",
    unresolved_conflict: item.unresolved_conflict || "",
    private_worry: item.private_worry || "",
    personal_goal: item.personal_goal || "",
    recent_emotional_beat: item.recent_emotional_beat || "",
    line_they_will_not_cross: item.line_they_will_not_cross || "",
    next_initiative: item.next_initiative || "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.COMPANION_ARCS, ["campaign_id", "companion_id", "arc_id"], row);
}

function upsertLocationMemory_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.location_id = required_(item.location_id || item.location_name || item.name, "location_id");
  const memoryId = item.memory_id || slug_(item.location_id + "-" + (item.public_memory || item.summary || "memory"));
  const row = {
    campaign_id: item.campaign_id,
    location_id: item.location_id,
    memory_id: memoryId,
    public_memory: item.public_memory || item.summary || "",
    damage_or_repair: item.damage_or_repair || "",
    local_reputation: item.local_reputation || "",
    security_changes_json: safeJson_(item.security_changes || item.security_changes_json || {}),
    price_or_access_changes_json: safeJson_(item.price_or_access_changes || item.price_or_access_changes_json || {}),
    available_contacts_json: safeJson_(item.available_contacts || item.available_contacts_json || []),
    unresolved_local_threads_json: safeJson_(item.unresolved_local_threads || item.unresolved_local_threads_json || []),
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.LOCATION_MEMORY, ["campaign_id", "location_id", "memory_id"], row);
}

function upsertSocialCallback_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const callbackId = item.callback_id || slug_((item.trigger_context || "trigger") + "-" + (item.callback_summary || item.summary || "callback"));
  const row = {
    campaign_id: item.campaign_id,
    callback_id: callbackId,
    trigger_context: item.trigger_context || "",
    callback_summary: item.callback_summary || item.summary || "",
    related_entities_json: safeJson_(item.related_entities || item.related_entities_json || []),
    visibility: item.visibility || "mixed",
    priority: defined_(item.priority) ? item.priority : "",
    status: item.status || "active",
    last_checked_at: item.last_checked_at || "",
    player_safe_json: safeJson_(item.player_safe || item.player_safe_json || {}),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {})
  };
  return upsertByKeys_(TABLES.SOCIAL_CALLBACKS, ["campaign_id", "callback_id"], row);
}

function upsertSettlementPressureBoard_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  item.settlement_board_id = item.settlement_board_id || slug_(item.settlement_id || item.location_id || "settlement-board");
  const row = {
    campaign_id: item.campaign_id,
    settlement_board_id: item.settlement_board_id,
    settlement_id: item.settlement_id || "",
    location_id: item.location_id || "",
    public_status: item.public_status || "",
    dm_only_status: item.dm_only_status || "",
    active_pressures_json: safeJson_(item.active_pressures || item.active_pressures_json || []),
    faction_influence_json: safeJson_(item.faction_influence || item.faction_influence_json || {}),
    public_reputation: item.public_reputation || "",
    law_order_status: item.law_order_status || "",
    fear_courage_status: item.fear_courage_status || "",
    short_term_projects_json: safeJson_(item.short_term_projects || item.short_term_projects_json || []),
    promises_obligations_json: safeJson_(item.promises_obligations || item.promises_obligations_json || []),
    open_clocks_json: safeJson_(item.open_clocks || item.open_clocks_json || []),
    offscreen_moves_json: safeJson_(item.offscreen_moves || item.offscreen_moves_json || []),
    next_check_trigger: item.next_check_trigger || "",
    settlement_trigger_source: item.settlement_trigger_source || "",
    last_public_event_id: item.last_public_event_id || "",
    last_dm_only_event_id: item.last_dm_only_event_id || "",
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    player_safe_summary: item.player_safe_summary || item.summary || "",
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.SETTLEMENT_PRESSURE_BOARDS, ["campaign_id", "settlement_board_id"], row);
}




function nonEmptyText_(value) {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function hasVisibleValue_(value) {
  if (value === undefined || value === null) return false;
  if (typeof value === "string") return value.trim() !== "" && value.trim() !== "{}" && value.trim() !== "[]" && value.trim() !== "\"\"";
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function parseJsonish_(value, fallback) {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(String(value));
  } catch (err) {
    return fallback;
  }
}

function compactJsonish_(value, maxChars) {
  const parsed = parseJsonish_(value, value);
  let text = "";
  if (parsed === undefined || parsed === null || parsed === "") return "";
  if (typeof parsed === "string") {
    text = parsed;
  } else if (Array.isArray(parsed)) {
    text = parsed.map(function(v) {
      return (typeof v === "string") ? v : JSON.stringify(v);
    }).filter(function(v) { return String(v || "").trim() !== ""; }).join("; ");
  } else if (typeof parsed === "object") {
    text = Object.keys(parsed).map(function(k) {
      const v = parsed[k];
      if (!hasVisibleValue_(v)) return "";
      return k + ": " + (typeof v === "string" ? v : JSON.stringify(v));
    }).filter(function(v) { return v; }).join("; ");
  } else {
    text = String(parsed);
  }
  text = text.replace(/\s+/g, " ").trim();
  if (!maxChars) maxChars = 500;
  return text.length > maxChars ? text.slice(0, maxChars - 1) + "…" : text;
}

function firstNonEmptyText_() {
  for (let i = 0; i < arguments.length; i++) {
    const text = nonEmptyText_(arguments[i]);
    if (text) return text;
  }
  return "";
}

function firstNonEmptyJsonish_() {
  for (let i = 0; i < arguments.length; i++) {
    const value = parseJsonish_(arguments[i], arguments[i]);
    if (hasVisibleValue_(value)) return value;
  }
  return [];
}

function playerSafeJson_(explicit, defaults) {
  const out = Object.assign({}, defaults || {});
  const supplied = parseJsonish_(explicit, null);
  if (supplied && typeof supplied === "object" && !Array.isArray(supplied)) {
    Object.keys(supplied).forEach(function(key) {
      if (hasVisibleValue_(supplied[key])) out[key] = supplied[key];
    });
  } else if (hasVisibleValue_(explicit)) {
    out.summary = String(explicit);
  }
  if (!hasVisibleValue_(out.summary) && hasVisibleValue_(out.notice)) out.summary = String(out.notice);
  return safeJson_(out);
}

function visibleSummary_(fields) {
  return (fields || []).map(function(value) {
    return compactJsonish_(value, 240);
  }).filter(function(value) {
    return String(value || "").trim() !== "";
  }).join(" | ").slice(0, 700);
}


function upsertWorldlineState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const worldlineId = item.worldline_id || slug_(item.scope || item.location_id || "campaign-worldline");
  const currentBaseline = item.current_baseline || item.summary || "";
  const chosenLife = item.player_chosen_life || item.life_mode || "";
  const activeThreads = firstNonEmptyJsonish_(item.active_threads, item.active_threads_json);
  const threats = firstNonEmptyJsonish_(item.threats, item.threats_json);
  const settlementPressures = firstNonEmptyJsonish_(item.settlement_pressures, item.settlement_pressures_json);
  const row = {
    campaign_id: item.campaign_id,
    worldline_id: worldlineId,
    scope: item.scope || "campaign",
    current_baseline: currentBaseline,
    player_chosen_life: chosenLife,
    active_threads_json: safeJson_(item.active_threads || item.active_threads_json || []),
    threats_json: safeJson_(item.threats || item.threats_json || []),
    settlement_pressures_json: safeJson_(item.settlement_pressures || item.settlement_pressures_json || []),
    next_tick_trigger: item.next_tick_trigger || "",
    time_state_json: safeJson_(item.time_state || item.time_state_json || {}),
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, currentBaseline, visibleSummary_([activeThreads, threats, settlementPressures])),
      current_baseline: currentBaseline,
      chosen_life: chosenLife,
      visible_threads: activeThreads,
      visible_pressures: settlementPressures,
      next_tick_trigger: item.next_tick_trigger || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.WORLDLINE_STATE, ["campaign_id", "worldline_id"], row);
}



function upsertThreatAgenda_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const threatId = item.threat_id || slug_(item.threat_name || item.goal || "threat");
  const visibleSigns = firstNonEmptyJsonish_(item.visible_signs, item.visible_signs_json);
  const currentPhase = item.current_phase || item.phase || "thread";
  const threatName = item.threat_name || item.name || "";
  const goal = item.goal || item.summary || "";
  const row = {
    campaign_id: item.campaign_id,
    threat_id: threatId,
    threat_name: threatName,
    goal: goal,
    current_phase: currentPhase,
    resources_json: safeJson_(item.resources || item.resources_json || {}),
    known_opposition_json: safeJson_(item.known_opposition || item.known_opposition_json || []),
    visible_signs_json: safeJson_(item.visible_signs || item.visible_signs_json || []),
    hidden_plan_json: safeJson_(item.hidden_plan || item.hidden_plan_json || item.dm_only_plan || {}),
    next_move_if_unopposed: item.next_move_if_unopposed || "",
    next_move_if_opposed: item.next_move_if_opposed || "",
    consequences_by_stage_json: safeJson_(item.consequences_by_stage || item.consequences_by_stage_json || {}),
    intervention_points_json: safeJson_(item.intervention_points || item.intervention_points_json || []),
    clock_link: item.clock_link || "",
    status: item.status || "active",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, goal, threatName, visibleSummary_([currentPhase, visibleSigns, item.next_move_if_unopposed])),
      visible_signs: visibleSigns,
      current_phase: currentPhase,
      next_move_if_unopposed: item.next_move_if_unopposed || "",
      next_move_if_opposed: item.next_move_if_opposed || "",
      intervention_points: firstNonEmptyJsonish_(item.intervention_points, item.intervention_points_json)
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.THREAT_AGENDAS, ["campaign_id", "threat_id"], row);
}



function upsertDeclinedHook_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const hookId = item.hook_id || slug_(item.hook_summary || item.summary || "declined-hook");
  const hookSummary = item.hook_summary || item.summary || "";
  const visibleFollowup = firstNonEmptyJsonish_(item.visible_followup, item.visible_followup_json);
  const whoElseCares = firstNonEmptyJsonish_(item.who_else_cares, item.who_else_cares_json);
  const row = {
    campaign_id: item.campaign_id,
    hook_id: hookId,
    hook_summary: hookSummary,
    player_choice: item.player_choice || item.choice || "declined_or_delayed",
    declined_at: item.declined_at || now_(),
    converted_to_thread_id: item.converted_to_thread_id || item.thread_id || "",
    who_else_cares_json: safeJson_(item.who_else_cares || item.who_else_cares_json || []),
    next_offscreen_actor: item.next_offscreen_actor || "",
    visible_followup_json: safeJson_(item.visible_followup || item.visible_followup_json || []),
    status: item.status || "converted_to_worldline",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, hookSummary, item.player_choice || item.choice, visibleSummary_([visibleFollowup])),
      player_choice: item.player_choice || item.choice || "declined_or_delayed",
      converted_to_thread_id: item.converted_to_thread_id || item.thread_id || "",
      who_else_cares: whoElseCares,
      visible_followup: visibleFollowup,
      status: item.status || "converted_to_worldline"
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.DECLINED_HOOKS, ["campaign_id", "hook_id"], row);
}



function writeOffscreenActorTurn_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const turnId = item.turn_id || slug_((item.actor_id || item.actor || item.faction_id || item.npc_id || "actor") + "-" + (item.action_summary || item.summary || "turn") + "-" + now_());
  const visibleEffect = firstNonEmptyJsonish_(item.visible_effect, item.visible_effect_json);
  const actionSummary = item.action_summary || item.summary || "";
  const outcomeState = item.outcome_state || item.outcome || "";
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    turn_id: turnId,
    actor_id: item.actor_id || item.actor || item.faction_id || item.npc_id || "",
    actor_type: item.actor_type || (item.faction_id ? "faction" : (item.npc_id ? "npc" : "")),
    actor_goal: item.actor_goal || item.goal || "",
    action_summary: actionSummary,
    resources_used_json: safeJson_(item.resources_used || item.resources_used_json || {}),
    opposition_json: safeJson_(item.opposition || item.opposition_json || []),
    outcome_state: outcomeState,
    visible_effect_json: safeJson_(item.visible_effect || item.visible_effect_json || {}),
    hidden_effect_json: safeJson_(item.hidden_effect || item.hidden_effect_json || item.dm_only_effect || {}),
    linked_thread_id: item.linked_thread_id || item.thread_id || "",
    linked_threat_id: item.linked_threat_id || item.threat_id || "",
    next_move: item.next_move || "",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, actionSummary, visibleSummary_([visibleEffect, outcomeState])),
      visible_effect: visibleEffect,
      outcome_state: outcomeState,
      linked_thread_id: item.linked_thread_id || item.thread_id || "",
      linked_threat_id: item.linked_threat_id || item.threat_id || "",
      next_move: item.next_move || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {})
  };
  appendRowObject_(TABLES.OFFSCREEN_ACTOR_TURNS, row);
  return { written: TABLES.OFFSCREEN_ACTOR_TURNS, turn_id: turnId, player_safe_json_nonblank: true };
}



function upsertOrdinaryLifeState_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const lifeId = item.life_id || slug_((item.character_id || "character") + "-" + (item.life_mode || "ordinary-life"));
  const lifeMode = item.life_mode || item.mode || "ordinary_life";
  const projects = firstNonEmptyJsonish_(item.projects, item.projects_json);
  const risks = firstNonEmptyJsonish_(item.risks, item.risks_json);
  const joys = firstNonEmptyJsonish_(item.joys, item.joys_json);
  const row = {
    campaign_id: item.campaign_id,
    life_id: lifeId,
    character_id: item.character_id || "",
    location_id: item.location_id || "",
    life_mode: lifeMode,
    daily_routine_json: safeJson_(item.daily_routine || item.daily_routine_json || {}),
    relationships_json: safeJson_(item.relationships || item.relationships_json || []),
    income_expense_json: safeJson_(item.income_expense || item.income_expense_json || {}),
    projects_json: safeJson_(item.projects || item.projects_json || []),
    risks_json: safeJson_(item.risks || item.risks_json || []),
    joys_json: safeJson_(item.joys || item.joys_json || []),
    current_scene_seed: item.current_scene_seed || item.scene_seed || "",
    next_check_trigger: item.next_check_trigger || "",
    status: item.status || "active",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, item.summary, item.current_scene_seed || item.scene_seed, visibleSummary_([lifeMode, projects, risks, joys])),
      life_mode: lifeMode,
      current_scene_seed: item.current_scene_seed || item.scene_seed || "",
      projects: projects,
      risks: risks,
      joys: joys,
      next_check_trigger: item.next_check_trigger || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.ORDINARY_LIFE_STATE, ["campaign_id", "life_id"], row);
}



function upsertPropertyBusiness_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const propertyId = item.property_id || item.business_id || slug_(item.business_name || item.property_type || item.summary || "property-business");
  const businessName = item.business_name || item.name || "";
  const propertyType = item.property_type || item.type || "";
  const risks = firstNonEmptyJsonish_(item.risks, item.risks_json);
  const opportunities = firstNonEmptyJsonish_(item.opportunities, item.opportunities_json);
  const customers = firstNonEmptyJsonish_(item.customers, item.customers_json);
  const row = {
    campaign_id: item.campaign_id,
    property_id: propertyId,
    owner_id: item.owner_id || item.character_id || "",
    location_id: item.location_id || "",
    property_type: propertyType,
    business_name: businessName,
    business_status: item.business_status || item.status || "active",
    staff_json: safeJson_(item.staff || item.staff_json || []),
    customers_json: safeJson_(item.customers || item.customers_json || []),
    suppliers_json: safeJson_(item.suppliers || item.suppliers_json || []),
    inventory_json: safeJson_(item.inventory || item.inventory_json || {}),
    income_expense_json: safeJson_(item.income_expense || item.income_expense_json || {}),
    risks_json: safeJson_(item.risks || item.risks_json || []),
    opportunities_json: safeJson_(item.opportunities || item.opportunities_json || []),
    next_check_trigger: item.next_check_trigger || "",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, item.summary, businessName, propertyType, visibleSummary_([item.business_status || item.status, opportunities, risks])),
      business_name: businessName,
      property_type: propertyType,
      business_status: item.business_status || item.status || "active",
      customers: customers,
      opportunities: opportunities,
      risks: risks,
      next_check_trigger: item.next_check_trigger || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.PROPERTY_BUSINESS, ["campaign_id", "property_id"], row);
}



function upsertCivicStatus_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const civicId = item.civic_id || slug_((item.character_id || "character") + "-" + (item.settlement_id || item.location_id || "settlement"));
  const statusSummary = item.status_summary || item.summary || "";
  const petitions = firstNonEmptyJsonish_(item.active_petitions, item.active_petitions_json);
  const factions = firstNonEmptyJsonish_(item.council_factions, item.council_factions_json);
  const row = {
    campaign_id: item.campaign_id,
    civic_id: civicId,
    character_id: item.character_id || "",
    settlement_id: item.settlement_id || item.location_id || "",
    status_summary: statusSummary,
    rights_obligations_json: safeJson_(item.rights_obligations || item.rights_obligations_json || []),
    public_reputation: item.public_reputation || "",
    council_factions_json: safeJson_(item.council_factions || item.council_factions_json || []),
    local_law_json: safeJson_(item.local_law || item.local_law_json || {}),
    active_petitions_json: safeJson_(item.active_petitions || item.active_petitions_json || []),
    next_check_trigger: item.next_check_trigger || "",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, statusSummary, item.public_reputation, visibleSummary_([petitions, factions])),
      status_summary: statusSummary,
      public_reputation: item.public_reputation || "",
      active_petitions: petitions,
      council_factions: factions,
      next_check_trigger: item.next_check_trigger || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.CIVIC_STATUS, ["campaign_id", "civic_id"], row);
}



function writeWitnessedEvent_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const eventId = item.event_id || slug_((item.event_summary || item.summary || "witnessed-event") + "-" + now_());
  const eventSummary = item.event_summary || item.summary || "";
  const visibleConsequence = firstNonEmptyJsonish_(item.visible_consequence, item.visible_consequence_json);
  const notice = item.what_pc_can_notice || item.player_safe_summary || "";
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    event_id: eventId,
    scene_id: item.scene_id || "",
    location_id: item.location_id || "",
    event_summary: eventSummary,
    what_pc_can_notice: notice,
    player_response: item.player_response || "",
    visible_consequence_json: safeJson_(item.visible_consequence || item.visible_consequence_json || {}),
    hidden_consequence_json: safeJson_(item.hidden_consequence || item.hidden_consequence_json || item.dm_only_consequence || {}),
    linked_thread_id: item.linked_thread_id || item.thread_id || "",
    linked_threat_id: item.linked_threat_id || item.threat_id || "",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, eventSummary, notice, visibleSummary_([visibleConsequence])),
      notice: notice,
      visible_consequence: visibleConsequence,
      player_response: item.player_response || "",
      linked_thread_id: item.linked_thread_id || item.thread_id || "",
      linked_threat_id: item.linked_threat_id || item.threat_id || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {})
  };
  appendRowObject_(TABLES.WITNESSED_EVENTS, row);
  return { written: TABLES.WITNESSED_EVENTS, event_id: eventId, player_safe_json_nonblank: true };
}



function upsertThreadMaturation_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const threadId = item.thread_id || slug_(item.thread_summary || item.summary || "thread");
  const threadSummary = item.thread_summary || item.summary || "";
  const visibleSigns = firstNonEmptyJsonish_(item.visible_signs, item.visible_signs_json);
  const pressure = firstNonEmptyJsonish_(item.pressure, item.pressure_json);
  const opportunity = firstNonEmptyJsonish_(item.opportunity, item.opportunity_json);
  const complication = firstNonEmptyJsonish_(item.complication, item.complication_json);
  const arcCandidate = firstNonEmptyJsonish_(item.arc_candidate, item.arc_candidate_json);
  const row = {
    campaign_id: item.campaign_id,
    thread_id: threadId,
    thread_summary: threadSummary,
    maturity_stage: item.maturity_stage || "Thread",
    previous_stage: item.previous_stage || "",
    visible_signs_json: safeJson_(item.visible_signs || item.visible_signs_json || []),
    pressure_json: safeJson_(item.pressure || item.pressure_json || {}),
    opportunity_json: safeJson_(item.opportunity || item.opportunity_json || {}),
    complication_json: safeJson_(item.complication || item.complication_json || {}),
    arc_candidate_json: safeJson_(item.arc_candidate || item.arc_candidate_json || {}),
    player_buy_in_status: item.player_buy_in_status || "not_asked",
    next_check_trigger: item.next_check_trigger || "",
    status: item.status || "active",
    visibility: item.visibility || "mixed",
    player_safe_json: playerSafeJson_(item.player_safe || item.player_safe_json, {
      summary: firstNonEmptyText_(item.player_safe_summary, threadSummary, visibleSummary_([item.maturity_stage, visibleSigns, pressure, opportunity, complication])),
      maturity_stage: item.maturity_stage || "Thread",
      previous_stage: item.previous_stage || "",
      visible_signs: visibleSigns,
      pressure: pressure,
      opportunity: opportunity,
      complication: complication,
      arc_candidate: arcCandidate,
      player_buy_in_status: item.player_buy_in_status || "not_asked",
      next_check_trigger: item.next_check_trigger || ""
    }),
    dm_only_json: safeJson_(item.dm_only || item.dm_only_json || {}),
    updated_at: now_()
  };
  return upsertByKeys_(TABLES.THREAD_MATURATION, ["campaign_id", "thread_id"], row);
}



function writeLivingWorldTick_(item) {
  item.campaign_id = required_(item.campaign_id, "campaign_id");
  const tickId = item.tick_id || slug_((item.trigger || "tick") + "-" + now_());
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id,
    session_id: item.session_id || "",
    scene_id: item.scene_id || "",
    tick_id: tickId,
    time_passed: item.time_passed || "",
    trigger: item.trigger || "",
    visible_changes_json: safeJson_(item.visible_changes || item.visible_changes_json || {}),
    hidden_changes_json: safeJson_(item.hidden_changes || item.hidden_changes_json || item.dm_only || {}),
    affected_entities_json: safeJson_(item.affected_entities || item.affected_entities_json || []),
    notes: item.notes || ""
  };
  appendRowObject_(TABLES.LIVING_WORLD_TICKS, row);
  return { written: TABLES.LIVING_WORLD_TICKS, tick_id: tickId };
}


function getPlayContext_(campaignId, params) {
  return {
    ok: true,
    route: "play_context",
    campaign_id: campaignId,
    campaign: findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId) || null,
    current_state: findLatestByCampaign_(TABLES.CURRENT_STATE, campaignId) || defaultState_(campaignId),
    party_status: playerSafeRows_(readTable_(TABLES.PARTY_STATUS, { campaign_id: campaignId, limit: 5 }).records),
    characters: readTable_(TABLES.CAMPAIGN_CHARACTERS, { campaign_id: campaignId, limit: 100 }).records,
    character_state: readTable_(TABLES.CHARACTER_STATE, { campaign_id: campaignId, limit: 100 }).records,
    character_resources: readTable_(TABLES.CHARACTER_RESOURCES, { campaign_id: campaignId, limit: 300 }).records,
    character_conditions: readTable_(TABLES.CHARACTER_CONDITIONS, { campaign_id: campaignId, limit: 300 }).records,
    character_spellcasting: readTable_(TABLES.CHARACTER_SPELLCASTING, { campaign_id: campaignId, limit: 100 }).records,
    active_effects: readTable_(TABLES.CHARACTER_ACTIVE_EFFECTS, { campaign_id: campaignId, limit: 200 }).records,
    inventory_items: readTable_(TABLES.INVENTORY_ITEMS, { campaign_id: campaignId, limit: 300 }).records,
    recent_currency: readTable_(TABLES.CURRENCY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_party_ledger: readTable_(TABLES.PARTY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_inventory_ledger: readTable_(TABLES.INVENTORY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_rests: readTable_(TABLES.REST_EVENTS, { campaign_id: campaignId, limit: 20 }).records,
    companions: readTable_(TABLES.COMPANION_STATE, { campaign_id: campaignId, limit: 100 }).records,
    standing_orders: readTable_(TABLES.STANDING_ORDERS, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    scene_state: readTable_(TABLES.SCENE_STATE, { campaign_id: campaignId, limit: 10 }).records,
    known_map: readTable_(TABLES.KNOWN_MAP, { campaign_id: campaignId, limit: 20 }).records,
    quests: readTable_(TABLES.QUEST_LOG, { campaign_id: campaignId, limit: 100 }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: 100 }).records,
    relationships: playerSafeRows_(readTable_(TABLES.RELATIONSHIP_LEDGER, { campaign_id: campaignId, limit: 100 }).records),
    npc_memory: readTable_(TABLES.NPC_MEMORY, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    relationship_beats: readTable_(TABLES.RELATIONSHIP_BEATS, { campaign_id: campaignId, limit: 100 }).records,
    faction_agendas: readTable_(TABLES.FACTION_AGENDAS, { campaign_id: campaignId, limit: 100 }).records,
    rumor_reputation: readTable_(TABLES.RUMOR_REPUTATION, { campaign_id: campaignId, limit: 100 }).records,
    obligations: readTable_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    location_memory: readTable_(TABLES.LOCATION_MEMORY, { campaign_id: campaignId, limit: 100 }).records,
    social_callbacks: readTable_(TABLES.SOCIAL_CALLBACKS, { campaign_id: campaignId, status: "active", limit: 50 }).records,
    recent_deltas: readTable_(TABLES.SESSION_DELTAS, { campaign_id: campaignId, limit: 20 }).records,
    sheet_sync_issues: readTable_(TABLES.SHEET_SYNC_ISSUES, { campaign_id: campaignId, status: "open", limit: 50 }).records
  };
}

function getCharacterSheetView_(campaignId, params) {
  params = params || {};
  const characterId = params.character_id || "";
  return {
    ok: true,
    route: "character_sheet_view",
    campaign_id: campaignId,
    character_id: characterId,
    characters: readTable_(TABLES.CAMPAIGN_CHARACTERS, { campaign_id: campaignId, character_id: characterId, limit: 100 }).records,
    state: readTable_(TABLES.CHARACTER_STATE, { campaign_id: campaignId, character_id: characterId, limit: 100 }).records,
    resources: readTable_(TABLES.CHARACTER_RESOURCES, { campaign_id: campaignId, character_id: characterId, limit: 200 }).records,
    conditions: readTable_(TABLES.CHARACTER_CONDITIONS, { campaign_id: campaignId, character_id: characterId, limit: 200 }).records,
    spellcasting: readTable_(TABLES.CHARACTER_SPELLCASTING, { campaign_id: campaignId, character_id: characterId, limit: 50 }).records,
    active_effects: readTable_(TABLES.CHARACTER_ACTIVE_EFFECTS, { campaign_id: campaignId, target_id: characterId, limit: 100 }).records,
    inventory_items: readTable_(TABLES.INVENTORY_ITEMS, { campaign_id: campaignId, owner: characterId, limit: 200 }).records,
    attunement: readTable_(TABLES.ATTUNEMENT_LEDGER, { campaign_id: campaignId, character_id: characterId, limit: 100 }).records,
    sync_issues: readTable_(TABLES.SHEET_SYNC_ISSUES, { campaign_id: campaignId, subject_id: characterId, status: "open", limit: 100 }).records
  };
}

function getSceneContext_(campaignId, params) {
  params = params || {};
  const sceneId = params.scene_id || "";
  return {
    ok: true,
    route: "scene_context",
    campaign_id: campaignId,
    scene_id: sceneId,
    current_state: findLatestByCampaign_(TABLES.CURRENT_STATE, campaignId) || defaultState_(campaignId),
    scene_state: readTable_(TABLES.SCENE_STATE, { campaign_id: campaignId, scene_id: sceneId, limit: 20 }).records,
    known_map: readTable_(TABLES.KNOWN_MAP, { campaign_id: campaignId, limit: 20 }).records,
    locations: readTable_(TABLES.LOCATION_INDEX, { campaign_id: campaignId, limit: 100 }).records,
    inventory_items: readTable_(TABLES.INVENTORY_ITEMS, { campaign_id: campaignId, limit: 300 }).records,
    recent_inventory_ledger: readTable_(TABLES.INVENTORY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_party_ledger: readTable_(TABLES.PARTY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    location_memory: readTable_(TABLES.LOCATION_MEMORY, { campaign_id: campaignId, limit: 100 }).records,
    standing_orders: readTable_(TABLES.STANDING_ORDERS, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: 100 }).records
  };
}


function getCombatContext_(campaignId, params) {
  params = params || {};
  const sceneId = params.scene_id || "";
  return {
    ok: true,
    route: "combat_context",
    campaign_id: campaignId,
    scene_id: sceneId,
    current_state: findLatestByCampaign_(TABLES.CURRENT_STATE, campaignId) || defaultState_(campaignId),
    recent_deltas: readTable_(TABLES.SESSION_DELTAS, { campaign_id: campaignId, limit: 20 }).records,
    scene_state: readTable_(TABLES.SCENE_STATE, { campaign_id: campaignId, scene_id: sceneId, limit: 20 }).records,
    known_map: readTable_(TABLES.KNOWN_MAP, { campaign_id: campaignId, limit: 50 }).records,
    locations: readTable_(TABLES.LOCATION_INDEX, { campaign_id: campaignId, limit: 100 }).records,
    location_memory: readTable_(TABLES.LOCATION_MEMORY, { campaign_id: campaignId, limit: 100 }).records,
    characters: readTable_(TABLES.CHARACTER_STATE, { campaign_id: campaignId, limit: 100 }).records,
    resources: readTable_(TABLES.CHARACTER_RESOURCES, { campaign_id: campaignId, limit: 300 }).records,
    conditions: readTable_(TABLES.CHARACTER_CONDITIONS, { campaign_id: campaignId, limit: 300 }).records,
    spellcasting: readTable_(TABLES.CHARACTER_SPELLCASTING, { campaign_id: campaignId, limit: 200 }).records,
    active_effects: readTable_(TABLES.CHARACTER_ACTIVE_EFFECTS, { campaign_id: campaignId, limit: 200 }).records,
    companions: readTable_(TABLES.COMPANION_STATE, { campaign_id: campaignId, limit: 100 }).records,
    party_status: readTable_(TABLES.PARTY_STATUS, { campaign_id: campaignId, limit: 20 }).records,
    standing_orders: readTable_(TABLES.STANDING_ORDERS, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    inventory_items: readTable_(TABLES.INVENTORY_ITEMS, { campaign_id: campaignId, limit: 300 }).records,
    recent_inventory_ledger: readTable_(TABLES.INVENTORY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_party_ledger: readTable_(TABLES.PARTY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_currency_ledger: readTable_(TABLES.CURRENCY_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    recent_attunement_ledger: readTable_(TABLES.ATTUNEMENT_LEDGER, { campaign_id: campaignId, limit: 100 }).records,
    entities: readTable_(TABLES.ENTITY_INDEX, { campaign_id: campaignId, limit: 200 }).records,
    relationships: playerSafeRows_(readTable_(TABLES.RELATIONSHIP_LEDGER, { campaign_id: campaignId, limit: 100 }).records),
    npc_memory: readTable_(TABLES.NPC_MEMORY, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    faction_agendas: readTable_(TABLES.FACTION_AGENDAS, { campaign_id: campaignId, limit: 100 }).records,
    faction_operations: readTable_(TABLES.FACTION_OPERATIONS, { campaign_id: campaignId, limit: 100 }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: 150 }).records,
    quests: readTable_(TABLES.QUEST_LOG, { campaign_id: campaignId, limit: 100 }).records,
    source_documents: readTable_(TABLES.CAMPAIGN_SOURCE_DOCUMENTS, { campaign_id: campaignId, limit: 100 }).records,
    rulings: readTable_(TABLES.RULES_RULINGS_LEDGER, { campaign_id: campaignId, limit: 50 }).records,
    sync_errors: readTable_(TABLES.SYNC_ERRORS, { campaign_id: campaignId, limit: 20 }).records
  };
}

function getRestContext_(campaignId, params) {
  return {
    ok: true,
    route: "rest_context",
    campaign_id: campaignId,
    party_status: playerSafeRows_(readTable_(TABLES.PARTY_STATUS, { campaign_id: campaignId, limit: 5 }).records),
    characters: readTable_(TABLES.CHARACTER_STATE, { campaign_id: campaignId, limit: 100 }).records,
    resources: readTable_(TABLES.CHARACTER_RESOURCES, { campaign_id: campaignId, limit: 200 }).records,
    conditions: readTable_(TABLES.CHARACTER_CONDITIONS, { campaign_id: campaignId, limit: 200 }).records,
    spellcasting: readTable_(TABLES.CHARACTER_SPELLCASTING, { campaign_id: campaignId, limit: 100 }).records,
    active_effects: readTable_(TABLES.CHARACTER_ACTIVE_EFFECTS, { campaign_id: campaignId, limit: 100 }).records,
    companions: readTable_(TABLES.COMPANION_STATE, { campaign_id: campaignId, limit: 100 }).records,
    standing_orders: readTable_(TABLES.STANDING_ORDERS, { campaign_id: campaignId, status: "active", limit: 100 }).records,
    rest_events: readTable_(TABLES.REST_EVENTS, { campaign_id: campaignId, limit: 20 }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: 100 }).records
  };
}



function getRoleplayContext_(campaignId, params) {
  params = params || {};
  return {
    ok: true,
    route: "roleplay_context",
    campaign_id: campaignId,
    entities: readTable_(TABLES.ENTITY_INDEX, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    relationships: readTable_(TABLES.RELATIONSHIP_LEDGER, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    npc_memory: readTable_(TABLES.NPC_MEMORY, { campaign_id: campaignId, status: params.status || "active", limit: Number(params.limit || 100) }).records,
    relationship_beats: readTable_(TABLES.RELATIONSHIP_BEATS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    faction_agendas: readTable_(TABLES.FACTION_AGENDAS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    faction_operations: readTable_(TABLES.FACTION_OPERATIONS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    rumor_reputation: readTable_(TABLES.RUMOR_REPUTATION, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    promises_obligations: readTable_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: campaignId, status: params.status || "", limit: Number(params.limit || 100) }).records,
    companion_arcs: readTable_(TABLES.COMPANION_ARCS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    location_memory: readTable_(TABLES.LOCATION_MEMORY, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    social_callbacks: readTable_(TABLES.SOCIAL_CALLBACKS, { campaign_id: campaignId, status: params.status || "active", limit: Number(params.limit || 100) }).records,
    living_world_ticks: readTable_(TABLES.LIVING_WORLD_TICKS, { campaign_id: campaignId, limit: 20 }).records
  };
}

function getNpcContext_(campaignId, params) {
  params = params || {};
  const npcId = params.npc_id || params.entity_id || params.subject_id || "";
  return {
    ok: true,
    route: "npc_context",
    campaign_id: campaignId,
    npc_id: npcId,
    entity: npcId ? findFirstByKey_(TABLES.ENTITY_INDEX, "entity_id", npcId) : null,
    memory: readTable_(TABLES.NPC_MEMORY, { campaign_id: campaignId, npc_id: npcId, status: params.status || "active", limit: Number(params.limit || 100) }).records,
    relationship_beats: readTable_(TABLES.RELATIONSHIP_BEATS, { campaign_id: campaignId, target_entity: npcId, limit: Number(params.limit || 100) }).records,
    callbacks: readTable_(TABLES.SOCIAL_CALLBACKS, { campaign_id: campaignId, status: "active", limit: Number(params.limit || 50) }).records
  };
}

function getFactionContext_(campaignId, params) {
  params = params || {};
  const factionId = params.faction_id || params.entity_id || "";
  return {
    ok: true,
    route: "faction_context",
    campaign_id: campaignId,
    faction_id: factionId,
    entity: factionId ? findFirstByKey_(TABLES.ENTITY_INDEX, "entity_id", factionId) : null,
    agendas: readTable_(TABLES.FACTION_AGENDAS, { campaign_id: campaignId, faction_id: factionId, limit: Number(params.limit || 100) }).records,
    operations: readTable_(TABLES.FACTION_OPERATIONS, { campaign_id: campaignId, faction_id: factionId, limit: Number(params.limit || 100) }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    rumors: readTable_(TABLES.RUMOR_REPUTATION, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records
  };
}

function getRelationshipContext_(campaignId, params) {
  params = params || {};
  return {
    ok: true,
    route: "relationship_context",
    campaign_id: campaignId,
    source_entity: params.source_entity || "",
    target_entity: params.target_entity || "",
    relationships: readTable_(TABLES.RELATIONSHIP_LEDGER, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    beats: readTable_(TABLES.RELATIONSHIP_BEATS, { campaign_id: campaignId, limit: Number(params.limit || 200) }).records,
    obligations: readTable_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: campaignId, status: params.status || "", limit: Number(params.limit || 100) }).records
  };
}

function getLivingWorldContext_(campaignId, params) {
  params = params || {};
  return {
    ok: true,
    route: "living_world_context",
    campaign_id: campaignId,
    faction_agendas: readTable_(TABLES.FACTION_AGENDAS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    faction_operations: readTable_(TABLES.FACTION_OPERATIONS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    clocks: readTable_(TABLES.CLOCK_LOG, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    rumors: readTable_(TABLES.RUMOR_REPUTATION, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    obligations: readTable_(TABLES.PROMISES_OBLIGATIONS, { campaign_id: campaignId, status: "active", limit: Number(params.limit || 100) }).records,
    location_memory: readTable_(TABLES.LOCATION_MEMORY, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    social_callbacks: readTable_(TABLES.SOCIAL_CALLBACKS, { campaign_id: campaignId, status: "active", limit: Number(params.limit || 50) }).records,
    recent_ticks: readTable_(TABLES.LIVING_WORLD_TICKS, { campaign_id: campaignId, limit: 20 }).records,
    worldline_state: readTable_(TABLES.WORLDLINE_STATE, { campaign_id: campaignId, limit: Number(params.limit || 20) }).records,
    threat_agendas: readTable_(TABLES.THREAT_AGENDAS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    declined_hooks: readTable_(TABLES.DECLINED_HOOKS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    recent_offscreen_actor_turns: readTable_(TABLES.OFFSCREEN_ACTOR_TURNS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    ordinary_life_state: readTable_(TABLES.ORDINARY_LIFE_STATE, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    property_business: readTable_(TABLES.PROPERTY_BUSINESS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    civic_status: readTable_(TABLES.CIVIC_STATUS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    recent_witnessed_events: readTable_(TABLES.WITNESSED_EVENTS, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records,
    thread_maturation: readTable_(TABLES.THREAD_MATURATION, { campaign_id: campaignId, limit: Number(params.limit || 100) }).records
  };
}


function writeSyncError_(item) {
  item = item || {};
  const row = {
    timestamp: now_(),
    campaign_id: item.campaign_id || "",
    route: item.route || "",
    error: item.error || "",
    message: item.message || "",
    blocked_reason: item.blocked_reason || "",
    reconciliation_required: defined_(item.reconciliation_required) ? item.reconciliation_required : "",
    transaction_type: item.transaction_type || "",
    state_preconditions_json: safeJson_(item.state_preconditions || item.state_preconditions_json || {}),
    payload_json: item.payload_json || safeJson_(item.payload || item),
    error_id: item.error_id || item.issue_id || item.status_id || ("ERR_" + shortId_()),
    status: item.status || "open",
    resolved_at: item.resolved_at || (isInactiveStatus_(item.status || "") ? now_() : ""),
    resolution_summary: item.resolution_summary || item.resolution_notes || item.summary || "",
    superseded_by: item.superseded_by || item.superseded_by_error_id || ""
  };
  appendRowObject_(TABLES.SYNC_ERRORS, row);
  return { written: TABLES.SYNC_ERRORS, error: row.error };
}


function firstHeaderIndex_(headers, candidates) {
  headers = headers || [];
  candidates = candidates || [];
  for (let i = 0; i < candidates.length; i++) {
    const idx = headers.indexOf(candidates[i]);
    if (idx >= 0) return idx;
  }
  return -1;
}


function lifecycleIdFieldForTable_(tableName) {
  if (tableName === TABLES.SYNC_ERRORS) return "error_id";
  if (tableName === TABLES.SHEET_SYNC_ISSUES) return "issue_id";
  if (tableName === TABLES.CHARACTER_CONDITIONS) return "condition_id";
  if (tableName === TABLES.CHARACTER_ACTIVE_EFFECTS) return "effect_id";
  return "";
}

function buildLifecycleLatestMap_(tableName, headers, values, campaignId) {
  const idField = lifecycleIdFieldForTable_(tableName);
  if (!idField) return null;
  const idIdx = headers.indexOf(idField);
  if (idIdx < 0) return null;
  const campaignIdx = headers.indexOf("campaign_id");
  const latest = {};
  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    if (campaignId && campaignIdx >= 0 && String(row[campaignIdx]) !== String(campaignId)) continue;
    const id = String(row[idIdx] || "");
    if (!id) continue;
    latest[id] = row;
  }
  return latest;
}

function isStaleLifecycleRow_(tableName, headers, row, latestMap) {
  if (!latestMap) return false;
  const idField = lifecycleIdFieldForTable_(tableName);
  if (!idField) return false;
  const idIdx = headers.indexOf(idField);
  if (idIdx < 0) return false;
  const id = String(row[idIdx] || "");
  if (!id) return false;
  const latest = latestMap[id];
  return latest && latest !== row;
}


function readTable_(tableNameOrRoute, params) {
  setupCampaignVault();
  params = params || {};
  const tableName = ROUTE_TO_TABLE[String(tableNameOrRoute).toLowerCase()] || tableNameOrRoute;
  if (!HEADERS[tableName]) throw new Error("Unknown table: " + tableName);
  const campaignId = params.campaign_id || "";
  const status = params.status || "";
  const draftStatus = params.draft_status || "";
  const bindingStatus = params.binding_status || "";
  const search = String(params.search || params.q || "").toLowerCase().trim();
  const characterId = params.character_id || "";
  const targetId = params.target_id || "";
  const setupId = params.setup_id || "";
  const itemId = params.item_id || "";
  const issueId = params.issue_id || params.status_id || "";
  const secretId = params.secret_id || "";
  const transactionId = params.transaction_id || params.attunement_id || "";
  const conditionId = params.condition_id || "";
  const effectId = params.effect_id || "";
  const resourceId = params.resource_id || "";
  const errorId = params.error_id || "";
  const requestId = params.request_id || "";
  const batchId = params.batch_id || "";
  const rollId = params.roll_id || "";
  const activeOnly = bool_(params.active_only, false);
  const includeHistory = bool_(params.include_history, false);
  const questId = params.quest_id || "";
  const clockId = params.clock_id || "";
  const rulingId = params.ruling_id || "";
  const topic = params.topic || "";
  const sceneId = params.scene_id || "";
  const subjectId = params.subject_id || "";
  const owner = params.owner || "";
  const npcId = params.npc_id || "";
  const factionId = params.faction_id || "";
  const locationId = params.location_id || "";
  const companionId = params.companion_id || "";
  const entityType = params.entity_type || "";
  const xpEventId = params.xp_event_id || "";
  const sourceEntity = params.source_entity || "";
  const targetEntity = params.target_entity || "";
  const relationshipId = params.relationship_id || params.beat_id || "";
  const beatId = params.beat_id || "";
  const exportId = params.export_id || "";
  const importId = params.import_id || "";
  const exportType = params.export_type || "";
  const importType = params.import_type || "";
  const sourceCampaignId = params.source_campaign_id || "";
  const targetCampaignId = params.target_campaign_id || "";
  const approvalStatus = params.approval_status || "";
  const validationStatus = params.validation_status || "";
  const weatherId = params.weather_id || "";
  const logisticsId = params.logistics_id || "";
  const segmentId = params.segment_id || "";
  const interactionId = params.interaction_id || "";
  const merchantId = params.merchant_id || "";
  const routeId = params.route_id || "";
  const limit = Math.min(Math.max(Number(params.limit || 25), 1), 200);
  if (tableName === TABLES.CHARACTER_CONDITIONS && activeOnly && !includeHistory && campaignId && characterId) {
    reconcileHpConditionContradictions_(campaignId, characterId);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(tableName);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return { ok: true, route: "table", table: tableName, records: [] };
  const headers = values[0].map(String);
  const lifecycleLatestById = buildLifecycleLatestMap_(tableName, headers, values, campaignId);
  let records = values.slice(1).filter(function(row) {
    if (campaignId) {
      const idx = headers.indexOf("campaign_id");
      if (idx >= 0 && String(row[idx]) !== String(campaignId)) return false;
    }
    if (status) {
      const idx = headers.indexOf("status");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(status).toLowerCase()) return false;
    }
    if (draftStatus) {
      const idx = headers.indexOf("draft_status");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(draftStatus).toLowerCase()) return false;
    }
    if (bindingStatus) {
      const idx = headers.indexOf("binding_status");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(bindingStatus).toLowerCase()) return false;
    }
    if (characterId) {
      const idx = headers.indexOf("character_id");
      const targetIdxForCharacter = headers.indexOf("target_id");
      if (idx >= 0) {
        if (String(row[idx]) !== String(characterId)) return false;
      } else if (targetIdxForCharacter >= 0 && String(row[targetIdxForCharacter]) !== String(characterId)) {
        return false;
      }
    }
    if (targetId) {
      const idx = headers.indexOf("target_id");
      const aliasIdx = firstHeaderIndex_(headers, ["setup_id", "quest_id", "clock_id", "ruling_id", "secret_id", "map_id", "item_id", "issue_id", "relationship_id", "xp_event_id", "transaction_id"]);
      if (idx >= 0) {
        if (String(row[idx]) !== String(targetId)) return false;
      } else if (aliasIdx >= 0 && String(row[aliasIdx]) !== String(targetId)) {
        return false;
      }
    }
    if (setupId) {
      const idx = headers.indexOf("setup_id");
      if (idx >= 0 && String(row[idx]) !== String(setupId)) return false;
    }
    if (itemId) {
      const idx = headers.indexOf("item_id");
      if (idx >= 0 && String(row[idx]) !== String(itemId)) return false;
    }
    if (issueId) {
      const idx = headers.indexOf("issue_id");
      if (idx >= 0 && String(row[idx]) !== String(issueId)) return false;
    }
    if (secretId) {
      const idx = headers.indexOf("secret_id");
      if (idx >= 0 && String(row[idx]) !== String(secretId)) return false;
    }
    if (transactionId) {
      const idx = headers.indexOf("transaction_id");
      if (idx >= 0 && String(row[idx]) !== String(transactionId)) return false;
    }
    if (conditionId) {
      const idx = headers.indexOf("condition_id");
      if (idx >= 0 && String(row[idx]) !== String(conditionId)) return false;
    }
    if (effectId) {
      const idx = headers.indexOf("effect_id");
      if (idx >= 0 && String(row[idx]) !== String(effectId)) return false;
    }
    if (resourceId) {
      const idx = headers.indexOf("resource_id");
      if (idx >= 0 && String(row[idx]) !== String(resourceId)) return false;
    }
    if (errorId) {
      const idx = headers.indexOf("error_id");
      if (idx >= 0 && String(row[idx]) !== String(errorId)) return false;
    }
    if (requestId) {
      const idx = headers.indexOf("request_id");
      if (idx >= 0 && String(row[idx]) !== String(requestId)) return false;
    }
    if (batchId) {
      const idx = headers.indexOf("batch_id");
      if (idx >= 0 && String(row[idx]) !== String(batchId)) return false;
    }
    if (rollId) {
      const idx = headers.indexOf("roll_id");
      if (idx >= 0 && String(row[idx]) !== String(rollId)) return false;
    }
    if (activeOnly && !includeHistory) {
      if (isStaleLifecycleRow_(tableName, headers, row, lifecycleLatestById)) return false;
      const statusIdx = headers.indexOf("status");
      const activeIdx = headers.indexOf("active");
      if (statusIdx >= 0 && isInactiveStatus_(row[statusIdx])) return false;
      if (activeIdx >= 0 && String(row[activeIdx]).toLowerCase() === "false") return false;
    }
    if (questId) {
      const idx = headers.indexOf("quest_id");
      if (idx >= 0 && String(row[idx]) !== String(questId)) return false;
    }
    if (clockId) {
      const idx = headers.indexOf("clock_id");
      if (idx >= 0 && String(row[idx]) !== String(clockId)) return false;
    }
    if (rulingId) {
      const idx = headers.indexOf("ruling_id");
      if (idx >= 0 && String(row[idx]) !== String(rulingId)) return false;
    }
    if (topic) {
      const idx = headers.indexOf("topic");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(topic).toLowerCase()) return false;
    }
    if (sceneId) {
      const idx = headers.indexOf("scene_id");
      if (idx >= 0 && String(row[idx]) !== String(sceneId)) return false;
    }
    if (subjectId) {
      const idx = headers.indexOf("subject_id");
      if (idx >= 0 && String(row[idx]) !== String(subjectId)) return false;
    }
    if (owner) {
      const idx = headers.indexOf("owner");
      if (idx >= 0 && String(row[idx]) !== String(owner)) return false;
    }
    if (npcId) {
      const idx = headers.indexOf("npc_id");
      if (idx >= 0 && String(row[idx]) !== String(npcId)) return false;
    }
    if (factionId) {
      const idx = headers.indexOf("faction_id");
      if (idx >= 0 && String(row[idx]) !== String(factionId)) return false;
    }
    if (locationId) {
      const idx = headers.indexOf("location_id");
      if (idx >= 0 && String(row[idx]) !== String(locationId)) return false;
    }
    if (companionId) {
      const idx = headers.indexOf("companion_id");
      if (idx >= 0 && String(row[idx]) !== String(companionId)) return false;
    }
    if (entityType) {
      const idx = headers.indexOf("entity_type");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(entityType).toLowerCase()) return false;
    }
    if (xpEventId) {
      const idx = headers.indexOf("xp_event_id");
      if (idx >= 0 && String(row[idx]) !== String(xpEventId)) return false;
    }
    if (sourceEntity) {
      const idx = headers.indexOf("source_entity");
      if (idx >= 0 && String(row[idx]) !== String(sourceEntity)) return false;
    }
    if (targetEntity) {
      const idx = headers.indexOf("target_entity");
      if (idx >= 0 && String(row[idx]) !== String(targetEntity)) return false;
    }
    if (relationshipId) {
      const idx = firstHeaderIndex_(headers, ["relationship_id", "beat_id"]);
      if (idx >= 0 && String(row[idx]) !== String(relationshipId)) return false;
    }
    if (beatId) {
      const idx = headers.indexOf("beat_id");
      if (idx >= 0 && String(row[idx]) !== String(beatId)) return false;
    }
    if (exportId) {
      const idx = headers.indexOf("export_id");
      if (idx >= 0 && String(row[idx]) !== String(exportId)) return false;
    }
    if (importId) {
      const idx = headers.indexOf("import_id");
      if (idx >= 0 && String(row[idx]) !== String(importId)) return false;
    }
    if (exportType) {
      const idx = headers.indexOf("export_type");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(exportType).toLowerCase()) return false;
    }
    if (importType) {
      const idx = headers.indexOf("import_type");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(importType).toLowerCase()) return false;
    }
    if (sourceCampaignId) {
      const idx = headers.indexOf("source_campaign_id");
      if (idx >= 0 && String(row[idx]) !== String(sourceCampaignId)) return false;
    }
    if (targetCampaignId) {
      const idx = headers.indexOf("target_campaign_id");
      if (idx >= 0 && String(row[idx]) !== String(targetCampaignId)) return false;
    }
    if (approvalStatus) {
      const idx = headers.indexOf("approval_status");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(approvalStatus).toLowerCase()) return false;
    }
    if (validationStatus) {
      const idx = headers.indexOf("validation_status");
      if (idx >= 0 && String(row[idx]).toLowerCase() !== String(validationStatus).toLowerCase()) return false;
    }
    if (weatherId) {
      const idx = headers.indexOf("weather_id");
      if (idx >= 0 && String(row[idx]) !== String(weatherId)) return false;
    }
    if (logisticsId) {
      const idx = headers.indexOf("logistics_id");
      if (idx >= 0 && String(row[idx]) !== String(logisticsId)) return false;
    }
    if (segmentId) {
      const idx = headers.indexOf("segment_id");
      if (idx >= 0 && String(row[idx]) !== String(segmentId)) return false;
    }
    if (interactionId) {
      const idx = headers.indexOf("interaction_id");
      if (idx >= 0 && String(row[idx]) !== String(interactionId)) return false;
    }
    if (merchantId) {
      const idx = headers.indexOf("merchant_id");
      if (idx >= 0 && String(row[idx]) !== String(merchantId)) return false;
    }
    if (routeId) {
      const idx = headers.indexOf("route_id");
      if (idx >= 0 && String(row[idx]) !== String(routeId)) return false;
    }
    if (search) {
      const searchable = row.map(function(cell) { return String(cell || "").toLowerCase(); }).join(" ");
      if (searchable.indexOf(search) < 0) return false;
    }
    return true;
  }).map(function(row) {
    return rowToObject_(headers, row);
  });
  records = records.slice(Math.max(records.length - limit, 0)).reverse();
  return { ok: true, route: "table", table: tableName, campaign_id: campaignId, records: records };
}

function findLatestByCampaign_(tableName, campaignId) {
  const result = readTable_(tableName, { campaign_id: campaignId, limit: 1 });
  return result.records && result.records.length ? result.records[0] : null;
}

function upsertByKeys_(tableName, keyFields, rowObj) {
  setupCampaignVault();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, tableName);
  const headers = ensureHeaders_(sheet, HEADERS[tableName]);
  const values = sheet.getDataRange().getValues();
  let targetRow = -1;
  for (let r = 1; r < values.length; r++) {
    const matches = keyFields.every(function(key) {
      const idx = headers.indexOf(key);
      return idx >= 0 && String(values[r][idx]) === String(rowObj[key]);
    });
    if (matches) {
      targetRow = r + 1;
      break;
    }
  }
  const row = headers.map(function(header) {
    return defined_(rowObj[header]) ? rowObj[header] : "";
  });
  if (targetRow > 0) {
    sheet.getRange(targetRow, 1, 1, headers.length).setValues([row]);
    return { written: tableName, mode: "updated", keys: pick_(rowObj, keyFields) };
  }
  sheet.appendRow(row);
  return { written: tableName, mode: "inserted", keys: pick_(rowObj, keyFields) };
}

function appendRowObject_(tableName, rowObj) {
  setupCampaignVault();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, tableName);
  const headers = ensureHeaders_(sheet, HEADERS[tableName]);
  const row = headers.map(function(header) {
    return defined_(rowObj[header]) ? rowObj[header] : "";
  });
  sheet.appendRow(row);
}

function findFirstByKey_(tableName, keyField, keyValue) {
  setupCampaignVault();
  if (!keyValue) return null;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, tableName);
  const headers = ensureHeaders_(sheet, HEADERS[tableName]);
  const values = sheet.getDataRange().getValues();
  const keyIdx = headers.indexOf(keyField);
  if (keyIdx < 0) return null;
  for (let r = 1; r < values.length; r++) {
    if (String(values[r][keyIdx]) === String(keyValue)) {
      return rowToObject_(headers, values[r]);
    }
  }
  return null;
}

function findFirstByKeys_(tableName, keyMap) {
  setupCampaignVault();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ensureSheet_(ss, tableName);
  const headers = ensureHeaders_(sheet, HEADERS[tableName]);
  const values = sheet.getDataRange().getValues();
  const keys = Object.keys(keyMap || {});
  if (!keys.length) return null;
  const idxs = keys.map(function(key) { return headers.indexOf(key); });
  if (idxs.some(function(idx) { return idx < 0; })) return null;

  for (let r = 1; r < values.length; r++) {
    let match = true;
    for (let i = 0; i < keys.length; i++) {
      if (String(values[r][idxs[i]]) !== String(keyMap[keys[i]])) {
        match = false;
        break;
      }
    }
    if (match) {
      return rowToObject_(headers, values[r]);
    }
  }
  return null;
}


function campaignExists_(campaignId) {
  return !!findFirstByKey_(TABLES.CAMPAIGNS, "campaign_id", campaignId);
}

function makeSetupId_(seed) {
  return "SETUP_" + slug_(seed || "campaign").toUpperCase().replace(/-/g, "_") + "_" + shortId_();
}

function makeCampaignId_(seed) {
  const year = String(new Date().getFullYear());
  return slug_(seed || "campaign").toUpperCase().replace(/-/g, "_").slice(0, 40) + "_" + year + "_" + shortId_();
}

function shortId_() {
  return Utilities.getUuid().replace(/-/g, "").slice(0, 8).toUpperCase();
}

function summarizeValue_(value) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value === "string") return value.slice(0, 500);
  try {
    return JSON.stringify(value).slice(0, 500);
  } catch (err) {
    return String(value).slice(0, 500);
  }
}

function ensureSheet_(ss, sheetName) {
  return ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
}

function ensureHeaders_(sheet, expectedHeaders) {
  const range = sheet.getRange(1, 1, 1, expectedHeaders.length);
  const current = range.getValues()[0];
  const currentText = current.map(String);
  const missingOrDifferent = expectedHeaders.some(function(header, index) {
    return currentText[index] !== header;
  });
  if (missingOrDifferent) {
    range.setValues([expectedHeaders]);
    sheet.setFrozenRows(1);
  }
  return expectedHeaders;
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  return JSON.parse(e.postData.contents);
}

function requireToken_(incoming) {
  const expected = PropertiesService.getScriptProperties().getProperty("ACTION_TOKEN") || DEFAULT_ACTION_TOKEN;
  if (!incoming || String(incoming) !== String(expected)) {
    throw new Error("Unauthorized Campaign Vault request.");
  }
}

function required_(value, name) {
  if (value === undefined || value === null || String(value).trim() === "") {
    throw new Error("Missing required field: " + name);
  }
  return String(value);
}

function defaultState_(campaignId) {
  return {
    campaign_id: campaignId,
    state_json: "{}",
    player_safe_json: "{}",
    dm_only_json: "{}",
    active_scene: "",
    current_location: "",
    session_id: "",
    updated_at: ""
  };
}

function rowToObject_(headers, row) {
  const obj = {};
  headers.forEach(function(header, i) {
    obj[header] = row[i];
  });
  return obj;
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function now_() {
  return new Date().toISOString();
}

function safeJson_(value) {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  return JSON.stringify(value);
}

function parseJsonCell_(value, fallback) {
  if (!value) return fallback;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(String(value));
  } catch (err) {
    return fallback;
  }
}

function deepMerge_(target, source) {
  const output = Object.assign({}, target || {});
  Object.keys(source || {}).forEach(function(key) {
    if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])) {
      output[key] = deepMerge_(output[key] || {}, source[key]);
    } else {
      output[key] = source[key];
    }
  });
  return output;
}

function asArray_(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function bool_(value, defaultValue) {
  if (value === undefined || value === null || value === "") return !!defaultValue;
  if (typeof value === "boolean") return value;

  const text = String(value).toLowerCase().trim();
  if (["true", "1", "yes", "y"].indexOf(text) >= 0) return true;
  if (["false", "0", "no", "n"].indexOf(text) >= 0) return false;
  return !!defaultValue;
}

function defined_(value) {
  return value !== undefined && value !== null;
}

function pick_(obj, keys) {
  const out = {};
  keys.forEach(function(key) {
    out[key] = obj[key];
  });
  return out;
}

function slug_(value) {
  return String(value || "item")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80) || "item";
}
