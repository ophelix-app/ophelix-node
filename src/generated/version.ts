// Généré par sdks/scripts/generate.ts depuis la spécification OpenAPI : ne pas modifier.

/** La version de l'API que cette version de la bibliothèque épingle. */
export const API_VERSION = '2026-11-01'

/**
 * Les langues de l'option `language`, envoyée dans l'en-tête `Accept-Language`.
 *
 * Langue des messages d'erreur : `fr` par défaut, `en` pour l'anglais. Les codes d'erreur ne changent pas.
 */
export const LANGUAGES = ["fr","en"] as const

/** Une langue de l'API. */
export type Language = (typeof LANGUAGES)[number]

/** La version de la bibliothèque, reprise de package.json. */
export const VERSION = '0.2.0'

/** La classe de chaque valeur de `object`. */
export const OBJECT_NAMES = ["act","adri_call","aldi_call","bank_statement","bank_transaction","batch","billing_session","billing_system","browser_origin","browser_session","ccam_referential_change","certification","claim","claim_duplicate","claim_follow_up","claim_import","claim_line","claim_validation","complaint_report","complaint_report_contents","complementary_formulas","coverage","digital_prescription","event","exam_voucher","insi_batch","insi_call","invoice","list","onboarding_session","patient","patient_erasure","patient_export","payment","payout","ping","practice","practice_situation","practitioner","prescription_references","prescription_slip","prior_agreement","quote","quote_line","referential_version","rejection","remittance","replacement_session","request","screening_envelope","screening_envelope_contents","screening_file","simulated_card_read","site","site_overview","status","supporting_document","supporting_document_batch","supporting_document_disc","supporting_document_disc_file","supporting_document_file","test_feed","test_scenarios","treating_doctor_declaration","treating_doctor_lookup","upcoming_batches","usage","vitale_app_call","vitale_app_context","webhook_delivery","webhook_endpoint","workstation","workstation_action","workstation_challenge","workstation_pairing_code"] as const
