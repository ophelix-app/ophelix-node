// Généré par sdks/scripts/generate.ts depuis la spécification OpenAPI : ne pas modifier.

import type { ExpandParams, ListParams } from '../params'

/* Énumérations. */

export type ActSearchField = 'short_label' | 'label' | 'general_conditions' | 'excluding_notes' | 'comprising_notes' | 'with_or_without_notes' | 'definition_notes' | 'example_notes' | 'code_also_notes' | 'implicit_modifier_notes' | 'including_notes' | 'unstructured_notes' | 'notes'
export type ActSearchType = 'keyword' | 'code'
export type AdriCallOutcome = 'answered' | 'fault' | 'unusable'
export type AgentStatus = 'up_to_date' | 'update_available' | 'outdated'
export type AldiCallOutcome = 'answered' | 'fault' | 'unusable'
export type AttestedSituation = 'state_medical_aid' | 'c2s' | 'leaving_c2s' | 'passing_migrant' | 'attack_victim'
export type BankTransactionSource = 'statement' | 'manual'
export type BankTransactionStatus = 'matched' | 'unmatched'
export type BatchStatus = 'created' | 'sent' | 'acknowledged' | 'failed'
export type BillingSessionFailure = 'practitioner_not_ready' | 'practitioner_suspended' | 'organization_suspended'
export type BillingSessionPage = 'new_claim' | 'claims'
export type BillingSessionStatus = 'open' | 'complete' | 'abandoned' | 'failed' | 'expired'
export type BrowserComponent = 'patient' | 'acts' | 'claim_summary' | 'claim_timeline' | 'practitioner_onboarding'
export type CcamReferentialAction = 'modified' | 'cancelled'
export type ClaimInsuranceNature = 'sickness' | 'maternity' | 'work_accident' | 'free_medical_care'
export type ClaimKind = 'fse' | 'dre'
export type ClaimLineNomenclature = 'ngap' | 'ccam' | 'lpp' | 'biology' | 'medication'
export type ClaimMode = 'secured' | 'degraded' | 'sesam_sans_vitale'
export type ClaimStatus = 'draft' | 'ready' | 'secured' | 'batched' | 'transmitted' | 'acknowledged' | 'paid' | 'partially_paid' | 'adjusted' | 'rejected' | 'flagged' | 'canceled' | 'reissued'
export type ClaimSupportingDocumentStatus = 'pending' | 'attached' | 'sent' | 'acknowledged' | 'rejected' | 'paper' | 'disc'
export type ComplaintReportStatus = 'queued' | 'sent' | 'accepted' | 'rejected' | 'failed'
export type ComplementaryManagement = 'single' | 'separate'
export type CoverageRights = 'open' | 'closed'
export type CoverageSource = 'vitale_card' | 'vitale_app' | 'adri' | 'manual'
export type DigitalPrescriptionStatus = 'retrieved' | 'executed'
export type DreCancellationReason = 'amo_rejection' | 'wrong_recipient' | 'wrong_member_number' | 'replaced'
export type DuplicateDocument = 'fse' | 'dre'
export type IdentityDocument = 'identity_card' | 'passport' | 'residence_permit' | 'electronic_identity' | 'trusted_third_party' | 'vitale_app' | 'family_record_book' | 'none'
export type ImportRefusal = 'patient_not_found' | 'patient_ambiguous' | 'patient_unidentified' | 'insurance_nature_unknown' | 'service_date_invalid' | 'incomplete_request' | 'no_billable_line' | 'amount_only' | 'modifier_not_supported' | 'catalogue_not_supported' | 'line_invalid' | 'out_of_place'
export type InsiAuthentication = 'cps' | 'certificate_auto' | 'certificate_manual' | 'psc'
export type InsiOperation = 'search_with_card' | 'search_with_traits' | 'verify' | 'batch_deposit' | 'batch_retrieval'
export type InsiOutcome = 'found' | 'not_found' | 'multiple' | 'verified' | 'not_verified' | 'fault' | 'unusable'
export type InvoiceKind = 'usage' | 'entry_fee' | 'late_fees'
export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'uncollectible' | 'void'
export type OnboardingSessionStatus = 'open' | 'complete' | 'expired'
export type OnboardingStep = 'workstation' | 'card' | 'situation' | 'control' | 'transmission' | 'done'
export type PairingCodeStatus = 'pending' | 'paired' | 'expired' | 'cancelled'
export type PairingStage = 'waiting' | 'connecting' | 'stalled' | 'agent_outdated' | 'already_paired'
export type PartState = 'paid' | 'rejected' | 'deferred'
export type PatientQuality = 'insured' | 'spouse' | 'child' | 'other'
export type PaymentType = 'liquidation' | 'regularization' | 'one_off_payment' | 'one_off_deduction'
export type PayoutStatus = 'pending' | 'reconciled' | 'discrepancy'
export type PracticeMode = 'holder' | 'replacement' | 'health_center_employee'
export type PracticeProfession = 'physician' | 'dentist' | 'midwife' | 'nurse' | 'physiotherapist' | 'podiatrist' | 'speech_therapist' | 'orthoptist' | 'laboratory' | 'pharmacy' | 'supplier' | 'psychologist'
export type PractitionerIdentifierType = 'rpps' | 'adeli' | 'cabinet_adeli_employee' | 'finess_employee' | 'siren_employee' | 'siret_employee' | 'cabinet_rpps_employee'
export type PractitionerStatus = 'incomplete' | 'ready' | 'suspended'
export type PriorAgreementChannel = 'paper' | 'online'
export type PriorAgreementResponse = 'favorable' | 'no_answer'
export type PriorAgreementStatus = 'draft' | 'sent' | 'approved' | 'refused' | 'canceled'
export type QuoteStatus = 'draft' | 'open' | 'accepted' | 'declined' | 'expired' | 'invoiced' | 'canceled'
export type Reconciliation = 'automatic' | 'manual'
export type ReferentialKind = 'annex_2' | 'annex_2bis' | 'recipient_organizations' | 'complementary_correspondence' | 'ngap' | 'ngap_acts' | 'ccam' | 'ccam_terminology' | 'lpp' | 'biology' | 'medication' | 'medication_cip' | 'parameters' | 'specialties' | 'data_dictionary' | 'cog' | 'dental_ceilings'
export type RejectionLevel = 'invoice' | 'line' | 'detail'
export type RejectionSource = 'remittance' | 'acknowledgment'
export type RejectionStatus = 'rejected' | 'deferred'
export type ReplacementSessionStatus = 'open' | 'closed'
export type ReturnPart = 'amo' | 'amc'
export type ReturnSource = 'file' | 'simulator' | 'mailbox'
export type ScreeningEnvelopeDirection = 'outgoing' | 'incoming'
export type ScreeningEnvelopeStatus = 'draft' | 'sending' | 'sent' | 'acknowledged' | 'failed' | 'received' | 'purged'
export type StatementFormat = 'csv' | 'camt053'
export type StructureIdentifierType = 'cabinet_adeli' | 'finess' | 'siren' | 'siret' | 'cabinet_rpps'
export type SupportingDocumentBatchStatus = 'created' | 'sent' | 'acknowledged' | 'failed' | 'disc_saved' | 'disc_archived'
export type SupportingDocumentNature = 'prescription' | 'exception_prescription' | 'bizone_prescription' | 'claim_form' | 'nursing_care_plan' | 'other' | 'referring_midwife_declaration' | 'orthopedic_appliance_prescription' | 'hearing_aid_quote' | 'medical_bed_quote' | 'orthoprosthesis_quote' | 'orthosis_quote' | 'foot_orthosis_quote' | 'ocular_facial_prosthesis_quote' | 'iseikonic_lens_quote' | 'other_quote' | 'perineal_probe_detailed_invoice' | 'medical_bed_repair_detailed_invoice' | 'phototherapy_detailed_invoice' | 'wheelchair_repair_detailed_invoice' | 'other_detailed_invoice' | 'foot_orthosis_shipping_invoice' | 'cochlear_processor_repair_invoice' | 'facial_prosthesis_invoice' | 'socket_renewal_invoice' | 'solidarity_coverage_invoice' | 'other_invoice'
export type SupportingDocumentStatus = 'draft' | 'attached' | 'sent' | 'acknowledged' | 'rejected' | 'paper' | 'disc_saved' | 'disc_archived'
export type TeleserviceOutcome = 'answered' | 'fault' | 'unreadable'
export type TransmissionRoute = 'ophelix_oct' | 'direct' | 'third_party_oct'
export type UpdateChannel = 'stable' | 'beta'
export type VitaleAppCallOutcome = 'answered' | 'fault' | 'signature_limit'
export type VitaleAppContextStatus = 'active' | 'expired' | 'destroyed'
export type VitaleAppKind = 'real' | 'test' | 'demo'
export type VitaleAppOperation = 'authenticate' | 'restore' | 'destroy' | 'sign'
export type WebhookDeliveryStatus = 'pending' | 'succeeded' | 'failed'
export type WebhookEndpointStatus = 'enabled' | 'disabled'
export type WorkstationActionStatus = 'pending' | 'in_progress' | 'succeeded' | 'failed' | 'canceled' | 'expired'
export type WorkstationActionType = 'read_vitale' | 'read_cps' | 'secure_claim'
export type WorkstationPlatform = 'macos' | 'windows' | 'linux'
export type WorkstationStatus = 'online' | 'offline' | 'revoked'

/* Objets. */

/** L'objet `list` de l'API. */
export interface ActList {
  object: 'list'
  url: string
  has_more: boolean
  data: Array<Act>
}

/** L'objet `act` de l'API. */
export interface Act {
  object: 'act'
  /** La nomenclature, celle que prend une ligne de facture. */
  nomenclature: 'ngap' | 'ccam'
  /** Le code à poser sur la ligne : une lettre clé NGAP, un code CCAM. */
  code: string
  /** Le libellé du référentiel. Null quand la source n'en donne pas. */
  label: string | null
  /** Le prix unitaire qui vaut pour tous, en centimes. Null quand il dépend de la profession, de la spécialité, de la zone ou de la grille : la ligne posée sur la facture le calcule. */
  unit_price_cents: number | null
  /** La date des soins à laquelle l'acte a été lu, `AAAA-MM-JJ`. */
  service_date: string
}

/** L'objet `adri_call` de l'API. */
export interface AdriCall {
  id: string
  object: 'adri_call'
  /** `answered` : les droits rendus ont fait une couverture. `fault` : le service a répondu par une erreur. `unusable` : la réponse portait une valeur inconnue, et n'a pas servi. */
  outcome: AdriCallOutcome
  /** D'où vient la requête : la carte Vitale lue, l'appli carte Vitale, ou un bénéficiaire saisi sans carte. */
  source: 'vitale_card' | 'vitale_app' | 'entered'
  /** La date des soins sur laquelle le service a jugé les droits, `AAAA-MM-JJ`. */
  reference_date: string
  /** L'erreur que le service a rendue. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
    severity: string | null
  } | null
  /** Ce qui a fait écarter la réponse. Null quand elle a servi, ou pour une erreur. */
  unusable_reason: 'unreadable' | 'diagnostic' | 'amo_service' | 'ald_code' | 'coverage_code' | 'complementary_management' | 'quality' | null
  /** La requête envoyée au service, en XML, sans l'en-tête de sécurité que le moteur ajoute. */
  soap_request: string
  /** La réponse reçue, en XML. */
  soap_response: string
  /** La couverture née de l'appel, `cov_…`. Null pour une erreur ou une réponse écartée. */
  coverage: string | null
  /** Le patient, `pat_…`. Null quand l'appel n'a fait aucune couverture. */
  patient: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `aldi_call` de l'API. */
export interface AldiCall {
  id: string
  object: 'aldi_call'
  /** `answered` : le service a répondu, avec ou sans affection. `fault` : il a répondu par une erreur, sous `fault`. `unusable` : sa réponse ne se lit pas. */
  outcome: AldiCallOutcome
  /** D'où vient la requête : la carte Vitale du lecteur, ou le contexte de l'appli carte Vitale. */
  source: 'vitale_card' | 'vitale_app'
  /** L'appel est parti seul, à la lecture de la carte, parce que le praticien l'a réglé ainsi (`settings.aldi_automatic` de sa situation). */
  automatic: boolean
  /** Le compte rendu du service. `code` à `1` : les informations viennent d'un autre régime, d'une autre caisse ou d'un autre centre que la carte. Null sans réponse. */
  report: {
    code: string | null
    label: string | null
  } | null
  /** Les informations viennent d'un autre régime, d'une autre caisse ou d'un autre centre que la carte : à dire au praticien. */
  other_organism: boolean
  /** Les affections de longue durée que le service connaît, toutes, telles qu'il les rend : à montrer en entier, code CIM-10 compris, terminées avec leur date de fin. `state` vaut `oui` ou `terminée`, ou une autre valeur à montrer telle quelle. `outdated` : affection sans date de fin ou d'informations anciennes, dont le protocole de soins peut être à actualiser. */
  conditions: Array<{
    code: string | null
    label: string | null
    state: string | null
    started_on: string | null
    ended_on: string | null
    icd10: string | null
    outdated: boolean
  }>
  /** Les avertissements à montrer au praticien avec la réponse, dans la langue de la requête. Leur texte est imposé : ne le changez pas. `outdated` accompagne chaque affection marquée `outdated`. */
  notices: Array<{
    code: 'not_exhaustive' | 'label_may_differ' | 'outdated' | 'other_organism'
    message: string
  }>
  /** L'erreur que le service a rendue : `subcode` et `reason` sont à montrer au praticien ; `error`, `severity` et `detail` précisent l'origine technique, pour le support. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
    severity: string | null
    reason: string | null
    detail: string | null
  } | null
  /** La requête envoyée au service, en XML, sans l'en-tête de sécurité que le moteur ajoute. Mode test seulement : null en production. */
  soap_request: string | null
  /** La réponse reçue, en XML. Mode test seulement : null en production. */
  soap_response: string | null
  /** Le patient, `pat_…`. */
  patient: string | null
  /** La lecture de la carte qui a déclenché un appel automatique, `cov_…`. Null pour un appel manuel. */
  coverage: string | null
  /** Le contexte de l'appli carte Vitale d'où l'appel est parti, `vac_…`. Null pour un appel depuis la carte. */
  vitale_app_context: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `request` de l'API. */
export interface ApiRequest {
  id: string
  object: 'request'
  method: string
  path: string
  route: string | null
  status: number
  duration_ms: number
  api_version: string | null
  api_key: string | null
  idempotency_key: string | null
  livemode: boolean
  request_body: Array<unknown> | null
  response_body: Array<unknown> | null
  created: number
}

/** L'objet `bank_statement` de l'API. */
export interface BankStatement {
  id: string
  object: 'bank_statement'
  format: StatementFormat
  /** `file` : déposé. `simulator` : écrit par le simulateur du mode test. */
  source: ReturnSource
  file_name: string | null
  /** Les quatre derniers chiffres du compte, quand le relevé les donne. */
  account_last4: string | null
  /** Les jours que le relevé couvre. */
  period: {
    start: string | null
    end: string | null
  }
  /** Les opérations lues, débits compris. */
  line_count: number
  /** Les crédits lus : seuls ils se gardent. */
  credit_count: number
  /** Les crédits déjà lus dans un relevé précédent, ignorés. */
  duplicate_count: number
  /** Les crédits rapprochés d'un virement. */
  matched_count: number
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `bank_transaction` de l'API. */
export interface BankTransaction {
  id: string
  object: 'bank_transaction'
  /** `matched` : rattaché à un virement. `unmatched` : aucun virement annoncé ne lui répond encore. */
  status: BankTransactionStatus
  /** Le montant crédité, en centimes. */
  amount_cents: number
  currency: 'eur'
  /** Le jour de comptabilisation sur le relevé. */
  booked_on: string
  /** Le libellé du relevé. */
  label: string
  /** Le donneur d'ordre, quand le relevé le donne. */
  counterparty: string | null
  /** La référence de bout en bout, ou celle de la banque. */
  reference: string | null
  /** Les quatre derniers chiffres du compte crédité. */
  account_last4: string | null
  source: BankTransactionSource
  /** Le virement qu'il règle, `po_…`. */
  payout: string | null
  /** Le relevé qui l'a apporté, `bst_…`. Null pour une saisie à la main. */
  bank_statement: string | null
  matched_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `batch` de l'API. */
export interface Batch {
  id: string
  object: 'batch'
  status: BatchStatus
  /** La référence du lot : 001 à 999 pour la FSE, AAA à ZZZ pour la DRE, par situation de facturation. */
  number: string
  kind: ClaimKind
  /** Le mode de sécurisation commun à ses factures. */
  mode: ClaimMode
  /** Ses factures sont en tiers payant : la caisse règle le praticien. */
  third_party: boolean
  /** L'identifiant du praticien, ou l'objet avec expand[]=practitioner. */
  practitioner: string | Practitioner
  practice_situation: string | null
  /** Le régime de l'organisme destinataire. */
  regime_code: string | null
  /** La caisse de l'organisme destinataire. */
  fund_code: string | null
  /** Le fichier qui l'a porté, ou l'objet avec expand[]=transmission. Null avant l'envoi. */
  transmission: string | Record<string, unknown> | null
  claim_count: number
  /** Le total de ses factures, en centimes. Null si l'une n'a pas de montant. */
  amount_cents: number | null
  /** Le code de traitement de l'accusé négatif, tel que l'organisme le donne (`1001`, `2004`…). Sans accusé : `undelivered` quand le fichier, renvoyé une fois, n'est pas arrivé, `acknowledgment_wait_expired` quand le lot est resté en attente au-delà du délai, `unacknowledged` quand le lot, renvoyé une fois, est resté sans accusé. Un rejet du fichier qui vise un lot donne son code (`3004`). */
  failure_code: string | null
  /** Le libellé de ce traitement, tel que la traduction de l'accusé le rend. */
  failure_label: string | null
  /** Lot reconstitué après un accusé négatif : il ne repart qu'une fois. */
  retransmission: boolean
  /** Le lot refusé dont celui-ci est la reconstitution. */
  rebuilt_from: string | null
  /** Le lot refusé peut se reconstituer depuis le tableau de bord. */
  rebuildable: boolean
  /** Le lot en échec peut se traiter à la main : `POST /v1/batches/{id}/handle_manually`. */
  manually_handleable: boolean
  /** Traité à la main : ses factures sont rejetées, à refaire ou à doubler d'un duplicata papier. */
  manually_handled_at: number | null
  sent_at: number | null
  /** Envoyé une seconde fois, à l'identique, dans le fichier de l'envoi suivant, faute d'accusé, après un avis de non-remise ou un rejet du message : le lot ne repartira plus. */
  reemitted_at: number | null
  /** Faux pour un lot de FSE dégradées : l'organisme n'en accuse pas réception, le lot s'archive une fois envoyé. */
  acknowledgment_expected: boolean
  /** En attente : le réseau garde le fichier pendant une indisponibilité de l'organisme et l'a dit par un accusé provisoire. Le lot ne se signale pas en retard et ne repart pas. */
  on_hold_at: number | null
  /** L'instant où, sans accusé, le lot sera en retard : 48 heures après l'envoi, ou 15 jours après sa mise en attente. */
  acknowledgment_due_at: number | null
  /** À réémettre : envoyé, toujours sans accusé passé le délai, ou porté par un fichier non remis ou refusé. Parti par une boîte, le lot repart une fois à l'envoi suivant, et ce champ se vide. */
  overdue_at: number | null
  acknowledged_at: number | null
  failed_at: number | null
  rebuilt_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
  updated: number | null
}

/** L'objet `billing_session` de l'API. */
export interface BillingSession {
  id: string
  object: 'billing_session'
  /** La page hébergée où envoyer le professionnel. Rendue seulement à la création : elle sert à une seule feuille et s'ouvre dans le quart d'heure. */
  url?: string
  /** La page que le lien ouvre : `new_claim`, faire une feuille de soins, ou `claims`, relire les feuilles du praticien. | | |---| | `new_claim` <br/> Faire une feuille de soins, de la carte à la signature : les écrans de Facturer. | | `claims` <br/> Les feuilles du praticien, ses rejets et ses paiements, en lecture : les écrans du tableau de bord. | */
  page: BillingSessionPage
  /** `open` tant que la feuille n'est pas faite et que le lien vaut ; `complete` quand elle est signée ; `abandoned` quand le professionnel est revenu sans la signer ; `failed` quand la page n'a pas pu facturer (voir `failure_code`) ; `expired` ensuite. */
  status: BillingSessionStatus
  /** Le praticien qui facture, `prac_…`. */
  practitioner: string
  /** La feuille faite sur la page, `clm_…`, dès qu'elle existe. */
  claim: string | null
  /** Vrai si le lien annonce un patient ou des actes. Ils ne se relisent pas : ce sont des données de santé. */
  prefilled: boolean
  /** Un remplaçant du praticien peut-il facturer sur la page. */
  allow_replacement: boolean
  /** Où la page renvoie le professionnel, à la fin comme en cas d'échec ou d'abandon, avec `billing_session` en paramètre. */
  return_url: string
  /** Où la page renvoie le professionnel si le lien a expiré : votre serveur y crée un autre lien. */
  refresh_url: string | null
  failure_code: BillingSessionFailure | null
  opened_at: number | null
  completed_at: number | null
  abandoned_at: number | null
  failed_at: number | null
  expires_at: number | null
  created: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. Elles reviennent dans chaque événement du lien. */
  metadata: Record<string, string>
}

/** L'objet `billing_system` de l'API. */
export interface BillingSystem {
  object: 'billing_system'
  livemode: boolean
  /** Le socle fonctionnel de référence : la version du cahier des charges mise en œuvre. */
  functional_base: '1.40.800'
  /** La date du jour du système, `AAAA-MM-JJ` : celle du serveur, à l'heure de Paris, qui date les factures et les lots. */
  today: string
  /** La base CCAM en service : numéro de version et date d'effet. `null` tant qu'aucune n'est chargée. */
  ccam_version: {
    label: string
    effective_from: string
  } | null
  /** La liste d'opposition de ce mode : référence, date qu'elle porte, et si elle sert au contrôle. */
  opposition_list: {
    reference: string
    date: string | null
    active: boolean
  } | null
  /** Les fournitures en service : version, paquets, configuration, et sous `pricing_modules` la version de chaque module de tarification complémentaire et de ses tables, sous `ccam_referential` le référentiel de la CCAM du module de tarification de la part obligatoire, avec la date et le commentaire de sa dernière modification. `null` quand le moteur ne répond pas. */
  supplies: {
    release: string | null
    packages: Record<string, string>
    installed_at: number | null
    configuration: Array<{
      group: number
      fields: Array<string | null>
    }> | null
    pricing_modules: Array<{
      module: string | null
      module_version: string | null
      tables_version: string | null
      variant: string | null
    }> | null
    ccam_referential: {
      referential_version: string | null
      ccam_version: string | null
      variant: string | null
      revision: string | null
      library_version: string | null
      modified_on: string | null
      comment: string | null
    } | null
  } | null
  /** Le composant qui élabore les factures : son nom, sa version, et la zone de message qu'il écrit dans chaque fichier quand la situation n'en règle pas. `null` quand le moteur ne répond pas. */
  component: {
    name: string | null
    version: string | null
    file_message: string | null
  } | null
  /** Le logiciel de facturation que portent les flux de l'organisation : son nom, et son numéro de version au format `xx.yy.zzz` (`xx.yy` la version, `zzz` la release). C'est celui qu'écrit la zone de message de chaque fichier quand la situation n'en règle pas. Il change à chaque modification de l'élaboration des factures. `source` dit d'où viennent le nom et la version, `approval_number_source` le numéro d'agrément des lots et `authorization_number_source` le numéro d'autorisation des téléservices de ce mode : `organization` (réglés pour l'organisation), `platform` (ceux de la plateforme qui la rattache) ou `default` (ceux d'Ophelix). Les numéros eux-mêmes ne sortent jamais. */
  software: {
    name: string
    version: string
    source: 'organization' | 'platform' | 'default'
    approval_number_source: 'organization' | 'platform' | 'default'
    authorization_number_source: 'organization' | 'platform' | 'default'
  }
  /** Les référentiels en service aujourd'hui, à l'heure de Paris : pour chacun de ceux qui sont chargés, la version qui répond à ce jour, en objets `referential_version` (ceux de l'événement `referential.updated`). Liste vide tant qu'aucun n'est chargé. Des versions seulement, jamais le contenu d'une table. */
  referentials: Array<ReferentialVersion>
}

/** L'objet `browser_origin` de l'API. */
export interface BrowserOrigin {
  id: string
  object: 'browser_origin'
  /** Schéma, hôte et port, comme l'en-tête `Origin` du navigateur : `https://app.exemple.fr`. */
  origin: string
  created: number | null
  livemode: boolean
}

/** L'objet `browser_session` de l'API. */
export interface BrowserSession {
  id: string
  object: 'browser_session'
  /** À passer à la page, qui le donne au composant navigateur. Rendu seulement à la création. */
  client_secret?: string
  /** La seule origine d'où la page peut s'en servir. */
  origin: string
  /** Le poste que la page pilote : son identifiant, ou l'objet par `expand[]=workstation`. Vide tant qu'elle ne s'est pas associée. */
  workstation: Workstation | string | null
  /** Les composants embarqués que la page peut afficher. */
  components: Array<string>
  /** Le praticien qui facture depuis la page, s'il a été nommé à l'ouverture. */
  practitioner: string | null
  /** Les factures que la page peut lire : celles nommées à l'ouverture et celles qu'elle a créées. */
  claims: Array<string>
  linked_at: number | null
  expires_at: number | null
  created: number | null
  livemode: boolean
}

/** L'objet `simulated_card_read` de l'API. */
export interface CardRead {
  object: 'simulated_card_read'
  card_type: unknown
  engine: 'simulator'
  card: Record<string, unknown>
}

/** L'objet `ccam_referential_change` de l'API. */
export interface CcamReferentialChange {
  id: string
  object: 'ccam_referential_change'
  /** `modified` : une donnée a pris la valeur du praticien. `cancelled` : une donnée a repris sa valeur réglementaire. */
  action: CcamReferentialAction
  /** L'identifiant de la donnée dans le module : `CCAM-37`, `TB11`… */
  data: string
  /** Les valeurs données, sous les noms de la demande. */
  values: Record<string, string | number>
  /** La date d'effet d'une modification, `AAAA-MM-JJ` ; null pour une annulation. */
  effective_on: string | null
  comment: string | null
  /** Vrai quand une annulation a rendu sa valeur réglementaire à la donnée modifiée. */
  cancelled: boolean
  /** La version du référentiel relue après la sauvegarde (groupe 3600) : version et révision, type (`variant`, `simulated` en mode test sans moteur), date et commentaire de la dernière modification. Null si le moteur ne l'a pas rendue. */
  referential: Record<string, unknown> | null
  livemode: boolean
  created: number | null
}

/** L'objet `certification` de l'API. */
export interface Certification {
  object: 'certification'
  /** Le service, comme `x-ophelix-certifications` le nomme : `sesam_vitale`, `vitale_app`, `adri`, `insi`, `dmti`, `imti`, `aldi`. */
  service: string
  /** Si l'organisation l'a demandé dans son dossier. */
  requested: boolean
  /** `hosted` (mode apparent, page hébergée par Ophelix), `components` (mode semi-masqué, composants embarqués) ou `api` (mode masqué, API seule). Vide s'il n'est pas demandé. */
  integration_mode: string
  /** `testing`, `tests_validated`, `certified`, `open` ou `closed`. Vide s'il n'est pas demandé. */
  status: string
  /** Tests du plan : leur nombre, et combien sont validés. */
  tests: {
    total: number
    validated: number
  }
  /** Quand le service s'est ouvert en production. */
  opened: string
  /** Quand il s'est fermé, et pourquoi. */
  closed: string
  close_reason: string
}

/** L'objet `claim_duplicate` de l'API. */
export interface ClaimDuplicate {
  object: 'claim_duplicate'
  claim: string
  /** Ce que le duplicata double : la feuille de soins (`fse`), pour l'assuré ou sa caisse, ou la demande de remboursement (`dre`), pour l'organisme complémentaire. */
  document: DuplicateDocument
  /** La mention que le feuillet doit porter. */
  mention: 'DUPLICATA'
  /** Pourquoi la facture ne part pas : son `rejection_code`, ou celui de sa DRE quand elle seule est rejetée. */
  reason: string | null
  /** Le numéro de la facture. */
  number: string | null
  /** Le jour de la signature, `AAAA-MM-JJ`. */
  date: string | null
  /** La personne soignée. `nir` : son propre numéro, clé comprise, quand la couverture le donne. */
  beneficiary: {
    first_name: string
    last_name: string
    birth_date: string | null
    rank: number
    nir: string | null
  }
  /** L'assuré qui ouvre droit, avec son numéro d'immatriculation entier, clé comprise. Ses nom et prénom sont null quand il est la personne soignée. */
  insured: {
    first_name: string | null
    last_name: string | null
    nir: string
  }
  /** L'organisme à qui le duplicata s'adresse : régime, caisse et centre pour la feuille de soins, numéro de l'organisme complémentaire pour la DRE. Null s'il n'est pas connu. */
  organism: string | null
  /** Le praticien qui a signé la facture. */
  practitioner: {
    first_name: string
    last_name: string
    identifier: string
    billing_number: string | null
    structure: string | null
  } | null
  insurance_nature: ClaimInsuranceNature
  /** Les dates et numéros que la nature d'assurance demande. */
  context: Record<string, string>
  third_party_amo: boolean
  third_party_amc: boolean | null
  /** Les prestations, dans l'ordre de la facture. Pour la DRE qui accompagne une feuille de soins, `amount_cents` est la part complémentaire. */
  lines: Array<{
    service_date: string
    code: string
    nomenclature: ClaimLineNomenclature
    quantity: number
    coefficient: string
    amount_cents: number | null
  }>
  /** Le total que le duplicata demande, en centimes : celui de la facture, ou la part complémentaire pour la DRE qui accompagne une feuille de soins. */
  amount_cents: number | null
  livemode: boolean
}

/** L'objet `claim_follow_up` de l'API. */
export interface ClaimFollowUp {
  object: 'claim_follow_up'
  claim: string
  /** L'état de la facturation d'après ses retours : payée, rejetée, en cours tant qu'un retour manque ou qu'une part est différée, en anomalie quand une part est payée moins que demandé. Null pour une facture qui n'est pas partie, ou hors tiers payant. */
  billing_state: 'paid' | 'rejected' | 'pending' | 'anomaly' | null
  /** L'état de chaque part. `awaiting` : son retour n'est pas arrivé. `anomaly` : payée moins que demandé, régularisations comprises (elle figure aussi dans `underpaid_parts`). Null : la facture ne la demande pas en tiers payant. */
  parts: {
    amo: 'paid' | 'rejected' | 'deferred' | 'awaiting' | 'anomaly' | null
    amc: 'paid' | 'rejected' | 'deferred' | 'awaiting' | 'anomaly' | null
  }
  /** Le jour depuis lequel la facturation est en cours, `AAAA-MM-JJ`. */
  pending_since: string | null
  /** Ce que le praticien peut faire : `reissue` refaire la facture rejetée, `force_paid` tenir pour payée une part sans retour, `cancel_dre` annuler la part complémentaire auprès de son organisme, `complaint_report` réclamer sur une part de `complaint_reports` (`POST /v1/complaint_reports`). */
  actions: Array<'reissue' | 'force_paid' | 'cancel_dre' | 'complaint_report'>
  /** Les parts qui attendent leur retour et peuvent être tenues pour payées. */
  force_paid_parts: Array<ReturnPart>
  /** Les parts sur lesquelles un rapport de réclamation est ouvert. */
  complaint_reports: Array<ReturnPart>
  /** Les parts payées moins que demandé, régularisations comprises : elles mettent la facturation en anomalie. */
  underpaid_parts: Array<ReturnPart>
  /** Les parts tenues pour payées à la main, sans retour. */
  forced_paid_parts: Array<ReturnPart>
  /** Le numéro d'immatriculation du bénéficiaire des soins, entier, avec sa clé, quand la carte le donne. Null pour une facture sans suivi. Donnée de santé : sa lecture est tracée. */
  nir: string | null
  /** Le numéro d'immatriculation de l'assuré qui ouvre le droit, entier, avec sa clé. Null pour une facture sans suivi. Donnée de santé : sa lecture est tracée. */
  insured_nir: string | null
  forced_paid_at: number | null
  /** La part complémentaire est annulée : sa demande d'annulation est signée. Elle ne compte plus dans l'état de la facturation. */
  amc_canceled: boolean
  /** L'annulation de la part complémentaire auprès de son organisme, en gestion séparée. Null tant que rien ne la propose ni ne la demande. `status` : `proposed` quand elle attend la confirmation du praticien, `secured` une fois signée, `batched` dans son lot, `sent` quand ce lot est parti. */
  dre_cancellation: {
    status: 'proposed' | 'secured' | 'batched' | 'sent'
    reason: DreCancellationReason | null
    batch: string | null
    proposed_at: number | null
    canceled_at: number | null
  } | null
  /** Les motifs pour lesquels la part complémentaire peut s'annuler aujourd'hui. Vide : rien à annuler. */
  dre_cancellation_reasons: Array<DreCancellationReason>
  livemode: boolean
}

/** L'objet `claim_import` de l'API. */
export interface ClaimImport {
  id: string
  object: 'claim_import'
  format: 'hprim'
  practitioner: string
  /** Les factures ouvertes en brouillon, une par segment FAC : la facture, son patient, la ligne du message où commence la FAC, ses numéros de dossier (20.3) et de demande (20.4), et son nombre de prestations. */
  claims: Array<{
    claim: string
    patient: string
    line: number
    file_number: string | null
    request_number: string | null
    lines: number
  }>
  /** Ce qui n'a pas donné de facture ou de prestation, adressé comme un segment ERR : ligne du message, type et rang du segment, champ en cause, et la raison. */
  refusals: Array<{
    line: number
    segment: string
    rank: string | null
    field: string | null
    reason: ImportRefusal
  }>
  /** Ce qui est passé, mais pas tout entier : segment ignoré, codes détaillés de biologie non repris. */
  warnings: Array<{
    line: number
    segment: string
    rank: string | null
    field: string | null
    reason: 'segment_ignored' | 'biology_codes_not_carried'
  }>
  claims_count: number
  lines_count: number
  refusals_count: number
  livemode: boolean
  created: number | null
}

/** L'objet `claim_line` de l'API. */
export interface ClaimLine {
  id: string
  object: 'claim_line'
  nomenclature: ClaimLineNomenclature
  code: string
  /** Le code de remplacement transmis à la caisse quand `code` est un code réservé au praticien, que la table des codes prestation remplace. Null : `code` part tel quel. */
  transmitted_code: string | null
  /** La prestation est ajoutée par Ophelix, d'après les règles de la facture : un supplément, un honoraire ou un complément. Elle se recalcule à chaque modification et ne se modifie pas. */
  generated: boolean
  /** La prestation que celle-ci complète, quand elle en suit une. Null pour une prestation saisie, ou générée en fin de facture. */
  generated_for: string | null
  service_date: string
  quantity: number
  /** La sorte d'indemnité de déplacement que porte la ligne, d'après les référentiels, à la dernière tarification : un forfait de déplacement, ou une indemnité kilométrique, dont la quantité compte des kilomètres (999 au plus). Null : toute autre prestation, dont la quantité tient en deux chiffres (99 au plus). */
  travel_kind: 'flat_rate' | 'mileage' | null
  /** Le coefficient de l'acte, en chaîne décimale. */
  coefficient: string
  /** Les majorations et modificateurs. */
  modifiers: Array<string>
  /** Le prescripteur et son ordonnance : numéros, spécialité, condition d'exercice, date, origine. */
  prescriber: Record<string, string | boolean> | null
  /** L'acte est fait sans ordonnance : la facture part avec le numéro de prescripteur fictif de la situation d'exercice. Null : le praticien ne le dit pas. */
  no_prescription: boolean | null
  /** Le salarié du praticien qui a exécuté la prestation. Nommé par sa carte (`practitioner`), il porte la copie de ce qu'elle dit, dont son mode d'exercice. Null : le praticien qui facture. */
  executor: {
    identifier?: string
    key?: string
    specialty_code?: string
    price_zone_code?: string
    convention_code?: string
    fund_code?: string
    tariff_contract?: string
    exercise_condition?: string
    rpps?: string
    rpps_key?: string
    structure_number?: string
    practitioner?: string
    practice_situation?: string
    exercise_mode_code?: string
  } | null
  /** Où le soin a été fait. Null : au cabinet, par défaut. */
  execution_place: 'practice' | 'home' | null
  /** L'identifiant, sur 14 chiffres, de l'établissement où le soin a été fait. */
  facility_identifier: string | null
  /** L'appareil d'un forfait technique : discipline, mode de traitement, identification, installation, puissance, zone, numéro d'ordre. */
  technical_package: Record<string, string> | null
  /** Le code extension documentaire d'un acte CCAM. */
  documentary_extension: string | null
  /** Ce qu'un acte CCAM dit de plus que son code : activité, phase de traitement, code d'association, code de regroupement d'un acte créé, demande de remboursement exceptionnel, dents traitées, supplément de charges en cabinet. Null : l'activité 1 et la phase 0, sans association. */
  ccam: {
    activity?: string
    phase?: string
    association?: string
    regrouping_code?: string
    exceptional_refund?: boolean
    teeth?: Array<string>
    charge_supplement?: boolean
  } | null
  /** Le praticien facture une consultation obligatoire de l'enfant. */
  mandatory_child_exam: boolean | null
  /** Le tarif que le praticien choisit pour une consultation obligatoire de l'enfant : revalorisé sans dépassement, ou non revalorisé avec dépassement possible. */
  child_exam_tariff: 'revalued' | 'overrun' | null
  /** Le praticien est le médecin traitant de l'enfant qu'il examine. */
  child_exam_treating_doctor: boolean | null
  /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
  prior_agreement: {
    response: 'favorable' | 'no_answer' | 'emergency' | 'not_required'
    sent_on?: string
    identifier?: string
  } | null
  /** La majoration de l'acte : nuit, dimanche ou jour férié, urgence. */
  surcharge: 'night' | 'holiday' | 'emergency' | null
  /** Le rang de la séance dans la journée. Null : la seule séance de sa date. */
  care_session: number | null
  /** Le nombre d'actes identiques du même jour que la ligne regroupe. Null : un seul. */
  grouped_count: number | null
  /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent. Null : le praticien ne l'a pas dit. */
  mileage_reduction_rate: number | null
  /** La réponse à la question de l'ALD : l'acte est en rapport avec le protocole. Null : sans réponse. */
  ald_related: boolean | null
  /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans sa suite. Null : le praticien ne le dit pas. */
  ebd_related: boolean | null
  /** Le qualificatif de la dépense. */
  expense_qualifier: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
  /** Le motif médical d'exonération que le praticien donne à la prestation, ou `none` s'il retire celui qu'une facture anonymisée pose d'office. Null : il n'en dit rien. */
  exemption_reason: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
  /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
  forced_rules: Array<string>
  /** La base de remboursement que le praticien impose à un acte CCAM, en centimes. */
  forced_base_cents: number | null
  /** Le prix unitaire que le praticien impose à un acte CCAM, en centimes. */
  forced_unit_price_cents: number | null
  /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
  forced_amo_amount_cents: number | null
  /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes. Null : il n'en saisit pas. */
  forced_amc_amount_cents: number | null
  /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, et ses paramètres. Null : il n'en choisit pas. */
  amc_formula: {
    number: string
    parameters?: Array<{
      id: number
      value: number
    }>
  } | null
  /** Le médicament délivré : son code CIP, la quantité, le prix de la boîte, la substitution, le déconditionnement, le conditionnement et les lots. Null : la ligne n'est pas un médicament codé. */
  medicine: {
    cip?: string
    prescribed_cip?: string
    quantity?: number
    pack_price_cents?: number
    adjusted_price_cents?: number
    liability_price_cents?: number
    units_per_pack?: number
    substitutable?: boolean
    indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
    prescription_mode?: string
    prescription_mode_label?: string
    unpacked?: boolean
    packs_used?: number
    substitution?: 'refused' | 'emergency'
    packaging?: 'standard' | 'large'
    specific?: boolean
    lots?: Array<{
      number?: string
      quantity?: number
      unpacked?: boolean
      serial_number?: string
    }>
  } | null
  /** Les produits et prestations de la LPP facturés sous le code de la ligne : code, type, dates, prix public, tarif, unités, montant facturé, prix limite de vente. Null : la ligne n'en porte pas. */
  lpp: {
    items: Array<{
      code?: string
      type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
      starts_on?: string
      ends_on?: string
      public_unit_price_cents?: number
      tariff_cents?: number
      units?: number
      billed_amount_cents?: number
      sale_limit_cents?: number
    }>
  } | null
  /** Les analyses de biologie facturées sous le code de la ligne, par leur code affiné et leur numéro d'ordre dans la journée. Null : la ligne n'en porte pas. */
  biology: {
    codes: Array<{
      code: string
      order?: number
    }>
  } | null
  /** Le taux de remboursement théorique que le praticien impose, en pour cent. */
  forced_rate: number | null
  /** Le prix unitaire demandé, en centimes. Null : le tarif s'applique. */
  unit_price_cents: number | null
  /** Le prix unitaire retenu à la date des soins, en centimes. Null : aucun tarif connu. */
  base_unit_cents: number | null
  /** Le montant facturé, en centimes. Null : la ligne n'a pas de prix. */
  amount_cents: number | null
  /** La base de remboursement, en centimes. Null : les règles ne savent pas encore la calculer. */
  base_amount_cents: number | null
  /** Ce que rembourse l'assurance maladie obligatoire, en centimes. */
  amo_amount_cents: number | null
  /** Ce que rembourse l'organisme complémentaire, en centimes. Zéro quand la facture n'a pas de part complémentaire, null quand elle reste inconnue. */
  amc_amount_cents: number | null
  /** Le taux de remboursement de l'assurance maladie obligatoire, en pour cent. */
  reimbursement_rate: number | null
  /** Le justificatif d'exonération du ticket modérateur, tel que la facture le transmet. */
  exemption_code: string | null
  /** Les étapes du calcul de la ligne, dans l'ordre, chacune avec la règle qui l'a produite. */
  pricing_steps: Array<{
    rule: string
    step: string
    value: unknown
  }>
  livemode: boolean
}

/** L'objet `claim` de l'API. */
export interface Claim {
  id: string
  object: 'claim'
  status: ClaimStatus
  /** Le numéro de la facture, attribué à la signature (neuf chiffres). Les retours de l'Assurance Maladie le citent. */
  number: string | null
  /** La facture rejetée que celle-ci corrige et remplace. */
  replaces: string | null
  /** La copie qui corrige celle-ci, si elle a été réémise. */
  replaced_by: string | null
  /** La facture dont celle-ci est née, quand ses prestations ont dû se facturer séparément (`split`). */
  split_from: string | null
  /** Les factures nées de celle-ci par `split`, dans l'ordre de leur naissance. */
  split_into: Array<string>
  /** Les ordonnances numériques que la facture exécute, `dpr_…` : rattachées avant la signature, leur exécution se déclare à la signature. */
  digital_prescriptions: Array<string>
  /** La chaîne des réémissions, de la première facture à la dernière, celle-ci comprise. */
  reissue_chain: Array<string>
  /** Pour une copie : ce que les rejets de la facture remplacée laissent corriger (`coverage`, `context`, `lines`, `complementary`). Vide : rien à modifier, elle se signe à nouveau. */
  editable: Array<string> | null
  kind: ClaimKind
  /** Le mode de sécurisation : demandé sur un brouillon, retenu par les règles dès que la facture est prête. `degraded` : la CPS seule signe, Vitale absente ou illisible ; `sesam_sans_vitale` : la CPS seule, pour un acte à distance. */
  mode: ClaimMode
  supporting_document_status: ClaimSupportingDocumentStatus | null
  /** L'identifiant du praticien, ou l'objet avec expand[]=practitioner. */
  practitioner: string | Practitioner
  practice_situation: string | null
  /** Vrai quand une prestation au moins a été saisie sous un code réservé au praticien : sa ligne porte `transmitted_code`. */
  reserved_codes: boolean
  /** La session de remplacement sous laquelle la facture part, `rps_…` : `practitioner` est alors le remplaçant qui signe, et `practice_situation` une situation du titulaire. Null hors remplacement. */
  replacement_session: string | null
  /** L'identifiant du patient, ou l'objet avec expand[]=patient. */
  patient: string | Patient
  /** L'identifiant de la lecture de droits, ou l'objet avec expand[]=coverage. */
  coverage: string | Coverage | null
  /** Le lot qui l'a emportée, ou l'objet avec expand[]=batch. Null avant la mise en lot. */
  batch: string | Batch | null
  /** La demande de remboursement (DRE) signée avec la facture, pour la part complémentaire en gestion séparée. Null sans DRE. `batch` : le lot de DRE qui l'emporte, à part de celui de la feuille de soins. `rejected_at` et `rejection_code` : la DRE seule est rejetée, par l'accusé négatif de son lot (`arl_negative`) ou parce que son lot est traité à la main (`batch_handled_manually`) ; la facture garde l'état de sa feuille de soins. */
  dre: {
    batch: string | null
    rejected_at: number | null
    rejection_code: string | null
  } | null
  /** La part complémentaire envoyée par l'OCT d'Ophelix, quand il éclate la facture pour l'organisme complémentaire. Null quand la facture n'a pas été éclatée. `status` : `sent`, elle attend l'accusé de l'organisme complémentaire ; `on_hold`, le réseau la garde pendant une indisponibilité de l'organisme ; `acknowledged`, l'organisme l'a acquittée ; `rejected`, elle est refusée et se remet sur papier (`duplicates` contient alors `dre`). `rejected_at` et `rejection_code` : quand et pourquoi (`arl_negative`, `undelivered`, `unacknowledged`, `acknowledgment_wait_expired`, ou le code du rejet du fichier). La facture garde l'état de sa feuille de soins. */
  dre_oct: {
    status: 'sent' | 'on_hold' | 'acknowledged' | 'rejected'
    rejected_at: number | null
    rejection_code: string | null
  } | null
  /** Les duplicatas papier que la facture laisse éditer par `GET /v1/claims/{id}/duplicate` : `fse` pour une feuille de soins rejetée, `dre` quand sa demande de remboursement l'est. Vide tant que rien n'est rejeté. */
  duplicates: Array<DuplicateDocument>
  /** Le devis dont la facture est née, `qt_…`. Null pour une facture saisie directement. */
  quote: string | null
  insurance_nature: ClaimInsuranceNature
  third_party_amo: boolean
  /** Le tiers payant sur la part complémentaire. Null : le praticien n'a pas choisi, et la part complémentaire ne se tarife pas. */
  third_party_amc: boolean | null
  /** Le total de la part complémentaire que le praticien impose à la facture, en centimes. Null : le total est celui que la facture calcule. */
  forced_amc_total_cents: number | null
  /** Le tiers payant de chaque part, tel que les règles le décident, et pourquoi. Null tant que la facture n'a pas été tarifée. `amo.applied` vaut `third_party_amo`. `amo.source` dit d'où il vient : `practitioner` (le champ a été donné), `rules` (les règles ont décidé) ou `default` (elles ne concluent pas : pas de tiers payant). `amo.proposed` et `amo.reason` : ce que les règles retiennent et leur motif, même quand le praticien a choisi autrement. `amo.mandatory` : le motif impose le tiers payant, que le patient peut seul refuser. `amo.forced` : le tiers payant est gardé malgré des droits échus, la facture part avec un forçage. `amc.applied` vaut `third_party_amc`, toujours un choix : null tant que le praticien n'a pas choisi. `amc.proposed` et `amc.reason` : ce que les règles proposent. `amc.open_service` : ce que l'organisme complémentaire ouvre au bénéficiaire. `amc.convention_agreement` : le type d'accord de la convention retenue. */
  third_party_decision: {
    amo: {
      applied: boolean
      source: 'practitioner' | 'rules' | 'default'
      proposed: boolean | null
      reason: 'c2s' | 'leaving_c2s' | 'state_medical_aid' | 'attack_victim' | 'free_care' | 'rights_expired' | 'work_accident' | 'maternity' | 'on_call_care' | 'health_center' | 'emergency_contraception' | 'long_term_condition' | 'sexual_health' | 'child_mandatory_visit' | 'abortion' | 'anonymized' | 'permanent_migrant' | 'no_vitale_card' | 'remote_monitoring' | 'vitale_card' | 'setting_off' | null
      mandatory: boolean
      forced: boolean
    }
    amc: {
      applied: boolean | null
      proposed: boolean | null
      reason: 'c2s' | 'state_medical_aid' | 'no_processing_indicator' | null
      open_service: 'third_party' | 'no_third_party' | 'both' | 'none' | null
      convention_agreement: 'third_party' | 'no_third_party' | null
    }
  } | null
  /** Les dates et numéros que la nature d'assurance demande. */
  context: Record<string, string>
  /** Ce que le praticien dit de la complémentaire : la fiche du patient qu'il prend pour support, la convention qu'il retient, la réponse de prise en charge qu'il a reçue, l'attestation que le patient présente, s'il renonce à la part complémentaire, le tiers payant coordonné, la date à laquelle les droits se jugent, la période de droits qu'il corrige et le domaine conventionnel qu'il choisit pour chercher l'adresse de la part complémentaire. */
  complementary: {
    convention?: string | null
    directory_choice?: number | null
    amc_domain?: string | null
    coverage_response?: {
      reference?: string
      lines?: Array<{
        code: string
        amount_cents: number
      }>
      amount_cents?: number
    } | null
    attestation?: {
      issuer: 'amo' | 'amc'
      mutual_number?: string
      amc_number?: string
      convention_type?: string
      contract?: string
      insured_identifier?: string
      valid_from?: string
      valid_until?: string
      secondary_criterion?: string
    } | null
    waived?: boolean
    coordinated_third_party?: boolean
    patient_file?: boolean
    reference_date?: 'execution' | 'prescription' | 'invoice' | null
    forced_period?: {
      valid_from?: string | null
      valid_until?: string | null
    } | null
  } | null
  lines: Array<ClaimLine>
  /** Le total facturé, en centimes. Null tant qu'une ligne n'a pas de prix. */
  amount_cents: number | null
  /** La base de remboursement totale, en centimes. */
  base_amount_cents: number | null
  /** La part obligatoire, en centimes, calculée par les règles de valorisation. Null : pas encore calculable. */
  amo_amount_cents: number | null
  /** La part complémentaire, en centimes. Zéro quand la facture n'en porte pas, null quand elle reste inconnue : `amc_pricing` dit pourquoi. */
  amc_amount_cents: number | null
  /** L'explication de la part complémentaire. `status` : `computed`, `not_applicable` (zéro) ou `unknown` (null). `reason` : d'où vient le montant, ou pourquoi il n'y en a pas. `rule` : la règle du cahier des charges qui en décide. `conventions` et `convention` : les conventions trouvées dans la table du praticien, et celle qu'il a retenue. `diagnostics` : ce que le service de tarification complémentaire signale, par prestation (`line`) ou pour la facture (`line` null) ; `blocking` et `assistance` laissent la part inconnue (`pricing_service_blocked`). `formulas` : les formules de calcul que le service laisse choisir pour une prestation (`lines[].amc_formula`), avec leurs paramètres : `amount` en centimes, `percent` en pour cent. Un commentaire (`comment`) ne figure pas quand la situation les masque (`settings.hide_comment_diagnostics`). `applied_formulas` : la formule que le service a appliquée, par prestation ou pour la facture (`line` null), ses paramètres valorisés (centimes pour un montant, pour cent pour un taux), et son libellé avec ces valeurs, null quand la situation le masque (réglage d'affichage des libellés de formule). `directory` : en gestion séparée, la dernière réponse de l'Annuaire des complémentaires, qui adresse la part avant toute convention. `status` : `answered` (une adresse), `several` (à choisir par `complementary.directory_choice`), `too_many` et `unknown_convention_type` (critères de l'attestation à revoir), `failed` (la table des conventions prend le relais). `calls` : le nombre d’appels de la facture, `called_at` : l’instant du dernier. Absent quand l'Annuaire n'a pas été appelé. `domain_proposals` : en gestion séparée, les domaines conventionnels (code et libellé) qui conviennent au praticien quand il y en a plusieurs ; l'Annuaire n'est appelé qu'une fois l'un d'eux choisi (`complementary.amc_domain`) ou réglé sur la situation. `domain` : celui qui est retenu, null tant que rien n'est choisi. Absents quand un seul domaine convient. */
  amc_pricing: {
    status: 'computed' | 'not_applicable' | 'unknown'
    reason: 'coverage_response' | 'entered_amounts' | 'pricing_service' | 'rules' | 'no_complementary' | 'single_management_without_third_party' | 'insurance_nature' | 'apias' | 'attack_victim' | 'waived' | 'amo_unknown' | 'complementary_undescribed' | 'convention_not_selected' | 'entered_amounts_required' | 'pricing_service_required' | 'pricing_service_blocked'
    rule: string | null
    convention?: string | null
    conventions?: Array<string>
    diagnostics?: Array<{
      code: string
      level: 'comment' | 'warning' | 'blocking' | 'assistance'
      line: string | null
      message: string
    }>
    formulas?: Array<{
      line: string | null
      number: string
      label: string
      parameters: Array<{
        id: number
        label: string
        type: 'amount' | 'percent' | null
        default: number | null
      }>
    }>
    applied_formulas?: Array<{
      line: string | null
      number: string
      label: string | null
      parameters: Array<{
        id: number
        value: number | null
      }>
    }>
    directory?: {
      status: 'answered' | 'several' | 'too_many' | 'unknown_convention_type' | 'failed'
      calls: number
      called_at: number | null
      answers: Array<{
        position: number
        convention_type?: string
        secondary_criterion?: string
        network?: string
      }>
    }
    domain_proposals?: Array<{
      code: string
      label: string | null
    }>
    domain?: string | null
  } | null
  /** Le reste à charge de l'assuré, en centimes. */
  patient_amount_cents: number | null
  /** Ce qui a été réglé par les organismes, en centimes : la somme signée de ses paiements, régularisations comprises. */
  paid_amount_cents: number | null
  /** L'état de chaque part dans les retours de paiement : `paid`, `rejected`, `deferred`, ou null tant qu'aucun retour ne l'a dit. */
  returns: {
    amo: PartState | null
    amc: PartState | null
  }
  /** Les parts tenues pour payées à la main, sans retour de paiement. */
  forced_paid_parts: Array<ReturnPart>
  /** La caisse a régularisé la facture après l'avoir payée ou rejetée. */
  regularized_at: number | null
  rejection_code: string | null
  /** Référentiel => version retenue pour le calcul. */
  referential_versions: Record<string, string> | null
  ready_at: number | null
  secured_at: number | null
  transmitted_at: number | null
  acknowledged_at: number | null
  settled_at: number | null
  canceled_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
  updated: number | null
}

/** L'objet `claim_validation` de l'API. */
export interface ClaimValidation {
  object: 'claim_validation'
  claim: string
  valid: boolean
  violations: Array<{
    rule: string
    message: string
    param: string
    line: string | null
  }>
  /** Ce qui n'empêche pas la facture de partir, mais que le praticien doit savoir. */
  warnings: Array<{
    rule: string
    message: string
    param: string
    line: string | null
  }>
  /** Ce que les règles proposent au praticien, sans rien changer à la facture. `third_party_amo` : le tiers payant sur la part obligatoire qu'elles retiennent d'après la situation du patient, la nature d'assurance et les réglages du praticien. Null : elles ne concluent pas. `mode` : le mode de sécurisation que `finalize` retiendra, qui peut s'écarter de celui du brouillon (un acte à distance sans carte Vitale part en `sesam_sans_vitale`). Null : elles ne concluent pas, ou le mode demandé est refusé. `split` : quand des prestations doivent se facturer séparément, les prestations de chaque facture à faire, `cli_…`, la première restant sur ce brouillon ; `split` les répartit. Vide : rien à séparer. */
  proposed: {
    third_party_amo: boolean | null
    mode: ClaimMode | null
    split: Array<Array<string>>
  }
  /** Le contrôle complet des actes CCAM, passé quand plus rien d'autre ne refuse le brouillon. `source` : `module` (le service de tarification de la CCAM) ou `simulator` (mode test). `forcings` : l'indicateur de forçage que chaque acte transmettra. `diagnostics` : chaque règle enfreinte, sa référence, si le praticien peut l'outrepasser, les prestations visées et le message à lui montrer ; celles qu'il ne peut pas outrepasser sont aussi dans `violations`. `confirmation_required` : un forçage ou une règle outrepassable est signalé, et `finalize` attend `confirm_ccam_forcings`. Null : aucun contrôle, faute d'acte CCAM ou parce que la facture est refusée par ailleurs. */
  ccam_check: {
    source: string
    confirmation_required: boolean
    forcings: Array<{
      line: string
      indicator: string
    }>
    diagnostics: Array<{
      rule: string
      reference: string
      overridable: boolean
      lines: Array<string>
      message: string
    }>
  } | null
}

/** L'objet `complaint_report_contents` de l'API. */
export interface ComplaintReportContents {
  object: 'complaint_report_contents'
  complaint_report: string
  file_name: string
  size_bytes: number
  /** Le fichier chiffré, en base64. */
  contents: string | null
  livemode: boolean
}

/** L'objet `complaint_report` de l'API. */
export interface ComplaintReport {
  id: string
  object: 'complaint_report'
  claim: string
  practitioner: string
  /** La part réclamée. */
  part: ReturnPart
  /** Ce que le rapport porte : `RO` la part obligatoire, `RC` la part complémentaire, `GU` les deux parts d'une facture en gestion unique. */
  scope: 'RO' | 'RC' | 'GU'
  /** L'état de la facturation le jour de la réclamation. */
  claim_state: 'rejected' | 'anomaly' | 'pending'
  /** `queued` : remis à la boîte du praticien. `sent` : parti. `accepted` ou `rejected` : ce que le service d'accueil des réclamations en a dit, d'un point de vue technique. `failed` : il n'a pas quitté le cabinet. */
  status: ComplaintReportStatus
  /** Le sujet du message qui porte le rapport : il retrouve le message sur le réseau et rapproche ses retours. */
  message_subject: string
  file_name: string
  size_bytes: number
  /** Le code du message de service qui a rejeté le rapport. */
  rejection_code: string | null
  /** Ce que le service d'accueil dit du rejet, quand sa fiche d'incident se lit. */
  rejection_message: string | null
  /** Pourquoi le rapport n'a pas quitté le cabinet : `delivery_failed`, `recipient_refused`, `mailbox_unreachable`… Un nouveau rapport se crée. */
  failure_code: string | null
  /** Le rapport est accepté, mais chiffré avec un certificat que le service d'accueil dit remplacé : ce qu'il en dit. */
  certificate_warning: string | null
  certificate_warning_at: number | null
  sent_at: number | null
  accepted_at: number | null
  rejected_at: number | null
  failed_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `complementary_formulas` de l'API. */
export interface ComplementaryFormulas {
  object: 'complementary_formulas'
  claim: string
  /** La prestation demandée. Null : la demande vaut pour toute la facture. */
  line: string | null
  /** Ce que le service signale en répondant, comme `amc_pricing.diagnostics`. */
  diagnostics: Array<{
    code: string
    level: 'comment' | 'warning' | 'blocking' | 'assistance'
    line: string | null
    message: string
  }>
  /** Les formules de calcul à choisir (`lines[].amc_formula`), avec leurs paramètres : `amount` en centimes, `percent` en pour cent. */
  formulas: Array<{
    line: string | null
    number: string
    label: string
    parameters: Array<{
      id: number
      label: string
      type: 'amount' | 'percent' | null
      default: number | null
    }>
  }>
}

/** L'objet `coverage` de l'API. */
export interface Coverage {
  id: string
  object: 'coverage'
  /** L'identifiant du patient, ou l'objet avec expand[]=patient. */
  patient: string | Patient
  source: CoverageSource
  rights: CoverageRights
  regime_code: string | null
  fund_code: string | null
  center_code: string | null
  exemptions: Array<string>
  /** Le code situation de la période de droits, quatre chiffres, tel que la carte ou ADRi le donne. Il fixe le taux de remboursement. Null : inconnu, et les parts de la facture ne se calculent pas. */
  coverage_code: string | null
  /** La complémentaire que porte le support. Son mode de gestion (`management`) décide de la part complémentaire : sans lui, elle reste inconnue. En gestion unique, `mutual_number` est le numéro de mutuelle et `organization` le numéro de l'organisme complémentaire, que la carte ne donne que par ses services associés de type 7 ; sans `mutual_number`, `organization` est le numéro lu dans la zone mutuelle. `contract` est le numéro d’adhérent. En gestion séparée, `routing_code`, `host` et `domain` disent l’adressage de l’organisme que la carte porte. */
  complementary: {
    management?: 'single' | 'separate'
    organization?: string
    mutual_number?: string
    associated_service_type?: string
    associated_services?: string
    pricing_service_routing?: string
    routing_code?: string
    host?: string
    domain?: string
    contract?: string
    criteria_zone?: string
    processing_indicator?: string
    convention_type?: string
    secondary_criterion?: string
    valid_from?: string
    valid_until?: string
  } | null
  /** Les accidents du travail que porte la carte Vitale : l'organisme qui gère le risque par défaut, et les accidents inscrits, chacun avec son identifiant (numéro de l'accident sur neuf chiffres au régime général, date de l'accident ailleurs) et son organisme, neuf chiffres. Null : la lecture n'en dit rien. */
  work_accidents: {
    default_organism: string | null
    declared: Array<{
      identifier: string
      organism: string
    }>
  } | null
  /** Le service AMO du bénéficiaire, tel que la carte ou ADRi le donne : son code, deux chiffres (`01` à `03` disent une complémentaire santé solidaire, `10` sa sortie), et sa période. Null : la carte n'en porte pas, ou les droits ont été saisis. */
  amo_service: {
    code: string
    valid_from: string | null
    valid_until: string | null
  } | null
  /** Les quatre derniers chiffres du NIR propre au bénéficiaire, quand la carte le porte. Le numéro complet ne se lit que sur le suivi, les paiements et les rejets d'une facture en tiers payant (`nir`). */
  individual_nir_last4: string | null
  /** Le sexe du bénéficiaire, lu au premier chiffre du NIR propre que porte la carte : 1 masculin, 2 féminin. Null : la carte ne porte pas ce NIR, ou son premier chiffre ne dit pas le sexe. Il se compare aux traits rendus par INSi. */
  individual_sex: 'M' | 'F' | null
  /** La déclaration de médecin traitant que porte la carte : `true` si le bénéficiaire en a déclaré un, `false` s'il n'en a pas déclaré ou n'est pas concerné. Null : le support n'en dit rien, ou les droits ont été saisis. Une information pour le praticien, qui dit lui-même ce qu'il en est sur la facture (`context.treating_doctor_declared`). */
  treating_doctor_declared: boolean | null
  attested_situation: AttestedSituation | null
  /** Pour une saisie : le régime local d'Alsace-Moselle que le praticien déclare. Null : non déclaré, ce qui vaut non. */
  alsace_moselle: boolean | null
  read_at: number | null
  /** Le début des droits de base lus, `AAAA-MM-JJ`. Null : le support n'en porte pas. */
  valid_from: string | null
  valid_until: string | null
  /** La période de droits à montrer au praticien. Null pour presque tous : on lui dit « droits ouverts », sans dates, même quand `valid_from` et `valid_until` en portent. Deux bénéficiaires voient la leur, l'affilié de la Caisse des Français de l'étranger (régime 17) et le migrant permanent du régime général : « depuis le » sans `valid_until`, « du … au … » sinon. */
  rights_period: {
    valid_from: string | null
    valid_until: string | null
  } | null
  /** Pour `source: adri` et `source: vitale_app`, qui appelle toujours ADRi : l'appel au service d'où naissent les droits (`adc_…`, lisible par `GET /v1/adri_calls/{id}`), le support d'où partait la requête, la date des soins jugée, le jour de la réponse, et l'instant (secondes Unix) jusqu'auquel la réponse vaut preuve des droits sur la facture : vingt-quatre heures après la lecture. Après, la facture part sans cette preuve. Null pour un autre support. */
  adri: {
    call: string
    from: 'vitale_card' | 'vitale_app' | 'entered'
    reference_date: string
    answered_on: string | null
    usable_until: number
  } | null
  /** L'appel à ALDi parti seul à cette lecture (`alc_…`, lisible par `GET /v1/aldi_calls/{id}`), quand le praticien l'a réglé ainsi. Null sinon. */
  aldi_call: string | null
  /** Pour une carte Vitale lue : pourquoi un logiciel réglé en appel ciblé interroge ADRi sans attendre le praticien. `rights_closed` : les droits de base de la carte sont fermés à la date du jour, pas à celle des soins. `regulatory_third_party` : la carte porte une complémentaire santé solidaire ou une affection de longue durée. Null : l'appel ciblé n'est pas dû, ou ce n'est pas une carte (sans carte, il l'est toujours). */
  adri_targeted_call: 'rights_closed' | 'regulatory_third_party' | null
  /** Pour `source: vitale_app` : le contexte de l'appli d'où vient la couverture, `vac_…`, lisible par `GET /v1/vitale_app_contexts/{id}`. La facture se signe avec lui tant qu'il vaut. Null pour un autre support. */
  vitale_app_context: string | null
  livemode: boolean
  created: number
}

/** L'objet `webhook_endpoint` de l'API. */
export interface DeletedObject {
  id: string
  object: 'webhook_endpoint'
  deleted: boolean
}

/** L'objet `digital_prescription` de l'API. */
export interface DigitalPrescription {
  id: string
  object: 'digital_prescription'
  /** `retrieved` : la prescription est récupérée, son exécution reste à déclarer. `executed` : le téléservice a pris la déclaration. */
  status: DigitalPrescriptionStatus
  /** L'identifiant relevé sur l'ordonnance, quinze chiffres. */
  prescription_identifier: string
  /** La prescription que le téléservice a rendue. `prescriber` a la forme du prescripteur d'une prestation (`lines[].prescriber`), avec son nom ; `prescribed_on` est la date de prescription, `AAAA-MM-JJ`. */
  prescription: {
    prescribed_on: string | null
    prescriber: {
      last_name: string | null
      first_name: string | null
      identifier: string | null
      key: string | null
      rpps: string | null
      rpps_key: string | null
      exercise_condition: string | null
      structure_number: string | null
    }
    beneficiary: {
      last_name: string | null
      first_name: string | null
      birth_date: string | null
    }
    items: Array<{
      label: string
      quantity: number
    }>
    renewals: number
  } | null
  /** La facture qui exécute l'ordonnance, `clm_…`. Null tant qu'aucune ne la cite. */
  claim: string | null
  /** Le refus de la dernière déclaration d'exécution. `prescriber_mismatch` : la facture ne porte pas le prescripteur de l'ordonnance. Null sans refus. */
  execution_fault: {
    code: string
  } | null
  executed_at: number | null
  /** L'échange de la récupération avec le téléservice. */
  retrieval_trace: {
    request: Record<string, unknown>
    response: Record<string, unknown>
  }
  /** L'échange de la dernière déclaration d'exécution. Null avant la première. */
  execution_trace: {
    request: Record<string, unknown> | null
    response: Record<string, unknown> | null
  } | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `event` de l'API. */
export interface Event {
  id: string
  object: 'event'
  type: string
  livemode: boolean
  created: number
  api_version: string
  request: string | null
  data: {
    object: Record<string, unknown>
    previous_attributes: Record<string, unknown>
  }
}

/** L'objet `exam_voucher` de l'API. */
export interface ExamVoucher {
  object: 'exam_voucher'
  claim: string
  /** Le jour du prélèvement, `AAAA-MM-JJ` : la dernière prestation de la facture, sinon aujourd'hui. Les droits se lisent à cette date. */
  date: string
  /** La personne prélevée. `nir` : son propre numéro, clé comprise, quand la couverture le donne. */
  beneficiary: {
    first_name: string
    last_name: string
    birth_date: string | null
    rank: number
    nir: string | null
  }
  /** L'assuré qui ouvre droit, avec son numéro d'immatriculation entier, clé comprise. Ses nom et prénom sont null quand il est la personne prélevée. `address` : les lignes de son adresse que la carte Vitale porte, null quand le support n'en donne pas. */
  insured: {
    first_name: string | null
    last_name: string | null
    nir: string
    address: Array<string> | null
  }
  insurance_nature: ClaimInsuranceNature
  /** L'accident dont les soins sont la suite : du travail, avec son numéro et son organisme, ou de droit commun. Null sans accident. */
  accident: {
    kind: 'work' | 'common_law'
    date: string | null
    number: string | null
    organism: string | null
  } | null
  /** L'organisme d'assurance maladie obligatoire, le code situation qui vaut au jour du prélèvement, et les exonérations du ticket modérateur que la couverture porte. */
  amo: {
    regime_code: string | null
    fund_code: string | null
    center_code: string | null
    coverage_code: string | null
    exemptions: Array<string>
  }
  /** La complémentaire que la facture prend pour support, dans les noms de la fiche du patient : `organization` (son numéro), `contract`, `management`, `processing_indicator`, `routing_code`, `host` (l'identifiant de l'hôte), `domain` (le nom de domaine), `pricing_service_routing`, `convention_type`, `secondary_criterion`, `insured_identifier`, ceux qui sont connus. Null sans complémentaire. */
  amc: Record<string, string> | null
  /** Le tiers payant sur la part obligatoire. */
  third_party_amo: boolean
  /** Le tiers payant sur la part complémentaire, null tant que le praticien ne l'a pas choisi. */
  third_party_amc: boolean | null
  /** Le praticien qui prélève. */
  practitioner: {
    first_name: string
    last_name: string
    identifier: string
    billing_number: string | null
    specialty_code: string | null
  } | null
  livemode: boolean
}

/** L'objet `insi_batch` de l'API. */
export interface InsiBatch {
  id: string
  object: 'insi_batch'
  /** `pending` : déposé, en attente de traitement. `completed` : son résultat est rendu, ou le dépôt a échoué. */
  status: 'pending' | 'completed'
  /** `verified` : toutes les vérifications ont réussi. `not_verified` : au moins une a échoué. Null tant que le lot attend. */
  outcome: 'verified' | 'not_verified' | 'fault' | 'unusable' | null
  /** Le nombre de vérifications déposées. */
  entries_count: number
  /** Le numéro du lot rendu au dépôt. Null si le dépôt a échoué. */
  batch_number: string | null
  /** Chaque vérification, dans l'ordre du dépôt : le patient dont la fiche a donné l'INS et les traits, null pour un INS donné avec ses traits. `erased` : retirée avec le patient effacé, elle garde sa place sans aucune donnée. */
  entries: Array<{
    patient: string | null
    erased: boolean
  }>
  /** Pas avant cet instant, le résultat ne se demande pas : le délai estimé par le service. Null une fois le lot traité. */
  retrieve_after: number | null
  /** Le résultat de chaque vérification, dans l'ordre du dépôt. */
  results: Array<{
    outcome: 'verified' | 'not_verified' | 'unknown'
    patient: string | null
  }> | null
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
  } | null
  /** Le dépôt, puis chaque demande de résultat, avec leur réponse et la façon dont chacun s'est authentifié. */
  exchanges: Array<{
    soap_request: string
    soap_response: string
    authentication: 'cps' | 'certificate_auto' | 'certificate_manual' | 'psc'
  }>
  livemode: boolean
  created: number | null
}

/** L'objet `insi_call` de l'API. */
export interface InsiCall {
  id: string
  object: 'insi_call'
  /** `search_with_card` : recherche avec la carte Vitale. `search_with_traits` : recherche par les traits d'identité. `verify` : vérification d'un INS et de ses traits. */
  operation: InsiOperation
  /** `found` : une identité trouvée. `not_found` : aucune, le patient est inconnu. `multiple` : plusieurs identités, à départager. `verified` et `not_verified` : la vérification a réussi ou échoué. `fault` : le service a répondu par une erreur. `unusable` : la réponse n'a pas servi. */
  outcome: InsiOutcome
  /** L'identité trouvée : l'INS actif, les INS historisés, et les traits de référence. Null sans identité trouvée. Le matricule entier ne sort que de la fiche d'un patient à l'identité qualifiée. */
  identity: {
    ins: {
      value: null
      last4: string
      oid: string
      kind: 'nir' | 'nia'
      provisional: boolean
    }
    history: Array<{
      value: null
      last4: string
      oid: string
      kind: 'nir' | 'nia'
      provisional: boolean
    }>
    traits: {
      birth_name: string | null
      first_names: string | null
      sex: string | null
      birth_date: string | null
      birth_place: string | null
    }
  } | null
  /** L'erreur que le service a rendue. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
  } | null
  /** Ce qui a fait écarter la réponse. */
  unusable_reason: 'unreadable' | 'report' | 'ins' | 'traits' | null
  /** Chaque requête envoyée au service, sans l'en-tête de sécurité que le moteur ajoute, et sa réponse, dans l'ordre, avec la façon dont l'appel s'est authentifié. Une recherche en fait parfois plusieurs. */
  exchanges: Array<{
    soap_request: string
    soap_response: string
    authentication: 'cps' | 'certificate_auto' | 'certificate_manual' | 'psc'
  }>
  /** Le patient, `pat_…`. */
  patient: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `invoice` de l'API. */
export interface Invoice {
  id: string
  object: 'invoice'
  /** `usage` : les FSE d'un mois ; `entry_fee` : les frais d'entrée des services d'une demande ; `late_fees` : les pénalités de retard d'un impayé. */
  kind: InvoiceKind
  /** Le numéro légal, donné à l'émission ; null tant que la facture n'est pas émise. */
  number: string | null
  /** `draft` (pas encore émise), `open` (à payer), `paid`, `uncollectible`, `void`. */
  status: InvoiceStatus
  /** Le mois d'usage facturé, `2026-11` ; null pour des frais d'entrée. */
  period: string | null
  /** Les premiers frais d'entrée facturés, `ef_…` ; null pour l'usage. `entry_fees` les nomme tous. */
  entry_fee: string | null
  /** Tous les frais d'entrée que la facture porte, un par service : ceux d'une même demande se facturent ensemble. Vide pour l'usage. */
  entry_fees: Array<string>
  currency: string
  /** Le nombre de FSE facturées. */
  fse_count: number
  /** Une ligne par spécialité : nombre de FSE, prix unitaire en centimes (décimal, il peut descendre sous le centime ; pour un éditeur, le prix moyen du mois que tirent ses tranches de son volume total), plafond mensuel par praticien, ce que les plafonds ont retiré, montant (toutes taxes comprises si `tax_inclusive`). Un plafond négocié sur la facture ajoute une ligne négative, « Plafond mensuel négocié ». Pour des frais de retard, `late_fee` dit le calcul : `interest` (la base TTC, le taux annuel en points de base et les jours) ou `recovery_fee`, l'indemnité forfaitaire. */
  lines: Array<{
    description: string
    specialty_code: string | null
    quantity: number
    unit_amount_decimal: string | null
    monthly_cap: number | null
    capped_amount: number
    amount: number
    late_fee: {
      kind: string
      base: number | null
      rate: number | null
      days: number | null
    } | null
  }>
  /** Pour une facture regroupée d'une plateforme qui paie pour ses cabinets : une ligne par organisation, la plateforme comprise, avec ses FSE, ses praticiens et son montant hors taxes. Null pour une facture d'une seule organisation. */
  practices: Array<{
    organization: string | null
    name: string | null
    fse_count: number
    practitioners: number
    amount: number
  }> | null
  /** Hors taxes, en centimes. */
  subtotal: number
  /** Le taux de TVA, en points de base : 2000 font 20 %. */
  tax_rate: number
  /** Vrai pour la facture d'un cabinet : les montants des lignes comprennent la TVA, que `tax` en extrait. `subtotal` reste hors taxes. */
  tax_inclusive: boolean
  tax: number
  /** Toutes taxes comprises, en centimes. */
  total: number
  /** La page de la facture chez notre prestataire de paiement : la payer, la télécharger. */
  hosted_invoice_url: string | null
  invoice_pdf: string | null
  issued: number | null
  due: number | null
  paid: number | null
  /** La facture de pénalités de retard de cet impayé, `in_…` ; null sans pénalités. */
  late_fees_invoice: string | null
  /** Pour une facture de pénalités, l'impayé qu'elle sanctionne, `in_…` ; null sinon. */
  penalized_invoice: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `onboarding_session` de l'API. */
export interface OnboardingSession {
  id: string
  object: 'onboarding_session'
  /** La page hébergée où envoyer le praticien. Rendue seulement à la création : gardez-la, ou ouvrez une autre session. */
  url?: string
  /** `open` tant que le praticien n'a pas fini et que le lien vaut, `complete` quand il a fini, `expired` ensuite. */
  status: OnboardingSessionStatus
  /** L'étape où en est le praticien : `workstation`, `card`, `situation`, `control` (en mode test seulement), `transmission`, puis `done`. */
  current_step: OnboardingStep
  /** Où la page renvoie le praticien quand il a fini, avec `onboarding_session` en paramètre. */
  return_url: string
  /** Où la page renvoie le praticien si le lien a expiré : votre serveur y ouvre une autre session. */
  refresh_url: string | null
  /** Le poste associé, `ws_…`, une fois l'agent installé ou reconnu. */
  workstation: string | null
  /** Le praticien lu sur la CPS du poste, `prac_…`. */
  practitioner: string | null
  /** L'identité que le praticien a vérifiée sur la page par Pro Santé Connect, avant de présenter sa carte : `method` (`pro_sante_connect`) et `verified_at`. Null sans elle : la CPS lue l'identifie seule. Le praticien lu doit alors être celui de cette identité. */
  identity_verification: {
    method: 'pro_sante_connect'
    verified_at: number | null
  } | null
  /** La situation d'exercice qu'il a choisie pour facturer, `sit_…`. */
  situation: string | null
  /** La facture de contrôle à blanc : une facture fictive faite au nom du praticien, sous sa situation, validée, mise en forme et signée, qui ne part jamais. Elle se joue en mode test seulement, et doit avoir abouti avant la fin. `status` (`succeeded` ou `failed`), `claim` (la facture jouée, `clm_…`), `error_code` (ce qui l'a arrêtée) et `checked_at`. Null tant qu'elle n'a pas été jouée. */
  control_claim: {
    status: 'succeeded' | 'failed'
    claim: string | null
    error_code: string | null
    checked_at: number | null
  } | null
  /** Les fichiers du praticien ont-ils une voie prête vers l'Assurance Maladie : sa boîte aux lettres, ou celle de l'OCT d'Ophelix ? Null tant qu'il n'est pas identifié. */
  transmission_ready: boolean | null
  /** La vérification de la boîte aux lettres que le praticien a faite sur la page : la boîte qui porte ses lots s'est ouverte en envoi comme en relevé, sans rien envoyer ni effacer. `status` (`verified` ou `failed`), `route` (la voie vérifiée : `ophelix_oct`, `direct` ou `third_party_oct`), `error_code` (ce qui l'a fait échouer : `mailbox_unreachable`, `tls_failed`, `authentication_failed`, `mailbox_required`, `mailbox_missing`…) et `checked_at`. Null tant qu'elle n'a pas été faite. Elle ne bloque pas la fin. */
  mailbox_check: {
    status: 'verified' | 'failed'
    route: string | null
    error_code: string | null
    checked_at: number | null
  } | null
  workstation_linked_at: number | null
  practitioner_identified_at: number | null
  situation_chosen_at: number | null
  completed_at: number | null
  expires_at: number | null
  created: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
}

/** L'objet `patient_erasure` de l'API. */
export interface PatientErasure {
  id: string
  object: 'patient_erasure'
  /** Le patient, `pat_…`. Effacé, il ne se lit plus. */
  patient: string
  /** À la demande du patient, ou par la purge. */
  reason: 'request' | 'retention'
  /** `completed` : tout est effacé, l'identité comprise. `partial` : une part reste sous conservation, `retained` dit laquelle. */
  status: 'completed' | 'partial'
  /** L'identité du patient est effacée. */
  patient_erased: boolean
  /** Ce qui a été effacé, par type. */
  erased: {
    claims: number
    coverages: number
    quotes: number
    prior_agreements: number
    teleservice_calls?: number
    insi_batch_entries?: number
    vitale_app_contexts?: number
    digital_prescriptions?: number
    screening_envelopes?: number
  }
  /** Ce qui reste, et pourquoi : `billing_retention`, une facture signée dont le double se conserve ; `referenced`, une facture qu'une autre donnée cite encore. `retained_until` : la fin de conservation, null tant qu'aucune durée n'est réglée. */
  retained: Array<{
    object: 'claim'
    id: string
    reason: 'billing_retention' | 'referenced'
    retained_until: string | null
  }>
  livemode: boolean
  created: number | null
}

/** L'objet `patient_export` de l'API. */
export interface PatientExport {
  object: 'patient_export'
  patient: Patient
  /** Chaque lecture de droits, de la plus ancienne à la plus récente. */
  coverages: Array<Coverage>
  /** Chaque facture, avec ses prestations. */
  claims: Array<Claim>
  quotes: Array<Quote>
  prior_agreements: Array<PriorAgreement>
  /** Les paiements des caisses sur ses factures. */
  payments: Array<Payment>
  /** Les rejets de ses factures. */
  rejections: Array<Rejection>
  /** Chaque appel au service des droits en ligne fait pour lui, fautes comprises. */
  adri_calls: Array<AdriCall>
  /** Chaque appel au service des affections de longue durée fait pour lui. */
  aldi_calls: Array<AldiCall>
  /** Chaque recherche ou vérification de son identité nationale de santé. */
  insi_calls: Array<InsiCall>
  /** Les lots de vérification qui portent la sienne : son seul résultat, sans les échanges, qui portent aussi les autres. */
  insi_batches: Array<InsiBatch>
  /** Chaque consultation de son médecin traitant. */
  treating_doctor_lookups: Array<TreatingDoctorLookup>
  /** Chaque déclaration de son médecin traitant, celles faites avant que la fiche existe comprises. */
  treating_doctor_declarations: Array<TreatingDoctorDeclaration>
  /** Les contextes de l'appli carte Vitale nés de ses lectures : ses seules places, chacune à son rang. */
  vitale_app_contexts: Array<VitaleAppContext>
  /** Les ordonnances numériques exécutées par ses factures. */
  digital_prescriptions: Array<DigitalPrescription>
  /** Les rapports de réclamation de ses factures. */
  complaint_reports: Array<ComplaintReport>
  /** Les enveloppes de dépistage de la rétinopathie qui le concernent. */
  screening_envelopes: Array<ScreeningEnvelope>
  /** Le moment de l'export, en secondes Unix. */
  created: number
  livemode: boolean
}

/** L'objet `patient` de l'API. */
export interface Patient {
  id: string
  object: 'patient'
  first_name: string
  last_name: string
  /** Null pour un bénéficiaire fictif saisi sans date : la table des bénéficiaires fictifs la donne à la facture. */
  birth_date: string | null
  /** Le rang du bénéficiaire sur la carte. */
  rank: number
  quality: PatientQuality
  /** L'assuré qui ouvre droit, quand ce n'est pas le patient lui-même. */
  insured_first_name: string | null
  insured_last_name: string | null
  nir_last4: string
  /** La complémentaire gardée sur la fiche du patient. Une facture la prend pour support avec `complementary.patient_file`. Null : la fiche n'en garde pas. */
  complementary: {
    management?: 'single' | 'separate'
    organization?: string
    mutual_number?: string
    contract?: string
    insured_identifier?: string
    processing_indicator?: string
    routing_code?: string
    pricing_service_routing?: string
    convention_type?: string
    secondary_criterion?: string
    valid_from?: string
    valid_until?: string
  } | null
  /** L'identité nationale de santé : son statut, l'INS rendu par INSi et ses traits de référence, la pièce présentée. `ins.value`, le matricule entier, n'est rendu que pour une identité qualifiée. */
  identity: {
    status: 'provisional' | 'retrieved' | 'validated' | 'qualified'
    /** L'INS rendu par INSi. Sous `/v1`, null tant que l'identité n'est pas qualifiée : seul un INS qualifié se transmet. */
    ins: {
      value: string | null
      last4: string
      oid: string
      kind: 'nir' | 'nia'
      provisional: boolean
    } | null
    history_count: number
    traits: {
      birth_name: string | null
      first_names: string | null
      sex: string | null
      birth_date: string | null
      birth_place: string | null
    } | null
    /** L'identité sanitaire locale, saisie d'après une pièce d'identité ou récupérée d'INSi : les traits stricts en majuscules, le premier prénom de naissance, le nom et le prénom utilisés, le libellé d'un lieu de naissance inconnu du COG, et les coordonnées du patient (`phone`, `email`, `address`), gardées telles que saisies et jamais envoyées à INSi. Une fois l'identité récupérée, ses traits stricts sont ceux d'INSi et ne se modifient plus. Null sans identité saisie. */
    local_traits: {
      birth_name: string | null
      first_names: string | null
      first_name: string | null
      birth_date: string | null
      birth_date_fictitious: boolean
      sex: 'F' | 'M' | 'I' | null
      birth_place: string | null
      birth_place_label: string | null
      used_name: string | null
      used_first_name: string | null
      phone: string | null
      email: string | null
      address: string | null
      first_name_coherent: boolean
      complete: boolean
    } | null
    /** Une identité trouvée par INSi qui diffère de l'identité locale : l'appel (`isc_…`), ses traits et les traits qui diffèrent. Elle attend d'être acceptée (`insi_call`) ou refusée (`refusal`). Null sans elle. */
    pending: {
      insi_call: string | null
      traits: {
        birth_name?: string | null
        first_names?: string | null
        sex?: string | null
        birth_date?: string | null
        birth_place?: string | null
      } | null
      differences: Array<string>
    } | null
    document: 'identity_card' | 'passport' | 'residence_permit' | 'electronic_identity' | 'trusted_third_party' | 'vitale_app' | 'family_record_book' | 'none' | null
    document_trust: 'high' | 'low' | null
    validated: boolean
    attested: boolean
    doubtful: boolean
    homonym: boolean
    fictitious: boolean
    insi_call: string | null
    retrieved_at: number | null
    verification: {
      outcome: 'verified' | 'not_verified'
      at: number
    } | null
    review: {
      at: number
      insi_call: string | null
      reason: 'not_found' | 'multiple' | 'erroneous' | 'incomplete' | 'mismatch' | 'other' | null
    } | null
  }
  /** La dernière lecture de droits, ou l'objet avec expand[]=latest_coverage. Null : aucune lecture. */
  latest_coverage: string | Record<string, unknown> | null
  merged_into: string | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `payment` de l'API. */
export interface Payment {
  id: string
  object: 'payment'
  type: PaymentType
  part: ReturnPart | null
  /** Le montant, en centimes, signé : négatif pour une retenue ou un indu. */
  amount_cents: number
  /** Ce que la facture demandait pour cette part, en centimes. */
  requested_cents: number | null
  /** La facture qu'il règle. Null s'il n'en suit aucune, ou s'il attend un rapprochement à la main. */
  claim: string | null
  /** Rapproché d'une facture, ou ponctuel. `false` : à rapprocher à la main. */
  matched: boolean
  remittance: string
  /** L'organisme qui a émis le retour, tel que son fichier le nomme. */
  emitter: string | null
  /** Le virement qui le verse ou le retient, `po_…`. */
  payout: string | null
  /** Le type de retour NOEMIE : `01` liquidation, `02`, `03` paiement ponctuel, `04` et `05` régularisation. */
  return_code: string | null
  /** La facture telle que le retour la cite, avec le numéro et la date de création de son lot quand le retour les donne. */
  invoice: {
    number: string | null
    date: string | null
    type: string | null
    batch_number: string | null
    batch_date: string | null
  }
  /** Le numéro de facturation du professionnel payé. */
  practitioner_number: string | null
  /** Le virement : son libellé, qui le retrouve sur le relevé, sa date comptable et l'organisme payeur. */
  transfer: {
    label: string | null
    accounting_date: string | null
    payer: string | null
  }
  /** La référence de la dette d'une retenue. */
  debt_reference: string | null
  /** `CIN` constat initial, `RPR` repaiement. */
  operation_nature: string | null
  /** Le code d'un paiement ponctuel. */
  code: string | null
  /** Le libellé d'un paiement ponctuel, tel que la caisse le donne. */
  label: string | null
  /** Le détail d'un paiement ponctuel, une ligne par personne ouvrant droit : libellé, NIR s'il est donné, période avec ses dates de début et de fin, nombre de factures. */
  details: Array<{
    label: string | null
    nir: string | null
    period: string | null
    period_start: string | null
    period_end: string | null
    invoice_count: number | null
  }> | null
  /** Le commentaire de l'organisme, s'il en donne un. */
  comment: string | null
  /** L'assuré et le bénéficiaire tels que le retour les cite, quand il les donne : ils aident à retrouver la facture à la main, et restent une fois le retour rapproché. Donnée de santé : sa lecture est tracée. */
  beneficiary: Record<string, string | null> | null
  /** Le numéro d'immatriculation du bénéficiaire des soins, entier, avec sa clé, s'il est connu : celui de la facture une fois le retour rapproché, celui que cite le retour sinon. Null pour un paiement ponctuel, dont `details` porte les personnes. Donnée de santé : sa lecture est tracée. */
  nir: string | null
  /** Le numéro d'immatriculation de l'assuré qui ouvre le droit, entier, avec sa clé. Donnée de santé : sa lecture est tracée. */
  insured_nir: string | null
  matched_at: number | null
  livemode: boolean
  created: number | null
}

/** L'objet `payout` de l'API. */
export interface Payout {
  id: string
  object: 'payout'
  /** `pending` : en attente du relevé. `reconciled` : rapproché d'un crédit, ou pointé à la main. `discrepancy` : un écart est signalé. */
  status: PayoutStatus
  /** Le montant du virement, en centimes, signé : le cumul que le retour annonce. */
  amount_cents: number
  currency: 'eur'
  /** Ce que le relevé du compte montre du virement : la ligne 2 du libellé, sinon le libellé entier. */
  statement_descriptor: string | null
  /** Le libellé du virement, tel que le retour le donne. La ligne 1 nomme souvent le donneur d'ordre. */
  label: {
    line_1: string | null
    line_2: string | null
  }
  /** La date d'émission du virement, pas celle de son arrivée sur le compte. */
  accounting_date: string | null
  /** L'organisme payeur, tel que le retour le nomme. */
  payer: string | null
  /** Le numéro de facturation du professionnel payé. */
  practitioner_number: string | null
  /** Le fichier de retours qui l'annonce, `rem_…`. */
  remittance: string | null
  /** Les paiements et retenues qui le composent. */
  payment_count: number
  /** Les factures qu'il règle. */
  claim_count: number
  /** La somme signée de ses paiements et retenues, en centimes. Elle égale `amount_cents`, sauf écart `total_mismatch`. */
  detail_cents: number
  /** Son détail par type de mouvement, en centimes signés. */
  breakdown: {
    liquidation_cents: number
    regularization_cents: number
    one_off_payment_cents: number
    deduction_cents: number
  }
  /** Le crédit du relevé qui lui répond, `btx_…`. */
  bank_transaction: string | null
  /** Le montant crédité sur le compte, en centimes. Null tant qu'aucun crédit ne lui répond. */
  received_cents: number | null
  /** Le jour où le crédit apparaît sur le relevé. */
  arrival_date: string | null
  reconciliation: Reconciliation | null
  reconciled_at: number | null
  /** Les écarts : `amount_mismatch` (montant reçu différent), `not_received` (absent d'un relevé qui couvre sa date), `total_mismatch` (cumul du retour faux), `unmatched_payments` (paiements qui attendent leur facture). */
  discrepancies: Array<Record<string, string | number | null>>
  livemode: boolean
  created: number | null
}

/** L'objet `ping` de l'API. */
export interface Ping {
  object: 'ping'
  name: string
  api_version: 'v1'
  time: string
}

/** L'objet `practice` de l'API. */
export interface Practice {
  /** L'identifiant de l'organisation du cabinet. */
  id: string
  object: 'practice'
  name: string
  /** Quand le cabinet s'est rattaché. Vide une fois le lien défait. */
  attached_at: number | null
  /** Qui règle Ophelix pour les FSE du cabinet ce mois-ci : `platform`, la plateforme sur sa facture regroupée, ou `practice`, le cabinet lui-même à la grille de la plateforme. Le choix est celui de la plateforme, pour tous ses cabinets. */
  billed_to: 'platform' | 'practice'
}

/** L'objet `practice_situation` de l'API. */
export interface PracticeSituation {
  id: string
  object: 'practice_situation'
  /** Le numéro logique de la situation sur la carte. */
  number: number
  practice_mode: PracticeMode
  exercise_mode_code: string | null
  exercise_status_code: string | null
  activity_sector_code: string | null
  structure_identifier_type: string | null
  structure_identifier: string | null
  structure_name: string | null
  /** Le site de la situation, `site_…` : celui dont le numéro de structure est celui de la carte, ou celui qu'on lui a choisi si la carte n'en nomme pas. Null hors de tout site. */
  site: string | null
  billing_number: string | null
  billing_key: string | null
  replacement_number: string | null
  replacement_key: string | null
  convention_code: string | null
  specialty_code: string | null
  profession: PracticeProfession | null
  price_zone_code: string | null
  ik_zone_code: string | null
  approval_codes: Array<string>
  can_sign_invoice: boolean
  can_sign_batch: boolean
  /** Ce que la carte ne porte pas, renseigné par le praticien. */
  settings: Record<string, unknown>
  /** Vrai si une facture peut partir sous cette situation. */
  billable: boolean
  withdrawn_at: number | null
  livemode: boolean
  created: number | null
}

/** L'objet `practitioner` de l'API. */
export interface Practitioner {
  id: string
  object: 'practitioner'
  identifier_type: PractitionerIdentifierType
  identifier: string
  card_type: string | null
  first_name: string
  last_name: string
  profession: string
  /** La spécialité de sa première situation. Chaque situation porte la sienne. */
  specialty_code: string | null
  /** Le nom de cette spécialité en toutes lettres, pour un écran (« Infirmier », « Médecine générale ») ; null si le code est inconnu. */
  specialty_name: string | null
  /** La convention de sa première situation. Chaque situation porte la sienne. */
  convention_code: string | null
  status: PractitionerStatus
  situations: Array<PracticeSituation>
  /** L'heure de l'envoi quotidien de ses lots, `HH:MM` à l'heure de Paris. */
  batch_cutoff: string
  /** Sa boîte aux lettres, `mbx_…`. Elle porte ses fichiers en envoi direct et par un OCT tiers ; sans elle, ils partent par celle d'Ophelix, OCT. */
  mailbox: string | null
  /** La voie de ses lots : `ophelix_oct` (l'OCT d'Ophelix), `direct` (sa boîte, vers chaque organisme) ou `third_party_oct` (sa boîte, vers l'OCT qu'il a choisi). Sans choix : `direct` s'il a une boîte, sinon `ophelix_oct`. */
  transmission_route: TransmissionRoute
  /** L'OCT tiers qu'il a réglé, gardé même quand ses lots prennent une autre voie. Null s'il n'en a jamais réglé. */
  third_party_oct: {
    address: string
    emission: 'split_at_source' | 'single_file'
    application: string | null
    recipient_type: string | null
    recipient_number: string | null
  } | null
  /** Ses lots partis qui attendent encore leur accusé. Leurs retours arrivent dans la boîte qui a porté l'envoi : tant qu'il en reste, invitez le praticien à relever sa boîte avant de changer de voie. */
  batches_awaiting_acknowledgment: number
  onboarded_at: number | null
  /** L'identité du praticien attestée par Pro Santé Connect : par qui (`pro_sante_connect`), quand, et le savoir-faire que l'Annuaire Santé lui donne (`declared_specialty_code`, code de l'ANS, pas la spécialité de facturation, qui vient de sa carte). Null tant que personne ne l'a attestée. */
  identity_verification: {
    method: string
    verified_at: number | null
    declared_specialty_code: string | null
  } | null
  /** La dernière facture transmise. Null tant qu'aucune n'est partie. */
  last_transmitted_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `prescription_references` de l'API. */
export interface PrescriptionReferences {
  object: 'prescription_references'
  claim: string
  /** Le professionnel qui exécute les prescriptions : son numéro de facturation, clé comprise, et, sous une session de remplacement, l'identifiant du remplaçant. */
  executor: {
    first_name: string | null
    last_name: string | null
    billing_number: string | null
    replacement_identifier: string | null
  }
  /** L'ordonnance que la facture exécute, à retrouver par son prescripteur (numéro de facturation, clé comprise) et sa date, `AAAA-MM-JJ`. */
  prescription: {
    prescriber: string
    prescribed_on: string | null
  }
  /** Les dates des prestations servies, `AAAA-MM-JJ`, de la plus ancienne à la plus récente. */
  service_dates: Array<string>
  /** La personne soignée. Quand elle n'est pas l'assuré : `nir`, son propre numéro clé comprise, ou, à défaut, `birth_date`. Les deux sont null quand elle est l'assuré. */
  beneficiary: {
    first_name: string
    last_name: string
    nir: string | null
    birth_date: string | null
  }
  /** L'assuré qui ouvre droit, avec son numéro d'immatriculation entier, clé comprise. */
  insured: {
    nir: string
  }
  /** L'organisme de l'assuré : régime, caisse et centre. Null s'il n'est pas connu. */
  organism: string | null
  livemode: boolean
}

/** L'objet `prescription_slip` de l'API. */
export interface PrescriptionSlip {
  object: 'prescription_slip'
  practitioner: string
  practice_situation: string
  /** Le numéro de facturation du praticien, en tête de chaque bordereau. */
  billing_number: string | null
  created: number
  /** Un bordereau par groupe de régimes : régime général, régime agricole, indépendants, sections locales mutualistes, et un seul pour tous les autres. Le régime agricole en a deux, la MSA et le GAMEX, que `agricultural_scheme` distingue (`msa`, `gamex`, null hors du régime agricole). Dans un régime, les organismes par numéro croissant, leurs lots dans l'ordre de leur création, les factures par numéro. `payee` dit à qui va le règlement : `A` l'assuré, `TP` tiers payant sur les deux parts, `TPO` sur la part obligatoire seule, `TPC` sur la part complémentaire seule. `prescription_absence` dit pourquoi l'ordonnance n'est pas jointe : `PFR` paiement fractionné, `AP` partie avec une demande d'accord préalable. `nir` est le numéro d'immatriculation entier de l'assuré. */
  slips: Array<{
    regime_group: 'general' | 'agricultural' | 'self_employed' | 'local_mutual_sections' | 'other'
    agricultural_scheme: 'msa' | 'gamex' | null
    regimes: Array<{
      regime_code: string | null
      organisms: Array<{
        fund_code: string | null
        center_code: string | null
        batches: Array<{
          id: string
          number: string
          created: number | null
          claims: Array<{
            id: string
            invoice_number: string
            nir: string | null
            last_name: string | null
            first_name: string | null
            birth_date: string | null
            amount_cents: number | null
            payee: 'A' | 'TP' | 'TPO' | 'TPC' | null
            prescription_absence: 'PFR' | 'AP' | null
            prescription_enclosed: boolean
          }>
        }>
      }>
    }>
    claim_count: number
    prescription_count: number
  }>
}

/** L'objet `prior_agreement` de l'API. */
export interface PriorAgreement {
  id: string
  object: 'prior_agreement'
  status: PriorAgreementStatus
  practitioner: string
  patient: string
  /** Le devis dont la demande porte les soins, `qt_…`. */
  quote: string | null
  /** Les actes demandés. */
  lines: Array<{
    nomenclature: string
    code: string
    quantity: number
    coefficient: string
  }>
  /** Les soins n'attendent pas la réponse : la facture porte le code d'urgence dès l'envoi. */
  urgent: boolean
  channel: PriorAgreementChannel | null
  /** Le jour où la demande est partie. */
  sent_on: string | null
  response: PriorAgreementResponse | null
  /** Le jour où la réponse est arrivée. */
  responded_on: string | null
  /** L'identification que porte la réponse. */
  identifier: string | null
  /** Ce qu'une ligne de facture porte de cette entente, à recopier dans `lines[].prior_agreement`. Null tant qu'elle ne permet pas de facturer. */
  claim_line_agreement: {
    response: 'favorable' | 'no_answer' | 'emergency'
    sent_on: string
    identifier?: string
  } | null
  sent_at: number | null
  approved_at: number | null
  refused_at: number | null
  canceled_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `quote_line` de l'API. */
export interface QuoteLine {
  id: string
  object: 'quote_line'
  nomenclature: ClaimLineNomenclature
  code: string
  /** La date prévue des soins, qui donne le tarif. La facture prendra celle du soin. */
  service_date: string
  quantity: number
  /** Le coefficient de l'acte, en chaîne décimale. */
  coefficient: string
  modifiers: Array<string>
  prescriber: Record<string, string | boolean> | null
  /** Les détails d'une ligne de facture que la ligne porte déjà : lieu, établissement, forfait technique, extension documentaire. */
  details: Record<string, unknown>
  /** Le prix unitaire demandé, en centimes. Null : le tarif s'applique. */
  unit_price_cents: number | null
  /** Le prix unitaire retenu à la date prévue, en centimes. */
  base_unit_cents: number | null
  /** Le montant proposé, en centimes. */
  amount_cents: number | null
  /** La base de remboursement estimée, en centimes. */
  base_amount_cents: number | null
  /** La part obligatoire estimée, en centimes. Null : pas encore calculable. */
  amo_amount_cents: number | null
  /** La part complémentaire estimée, en centimes. Zéro sans part complémentaire, null quand elle reste inconnue. */
  amc_amount_cents: number | null
  reimbursement_rate: number | null
  exemption_code: string | null
  /** Les étapes de l'estimation, chacune avec la règle qui l'a produite. */
  pricing_steps: Array<{
    rule: string
    step: string
    value: unknown
  }>
  livemode: boolean
}

/** L'objet `quote` de l'API. */
export interface Quote {
  id: string
  object: 'quote'
  status: QuoteStatus
  practitioner: string
  practice_situation: string | null
  patient: string
  /** La lecture de droits qui a servi à estimer les parts. */
  coverage: string | null
  insurance_nature: ClaimInsuranceNature
  third_party_amo: boolean
  third_party_amc: boolean
  /** Le contexte de la facture à venir, mêmes champs qu'une facture. */
  context: Record<string, string>
  complementary: {
    convention?: string | null
    coverage_response?: Record<string, unknown> | null
  } | null
  /** Le dernier jour où le patient peut accepter le devis. */
  valid_until: string
  lines: Array<QuoteLine>
  /** Le total proposé, en centimes. */
  amount_cents: number | null
  /** La base de remboursement estimée, en centimes. */
  base_amount_cents: number | null
  /** La part obligatoire estimée, en centimes. Null : pas encore calculable, par exemple sans code situation. */
  amo_amount_cents: number | null
  /** La part complémentaire estimée, en centimes. Zéro sans part complémentaire, null quand elle reste inconnue : `amc_pricing` dit pourquoi. */
  amc_amount_cents: number | null
  /** L'explication de la part complémentaire, comme sur une facture. */
  amc_pricing: {
    status: 'computed' | 'not_applicable' | 'unknown'
    reason: string
    rule: string | null
    diagnostics?: Array<{
      code: string
      level: 'comment' | 'warning' | 'blocking' | 'assistance'
      line: string | null
      message: string
    }>
    formulas?: Array<{
      line: string | null
      number: string
      label: string
      parameters: Array<{
        id: number
        label: string
        type: 'amount' | 'percent' | null
        default: number | null
      }>
    }>
  } | null
  /** Le reste à charge estimé de l'assuré, en centimes. */
  patient_amount_cents: number | null
  /** Référentiel => version retenue pour l'estimation. */
  referential_versions: Record<string, string> | null
  /** La facture née du devis, `clm_…`, une fois facturé. */
  claim: string | null
  finalized_at: number | null
  accepted_at: number | null
  declined_at: number | null
  expired_at: number | null
  invoiced_at: number | null
  canceled_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
  updated: number | null
}

/** L'objet `referential_version` de l'API. */
export interface ReferentialVersion {
  id: string
  object: 'referential_version'
  kind: ReferentialKind
  label: string
  effective_from: string
  effective_to: string | null
  created: number
}

/** L'objet `rejection` de l'API. */
export interface Rejection {
  id: string
  object: 'rejection'
  /** `deferred` : la caisse n'a pas fini, un second retour viendra. */
  status: RejectionStatus
  source: RejectionSource
  part: ReturnPart | null
  /** Le code du rejet, tel que l'organisme le donne. */
  code: string | null
  /** Le libellé du rejet, tel que l'organisme le donne. */
  label: string | null
  /** Le même libellé, rendu lisible : en minuscules quand la caisse l'écrit en capitales. */
  reason: string | null
  level: RejectionLevel | null
  /** La place de la prestation rejetée dans la facture, à partir de 1. */
  line_number: number | null
  /** La prestation rejetée, `cli_…`, quand la facture est rapprochée. */
  claim_line: string | null
  /** Le rang du code affiné dans sa prestation. */
  rank: number | null
  /** Le code affiné que vise un rejet de niveau `detail`, déduit de la prestation et du rang : l'acte CCAM de la ligne, son médicament, ou le code de biologie ou le produit de la LPP qui tient ce rang dans son détail. Null quand la facture n'est pas rapprochée ou que le rang ne désigne rien. */
  refined_code: string | null
  /** Ce que la réémission peut corriger pour y répondre : `coverage`, `context`, `lines`, `complementary`. Vide : rien à modifier, la facture se signe à nouveau, ou la caisse n'a pas fini. */
  editable: Array<string>
  /** La prestation que vise le rejet : nature, date des soins, exécutant. */
  service: Record<string, string | null> | null
  /** Le commentaire de l'organisme, s'il en donne un. */
  comment: string | null
  claim: string | null
  /** Rapproché d'une facture. `false` : à rapprocher à la main. */
  matched: boolean
  remittance: string | null
  acknowledgment: string | null
  /** La facture telle que le retour la cite, avec le numéro et la date de création de son lot quand le retour les donne. */
  invoice: {
    number: string | null
    date: string | null
    type: string | null
    batch_number: string | null
    batch_date: string | null
  }
  /** L'assuré et le bénéficiaire tels que le retour les cite, quand il les donne : ils aident à retrouver la facture à la main, et restent une fois le retour rapproché. Donnée de santé : sa lecture est tracée. */
  beneficiary: Record<string, string | null> | null
  /** Le numéro d'immatriculation du bénéficiaire des soins, entier, avec sa clé, s'il est connu : celui de la facture une fois le retour rapproché, celui que cite le retour sinon. Donnée de santé : sa lecture est tracée. */
  nir: string | null
  /** Le numéro d'immatriculation de l'assuré qui ouvre le droit, entier, avec sa clé. Donnée de santé : sa lecture est tracée. */
  insured_nir: string | null
  matched_at: number | null
  livemode: boolean
  created: number | null
}

/** L'objet `remittance` de l'API. */
export interface Remittance {
  id: string
  object: 'remittance'
  /** La référence NOEMIE du fichier : `580`. */
  norm: string
  /** L'organisme qui a émis le fichier, tel que l'entité 000 le nomme. */
  emitter: string | null
  source: ReturnSource
  file_name: string | null
  /** Les retours du fichier : un par facture, paiement ponctuel ou retenue. */
  return_count: number
  /** Les retours rapprochés d'une facture. */
  matched_count: number
  /** Les retours de facture qu'aucune facture n'a reconnus : ils attendent un rapprochement à la main. */
  unmatched_count: number
  /** La somme signée des virements du fichier, en centimes. */
  total_cents: number
  /** Les écarts relevés : `unmatched` (retour sans facture), `underpaid` (payé moins que demandé), `total_mismatch` (cumul d'un virement faux), `unknown_return` (type de retour inconnu). */
  discrepancies: Array<Record<string, string | number | null>>
  received_at: number | null
  livemode: boolean
  created: number | null
}

/** L'objet `replacement_session` de l'API. */
export interface ReplacementSession {
  id: string
  object: 'replacement_session'
  /** `open` : le remplaçant peut facturer sous une situation du titulaire. `closed` : il ne le peut plus. */
  status: ReplacementSessionStatus
  /** Le praticien titulaire qui se fait remplacer, `prac_…`. */
  holder: string
  /** Les situations de titulaire copiées de sa carte : celles sous lesquelles le remplaçant peut facturer. */
  holder_situations: Array<PracticeSituation>
  replacement_identifier_type: PractitionerIdentifierType | null
  /** L'identifiant national du remplaçant, tel que le titulaire l'a déclaré. Null une fois la session close avec suppression. */
  replacement_identifier: string | null
  /** Le praticien remplaçant, `prac_…`, quand son identifiant a été lu dans sa carte. */
  replacement: string | null
  /** Le rythme du remplacement que le titulaire a mémorisé : ses périodes et, pour un remplacement régulier, ses jours de la semaine, de 1 (lundi) à 7. Il informe : la session s'ouvre et se clôt par vos appels. Null sans rythme, et une fois la session close avec suppression. */
  schedule: {
    periods: Array<{
      starts_on: string
      ends_on: string
    }>
    weekdays: Array<number>
  } | null
  /** Les factures de la session qui ne sont pas encore en lot. À vérifier avant de la clore. */
  pending_claim_count: number
  /** Vrai une fois l'identifiant déclaré et le rythme supprimés : la session ne se rouvre plus. */
  purged: boolean
  opened_at: number | null
  closed_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `screening_envelope_contents` de l'API. */
export interface ScreeningEnvelopeContents {
  object: 'screening_envelope_contents'
  screening_envelope: string
  /** Les quatre clichés des yeux, en base64. */
  images: Array<{
    media_type: string
    data: string
  }>
  /** Les données cliniques d'orientation numérisées, quand le prescripteur en a fourni. */
  clinical_data: {
    media_type: string
    data: string
  } | null
  /** Le compte rendu de l'orthoptiste (commentaire général), facultatif. */
  report: string | null
  /** Les coordonnées du patient. */
  patient: {
    last_name: string | null
    first_name: string | null
    rpps: string | null
    birth_date: string | null
    address: {
      line: string | null
      postal_code: string | null
      city: string | null
    } | null
    phone: string | null
    email: string | null
  }
  /** Les coordonnées du médecin prescripteur, à qui l'ophtalmologiste adresse son compte rendu de lecture. */
  prescriber: {
    last_name: string | null
    first_name: string | null
    rpps: string | null
    birth_date: string | null
    address: {
      line: string | null
      postal_code: string | null
      city: string | null
    } | null
    phone: string | null
    email: string | null
  }
  /** Le fichier des données administratives, sous la forme d'un `screening_file` lu : identification, contexte de facturation, et ce qui sert à facturer. */
  administrative: ScreeningFile
  /** Le volet CRRTN tel qu'il part, `IHE_XDM.zip` en base64. Null pour une enveloppe reçue : l'archive s'efface dès ses éléments extraits. */
  archive: string | null
  archive_file_name: 'IHE_XDM.zip' | null
  livemode: boolean
}

/** L'objet `screening_envelope` de l'API. */
export interface ScreeningEnvelope {
  id: string
  object: 'screening_envelope'
  /** `outgoing` : composée et envoyée par l'orthoptiste. `incoming` : reçue par l'ophtalmologiste. */
  direction: ScreeningEnvelopeDirection
  /** `draft`, `sending`, `sent`, `acknowledged`, `failed` chez l'orthoptiste ; `received` ou `failed` (illisible) chez l'ophtalmologiste ; `purged` une fois effacée à son terme. */
  status: ScreeningEnvelopeStatus
  practitioner: string | null
  /** La facture de la rétinographie de l'orthoptiste dont l'enveloppe est tirée. Null pour une enveloppe reçue. */
  claim: string | null
  /** La facture de la lecture différée (BGQP140) de l'ophtalmologiste, rattachée à l'enveloppe reçue. */
  reading_claim: string | null
  /** La couverture qu'ADRi a rendue pour le bénéficiaire de l'enveloppe reçue (`POST …/rights`) : la feuille de la lecture s'appuie sur elle. Null tant qu'ADRi n'a pas répondu, ou hors maladie et maternité. */
  rights_coverage: string | null
  /** L'adresse MSSanté de l'ophtalmologiste destinataire. */
  recipient: string | null
  /** L'adresse MSSanté de l'orthoptiste expéditeur, pour une enveloppe relevée dans la boîte. */
  sender: string | null
  /** L'identifiant du courriel du dispositif, sur cinq chiffres, une fois l'enveloppe partie ou reçue. */
  sequence: string | null
  /** L'objet du courriel, `[CRRTN][id] …`. */
  subject: string | null
  image_count: number
  has_clinical_data: boolean
  has_report: boolean
  /** Pourquoi une enveloppe reçue ne se lit pas : `archive_missing`, `archive_unreadable`, `metadata_missing`, `document_missing`, `administrative_file_missing`, `administrative_file_invalid`, `patient_missing`, `prescriber_missing`, `images_missing`, `attachment_unreadable`… L'ophtalmologiste se tourne vers l'orthoptiste. */
  rejection_code: string | null
  /** Pourquoi une enveloppe n'est pas partie ou pas arrivée : `undelivered`, `recipient_refused`, `mailbox_unreachable`… Elle se renvoie. */
  failure_code: string | null
  sent_at: number | null
  acknowledged_at: number | null
  failed_at: number | null
  received_at: number | null
  /** L'archive reçue s'efface dès ses éléments extraits. */
  archive_deleted_at: number | null
  /** Le terme de la conservation : trente jours après l'envoi chez l'orthoptiste, quatre-vingt-dix jours après la réception chez l'ophtalmologiste. */
  purge_after: number | null
  purged_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `screening_file` de l'API. */
export interface ScreeningFile {
  object: 'screening_file'
  /** La facture de l'orthoptiste dont le fichier est tiré. Null pour un fichier lu. */
  claim: string | null
  /** La version du modèle du fichier (`1.0.0`). */
  version: string | null
  /** Le jour où l'orthoptiste a créé le fichier, `AAAA-MM-JJ`. */
  created_on: string | null
  /** Le bénéficiaire des soins. `certified_nir` : son propre numéro, lu en carte Vitale ; null sans carte. `birth_date` peut être une date lunaire. */
  beneficiary: {
    usual_name: string | null
    last_name: string | null
    first_name: string | null
    certified_nir: string | null
    certified_nir_key: string | null
    certified_on: string | null
    birth_date: string | null
    rank: string | null
  }
  /** L'assuré qui ouvre droit, son numéro d'immatriculation entier et sa clé. */
  insured: {
    nir: string | null
    nir_key: string | null
  }
  /** L'organisme d'assurance maladie. Null sans carte hors maladie et maternité. */
  amo: {
    regime_code: string | null
    fund_code: string | null
    center_code: string | null
  } | null
  /** La nature d'assurance de la rétinographie : `10` maladie, `13` maladie au régime local d'Alsace-Moselle, `22` soins médicaux gratuits, `30` maternité, `41` accident du travail ou maladie professionnelle. */
  insurance_nature_code: '10' | '13' | '22' | '30' | '41' | null
  /** La date de l'accident de droit commun dont les soins sont la suite, `AAAA-MM-JJ`. */
  common_law_accident_date: string | null
  /** La date de maternité, `AAAA-MM-JJ`. */
  maternity_date: string | null
  /** L'accident du travail ou la maladie professionnelle, et l'organisme qui le gère. */
  work_accident: {
    date: string | null
    number: string | null
    key: string | null
    regime_code: string | null
    fund_code: string | null
    center_code: string | null
  } | null
  /** Vrai quand les soins sont en rapport avec le protocole d'une affection de longue durée. */
  ald_protocol: boolean
  /** La complémentaire réglementaire : la complémentaire santé solidaire, ou l'aide médicale de l'État de base. */
  regulatory_complementary: 'c2s' | 'ame' | null
  /** Le fichier XML à joindre à l'enveloppe des éléments du volet CRRTN. Null pour un fichier lu. */
  xml: string | null
  /** Pour un fichier lu : vrai quand la nature d'assurance (maladie, maternité) demande d'interroger le téléservice ADR. */
  adr_required: boolean | null
  /** Pour un fichier lu : les parties du fichier qui servent à facturer, selon la nature d'assurance et la réponse du téléservice ADR. Ce qu'elles ne couvrent pas vient de la réponse d'ADR. */
  billing_sections: Array<'beneficiary' | 'insured' | 'amo' | 'common_law_accident' | 'maternity' | 'work_accident' | 'ald_protocol' | 'regulatory_complementary'> | null
  livemode: boolean
}

/** L'objet `site_overview` de l'API. */
export interface SiteOverview {
  object: 'site_overview'
  /** Le début de la période des factures et des lots en échec. */
  starts_at: number | null
  /** La fin de la période. */
  ends_at: number | null
  /** Une ligne par site ouvert, rangés par nom, puis une ligne sans site (`site` null) pour ce que rien ne range, si elle n'est pas vide. Les factures comptées sont celles parties sur la période (ni brouillon, ni prête, ni annulée) ; `batches_awaiting_acknowledgment` compte les lots envoyés qui attendent leur accusé, quelle que soit leur date. Un membre limité à des sites ne voit que les siens. */
  sites: Array<{
    site: string | null
    name: string | null
    practitioner_count: number
    workstation_count: number
    claim_count: number
    claim_amount_cents: number
    rejected_claim_count: number
    batches_awaiting_acknowledgment: number
    failed_batch_count: number
  }>
  /** La somme des lignes. Un praticien qui exerce sur deux sites ne compte qu'une fois. */
  total: {
    practitioner_count: number
    workstation_count: number
    claim_count: number
    claim_amount_cents: number
    rejected_claim_count: number
    batches_awaiting_acknowledgment: number
    failed_batch_count: number
  }
}

/** L'objet `site` de l'API. */
export interface Site {
  id: string
  object: 'site'
  /** Le nom affiché du site. */
  name: string
  structure_identifier_type: StructureIdentifierType | null
  /** Le numéro de structure que les cartes CPS portent dans les situations de ce site : FINESS géographique, SIRET, numéro de cabinet. Une situation de ce numéro est de ce site, d'office. */
  structure_identifier: string | null
  address_line: string | null
  postal_code: string | null
  city: string | null
  /** Vrai une fois le site archivé : il ne prend plus de situation ni de poste. */
  archived: boolean
  archived_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `status` de l'API. */
export interface Status {
  object: 'status'
  /** `operational`, `degraded` ou `down`. */
  status: string
  components: Array<{
    id: string
    status: string
  }>
  checked_at: number | null
  /** Les incidents publiés par notre équipe, en cours ou résolus depuis une semaine, du plus récent au plus ancien. `component` : `api`, `background_tasks`, `webhooks`, `transmission`, `remittances`, `adri` ou `insi`. `status` : `investigating`, `identified`, `monitoring` ou `resolved`. */
  incidents: Array<{
    id: string
    object: 'incident'
    title: string
    component: 'api' | 'background_tasks' | 'webhooks' | 'transmission' | 'remittances' | 'adri' | 'insi'
    status: 'investigating' | 'identified' | 'monitoring' | 'resolved'
    started: number
    resolved: number | null
    updates: Array<{
      status: 'investigating' | 'identified' | 'monitoring' | 'resolved'
      message: string
      published: number
    }>
    postmortem: {
      body: string | null
      published: number
    } | null
  }>
}

/** L'objet `supporting_document_batch` de l'API. */
export interface SupportingDocumentBatch {
  id: string
  object: 'supporting_document_batch'
  /** `created` : préparé, pas encore parti ; `sent` ; `acknowledged` ; `failed` : refusé, ses pièces repartent, sont redemandées, ou attendent le traitement manuel (`manually_handleable`) ; `disc_saved` : gardé pour le disque que le praticien grave ; `disc_archived` : son disque est remis à la caisse. */
  status: SupportingDocumentBatchStatus
  /** Le nom du lot, `<numéro de facturation>-<compostage>`, que l'accusé cite. */
  name: string
  /** Le lot de factures que ces pièces suivent. */
  batch: string | null
  practitioner: string
  /** Son rang parmi les lots de pièces de ce lot de factures, et leur nombre. */
  sequence: number
  sequence_count: number
  dossier_count: number
  document_count: number
  /** La boîte du point d'accueil destinataire. */
  recipient: string | null
  file_name: string | null
  size_bytes: number | null
  /** Second envoi de ses dossiers : dans un lot reconstitué après un refus, ou du même lot resté sans réponse. */
  retransmission: boolean
  /** À retransmettre : resté sans réponse ou refusé par le réseau, le lot repart tel quel au passage suivant. Vide une fois reparti. */
  resend_requested_at: number | null
  /** Le lot ne peut plus repartir, ses pièces attendent l'acceptation du praticien : `POST /v1/supporting-document-batches/{id}/handle_manually`. */
  manually_handleable: boolean
  /** L'acceptation du praticien : les pièces du lot sont à adresser sur papier. */
  manually_handled_at: number | null
  /** Le code de l'accusé négatif. */
  failure_code: string | null
  failure_label: string | null
  /** Le dernier envoi : celui du renvoi quand `retransmission` est vrai sous le même nom. */
  sent_at: number | null
  /** Le réseau garde le lot pendant une indisponibilité de la caisse : il attend son accusé, sans renvoi. */
  provisional_at: number | null
  acknowledged_at: number | null
  /** Le dernier disque construit avec ce lot, `sdd_…`. */
  disc: string | null
  /** Le terme de la conservation du lot sur le poste : après son accusé, ou après la remise de son disque. */
  retained_until: number | null
  failed_at: number | null
  livemode: boolean
  created: number | null
}

/** L'objet `supporting_document_disc_file` de l'API. */
export interface SupportingDocumentDiscFile {
  object: 'supporting_document_disc_file'
  /** Le disque, `sdd_…`. */
  supporting_document_disc: string
  /** Toujours `application/zip`. */
  content_type: 'application/zip'
  file_name: string
  size_bytes: number
  /** L'archive, encodée en base 64 : à extraire à la racine du disque. */
  contents: string
}

/** L'objet `supporting_document_disc` de l'API. */
export interface SupportingDocumentDisc {
  id: string
  object: 'supporting_document_disc'
  /** `built` : l'archive attend d'être gravée et remise ; `transmitted` : le praticien l'a remise à la caisse, ses lots sont archivés sur disque. */
  status: 'built' | 'transmitted'
  practitioner: string
  practice_situation: string | null
  /** `option` : le praticien grave toutes ses pièces ; `degraded` : il grave des lots après un échec de la messagerie. */
  reason: string
  /** Le nom à donner au disque en le gravant : le numéro de facturation du praticien. */
  volume_label: string
  /** Ce que le praticien écrit sur le disque : `billing_number`, puis, pour `option`, la période de facturation (`period`, `JJ-MM-AAAA`) et le premier et le dernier lot (`lots`) ; pour `degraded`, la période (`period`, `JJMMAAAA`) et le premier lot (`first_lot`) ; `order` (`1/3`) quand l'envoi compte plusieurs disques. */
  label: Record<string, unknown>
  /** La période que le disque couvre, `AAAA-MM-JJ`. */
  period_from: string
  period_until: string
  /** Les lots de pièces gravés, `sdb_…`. */
  batches: Array<string>
  dossier_count: number
  document_count: number
  /** Les dossiers que le disque garde en clair : chaque fichier de l'archive, dans l'ordre du disque (pages de garde, bordereaux, puis par lot de factures l'entête, les index `D-nnn.xml`, les pièces `P-nnn-mmm.pdf` et la page de chaque facture). Le chemin et la taille seulement, ni contenu ni NIR. Vide pour un disque construit avant ce champ. */
  files: Array<{
    path: string
    size_bytes: number
  }>
  file_name: string
  size_bytes: number
  /** Le jour de la remise à la caisse, `AAAA-MM-JJ`. */
  transmitted_on: string | null
  /** Le terme de la conservation de ses lots sur le poste, à compter de la remise. */
  retained_until: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `supporting_document_file` de l'API. */
export interface SupportingDocumentFile {
  object: 'supporting_document_file'
  /** La pièce, `sdoc_…`. */
  supporting_document: string
  /** Toujours `application/pdf`. */
  content_type: 'application/pdf'
  size_bytes: number
  /** Le PDF, encodé en base 64. */
  contents: string
}

/** L'objet `supporting_document` de l'API. */
export interface SupportingDocument {
  id: string
  object: 'supporting_document'
  /** `draft` : à qualifier et joindre ; `attached` : part avec le lot de pièces qui suit le lot de ses feuilles ; `sent`, puis `acknowledged`, ou `rejected` (à numériser à nouveau) ; `paper` : à adresser sur papier. */
  status: SupportingDocumentStatus
  nature: SupportingDocumentNature | null
  /** Les feuilles qu'elle justifie, `clm_…`, la première la porte. */
  claims: Array<string>
  practitioner: string | null
  /** L'identifiant SCOR de la pièce, posé quand elle est jointe. */
  identifier: string | null
  /** Le nom du fichier déposé. */
  file_name: string | null
  /** Ce qui a été déposé : `pdf`, `jpeg` ou `png`. La pièce gardée est toujours un PDF/A-1b. */
  source_type: string
  /** La taille du PDF transmis, 250 Ko au plus. */
  size_bytes: number
  page_count: number
  /** Le numéro de facturation du prescripteur d'une ordonnance. */
  prescriber: string | null
  /** La date de la prescription, `AAAA-MM-JJ`. */
  prescribed_on: string | null
  /** Le lot de pièces qui l'a portée, `sdb_…`. */
  batch: string | null
  /** Le code du point d'accueil quand la pièce est refusée (`5380` : numérisation non conforme). */
  rejection_code: string | null
  rejection_label: string | null
  digitized_at: number | null
  attached_at: number | null
  sent_at: number | null
  acknowledged_at: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  created: number | null
}

/** L'objet `test_feed` de l'API. */
export interface TestFeed {
  object: 'test_feed'
  events: Array<{
    id: string
    type: string
    created: number
    body: string
  }>
  requests: Array<{
    id: string
    method: string
    path: string
    status: number
    duration_ms: number
    error_code: string | null
    api_key: string | null
    created: number
  }>
  events_cursor: string
  requests_cursor: string
  signing_secret: string
  poll_interval: number
}

/** L'objet `test_scenarios` de l'API. */
export interface TestScenarios {
  object: 'test_scenarios'
  vitale_cards: Array<unknown>
  /** Les applis carte Vitale, pour `POST /v1/vitale_app_contexts`. */
  vitale_apps: Array<unknown>
  cps_cards: Array<unknown>
  returns: Array<unknown>
  /** Les réponses du double d'ADRi, pour `source: adri` (`adri.scenario`). */
  adri: Array<unknown>
  /** Les réponses des doubles d'IMTi et de DMTi (`imti.scenario`, `dmti.scenario`). */
  imti: Array<unknown>
  dmti: Array<unknown>
  /** Les réponses du double d'INSi, pour `POST /v1/insi_calls` et `/v1/insi_batches` (`insi.scenario`). */
  insi: Array<unknown>
  /** Les réponses du double du téléservice de l'ordonnance numérique (`scenario` de `POST /v1/digital_prescriptions`). */
  digital_prescriptions: Array<unknown>
  /** Les réponses du double d'ALDi, pour `POST /v1/aldi_calls` (`aldi.scenario`). */
  aldi: Array<unknown>
}

/** L'objet `treating_doctor_declaration` de l'API. */
export interface TreatingDoctorDeclaration {
  id: string
  object: 'treating_doctor_declaration'
  /** `answered` : la déclaration est transmise, l'accusé est sous `acknowledgment`. `fault` : le service l'a refusée. `unreadable` : sa réponse ne se lisait pas. */
  outcome: TeleserviceOutcome
  /** L'accusé de réception, à remettre imprimé au patient : date de transmission, numéro de la déclaration, organisme gestionnaire. Null sans déclaration transmise. */
  acknowledgment: {
    transmitted_at: string
    declaration_number: string
    organism: {
      code: string | null
      name: string | null
    }
  } | null
  /** Le bénéficiaire, tel que la carte Vitale le donne. */
  beneficiary: {
    first_name: string | null
    last_name: string | null
    birth_date: string | null
    birth_rank: number | null
  } | null
  /** L'erreur que le service a rendue : ses codes, son libellé, et le contenu de sa balise `Detail`, pour le support. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
    label: string | null
    detail: string | null
  } | null
  /** La requête envoyée au service, en XML, sans l'en-tête de sécurité que le moteur ajoute. */
  soap_request: string
  /** La réponse reçue, en XML. */
  soap_response: string
  /** Le patient, `pat_…`, quand il est connu. */
  patient: string | null
  /** Le contexte de l'appli carte Vitale d'où la déclaration est partie, `vac_…`. Null pour une déclaration depuis la carte. */
  vitale_app_context: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `treating_doctor_lookup` de l'API. */
export interface TreatingDoctorLookup {
  id: string
  object: 'treating_doctor_lookup'
  /** `answered` : le service a répondu, médecin traitant trouvé ou non. `fault` : il a répondu par une erreur. `unreadable` : sa réponse ne se lisait pas. */
  outcome: TeleserviceOutcome
  /** D'où vient la demande : la carte Vitale lue, ou un patient connu ou saisi sans carte. */
  source: 'vitale_card' | 'entered'
  /** Un médecin traitant est-il connu du service ? Null sans réponse. */
  found: boolean | null
  /** Le code et le libellé du résultat que le service rend : `00` trouvé, `10` non trouvé. */
  result: {
    code: string
    label: string | null
  } | null
  /** L'instant que le service a donné à sa réponse, tel qu'il l'écrit. */
  service_time: Record<string, unknown>
  /** Le bénéficiaire que le service a reconnu : son NIR certifié s'il en a un, celui de l'ouvrant droit, sa date et son rang de naissance. */
  beneficiary: {
    nir?: string
    insured_nir?: string
    birth_date?: string
    birth_rank?: string
  } | null
  /** Sa couverture : régime, caisse et centre. */
  coverage: {
    regime_code?: string
    fund_code?: string
    center_code?: string
  } | null
  /** Le médecin traitant déclaré. Null quand le service n'en connaît pas. */
  treating_doctor: {
    identifiers: {
      psam: string | null
      adeli: string | null
      rpps: string | null
    }
    last_name: string | null
    first_name: string | null
    address: {
      complement: string | null
      street_number: string | null
      repetition_index: string | null
      street_type: string | null
      street_name: string | null
      postal_code: string | null
      city: string | null
      country: string | null
    } | null
  } | null
  /** L'erreur que le service a rendue : ses codes, son libellé, et le contenu de sa balise `Detail`, pour le support. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
    error: string | null
    label: string | null
    detail: string | null
  } | null
  /** La requête envoyée au service, en XML, sans l'en-tête de sécurité que le moteur ajoute. */
  soap_request: string
  /** La réponse reçue, en XML. */
  soap_response: string
  /** Le patient, `pat_…`, quand il est connu. */
  patient: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `upcoming_batches` de l'API. */
export interface UpcomingBatches {
  object: 'upcoming_batches'
  claim_count: number
  amount_cents: number | null
  fund_count: number
  next_send_at: number | null
  livemode: boolean
  data: Array<{
    object: 'upcoming_batch'
    practitioner: string
    practice_situation: string | null
    kind: ClaimKind
    mode: ClaimMode
    third_party: boolean
    regime_code: string | null
    fund_code: string | null
    claim_count: number
    amount_cents: number | null
    scheduled_for: number
  }>
}

/** L'objet `usage` de l'API. */
export interface Usage {
  object: 'usage'
  /** Le mois, à l'heure de Paris : `2026-11`. */
  period: string
  /** Vrai en mode test : la consommation et la facture sont simulées sur la grille, rien ne se facture. */
  simulated: boolean
  /** Vrai tant que le mois n'est pas clos : `total` est alors une facture prévisionnelle. */
  open: boolean
  fse_count: number
  /** Par spécialité : FSE, praticiens, prix unitaire en centimes décimaux (pour un éditeur, celui de la première tranche ; `tier_amounts_decimal`, ceux des trois tranches de volume ; `average_amount_decimal`, le prix moyen du mois que tirent ces tranches du volume total), plafond mensuel par praticien, ce que les plafonds retirent, montant (hors taxes pour un éditeur, toutes taxes comprises pour un cabinet). `specialty_code` null : une situation sans spécialité ; `specialty_name`, son nom en toutes lettres (« Infirmier »). */
  specialties: Array<{
    specialty_code: string | null
    specialty_name: string | null
    fse: number
    practitioners: number
    unit_amount_decimal: string
    average_amount_decimal: string
    tier_amounts_decimal: Array<string> | null
    monthly_cap: number | null
    capped_amount: number
    amount: number
  }>
  /** Par praticien et par spécialité : `capped` vrai quand son plafond borne son montant ; `organization`, celle du praticien, un cabinet pour une plateforme qui paie pour eux. */
  practitioners: Array<{
    practitioner: string
    organization: string
    specialty_code: string | null
    specialty_name: string | null
    fse: number
    amount: number
    capped: boolean
  }>
  /** Pour une plateforme qui paie pour ses cabinets : le détail par organisation, elle comprise. Null quand la consommation est celle d'une seule organisation. */
  practices: Array<{
    organization: string
    name: string | null
    fse_count: number
    practitioners: number
    amount: number
  }> | null
  currency: 'eur'
  /** Vrai pour un cabinet qui paie lui-même : ses prix et ses montants s'entendent toutes taxes comprises, et la TVA s'en extrait. Faux pour un éditeur, qui paie hors taxes. */
  tax_inclusive: boolean
  /** Le plafond négocié de la facture du mois, en centimes, dans la monnaie des montants ; null sans plafond. */
  invoice_cap: number | null
  /** Ce que le plafond de la facture retire de la somme des montants, en centimes. */
  invoice_capped_amount: number
  subtotal: number
  tax_rate: number
  tax: number
  total: number
  livemode: boolean
}

/** L'objet `vitale_app_call` de l'API. */
export interface VitaleAppCall {
  id: string
  object: 'vitale_app_call'
  /** `authenticate` : l'authentification de l'utilisateur de l'appli. `restore` : le contexte redemandé. `destroy` : sa destruction. `sign` : la signature d'une facture. */
  operation: VitaleAppOperation
  /** `answered` : le service a rendu ce qui était demandé. `fault` : il a répondu par une erreur. `signature_limit` : le contexte avait donné toutes ses signatures. */
  outcome: VitaleAppCallOutcome
  /** Les codes de l'erreur que le service a rendue ; son texte et son détail sont dans `soap_response`. Null sans erreur. */
  fault: {
    code: string | null
    subcode: string | null
  } | null
  /** La requête envoyée au service, en XML, en-tête de sécurité compris. */
  soap_request: string
  /** La réponse reçue, en XML. */
  soap_response: string
  /** Le contexte de l'appli, `vac_…`. Null pour une authentification refusée. */
  vitale_app_context: string | null
  /** La facture signée, ou dont la signature a été refusée, `clm_…`. Null hors signature. */
  claim: string | null
  livemode: boolean
  created: number | null
}

/** L'objet `vitale_app_context` de l'API. */
export interface VitaleAppContext {
  id: string
  object: 'vitale_app_context'
  /** `test` : une appli de test, pour le mode test. `demo` : une appli de démonstration, dont les flux sont des flux de démonstration ; à dire au praticien. `real` : une appli réelle, en production. */
  kind: VitaleAppKind
  /** Le numéro de série de l'appli, tel que le service le rend, à montrer au praticien avec le reste du contexte. Null quand le service ne le donne pas. */
  serial_number: string | null
  /** L'identifiant que le service d'authentification donne au contexte, à montrer tel quel. */
  service_context: string
  /** `active` : le contexte sert, jusqu'à `valid_until`. `expired` : passé `valid_until`, il ne sert plus ; authentifiez de nouveau l'appli. `destroyed` : détruit, à la demande ou parce que le patient a présenté un autre support. */
  status: VitaleAppContextStatus
  /** L'instant (secondes Unix) jusqu'auquel le contexte sert : aux droits en ligne comme à la signature des factures. */
  valid_until: number
  /** Les bénéficiaires inscrits dans l'appli, dans l'ordre où le service les rend, à montrer dans cet ordre. `rank` est leur place (1 pour le premier), que `beneficiary_rank` désigne. Un nom absent n'est pas rendu : montrez celui qui l'est, et le prénom seul quand aucun ne l'est. `nir_last4` est celui de l'assuré. */
  beneficiaries: Array<{
    rank: number
    first_name: string | null
    usage_name: string | null
    family_name: string | null
    birth_date: string | null
    quality: string | null
    nir_last4: string
    individual_nir_last4: string | null
    organism: {
      regime_code: string | null
      fund_code: string | null
      center_code: string | null
    }
  }>
  /** Le nombre de factures signées avec ce contexte. */
  signatures: number
  /** L'instant de la destruction, secondes Unix. Null tant que le contexte n'est pas détruit. */
  destroyed_at: number | null
  /** Ce que le service a répondu à la destruction, à montrer tel quel : `fault` porte son erreur. Quelle que soit la réponse, le contexte ne sert plus et la facture se poursuit sur l'autre support. */
  destruction: {
    outcome: 'destroyed' | 'fault' | 'unanswered'
    fault?: {
      code: string | null
      subcode: string | null
      message: string | null
      detail: string | null
    }
  } | null
  livemode: boolean
  created: number | null
}

/** L'objet `webhook_delivery` de l'API. */
export interface WebhookDelivery {
  id: string
  object: 'webhook_delivery'
  status: WebhookDeliveryStatus
  endpoint: string
  event: string
  event_type: string
  attempt_count: number
  next_attempt_at: number | null
  attempts: Array<{
    id: string
    object: 'webhook_attempt'
    response_status: number | null
    duration_ms: number
    response_body: string | null
    error: string | null
    request_body: string
    created: number
  }>
  created: number | null
}

/** L'objet `webhook_endpoint` de l'API. */
export interface WebhookEndpoint {
  id: string
  object: 'webhook_endpoint'
  url: string
  description: string | null
  enabled_events: Array<string>
  status: WebhookEndpointStatus
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
  disabled_at: number | null
  created: number | null
  /** Le secret de signature. Il n'apparaît qu'à la création et au renouvellement. */
  secret?: string
}

/** L'objet `workstation_action` de l'API. */
export interface WorkstationAction {
  id: string
  object: 'workstation_action'
  type: WorkstationActionType
  /** `pending` tant que l'agent ne l'a pas prise, `in_progress` pendant la lecture, puis `succeeded`, `failed`, `canceled`, ou `expired` si personne ne l'a prise à temps. */
  status: WorkstationActionStatus
  workstation: string
  /** La session de la page qui l'a demandée, vide si c'est un serveur. */
  browser_session: string | null
  /** Le scénario du simulateur, en mode test. Sans lui, `vitale_ok` ou `cps_doctor`. */
  scenario: string | null
  /** La facture à sécuriser, pour `secure_claim`. */
  claim: string | null
  /** Ce que la demande a produit, par identifiant : `coverage` et `patient` pour une carte Vitale, `practitioner` pour une CPS, `claim` pour une signature. À relire avec la clé secrète : la demande ne porte aucune donnée de la carte. */
  result: {
    coverage?: string
    patient?: string
    practitioner?: string
    claim?: string
  } | null
  /** `card_absent`, `declined`, ou le code d'erreur du moteur (`card_unreadable`, `engine_unavailable`…). */
  failure_code: string | null
  failure_message: string | null
  expires_at: number | null
  started_at: number | null
  completed_at: number | null
  created: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
}

/** L'objet `workstation_challenge` de l'API. */
export interface WorkstationChallenge {
  object: 'workstation_challenge'
  /** À remettre à l'agent du poste (`POST http://127.0.0.1:7421/attest`), puis à joindre en `Ophelix-Workstation-Proof`. */
  challenge: string
  /** L'agent doit l'avoir attesté avant ce moment. */
  expires_at: number | null
  /** Une fois attesté, la preuve vaut ce nombre de secondes, pour ce poste seul. */
  proof_ttl: number
  livemode: boolean
}

/** L'objet `workstation_pairing_code` de l'API. */
export interface WorkstationPairingCode {
  id: string
  object: 'workstation_pairing_code'
  /** À saisir dans l'agent. Rendu seulement à la création. */
  code?: string
  status: PairingCodeStatus
  stage: PairingStage | null
  previewed_at: number | null
  /** Ce que l'agent a dit de lui en présentant le code. Vide avant. */
  agent: {
    name: string | null
    platform: string | null
    os_version: string | null
    version: string | null
    status: AgentStatus | null
    minimum_version: string
    latest_version: string
  } | null
  /** L'organisation que le poste quitterait, tant que `stage` vaut `already_paired`. */
  current_organization: string | null
  expires_at: number | null
  /** Le poste appairé par ce code : son identifiant, ou l'objet par `expand[]=workstation`. */
  workstation: Workstation | string | null
  created: number | null
  livemode: boolean
}

/** L'objet `workstation` de l'API. */
export interface Workstation {
  id: string
  object: 'workstation'
  name: string
  /** Le site où se trouve le poste, `site_…`. Null hors de tout site. */
  site: string | null
  platform: WorkstationPlatform
  os_version: string | null
  agent_version: string
  agent_status: AgentStatus
  /** Le canal de mise à jour de l'agent : `stable`, ou `beta` pour recevoir aussi les préversions. L'agent se met à jour seul, quand aucune carte n'est dans un lecteur. */
  update_channel: UpdateChannel
  /** Le poste a remonté son état il y a moins de 45 secondes, et n'est pas révoqué. */
  online: boolean
  status: WorkstationStatus
  /** Le dernier état remonté : pour chaque lecteur, ses fentes et le genre de la carte. `insertion` change à chaque insertion : deux valeurs différentes pour une même fente disent que la carte a été retirée, puis qu'une carte y est revenue. Une carte de professionnel déjà lue porte son type (`card_type`) et la profession de son titulaire. */
  readers: Array<{
    name: string
    slots: Array<{
      index: number
      reader_name: string
      card: {
        kind: 'cps' | 'vitale' | 'unknown'
        scenario?: string
        insertion?: number
        card_type?: string
        profession?: string
      } | null
    }>
  }>
  last_seen_at: number | null
  /** Le dernier état remonté. Vide juste après l'appairage : `readers` ne dit encore rien. */
  state_reported_at: number | null
  last_card_at: number | null
  certificate_expires_at: number | null
  revoked_at: number | null
  created: number | null
  livemode: boolean
  /** Vos métadonnées : les paires clé-valeur que vous avez posées, `{}` sans elles. */
  metadata: Record<string, string>
}

/* Paramètres. */

export interface ActsListParams extends ExpandParams {
  query?: string | null
  search_type?: ActSearchType
  'fields[]'?: Array<ActSearchField>
  nomenclature?: 'ngap' | 'ccam'
  service_date?: string
  limit?: number
  starting_after?: string
  ending_before?: string
  practice_situation?: string | PracticeSituation
}

export type AdriCallsRetrieveParams = ExpandParams

export type AldiCallsRetrieveParams = ExpandParams

export interface AldiCallsCreateParams {
  /** La carte Vitale du bénéficiaire, dans le lecteur : `ws_…/lecteur`, ou en mode test un scénario de `/v1/test-helpers/scenarios`. ALDi ne s'appelle que pour une carte présente, jamais pour un patient saisi. */
  card?: string
  /** Le contexte de l'appli carte Vitale du patient, `vac_…`, à la place de `card`. Il doit être encore valable : périmé ou détruit, l'appel ne part pas et l'appli s'authentifie de nouveau. */
  vitale_app_context?: string | VitaleAppContext
  /** Le rang, sur la carte ou dans le contexte de l'appli, du bénéficiaire choisi. Obligatoire quand il y en a plusieurs. */
  beneficiary_rank?: number
  /** Mode test seulement : la réponse du double d'ALDi. */
  aldi?: {
    /** Un scénario d'ALDi de `/v1/test-helpers/scenarios` (famille `aldi`). */
    scenario?: 'aldi_none' | 'aldi_single' | 'aldi_several' | 'aldi_without_end_date' | 'aldi_ended' | 'aldi_other_organism' | 'aldi_outdated' | 'aldi_unknown_state' | 'aldi_unauthorized' | 'aldi_cps_removed' | 'aldi_vitale_removed' | 'aldi_vitale_swapped'
    /** Une réponse SOAP d'ALDi, en base64, rendue telle quelle par le double. */
    response?: string
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export interface RequestsListParams extends ListParams {
  status?: string | Status
  route?: string
  key?: string
  object?: string
}

export type RequestsRetrieveParams = ExpandParams

export type BankStatementsListParams = ListParams

export interface BankStatementsCreateParams {
  /** Le contenu du relevé, encodé en base 64 : CSV de la banque, ou camt.053. */
  contents: string
  /** Le nom du fichier, pour le retrouver. */
  file_name?: string
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type BankStatementsRetrieveParams = ExpandParams

export interface BankTransactionsListParams extends ListParams {
  status?: BankTransactionStatus
  bank_statement?: string | BankStatement
}

export interface BankTransactionsCreateParams {
  /** Le jour du crédit sur le relevé, `AAAA-MM-JJ`, aujourd'hui au plus tard à l'heure de Paris. */
  booked_on: string
  /** Le montant crédité, en centimes. */
  amount_cents: number
  /** Le libellé du relevé, tel quel : il retrouve le virement. */
  label: string
  /** Le donneur d'ordre, s'il est lisible. */
  counterparty?: string | null
  /** La référence du virement, s'il en a une. */
  reference?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type BankTransactionsRetrieveParams = ExpandParams

export interface TestHelpersBatchesAcknowledgmentParams {
  /** `arl_positive`, `arl_negative`, ou `ar_provisional` pour l'accusé provisoire du réseau. */
  scenario: 'arl_positive' | 'arl_negative' | 'ar_provisional'
  /** Le code de traitement d'un accusé négatif : `1001`, `2004`, `2500`, `2501` ou `5001`. */
  code?: '1001' | '2004' | '2500' | '2501' | '5001'
}

export interface BatchesListParams extends ListParams {
  status?: BatchStatus
  practitioner?: string | Practitioner
  transmission?: string
  fund?: string
  number?: string
  site?: string | Site
  'created[gte]'?: number
  'created[lte]'?: number
}

export interface BatchesUpcomingParams extends ExpandParams {
  practitioner?: string | Practitioner
}

export type BatchesRetrieveParams = ExpandParams

export interface BatchesUpdateParams {
  /** Vos propres paires clé-valeur, rendues telles quelles par le lot et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Elles fusionnent ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata: Record<string, string> | null
}

export type BatchesHandleManuallyParams = Record<string, unknown>

export interface BillingSessionsListParams extends ListParams {
  status?: BillingSessionStatus
  practitioner?: string | Practitioner
}

export interface BillingSessionsCreateParams {
  /** Le praticien qui facture, `prac_…`. La carte CPS lue sur la page doit être la sienne. */
  practitioner: string | Practitioner
  /** La page que le lien ouvre : `new_claim` (par défaut), faire une feuille de soins, ou `claims`, relire les feuilles du praticien. | | |---| | `new_claim` <br/> Faire une feuille de soins, de la carte à la signature : les écrans de Facturer. | | `claims` <br/> Les feuilles du praticien, ses rejets et ses paiements, en lecture : les écrans du tableau de bord. | */
  page?: BillingSessionPage
  /** Où la page renvoie le professionnel, que la feuille soit signée, abandonnée ou que la page échoue. Elle y ajoute `billing_session=bls_…` ; le résultat se lit sur le lien ou dans son événement. Par défaut, l'adresse de retour réglée dans « Pages hébergées ». `https` en production. Obligatoire si aucune adresse de retour n'est réglée dans « Pages hébergées ». */
  return_url?: string
  /** Où la page renvoie le professionnel si le lien a expiré : votre serveur y crée un autre lien. Par défaut, celle des « Pages hébergées », sinon `return_url`. */
  refresh_url?: string | null
  /** Ce que votre logiciel sait déjà, pour que la page s'ouvre bien avancée : le patient attendu, à confirmer par la carte Vitale, et les actes, posés sur la feuille dès sa création. Donnée de santé : chiffrée, jamais relue par l'API. */
  prefill?: {
    patient?: {
      /** Le prénom du patient attendu. La page le compare au premier prénom lu en carte Vitale. */
      first_name?: string
      /** Le nom du patient attendu. La page le compare au nom lu en carte Vitale. */
      last_name?: string
      /** La date de naissance, `AAAA-MM-JJ`. */
      birth_date?: string
    }
    lines?: Array<{
      nomenclature: ClaimLineNomenclature
      code: string
      quantity?: number
      coefficient?: number
      modifiers?: Array<string>
    }>
  }
  /** `true` : un remplaçant du praticien peut facturer sur la page, avec sa propre carte CPS, comme dans Facturer. Par défaut, seule la carte CPS du praticien du lien. Sans effet sur la page `claims`. */
  allow_replacement?: boolean
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type BillingSessionsRetrieveParams = ExpandParams

export type BillingSessionsExpireParams = Record<string, unknown>

export type BillingSystemRetrieveParams = ExpandParams

export type BrowserOriginsListParams = ListParams

export interface BrowserOriginsCreateParams {
  /** L'adresse de la page, réduite à son origine : `https://app.exemple.fr`. HTTP seulement pour `localhost`, en mode test. */
  origin: string
}

export type BrowserOriginsDeleteParams = Record<string, unknown>

export type BrowserSessionsRetrieveParams = ExpandParams

export interface BrowserSessionsCreateParams {
  /** L'origine de la page qui recevra le secret. Elle doit figurer parmi les origines autorisées du mode. */
  origin: string
  /** Le poste à piloter, si votre serveur le connaît. Sans lui, la page s'associe par le code que montre l'agent. */
  workstation?: string | null
  /** Les composants embarqués que la page peut afficher, au-delà de la lecture des cartes et de la signature : `patient`, `acts`, `claim_summary`, `claim_timeline`, `practitioner_onboarding`. Chacun n'ouvre que les objets que cette session a lus ou créés, et ceux que vous nommez ici. Aucun par défaut. */
  components?: Array<BrowserComponent>
  /** Le praticien qui facture depuis cette page, `prac_…`. Sans lui, la page le lit sur la CPS du poste. */
  practitioner?: string | null
  /** Des factures que la page peut lire, `clm_…`, par exemple pour en montrer la chronologie. */
  claims?: Array<string>
}

export type CcamReferentialChangesParams = ListParams

export interface CcamReferentialModifyParams {
  /** La donnée à modifier, sous l'identifiant du module : `CCAM-37` (le prix de base d'un acte, sous un contexte tarifaire), `CCAM-39` (le supplément pour les charges du cabinet), `CCAM-42` (le regroupement sous lequel un acte se facture), `CCAM-47a` (la majoration outre-mer de son prix de base), `TB02-1` (le tarif d'une association d'actes que la base ne prévoit pas), `TB07-1` (le seuil au-delà duquel l'assuré ne paie plus de ticket modérateur), `TB11-1` et `TB11-2` (le montant et le taux d'un modificateur), `TB12-1` et `TB12-2` (le montant et la réduction de base d'un praticien hors convention), `TB13-1` (un regroupement nouveau). */
  data: 'CCAM-37' | 'CCAM-39' | 'CCAM-42' | 'CCAM-47a' | 'TB02-1' | 'TB07-1' | 'TB11-1' | 'TB11-2' | 'TB12-1' | 'TB12-2' | 'TB13-1'
  /** La date d'effet de la modification, `AAAA-MM-JJ`. */
  effective_on: string
  /** Le commentaire de la sauvegarde, que la version du référentiel rend ensuite : 200 caractères au plus, sans retour à la ligne. */
  comment?: string | null
  /** Les valeurs de la donnée, selon `data` : `act_code`, `activity`, `phase` (facultative, 0 à défaut), `ps_context`, `beneficiary_context`, `fund` (caisse de l'exécutant, trois chiffres), `amount_cents` (centimes), `rate_thousandths` (millièmes), `modifier`, `association_code`, `regrouping_code`, `regrouping_label`. Une valeur que la donnée ne prend pas est refusée. */
  values: Record<string, string | number>
}

export interface CcamReferentialCancelParams {
  /** La donnée dont la valeur réglementaire revient : `CCAM-37`, `CCAM-39`, `CCAM-42`, `CCAM-47a`, `TB02-1`, `TB07-1`, `TB11` (forfait et taux d'un modificateur), `TB12` (forfait et taux des praticiens non conventionnés) ou `TB13-1` (tous les codes regroupement ajoutés). */
  data: 'CCAM-37' | 'CCAM-39' | 'CCAM-42' | 'CCAM-47a' | 'TB02-1' | 'TB07-1' | 'TB11' | 'TB12' | 'TB13-1'
  /** Le commentaire de la sauvegarde : 200 caractères au plus, sans retour à la ligne. */
  comment?: string | null
  /** Ce qui désigne la donnée, selon `data` : `act_code`, `activity`, `phase` (facultative), `fund`, `modifier`, `association_code`. `TB12` et `TB13-1` n'en prennent aucune. */
  values?: Record<string, string>
}

export type CertificationsListParams = ListParams

export type ClaimsFollowUpParams = ExpandParams

export interface ClaimsForcePaidParams {
  /** La part à tenir pour payée. Sans elle : toutes celles qui attendent leur retour. */
  part?: ReturnPart
  /** Pourquoi le praticien tient la part pour payée, en quelques mots. Gardé dans la trace d'audit de la facture, rendu nulle part ailleurs. */
  reason?: string | null
}

export interface ClaimsCancelDreParams {
  /** Pourquoi la part complémentaire s'annule. Sans lui : le motif de l'annulation proposée, le rejet de la caisse. */
  reason?: DreCancellationReason
}

export type ClaimImportsRetrieveParams = ExpandParams

export interface ClaimImportsCreateParams {
  /** Le format du message. `hprim` : HPRIM Santé 2.x, contexte de facturation (FAC). */
  format: 'hprim'
  /** Le message, tel que le fichier le porte. Un million de caractères au plus. */
  content: string
  /** Le praticien qui facture les prestations du message, `prac_…`. */
  practitioner: string | Practitioner
  /** Le tiers payant de la part obligatoire, pour toutes les factures du message. */
  third_party_amo?: boolean
  /** Le tiers payant de la part complémentaire, pour toutes les factures du message. */
  third_party_amc?: boolean
}

export interface ClaimsLinesCreateParams {
  /** La nomenclature de la prestation : `ngap` (nomenclature générale des actes professionnels), `ccam` (classification commune des actes médicaux), `lpp` (produits et prestations de la LPP), `biology` (analyses de biologie) ou `medication` (médicament). Obligatoire à la création. */
  nomenclature: ClaimLineNomenclature
  /** Le code de la prestation. Une consultation obligatoire de l'enfant (`mandatory_child_exam`) peut s'en passer : la facture le détermine. */
  code?: string
  /** La date des soins, `AAAA-MM-JJ`, qui donne le tarif. Obligatoire à la création. */
  service_date: string
  /** Le nombre d'actes, 1 par défaut, 99 au plus ; une indemnité kilométrique compte des kilomètres, jusqu'à 999. Un médicament ou un produit de la LPP reste à 1 : sa quantité se donne dans `medicine` ou `lpp`. */
  quantity?: number
  /** Le coefficient de l'acte : six chiffres au plus, dont deux décimales. Une troisième décimale se refuse. */
  coefficient?: number
  /** Les modificateurs de l'acte, par leur code : pour un acte CCAM, un caractère chacun, quatre transmis au plus. La validation contrôle ceux que l'acte permet. */
  modifiers?: Array<string>
  /** Le prix unitaire demandé, en centimes. `null` ou absent : le tarif de la date des soins s'applique. Un acte CCAM se saisit avec son prix demandé. */
  unit_price_cents?: number | null
  prescriber?: {
    /** Le numéro d'identification de facturation du prescripteur : huit chiffres, sa clé à part dans `key`. Il se tait quand la facture le donne d'elle-même (un bénéficiaire fictif dont la table nomme le prescripteur). */
    identifier?: string
    /** La clé du numéro de facturation du prescripteur, un chiffre, à part de `identifier` : collés, ils sont refusés. */
    key?: string
    /** La spécialité du prescripteur, par son code, quand il n'exerce pas en libéral. */
    specialty_code?: string
    /** La date de la prescription, `AAAA-MM-JJ`. Toujours donnée par un auxiliaire médical, un pharmacien, un laboratoire ou un fournisseur. */
    prescribed_on?: string
    /** La condition d'exercice du prescripteur : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
    exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
    /** Le RPPS du prescripteur, dix chiffres, sa clé à part dans `rpps_key`. Obligatoire dès qu'un prescripteur est nommé. */
    rpps?: string
    /** La clé du RPPS du prescripteur, un chiffre. */
    rpps_key?: string
    /** Le numéro de la structure du prescripteur, clé comprise, quatorze caractères au plus. */
    structure_number?: string
    /** L'origine de la prescription : dans le parcours de soins, `treating_doctor` (le médecin traitant), `correspondent` (un médecin correspondant) ou `other_pathway` (un autre cas du parcours) ; `outside_pathway` (hors parcours) ; ou un renouvellement sans nouvelle ordonnance, `adapted_renewal` (adapté) ou `identical_renewal` (à l'identique). */
    origin?: 'treating_doctor' | 'correspondent' | 'other_pathway' | 'outside_pathway' | 'adapted_renewal' | 'identical_renewal'
    /** `true` : la prescription vient d'un médecin de la SNCF. */
    sncf_doctor?: boolean
  } | null
  /** `true` : l'acte est fait sans ordonnance. La facture part alors avec le numéro de prescripteur fictif réglé sur la situation d'exercice (`fictive_prescriber`), sa clé, et la date de sa plus ancienne prestation pour date de prescription : aucune ligne ne nomme de `prescriber`. Ouvert aux auxiliaires médicaux ; un fournisseur est refusé à la validation, un acte qui demande une prescription aussi. Un médecin ou un chirurgien-dentiste n'a pas à le dire. */
  no_prescription?: boolean | null
  /** Le salarié du praticien qui a exécuté la prestation, quand ce n'est pas lui. Sans objet pour un centre de santé, dont le salarié se dit dans la situation d'exercice. Null : le praticien qui facture. */
  executor?: {
    /** Le numéro d'identification de facturation de l'exécutant : huit chiffres, sa clé à part dans `key`. */
    identifier?: string
    /** La clé du numéro de facturation de l'exécutant, un chiffre. */
    key?: string
    /** La spécialité de l'exécutant, par son code, deux chiffres. */
    specialty_code?: string
    /** La zone tarifaire de l'exécutant, par son code, deux chiffres. */
    price_zone_code?: string
    /** Le code conventionnel de l'exécutant, un chiffre. */
    convention_code?: string
    /** Le code de la caisse de rattachement de l'exécutant, trois chiffres. */
    fund_code?: string
    /** Le contrat tarifaire de l'exécutant : `OPTAM`, `OPTAM-ACO` ou `Aucun`. */
    tariff_contract?: 'OPTAM' | 'OPTAM-ACO' | 'Aucun'
    /** La condition d'exercice de l'exécutant : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
    exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
    /** Le RPPS de l'exécutant, dix chiffres, sa clé à part dans `rpps_key`. Sans lui, la facture ne se fait pas. */
    rpps?: string
    /** La clé du RPPS de l'exécutant, un chiffre. */
    rpps_key?: string
    /** Le numéro de la structure de l'exécutant, clé comprise. */
    structure_number?: string
    /** Le praticien que la lecture de la carte de l'exécutant a créé : son numéro de facturation, sa spécialité, sa zone tarifaire, son code conventionnel, son RPPS et sa structure viennent alors de la carte, et l'emportent sur une saisie. La caisse de rattachement et le contrat tarifaire restent à donner. */
    practitioner?: string | Practitioner
    /** La situation de la carte de l'exécutant sous laquelle il a exécuté la prestation. Sans elle, la seule que sa carte porte. */
    practice_situation?: string | PracticeSituation
  } | null
  /** Le lieu du soin : `practice` (au cabinet) ou `home` (au domicile du patient). `null` ou absent : au cabinet. */
  execution_place?: 'practice' | 'home' | null
  /** L'identifiant de l'établissement où le soin a été fait, quatorze chiffres. `null` l'efface. */
  facility_identifier?: string | null
  /** Le code extension documentaire d'un acte CCAM, un caractère, sans effet sur le tarif. Ignoré hors CCAM. */
  documentary_extension?: string | null
  /** `true` : la prestation est une consultation obligatoire de l'enfant, que le médecin généraliste ou le pédiatre crée sans `code` : la facture le détermine. */
  mandatory_child_exam?: boolean | null
  /** Le tarif d'une consultation obligatoire de l'enfant, quand le praticien a le choix : `revalued` (revalorisé, sans dépassement) ou `overrun` (non revalorisé, dépassement possible). */
  child_exam_tariff?: 'revalued' | 'overrun' | null
  /** Le praticien est le médecin traitant de l'enfant. */
  child_exam_treating_doctor?: boolean | null
  /** Ce qu'un acte CCAM dit de plus que son code : l'activité, la phase de traitement, le code d'association, et le code de regroupement quand le praticien garde un acte que la base ne connaît pas. */
  ccam?: {
    /** Le code activité, un chiffre. Sans lui, l'activité 1. */
    activity?: string
    /** Le code phase de traitement, un chiffre. Sans lui, la phase 0. */
    phase?: string
    /** Le code d'association de l'acte, quand il est fait avec d'autres. */
    association?: string
    /** Le code de regroupement de l'acte, quand la base ne le donne pas : un acte créé par le praticien. */
    regrouping_code?: string
    /** Le praticien demande le remboursement d'un acte que la base dit remboursable sous conditions. Sans demande, l'acte reste à la charge du patient. */
    exceptional_refund?: boolean
    /** Les dents traitées par un acte dentaire, seize au plus, dans l'ordre où elles partent : une liste sans trou ni doublon. */
    teeth?: Array<string>
    /** Le praticien demande le supplément de charges d'un acte qui le prévoit, fait en cabinet. */
    charge_supplement?: boolean
  } | null
  technical_package?: {
    /** La discipline de l'appareil, par son code, trois caractères au plus (`035` pour un scanner). Obligatoire pour un forfait technique. */
    discipline?: string
    /** Le mode de traitement de l'appareil, par son code, deux caractères au plus. Obligatoire pour un forfait technique. */
    treatment_mode?: string
    /** Le numéro d'identification de l'appareil, en chiffres, quatorze au plus. Un forfait technique ne part pas sans lui. */
    device_id?: string
    /** La date d'installation de l'appareil, `AAAA-MM-JJ`. */
    installation_date?: string
    /** La puissance de l'appareil, telle que son étiquette la donne : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
    power?: string
    /** La zone d'implantation de l'appareil, qui donne le tarif du forfait : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
    zone?: string
    /** Le numéro d'ordre de l'examen sur l'appareil, en chiffres, cinq au plus : au-delà du plafond de l'appareil, le forfait passe au tarif réduit. */
    exam_number?: string
  } | null
  /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
  prior_agreement?: {
    /** `favorable`, `no_answer` (pas de réponse dans le délai réglementaire), `emergency` (urgence) ou `not_required` (acte non soumis). */
    response?: 'no_answer' | 'favorable' | 'emergency' | 'not_required'
    /** La date d'envoi de la demande d'entente préalable, `AAAA-MM-JJ`, au plus tard la date des soins. Obligatoire, sauf quand la réponse est `not_required`. */
    sent_on?: string
    /** L'identification que porte la réponse de la caisse, quinze caractères au plus. */
    identifier?: string
  } | null
  /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
  forced_rules?: Array<string> | null
  /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
  forced_amo_amount_cents?: number | null
  /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes : la part complémentaire qu'aucun service ne calcule pour lui. */
  forced_amc_amount_cents?: number | null
  /** La base de remboursement que le praticien impose à un acte CCAM, en centimes : celle d'un acte que la base ne connaît pas, ou qu'il corrige. */
  forced_base_cents?: number | null
  /** Le prix unitaire que le praticien impose à un acte CCAM à la place de celui que la tarification détermine, en centimes. */
  forced_unit_price_cents?: number | null
  /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Null : il n'en choisit pas. */
  amc_formula?: {
    /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
    number?: string
    parameters?: Array<{
      /** Le numéro du paramètre dans la formule. */
      id: number
      /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
      value: number
    }>
  } | null
  /** Le taux de remboursement théorique que le praticien impose à la place de celui du référentiel, en pour cent. Sur un acte CCAM dont il outrepasse la règle finale du taux (`forced_rules`), le taux qu'il maintient. */
  forced_rate?: number | null
  /** La majoration de l'acte : `night`, `holiday` (dimanche ou jour férié) ou `emergency`. */
  surcharge?: 'night' | 'holiday' | 'emergency' | null
  /** Le rang de la séance dans la journée, quand elle en compte plusieurs. Sans lui, les actes d'une même date sont ceux d'une même séance, dont la validation contrôle la présentation. */
  care_session?: number | null
  /** Le nombre d'actes identiques, faits le même jour, que la ligne regroupe. */
  grouped_count?: number | null
  /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent : la validation n'admet que les taux en vigueur à la date du déplacement. */
  mileage_reduction_rate?: number | null
  /** La réponse du praticien à la question de l'ALD : l'acte est-il en rapport avec le protocole ? */
  ald_related?: boolean | null
  /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans les mois qui le suivent pour y donner suite. */
  ebd_related?: boolean | null
  /** Le qualificatif de la dépense. */
  expense_qualifier?: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
  /** Le motif médical d'exonération que le praticien donne à la prestation : `exempting_treatment` (traitement exonérant), `newborn_care` (soins prescrits dans les trente premiers jours du nouveau-né), `prevention_care` (dispositif de prévention), ou `none` pour retirer le motif qu'une facture anonymisée pose d'office. */
  exemption_reason?: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
  /** Le médicament délivré, sous le code prestation de la ligne : ce que la vignette et la base de médicaments du logiciel en disent. La quantité de la ligne reste à 1, celle du médicament est ici. */
  medicine?: {
    /** Le code CIP du médicament délivré, sur treize chiffres. */
    cip?: string
    /** Le code CIP du médicament prescrit, quand un autre a été délivré à sa place. */
    prescribed_cip?: string
    /** Le nombre de boîtes délivrées ; pour un médicament déconditionné (`unpacked`), le nombre d'unités. */
    quantity?: number
    /** Le prix public de la boîte, en centimes, tel que la vignette le donne. */
    pack_price_cents?: number
    /** Le tarif ajusté de la boîte, en centimes, quand la base de médicaments en donne un. */
    adjusted_price_cents?: number
    /** Le tarif forfaitaire de responsabilité de la boîte, en centimes, quand le médicament y est soumis. */
    liability_price_cents?: number
    /** Le nombre d'unités d'une boîte, sans lequel un médicament déconditionné n'a pas de prix. */
    units_per_pack?: number
    /** Le médicament peut être substitué. */
    substitutable?: boolean
    /** La place du médicament dans son groupe générique : `not_generic`, `generic`, `reference`, `reference_with_liability_price` ou `generic_with_liability_price`. */
    indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
    /** Le mode de prescription, par son code. */
    prescription_mode?: string
    /** Le libellé du mode de prescription lu sur l'ordonnance, quand le code n'est pas connu : la facture en déduit le mode. */
    prescription_mode_label?: string
    /** Le médicament est délivré à l'unité, hors de sa boîte. */
    unpacked?: boolean
    /** Le nombre de boîtes entamées pour délivrer les unités d'un médicament déconditionné. */
    packs_used?: number
    /** `refused` : le patient refuse la substitution. `emergency` : substitution pour urgence ou avec l'accord du médecin. */
    substitution?: 'refused' | 'emergency'
    /** Le conditionnement de la boîte, dont dépend l'honoraire de dispensation : `standard` ou `large` (grand conditionnement). */
    packaging?: 'standard' | 'large'
    /** Le médicament est de ceux qui ouvrent droit à l'honoraire des médicaments spécifiques. */
    specific?: boolean
    /** Les lots des boîtes délivrées, trente au plus. */
    lots?: Array<{
      /** Le numéro du lot. */
      number?: string
      /** Le nombre de boîtes de ce lot. Une seule quand le numéro de série est donné. */
      quantity?: number
      /** Une boîte au moins de ce lot a été déconditionnée. */
      unpacked?: boolean
      /** Le numéro de série de la boîte, quand la vignette le porte. */
      serial_number?: string
    }>
  } | null
  /** Les produits et prestations de la LPP facturés sous le code prestation de la ligne, dix au plus. */
  lpp?: {
    items?: Array<{
      /** Le code de la LPP, sur sept chiffres. Un article hors LPP délivré sur facture n'en a pas. */
      code?: string
      /** `purchase`, `maintenance`, `rental`, `shipping`, `repair`, `service` ou `delivery`. */
      type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
      /** Le début de la location ou du service, sinon la date de l'achat ou de la délivrance. */
      starts_on?: string
      /** La fin de la location ou du service. */
      ends_on?: string
      /** Le prix public unitaire, toutes taxes comprises, en centimes. */
      public_unit_price_cents?: number
      /** Le tarif unitaire de la LPP à la date de la délivrance, en centimes ; le prix du devis pour un article hors LPP. */
      tariff_cents?: number
      /** Le montant facturé, toutes taxes comprises et remise déduite, en centimes. */
      billed_amount_cents?: number
      /** Le nombre d'unités : pour une location, le nombre de jours, de semaines ou de mois facturés. */
      units?: number
      /** Le prix limite de vente unitaire que la base de la LPP fixe au produit à la date de la délivrance, en centimes. Absent : le produit n'en a pas. */
      sale_limit_cents?: number
    }>
  } | null
  /** Les analyses de biologie facturées sous le code prestation de la ligne, par leur code affiné, cinquante au plus. */
  biology?: {
    codes?: Array<{
      /** Le code affiné de l'analyse, en chiffres. */
      code: string
      /** Le numéro d'ordre de l'analyse dans la journée. */
      order?: number
    }>
  } | null
}

export interface ClaimsLinesUpdateParams {
  /** La nomenclature de la prestation : `ngap` (nomenclature générale des actes professionnels), `ccam` (classification commune des actes médicaux), `lpp` (produits et prestations de la LPP), `biology` (analyses de biologie) ou `medication` (médicament). Obligatoire à la création. */
  nomenclature?: ClaimLineNomenclature
  /** Le code de la prestation. Une consultation obligatoire de l'enfant (`mandatory_child_exam`) peut s'en passer : la facture le détermine. */
  code?: string
  /** La date des soins, `AAAA-MM-JJ`, qui donne le tarif. Obligatoire à la création. */
  service_date?: string
  /** Le nombre d'actes, 1 par défaut, 99 au plus ; une indemnité kilométrique compte des kilomètres, jusqu'à 999. Un médicament ou un produit de la LPP reste à 1 : sa quantité se donne dans `medicine` ou `lpp`. */
  quantity?: number
  /** Le coefficient de l'acte : six chiffres au plus, dont deux décimales. Une troisième décimale se refuse. */
  coefficient?: number
  /** Les modificateurs de l'acte, par leur code : pour un acte CCAM, un caractère chacun, quatre transmis au plus. La validation contrôle ceux que l'acte permet. */
  modifiers?: Array<string>
  /** Le prix unitaire demandé, en centimes. `null` ou absent : le tarif de la date des soins s'applique. Un acte CCAM se saisit avec son prix demandé. */
  unit_price_cents?: number | null
  prescriber?: {
    /** Le numéro d'identification de facturation du prescripteur : huit chiffres, sa clé à part dans `key`. Il se tait quand la facture le donne d'elle-même (un bénéficiaire fictif dont la table nomme le prescripteur). */
    identifier?: string
    /** La clé du numéro de facturation du prescripteur, un chiffre, à part de `identifier` : collés, ils sont refusés. */
    key?: string
    /** La spécialité du prescripteur, par son code, quand il n'exerce pas en libéral. */
    specialty_code?: string
    /** La date de la prescription, `AAAA-MM-JJ`. Toujours donnée par un auxiliaire médical, un pharmacien, un laboratoire ou un fournisseur. */
    prescribed_on?: string
    /** La condition d'exercice du prescripteur : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
    exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
    /** Le RPPS du prescripteur, dix chiffres, sa clé à part dans `rpps_key`. Obligatoire dès qu'un prescripteur est nommé. */
    rpps?: string
    /** La clé du RPPS du prescripteur, un chiffre. */
    rpps_key?: string
    /** Le numéro de la structure du prescripteur, clé comprise, quatorze caractères au plus. */
    structure_number?: string
    /** L'origine de la prescription : dans le parcours de soins, `treating_doctor` (le médecin traitant), `correspondent` (un médecin correspondant) ou `other_pathway` (un autre cas du parcours) ; `outside_pathway` (hors parcours) ; ou un renouvellement sans nouvelle ordonnance, `adapted_renewal` (adapté) ou `identical_renewal` (à l'identique). */
    origin?: 'treating_doctor' | 'correspondent' | 'other_pathway' | 'outside_pathway' | 'adapted_renewal' | 'identical_renewal'
    /** `true` : la prescription vient d'un médecin de la SNCF. */
    sncf_doctor?: boolean
  } | null
  /** `true` : l'acte est fait sans ordonnance. La facture part alors avec le numéro de prescripteur fictif réglé sur la situation d'exercice (`fictive_prescriber`), sa clé, et la date de sa plus ancienne prestation pour date de prescription : aucune ligne ne nomme de `prescriber`. Ouvert aux auxiliaires médicaux ; un fournisseur est refusé à la validation, un acte qui demande une prescription aussi. Un médecin ou un chirurgien-dentiste n'a pas à le dire. */
  no_prescription?: boolean | null
  /** Le salarié du praticien qui a exécuté la prestation, quand ce n'est pas lui. Sans objet pour un centre de santé, dont le salarié se dit dans la situation d'exercice. Null : le praticien qui facture. */
  executor?: {
    /** Le numéro d'identification de facturation de l'exécutant : huit chiffres, sa clé à part dans `key`. */
    identifier?: string
    /** La clé du numéro de facturation de l'exécutant, un chiffre. */
    key?: string
    /** La spécialité de l'exécutant, par son code, deux chiffres. */
    specialty_code?: string
    /** La zone tarifaire de l'exécutant, par son code, deux chiffres. */
    price_zone_code?: string
    /** Le code conventionnel de l'exécutant, un chiffre. */
    convention_code?: string
    /** Le code de la caisse de rattachement de l'exécutant, trois chiffres. */
    fund_code?: string
    /** Le contrat tarifaire de l'exécutant : `OPTAM`, `OPTAM-ACO` ou `Aucun`. */
    tariff_contract?: 'OPTAM' | 'OPTAM-ACO' | 'Aucun'
    /** La condition d'exercice de l'exécutant : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
    exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
    /** Le RPPS de l'exécutant, dix chiffres, sa clé à part dans `rpps_key`. Sans lui, la facture ne se fait pas. */
    rpps?: string
    /** La clé du RPPS de l'exécutant, un chiffre. */
    rpps_key?: string
    /** Le numéro de la structure de l'exécutant, clé comprise. */
    structure_number?: string
    /** Le praticien que la lecture de la carte de l'exécutant a créé : son numéro de facturation, sa spécialité, sa zone tarifaire, son code conventionnel, son RPPS et sa structure viennent alors de la carte, et l'emportent sur une saisie. La caisse de rattachement et le contrat tarifaire restent à donner. */
    practitioner?: string | Practitioner
    /** La situation de la carte de l'exécutant sous laquelle il a exécuté la prestation. Sans elle, la seule que sa carte porte. */
    practice_situation?: string | PracticeSituation
  } | null
  /** Le lieu du soin : `practice` (au cabinet) ou `home` (au domicile du patient). `null` ou absent : au cabinet. */
  execution_place?: 'practice' | 'home' | null
  /** L'identifiant de l'établissement où le soin a été fait, quatorze chiffres. `null` l'efface. */
  facility_identifier?: string | null
  /** Le code extension documentaire d'un acte CCAM, un caractère, sans effet sur le tarif. Ignoré hors CCAM. */
  documentary_extension?: string | null
  /** `true` : la prestation est une consultation obligatoire de l'enfant, que le médecin généraliste ou le pédiatre crée sans `code` : la facture le détermine. */
  mandatory_child_exam?: boolean | null
  /** Le tarif d'une consultation obligatoire de l'enfant, quand le praticien a le choix : `revalued` (revalorisé, sans dépassement) ou `overrun` (non revalorisé, dépassement possible). */
  child_exam_tariff?: 'revalued' | 'overrun' | null
  /** Le praticien est le médecin traitant de l'enfant. */
  child_exam_treating_doctor?: boolean | null
  /** Ce qu'un acte CCAM dit de plus que son code : l'activité, la phase de traitement, le code d'association, et le code de regroupement quand le praticien garde un acte que la base ne connaît pas. */
  ccam?: {
    /** Le code activité, un chiffre. Sans lui, l'activité 1. */
    activity?: string
    /** Le code phase de traitement, un chiffre. Sans lui, la phase 0. */
    phase?: string
    /** Le code d'association de l'acte, quand il est fait avec d'autres. */
    association?: string
    /** Le code de regroupement de l'acte, quand la base ne le donne pas : un acte créé par le praticien. */
    regrouping_code?: string
    /** Le praticien demande le remboursement d'un acte que la base dit remboursable sous conditions. Sans demande, l'acte reste à la charge du patient. */
    exceptional_refund?: boolean
    /** Les dents traitées par un acte dentaire, seize au plus, dans l'ordre où elles partent : une liste sans trou ni doublon. */
    teeth?: Array<string>
    /** Le praticien demande le supplément de charges d'un acte qui le prévoit, fait en cabinet. */
    charge_supplement?: boolean
  } | null
  technical_package?: {
    /** La discipline de l'appareil, par son code, trois caractères au plus (`035` pour un scanner). Obligatoire pour un forfait technique. */
    discipline?: string
    /** Le mode de traitement de l'appareil, par son code, deux caractères au plus. Obligatoire pour un forfait technique. */
    treatment_mode?: string
    /** Le numéro d'identification de l'appareil, en chiffres, quatorze au plus. Un forfait technique ne part pas sans lui. */
    device_id?: string
    /** La date d'installation de l'appareil, `AAAA-MM-JJ`. */
    installation_date?: string
    /** La puissance de l'appareil, telle que son étiquette la donne : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
    power?: string
    /** La zone d'implantation de l'appareil, qui donne le tarif du forfait : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
    zone?: string
    /** Le numéro d'ordre de l'examen sur l'appareil, en chiffres, cinq au plus : au-delà du plafond de l'appareil, le forfait passe au tarif réduit. */
    exam_number?: string
  } | null
  /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
  prior_agreement?: {
    /** `favorable`, `no_answer` (pas de réponse dans le délai réglementaire), `emergency` (urgence) ou `not_required` (acte non soumis). */
    response?: 'no_answer' | 'favorable' | 'emergency' | 'not_required'
    /** La date d'envoi de la demande d'entente préalable, `AAAA-MM-JJ`, au plus tard la date des soins. Obligatoire, sauf quand la réponse est `not_required`. */
    sent_on?: string
    /** L'identification que porte la réponse de la caisse, quinze caractères au plus. */
    identifier?: string
  } | null
  /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
  forced_rules?: Array<string> | null
  /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
  forced_amo_amount_cents?: number | null
  /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes : la part complémentaire qu'aucun service ne calcule pour lui. */
  forced_amc_amount_cents?: number | null
  /** La base de remboursement que le praticien impose à un acte CCAM, en centimes : celle d'un acte que la base ne connaît pas, ou qu'il corrige. */
  forced_base_cents?: number | null
  /** Le prix unitaire que le praticien impose à un acte CCAM à la place de celui que la tarification détermine, en centimes. */
  forced_unit_price_cents?: number | null
  /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Null : il n'en choisit pas. */
  amc_formula?: {
    /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
    number?: string
    parameters?: Array<{
      /** Le numéro du paramètre dans la formule. */
      id: number
      /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
      value: number
    }>
  } | null
  /** Le taux de remboursement théorique que le praticien impose à la place de celui du référentiel, en pour cent. Sur un acte CCAM dont il outrepasse la règle finale du taux (`forced_rules`), le taux qu'il maintient. */
  forced_rate?: number | null
  /** La majoration de l'acte : `night`, `holiday` (dimanche ou jour férié) ou `emergency`. */
  surcharge?: 'night' | 'holiday' | 'emergency' | null
  /** Le rang de la séance dans la journée, quand elle en compte plusieurs. Sans lui, les actes d'une même date sont ceux d'une même séance, dont la validation contrôle la présentation. */
  care_session?: number | null
  /** Le nombre d'actes identiques, faits le même jour, que la ligne regroupe. */
  grouped_count?: number | null
  /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent : la validation n'admet que les taux en vigueur à la date du déplacement. */
  mileage_reduction_rate?: number | null
  /** La réponse du praticien à la question de l'ALD : l'acte est-il en rapport avec le protocole ? */
  ald_related?: boolean | null
  /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans les mois qui le suivent pour y donner suite. */
  ebd_related?: boolean | null
  /** Le qualificatif de la dépense. */
  expense_qualifier?: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
  /** Le motif médical d'exonération que le praticien donne à la prestation : `exempting_treatment` (traitement exonérant), `newborn_care` (soins prescrits dans les trente premiers jours du nouveau-né), `prevention_care` (dispositif de prévention), ou `none` pour retirer le motif qu'une facture anonymisée pose d'office. */
  exemption_reason?: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
  /** Le médicament délivré, sous le code prestation de la ligne : ce que la vignette et la base de médicaments du logiciel en disent. La quantité de la ligne reste à 1, celle du médicament est ici. */
  medicine?: {
    /** Le code CIP du médicament délivré, sur treize chiffres. */
    cip?: string
    /** Le code CIP du médicament prescrit, quand un autre a été délivré à sa place. */
    prescribed_cip?: string
    /** Le nombre de boîtes délivrées ; pour un médicament déconditionné (`unpacked`), le nombre d'unités. */
    quantity?: number
    /** Le prix public de la boîte, en centimes, tel que la vignette le donne. */
    pack_price_cents?: number
    /** Le tarif ajusté de la boîte, en centimes, quand la base de médicaments en donne un. */
    adjusted_price_cents?: number
    /** Le tarif forfaitaire de responsabilité de la boîte, en centimes, quand le médicament y est soumis. */
    liability_price_cents?: number
    /** Le nombre d'unités d'une boîte, sans lequel un médicament déconditionné n'a pas de prix. */
    units_per_pack?: number
    /** Le médicament peut être substitué. */
    substitutable?: boolean
    /** La place du médicament dans son groupe générique : `not_generic`, `generic`, `reference`, `reference_with_liability_price` ou `generic_with_liability_price`. */
    indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
    /** Le mode de prescription, par son code. */
    prescription_mode?: string
    /** Le libellé du mode de prescription lu sur l'ordonnance, quand le code n'est pas connu : la facture en déduit le mode. */
    prescription_mode_label?: string
    /** Le médicament est délivré à l'unité, hors de sa boîte. */
    unpacked?: boolean
    /** Le nombre de boîtes entamées pour délivrer les unités d'un médicament déconditionné. */
    packs_used?: number
    /** `refused` : le patient refuse la substitution. `emergency` : substitution pour urgence ou avec l'accord du médecin. */
    substitution?: 'refused' | 'emergency'
    /** Le conditionnement de la boîte, dont dépend l'honoraire de dispensation : `standard` ou `large` (grand conditionnement). */
    packaging?: 'standard' | 'large'
    /** Le médicament est de ceux qui ouvrent droit à l'honoraire des médicaments spécifiques. */
    specific?: boolean
    /** Les lots des boîtes délivrées, trente au plus. */
    lots?: Array<{
      /** Le numéro du lot. */
      number?: string
      /** Le nombre de boîtes de ce lot. Une seule quand le numéro de série est donné. */
      quantity?: number
      /** Une boîte au moins de ce lot a été déconditionnée. */
      unpacked?: boolean
      /** Le numéro de série de la boîte, quand la vignette le porte. */
      serial_number?: string
    }>
  } | null
  /** Les produits et prestations de la LPP facturés sous le code prestation de la ligne, dix au plus. */
  lpp?: {
    items?: Array<{
      /** Le code de la LPP, sur sept chiffres. Un article hors LPP délivré sur facture n'en a pas. */
      code?: string
      /** `purchase`, `maintenance`, `rental`, `shipping`, `repair`, `service` ou `delivery`. */
      type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
      /** Le début de la location ou du service, sinon la date de l'achat ou de la délivrance. */
      starts_on?: string
      /** La fin de la location ou du service. */
      ends_on?: string
      /** Le prix public unitaire, toutes taxes comprises, en centimes. */
      public_unit_price_cents?: number
      /** Le tarif unitaire de la LPP à la date de la délivrance, en centimes ; le prix du devis pour un article hors LPP. */
      tariff_cents?: number
      /** Le montant facturé, toutes taxes comprises et remise déduite, en centimes. */
      billed_amount_cents?: number
      /** Le nombre d'unités : pour une location, le nombre de jours, de semaines ou de mois facturés. */
      units?: number
      /** Le prix limite de vente unitaire que la base de la LPP fixe au produit à la date de la délivrance, en centimes. Absent : le produit n'en a pas. */
      sale_limit_cents?: number
    }>
  } | null
  /** Les analyses de biologie facturées sous le code prestation de la ligne, par leur code affiné, cinquante au plus. */
  biology?: {
    codes?: Array<{
      /** Le code affiné de l'analyse, en chiffres. */
      code: string
      /** Le numéro d'ordre de l'analyse dans la journée. */
      order?: number
    }>
  } | null
}

export type ClaimsLinesDeleteParams = Record<string, unknown>

export interface TestHelpersClaimsCreateParams {
  /** Le scénario de carte CPS. Par défaut, `cps_doctor`. */
  practitioner_card?: string
  /** Le scénario de carte Vitale. Par défaut, `vitale_ok`. */
  patient_card?: string
}

export interface TestHelpersClaimsSimulateReturnParams {
  /** Un retour de `/v1/test-helpers/scenarios`. */
  scenario: 'arl_positive' | 'arl_negative' | 'payment' | 'partial_payment' | 'rejection' | 'line_rejection' | 'complementary_rejection' | 'fund_rejection_insurer_payment' | 'deferred' | 'regularization'
}

export interface ClaimsListParams extends ListParams {
  status?: ClaimStatus
  patient?: string | Patient
  practitioner?: string | Practitioner
  mode?: ClaimMode
  supporting_document_status?: ClaimSupportingDocumentStatus
  batch?: string | Batch
  fund?: string
  number?: string
  payout?: string | Payout
  replaces?: string
  split_from?: string
  reserved_codes?: 'true' | 'false' | '1' | '0' | '1' | '' | '1' | '0'
  replacement_session?: string | ReplacementSession
  site?: string | Site
  'created[gte]'?: number
  'created[lte]'?: number
}

export interface ClaimsCreateParams {
  /** Le praticien qui facture, `prac_…`. */
  practitioner: string | Practitioner
  /** Le patient, `pat_…`. */
  patient: string | Patient
  /** `fse`, par défaut : une feuille de soins électronique, pour l'assurance maladie obligatoire. `dre` : une demande de remboursement électronique seule, pour l'organisme complémentaire. La signature tranche : une facture signée avec sa feuille de soins est une `fse`. */
  kind?: ClaimKind
  /** Le mode de sécurisation demandé : `secured` (la carte Vitale, puis la CPS), `degraded` (la CPS seule, la carte Vitale absente ou illisible, avec une pièce justificative pour la caisse) ou `sesam_sans_vitale` (la CPS seule, pour un acte à distance et quelques cas permis). Sans lui, la couverture décide ; les règles retiennent le mode à la validation. */
  mode?: ClaimMode
  insurance_nature?: ClaimInsuranceNature
  /** Le tiers payant sur la part obligatoire : `true` l'accorde, `false` garde le refus du patient, même quand les règles le proposent. Sans le champ, les règles décident à chaque modification du brouillon ; `null` dans une mise à jour leur rend la main. */
  third_party_amo?: boolean | null
  /** Le tiers payant sur la part complémentaire. `null` : le praticien n'a pas choisi, et la part complémentaire ne se tarife pas tant qu'il ne choisit pas. Sans le champ, `false`. */
  third_party_amc?: boolean | null
  /** Le total de la part complémentaire que le praticien impose à la facture, en centimes, à la place de celui que donnent la réponse de prise en charge, le service de tarification ou la somme des parts saisies. `null` le retire. Chaque prestation doit avoir sa part ; quand leur somme s'écarte de ce total, la validation le signale sans bloquer. */
  forced_amc_total_cents?: number | null
  /** La lecture de droits sur laquelle la facture s'appuie, `cov_…`. Sans elle, la dernière lecture de droits du patient. */
  coverage?: string | Coverage
  /** La situation d'exercice sous laquelle le praticien facture, `sit_…`. Sans elle, sa première situation facturable, ou celle qui nomme le cabinet. Sous une session de remplacement, une situation du titulaire. */
  practice_situation?: string | PracticeSituation
  /** La session de remplacement sous laquelle un remplaçant facture, `rps_…` : `practice_situation` est alors une situation du titulaire, et `practitioner` le remplaçant qui signe. `null` la retire. */
  replacement_session?: string | null
  context?: {
    /** La date de maternité, `AAAA-MM-JJ` : début présumé de la grossesse, accouchement ou adoption. Obligatoire en maternité ; si la patiente ne la connaît pas, la date des soins les plus anciens de la facture. */
    maternity_date?: string
    /** La date de l'accident du travail, `AAAA-MM-JJ`, au plus tard le jour des soins. Obligatoire en accident du travail, même avec le numéro. */
    work_accident_date?: string
    /** Le numéro de l'accident du travail, huit chiffres, sa clé à part dans `work_accident_key`. Au régime général seulement, quand un numéro est attribué. */
    work_accident_number?: string
    /** La clé du numéro d'accident du travail, un chiffre. */
    work_accident_key?: string
    /** L'organisme qui gère l'accident du travail, tel que le feuillet ou un autre support de la victime le nomme : régime, caisse et centre, neuf chiffres. */
    work_accident_organism?: string
    /** Le support qui nomme cet organisme : le feuillet d'accident du travail par défaut. */
    work_accident_support?: 'at_sheet' | 'attestation' | 'letter' | 'statement'
    /** Le montant total pris en charge par la caisse militaire pour un accident du travail qu'elle gère, en centimes. */
    military_coverage_amount_cents?: number
    /** `true` : les soins sont liés à un accident causé par un tiers. Un médecin le dit toujours sur une facture en maladie. */
    common_law_accident?: boolean
    /** La date de cet accident, `AAAA-MM-JJ`, quand `common_law_accident` vaut `true`. */
    common_law_accident_date?: string
    /** La place du patient dans le parcours de soins coordonnés, qu'un médecin donne toujours : `treating_doctor` (son médecin traitant), `new_treating_doctor` (nouveau médecin traitant), `substitute` (remplaçant du médecin traitant), `recent_generalist` (généraliste récemment installé), `underserved_area` (zone sous-dotée), `away_from_home` (hors résidence habituelle), `direct_access` (accès direct spécifique), `outside_direct_access` (accès direct hors spécialités), `referred_by_treating` (orienté par le médecin traitant), `referred_by_other` (orienté par un autre médecin), `emergency` (urgence), `excluded` (hors parcours de soins par nature) ou `not_respected` (parcours de soins non respecté). */
    care_pathway?: 'excluded' | 'emergency' | 'treating_doctor' | 'new_treating_doctor' | 'substitute' | 'recent_generalist' | 'underserved_area' | 'away_from_home' | 'direct_access' | 'outside_direct_access' | 'referred_by_treating' | 'referred_by_other' | 'not_respected'
    /** Le patient a-t-il déclaré un médecin traitant : `yes`, `no` ou `unknown` (il ne sait pas). Demandé en accès direct, hors résidence habituelle, en remplacement et pour un patient orienté. */
    treating_doctor_declared?: 'yes' | 'no' | 'unknown'
    /** Le nom du médecin ayant orienté le patient : 25 caractères au plus, lettres sans accent, chiffres et espaces. */
    referring_doctor_last_name?: string
    /** Son prénom : 15 caractères au plus, lettres sans accent, chiffres et espaces. */
    referring_doctor_first_name?: string
    /** Les soins d'un auxiliaire médical : `true` pour une série, `false` pour un acte isolé. */
    treatment_series?: boolean
    /** La durée de l'arrêt de travail prescrit, en jours. Gardée sur la facture, elle ne part pas encore avec elle. */
    sick_leave_days?: number
    /** La fin de l'arrêt de travail prescrit, `AAAA-MM-JJ`. Gardée sur la facture, elle ne part pas encore avec elle. */
    sick_leave_end_date?: string
    /** Le montant de la prise en charge en soins médicaux gratuits, en centimes, tel que l'accord le donne. */
    free_care_amount_cents?: number
    /** Les tables du référentiel que le praticien a modifiées pour cette facture, par leur numéro (`T4ter`, `T30`). */
    forced_tables?: Array<string>
    /** Le justificatif de situation que le patient présente : `c2s` (droits à la complémentaire santé solidaire), `leaving_c2s` (sortant de la C2S) ou `attack_victim` (attestation de prise en charge d'une victime d'un acte de terrorisme, pour des soins liés à cet acte). Il prime sur ce que dit la carte. */
    specific_attestation?: 'c2s' | 'leaving_c2s' | 'attack_victim' | null
    /** Le service AMO qu'une attestation de la caisse donne au patient et que sa carte ne porte pas : son code, deux chiffres, et sa période. La facture le dit forcé. */
    forced_amo_service?: {
      /** Le code du service AMO que l'attestation de la caisse donne au patient, deux chiffres. */
      code?: string
      /** Le premier jour de ce service, `AAAA-MM-JJ`, tel que l'attestation le donne. */
      valid_from?: string
      /** Le dernier jour de ce service, `AAAA-MM-JJ`, tel que l'attestation le donne. */
      valid_until?: string
    } | null
    /** La maternité de la patiente a pris fin avant la date que sa carte porte encore, un accouchement avant terme par exemple : la facture prend le code situation de la période qui suit celle de la maternité sur la carte, à défaut de celle qui la précède, et se dit forcée. */
    maternity_end_forced?: boolean | null
    /** Le contexte d'anonymisation que le praticien déclare : `emergency_contraception`, `thc_experiment`, `condoms`, `sexual_health` ou `fictive_beneficiary`. Il remplace celui que le NIR du patient propose. */
    anonymization_context?: 'emergency_contraception' | 'thc_experiment' | 'condoms' | 'sexual_health' | 'fictive_beneficiary' | null
    /** Ce que le praticien décide de l'anonymisation de cette facture, quand son contexte la permet : `false` quand le patient la refuse, `true` pour anonymiser une facture d'IVG que le réglage du praticien n'anonymise pas d'office. */
    anonymized?: boolean | null
    /** La pièce que le patient présente pour ses droits, quand la couverture est saisie sans carte ni ADRi : `none` (aucune), `attestation` (attestation de droits, bulletin de salaire, prise en charge de l'aide médicale de l'État, attestation de C2S) ou `social_security_card` (carte d'assuré social, ou fichier patient consulté). En mode dégradé, le praticien le dit toujours, `none` compris : sans lui la facture est refusée à la validation. En SESAM sans Vitale, absent vaut `none`. */
    rights_proof?: 'none' | 'attestation' | 'social_security_card' | null
    /** Le code de l'organisme qui a délivré une carte d'assuré social, trois chiffres au plus. */
    rights_proof_origin?: string | null
    /** Le libellé de la situation du patient, tel que le praticien le lit sur le justificatif papier de ses droits, quand la couverture est saisie sans code situation (`coverage_code`) : il donne le taux et l'exonération de la part obligatoire. Ignoré dès que la couverture porte un code situation. Sans l'un ni l'autre, la part obligatoire reste inconnue et la facture est refusée à la validation. */
    rights_label?: string | null
    /** Pourquoi l'ordonnance n'accompagne pas la facture d'un auxiliaire médical ou d'un fournisseur : `split_payment` (paiement fractionné) ou `prior_agreement` (ordonnance partie avec une demande d'accord préalable). Le bordereau d'accompagnement des ordonnances le reprend. Absent : l'ordonnance est jointe. */
    prescription_absence?: 'split_payment' | 'prior_agreement' | null
    /** Le praticien facture comme médecin de la SNCF, en tiers payant intégral pour le compte du régime : le cadre de remboursement de la facture le dit. Jamais posé d'office : seul un médecin généraliste le déclare, pour un bénéficiaire du régime. */
    sncf_doctor?: boolean | null
  }
  /** Ce que le praticien dit de la complémentaire du patient. Il remplace ce qui était dit. */
  complementary?: {
    /** La complémentaire gardée sur la fiche du patient sert de support, à la place de celle que la carte ou ADRi portent. Une attestation présentée l'emporte encore. */
    patient_file?: boolean
    /** Le praticien renonce à facturer la part complémentaire : la facture part sur la part obligatoire seule, quoi que dise la couverture. */
    waived?: boolean
    /** Le tiers payant coordonné d'un bénéficiaire de la C2S en gestion séparée : la caisse règle les deux parts. */
    coordinated_third_party?: boolean
    /** L'attestation de la complémentaire que le patient présente. Elle l'emporte sur la complémentaire lue en carte. */
    attestation?: {
      /** `amo` : délivrée par la caisse ; `amc` : délivrée par l'organisme complémentaire. */
      issuer?: 'amo' | 'amc'
      /** Le numéro de la mutuelle, huit caractères au plus. */
      mutual_number?: string
      /** Le numéro de l'organisme complémentaire, dix caractères au plus. */
      amc_number?: string
      /** Le type de convention, deux caractères. */
      convention_type?: string
      /** Le critère secondaire que l'attestation porte à côté du type de convention, neuf caractères au plus. Il précise la recherche de l'adresse de la part complémentaire. */
      secondary_criterion?: string
      /** Le numéro d'adhérent que l'attestation porte, huit caractères au plus. Ce n'est pas l'identifiant de l'assuré. */
      contract?: string
      /** L'identifiant de l'assuré auprès de la complémentaire. */
      insured_identifier?: string
      /** Le début des droits complémentaires que l'attestation porte, `AAAA-MM-JJ`. */
      valid_from?: string
      /** La fin des droits complémentaires que l'attestation porte, `AAAA-MM-JJ`. */
      valid_until?: string
    } | null
    /** La date à laquelle les droits complémentaires se jugent, en gestion séparée, pour un fournisseur ou pour un auxiliaire médical qui facture une série : `execution` (la date de chaque acte, de la délivrance ou du début de la location, par défaut), `prescription` ou `invoice` (la date de la facture). Choisir une autre date que celle de l'exécution n'est pas un forçage. */
    reference_date?: 'execution' | 'prescription' | 'invoice' | null
    /** La période de droits complémentaires que le praticien corrige, au vu d'un justificatif du même organisme : elle remplace celle du support, qui reste la pièce de la facture, et la facture se dit forcée. Une date absente garde celle du support. */
    forced_period?: {
      /** Le début corrigé des droits complémentaires, `AAAA-MM-JJ`. `null` ou absent : celui du support. */
      valid_from?: string | null
      /** La fin corrigée des droits complémentaires, `AAAA-MM-JJ`. `null` ou absent : celle du support. */
      valid_until?: string | null
    } | null
    /** La référence de la convention retenue, dans la table des conventions de la situation de facturation. */
    convention?: string | null
    /** L'adresse retenue quand l'Annuaire des complémentaires en propose plusieurs, par sa position dans `amc_pricing.directory.answers`. Elle ne vaut que pour la réponse qui la propose. */
    directory_choice?: number | null
    /** Le domaine conventionnel du praticien, par son code, quand plusieurs conviennent pour chercher l'adresse de la part complémentaire (`amc_pricing.domain_proposals`). Il ne vaut que s'il est l'un d'eux, et l'emporte sur celui que la situation règle. */
    amc_domain?: string | null
    /** La formule de calcul de la part complémentaire choisie pour toute la facture, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Elle vaut pour chaque prestation qui n'a pas sa propre `amc_formula`. Null : aucune formule pour la facture. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    /** La réponse de prise en charge de l'organisme complémentaire : sa référence, et le montant pris en charge, par acte ou au total. */
    coverage_response?: {
      /** La référence de la réponse de prise en charge, telle que l'organisme complémentaire la donne. */
      reference?: string
      lines?: Array<{
        /** Le code de la prestation que la réponse prend en charge : son code prestation, ou pour un acte CCAM son code d'acte. */
        code: string
        /** Le montant pris en charge pour cette prestation, en centimes. */
        amount_cents: number
      }>
      /** Le montant total pris en charge, en centimes, quand la réponse ne le détaille pas par acte : il se répartit dans l'ordre des prestations, chacune recevant au plus ce que l'assurance obligatoire lui laisse. */
      amount_cents?: number
    } | null
  } | null
  lines?: Array<{
    /** La nomenclature de la prestation : `ngap` (nomenclature générale des actes professionnels), `ccam` (classification commune des actes médicaux), `lpp` (produits et prestations de la LPP), `biology` (analyses de biologie) ou `medication` (médicament). Obligatoire à la création. */
    nomenclature: ClaimLineNomenclature
    /** Le code de la prestation. Une consultation obligatoire de l'enfant (`mandatory_child_exam`) peut s'en passer : la facture le détermine. */
    code?: string
    /** La date des soins, `AAAA-MM-JJ`, qui donne le tarif. Obligatoire à la création. */
    service_date: string
    /** Le nombre d'actes, 1 par défaut, 99 au plus ; une indemnité kilométrique compte des kilomètres, jusqu'à 999. Un médicament ou un produit de la LPP reste à 1 : sa quantité se donne dans `medicine` ou `lpp`. */
    quantity?: number
    /** Le coefficient de l'acte : six chiffres au plus, dont deux décimales. Une troisième décimale se refuse. */
    coefficient?: number
    /** Les modificateurs de l'acte, par leur code : pour un acte CCAM, un caractère chacun, quatre transmis au plus. La validation contrôle ceux que l'acte permet. */
    modifiers?: Array<string>
    /** Le prix unitaire demandé, en centimes. `null` ou absent : le tarif de la date des soins s'applique. Un acte CCAM se saisit avec son prix demandé. */
    unit_price_cents?: number | null
    prescriber?: {
      /** Le numéro d'identification de facturation du prescripteur : huit chiffres, sa clé à part dans `key`. Il se tait quand la facture le donne d'elle-même (un bénéficiaire fictif dont la table nomme le prescripteur). */
      identifier?: string
      /** La clé du numéro de facturation du prescripteur, un chiffre, à part de `identifier` : collés, ils sont refusés. */
      key?: string
      /** La spécialité du prescripteur, par son code, quand il n'exerce pas en libéral. */
      specialty_code?: string
      /** La date de la prescription, `AAAA-MM-JJ`. Toujours donnée par un auxiliaire médical, un pharmacien, un laboratoire ou un fournisseur. */
      prescribed_on?: string
      /** La condition d'exercice du prescripteur : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      /** Le RPPS du prescripteur, dix chiffres, sa clé à part dans `rpps_key`. Obligatoire dès qu'un prescripteur est nommé. */
      rpps?: string
      /** La clé du RPPS du prescripteur, un chiffre. */
      rpps_key?: string
      /** Le numéro de la structure du prescripteur, clé comprise, quatorze caractères au plus. */
      structure_number?: string
      /** L'origine de la prescription : dans le parcours de soins, `treating_doctor` (le médecin traitant), `correspondent` (un médecin correspondant) ou `other_pathway` (un autre cas du parcours) ; `outside_pathway` (hors parcours) ; ou un renouvellement sans nouvelle ordonnance, `adapted_renewal` (adapté) ou `identical_renewal` (à l'identique). */
      origin?: 'treating_doctor' | 'correspondent' | 'other_pathway' | 'outside_pathway' | 'adapted_renewal' | 'identical_renewal'
      /** `true` : la prescription vient d'un médecin de la SNCF. */
      sncf_doctor?: boolean
    } | null
    /** `true` : l'acte est fait sans ordonnance. La facture part alors avec le numéro de prescripteur fictif réglé sur la situation d'exercice (`fictive_prescriber`), sa clé, et la date de sa plus ancienne prestation pour date de prescription : aucune ligne ne nomme de `prescriber`. Ouvert aux auxiliaires médicaux ; un fournisseur est refusé à la validation, un acte qui demande une prescription aussi. Un médecin ou un chirurgien-dentiste n'a pas à le dire. */
    no_prescription?: boolean | null
    /** Le salarié du praticien qui a exécuté la prestation, quand ce n'est pas lui. Sans objet pour un centre de santé, dont le salarié se dit dans la situation d'exercice. Null : le praticien qui facture. */
    executor?: {
      /** Le numéro d'identification de facturation de l'exécutant : huit chiffres, sa clé à part dans `key`. */
      identifier?: string
      /** La clé du numéro de facturation de l'exécutant, un chiffre. */
      key?: string
      /** La spécialité de l'exécutant, par son code, deux chiffres. */
      specialty_code?: string
      /** La zone tarifaire de l'exécutant, par son code, deux chiffres. */
      price_zone_code?: string
      /** Le code conventionnel de l'exécutant, un chiffre. */
      convention_code?: string
      /** Le code de la caisse de rattachement de l'exécutant, trois chiffres. */
      fund_code?: string
      /** Le contrat tarifaire de l'exécutant : `OPTAM`, `OPTAM-ACO` ou `Aucun`. */
      tariff_contract?: 'OPTAM' | 'OPTAM-ACO' | 'Aucun'
      /** La condition d'exercice de l'exécutant : `liberal` (libéral), `salaried` (salarié) ou `volunteer` (bénévole). */
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      /** Le RPPS de l'exécutant, dix chiffres, sa clé à part dans `rpps_key`. Sans lui, la facture ne se fait pas. */
      rpps?: string
      /** La clé du RPPS de l'exécutant, un chiffre. */
      rpps_key?: string
      /** Le numéro de la structure de l'exécutant, clé comprise. */
      structure_number?: string
      /** Le praticien que la lecture de la carte de l'exécutant a créé : son numéro de facturation, sa spécialité, sa zone tarifaire, son code conventionnel, son RPPS et sa structure viennent alors de la carte, et l'emportent sur une saisie. La caisse de rattachement et le contrat tarifaire restent à donner. */
      practitioner?: string | Practitioner
      /** La situation de la carte de l'exécutant sous laquelle il a exécuté la prestation. Sans elle, la seule que sa carte porte. */
      practice_situation?: string | PracticeSituation
    } | null
    /** Le lieu du soin : `practice` (au cabinet) ou `home` (au domicile du patient). `null` ou absent : au cabinet. */
    execution_place?: 'practice' | 'home' | null
    /** L'identifiant de l'établissement où le soin a été fait, quatorze chiffres. `null` l'efface. */
    facility_identifier?: string | null
    /** Le code extension documentaire d'un acte CCAM, un caractère, sans effet sur le tarif. Ignoré hors CCAM. */
    documentary_extension?: string | null
    /** `true` : la prestation est une consultation obligatoire de l'enfant, que le médecin généraliste ou le pédiatre crée sans `code` : la facture le détermine. */
    mandatory_child_exam?: boolean | null
    /** Le tarif d'une consultation obligatoire de l'enfant, quand le praticien a le choix : `revalued` (revalorisé, sans dépassement) ou `overrun` (non revalorisé, dépassement possible). */
    child_exam_tariff?: 'revalued' | 'overrun' | null
    /** Le praticien est le médecin traitant de l'enfant. */
    child_exam_treating_doctor?: boolean | null
    /** Ce qu'un acte CCAM dit de plus que son code : l'activité, la phase de traitement, le code d'association, et le code de regroupement quand le praticien garde un acte que la base ne connaît pas. */
    ccam?: {
      /** Le code activité, un chiffre. Sans lui, l'activité 1. */
      activity?: string
      /** Le code phase de traitement, un chiffre. Sans lui, la phase 0. */
      phase?: string
      /** Le code d'association de l'acte, quand il est fait avec d'autres. */
      association?: string
      /** Le code de regroupement de l'acte, quand la base ne le donne pas : un acte créé par le praticien. */
      regrouping_code?: string
      /** Le praticien demande le remboursement d'un acte que la base dit remboursable sous conditions. Sans demande, l'acte reste à la charge du patient. */
      exceptional_refund?: boolean
      /** Les dents traitées par un acte dentaire, seize au plus, dans l'ordre où elles partent : une liste sans trou ni doublon. */
      teeth?: Array<string>
      /** Le praticien demande le supplément de charges d'un acte qui le prévoit, fait en cabinet. */
      charge_supplement?: boolean
    } | null
    technical_package?: {
      /** La discipline de l'appareil, par son code, trois caractères au plus (`035` pour un scanner). Obligatoire pour un forfait technique. */
      discipline?: string
      /** Le mode de traitement de l'appareil, par son code, deux caractères au plus. Obligatoire pour un forfait technique. */
      treatment_mode?: string
      /** Le numéro d'identification de l'appareil, en chiffres, quatorze au plus. Un forfait technique ne part pas sans lui. */
      device_id?: string
      /** La date d'installation de l'appareil, `AAAA-MM-JJ`. */
      installation_date?: string
      /** La puissance de l'appareil, telle que son étiquette la donne : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
      power?: string
      /** La zone d'implantation de l'appareil, qui donne le tarif du forfait : majuscules sans accent, chiffres et espaces, dix-sept caractères au plus. */
      zone?: string
      /** Le numéro d'ordre de l'examen sur l'appareil, en chiffres, cinq au plus : au-delà du plafond de l'appareil, le forfait passe au tarif réduit. */
      exam_number?: string
    } | null
    /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
    prior_agreement?: {
      /** `favorable`, `no_answer` (pas de réponse dans le délai réglementaire), `emergency` (urgence) ou `not_required` (acte non soumis). */
      response?: 'no_answer' | 'favorable' | 'emergency' | 'not_required'
      /** La date d'envoi de la demande d'entente préalable, `AAAA-MM-JJ`, au plus tard la date des soins. Obligatoire, sauf quand la réponse est `not_required`. */
      sent_on?: string
      /** L'identification que porte la réponse de la caisse, quinze caractères au plus. */
      identifier?: string
    } | null
    /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
    forced_rules?: Array<string> | null
    /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
    forced_amo_amount_cents?: number | null
    /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes : la part complémentaire qu'aucun service ne calcule pour lui. */
    forced_amc_amount_cents?: number | null
    /** La base de remboursement que le praticien impose à un acte CCAM, en centimes : celle d'un acte que la base ne connaît pas, ou qu'il corrige. */
    forced_base_cents?: number | null
    /** Le prix unitaire que le praticien impose à un acte CCAM à la place de celui que la tarification détermine, en centimes. */
    forced_unit_price_cents?: number | null
    /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Null : il n'en choisit pas. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    /** Le taux de remboursement théorique que le praticien impose à la place de celui du référentiel, en pour cent. Sur un acte CCAM dont il outrepasse la règle finale du taux (`forced_rules`), le taux qu'il maintient. */
    forced_rate?: number | null
    /** La majoration de l'acte : `night`, `holiday` (dimanche ou jour férié) ou `emergency`. */
    surcharge?: 'night' | 'holiday' | 'emergency' | null
    /** Le rang de la séance dans la journée, quand elle en compte plusieurs. Sans lui, les actes d'une même date sont ceux d'une même séance, dont la validation contrôle la présentation. */
    care_session?: number | null
    /** Le nombre d'actes identiques, faits le même jour, que la ligne regroupe. */
    grouped_count?: number | null
    /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent : la validation n'admet que les taux en vigueur à la date du déplacement. */
    mileage_reduction_rate?: number | null
    /** La réponse du praticien à la question de l'ALD : l'acte est-il en rapport avec le protocole ? */
    ald_related?: boolean | null
    /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans les mois qui le suivent pour y donner suite. */
    ebd_related?: boolean | null
    /** Le qualificatif de la dépense. */
    expense_qualifier?: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
    /** Le motif médical d'exonération que le praticien donne à la prestation : `exempting_treatment` (traitement exonérant), `newborn_care` (soins prescrits dans les trente premiers jours du nouveau-né), `prevention_care` (dispositif de prévention), ou `none` pour retirer le motif qu'une facture anonymisée pose d'office. */
    exemption_reason?: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
    /** Le médicament délivré, sous le code prestation de la ligne : ce que la vignette et la base de médicaments du logiciel en disent. La quantité de la ligne reste à 1, celle du médicament est ici. */
    medicine?: {
      /** Le code CIP du médicament délivré, sur treize chiffres. */
      cip?: string
      /** Le code CIP du médicament prescrit, quand un autre a été délivré à sa place. */
      prescribed_cip?: string
      /** Le nombre de boîtes délivrées ; pour un médicament déconditionné (`unpacked`), le nombre d'unités. */
      quantity?: number
      /** Le prix public de la boîte, en centimes, tel que la vignette le donne. */
      pack_price_cents?: number
      /** Le tarif ajusté de la boîte, en centimes, quand la base de médicaments en donne un. */
      adjusted_price_cents?: number
      /** Le tarif forfaitaire de responsabilité de la boîte, en centimes, quand le médicament y est soumis. */
      liability_price_cents?: number
      /** Le nombre d'unités d'une boîte, sans lequel un médicament déconditionné n'a pas de prix. */
      units_per_pack?: number
      /** Le médicament peut être substitué. */
      substitutable?: boolean
      /** La place du médicament dans son groupe générique : `not_generic`, `generic`, `reference`, `reference_with_liability_price` ou `generic_with_liability_price`. */
      indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
      /** Le mode de prescription, par son code. */
      prescription_mode?: string
      /** Le libellé du mode de prescription lu sur l'ordonnance, quand le code n'est pas connu : la facture en déduit le mode. */
      prescription_mode_label?: string
      /** Le médicament est délivré à l'unité, hors de sa boîte. */
      unpacked?: boolean
      /** Le nombre de boîtes entamées pour délivrer les unités d'un médicament déconditionné. */
      packs_used?: number
      /** `refused` : le patient refuse la substitution. `emergency` : substitution pour urgence ou avec l'accord du médecin. */
      substitution?: 'refused' | 'emergency'
      /** Le conditionnement de la boîte, dont dépend l'honoraire de dispensation : `standard` ou `large` (grand conditionnement). */
      packaging?: 'standard' | 'large'
      /** Le médicament est de ceux qui ouvrent droit à l'honoraire des médicaments spécifiques. */
      specific?: boolean
      /** Les lots des boîtes délivrées, trente au plus. */
      lots?: Array<{
        /** Le numéro du lot. */
        number?: string
        /** Le nombre de boîtes de ce lot. Une seule quand le numéro de série est donné. */
        quantity?: number
        /** Une boîte au moins de ce lot a été déconditionnée. */
        unpacked?: boolean
        /** Le numéro de série de la boîte, quand la vignette le porte. */
        serial_number?: string
      }>
    } | null
    /** Les produits et prestations de la LPP facturés sous le code prestation de la ligne, dix au plus. */
    lpp?: {
      items?: Array<{
        /** Le code de la LPP, sur sept chiffres. Un article hors LPP délivré sur facture n'en a pas. */
        code?: string
        /** `purchase`, `maintenance`, `rental`, `shipping`, `repair`, `service` ou `delivery`. */
        type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
        /** Le début de la location ou du service, sinon la date de l'achat ou de la délivrance. */
        starts_on?: string
        /** La fin de la location ou du service. */
        ends_on?: string
        /** Le prix public unitaire, toutes taxes comprises, en centimes. */
        public_unit_price_cents?: number
        /** Le tarif unitaire de la LPP à la date de la délivrance, en centimes ; le prix du devis pour un article hors LPP. */
        tariff_cents?: number
        /** Le montant facturé, toutes taxes comprises et remise déduite, en centimes. */
        billed_amount_cents?: number
        /** Le nombre d'unités : pour une location, le nombre de jours, de semaines ou de mois facturés. */
        units?: number
        /** Le prix limite de vente unitaire que la base de la LPP fixe au produit à la date de la délivrance, en centimes. Absent : le produit n'en a pas. */
        sale_limit_cents?: number
      }>
    } | null
    /** Les analyses de biologie facturées sous le code prestation de la ligne, par leur code affiné, cinquante au plus. */
    biology?: {
      codes?: Array<{
        /** Le code affiné de l'analyse, en chiffres. */
        code: string
        /** Le numéro d'ordre de l'analyse dans la journée. */
        order?: number
      }>
    } | null
  }>
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type ClaimsRetrieveParams = ExpandParams

export interface ClaimsUpdateParams {
  /** `fse`, par défaut : une feuille de soins électronique, pour l'assurance maladie obligatoire. `dre` : une demande de remboursement électronique seule, pour l'organisme complémentaire. La signature tranche : une facture signée avec sa feuille de soins est une `fse`. */
  kind?: ClaimKind
  /** Le mode de sécurisation demandé : `secured` (la carte Vitale, puis la CPS), `degraded` (la CPS seule, la carte Vitale absente ou illisible, avec une pièce justificative pour la caisse) ou `sesam_sans_vitale` (la CPS seule, pour un acte à distance et quelques cas permis). Sans lui, la couverture décide ; les règles retiennent le mode à la validation. */
  mode?: ClaimMode
  insurance_nature?: ClaimInsuranceNature
  /** Le tiers payant sur la part obligatoire : `true` l'accorde, `false` garde le refus du patient, même quand les règles le proposent. Sans le champ, les règles décident à chaque modification du brouillon ; `null` dans une mise à jour leur rend la main. */
  third_party_amo?: boolean | null
  /** Le tiers payant sur la part complémentaire. `null` : le praticien n'a pas choisi, et la part complémentaire ne se tarife pas tant qu'il ne choisit pas. Sans le champ, `false`. */
  third_party_amc?: boolean | null
  /** Le total de la part complémentaire que le praticien impose à la facture, en centimes, à la place de celui que donnent la réponse de prise en charge, le service de tarification ou la somme des parts saisies. `null` le retire. Chaque prestation doit avoir sa part ; quand leur somme s'écarte de ce total, la validation le signale sans bloquer. */
  forced_amc_total_cents?: number | null
  /** La lecture de droits sur laquelle la facture s'appuie, `cov_…`. Sans elle, la dernière lecture de droits du patient. */
  coverage?: string | Coverage
  /** La situation d'exercice sous laquelle le praticien facture, `sit_…`. Sans elle, sa première situation facturable, ou celle qui nomme le cabinet. Sous une session de remplacement, une situation du titulaire. */
  practice_situation?: string | PracticeSituation
  /** La session de remplacement sous laquelle un remplaçant facture, `rps_…` : `practice_situation` est alors une situation du titulaire, et `practitioner` le remplaçant qui signe. `null` la retire. */
  replacement_session?: string | null
  context?: {
    /** La date de maternité, `AAAA-MM-JJ` : début présumé de la grossesse, accouchement ou adoption. Obligatoire en maternité ; si la patiente ne la connaît pas, la date des soins les plus anciens de la facture. */
    maternity_date?: string
    /** La date de l'accident du travail, `AAAA-MM-JJ`, au plus tard le jour des soins. Obligatoire en accident du travail, même avec le numéro. */
    work_accident_date?: string
    /** Le numéro de l'accident du travail, huit chiffres, sa clé à part dans `work_accident_key`. Au régime général seulement, quand un numéro est attribué. */
    work_accident_number?: string
    /** La clé du numéro d'accident du travail, un chiffre. */
    work_accident_key?: string
    /** L'organisme qui gère l'accident du travail, tel que le feuillet ou un autre support de la victime le nomme : régime, caisse et centre, neuf chiffres. */
    work_accident_organism?: string
    /** Le support qui nomme cet organisme : le feuillet d'accident du travail par défaut. */
    work_accident_support?: 'at_sheet' | 'attestation' | 'letter' | 'statement'
    /** Le montant total pris en charge par la caisse militaire pour un accident du travail qu'elle gère, en centimes. */
    military_coverage_amount_cents?: number
    /** `true` : les soins sont liés à un accident causé par un tiers. Un médecin le dit toujours sur une facture en maladie. */
    common_law_accident?: boolean
    /** La date de cet accident, `AAAA-MM-JJ`, quand `common_law_accident` vaut `true`. */
    common_law_accident_date?: string
    /** La place du patient dans le parcours de soins coordonnés, qu'un médecin donne toujours : `treating_doctor` (son médecin traitant), `new_treating_doctor` (nouveau médecin traitant), `substitute` (remplaçant du médecin traitant), `recent_generalist` (généraliste récemment installé), `underserved_area` (zone sous-dotée), `away_from_home` (hors résidence habituelle), `direct_access` (accès direct spécifique), `outside_direct_access` (accès direct hors spécialités), `referred_by_treating` (orienté par le médecin traitant), `referred_by_other` (orienté par un autre médecin), `emergency` (urgence), `excluded` (hors parcours de soins par nature) ou `not_respected` (parcours de soins non respecté). */
    care_pathway?: 'excluded' | 'emergency' | 'treating_doctor' | 'new_treating_doctor' | 'substitute' | 'recent_generalist' | 'underserved_area' | 'away_from_home' | 'direct_access' | 'outside_direct_access' | 'referred_by_treating' | 'referred_by_other' | 'not_respected'
    /** Le patient a-t-il déclaré un médecin traitant : `yes`, `no` ou `unknown` (il ne sait pas). Demandé en accès direct, hors résidence habituelle, en remplacement et pour un patient orienté. */
    treating_doctor_declared?: 'yes' | 'no' | 'unknown'
    /** Le nom du médecin ayant orienté le patient : 25 caractères au plus, lettres sans accent, chiffres et espaces. */
    referring_doctor_last_name?: string
    /** Son prénom : 15 caractères au plus, lettres sans accent, chiffres et espaces. */
    referring_doctor_first_name?: string
    /** Les soins d'un auxiliaire médical : `true` pour une série, `false` pour un acte isolé. */
    treatment_series?: boolean
    /** La durée de l'arrêt de travail prescrit, en jours. Gardée sur la facture, elle ne part pas encore avec elle. */
    sick_leave_days?: number
    /** La fin de l'arrêt de travail prescrit, `AAAA-MM-JJ`. Gardée sur la facture, elle ne part pas encore avec elle. */
    sick_leave_end_date?: string
    /** Le montant de la prise en charge en soins médicaux gratuits, en centimes, tel que l'accord le donne. */
    free_care_amount_cents?: number
    /** Les tables du référentiel que le praticien a modifiées pour cette facture, par leur numéro (`T4ter`, `T30`). */
    forced_tables?: Array<string>
    /** Le justificatif de situation que le patient présente : `c2s` (droits à la complémentaire santé solidaire), `leaving_c2s` (sortant de la C2S) ou `attack_victim` (attestation de prise en charge d'une victime d'un acte de terrorisme, pour des soins liés à cet acte). Il prime sur ce que dit la carte. */
    specific_attestation?: 'c2s' | 'leaving_c2s' | 'attack_victim' | null
    /** Le service AMO qu'une attestation de la caisse donne au patient et que sa carte ne porte pas : son code, deux chiffres, et sa période. La facture le dit forcé. */
    forced_amo_service?: {
      /** Le code du service AMO que l'attestation de la caisse donne au patient, deux chiffres. */
      code?: string
      /** Le premier jour de ce service, `AAAA-MM-JJ`, tel que l'attestation le donne. */
      valid_from?: string
      /** Le dernier jour de ce service, `AAAA-MM-JJ`, tel que l'attestation le donne. */
      valid_until?: string
    } | null
    /** La maternité de la patiente a pris fin avant la date que sa carte porte encore, un accouchement avant terme par exemple : la facture prend le code situation de la période qui suit celle de la maternité sur la carte, à défaut de celle qui la précède, et se dit forcée. */
    maternity_end_forced?: boolean | null
    /** Le contexte d'anonymisation que le praticien déclare : `emergency_contraception`, `thc_experiment`, `condoms`, `sexual_health` ou `fictive_beneficiary`. Il remplace celui que le NIR du patient propose. */
    anonymization_context?: 'emergency_contraception' | 'thc_experiment' | 'condoms' | 'sexual_health' | 'fictive_beneficiary' | null
    /** Ce que le praticien décide de l'anonymisation de cette facture, quand son contexte la permet : `false` quand le patient la refuse, `true` pour anonymiser une facture d'IVG que le réglage du praticien n'anonymise pas d'office. */
    anonymized?: boolean | null
    /** La pièce que le patient présente pour ses droits, quand la couverture est saisie sans carte ni ADRi : `none` (aucune), `attestation` (attestation de droits, bulletin de salaire, prise en charge de l'aide médicale de l'État, attestation de C2S) ou `social_security_card` (carte d'assuré social, ou fichier patient consulté). En mode dégradé, le praticien le dit toujours, `none` compris : sans lui la facture est refusée à la validation. En SESAM sans Vitale, absent vaut `none`. */
    rights_proof?: 'none' | 'attestation' | 'social_security_card' | null
    /** Le code de l'organisme qui a délivré une carte d'assuré social, trois chiffres au plus. */
    rights_proof_origin?: string | null
    /** Le libellé de la situation du patient, tel que le praticien le lit sur le justificatif papier de ses droits, quand la couverture est saisie sans code situation (`coverage_code`) : il donne le taux et l'exonération de la part obligatoire. Ignoré dès que la couverture porte un code situation. Sans l'un ni l'autre, la part obligatoire reste inconnue et la facture est refusée à la validation. */
    rights_label?: string | null
    /** Pourquoi l'ordonnance n'accompagne pas la facture d'un auxiliaire médical ou d'un fournisseur : `split_payment` (paiement fractionné) ou `prior_agreement` (ordonnance partie avec une demande d'accord préalable). Le bordereau d'accompagnement des ordonnances le reprend. Absent : l'ordonnance est jointe. */
    prescription_absence?: 'split_payment' | 'prior_agreement' | null
    /** Le praticien facture comme médecin de la SNCF, en tiers payant intégral pour le compte du régime : le cadre de remboursement de la facture le dit. Jamais posé d'office : seul un médecin généraliste le déclare, pour un bénéficiaire du régime. */
    sncf_doctor?: boolean | null
  }
  /** Ce que le praticien dit de la complémentaire du patient. Il remplace ce qui était dit. */
  complementary?: {
    /** La complémentaire gardée sur la fiche du patient sert de support, à la place de celle que la carte ou ADRi portent. Une attestation présentée l'emporte encore. */
    patient_file?: boolean
    /** Le praticien renonce à facturer la part complémentaire : la facture part sur la part obligatoire seule, quoi que dise la couverture. */
    waived?: boolean
    /** Le tiers payant coordonné d'un bénéficiaire de la C2S en gestion séparée : la caisse règle les deux parts. */
    coordinated_third_party?: boolean
    /** L'attestation de la complémentaire que le patient présente. Elle l'emporte sur la complémentaire lue en carte. */
    attestation?: {
      /** `amo` : délivrée par la caisse ; `amc` : délivrée par l'organisme complémentaire. */
      issuer?: 'amo' | 'amc'
      /** Le numéro de la mutuelle, huit caractères au plus. */
      mutual_number?: string
      /** Le numéro de l'organisme complémentaire, dix caractères au plus. */
      amc_number?: string
      /** Le type de convention, deux caractères. */
      convention_type?: string
      /** Le critère secondaire que l'attestation porte à côté du type de convention, neuf caractères au plus. Il précise la recherche de l'adresse de la part complémentaire. */
      secondary_criterion?: string
      /** Le numéro d'adhérent que l'attestation porte, huit caractères au plus. Ce n'est pas l'identifiant de l'assuré. */
      contract?: string
      /** L'identifiant de l'assuré auprès de la complémentaire. */
      insured_identifier?: string
      /** Le début des droits complémentaires que l'attestation porte, `AAAA-MM-JJ`. */
      valid_from?: string
      /** La fin des droits complémentaires que l'attestation porte, `AAAA-MM-JJ`. */
      valid_until?: string
    } | null
    /** La date à laquelle les droits complémentaires se jugent, en gestion séparée, pour un fournisseur ou pour un auxiliaire médical qui facture une série : `execution` (la date de chaque acte, de la délivrance ou du début de la location, par défaut), `prescription` ou `invoice` (la date de la facture). Choisir une autre date que celle de l'exécution n'est pas un forçage. */
    reference_date?: 'execution' | 'prescription' | 'invoice' | null
    /** La période de droits complémentaires que le praticien corrige, au vu d'un justificatif du même organisme : elle remplace celle du support, qui reste la pièce de la facture, et la facture se dit forcée. Une date absente garde celle du support. */
    forced_period?: {
      /** Le début corrigé des droits complémentaires, `AAAA-MM-JJ`. `null` ou absent : celui du support. */
      valid_from?: string | null
      /** La fin corrigée des droits complémentaires, `AAAA-MM-JJ`. `null` ou absent : celle du support. */
      valid_until?: string | null
    } | null
    /** La référence de la convention retenue, dans la table des conventions de la situation de facturation. */
    convention?: string | null
    /** L'adresse retenue quand l'Annuaire des complémentaires en propose plusieurs, par sa position dans `amc_pricing.directory.answers`. Elle ne vaut que pour la réponse qui la propose. */
    directory_choice?: number | null
    /** Le domaine conventionnel du praticien, par son code, quand plusieurs conviennent pour chercher l'adresse de la part complémentaire (`amc_pricing.domain_proposals`). Il ne vaut que s'il est l'un d'eux, et l'emporte sur celui que la situation règle. */
    amc_domain?: string | null
    /** La formule de calcul de la part complémentaire choisie pour toute la facture, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Elle vaut pour chaque prestation qui n'a pas sa propre `amc_formula`. Null : aucune formule pour la facture. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    /** La réponse de prise en charge de l'organisme complémentaire : sa référence, et le montant pris en charge, par acte ou au total. */
    coverage_response?: {
      /** La référence de la réponse de prise en charge, telle que l'organisme complémentaire la donne. */
      reference?: string
      lines?: Array<{
        /** Le code de la prestation que la réponse prend en charge : son code prestation, ou pour un acte CCAM son code d'acte. */
        code: string
        /** Le montant pris en charge pour cette prestation, en centimes. */
        amount_cents: number
      }>
      /** Le montant total pris en charge, en centimes, quand la réponse ne le détaille pas par acte : il se répartit dans l'ordre des prestations, chacune recevant au plus ce que l'assurance obligatoire lui laisse. */
      amount_cents?: number
    } | null
  } | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export interface ClaimsComplementaryFormulasParams extends ExpandParams {
  line?: string
}

export interface ClaimsDuplicateParams extends ExpandParams {
  document?: DuplicateDocument
}

export type ClaimsPrescriptionReferencesParams = ExpandParams

export type ClaimsExamVoucherParams = ExpandParams

export type ClaimsScreeningFileParams = ExpandParams

export type ClaimsValidateParams = Record<string, unknown>

export interface ClaimsFinalizeParams {
  /** Le praticien a vu ce que le contrôle complet des actes CCAM signale (`ccam_check` de `validate`) et confirme les forçages. Sans lui, une facture dont `ccam_check.confirmation_required` est vrai répond `claim_invalid`. */
  confirm_ccam_forcings?: boolean
}

export type ClaimsReopenParams = Record<string, unknown>

export interface ClaimsSecureParams {
  /** Avec l'appli carte Vitale : un contexte neuf, `vac_…`, obtenu par une nouvelle authentification quand celui de la couverture est périmé ou a donné toutes ses signatures. Il doit porter le bénéficiaire de la facture. Sans lui, le contexte de la couverture signe. */
  vitale_app_context?: string | VitaleAppContext
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export type ClaimsCancelParams = Record<string, unknown>

export type ClaimsReissueParams = Record<string, unknown>

export type ClaimsSplitParams = Record<string, unknown>

export interface ComplaintReportsListParams extends ListParams {
  status?: ComplaintReportStatus
  claim?: string | Claim
}

export interface ComplaintReportsCreateParams {
  /** La facture réclamée, en tiers payant. */
  claim: string | Claim
  /** La part réclamée : une de celles que le suivi de la facture nomme dans `complaint_reports`. En gestion unique, un seul rapport porte les deux parts. */
  part: ReturnPart
  /** L'objet de la réclamation, saisi par le praticien, en texte libre. Obligatoire. Il part chiffré et ne se relit pas par l'API. */
  reason: string
  /** Le téléphone où joindre le praticien au sujet de la réclamation. */
  phone?: string | null
  /** L'adresse où joindre le praticien au sujet de la réclamation. */
  email?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type ComplaintReportsRetrieveParams = ExpandParams

export type ComplaintReportsContentsParams = ExpandParams

export interface TestHelpersComplaintReportsReturnParams {
  /** `complaint_accepted` : l'accusé de réception. `complaint_rejected` : un message de service de rejet. `complaint_undelivered` : l'avis de non-remise. */
  scenario: 'complaint_accepted' | 'complaint_rejected' | 'complaint_undelivered'
}

export type CoveragesRetrieveParams = ExpandParams

export interface CoveragesCreateParams {
  /** Le support à lire. En mode test, un scénario de `/v1/test-helpers/scenarios`. Avec `adri`, la carte Vitale d'où part l'appel ; sans elle, un patient connu ou un bénéficiaire saisi. Avec `vitale_app`, l'appli à authentifier (famille `vitale_apps`), sauf quand `vitale_app_context` donne un contexte déjà obtenu. */
  card?: string
  /** Avec `vitale_app` : le contexte obtenu par `POST /v1/vitale_app_contexts`, `vac_…`, encore valable. Le bénéficiaire se choisit parmi les siens par `beneficiary_rank`. */
  vitale_app_context?: string | VitaleAppContext
  /** Le rang, sur la carte ou dans l'appli, du bénéficiaire qui reçoit les soins. Obligatoire quand le support en porte plusieurs. */
  beneficiary_rank?: number
  /** Avec `vitale_card` : le praticien qui consulte, `prac_…`. Si l'une de ses situations le règle (`settings.aldi_automatic`), ALDi est appelé seul pour le bénéficiaire lu, et la lecture cite l'appel sous `aldi_call`. */
  practitioner?: string | Practitioner
  /** Le mode dégradé, ou ADRi sans carte Vitale : un patient connu, ou un bénéficiaire saisi. */
  patient?: string | Patient
  beneficiary?: {
    /** Le NIR du bénéficiaire saisi, treize caractères et la clé. Obligatoire avec `beneficiary` ; sa clé se contrôle à la validation de la facture. */
    nir?: string
    /** Facultatifs avec `adri`, qui rend l'identité du bénéficiaire. */
    first_name?: string
    /** Le nom du bénéficiaire saisi. Obligatoire en mode dégradé, facultatif avec `adri`, qui rend l'identité du bénéficiaire. */
    last_name?: string
    /** Facultative pour un NIR fictif dont la table des bénéficiaires fictifs donne la date par défaut : sans elle, la validation de la facture la réclame. Obligatoire avec `adri`, qui identifie le bénéficiaire par elle. */
    birth_date?: string
    /** Le rang de naissance, lu sur le justificatif. Facultatif ici, mais sans lui la validation de la facture le réclame, sauf pour une facture anonymisée, où il vaut 1. */
    rank?: number
    quality?: PatientQuality
    /** Le prénom de l'assuré qui ouvre droit, quand ce n'est pas le bénéficiaire lui-même. */
    insured_first_name?: string | null
    /** Le nom de l'assuré qui ouvre droit, quand ce n'est pas le bénéficiaire lui-même. */
    insured_last_name?: string | null
  }
  /** Avec `adri` ou `vitale_app` : la date des soins, sur laquelle ADRi juge les droits. Obligatoire, jamais une date par défaut. */
  reference_date?: string
  /** Mode test seulement, avec `adri` ou `vitale_app` : la réponse du double d'ADRi. */
  adri?: {
    /** Un scénario d'ADRi de `/v1/test-helpers/scenarios` (famille `adri`). */
    scenario?: 'adri_open' | 'adri_ald' | 'adri_ald_2' | 'adri_full_cover' | 'adri_maternity' | 'adri_local_regime' | 'adri_agricultural_local_regime' | 'adri_other_organism' | 'adri_c2s' | 'adri_leaving_c2s' | 'adri_state_medical_aid' | 'adri_c2s_by_amc' | 'adri_solidarity_fund' | 'adri_work_accidents' | 'adri_no_amo_rights' | 'adri_unknown_service' | 'adri_unknown_ald' | 'adri_separate_management' | 'adri_fault' | 'adri_opposed' | 'adri_cps_removed'
    /** Une réponse SOAP d'ADRi, en base64, rendue telle quelle par le double. */
    response?: string
  }
  /** En mode dégradé, l'état des droits de base que montre l'attestation : `open` (ouverts) ou `closed` (fermés). Absent : ouverts. */
  rights?: CoverageRights
  /** Avec `adri` sans carte Vitale, le grand régime de l'assuré, que le service demande ; la caisse et le centre s'y ajoutent quand on les connaît. */
  regime_code?: string
  /** La caisse d'affiliation de l'assuré, trois chiffres. Obligatoire en mode dégradé ; avec `adri` sans carte Vitale, à donner quand on la connaît. */
  fund_code?: string
  /** Le centre de gestion de l'assuré, quatre chiffres : un centre saisi sur trois prend un zéro en tête. Obligatoire en mode dégradé ; avec `adri` sans carte Vitale, à donner quand on le connaît. */
  center_code?: string
  /** En mode dégradé, les exonérations du bénéficiaire, 32 caractères au plus chacune. Ophelix tient compte de `ald`, l'affection de longue durée. */
  exemptions?: Array<string>
  /** En mode dégradé, le code situation de la période de droits, quatre chiffres, tel que l'attestation le donne. Il fixe le taux de remboursement : sans lui, les parts de la facture ne se calculent pas. */
  coverage_code?: string
  /** La complémentaire, telle que l'attestation la décrit. Sans mode de gestion, la part complémentaire de la facture reste inconnue. */
  complementary?: {
    /** `single` : la caisse gère aussi la complémentaire (gestion unique). `separate` : l'organisme complémentaire la gère (gestion séparée). */
    management?: ComplementaryManagement
    /** Le numéro de l'organisme complémentaire. */
    organization?: string
    /** Le numéro d'adhérent. */
    contract?: string
    /** L'indicateur de traitement, deux chiffres : les services que l'organisme ouvre (tiers payant, hors tiers payant). */
    processing_indicator?: string
    /** Le type de convention, deux caractères. */
    convention_type?: string
    /** Le critère secondaire de la recherche de convention. */
    secondary_criterion?: string
    /** Le début des droits complémentaires, `AAAA-MM-JJ`, tel que l'attestation le porte. */
    valid_from?: string
    /** La fin des droits complémentaires, `AAAA-MM-JJ`, telle que l'attestation la porte. */
    valid_until?: string
  } | null
  /** Le début des droits de base, quand l'attestation le porte. */
  valid_from?: string
  /** La fin des droits de base, `AAAA-MM-JJ`, quand l'attestation la porte. */
  valid_until?: string
  attested_situation?: AttestedSituation | null
  /** Sans carte ni ADRi, le praticien dit si le bénéficiaire relève du régime local d'Alsace-Moselle. Absent : il n'en relève pas, sauf si `coverage_code` le dit. */
  alsace_moselle?: boolean | null
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
  source: CoverageSource
}

export type DigitalPrescriptionsRetrieveParams = ExpandParams

export interface DigitalPrescriptionsCreateParams {
  /** L'identifiant relevé sur l'ordonnance numérique, lu par la douchette ou saisi : quinze chiffres. Blancs, points et tirets se retirent. */
  prescription_identifier: string
  /** La facture pas encore signée qui exécute l'ordonnance (`draft` ou `ready`) : à sa signature, Ophelix déclare l'exécution au téléservice. */
  claim?: string | Claim
  /** En mode test, une réponse du double du téléservice, de `/v1/test-helpers/scenarios` (famille `digital_prescriptions`). Par défaut, `prescription_found`. */
  scenario?: 'prescription_found' | 'prescription_renewable' | 'prescription_unknown' | 'prescription_canceled' | 'prescription_fully_executed' | 'prescription_execution_refused'
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export interface DigitalPrescriptionsExecutionParams {
  /** La facture signée qui exécute l'ordonnance. Par défaut, celle à laquelle l'ordonnance est rattachée. */
  claim?: string | Claim
}

export interface EventsListParams extends ListParams {
  type?: string
  object?: string
  request?: string | ApiRequest
  'created[gte]'?: number
  'created[lte]'?: number
}

export type EventsRetrieveParams = ExpandParams

export type InsiBatchesRetrieveParams = ExpandParams

export type InsiBatchesListParams = ListParams

export interface InsiBatchesCreateParams {
  /** Les vérifications du lot, dans l'ordre : un patient dont la fiche garde l'INS, ou un INS et ses traits. Leur nombre suit le paramétrage d'Ophelix, entre 1 et 100. */
  entries: Array<{
    patient?: string | Patient
    ins?: {
      number?: string
      key?: string
      /** `1.2.250.1.213.1.4.8` pour un NIR, `1.2.250.1.213.1.4.9` pour un NIA. */
      oid?: '1.2.250.1.213.1.4.8' | '1.2.250.1.213.1.4.9'
    }
    traits?: {
      birth_name?: string
      /** Les prénoms d'état civil, un par élément, dans l'ordre. */
      first_names?: Array<string>
      sex?: 'M' | 'F'
      birth_date?: string
      /** Le code du lieu de naissance, commune ou pays, cinq caractères. Facultatif. */
      birth_place?: string | null
    }
  }>
  /** Comment l'appel au service s'authentifie : `cps` (par défaut), la carte du professionnel du poste ; `certificate_auto`, le certificat logiciel d'un appel que le logiciel lance seul ; `certificate_manual`, celui d'un appel qu'un utilisateur lance sans carte ; `psc`, l'identité Pro Santé Connect du professionnel connecté au tableau de bord, jamais avec une clé d'API. */
  authentication?: InsiAuthentication
  /** Avec `psc` seulement : la situation du praticien (`sit_…`) dont le numéro de facturation part, obligatoire quand il en a plusieurs. */
  practice_situation?: string | PracticeSituation
  /** Par la CPS (`authentication` absent ou `cps`) : le poste (`ws_…`) où la CPS du professionnel est insérée, dont elle signe l'assertion PS. Il doit être de l'organisation et du mode de la clé, en service et en ligne. */
  workstation?: string | Workstation
  insi?: {
    scenario?: 'insi_found' | 'insi_history' | 'insi_nia' | 'insi_not_found' | 'insi_multiple' | 'insi_not_verified' | 'insi_fault' | 'insi_batch_pending' | 'insi_batch_one_failed' | 'insi_cps_removed' | 'insi_vitale_changed'
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export interface InsiBatchesCollectResultsParams {
  /** Comment l'appel au service s'authentifie : `cps` (par défaut), la carte du professionnel du poste ; `certificate_auto`, le certificat logiciel d'un appel que le logiciel lance seul ; `certificate_manual`, celui d'un appel qu'un utilisateur lance sans carte ; `psc`, l'identité Pro Santé Connect du professionnel connecté au tableau de bord, jamais avec une clé d'API. */
  authentication?: InsiAuthentication
  /** Avec `psc` seulement : la situation du praticien (`sit_…`) dont le numéro de facturation part, obligatoire quand il en a plusieurs. */
  practice_situation?: string | PracticeSituation
  /** Par la CPS (`authentication` absent ou `cps`) : le poste (`ws_…`) où la CPS du professionnel est insérée, dont elle signe l'assertion PS. Il doit être de l'organisation et du mode de la clé, en service et en ligne. */
  workstation?: string | Workstation
  insi?: {
    /** Une réponse SOAP d'INSi au retrait, en base64, rendue telle quelle par le double. Son numéro de lot doit être celui du lot. */
    response?: string
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export type InsiCallsRetrieveParams = ExpandParams

export interface InsiCallsCreateParams {
  /** `search` : chercher l'INS, avec la carte Vitale ou par les traits. `verify` : vérifier un INS et ses traits. */
  operation: 'search' | 'verify'
  /** Avec `search` : la carte Vitale lue. En mode test, un scénario de `/v1/test-helpers/scenarios`. Sans elle, les traits. */
  card?: string
  /** Le rang, sur la carte, du bénéficiaire dont on cherche l'INS. Obligatoire quand la carte en porte plusieurs. */
  beneficiary_rank?: number
  /** Le patient dont l'identité se garde. Avec `verify` sans `ins`, l'INS et les traits de sa fiche. Avec `card`, le bénéficiaire choisi sur la carte, par défaut. */
  patient?: string | Patient
  /** Les traits d'identité, au format du service : majuscules sans accent ni ligature. Obligatoires avec `verify` quand un `ins` est donné. */
  traits?: {
    birth_name?: string
    /** Les prénoms d'état civil, un par élément, dans l'ordre. */
    first_names?: Array<string>
    sex?: 'M' | 'F'
    birth_date?: string
    /** Le code du lieu de naissance, commune ou pays, cinq caractères. Facultatif. */
    birth_place?: string | null
  }
  /** Avec `verify` : l'INS à vérifier. Sans lui, celui de la fiche du patient. */
  ins?: {
    number?: string
    key?: string
    /** `1.2.250.1.213.1.4.8` pour un NIR, `1.2.250.1.213.1.4.9` pour un NIA. */
    oid?: '1.2.250.1.213.1.4.8' | '1.2.250.1.213.1.4.9'
  }
  /** Mode test seulement : la réponse du double d'INSi. */
  insi?: {
    /** Un scénario d'INSi de `/v1/test-helpers/scenarios` (famille `insi`). */
    scenario?: 'insi_found' | 'insi_history' | 'insi_nia' | 'insi_not_found' | 'insi_multiple' | 'insi_not_verified' | 'insi_fault' | 'insi_batch_pending' | 'insi_batch_one_failed' | 'insi_cps_removed' | 'insi_vitale_changed'
    /** Des réponses SOAP d'INSi, en base64, rendues telles quelles par le double, une par requête, dans l'ordre. Les requêtes suivantes répondent par le scénario. */
    responses?: Array<string>
  }
  /** Comment l'appel au service s'authentifie : `cps` (par défaut), la carte du professionnel du poste ; `certificate_auto`, le certificat logiciel d'un appel que le logiciel lance seul ; `certificate_manual`, celui d'un appel qu'un utilisateur lance sans carte ; `psc`, l'identité Pro Santé Connect du professionnel connecté au tableau de bord, jamais avec une clé d'API. */
  authentication?: InsiAuthentication
  /** Avec `psc` seulement : la situation du praticien (`sit_…`) dont le numéro de facturation part, obligatoire quand il en a plusieurs. */
  practice_situation?: string | PracticeSituation
  /** Par la CPS (`authentication` absent ou `cps`), sans carte Vitale lue : le poste (`ws_…`) où la CPS du professionnel est insérée, dont elle signe l'assertion PS. Il doit être de l'organisation et du mode de la clé, en service et en ligne. Avec `card`, c'est le poste de la carte qui sert. */
  workstation?: string | Workstation
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export interface InvoicesListParams extends ListParams {
  status?: InvoiceStatus
  kind?: InvoiceKind
}

export type InvoicesRetrieveParams = ExpandParams

export interface UsageRetrieveParams extends ExpandParams {
  period?: string
}

export type PingParams = ExpandParams

export type StatusParams = ExpandParams

export interface OnboardingSessionsListParams extends ListParams {
  status?: OnboardingSessionStatus
  practitioner?: string | Practitioner
}

export interface OnboardingSessionsCreateParams {
  /** Où la page renvoie le praticien quand il a fini. Elle y ajoute `onboarding_session=obs_…`. `https` en production. */
  return_url: string
  /** Où la page renvoie le praticien si le lien a expiré : votre serveur y ouvre une autre session et l'y redirige. Sans elle, la page le dit et s'arrête. */
  refresh_url?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type OnboardingSessionsRetrieveParams = ExpandParams

export type OnboardingSessionsExpireParams = Record<string, unknown>

export interface PatientsIdentityParams {
  /** La recherche INSi (`isc_…`) qui a trouvé l'identité du patient : son INS et ses traits deviennent ceux de la fiche. */
  insi_call?: string | InsiCall
  /** Refuse l'identité trouvée par INSi qui diffère de l'identité locale : `insi_call` (`isc_…`) et `reason` (`erroneous`, `incomplete`, `mismatch` ou `other`). Le patient passe sur la liste de travail ; rien de l'identité trouvée n'est intégré. Ne se combine pas avec `insi_call`. */
  refusal?: {
    insi_call?: string | InsiCall
    reason?: string
  }
  /** Les traits de l'identité sanitaire locale qui changent, en majuscules. La créer demande ses cinq traits stricts : `birth_name`, `first_name`, `birth_date`, `sex` et `birth_place` (code INSEE, `99999` pour un lieu inconnu). Le premier prénom doit commencer la liste `first_names`. Une identité récupérée ou qualifiée garde ses traits INSi verrouillés. Les coordonnées `phone`, `email` et `address` se gardent telles que saisies, sans majuscules. `null` retire un trait facultatif. */
  local_traits?: {
    birth_name?: string | null
    first_names?: string | null
    first_name?: string | null
    birth_date?: string | null
    birth_date_fictitious?: boolean
    sex?: 'F' | 'M' | 'I' | null
    birth_place?: string | null
    birth_place_label?: string | null
    used_name?: string | null
    used_first_name?: string | null
    phone?: string | null
    email?: string | null
    address?: string | null
  }
  /** Le justificatif présenté, parmi ceux de la liste de l'organisation (`none` toujours). `vitale_app` est refusé : Ophelix l'indique de lui-même. Jamais choisi d'avance par votre logiciel. */
  document?: IdentityDocument
  /** Valide l'identité avec son justificatif à haut niveau de confiance, en validation manuelle (le réglage par défaut de l'organisation) : une action volontaire de l'utilisateur, jamais cochée d'avance. En validation automatique, le justificatif valide à sa saisie. `false` retire la validation. */
  validated?: boolean
  /** L'attestation de la procédure transitoire des libéraux : l'utilisateur atteste connaître l'identité du patient et sa correspondance aux traits INSi. Qualifie une identité dont INSi a rendu l'INS, sans justificatif. Refusée si l'organisation n'a pas ouvert la procédure. Jamais cochée d'avance. */
  attested?: boolean
  /** L'identité est douteuse : elle reste provisoire, et INSi ne s'appelle plus pour ce patient. */
  doubtful?: boolean
  /** L'identité a un homonyme connu : le praticien redouble d'attention. Le statut n'en change pas, et INSi s'appelle toujours. */
  homonym?: boolean
  /** L'identité est fictive : elle reste provisoire, et INSi ne s'appelle plus pour ce patient. */
  fictitious?: boolean
  /** Repasse l'identité en provisoire pour en corriger les traits stricts : l'INS, ses INS historisés, la validation et l'attestation tombent ; la pièce présentée reste notée. Ne se combine pas avec `insi_call`. */
  provisional?: boolean
}

export type PatientsExportParams = ExpandParams

export type PatientsEraseParams = Record<string, unknown>

export interface PatientsListParams extends ListParams {
  name?: string
  nir?: string
  identity_review?: 'true' | 'false' | '1' | '0'
  birth_date?: string
  last_name?: string
  first_name?: string
  exact?: 'true' | 'false' | '1' | '0'
  ins?: string
}

export interface PatientsCreateParams {
  /** L'identité sanitaire du patient, d'après sa pièce d'identité, en majuscules : ses cinq traits stricts `birth_name`, `first_name`, `birth_date` (`AAAA-MM-JJ`, `birth_date_fictitious` pour une date fictive), `sex` (`F`, `M`, `I`) et `birth_place` (code INSEE, `99999` pour un lieu inconnu), puis `first_names`, que le premier prénom doit commencer, et les traits utilisés `used_name` et `used_first_name`. Jamais préremplis. Les coordonnées `phone`, `email` et `address` se gardent telles que saisies. */
  local_traits?: {
    birth_name?: string | null
    first_names?: string | null
    first_name?: string | null
    birth_date?: string | null
    birth_date_fictitious?: boolean
    sex?: 'F' | 'M' | 'I' | null
    birth_place?: string | null
    birth_place_label?: string | null
    used_name?: string | null
    used_first_name?: string | null
    phone?: string | null
    email?: string | null
    address?: string | null
  }
  /** Le justificatif présenté, parmi ceux de la liste de l'organisation (`none` toujours). `vitale_app` est refusé. Jamais choisi d'avance par votre logiciel. */
  document?: IdentityDocument
  /** Valide l'identité avec son justificatif à haut niveau de confiance, en validation manuelle : une action volontaire de l'utilisateur, jamais cochée d'avance. */
  validated?: boolean
  /** L'attestation de la procédure transitoire des libéraux. Sans INS rendu par INSi, elle ne qualifie rien : elle se donne plutôt à `POST /v1/patients/{id}/identity`, après la récupération. */
  attested?: boolean
  /** L'identité est douteuse : elle reste provisoire, et INSi ne s'appelle pas pour ce patient. */
  doubtful?: boolean
  /** L'identité a un homonyme connu. Le statut n'en change pas. */
  homonym?: boolean
  /** L'identité est fictive : elle reste provisoire, et INSi ne s'appelle pas pour ce patient. */
  fictitious?: boolean
  /** Le nom de l'utilisateur de votre logiciel pour qui la clé agit, tel que vous le connaissez : 100 caractères au plus, jamais de donnée de santé. Le journal d'audit et l'historique de l'identité le gardent à côté de la clé. */
  operator?: string | null
  /** `true` : crée la fiche malgré les fiches proches que `patient_possible_duplicate` a citées, une fois que l'utilisateur les a écartées. */
  create_anyway?: boolean
}

export type PatientsRetrieveParams = ExpandParams

export interface PatientsUpdateParams {
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
  /** La complémentaire gardée sur la fiche du patient. Les champs envoyés s'ajoutent à ceux gardés, `null` en retire un, et `complementary: null` vide la fiche. Un autre `organization` efface tous les champs que la requête ne redonne pas. Facultative quand la requête ne pose que `metadata`. */
  complementary: {
    management?: ComplementaryManagement | null
    /** Le numéro de l'organisme complémentaire. Sans lui, la fiche ne sert pas de support à une facture. */
    organization?: string | null
    /** Le numéro de mutuelle, en gestion unique, quand la fiche ne garde pas le numéro de l'organisme. */
    mutual_number?: string | null
    /** Le numéro d'adhérent, tel que la carte ou l'attestation le porte. Une facture en gestion séparée le refuse au-delà de huit caractères. */
    contract?: string | null
    /** L'identifiant de l'assuré auprès de sa complémentaire, relevé sur une attestation : quinze caractères au plus. La carte ne le porte pas. */
    insured_identifier?: string | null
    /** L'indicateur de traitement, deux chiffres : les services que l'organisme ouvre. */
    processing_indicator?: string | null
    /** Le code de routage du flux vers l'organisme complémentaire. */
    routing_code?: string | null
    /** Le code d'aiguillage du service de tarification complémentaire. */
    pricing_service_routing?: string | null
    /** Le type de convention, deux caractères. */
    convention_type?: string | null
    /** Le critère secondaire de la recherche de convention. */
    secondary_criterion?: string | null
    /** Le début des droits complémentaires, `AAAA-MM-JJ`, quand le praticien le connaît. `null` le retire de la fiche. */
    valid_from?: string | null
    /** La fin des droits complémentaires, `AAAA-MM-JJ`, quand le praticien la connaît. `null` la retire de la fiche. */
    valid_until?: string | null
  }
}

export type PatientsCoveragesParams = ListParams

export interface PaymentsListParams extends ListParams {
  claim?: string | Claim
  practitioner?: string | Practitioner
  remittance?: string | Remittance
  payout?: string | Payout
  matched?: 'true' | 'false'
  type?: PaymentType
  status?: RejectionStatus
}

export type PaymentsRetrieveParams = ExpandParams

export interface PaymentsMatchParams {
  /** La facture que le professionnel reconnaît dans ce retour, `clm_…`. */
  claim: string | Claim
}

export interface TestHelpersPayoutsArrivalParams {
  /** `received` (par défaut), `amount_mismatch` ou `not_received`. */
  scenario?: 'received' | 'amount_mismatch' | 'not_received'
}

export interface PayoutsListParams extends ListParams {
  status?: PayoutStatus
  remittance?: string | Remittance
  practitioner?: string | Practitioner
  payer?: string
  'accounting_date[gte]'?: string
  'accounting_date[lte]'?: string
}

export type PayoutsRetrieveParams = ExpandParams

export interface PayoutsReconcileParams {
  /** Le crédit du relevé qui répond au virement, `btx_…`. Sans lui, le virement est pointé tel quel. */
  bank_transaction?: string | null
}

export type PracticesListParams = ListParams

export type PracticesRetrieveParams = ExpandParams

export interface PractitionersListParams extends ListParams {
  status?: PractitionerStatus
  profession?: string
  fund?: string
  site?: string | Site
}

export interface PractitionersCreateParams {
  /** La carte à lire. En mode test, un scénario de `/v1/test-helpers/scenarios`. */
  card: string
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type PractitionersRetrieveParams = ExpandParams

export interface PractitionersUpdateParams {
  /** L'heure de l'envoi quotidien de ses lots, `HH:MM` à l'heure de Paris. Null reprend celle d'Ophelix, 19:00. Facultative quand la requête ne pose que `metadata`. */
  batch_cutoff: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type PractitionersSuspendParams = Record<string, unknown>

export type PractitionersReactivateParams = Record<string, unknown>

export interface PrescriptionSlipsRetrieveParams extends ExpandParams {
  practitioner?: string | Practitioner
  practice_situation?: string | PracticeSituation
  'created[gte]'?: number
  'created[lte]'?: number
}

export interface TestHelpersPriorAgreementsResponseParams {
  /** `approved`, `refused`, ou `no_answer` : le silence de la caisse jusqu'au bout du délai. */
  scenario: 'approved' | 'refused' | 'no_answer'
}

export interface PriorAgreementsListParams extends ListParams {
  status?: PriorAgreementStatus
  patient?: string | Patient
  quote?: string | Quote
}

export interface PriorAgreementsCreateParams {
  /** Le devis dont la demande porte les soins, `qt_…`. Elle en reprend praticien, patient et lignes. */
  quote?: string | Quote
  /** Sans devis : le praticien qui demande, `prac_…`. */
  practitioner?: string | Practitioner
  /** Sans devis : le patient, `pat_…`. */
  patient?: string | Patient
  /** Sans devis : les actes demandés. */
  lines?: Array<{
    /** La nomenclature de l'acte demandé : `ngap`, `ccam`, `lpp`, `biology` ou `medication`. */
    nomenclature: ClaimLineNomenclature
    /** Le code de l'acte dans sa nomenclature, 16 caractères au plus. */
    code: string
    /** Le nombre d'actes demandés, de 1 à 999. 1 à défaut. */
    quantity?: number
    /** Le coefficient de l'acte, de 0,01 à 9 999,99, arrondi à deux décimales. 1 à défaut. */
    coefficient?: number
  }>
  /** Les soins ne peuvent pas attendre la réponse : la facture porte le code d'urgence dès l'envoi. */
  urgent?: boolean
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type PriorAgreementsRetrieveParams = ExpandParams

export interface PriorAgreementsSendParams {
  /** `paper` : le praticien a posté le formulaire. `online` : le téléservice, joué par le simulateur en mode test, pas encore raccordé en production. */
  channel: PriorAgreementChannel
  /** Sur papier, le jour où la demande est partie. Aujourd'hui par défaut. */
  sent_on?: string
}

export interface PriorAgreementsAnswerParams {
  /** `approved` : la caisse accorde. `refused` : elle refuse. */
  decision: 'approved' | 'refused'
  /** Le jour où la réponse est arrivée. Aujourd'hui par défaut. */
  responded_on?: string
  /** L'identification que porte la réponse, jusqu'à 15 chiffres. */
  identifier?: string
}

export type PriorAgreementsCancelParams = Record<string, unknown>

export interface QuotesListParams extends ListParams {
  status?: QuoteStatus
  patient?: string | Patient
  practitioner?: string | Practitioner
}

export interface QuotesCreateParams {
  /** Le praticien qui propose les soins, `prac_…`. */
  practitioner: string | Practitioner
  /** Le patient, `pat_…`. */
  patient: string | Patient
  insurance_nature?: ClaimInsuranceNature
  /** Sur un devis, le tiers payant sur la part obligatoire reste un choix : il ne suit pas les règles. */
  third_party_amo?: boolean
  /** Sur un devis, le tiers payant sur la part complémentaire est un oui ou un non. */
  third_party_amc?: boolean
  forced_amc_total_cents?: number | null
  coverage?: string | Coverage
  practice_situation?: string | PracticeSituation
  replacement_session?: string | null
  context?: {
    maternity_date?: string
    work_accident_date?: string
    work_accident_number?: string
    work_accident_key?: string
    work_accident_organism?: string
    work_accident_support?: 'at_sheet' | 'attestation' | 'letter' | 'statement'
    military_coverage_amount_cents?: number
    common_law_accident?: boolean
    common_law_accident_date?: string
    care_pathway?: 'excluded' | 'emergency' | 'treating_doctor' | 'new_treating_doctor' | 'substitute' | 'recent_generalist' | 'underserved_area' | 'away_from_home' | 'direct_access' | 'outside_direct_access' | 'referred_by_treating' | 'referred_by_other' | 'not_respected'
    treating_doctor_declared?: 'yes' | 'no' | 'unknown'
    referring_doctor_last_name?: string
    referring_doctor_first_name?: string
    treatment_series?: boolean
    sick_leave_days?: number
    sick_leave_end_date?: string
    free_care_amount_cents?: number
    forced_tables?: Array<string>
    specific_attestation?: 'c2s' | 'leaving_c2s' | 'attack_victim' | null
    forced_amo_service?: {
      code?: string
      valid_from?: string
      valid_until?: string
    } | null
    maternity_end_forced?: boolean | null
    anonymization_context?: 'emergency_contraception' | 'thc_experiment' | 'condoms' | 'sexual_health' | 'fictive_beneficiary' | null
    anonymized?: boolean | null
    rights_proof?: 'none' | 'attestation' | 'social_security_card' | null
    rights_proof_origin?: string | null
    rights_label?: string | null
    prescription_absence?: 'split_payment' | 'prior_agreement' | null
    sncf_doctor?: boolean | null
  }
  complementary?: {
    patient_file?: boolean
    waived?: boolean
    coordinated_third_party?: boolean
    attestation?: {
      issuer?: 'amo' | 'amc'
      mutual_number?: string
      amc_number?: string
      convention_type?: string
      secondary_criterion?: string
      contract?: string
      insured_identifier?: string
      valid_from?: string
      valid_until?: string
    } | null
    reference_date?: 'execution' | 'prescription' | 'invoice' | null
    forced_period?: {
      valid_from?: string | null
      valid_until?: string | null
    } | null
    convention?: string | null
    directory_choice?: number | null
    amc_domain?: string | null
    /** La formule de calcul de la part complémentaire choisie pour toute la facture, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Elle vaut pour chaque prestation qui n'a pas sa propre `amc_formula`. Null : aucune formule pour la facture. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    coverage_response?: {
      reference?: string
      lines?: Array<{
        code: string
        amount_cents: number
      }>
      amount_cents?: number
    } | null
  } | null
  /** Le dernier jour où le patient peut accepter le devis. Par défaut, 90 jours après sa création. */
  valid_until?: string
  /** Les soins proposés, avec les champs d'une ligne de facture. `service_date` est la date prévue, celle du jour par défaut. */
  lines?: Array<{
    nomenclature: ClaimLineNomenclature
    /** Un devis nomme toujours ses soins : seule une facture détermine le code d'une consultation obligatoire de l'enfant. */
    code: string
    service_date?: string
    quantity?: number
    /** Le coefficient de l'acte : six chiffres au plus, dont deux décimales. Une troisième décimale se refuse. */
    coefficient?: number
    modifiers?: Array<string>
    unit_price_cents?: number | null
    prescriber?: {
      /** Le numéro d'identification de facturation du prescripteur : huit chiffres, sa clé à part dans `key`. Il se tait quand la facture le donne d'elle-même (un bénéficiaire fictif dont la table nomme le prescripteur). */
      identifier?: string
      key?: string
      specialty_code?: string
      prescribed_on?: string
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      rpps?: string
      rpps_key?: string
      structure_number?: string
      origin?: 'treating_doctor' | 'correspondent' | 'other_pathway' | 'outside_pathway' | 'adapted_renewal' | 'identical_renewal'
      sncf_doctor?: boolean
    } | null
    /** `true` : l'acte est fait sans ordonnance. La facture part alors avec le numéro de prescripteur fictif réglé sur la situation d'exercice (`fictive_prescriber`), sa clé, et la date de sa plus ancienne prestation pour date de prescription : aucune ligne ne nomme de `prescriber`. Ouvert aux auxiliaires médicaux ; un fournisseur est refusé à la validation, un acte qui demande une prescription aussi. Un médecin ou un chirurgien-dentiste n'a pas à le dire. */
    no_prescription?: boolean | null
    /** Le salarié du praticien qui a exécuté la prestation, quand ce n'est pas lui. Sans objet pour un centre de santé, dont le salarié se dit dans la situation d'exercice. Null : le praticien qui facture. */
    executor?: {
      /** Le numéro d'identification de facturation de l'exécutant : huit chiffres, sa clé à part dans `key`. */
      identifier?: string
      key?: string
      specialty_code?: string
      price_zone_code?: string
      convention_code?: string
      /** Le code de la caisse de rattachement de l'exécutant, trois chiffres. */
      fund_code?: string
      /** Le contrat tarifaire de l'exécutant : `OPTAM`, `OPTAM-ACO` ou `Aucun`. */
      tariff_contract?: 'OPTAM' | 'OPTAM-ACO' | 'Aucun'
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      /** Le RPPS de l'exécutant, dix chiffres, sa clé à part dans `rpps_key`. Sans lui, la facture ne se fait pas. */
      rpps?: string
      rpps_key?: string
      /** Le numéro de la structure de l'exécutant, clé comprise. */
      structure_number?: string
      /** Le praticien que la lecture de la carte de l'exécutant a créé : son numéro de facturation, sa spécialité, sa zone tarifaire, son code conventionnel, son RPPS et sa structure viennent alors de la carte, et l'emportent sur une saisie. La caisse de rattachement et le contrat tarifaire restent à donner. */
      practitioner?: string | Practitioner
      /** La situation de la carte de l'exécutant sous laquelle il a exécuté la prestation. Sans elle, la seule que sa carte porte. */
      practice_situation?: string | PracticeSituation
    } | null
    execution_place?: 'practice' | 'home' | null
    facility_identifier?: string | null
    documentary_extension?: string | null
    mandatory_child_exam?: boolean | null
    /** Le tarif d'une consultation obligatoire de l'enfant, quand le praticien a le choix : `revalued` (revalorisé, sans dépassement) ou `overrun` (non revalorisé, dépassement possible). */
    child_exam_tariff?: 'revalued' | 'overrun' | null
    /** Le praticien est le médecin traitant de l'enfant. */
    child_exam_treating_doctor?: boolean | null
    /** Ce qu'un acte CCAM dit de plus que son code : l'activité, la phase de traitement, le code d'association, et le code de regroupement quand le praticien garde un acte que la base ne connaît pas. */
    ccam?: {
      /** Le code activité, un chiffre. Sans lui, l'activité 1. */
      activity?: string
      /** Le code phase de traitement, un chiffre. Sans lui, la phase 0. */
      phase?: string
      /** Le code d'association de l'acte, quand il est fait avec d'autres. */
      association?: string
      /** Le code de regroupement de l'acte, quand la base ne le donne pas : un acte créé par le praticien. */
      regrouping_code?: string
      /** Le praticien demande le remboursement d'un acte que la base dit remboursable sous conditions. Sans demande, l'acte reste à la charge du patient. */
      exceptional_refund?: boolean
      /** Les dents traitées par un acte dentaire, seize au plus, dans l'ordre où elles partent : une liste sans trou ni doublon. */
      teeth?: Array<string>
      /** Le praticien demande le supplément de charges d'un acte qui le prévoit, fait en cabinet. */
      charge_supplement?: boolean
    } | null
    technical_package?: {
      discipline?: string
      treatment_mode?: string
      device_id?: string
      installation_date?: string
      power?: string
      zone?: string
      exam_number?: string
    } | null
    /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
    prior_agreement?: {
      /** `favorable`, `no_answer` (pas de réponse dans le délai réglementaire), `emergency` (urgence) ou `not_required` (acte non soumis). */
      response?: 'no_answer' | 'favorable' | 'emergency' | 'not_required'
      sent_on?: string
      identifier?: string
    } | null
    /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
    forced_rules?: Array<string> | null
    /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
    forced_amo_amount_cents?: number | null
    /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes : la part complémentaire qu'aucun service ne calcule pour lui. */
    forced_amc_amount_cents?: number | null
    /** La base de remboursement que le praticien impose à un acte CCAM, en centimes : celle d'un acte que la base ne connaît pas, ou qu'il corrige. */
    forced_base_cents?: number | null
    /** Le prix unitaire que le praticien impose à un acte CCAM à la place de celui que la tarification détermine, en centimes. */
    forced_unit_price_cents?: number | null
    /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Null : il n'en choisit pas. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    /** Le taux de remboursement théorique que le praticien impose à la place de celui du référentiel, en pour cent. Sur un acte CCAM dont il outrepasse la règle finale du taux (`forced_rules`), le taux qu'il maintient. */
    forced_rate?: number | null
    /** La majoration de l'acte : `night`, `holiday` (dimanche ou jour férié) ou `emergency`. */
    surcharge?: 'night' | 'holiday' | 'emergency' | null
    /** Le rang de la séance dans la journée, quand elle en compte plusieurs. Sans lui, les actes d'une même date sont ceux d'une même séance, dont la validation contrôle la présentation. */
    care_session?: number | null
    /** Le nombre d'actes identiques, faits le même jour, que la ligne regroupe. */
    grouped_count?: number | null
    /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent : la validation n'admet que les taux en vigueur à la date du déplacement. */
    mileage_reduction_rate?: number | null
    /** La réponse du praticien à la question de l'ALD : l'acte est-il en rapport avec le protocole ? */
    ald_related?: boolean | null
    /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans les mois qui le suivent pour y donner suite. */
    ebd_related?: boolean | null
    /** Le qualificatif de la dépense. */
    expense_qualifier?: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
    /** Le motif médical d'exonération que le praticien donne à la prestation : `exempting_treatment` (traitement exonérant), `newborn_care` (soins prescrits dans les trente premiers jours du nouveau-né), `prevention_care` (dispositif de prévention), ou `none` pour retirer le motif qu'une facture anonymisée pose d'office. */
    exemption_reason?: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
    /** Le médicament délivré, sous le code prestation de la ligne : ce que la vignette et la base de médicaments du logiciel en disent. La quantité de la ligne reste à 1, celle du médicament est ici. */
    medicine?: {
      /** Le code CIP du médicament délivré, sur treize chiffres. */
      cip?: string
      /** Le code CIP du médicament prescrit, quand un autre a été délivré à sa place. */
      prescribed_cip?: string
      /** Le nombre de boîtes délivrées ; pour un médicament déconditionné (`unpacked`), le nombre d'unités. */
      quantity?: number
      /** Le prix public de la boîte, en centimes, tel que la vignette le donne. */
      pack_price_cents?: number
      /** Le tarif ajusté de la boîte, en centimes, quand la base de médicaments en donne un. */
      adjusted_price_cents?: number
      /** Le tarif forfaitaire de responsabilité de la boîte, en centimes, quand le médicament y est soumis. */
      liability_price_cents?: number
      /** Le nombre d'unités d'une boîte, sans lequel un médicament déconditionné n'a pas de prix. */
      units_per_pack?: number
      /** Le médicament peut être substitué. */
      substitutable?: boolean
      /** La place du médicament dans son groupe générique : `not_generic`, `generic`, `reference`, `reference_with_liability_price` ou `generic_with_liability_price`. */
      indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
      /** Le mode de prescription, par son code. */
      prescription_mode?: string
      /** Le libellé du mode de prescription lu sur l'ordonnance, quand le code n'est pas connu : la facture en déduit le mode. */
      prescription_mode_label?: string
      /** Le médicament est délivré à l'unité, hors de sa boîte. */
      unpacked?: boolean
      /** Le nombre de boîtes entamées pour délivrer les unités d'un médicament déconditionné. */
      packs_used?: number
      /** `refused` : le patient refuse la substitution. `emergency` : substitution pour urgence ou avec l'accord du médecin. */
      substitution?: 'refused' | 'emergency'
      /** Le conditionnement de la boîte, dont dépend l'honoraire de dispensation : `standard` ou `large` (grand conditionnement). */
      packaging?: 'standard' | 'large'
      /** Le médicament est de ceux qui ouvrent droit à l'honoraire des médicaments spécifiques. */
      specific?: boolean
      /** Les lots des boîtes délivrées, trente au plus. */
      lots?: Array<{
        /** Le numéro du lot. */
        number?: string
        /** Le nombre de boîtes de ce lot. Une seule quand le numéro de série est donné. */
        quantity?: number
        /** Une boîte au moins de ce lot a été déconditionnée. */
        unpacked?: boolean
        /** Le numéro de série de la boîte, quand la vignette le porte. */
        serial_number?: string
      }>
    } | null
    /** Les produits et prestations de la LPP facturés sous le code prestation de la ligne, dix au plus. */
    lpp?: {
      items?: Array<{
        /** Le code de la LPP, sur sept chiffres. Un article hors LPP délivré sur facture n'en a pas. */
        code?: string
        /** `purchase`, `maintenance`, `rental`, `shipping`, `repair`, `service` ou `delivery`. */
        type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
        /** Le début de la location ou du service, sinon la date de l'achat ou de la délivrance. */
        starts_on?: string
        /** La fin de la location ou du service. */
        ends_on?: string
        /** Le prix public unitaire, toutes taxes comprises, en centimes. */
        public_unit_price_cents?: number
        /** Le tarif unitaire de la LPP à la date de la délivrance, en centimes ; le prix du devis pour un article hors LPP. */
        tariff_cents?: number
        /** Le montant facturé, toutes taxes comprises et remise déduite, en centimes. */
        billed_amount_cents?: number
        /** Le nombre d'unités : pour une location, le nombre de jours, de semaines ou de mois facturés. */
        units?: number
        /** Le prix limite de vente unitaire que la base de la LPP fixe au produit à la date de la délivrance, en centimes. Absent : le produit n'en a pas. */
        sale_limit_cents?: number
      }>
    } | null
    /** Les analyses de biologie facturées sous le code prestation de la ligne, par leur code affiné, cinquante au plus. */
    biology?: {
      codes?: Array<{
        /** Le code affiné de l'analyse, en chiffres. */
        code: string
        /** Le numéro d'ordre de l'analyse dans la journée. */
        order?: number
      }>
    } | null
  }>
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type QuotesRetrieveParams = ExpandParams

export interface QuotesUpdateParams {
  insurance_nature?: ClaimInsuranceNature
  /** Sur un devis, le tiers payant sur la part obligatoire reste un choix : il ne suit pas les règles. */
  third_party_amo?: boolean
  /** Sur un devis, le tiers payant sur la part complémentaire est un oui ou un non. */
  third_party_amc?: boolean
  forced_amc_total_cents?: number | null
  coverage?: string | Coverage
  practice_situation?: string | PracticeSituation
  replacement_session?: string | null
  context?: {
    maternity_date?: string
    work_accident_date?: string
    work_accident_number?: string
    work_accident_key?: string
    work_accident_organism?: string
    work_accident_support?: 'at_sheet' | 'attestation' | 'letter' | 'statement'
    military_coverage_amount_cents?: number
    common_law_accident?: boolean
    common_law_accident_date?: string
    care_pathway?: 'excluded' | 'emergency' | 'treating_doctor' | 'new_treating_doctor' | 'substitute' | 'recent_generalist' | 'underserved_area' | 'away_from_home' | 'direct_access' | 'outside_direct_access' | 'referred_by_treating' | 'referred_by_other' | 'not_respected'
    treating_doctor_declared?: 'yes' | 'no' | 'unknown'
    referring_doctor_last_name?: string
    referring_doctor_first_name?: string
    treatment_series?: boolean
    sick_leave_days?: number
    sick_leave_end_date?: string
    free_care_amount_cents?: number
    forced_tables?: Array<string>
    specific_attestation?: 'c2s' | 'leaving_c2s' | 'attack_victim' | null
    forced_amo_service?: {
      code?: string
      valid_from?: string
      valid_until?: string
    } | null
    maternity_end_forced?: boolean | null
    anonymization_context?: 'emergency_contraception' | 'thc_experiment' | 'condoms' | 'sexual_health' | 'fictive_beneficiary' | null
    anonymized?: boolean | null
    rights_proof?: 'none' | 'attestation' | 'social_security_card' | null
    rights_proof_origin?: string | null
    rights_label?: string | null
    prescription_absence?: 'split_payment' | 'prior_agreement' | null
    sncf_doctor?: boolean | null
  }
  complementary?: {
    patient_file?: boolean
    waived?: boolean
    coordinated_third_party?: boolean
    attestation?: {
      issuer?: 'amo' | 'amc'
      mutual_number?: string
      amc_number?: string
      convention_type?: string
      secondary_criterion?: string
      contract?: string
      insured_identifier?: string
      valid_from?: string
      valid_until?: string
    } | null
    reference_date?: 'execution' | 'prescription' | 'invoice' | null
    forced_period?: {
      valid_from?: string | null
      valid_until?: string | null
    } | null
    convention?: string | null
    directory_choice?: number | null
    amc_domain?: string | null
    /** La formule de calcul de la part complémentaire choisie pour toute la facture, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Elle vaut pour chaque prestation qui n'a pas sa propre `amc_formula`. Null : aucune formule pour la facture. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    coverage_response?: {
      reference?: string
      lines?: Array<{
        code: string
        amount_cents: number
      }>
      amount_cents?: number
    } | null
  } | null
  /** Le dernier jour où le patient peut accepter le devis. Par défaut, 90 jours après sa création. */
  valid_until?: string
  /** Les soins proposés, avec les champs d'une ligne de facture. `service_date` est la date prévue, celle du jour par défaut. */
  lines?: Array<{
    nomenclature: ClaimLineNomenclature
    /** Un devis nomme toujours ses soins : seule une facture détermine le code d'une consultation obligatoire de l'enfant. */
    code: string
    service_date?: string
    quantity?: number
    /** Le coefficient de l'acte : six chiffres au plus, dont deux décimales. Une troisième décimale se refuse. */
    coefficient?: number
    modifiers?: Array<string>
    unit_price_cents?: number | null
    prescriber?: {
      /** Le numéro d'identification de facturation du prescripteur : huit chiffres, sa clé à part dans `key`. Il se tait quand la facture le donne d'elle-même (un bénéficiaire fictif dont la table nomme le prescripteur). */
      identifier?: string
      key?: string
      specialty_code?: string
      prescribed_on?: string
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      rpps?: string
      rpps_key?: string
      structure_number?: string
      origin?: 'treating_doctor' | 'correspondent' | 'other_pathway' | 'outside_pathway' | 'adapted_renewal' | 'identical_renewal'
      sncf_doctor?: boolean
    } | null
    /** `true` : l'acte est fait sans ordonnance. La facture part alors avec le numéro de prescripteur fictif réglé sur la situation d'exercice (`fictive_prescriber`), sa clé, et la date de sa plus ancienne prestation pour date de prescription : aucune ligne ne nomme de `prescriber`. Ouvert aux auxiliaires médicaux ; un fournisseur est refusé à la validation, un acte qui demande une prescription aussi. Un médecin ou un chirurgien-dentiste n'a pas à le dire. */
    no_prescription?: boolean | null
    /** Le salarié du praticien qui a exécuté la prestation, quand ce n'est pas lui. Sans objet pour un centre de santé, dont le salarié se dit dans la situation d'exercice. Null : le praticien qui facture. */
    executor?: {
      /** Le numéro d'identification de facturation de l'exécutant : huit chiffres, sa clé à part dans `key`. */
      identifier?: string
      key?: string
      specialty_code?: string
      price_zone_code?: string
      convention_code?: string
      /** Le code de la caisse de rattachement de l'exécutant, trois chiffres. */
      fund_code?: string
      /** Le contrat tarifaire de l'exécutant : `OPTAM`, `OPTAM-ACO` ou `Aucun`. */
      tariff_contract?: 'OPTAM' | 'OPTAM-ACO' | 'Aucun'
      exercise_condition?: 'liberal' | 'salaried' | 'volunteer'
      /** Le RPPS de l'exécutant, dix chiffres, sa clé à part dans `rpps_key`. Sans lui, la facture ne se fait pas. */
      rpps?: string
      rpps_key?: string
      /** Le numéro de la structure de l'exécutant, clé comprise. */
      structure_number?: string
      /** Le praticien que la lecture de la carte de l'exécutant a créé : son numéro de facturation, sa spécialité, sa zone tarifaire, son code conventionnel, son RPPS et sa structure viennent alors de la carte, et l'emportent sur une saisie. La caisse de rattachement et le contrat tarifaire restent à donner. */
      practitioner?: string | Practitioner
      /** La situation de la carte de l'exécutant sous laquelle il a exécuté la prestation. Sans elle, la seule que sa carte porte. */
      practice_situation?: string | PracticeSituation
    } | null
    execution_place?: 'practice' | 'home' | null
    facility_identifier?: string | null
    documentary_extension?: string | null
    mandatory_child_exam?: boolean | null
    /** Le tarif d'une consultation obligatoire de l'enfant, quand le praticien a le choix : `revalued` (revalorisé, sans dépassement) ou `overrun` (non revalorisé, dépassement possible). */
    child_exam_tariff?: 'revalued' | 'overrun' | null
    /** Le praticien est le médecin traitant de l'enfant. */
    child_exam_treating_doctor?: boolean | null
    /** Ce qu'un acte CCAM dit de plus que son code : l'activité, la phase de traitement, le code d'association, et le code de regroupement quand le praticien garde un acte que la base ne connaît pas. */
    ccam?: {
      /** Le code activité, un chiffre. Sans lui, l'activité 1. */
      activity?: string
      /** Le code phase de traitement, un chiffre. Sans lui, la phase 0. */
      phase?: string
      /** Le code d'association de l'acte, quand il est fait avec d'autres. */
      association?: string
      /** Le code de regroupement de l'acte, quand la base ne le donne pas : un acte créé par le praticien. */
      regrouping_code?: string
      /** Le praticien demande le remboursement d'un acte que la base dit remboursable sous conditions. Sans demande, l'acte reste à la charge du patient. */
      exceptional_refund?: boolean
      /** Les dents traitées par un acte dentaire, seize au plus, dans l'ordre où elles partent : une liste sans trou ni doublon. */
      teeth?: Array<string>
      /** Le praticien demande le supplément de charges d'un acte qui le prévoit, fait en cabinet. */
      charge_supplement?: boolean
    } | null
    technical_package?: {
      discipline?: string
      treatment_mode?: string
      device_id?: string
      installation_date?: string
      power?: string
      zone?: string
      exam_number?: string
    } | null
    /** L'entente préalable de l'acte : la réponse de la caisse, la date d'envoi de la demande, son identification. */
    prior_agreement?: {
      /** `favorable`, `no_answer` (pas de réponse dans le délai réglementaire), `emergency` (urgence) ou `not_required` (acte non soumis). */
      response?: 'no_answer' | 'favorable' | 'emergency' | 'not_required'
      sent_on?: string
      identifier?: string
    } | null
    /** Les contrôles que le praticien outrepasse sur cette ligne, par l'identifiant de règle que rend la validation. */
    forced_rules?: Array<string> | null
    /** Le montant remboursable par l'assurance maladie obligatoire que le praticien impose, en centimes. */
    forced_amo_amount_cents?: number | null
    /** Le montant remboursable par l'organisme complémentaire que le praticien saisit pour la prestation, en centimes : la part complémentaire qu'aucun service ne calcule pour lui. */
    forced_amc_amount_cents?: number | null
    /** La base de remboursement que le praticien impose à un acte CCAM, en centimes : celle d'un acte que la base ne connaît pas, ou qu'il corrige. */
    forced_base_cents?: number | null
    /** Le prix unitaire que le praticien impose à un acte CCAM à la place de celui que la tarification détermine, en centimes. */
    forced_unit_price_cents?: number | null
    /** La formule de calcul de la part complémentaire que le praticien choisit pour la prestation, parmi celles que `amc_pricing.formulas` propose, et la valeur de ses paramètres. Null : il n'en choisit pas. */
    amc_formula?: {
      /** Le numéro de la formule, tel que `amc_pricing.formulas` le donne. */
      number?: string
      parameters?: Array<{
        /** Le numéro du paramètre dans la formule. */
        id: number
        /** Sa valeur : des centimes pour un montant, un pourcentage pour un taux, à deux décimales au plus (`0.5` pour un demi pour cent). */
        value: number
      }>
    } | null
    /** Le taux de remboursement théorique que le praticien impose à la place de celui du référentiel, en pour cent. Sur un acte CCAM dont il outrepasse la règle finale du taux (`forced_rules`), le taux qu'il maintient. */
    forced_rate?: number | null
    /** La majoration de l'acte : `night`, `holiday` (dimanche ou jour férié) ou `emergency`. */
    surcharge?: 'night' | 'holiday' | 'emergency' | null
    /** Le rang de la séance dans la journée, quand elle en compte plusieurs. Sans lui, les actes d'une même date sont ceux d'une même séance, dont la validation contrôle la présentation. */
    care_session?: number | null
    /** Le nombre d'actes identiques, faits le même jour, que la ligne regroupe. */
    grouped_count?: number | null
    /** Le taux d'abattement d'une indemnité kilométrique de l'infirmier, en pour cent : la validation n'admet que les taux en vigueur à la date du déplacement. */
    mileage_reduction_rate?: number | null
    /** La réponse du praticien à la question de l'ALD : l'acte est-il en rapport avec le protocole ? */
    ald_related?: boolean | null
    /** Le soin est en lien avec un examen bucco-dentaire de prévention : fait pendant l'examen, ou dans les mois qui le suivent pour y donner suite. */
    ebd_related?: boolean | null
    /** Le qualificatif de la dépense. */
    expense_qualifier?: 'authorized_overrun' | 'authorized_overrun_direct_agreement' | 'direct_agreement' | 'patient_request' | 'unprescribed_travel' | 'free' | 'free_care_agreement' | 'not_reimbursed' | null
    /** Le motif médical d'exonération que le praticien donne à la prestation : `exempting_treatment` (traitement exonérant), `newborn_care` (soins prescrits dans les trente premiers jours du nouveau-né), `prevention_care` (dispositif de prévention), ou `none` pour retirer le motif qu'une facture anonymisée pose d'office. */
    exemption_reason?: 'exempting_treatment' | 'newborn_care' | 'prevention_care' | 'none' | null
    /** Le médicament délivré, sous le code prestation de la ligne : ce que la vignette et la base de médicaments du logiciel en disent. La quantité de la ligne reste à 1, celle du médicament est ici. */
    medicine?: {
      /** Le code CIP du médicament délivré, sur treize chiffres. */
      cip?: string
      /** Le code CIP du médicament prescrit, quand un autre a été délivré à sa place. */
      prescribed_cip?: string
      /** Le nombre de boîtes délivrées ; pour un médicament déconditionné (`unpacked`), le nombre d'unités. */
      quantity?: number
      /** Le prix public de la boîte, en centimes, tel que la vignette le donne. */
      pack_price_cents?: number
      /** Le tarif ajusté de la boîte, en centimes, quand la base de médicaments en donne un. */
      adjusted_price_cents?: number
      /** Le tarif forfaitaire de responsabilité de la boîte, en centimes, quand le médicament y est soumis. */
      liability_price_cents?: number
      /** Le nombre d'unités d'une boîte, sans lequel un médicament déconditionné n'a pas de prix. */
      units_per_pack?: number
      /** Le médicament peut être substitué. */
      substitutable?: boolean
      /** La place du médicament dans son groupe générique : `not_generic`, `generic`, `reference`, `reference_with_liability_price` ou `generic_with_liability_price`. */
      indicator?: 'not_generic' | 'generic' | 'reference' | 'reference_with_liability_price' | 'generic_with_liability_price'
      /** Le mode de prescription, par son code. */
      prescription_mode?: string
      /** Le libellé du mode de prescription lu sur l'ordonnance, quand le code n'est pas connu : la facture en déduit le mode. */
      prescription_mode_label?: string
      /** Le médicament est délivré à l'unité, hors de sa boîte. */
      unpacked?: boolean
      /** Le nombre de boîtes entamées pour délivrer les unités d'un médicament déconditionné. */
      packs_used?: number
      /** `refused` : le patient refuse la substitution. `emergency` : substitution pour urgence ou avec l'accord du médecin. */
      substitution?: 'refused' | 'emergency'
      /** Le conditionnement de la boîte, dont dépend l'honoraire de dispensation : `standard` ou `large` (grand conditionnement). */
      packaging?: 'standard' | 'large'
      /** Le médicament est de ceux qui ouvrent droit à l'honoraire des médicaments spécifiques. */
      specific?: boolean
      /** Les lots des boîtes délivrées, trente au plus. */
      lots?: Array<{
        /** Le numéro du lot. */
        number?: string
        /** Le nombre de boîtes de ce lot. Une seule quand le numéro de série est donné. */
        quantity?: number
        /** Une boîte au moins de ce lot a été déconditionnée. */
        unpacked?: boolean
        /** Le numéro de série de la boîte, quand la vignette le porte. */
        serial_number?: string
      }>
    } | null
    /** Les produits et prestations de la LPP facturés sous le code prestation de la ligne, dix au plus. */
    lpp?: {
      items?: Array<{
        /** Le code de la LPP, sur sept chiffres. Un article hors LPP délivré sur facture n'en a pas. */
        code?: string
        /** `purchase`, `maintenance`, `rental`, `shipping`, `repair`, `service` ou `delivery`. */
        type?: 'purchase' | 'maintenance' | 'rental' | 'shipping' | 'repair' | 'service' | 'delivery'
        /** Le début de la location ou du service, sinon la date de l'achat ou de la délivrance. */
        starts_on?: string
        /** La fin de la location ou du service. */
        ends_on?: string
        /** Le prix public unitaire, toutes taxes comprises, en centimes. */
        public_unit_price_cents?: number
        /** Le tarif unitaire de la LPP à la date de la délivrance, en centimes ; le prix du devis pour un article hors LPP. */
        tariff_cents?: number
        /** Le montant facturé, toutes taxes comprises et remise déduite, en centimes. */
        billed_amount_cents?: number
        /** Le nombre d'unités : pour une location, le nombre de jours, de semaines ou de mois facturés. */
        units?: number
        /** Le prix limite de vente unitaire que la base de la LPP fixe au produit à la date de la délivrance, en centimes. Absent : le produit n'en a pas. */
        sale_limit_cents?: number
      }>
    } | null
    /** Les analyses de biologie facturées sous le code prestation de la ligne, par leur code affiné, cinquante au plus. */
    biology?: {
      codes?: Array<{
        /** Le code affiné de l'analyse, en chiffres. */
        code: string
        /** Le numéro d'ordre de l'analyse dans la journée. */
        order?: number
      }>
    } | null
  }>
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type QuotesFinalizeParams = Record<string, unknown>

export type QuotesAcceptParams = Record<string, unknown>

export type QuotesDeclineParams = Record<string, unknown>

export type QuotesCancelParams = Record<string, unknown>

export interface QuotesInvoiceParams {
  /** La date des soins, qui remplace la date prévue sur chaque ligne. Aujourd'hui par défaut. */
  service_date?: string
  /** La lecture de droits à retenir, `cov_…`. Par défaut, la dernière du patient. */
  coverage?: string | Coverage
}

export interface RejectionsListParams extends ListParams {
  claim?: string | Claim
  practitioner?: string | Practitioner
  remittance?: string | Remittance
  payout?: string | Payout
  matched?: 'true' | 'false'
  type?: PaymentType
  status?: RejectionStatus
}

export type RejectionsRetrieveParams = ExpandParams

export interface RejectionsMatchParams {
  /** La facture que le professionnel reconnaît dans ce retour, `clm_…`. */
  claim: string | Claim
}

export interface RemittancesListParams extends ListParams {
  with_discrepancies?: 'true' | 'false'
}

export type RemittancesRetrieveParams = ExpandParams

export interface ReplacementSessionsListParams extends ListParams {
  status?: ReplacementSessionStatus
  holder?: string
  replacement?: string
}

export interface ReplacementSessionsCreateParams {
  /** Le praticien titulaire qui se fait remplacer, `prac_…`. Sa carte a été lue : ses situations en viennent. */
  holder: string
  /** Le praticien remplaçant, `prac_…`, quand sa carte a été lue : son identifiant national en vient. Sinon, saisissez `replacement_identifier`. */
  replacement?: string
  /** Le type de l'identifiant national saisi : `rpps` ou `adeli`. */
  replacement_identifier_type?: 'rpps' | 'adeli'
  /** L'identifiant national du remplaçant, saisi avec sa clé : onze chiffres pour un RPPS, neuf pour un ADELI. Une clé qui ne correspond pas au numéro est refusée, jamais corrigée. */
  replacement_identifier?: string
  /** Le rythme du remplacement, mémorisé pour le titulaire : il informe, il n'ouvre ni ne clôt la session. Null pour l'effacer. */
  schedule?: {
    /** Les périodes du remplacement : un congé, des vacances. Cinquante au plus. */
    periods?: Array<{
      /** Le premier jour de la période. */
      starts_on: string
      /** Le dernier jour de la période, compris. */
      ends_on: string
    }>
    /** Les jours d'un remplacement régulier, de 1 (lundi) à 7 (dimanche). */
    weekdays?: Array<number>
  } | null
  /** La CPS de qui agit, lue maintenant : en mode test, un scénario de `/v1/test-helpers/scenarios` ; sinon `ws_…/lecteur`, la carte dans un lecteur d'un poste. Seul le titulaire prépare, modifie, clôt et supprime : toute autre carte, celle du remplaçant comprise, est refusée. */
  card: string
  /** Le praticien qui agit, `prac_…`. Facultatif : la carte fait la preuve. Donné, ce doit être le titulaire. */
  acting_practitioner?: string
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type ReplacementSessionsRetrieveParams = ExpandParams

export interface ReplacementSessionsUpdateParams {
  /** Le rythme du remplacement, mémorisé pour le titulaire : il informe, il n'ouvre ni ne clôt la session. Null pour l'effacer. */
  schedule?: {
    /** Les périodes du remplacement : un congé, des vacances. Cinquante au plus. */
    periods?: Array<{
      /** Le premier jour de la période. */
      starts_on: string
      /** Le dernier jour de la période, compris. */
      ends_on: string
    }>
    /** Les jours d'un remplacement régulier, de 1 (lundi) à 7 (dimanche). */
    weekdays?: Array<number>
  } | null
  /** La CPS de qui agit, lue maintenant : en mode test, un scénario de `/v1/test-helpers/scenarios` ; sinon `ws_…/lecteur`, la carte dans un lecteur d'un poste. Seul le titulaire prépare, modifie, clôt et supprime : toute autre carte, celle du remplaçant comprise, est refusée. */
  card: string
  /** Le praticien qui agit, `prac_…`. Facultatif : la carte fait la preuve. Donné, ce doit être le titulaire. */
  acting_practitioner?: string
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export interface ReplacementSessionsCloseParams {
  /** Vrai pour supprimer ce qui a été mémorisé pour le remplacement, l'identifiant déclaré du remplaçant et son rythme : la session ne se rouvrira plus. Faux par défaut : elle reste prête pour un remplacement ultérieur. */
  purge?: boolean
  /** La CPS de qui agit, lue maintenant : en mode test, un scénario de `/v1/test-helpers/scenarios` ; sinon `ws_…/lecteur`, la carte dans un lecteur d'un poste. Seul le titulaire prépare, modifie, clôt et supprime : toute autre carte, celle du remplaçant comprise, est refusée. */
  card: string
  /** Le praticien qui agit, `prac_…`. Facultatif : la carte fait la preuve. Donné, ce doit être le titulaire. */
  acting_practitioner?: string
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export interface ScreeningEnvelopesListParams extends ListParams {
  direction?: ScreeningEnvelopeDirection
  status?: ScreeningEnvelopeStatus
  claim?: string | Claim
}

export interface ScreeningEnvelopesCreateParams {
  /** La rétinographie télétransmise (AMY 6,7) de l'orthoptiste, sécurisée en SESAM-Vitale ou en mode dégradé. */
  claim: string | Claim
  /** L'adresse MSSanté de l'ophtalmologiste lecteur. */
  recipient: string
  /** Les quatre clichés des yeux, JPEG ou PNG en base64. */
  images: Array<{
    /** Le type du cliché : `image/jpeg` ou `image/png`. */
    media_type: 'image/jpeg' | 'image/png'
    /** Le cliché, encodé en base 64. Un fichier vide ou trop lourd est refusé. */
    data: string
  }>
  /** Le médecin prescripteur, à qui l'ophtalmologiste adressera son compte rendu de lecture : son nom au moins. */
  prescriber: {
    address?: {
      /** L'adresse du médecin prescripteur : numéro et voie. */
      line?: string | null
      /** Le code postal du médecin prescripteur. */
      postal_code?: string | null
      /** La commune du médecin prescripteur. */
      city?: string | null
    } | null
    /** Le téléphone du médecin prescripteur. */
    phone?: string | null
    /** L'adresse électronique du médecin prescripteur. */
    email?: string | null
    /** Le nom du médecin prescripteur. Obligatoire. */
    last_name: string
    /** Le prénom du médecin prescripteur. */
    first_name?: string | null
    /** Le RPPS du médecin prescripteur, onze chiffres, la clé comprise. */
    rpps?: string | null
  }
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
  /** Les coordonnées du patient : adresse, téléphone, courriel. Ses nom, prénom et date de naissance viennent de la facture. */
  patient_contact?: {
    address?: {
      /** L'adresse du patient : numéro et voie. */
      line?: string | null
      /** Le code postal du patient. */
      postal_code?: string | null
      /** La commune du patient. */
      city?: string | null
    } | null
    /** Le téléphone du patient. */
    phone?: string | null
    /** L'adresse électronique du patient. */
    email?: string | null
  } | null
  /** Les données cliniques d'orientation numérisées, quand le prescripteur en a fourni : PDF, JPEG ou PNG en base64. */
  clinical_data?: {
    /** Le type du fichier des données cliniques : `application/pdf`, `image/jpeg` ou `image/png`. Obligatoire avec `clinical_data`. */
    media_type?: 'application/pdf' | 'image/jpeg' | 'image/png'
    /** Le fichier des données cliniques, encodé en base 64. Obligatoire avec `clinical_data` ; un fichier vide ou trop lourd est refusé. */
    data?: string
  } | null
  /** Le compte rendu d'intervention de l'orthoptiste (commentaire général), facultatif. */
  report?: string | null
}

export type ScreeningEnvelopesRetrieveParams = ExpandParams

export interface ScreeningEnvelopesContentsParams extends ExpandParams {
  adr_answered?: 'true' | 'false' | '1' | '0'
}

export interface ScreeningEnvelopesRightsParams {
  /** La date des soins de la lecture, sur laquelle ADRi juge les droits. Obligatoire, jamais une date par défaut. */
  reference_date: string
  /** Mode test seulement : la réponse du double d'ADRi. */
  adri?: {
    /** Un scénario d'ADRi de `/v1/test-helpers/scenarios` (famille `adri`). */
    scenario?: 'adri_open' | 'adri_ald' | 'adri_ald_2' | 'adri_full_cover' | 'adri_maternity' | 'adri_local_regime' | 'adri_agricultural_local_regime' | 'adri_other_organism' | 'adri_c2s' | 'adri_leaving_c2s' | 'adri_state_medical_aid' | 'adri_c2s_by_amc' | 'adri_solidarity_fund' | 'adri_work_accidents' | 'adri_no_amo_rights' | 'adri_unknown_service' | 'adri_unknown_ald' | 'adri_separate_management' | 'adri_fault' | 'adri_opposed' | 'adri_cps_removed'
    /** Une réponse SOAP d'ADRi, en base64, rendue telle quelle par le double. */
    response?: string
  }
}

export interface ScreeningEnvelopesImportParams {
  /** La pièce jointe reçue, `IHE_XDM.zip`, en base64. */
  archive: string
  /** L'ophtalmologiste qui lit les clichés. Facultatif. */
  practitioner?: string | null
}

export type ScreeningEnvelopesSendParams = Record<string, unknown>

export interface ScreeningEnvelopesReadingClaimParams {
  /** La facture de la lecture différée (BGQP140) de l'ophtalmologiste. Sans elle, Ophelix prépare la feuille brouillon de la lecture d'après le fichier des données administratives, et la rattache. */
  claim?: string | Claim
  /** Sans `claim` : l'ophtalmologiste qui facture, quand l'enveloppe n'en nomme pas. */
  practitioner?: string | Practitioner
  /** Sans `claim` : le prix de l'acte de lecture, en centimes, quand le référentiel CCAM chargé ne le donne pas. */
  unit_price_cents?: number
}

export interface TestHelpersScreeningEnvelopesDeliveryParams {
  /** `mssante_acknowledged` : l'accusé de réception de l'ophtalmologiste. `mssante_undelivered` : l'avis de non-remise. `mssante_received` : un ophtalmologiste de l'organisation la reçoit, puis l'accusé revient. */
  scenario: 'mssante_acknowledged' | 'mssante_undelivered' | 'mssante_received'
  /** Avec `mssante_received` : l'ophtalmologiste de l'organisation qui reçoit l'enveloppe. */
  practitioner?: string | Practitioner
}

export interface ScreeningFilesReadParams {
  /** Le fichier des données administratives, en XML, tel que l'enveloppe du volet CRRTN le porte. */
  contents: string
  /** Vrai quand le téléservice ADR a rendu les droits du bénéficiaire : l'identification et la complémentaire viennent alors de sa réponse. Faux par défaut. */
  adr_answered?: boolean
}

export interface SitesListParams extends ListParams {
  archived?: 'true' | 'false' | '1' | '0'
}

export interface SitesCreateParams {
  /** Le nom affiché du site. */
  name: string
  structure_identifier_type?: StructureIdentifierType | null
  /** Le numéro de structure tel que les cartes CPS de ce site le portent, clé comprise pour un FINESS. Null : un site sans numéro, dont les situations se rangent à la main. */
  structure_identifier?: string | null
  address_line?: string | null
  postal_code?: string | null
  city?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export interface SitesOverviewParams extends ExpandParams {
  'created[gte]'?: number
  'created[lte]'?: number
}

export type SitesRetrieveParams = ExpandParams

export interface SitesUpdateParams {
  /** Le nom affiché du site. */
  name: string
  structure_identifier_type?: StructureIdentifierType | null
  /** Le numéro de structure tel que les cartes CPS de ce site le portent, clé comprise pour un FINESS. Null : un site sans numéro, dont les situations se rangent à la main. */
  structure_identifier?: string | null
  address_line?: string | null
  postal_code?: string | null
  city?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type SitesArchiveParams = Record<string, unknown>

export interface PractitionersSituationsSiteParams {
  /** Le site, `site_…`, ou null pour retirer la situation de son site. */
  site: string | null
}

export interface TestHelpersSupportingDocumentBatchesReturnParams {
  /** `scor_file_rejected`, `scor_message_rejected`, `scor_provisional`, `scor_unanswered` ou `scor_resend`. */
  scenario: 'scor_file_rejected' | 'scor_message_rejected' | 'scor_provisional' | 'scor_unanswered' | 'scor_resend'
}

export interface TestHelpersSupportingDocumentBatchesAcknowledgmentParams {
  /** `scor_positive` ou `scor_negative`. */
  scenario: 'scor_positive' | 'scor_negative'
  /** Le code d'un accusé négatif : `5100` refuse l'entête du lot (par défaut), `5999` refuse des dossiers. */
  code?: '5100' | '5999'
  /** Avec `5999`, les dossiers refusés, par leur numéro dans le lot : le premier par défaut. */
  dossiers?: Array<number>
}

export type SupportingDocumentBatchesListParams = ListParams

export type SupportingDocumentBatchesRetrieveParams = ExpandParams

export type SupportingDocumentBatchesHandleManuallyParams = Record<string, unknown>

export type SupportingDocumentDiscsListParams = ListParams

export interface SupportingDocumentDiscsCreateParams {
  /** Le praticien dont les lots se gravent, `prac_…`. */
  practitioner: string | Practitioner
  /** Sa situation d'exercice, `psit_…` : un disque porte un seul numéro de facturation. Utile seulement quand ses lots en attente en ont plusieurs. */
  practice_situation?: string | PracticeSituation
  /** Les lots à graver, `sdb_…`, gardés pour le disque. Sans eux, tous ceux qui attendent. */
  batches?: Array<string>
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type SupportingDocumentDiscsRetrieveParams = ExpandParams

export type SupportingDocumentDiscsFileParams = ExpandParams

export interface SupportingDocumentDiscsTransmitParams {
  /** `AAAA-MM-JJ`, à l'heure de Paris, aujourd'hui au plus tard : aujourd'hui sans lui. La conservation court à partir de ce jour. */
  transmitted_on?: string
}

export interface SupportingDocumentsListParams extends ListParams {
  status?: SupportingDocumentStatus
  claim?: string | Claim
  batch?: string | Batch
}

export interface SupportingDocumentsCreateParams {
  /** Le fichier, encodé en base 64 : PDF (1.4 au plus, un seul calque), JPEG ou PNG. Ou `pages`. */
  contents?: string
  /** Une image par page, encodées en base 64, dans l'ordre : elles forment un seul PDF. */
  pages?: Array<string>
  /** Le nom du fichier déposé. */
  file_name?: string
  /** La nature de la pièce. */
  nature?: SupportingDocumentNature
  /** Les feuilles qu'elle justifie, `clm_…`, la porteuse d'abord. */
  claims?: Array<string>
  /** Le numéro de facturation du prescripteur d'une ordonnance, neuf caractères. */
  prescriber?: string | null
  /** La date de la prescription, `AAAA-MM-JJ`. */
  prescribed_on?: string | null
  /** La définition de la numérisation d'une image, en points par pouce : 200 d'office, 150 au moins. La baisser allège une pièce trop lourde. Sans effet sur un PDF déposé. */
  resolution?: number
  /** Abandonner la numérisation et adresser la pièce sur papier : elle se garde sans contrôle de taille ni de qualité, à l'état `paper`, et ses factures la citent sur papier. */
  send_on_paper?: boolean
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type SupportingDocumentsRetrieveParams = ExpandParams

export interface SupportingDocumentsUpdateParams {
  /** La nature de la pièce. Une pièce jointe garde la sienne : pour en changer, retirez-la et déposez-la à nouveau. */
  nature?: SupportingDocumentNature
  /** Le numéro de facturation du prescripteur d'une ordonnance, neuf caractères. */
  prescriber?: string | null
  /** La date de la prescription, `AAAA-MM-JJ`. */
  prescribed_on?: string | null
  /** Le nom du fichier déposé. `null` l'efface. */
  file_name?: string | null
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export interface SupportingDocumentsDeleteParams {
  /** La confirmation du praticien, que votre logiciel lui a demandée : `true`. Sans elle, rien ne se retire. */
  confirmed: boolean
}

export type SupportingDocumentsFileParams = ExpandParams

export interface SupportingDocumentsAttachParams {
  /** Les feuilles, `clm_…`. La première porte la pièce ; les suivantes la citeront une fois accusée. */
  claims: Array<string>
}

export type SupportingDocumentsSendOnPaperParams = Record<string, unknown>

export type TestHelpersScenariosParams = ExpandParams

export interface TestHelpersReadCardParams {
  card_type: 'vitale' | 'cps'
  scenario: string
}

export interface TestHelpersFeedParams extends ExpandParams {
  events_after?: string | null
  requests_after?: string | null
}

export type TreatingDoctorDeclarationsRetrieveParams = ExpandParams

export interface TreatingDoctorDeclarationsCreateParams {
  /** La carte Vitale lue. Une déclaration ne part que d'elle, ou de l'appli carte Vitale : jamais d'un bénéficiaire saisi ni d'un patient absent de la carte. En mode test, un scénario de `/v1/test-helpers/scenarios`. */
  card?: string
  /** Le contexte de l'appli carte Vitale du patient, `vac_…`, à la place de `card`. Il doit être encore valable : périmé ou détruit, la déclaration ne part pas et l'appli s'authentifie de nouveau. */
  vitale_app_context?: string | VitaleAppContext
  /** Le rang, sur la carte ou dans le contexte de l'appli, du bénéficiaire qui déclare. Obligatoire quand il y en a plusieurs : aucun n'est choisi par défaut. */
  beneficiary_rank?: number
  /** Le patient choisi, s'il l'a été avant la lecture : la carte du lecteur, ou le contexte de l'appli, doit le porter au rang choisi, sinon `card_mismatch` et rien ne part. */
  patient?: string | Patient
  /** L'identité part de la carte, telle quelle : rien ne se saisit. */
  beneficiary?: string
  regime_code?: string
  fund_code?: string
  center_code?: string
  /** `true` : le praticien a confirmé avoir informé le patient. Un geste à lui, jamais une valeur par défaut. */
  patient_informed: 'yes' | 'on' | '1' | '1' | 'true' | 'true'
  /** `true` : le praticien a confirmé accepter d'être le médecin traitant du patient. Un geste à lui, distinct du précédent. */
  practitioner_accepted: 'yes' | 'on' | '1' | '1' | 'true' | 'true'
  /** Mode test seulement : la réponse du double de DMTi. */
  dmti?: {
    /** Un scénario de DMTi de `/v1/test-helpers/scenarios` (famille `dmti`). */
    scenario?: 'dmti_accepted' | 'dmti_already_declared' | 'dmti_unknown_insured' | 'dmti_cps_removed' | 'dmti_vitale_swapped'
    /** Une réponse SOAP de DMTi, en base64, rendue telle quelle par le double. */
    response?: string
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export type TreatingDoctorLookupsRetrieveParams = ExpandParams

export interface TreatingDoctorLookupsCreateParams {
  /** La carte Vitale lue, d'où part la consultation. En mode test, un scénario de `/v1/test-helpers/scenarios`. Sans elle, un patient connu ou un bénéficiaire saisi. */
  card?: string
  /** Le rang, sur la carte, du bénéficiaire choisi. Obligatoire quand la carte en porte plusieurs : aucun n'est choisi par défaut. */
  beneficiary_rank?: number
  /** Un patient connu. Avec `card`, la carte du lecteur doit le porter au rang choisi, sinon `card_mismatch` et rien ne part. */
  patient?: string | Patient
  /** Un bénéficiaire saisi sans carte Vitale. */
  beneficiary?: {
    /** Le NIR de l'ouvrant droit, treize caractères et la clé. */
    nir?: string
    /** `AAAA-MM-JJ`. Une date lunaire, mois au-delà de 12 ou jour au-delà du dernier du mois, part telle quelle. */
    birth_date?: string
    /** Le rang de naissance, sur un chiffre. */
    rank?: number
  }
  /** Sans carte, le grand régime du bénéficiaire, deux chiffres. Obligatoire pour un bénéficiaire saisi ; pour un patient connu, celui de sa dernière lecture à défaut. */
  regime_code?: string
  /** La caisse, quand on la connaît. */
  fund_code?: string
  /** Le centre, quand on le connaît. */
  center_code?: string
  /** Mode test seulement : la réponse du double d'IMTi. */
  imti?: {
    /** Un scénario d'IMTi de `/v1/test-helpers/scenarios` (famille `imti`). */
    scenario?: 'imti_found' | 'imti_found_adeli' | 'imti_not_found' | 'imti_regime_not_open' | 'imti_unknown_insured' | 'imti_cps_removed' | 'imti_vitale_swapped' | 'imti_vitale_removed'
    /** Une réponse SOAP d'IMTi, en base64, rendue telle quelle par le double. */
    response?: string
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export type VitaleAppCallsRetrieveParams = ExpandParams

export type VitaleAppContextsRetrieveParams = ExpandParams

export type VitaleAppContextsDeleteParams = Record<string, unknown>

export interface VitaleAppContextsCreateParams {
  /** L'appli à authentifier : le poste d'où vient la lecture, `ws_…`, et son lecteur s'il y en a un, `ws_…/lecteur` ; la CPS de ce poste fait l'appel. Facultatif avec `proximity` depuis le tableau de bord : le poste de son navigateur. En mode test, un scénario de `/v1/test-helpers/scenarios` (famille `vitale_apps`), ou rien avec le QR code d'une appli simulée. */
  card?: string
  /** Ce que le poste a lu de l'appli : le mode d'échange et la donnée lue. Obligatoire pour une appli lue par un poste, sans effet sur un scénario du mode test. */
  proximity?: {
    /** `qr_code` : le QR code que l'appli affiche, lu par une douchette ou une caméra. `nfc` : l'échange sans contact avec le téléphone. */
    mode?: 'qr_code' | 'nfc'
    /** La donnée lue, telle quelle. Un QR code commence toujours par `PB83N8` : un autre est refusé, souvent signe d'une douchette mal réglée. */
    data?: string
  }
  /** `false` : ne demande pas le code porteur au poste. Sans session carte ouverte pour la CPS, la requête répond `card_pin_required` sans attendre, pour que le code soit saisi et remis à l'agent du poste avant de recommencer. */
  prompt?: boolean
}

export type VitaleAppContextsRestoreParams = Record<string, unknown>

export type WebhookEndpointsListParams = ListParams

export interface WebhookEndpointsCreateParams {
  url: string
  description?: string | null
  enabled_events: Array<string>
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
  status?: WebhookEndpointStatus
}

export type WebhookEndpointsRetrieveParams = ExpandParams

export interface WebhookEndpointsUpdateParams {
  url?: string
  description?: string | null
  enabled_events?: Array<string>
  status?: WebhookEndpointStatus
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type WebhookEndpointsDeleteParams = Record<string, unknown>

export type WebhookEndpointsDeliveriesParams = ListParams

export type WebhookEndpointsRotateSecretParams = Record<string, unknown>

export type WebhookEndpointsTestParams = Record<string, unknown>

export interface WebhookEndpointsResendParams {
  event: string | Event
}

export type WorkstationActionsListParams = ListParams

export interface WorkstationActionsCreateParams {
  /** Le poste où la carte est insérée. */
  workstation: string | Workstation
  /** `read_vitale`, `read_cps` ou `secure_claim`. */
  type: WorkstationActionType
  /** En mode test, le scénario que répond le simulateur. Voir `/v1/test-helpers/scenarios`. */
  scenario?: string | null
  /** La facture à sécuriser, pour `secure_claim` seulement. Elle doit être `ready`. */
  claim?: string | Claim
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type WorkstationActionsRetrieveParams = ExpandParams

export type WorkstationActionsCancelParams = Record<string, unknown>

export type WorkstationChallengesCreateParams = Record<string, unknown>

export type WorkstationPairingCodesRetrieveParams = ExpandParams

export type WorkstationPairingCodesCreateParams = Record<string, unknown>

export type WorkstationPairingCodesConfirmTransferParams = Record<string, unknown>

export type WorkstationPairingCodesCancelParams = Record<string, unknown>

export type WorkstationsListParams = ListParams

export type WorkstationsRetrieveParams = ExpandParams

export interface WorkstationsUpdateParams {
  /** Le nom affiché du poste. */
  name?: string
  /** Le site où se trouve le poste, `site_…`, ou null pour l'en retirer. */
  site?: string | null
  /** Le canal de mise à jour de l'agent de ce poste : `stable`, ou `beta` pour recevoir les préversions. */
  update_channel?: UpdateChannel
  /** Vos propres paires clé-valeur, rendues telles quelles par l'objet et ses événements : 50 clés au plus, une clé de 40 caractères sans crochets, une valeur texte de 500. Une mise à jour fusionne ; une valeur vide efface sa clé, `metadata` vide efface tout. Jamais de donnée de santé ni de NIR : le champ n'est pas chiffré. */
  metadata?: Record<string, string> | null
}

export type WorkstationsRevokeParams = Record<string, unknown>
