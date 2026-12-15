// Généré par sdks/scripts/generate.ts depuis la spécification OpenAPI : ne pas modifier.

import type { ListPromise, Page } from '../list'
import type { OphelixResponse, RequestOptions, Requester } from '../requester'
import { segment } from '../requester'
import type * as types from './types'

/** Les routes `testHelpers.batches` de l'API. */
export class TestHelpersBatchesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Déclencher un accusé simulé.
   *
   * Le simulateur écrit le fichier d'accusés de l'organisme destinataire, qui suit le chemin d'un
   * fichier déposé. `arl_positive` acquitte le lot et ses factures. `arl_negative` le refuse avec
   * `code` : `1001` refuse tout le lot (par défaut), `2004` désigne sa première facture, rejetée,
   * comme `2500` et `2501`, les erreurs de chiffrement. `ar_provisional` joue l'accusé provisoire du
   * réseau : les lots du fichier passent en attente (`on_hold_at`), jusqu'à leur accusé. Mode test
   * seulement.
   *
   * `POST /v1/test-helpers/batches/{batch}/acknowledgment`
   */
  acknowledgment(batch: string, params: types.TestHelpersBatchesAcknowledgmentParams, options?: RequestOptions): Promise<OphelixResponse<types.Batch>> {
    return this.requester.request<types.Batch>({ method: 'POST', path: `/v1/test-helpers/batches/${segment(batch)}/acknowledgment`, params, options })
  }
}

/** Les routes `testHelpers.claims` de l'API. */
export class TestHelpersClaimsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Créer une facture de test.
   *
   * Lit deux cartes du simulateur et ouvre un brouillon avec une prestation fictive, en tiers payant
   * sur la part obligatoire.
   *
   * `POST /v1/test-helpers/claims`
   */
  create(params?: types.TestHelpersClaimsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: '/v1/test-helpers/claims', params, options })
  }

  /**
   * Déclencher un retour simulé.
   *
   * `arl_positive`, `arl_negative`, `payment`, `partial_payment` ou `rejection`.
   *
   * `POST /v1/test-helpers/claims/{claim}/returns`
   */
  simulateReturn(claim: string, params: types.TestHelpersClaimsSimulateReturnParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/test-helpers/claims/${segment(claim)}/returns`, params, options })
  }
}

/** Les routes `testHelpers.complaintReports` de l'API. */
export class TestHelpersComplaintReportsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Simuler le retour d'un rapport de réclamation.
   *
   * Ce que la boîte du praticien relèverait après l'envoi. `complaint_accepted` : l'accusé de
   * réception. `complaint_rejected` : un message de service de rejet. `complaint_undelivered` :
   * l'avis de non-remise. Mode test seulement.
   *
   * `POST /v1/test-helpers/complaint_reports/{report}/return`
   */
  return(report: string, params: types.TestHelpersComplaintReportsReturnParams, options?: RequestOptions): Promise<OphelixResponse<types.ComplaintReport>> {
    return this.requester.request<types.ComplaintReport>({ method: 'POST', path: `/v1/test-helpers/complaint_reports/${segment(report)}/return`, params, options })
  }
}

/** Les routes `testHelpers.payouts` de l'API. */
export class TestHelpersPayoutsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Simuler l'arrivée d'un virement.
   *
   * Le simulateur écrit le relevé camt.053 du compte, qui suit le chemin d'un relevé déposé.
   * `received` crédite le virement, `amount_mismatch` le crédite de 9,00 € de moins, `not_received`
   * rend un relevé qui couvre sa date sans le montrer. Mode test seulement.
   *
   * `POST /v1/test-helpers/payouts/{payout}/arrival`
   */
  arrival(payout: string, params?: types.TestHelpersPayoutsArrivalParams, options?: RequestOptions): Promise<OphelixResponse<types.Payout>> {
    return this.requester.request<types.Payout>({ method: 'POST', path: `/v1/test-helpers/payouts/${segment(payout)}/arrival`, params, options })
  }
}

/** Les routes `testHelpers.priorAgreements` de l'API. */
export class TestHelpersPriorAgreementsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Simuler la réponse de la caisse à une entente préalable.
   *
   * Sur une demande envoyée : `approved`, `refused`, ou `no_answer`, le silence de la caisse
   * jusqu'au bout du délai, sans l'attendre.
   *
   * `POST /v1/test-helpers/prior-agreements/{agreement}/response`
   */
  response(agreement: string, params: types.TestHelpersPriorAgreementsResponseParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'POST', path: `/v1/test-helpers/prior-agreements/${segment(agreement)}/response`, params, options })
  }
}

/** Les routes `testHelpers.screeningEnvelopes` de l'API. */
export class TestHelpersScreeningEnvelopesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Simuler l'accusé ou la non-remise d'une enveloppe.
   *
   * Ce que la boîte MSSanté de l'orthoptiste relèverait. `mssante_acknowledged` : l'accusé de
   * réception de l'ophtalmologiste. `mssante_undelivered` : l'avis de non-remise. `mssante_received`
   * : un ophtalmologiste de l'organisation (`practitioner`) la reçoit, comme si sa boîte MSSanté
   * l'avait relevée, puis l'accusé revient. Mode test seulement.
   *
   * `POST /v1/test-helpers/screening_envelopes/{envelope}/delivery`
   */
  delivery(envelope: string, params: types.TestHelpersScreeningEnvelopesDeliveryParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: `/v1/test-helpers/screening_envelopes/${segment(envelope)}/delivery`, params, options })
  }
}

/** Les routes `testHelpers.supportingDocumentBatches` de l'API. */
export class TestHelpersSupportingDocumentBatchesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Déclencher un retour simulé de la boîte aux lettres.
   *
   * Un lot du mode test n'a pas de boîte aux lettres : le simulateur joue ce qu'elle rapporterait.
   * `scor_file_rejected` : rejet de fichier, le lot échoue et ses dossiers se reconstituent au
   * prochain envoi. `scor_message_rejected` : rejet de message, le lot est à retransmettre
   * (`resend_requested_at`). `scor_provisional` : le réseau garde le lot (`provisional_at`).
   * `scor_unanswered` : le délai d'attente du lot est écoulé sans retour. `scor_resend` : le lot à
   * retransmettre repart, sans attendre le passage suivant. Un lot déjà réémis ne repart plus : il
   * est à traiter à la main (`manually_handleable`). Mode test seulement.
   *
   * `POST /v1/test-helpers/supporting-document-batches/{supportingDocumentBatch}/return`
   */
  return(supportingDocumentBatch: string, params: types.TestHelpersSupportingDocumentBatchesReturnParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentBatch>> {
    return this.requester.request<types.SupportingDocumentBatch>({ method: 'POST', path: `/v1/test-helpers/supporting-document-batches/${segment(supportingDocumentBatch)}/return`, params, options })
  }

  /**
   * Déclencher un accusé SCOR simulé.
   *
   * Le simulateur écrit l'accusé du point d'accueil, qui suit le chemin d'un accusé déposé.
   * `scor_positive` accuse le lot et ses pièces. `scor_negative` le refuse : `5100` sur l'entête
   * (ses dossiers repartent dans un nouveau lot), `5999` sur les dossiers de `dossiers` (leurs
   * pièces sont redemandées, les autres repartent). Un lot déjà réémis ne repart plus : ses pièces
   * attendent le traitement manuel (`manually_handleable`). Mode test seulement.
   *
   * `POST /v1/test-helpers/supporting-document-batches/{supportingDocumentBatch}/acknowledgment`
   */
  acknowledgment(supportingDocumentBatch: string, params: types.TestHelpersSupportingDocumentBatchesAcknowledgmentParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentBatch>> {
    return this.requester.request<types.SupportingDocumentBatch>({ method: 'POST', path: `/v1/test-helpers/supporting-document-batches/${segment(supportingDocumentBatch)}/acknowledgment`, params, options })
  }
}

/** Les routes `claims.lines` de l'API. */
export class ClaimsLinesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Ajouter une prestation à un brouillon.
   *
   * Rend la facture retarifée.
   *
   * `POST /v1/claims/{claim}/lines`
   */
  create(claim: string, params: types.ClaimsLinesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/lines`, params, options })
  }

  /**
   * Corriger une prestation d'un brouillon.
   *
   * Rend la facture retarifée.
   *
   * `PATCH /v1/claims/{claim}/lines/{line}`
   */
  update(claim: string, line: string, params?: types.ClaimsLinesUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'PATCH', path: `/v1/claims/${segment(claim)}/lines/${segment(line)}`, params, options })
  }

  /**
   * Retirer une prestation d'un brouillon.
   *
   * Rend la facture retarifée.
   *
   * `DELETE /v1/claims/{claim}/lines/{line}`
   */
  delete(claim: string, line: string, params?: types.ClaimsLinesDeleteParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'DELETE', path: `/v1/claims/${segment(claim)}/lines/${segment(line)}`, params, options })
  }
}

/** Les routes `practitioners.situations` de l'API. */
export class PractitionersSituationsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Ranger une situation sous un site.
   *
   * Seulement pour une situation dont la carte ne nomme pas de structure : les autres sont du site
   * de leur numéro, d'office (409 sinon).
   *
   * `POST /v1/practitioners/{practitioner}/situations/{situation}/site`
   */
  site(practitioner: string, situation: string, params: types.PractitionersSituationsSiteParams, options?: RequestOptions): Promise<OphelixResponse<types.PracticeSituation>> {
    return this.requester.request<types.PracticeSituation>({ method: 'POST', path: `/v1/practitioners/${segment(practitioner)}/situations/${segment(situation)}/site`, params, options })
  }
}

/** Les routes `acts` de l'API. */
export class ActsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Chercher un acte.
   *
   * Les actes NGAP et CCAM qu'un code ou un libellé désigne, dans les référentiels chargés à la date
   * des soins. Sans `search_type`, l'aide à la cotation : le code exact vient d'abord, puis les
   * codes qui commencent par la recherche, puis les libellés qui la contiennent. Une liste courte,
   * sans page suivante : `has_more` dit qu'il faut préciser. Avec `search_type`, la recherche
   * complète, rangée par code : `keyword` cherche un mot dans les libellés, `code` les actes dont le
   * code commence par `query`, et tous les actes quand `query` est vide. Elle se pagine par curseur,
   * comme les autres listes : `starting_after` et `ending_before` prennent le code d'un acte.
   *
   * `GET /v1/acts`
   */
  list(params?: types.ActsListParams, options?: RequestOptions): Promise<OphelixResponse<types.ActList>> {
    return this.requester.request<types.ActList>({ method: 'GET', path: '/v1/acts', params, options })
  }
}

/** Les routes `adriCalls` de l'API. */
export class AdriCallsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un appel à ADRi.
   *
   * La trace d'un appel au service de consultation des droits en ligne : la requête envoyée, la
   * réponse reçue, l'erreur rendue s'il y en a une, et la couverture qui en est née. Une erreur
   * `adri_fault` ou `adri_response_unusable` cite l'appel sous `adri_call`.
   *
   * `GET /v1/adri_calls/{adriCall}`
   */
  retrieve(adriCall: string, params?: types.AdriCallsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.AdriCall>> {
    return this.requester.request<types.AdriCall>({ method: 'GET', path: `/v1/adri_calls/${segment(adriCall)}`, params, options })
  }
}

/** Les routes `aldiCalls` de l'API. */
export class AldiCallsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un appel à ALDi.
   *
   * Les affections rendues, les avertissements à montrer, l'erreur du service s'il y en a une, et,
   * en mode test, la requête et la réponse en XML.
   *
   * `GET /v1/aldi_calls/{aldiCall}`
   */
  retrieve(aldiCall: string, params?: types.AldiCallsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.AldiCall>> {
    return this.requester.request<types.AldiCall>({ method: 'GET', path: `/v1/aldi_calls/${segment(aldiCall)}`, params, options })
  }

  /**
   * Consulter les affections de longue durée.
   *
   * Interroge ALDi pour le bénéficiaire choisi sur la carte Vitale du lecteur, ou dans le contexte
   * encore valable de l'appli carte Vitale : le service dit quelles affections de longue durée
   * l'Assurance Maladie lui reconnaît. L'appel se garde quoi qu'il rende : `outcome` dit s'il a
   * répondu, et `fault` porte son erreur. Rien ne se facture de cette réponse.
   *
   * `POST /v1/aldi_calls`
   */
  create(params?: types.AldiCallsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.AldiCall>> {
    return this.requester.request<types.AldiCall>({ method: 'POST', path: '/v1/aldi_calls', params, options })
  }
}

/** Les routes `requests` de l'API. */
export class RequestsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les requêtes.
   *
   * `status` accepte un code (`404`) ou une famille (`4xx`), `route` une route, `key` une clé,
   * `object` l'identifiant d'un objet visé par le chemin.
   *
   * `GET /v1/requests`
   */
  list(params?: types.RequestsListParams, options?: RequestOptions): ListPromise<types.ApiRequest> {
    return this.requester.list<types.ApiRequest>({ path: '/v1/requests', params, options })
  }

  /**
   * Lire une requête.
   *
   * `GET /v1/requests/{apiRequest}`
   */
  retrieve(apiRequest: string, params?: types.RequestsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.ApiRequest>> {
    return this.requester.request<types.ApiRequest>({ method: 'GET', path: `/v1/requests/${segment(apiRequest)}`, params, options })
  }
}

/** Les routes `bankStatements` de l'API. */
export class BankStatementsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les relevés déposés.
   *
   * `GET /v1/bank-statements`
   */
  list(params?: types.BankStatementsListParams, options?: RequestOptions): ListPromise<types.BankStatement> {
    return this.requester.list<types.BankStatement>({ path: '/v1/bank-statements', params, options })
  }

  /**
   * Déposer un relevé de compte.
   *
   * Lit le relevé du compte du praticien, CSV exporté de la banque ou camt.053, garde ses crédits et
   * les rapproche des virements annoncés par les retours. Les débits ne se gardent pas. Un virement
   * qu'un relevé couvrant sa date ne montre pas est signalé `not_received`.
   *
   * `POST /v1/bank-statements`
   */
  create(params: types.BankStatementsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.BankStatement>> {
    return this.requester.request<types.BankStatement>({ method: 'POST', path: '/v1/bank-statements', params, options })
  }

  /**
   * Lire un relevé déposé.
   *
   * `GET /v1/bank-statements/{statement}`
   */
  retrieve(statement: string, params?: types.BankStatementsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.BankStatement>> {
    return this.requester.request<types.BankStatement>({ method: 'GET', path: `/v1/bank-statements/${segment(statement)}`, params, options })
  }
}

/** Les routes `bankTransactions` de l'API. */
export class BankTransactionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les crédits du relevé.
   *
   * Les crédits lus sur les relevés ou saisis à la main. `status=unmatched` : ceux qu'aucun virement
   * annoncé n'explique encore.
   *
   * `GET /v1/bank-transactions`
   */
  list(params?: types.BankTransactionsListParams, options?: RequestOptions): ListPromise<types.BankTransaction> {
    return this.requester.list<types.BankTransaction>({ path: '/v1/bank-transactions', params, options })
  }

  /**
   * Saisir un virement reçu.
   *
   * Enregistre un crédit lu sur le relevé, sans fichier, et le rapproche du virement annoncé qu'il
   * règle.
   *
   * `POST /v1/bank-transactions`
   */
  create(params: types.BankTransactionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.BankTransaction>> {
    return this.requester.request<types.BankTransaction>({ method: 'POST', path: '/v1/bank-transactions', params, options })
  }

  /**
   * Lire un crédit du relevé.
   *
   * `GET /v1/bank-transactions/{transaction}`
   */
  retrieve(transaction: string, params?: types.BankTransactionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.BankTransaction>> {
    return this.requester.request<types.BankTransaction>({ method: 'GET', path: `/v1/bank-transactions/${segment(transaction)}`, params, options })
  }
}

/** Les routes `testHelpers` de l'API. */
export class TestHelpersService {
  readonly batches: TestHelpersBatchesService
  readonly claims: TestHelpersClaimsService
  readonly complaintReports: TestHelpersComplaintReportsService
  readonly payouts: TestHelpersPayoutsService
  readonly priorAgreements: TestHelpersPriorAgreementsService
  readonly screeningEnvelopes: TestHelpersScreeningEnvelopesService
  readonly supportingDocumentBatches: TestHelpersSupportingDocumentBatchesService

  constructor(protected readonly requester: Requester) {
    this.batches = new TestHelpersBatchesService(requester)
    this.claims = new TestHelpersClaimsService(requester)
    this.complaintReports = new TestHelpersComplaintReportsService(requester)
    this.payouts = new TestHelpersPayoutsService(requester)
    this.priorAgreements = new TestHelpersPriorAgreementsService(requester)
    this.screeningEnvelopes = new TestHelpersScreeningEnvelopesService(requester)
    this.supportingDocumentBatches = new TestHelpersSupportingDocumentBatchesService(requester)
  }

  /**
   * Lister les scénarios de test.
   *
   * Cartes Vitale, cartes CPS et retours simulés, avec leur identifiant.
   *
   * `GET /v1/test-helpers/scenarios`
   */
  scenarios(params?: types.TestHelpersScenariosParams, options?: RequestOptions): Promise<OphelixResponse<types.TestScenarios>> {
    return this.requester.request<types.TestScenarios>({ method: 'GET', path: '/v1/test-helpers/scenarios', params, options })
  }

  /**
   * Simuler la lecture d'une carte.
   *
   * `POST /v1/test-helpers/card-reads`
   */
  readCard(params: types.TestHelpersReadCardParams, options?: RequestOptions): Promise<OphelixResponse<types.CardRead>> {
    return this.requester.request<types.CardRead>({ method: 'POST', path: '/v1/test-helpers/card-reads', params, options })
  }

  /**
   * Lire le fil du mode test.
   *
   * Ce qui s'est passé depuis les deux curseurs : les événements, avec le corps exact d'une
   * livraison, et les requêtes, en résumé. Sans curseur, le fil commence maintenant.
   * `signing_secret` signe les événements relayés vers un serveur local : il se déduit de la clé et
   * n'est celui d'aucun point de terminaison. Cette lecture ne s'inscrit pas dans les requêtes.
   *
   * `GET /v1/test-helpers/feed`
   */
  feed(params?: types.TestHelpersFeedParams, options?: RequestOptions): Promise<OphelixResponse<types.TestFeed>> {
    return this.requester.request<types.TestFeed>({ method: 'GET', path: '/v1/test-helpers/feed', params, options })
  }
}

/** Les routes `batches` de l'API. */
export class BatchesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les lots.
   *
   * Du plus récent au plus ancien. Un lot ne porte ni acte ni patient.
   *
   * `GET /v1/batches`
   */
  list(params?: types.BatchesListParams, options?: RequestOptions): ListPromise<types.Batch> {
    return this.requester.list<types.Batch>({ path: '/v1/batches', params, options })
  }

  /**
   * Voir le prochain envoi.
   *
   * Les lots que formeront les factures sécurisées qui attendent, et l'heure de leur envoi.
   *
   * `GET /v1/batches/upcoming`
   */
  upcoming(params?: types.BatchesUpcomingParams, options?: RequestOptions): Promise<OphelixResponse<types.UpcomingBatches>> {
    return this.requester.request<types.UpcomingBatches>({ method: 'GET', path: '/v1/batches/upcoming', params, options })
  }

  /**
   * Lire un lot.
   *
   * `GET /v1/batches/{batch}`
   */
  retrieve(batch: string, params?: types.BatchesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Batch>> {
    return this.requester.request<types.Batch>({ method: 'GET', path: `/v1/batches/${segment(batch)}`, params, options })
  }

  /**
   * Modifier les métadonnées d'un lot.
   *
   * Un lot se forme et part sans vous : seules ses métadonnées changent, à tout état. Les paires
   * envoyées fusionnent avec celles qu'il a ; une valeur vide efface sa clé, `metadata` vide efface
   * tout.
   *
   * `PATCH /v1/batches/{batch}`
   */
  update(batch: string, params: types.BatchesUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Batch>> {
    return this.requester.request<types.Batch>({ method: 'PATCH', path: `/v1/batches/${segment(batch)}`, params, options })
  }

  /**
   * Traiter un lot à la main.
   *
   * Pour un lot en échec qu'on ne reconstitue pas, ou qui ne peut plus repartir : fichier renvoyé
   * une fois et jamais arrivé, lot resté en attente au-delà du délai, lot reconstitué refusé. Ses
   * factures encore transmises passent à `rejected` : chacune se refait sous un nouveau numéro, ou
   * se double d'un duplicata papier. Le lot ne se reconstitue plus.
   *
   * `POST /v1/batches/{batch}/handle_manually`
   */
  handleManually(batch: string, params?: types.BatchesHandleManuallyParams, options?: RequestOptions): Promise<OphelixResponse<types.Batch>> {
    return this.requester.request<types.Batch>({ method: 'POST', path: `/v1/batches/${segment(batch)}/handle_manually`, params, options })
  }
}

/** Les routes `billingSessions` de l'API. */
export class BillingSessionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les liens de facturation hébergée.
   *
   * `GET /v1/billing-sessions`
   */
  list(params?: types.BillingSessionsListParams, options?: RequestOptions): ListPromise<types.BillingSession> {
    return this.requester.list<types.BillingSession>({ path: '/v1/billing-sessions', params, options })
  }

  /**
   * Créer un lien de facturation hébergée.
   *
   * Rend `url`, la page d'Ophelix où envoyer le professionnel faire une feuille de soins (mode
   * apparent) : il y lit la carte Vitale, choisit ses actes, vérifie et signe avec sa carte CPS,
   * dans les écrans de facturation d'Ophelix, à votre marque. La page le renvoie ensuite vers
   * `return_url`, que la feuille soit signée ou non ; votre serveur apprend le résultat par
   * `billing_session.completed`, `billing_session.abandoned` ou `billing_session.failed`. Un lien
   * sert à une seule feuille et s'ouvre dans le quart d'heure. `url` ne se rend qu'ici. Mode test
   * seulement pour l'instant.
   *
   * `POST /v1/billing-sessions`
   */
  create(params: types.BillingSessionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.BillingSession>> {
    return this.requester.request<types.BillingSession>({ method: 'POST', path: '/v1/billing-sessions', params, options })
  }

  /**
   * Lire un lien de facturation hébergée.
   *
   * Dit où en est la feuille : `status`, la feuille faite (`claim`), et pourquoi la page a échoué.
   *
   * `GET /v1/billing-sessions/{session}`
   */
  retrieve(session: string, params?: types.BillingSessionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.BillingSession>> {
    return this.requester.request<types.BillingSession>({ method: 'GET', path: `/v1/billing-sessions/${segment(session)}`, params, options })
  }

  /**
   * Expirer un lien de facturation hébergée.
   *
   * Le lien ne s'ouvre plus et la page ouverte se ferme : le professionnel repart vers
   * `refresh_url`. Un lien fini ne s'expire pas.
   *
   * `POST /v1/billing-sessions/{session}/expire`
   */
  expire(session: string, params?: types.BillingSessionsExpireParams, options?: RequestOptions): Promise<OphelixResponse<types.BillingSession>> {
    return this.requester.request<types.BillingSession>({ method: 'POST', path: `/v1/billing-sessions/${segment(session)}/expire`, params, options })
  }
}

/** Les routes `billingSystem` de l'API. */
export class BillingSystemService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire le système de facturation.
   *
   * Ce que le praticien doit pouvoir consulter à tout moment : le socle fonctionnel de référence, la
   * version de la base CCAM en service, la référence de la liste d'opposition des cartes Vitale et
   * les fournitures SESAM-Vitale. Toute clé le lit, sans droit particulier. `supplies` vaut `null`
   * quand le moteur ne répond pas : jamais une erreur.
   *
   * `GET /v1/billing-system`
   */
  retrieve(params?: types.BillingSystemRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.BillingSystem>> {
    return this.requester.request<types.BillingSystem>({ method: 'GET', path: '/v1/billing-system', params, options })
  }
}

/** Les routes `browserOrigins` de l'API. */
export class BrowserOriginsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les origines autorisées.
   *
   * Les pages qui peuvent piloter les postes de l'organisation, dans le mode de la requête.
   *
   * `GET /v1/browser-origins`
   */
  list(params?: types.BrowserOriginsListParams, options?: RequestOptions): ListPromise<types.BrowserOrigin> {
    return this.requester.list<types.BrowserOrigin>({ path: '/v1/browser-origins', params, options })
  }

  /**
   * Autoriser une origine.
   *
   * Une page de cette origine pourra recevoir une session et demander une lecture à un poste.
   * L'ajouter deux fois rend la même origine.
   *
   * `POST /v1/browser-origins`
   */
  create(params: types.BrowserOriginsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.BrowserOrigin>> {
    return this.requester.request<types.BrowserOrigin>({ method: 'POST', path: '/v1/browser-origins', params, options })
  }

  /**
   * Retirer une origine.
   *
   * Ses sessions cessent à la requête suivante.
   *
   * `DELETE /v1/browser-origins/{browserOrigin}`
   */
  delete(browserOrigin: string, params?: types.BrowserOriginsDeleteParams, options?: RequestOptions): Promise<OphelixResponse<types.DeletedObject>> {
    return this.requester.request<types.DeletedObject>({ method: 'DELETE', path: `/v1/browser-origins/${segment(browserOrigin)}`, params, options })
  }
}

/** Les routes `browserSessions` de l'API. */
export class BrowserSessionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire une session de page.
   *
   * Dit notamment à quel poste la page s'est associée.
   *
   * `GET /v1/browser-sessions/{browserSession}`
   */
  retrieve(browserSession: string, params?: types.BrowserSessionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.BrowserSession>> {
    return this.requester.request<types.BrowserSession>({ method: 'GET', path: `/v1/browser-sessions/${segment(browserSession)}`, params, options })
  }

  /**
   * Ouvrir une session de page.
   *
   * À appeler depuis votre serveur, avec votre clé secrète, puis à passer à la page par
   * `client_secret`. La page s'en sert pour piloter un poste, sans jamais voir de clé d'API. Valable
   * trente minutes, pour une seule origine. `components` ouvre les composants embarqués : chacun ne
   * voit que ce que la page a lu ou créé, et ce que vous nommez.
   *
   * `POST /v1/browser-sessions`
   */
  create(params: types.BrowserSessionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.BrowserSession>> {
    return this.requester.request<types.BrowserSession>({ method: 'POST', path: '/v1/browser-sessions', params, options })
  }
}

/** Les routes `ccamReferential` de l'API. */
export class CcamReferentialService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les changements du référentiel de la CCAM.
   *
   * Les modifications du référentiel de la CCAM du module que vous avez faites, et leurs
   * annulations, les plus récentes d'abord. Une modification annulée porte `cancelled`.
   *
   * `GET /v1/ccam-referential/changes`
   */
  changes(params?: types.CcamReferentialChangesParams, options?: RequestOptions): ListPromise<types.CcamReferentialChange> {
    return this.requester.list<types.CcamReferentialChange>({ path: '/v1/ccam-referential/changes', params, options })
  }

  /**
   * Modifier une donnée du référentiel de la CCAM.
   *
   * Le module de tarification de la CCAM des fournitures laisse le praticien modifier certaines
   * données de son référentiel : prix de base d'un acte, supplément de charge, code regroupement,
   * forfaits et taux. La modification est contrôlée (type et longueur de chaque valeur), puis
   * enregistrée, et la réponse porte la version du référentiel relue. En mode test sans moteur qui
   * le permette, le simulateur la retient sans rien tarifer d'après elle ; en production, elle n'est
   * ouverte que sur un moteur qui ne sert que votre organisation (`409` sinon).
   *
   * `POST /v1/ccam-referential/modifications`
   */
  modify(params: types.CcamReferentialModifyParams, options?: RequestOptions): Promise<OphelixResponse<types.CcamReferentialChange>> {
    return this.requester.request<types.CcamReferentialChange>({ method: 'POST', path: '/v1/ccam-referential/modifications', params, options })
  }

  /**
   * Annuler une modification du référentiel de la CCAM.
   *
   * Rend sa valeur réglementaire à une donnée que vous avez modifiée. Une donnée sans modification
   * répond `claim_refused` : rien n'est à annuler.
   *
   * `POST /v1/ccam-referential/cancellations`
   */
  cancel(params: types.CcamReferentialCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.CcamReferentialChange>> {
    return this.requester.request<types.CcamReferentialChange>({ method: 'POST', path: '/v1/ccam-referential/cancellations', params, options })
  }
}

/** Les routes `certifications` de l'API. */
export class CertificationsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les services homologués.
   *
   * Une route qui relève d'un service (`x-ophelix-certifications`) ne répond en production que si
   * l'un de ses services est ouvert ; sinon `service_not_open`.
   *
   * `GET /v1/certifications`
   */
  list(params?: types.CertificationsListParams, options?: RequestOptions): ListPromise<types.Certification> {
    return this.requester.list<types.Certification>({ path: '/v1/certifications', params, options })
  }
}

/** Les routes `claims` de l'API. */
export class ClaimsService {
  readonly lines: ClaimsLinesService

  constructor(protected readonly requester: Requester) {
    this.lines = new ClaimsLinesService(requester)
  }

  /**
   * Lire le suivi d'une facture.
   *
   * Où en est une facture en tiers payant d'après ses retours de paiement, part par part, et ce qui
   * peut en être fait : la refaire si elle est rejetée, tenir pour payée une part dont le retour
   * n'arrive pas, ou réclamer auprès de l'organisme.
   *
   * `GET /v1/claims/{claim}/follow_up`
   */
  followUp(claim: string, params?: types.ClaimsFollowUpParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimFollowUp>> {
    return this.requester.request<types.ClaimFollowUp>({ method: 'GET', path: `/v1/claims/${segment(claim)}/follow_up`, params, options })
  }

  /**
   * Tenir une facture pour payée.
   *
   * Quand le retour d'une part n'arrive pas alors que le praticien sait qu'elle a été payée : la
   * part passe à `paid` sans paiement, et la facture prend l'état que ses parts lui donnent. Une
   * part rejetée ou différée ne se force pas. Le retour, s'il arrive ensuite, fait foi. Le motif
   * (`reason`), facultatif, se lit dans le journal d'audit.
   *
   * `POST /v1/claims/{claim}/force_paid`
   */
  forcePaid(claim: string, params?: types.ClaimsForcePaidParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/force_paid`, params, options })
  }

  /**
   * Annuler la part complémentaire d'une facture.
   *
   * En gestion séparée, quand la caisse rejette une facture dont l'organisme complémentaire a déjà
   * payé sa part, Ophelix prépare l'annulation de cette part et la propose
   * (`dre_cancellation.status` à `proposed`, action `cancel_dre`). Cet appel la confirme : la
   * demande d'annulation est signée sous le numéro de la facture, puis part avec le prochain lot. La
   * part est annulée dès la réponse (`amc_canceled`). Un autre motif se donne par `reason`. 409
   * quand la part n'a pas été transmise, quand son organisme n'accepte pas les annulations, ou quand
   * elle est déjà annulée.
   *
   * `POST /v1/claims/{claim}/cancel_dre`
   */
  cancelDre(claim: string, params?: types.ClaimsCancelDreParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimFollowUp>> {
    return this.requester.request<types.ClaimFollowUp>({ method: 'POST', path: `/v1/claims/${segment(claim)}/cancel_dre`, params, options })
  }

  /**
   * Lister les factures.
   *
   * Chaque facture rendue laisse une trace dans le journal d'audit.
   *
   * `GET /v1/claims`
   */
  list(params?: types.ClaimsListParams, options?: RequestOptions): ListPromise<types.Claim> {
    return this.requester.list<types.Claim>({ path: '/v1/claims', params, options })
  }

  /**
   * Ouvrir un brouillon de facture.
   *
   * Un brouillon s'enregistre même incomplet. `validate` dit ce qui manque.
   *
   * `POST /v1/claims`
   */
  create(params: types.ClaimsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: '/v1/claims', params, options })
  }

  /**
   * Lire une facture.
   *
   * `GET /v1/claims/{claim}`
   */
  retrieve(claim: string, params?: types.ClaimsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'GET', path: `/v1/claims/${segment(claim)}`, params, options })
  }

  /**
   * Modifier un brouillon.
   *
   * Change le contexte de facturation et retarife. Seul un brouillon se modifie.
   *
   * `PATCH /v1/claims/{claim}`
   */
  update(claim: string, params?: types.ClaimsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'PATCH', path: `/v1/claims/${segment(claim)}`, params, options })
  }

  /**
   * Demander les formules de la part complémentaire.
   *
   * Interroge l'assistance du service de tarification complémentaire, à tout moment, même avant de
   * saisir un acte : les formules à choisir pour une prestation (`line`) ou pour toute la facture.
   * Rien ne change sur la facture. Sans organisme complémentaire ni mutuelle sur la facture, la
   * réponse est un 409 `conflict` sur `complementary` : renseignez-les d'abord. La liste est vide
   * quand la part complémentaire n'est pas à facturer, ou quand le service ne répond pas.
   *
   * `GET /v1/claims/{claim}/complementary-formulas`
   */
  complementaryFormulas(claim: string, params?: types.ClaimsComplementaryFormulasParams, options?: RequestOptions): Promise<OphelixResponse<types.ComplementaryFormulas>> {
    return this.requester.request<types.ComplementaryFormulas>({ method: 'GET', path: `/v1/claims/${segment(claim)}/complementary-formulas`, params, options })
  }

  /**
   * Éditer un duplicata papier.
   *
   * Pour une facture rejetée qu'on ne refait pas : ce qui s'imprime sur le feuillet du praticien,
   * avec la mention « DUPLICATA ». `document` choisit la feuille de soins (`fse`) ou la demande de
   * remboursement à l'organisme complémentaire (`dre`) ; `duplicates`, sur la facture, dit lesquels
   * existent. La réponse porte le numéro d'immatriculation entier : chaque lecture est tracée. 409
   * pour une facture qui n'est pas rejetée.
   *
   * `GET /v1/claims/{claim}/duplicate`
   */
  duplicate(claim: string, params?: types.ClaimsDuplicateParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimDuplicate>> {
    return this.requester.request<types.ClaimDuplicate>({ method: 'GET', path: `/v1/claims/${segment(claim)}/duplicate`, params, options })
  }

  /**
   * Lire les références à porter sur l'ordonnance.
   *
   * Pour un auxiliaire médical, un pharmacien, un laboratoire ou un fournisseur : ce que le
   * professionnel imprime sur l'ordonnance papier qu'une facture signée exécute, pour la rapprocher
   * de la feuille de soins. Seule la signature reste manuscrite. La réponse porte le numéro
   * d'immatriculation entier : chaque lecture est tracée. 409 pour une facture qui n'est pas signée,
   * pour une profession qui prescrit, ou sans prestation prescrite.
   *
   * `GET /v1/claims/{claim}/prescription-references`
   */
  prescriptionReferences(claim: string, params?: types.ClaimsPrescriptionReferencesParams, options?: RequestOptions): Promise<OphelixResponse<types.PrescriptionReferences>> {
    return this.requester.request<types.PrescriptionReferences>({ method: 'GET', path: `/v1/claims/${segment(claim)}/prescription-references`, params, options })
  }

  /**
   * Éditer un bon d'examen.
   *
   * Pour un prélèvement adressé à un laboratoire ou à un anatomo-cytopathologiste : ce que
   * l'ordonnance ne dit pas et dont il a besoin pour facturer, tiré de la facture du praticien qui
   * prélève. L'assuré et la personne prélevée, la nature d'assurance et l'accident, la caisse et le
   * code situation au jour du prélèvement, les exonérations, la complémentaire et les tiers payants.
   * La réponse porte le numéro d'immatriculation entier : chaque lecture est tracée. 409 hors des
   * spécialités 30, 37, 39 et 40.
   *
   * `GET /v1/claims/{claim}/exam-voucher`
   */
  examVoucher(claim: string, params?: types.ClaimsExamVoucherParams, options?: RequestOptions): Promise<OphelixResponse<types.ExamVoucher>> {
    return this.requester.request<types.ExamVoucher>({ method: 'GET', path: `/v1/claims/${segment(claim)}/exam-voucher`, params, options })
  }

  /**
   * Préparer le fichier du dépistage de la rétinopathie.
   *
   * Pour un orthoptiste qui a fait une rétinographie télétransmise à un ophtalmologiste (AMY 6.7) :
   * le fichier des données administratives dont l'ophtalmologiste a besoin pour facturer sa lecture
   * différée, tiré de la facture sécurisée en SESAM-Vitale ou en mode dégradé. L'identification du
   * bénéficiaire, le contexte de facturation, et le fichier XML à joindre à l'enveloppe du volet
   * CRRTN, que l'intégrateur compose et envoie par MSSanté. La réponse porte le numéro
   * d'immatriculation entier : chaque lecture est tracée. 409 sur une facture qui n'est pas
   * sécurisée ou ne porte pas l'acte.
   *
   * `GET /v1/claims/{claim}/screening-file`
   */
  screeningFile(claim: string, params?: types.ClaimsScreeningFileParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningFile>> {
    return this.requester.request<types.ScreeningFile>({ method: 'GET', path: `/v1/claims/${segment(claim)}/screening-file`, params, options })
  }

  /**
   * Valider une facture à blanc.
   *
   * Rend toutes les règles enfreintes d'un coup, avec la ligne visée, et les alertes à part. Chaque
   * constat cite l'identifiant de sa règle. Rien ne change.
   *
   * `POST /v1/claims/{claim}/validate`
   */
  validate(claim: string, params?: types.ClaimsValidateParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimValidation>> {
    return this.requester.request<types.ClaimValidation>({ method: 'POST', path: `/v1/claims/${segment(claim)}/validate`, params, options })
  }

  /**
   * Passer une facture à prêt.
   *
   * Un brouillon invalide répond 422 `claim_invalid`, avec les mêmes `violations` que `validate`.
   * Quand le contrôle complet des actes CCAM signale un forçage (`ccam_check.confirmation_required`
   * de `validate`), montrez-le au praticien et passez `confirm_ccam_forcings` s'il le confirme.
   *
   * `POST /v1/claims/{claim}/finalize`
   */
  finalize(claim: string, params?: types.ClaimsFinalizeParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/finalize`, params, options })
  }

  /**
   * Rouvrir une facture prête.
   *
   * La remet en brouillon pour la corriger, par exemple après une signature refusée. Une facture
   * signée ne se rouvre pas : 409.
   *
   * `POST /v1/claims/{claim}/reopen`
   */
  reopen(claim: string, params?: types.ClaimsReopenParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/reopen`, params, options })
  }

  /**
   * Sécuriser une facture.
   *
   * En mode test, le simulateur signe. Avec `prompt: false`, une CPS sans session carte ouverte
   * répond `card_pin_required` sans attendre la saisie du code porteur au poste. Avec l'appli carte
   * Vitale, la facture se signe sous le contexte de sa lecture ; périmé ou à bout de signatures, il
   * rend `vitale_app_context_expired` ou `vitale_app_signature_limit`, et `vitale_app_context` donne
   * le contexte d'une nouvelle authentification.
   *
   * `POST /v1/claims/{claim}/secure`
   */
  secure(claim: string, params?: types.ClaimsSecureParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/secure`, params, options })
  }

  /**
   * Annuler une facture.
   *
   * Possible jusqu'à la sécurisation. Une facture mise en lot ne s'annule plus.
   *
   * `POST /v1/claims/{claim}/cancel`
   */
  cancel(claim: string, params?: types.ClaimsCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/cancel`, params, options })
  }

  /**
   * Corriger et réémettre une facture rejetée.
   *
   * Copie la facture rejetée en brouillon lié à l'original (`replaces`), avec ses prestations et son
   * contexte. `editable` dit ce que les rejets laissent corriger. La copie se valide et se signe
   * comme une facture neuve, avec un nouveau numéro ; signée, elle remplace l'original, qui passe à
   * `reissued`.
   *
   * `POST /v1/claims/{claim}/reissue`
   */
  reissue(claim: string, params?: types.ClaimsReissueParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/reissue`, params, options })
  }

  /**
   * Scinder un brouillon.
   *
   * Quand des prestations doivent se facturer séparément, la validation refuse le brouillon et
   * propose leur partage (`proposed.split`). Cet appel l'applique : le brouillon garde les
   * prestations de la première facture, les autres partent sur des brouillons nouveaux, liés à lui
   * (`split_from`, `split_into`), avec le même patient et le même contexte. Les prestations gardent
   * leur identifiant. Chaque brouillon se valide et se signe ensuite seul. Le partage est celui des
   * règles : un brouillon que rien ne fait séparer répond 409 `conflict`.
   *
   * `POST /v1/claims/{claim}/split`
   */
  split(claim: string, params?: types.ClaimsSplitParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/claims/${segment(claim)}/split`, params, options })
  }
}

/** Les routes `claimImports` de l'API. */
export class ClaimImportsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Relire le rapport d'un import.
   *
   * `GET /v1/claim-imports/{claimImport}`
   */
  retrieve(claimImport: string, params?: types.ClaimImportsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimImport>> {
    return this.requester.request<types.ClaimImport>({ method: 'GET', path: `/v1/claim-imports/${segment(claimImport)}`, params, options })
  }

  /**
   * Importer des prestations.
   *
   * Un message HPRIM Santé de facturation (contexte FAC) : chaque segment FAC ouvre une facture en
   * brouillon pour son patient, déjà connu. Rend le rapport : factures ouvertes, segments refusés et
   * pourquoi. Le message n'est pas gardé.
   *
   * `POST /v1/claim-imports`
   */
  create(params: types.ClaimImportsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.ClaimImport>> {
    return this.requester.request<types.ClaimImport>({ method: 'POST', path: '/v1/claim-imports', params, options })
  }
}

/** Les routes `complaintReports` de l'API. */
export class ComplaintReportsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les rapports de réclamation.
   *
   * Le tableau de suivi des réclamations : chaque rapport transmis, avec ce que le service d'accueil
   * en a dit.
   *
   * `GET /v1/complaint_reports`
   */
  list(params?: types.ComplaintReportsListParams, options?: RequestOptions): ListPromise<types.ComplaintReport> {
    return this.requester.list<types.ComplaintReport>({ path: '/v1/complaint_reports', params, options })
  }

  /**
   * Créer et transmettre un rapport de réclamation.
   *
   * Pour une facture en tiers payant rejetée, en anomalie, ou en cours depuis assez longtemps, sur
   * une part que son suivi nomme dans `complaint_reports`. Le praticien dit l'objet de sa
   * réclamation (`reason`) ; Ophelix écrit le rapport d'après la facture et ses retours, le chiffre
   * pour son destinataire et le fait partir par la boîte aux lettres du praticien. L'appel vaut
   * confirmation de l'envoi. Le rapport passe `sent`, puis `accepted` ou `rejected` au retour du
   * service d'accueil. 409 quand aucun rapport n'est ouvert sur la part, quand un rapport sur cette
   * part attend déjà son retour, ou, en production, quand la boîte du praticien ou le département de
   * son lieu d'exercice manque. En mode test sans boîte, le simulateur le tient pour parti.
   *
   * `POST /v1/complaint_reports`
   */
  create(params: types.ComplaintReportsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.ComplaintReport>> {
    return this.requester.request<types.ComplaintReport>({ method: 'POST', path: '/v1/complaint_reports', params, options })
  }

  /**
   * Lire un rapport de réclamation.
   *
   * `GET /v1/complaint_reports/{report}`
   */
  retrieve(report: string, params?: types.ComplaintReportsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.ComplaintReport>> {
    return this.requester.request<types.ComplaintReport>({ method: 'GET', path: `/v1/complaint_reports/${segment(report)}`, params, options })
  }

  /**
   * Lire le fichier d'un rapport de réclamation.
   *
   * Le fichier tel qu'il est parti : compressé, puis chiffré pour son destinataire, que lui seul
   * déchiffre.
   *
   * `GET /v1/complaint_reports/{report}/contents`
   */
  contents(report: string, params?: types.ComplaintReportsContentsParams, options?: RequestOptions): Promise<OphelixResponse<types.ComplaintReportContents>> {
    return this.requester.request<types.ComplaintReportContents>({ method: 'GET', path: `/v1/complaint_reports/${segment(report)}/contents`, params, options })
  }
}

/** Les routes `coverages` de l'API. */
export class CoveragesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire une lecture de droits.
   *
   * `GET /v1/coverages/{coverage}`
   */
  retrieve(coverage: string, params?: types.CoveragesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Coverage>> {
    return this.requester.request<types.Coverage>({ method: 'GET', path: `/v1/coverages/${segment(coverage)}`, params, options })
  }

  /**
   * Lire les droits d'un patient.
   *
   * Chaque lecture crée une nouvelle Coverage, et le patient s'il est nouveau. Une Coverage ne se
   * modifie jamais. `source: manual` saisit les droits en mode dégradé.
   *
   * `POST /v1/coverages`
   */
  create(params: types.CoveragesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Coverage>> {
    return this.requester.request<types.Coverage>({ method: 'POST', path: '/v1/coverages', params, options })
  }
}

/** Les routes `digitalPrescriptions` de l'API. */
export class DigitalPrescriptionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire une ordonnance numérique.
   *
   * La prescription récupérée, la facture qui l'exécute, et les traces des échanges avec le
   * téléservice. Chaque lecture se trace.
   *
   * `GET /v1/digital_prescriptions/{digitalPrescription}`
   */
  retrieve(digitalPrescription: string, params?: types.DigitalPrescriptionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.DigitalPrescription>> {
    return this.requester.request<types.DigitalPrescription>({ method: 'GET', path: `/v1/digital_prescriptions/${segment(digitalPrescription)}`, params, options })
  }

  /**
   * Récupérer une ordonnance numérique.
   *
   * D'après l'identifiant relevé sur l'ordonnance, le téléservice rend la prescription : date,
   * prescripteur, bénéficiaire, ce qui est prescrit. Avec `claim`, l'ordonnance se rattache à la
   * facture pas encore signée qui l'exécute, et son exécution se déclare à la signature. Une
   * ordonnance que le téléservice ne rend pas répond `digital_prescription_fault`, avec son code
   * sous `fault` : la facture reste possible d'après l'ordonnance papier. En production, le
   * téléservice n'est pas encore raccordé (`engine_unavailable`).
   *
   * `POST /v1/digital_prescriptions`
   */
  create(params: types.DigitalPrescriptionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.DigitalPrescription>> {
    return this.requester.request<types.DigitalPrescription>({ method: 'POST', path: '/v1/digital_prescriptions', params, options })
  }

  /**
   * Déclarer l'exécution d'une ordonnance numérique.
   *
   * Ophelix la déclare de lui-même à la signature de la facture rattachée. Cette route la refait
   * après un refus (`execution_fault`), ou la fait pour une facture signée sans rattachement. La
   * facture doit être signée et porter le prescripteur de l'ordonnance. Un refus du téléservice
   * répond `digital_prescription_fault` et se garde sur l'ordonnance.
   *
   * `POST /v1/digital_prescriptions/{digitalPrescription}/execution`
   */
  execution(digitalPrescription: string, params?: types.DigitalPrescriptionsExecutionParams, options?: RequestOptions): Promise<OphelixResponse<types.DigitalPrescription>> {
    return this.requester.request<types.DigitalPrescription>({ method: 'POST', path: `/v1/digital_prescriptions/${segment(digitalPrescription)}/execution`, params, options })
  }
}

/** Les routes `events` de l'API. */
export class EventsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les événements.
   *
   * Du plus récent au plus ancien. `type` accepte un joker : `claim.*`. `object` retient les
   * événements d'un objet, `request` ceux d'une requête, `created[gte]` et `created[lte]` bornent la
   * date, en secondes depuis l'époque Unix.
   *
   * `GET /v1/events`
   */
  list(params?: types.EventsListParams, options?: RequestOptions): ListPromise<types.Event> {
    return this.requester.list<types.Event>({ path: '/v1/events', params, options })
  }

  /**
   * Lire un événement.
   *
   * `GET /v1/events/{event}`
   */
  retrieve(event: string, params?: types.EventsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Event>> {
    return this.requester.request<types.Event>({ method: 'GET', path: `/v1/events/${segment(event)}`, params, options })
  }
}

/** Les routes `insiBatches` de l'API. */
export class InsiBatchesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un lot d'INS à vérifier.
   *
   * `GET /v1/insi_batches/{insiBatch}`
   */
  retrieve(insiBatch: string, params?: types.InsiBatchesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.InsiBatch>> {
    return this.requester.request<types.InsiBatch>({ method: 'GET', path: `/v1/insi_batches/${segment(insiBatch)}`, params, options })
  }

  /**
   * Lister les lots d'INS à vérifier.
   *
   * Les lots déposés, du plus récent au plus ancien, avec l'état et le résultat de chacun.
   *
   * `GET /v1/insi_batches`
   */
  list(params?: types.InsiBatchesListParams, options?: RequestOptions): ListPromise<types.InsiBatch> {
    return this.requester.list<types.InsiBatch>({ path: '/v1/insi_batches', params, options })
  }

  /**
   * Déposer un lot d'INS à vérifier.
   *
   * Chaque vérification porte un patient dont la fiche garde l'INS, ou un INS et ses traits. Le
   * service rend une estimation du délai de traitement : le résultat se demande après
   * `retrieve_after`, jamais avant.
   *
   * `POST /v1/insi_batches`
   */
  create(params: types.InsiBatchesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.InsiBatch>> {
    return this.requester.request<types.InsiBatch>({ method: 'POST', path: '/v1/insi_batches', params, options })
  }

  /**
   * Demander le résultat d'un lot.
   *
   * Avant `retrieve_after`, la demande répond `insi_batch_not_ready`. Un lot que le service n'a pas
   * encore traité reste `pending`, avec un nouveau `retrieve_after`. Traité, il rend le résultat de
   * chaque vérification, et la fiche de chaque patient du lot le garde.
   *
   * `POST /v1/insi_batches/{insiBatch}/retrieve`
   */
  collectResults(insiBatch: string, params?: types.InsiBatchesCollectResultsParams, options?: RequestOptions): Promise<OphelixResponse<types.InsiBatch>> {
    return this.requester.request<types.InsiBatch>({ method: 'POST', path: `/v1/insi_batches/${segment(insiBatch)}/retrieve`, params, options })
  }
}

/** Les routes `insiCalls` de l'API. */
export class InsiCallsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un appel à INSi.
   *
   * L'opération, ce qu'elle a donné, l'identité trouvée, et chaque requête envoyée au service avec
   * sa réponse. Une erreur `insi_fault` ou `insi_response_unusable` cite l'appel sous `insi_call`.
   *
   * `GET /v1/insi_calls/{insiCall}`
   */
  retrieve(insiCall: string, params?: types.InsiCallsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.InsiCall>> {
    return this.requester.request<types.InsiCall>({ method: 'GET', path: `/v1/insi_calls/${segment(insiCall)}`, params, options })
  }

  /**
   * Appeler INSi.
   *
   * `search` cherche l'INS d'un patient avec sa carte Vitale (`card`, et `beneficiary_rank` quand
   * elle porte plusieurs bénéficiaires) ou par ses traits (`traits`). Une recherche fait parfois
   * plusieurs requêtes : avec le nom de naissance puis le nom usuel, avec chaque prénom puis tous,
   * avec le lieu de naissance quand plusieurs identités répondent. Trouvée, l'identité se garde sur
   * la fiche du patient, qui passe à `retrieved`. `verify` vérifie l'INS et les traits de la fiche
   * d'un patient, ou ceux donnés. Un patient inconnu du service rend `not_found`, sans erreur.
   *
   * `POST /v1/insi_calls`
   */
  create(params: types.InsiCallsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.InsiCall>> {
    return this.requester.request<types.InsiCall>({ method: 'POST', path: '/v1/insi_calls', params, options })
  }
}

/** Les routes `invoices` de l'API. */
export class InvoicesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les factures d'Ophelix.
   *
   * `GET /v1/invoices`
   */
  list(params?: types.InvoicesListParams, options?: RequestOptions): ListPromise<types.Invoice> {
    return this.requester.list<types.Invoice>({ path: '/v1/invoices', params, options })
  }

  /**
   * Lire une facture d'Ophelix.
   *
   * `GET /v1/invoices/{invoice}`
   */
  retrieve(invoice: string, params?: types.InvoicesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Invoice>> {
    return this.requester.request<types.Invoice>({ method: 'GET', path: `/v1/invoices/${segment(invoice)}`, params, options })
  }
}

/** Les routes `usage` de l'API. */
export class UsageService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire la consommation d'un mois.
   *
   * Les FSE transmises du mois, par spécialité et par praticien, au prix de la grille appliquée à
   * l'organisation et sous le plafond mensuel de chaque praticien. Tant que le mois court, `total`
   * est la facture prévisionnelle. En mode test, une simulation sur la même grille, jamais facturée.
   *
   * `GET /v1/usage`
   */
  retrieve(params?: types.UsageRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Usage>> {
    return this.requester.request<types.Usage>({ method: 'GET', path: '/v1/usage', params, options })
  }
}

/** Les routes `onboardingSessions` de l'API. */
export class OnboardingSessionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les sessions d'embarquement.
   *
   * `GET /v1/onboarding-sessions`
   */
  list(params?: types.OnboardingSessionsListParams, options?: RequestOptions): ListPromise<types.OnboardingSession> {
    return this.requester.list<types.OnboardingSession>({ path: '/v1/onboarding-sessions', params, options })
  }

  /**
   * Ouvrir une session d'embarquement.
   *
   * Rend `url`, la page hébergée par Ophelix où envoyer le praticien : il y installe l'agent sur le
   * poste du cabinet, lit sa carte CPS, choisit sa situation d'exercice et voit si sa
   * télétransmission est prête, puis la page le renvoie vers `return_url`. Le lien vaut une journée
   * et se rouvre autant de fois qu'il faut : la progression est gardée. `url` ne se rend qu'ici.
   *
   * `POST /v1/onboarding-sessions`
   */
  create(params: types.OnboardingSessionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.OnboardingSession>> {
    return this.requester.request<types.OnboardingSession>({ method: 'POST', path: '/v1/onboarding-sessions', params, options })
  }

  /**
   * Lire une session d'embarquement.
   *
   * Dit où en est le praticien : `current_step`, le poste, le praticien et la situation retenus.
   *
   * `GET /v1/onboarding-sessions/{session}`
   */
  retrieve(session: string, params?: types.OnboardingSessionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.OnboardingSession>> {
    return this.requester.request<types.OnboardingSession>({ method: 'GET', path: `/v1/onboarding-sessions/${segment(session)}`, params, options })
  }

  /**
   * Expirer une session d'embarquement.
   *
   * Le lien ne s'ouvre plus : la page renvoie vers `refresh_url`. Une session terminée ne s'expire
   * pas.
   *
   * `POST /v1/onboarding-sessions/{session}/expire`
   */
  expire(session: string, params?: types.OnboardingSessionsExpireParams, options?: RequestOptions): Promise<OphelixResponse<types.OnboardingSession>> {
    return this.requester.request<types.OnboardingSession>({ method: 'POST', path: `/v1/onboarding-sessions/${segment(session)}/expire`, params, options })
  }
}

/** Les routes `patients` de l'API. */
export class PatientsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Qualifier l'identité d'un patient.
   *
   * Rattache la recherche INSi qui a trouvé le patient, la pièce d'identité qu'il présente, et dit
   * son identité douteuse ou fictive. Le statut en découle : `qualified` avec un INS de type NIR et
   * une pièce à haut niveau de confiance. Seule une identité qualifiée rend son matricule INS en
   * entier.
   *
   * `POST /v1/patients/{patient}/identity`
   */
  identity(patient: string, params?: types.PatientsIdentityParams, options?: RequestOptions): Promise<OphelixResponse<types.Patient>> {
    return this.requester.request<types.Patient>({ method: 'POST', path: `/v1/patients/${segment(patient)}/identity`, params, options })
  }

  /**
   * Exporter les données d'un patient.
   *
   * Tout ce qu'Ophelix garde d'un patient : identité, lectures de droits, factures et prestations,
   * devis, ententes préalables, paiements, rejets et rapports de réclamation, ordonnances
   * numériques, enveloppes de dépistage, et chaque appel aux téléservices fait pour lui. L'export
   * laisse sa trace dans le journal d'audit.
   *
   * `GET /v1/patients/{patient}/export`
   */
  export(patient: string, params?: types.PatientsExportParams, options?: RequestOptions): Promise<OphelixResponse<types.PatientExport>> {
    return this.requester.request<types.PatientExport>({ method: 'GET', path: `/v1/patients/${segment(patient)}/export`, params, options })
  }

  /**
   * Effacer un patient.
   *
   * Efface ce qui n'est sous aucune obligation de conservation, l'identité comprise quand rien ne
   * reste. Une facture signée reste, avec ce qu'elle cite : `retained` dit pourquoi et jusqu'à
   * quand. Rejouable : un nouvel appel, une fois la conservation finie, efface le reste.
   *
   * `POST /v1/patients/{patient}/erase`
   */
  erase(patient: string, params?: types.PatientsEraseParams, options?: RequestOptions): Promise<OphelixResponse<types.PatientErasure>> {
    return this.requester.request<types.PatientErasure>({ method: 'POST', path: `/v1/patients/${segment(patient)}/erase`, params, options })
  }

  /**
   * Lister les patients.
   *
   * Chaque patient rendu laisse une trace dans le journal d'audit. `birth_date`, `last_name`,
   * `first_name`, `exact` et `ins` font la recherche d'antériorité de l'identité, un champ par trait
   * ; `name` et `nir` retrouvent un patient de facturation. Aucun ne passe l'identité, chiffrée, en
   * clair dans la base.
   *
   * `GET /v1/patients`
   */
  list(params?: types.PatientsListParams, options?: RequestOptions): ListPromise<types.Patient> {
    return this.requester.list<types.Patient>({ path: '/v1/patients', params, options })
  }

  /**
   * Créer un patient.
   *
   * Crée un patient par son identité de santé, sans carte Vitale : les cinq traits stricts de sa
   * pièce d'identité sous `local_traits`, jamais préremplis. L'identité naît provisoire. Une fiche
   * proche (même date de naissance, nom ou prénom égal ou voisin) refuse la création par
   * `patient_possible_duplicate`, sauf `create_anyway: true`. Récupérez ensuite l'INS par `POST
   * /v1/insi_calls` et validez l'identité par `POST /v1/patients/{id}/identity`.
   *
   * `POST /v1/patients`
   */
  create(params?: types.PatientsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Patient>> {
    return this.requester.request<types.Patient>({ method: 'POST', path: '/v1/patients', params, options })
  }

  /**
   * Lire un patient.
   *
   * `GET /v1/patients/{patient}`
   */
  retrieve(patient: string, params?: types.PatientsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Patient>> {
    return this.requester.request<types.Patient>({ method: 'GET', path: `/v1/patients/${segment(patient)}`, params, options })
  }

  /**
   * Tenir la complémentaire de la fiche d'un patient.
   *
   * La fiche garde la complémentaire du patient d'une visite à l'autre. Une facture la prend pour
   * support quand elle porte `complementary.patient_file`. Changer `organization` efface les champs
   * que la requête ne redonne pas, et retire la convention retenue des brouillons qui s'en servent.
   *
   * `PATCH /v1/patients/{patient}`
   */
  update(patient: string, params: types.PatientsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Patient>> {
    return this.requester.request<types.Patient>({ method: 'PATCH', path: `/v1/patients/${segment(patient)}`, params, options })
  }

  /**
   * Lister les droits lus d'un patient.
   *
   * Du plus récent au plus ancien : la première Coverage est la dernière lecture.
   *
   * `GET /v1/patients/{patient}/coverages`
   */
  coverages(patient: string, params?: types.PatientsCoveragesParams, options?: RequestOptions): ListPromise<types.Coverage> {
    return this.requester.list<types.Coverage>({ path: `/v1/patients/${segment(patient)}/coverages`, params, options })
  }
}

/** Les routes `payments` de l'API. */
export class PaymentsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les paiements.
   *
   * Ce que les retours de paiement versent ou retiennent, du plus récent au plus ancien.
   *
   * `GET /v1/payments`
   */
  list(params?: types.PaymentsListParams, options?: RequestOptions): ListPromise<types.Payment> {
    return this.requester.list<types.Payment>({ path: '/v1/payments', params, options })
  }

  /**
   * Lire un paiement.
   *
   * `GET /v1/payments/{payment}`
   */
  retrieve(payment: string, params?: types.PaymentsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Payment>> {
    return this.requester.request<types.Payment>({ method: 'GET', path: `/v1/payments/${segment(payment)}`, params, options })
  }

  /**
   * Rapprocher un paiement à la main.
   *
   * Rattache à une facture un retour que le rapprochement automatique n'a pas reconnu : ce paiement
   * et tout ce que porte le même retour. Rend la facture, dans son nouvel état.
   *
   * `POST /v1/payments/{payment}/match`
   */
  match(payment: string, params: types.PaymentsMatchParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/payments/${segment(payment)}/match`, params, options })
  }
}

/** Les routes `payouts` de l'API. */
export class PayoutsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les virements.
   *
   * Les virements que les retours de paiement annoncent, du plus récent au plus ancien, avec leur
   * rapprochement et leurs écarts.
   *
   * `GET /v1/payouts`
   */
  list(params?: types.PayoutsListParams, options?: RequestOptions): ListPromise<types.Payout> {
    return this.requester.list<types.Payout>({ path: '/v1/payouts', params, options })
  }

  /**
   * Lire un virement.
   *
   * `GET /v1/payouts/{payout}`
   */
  retrieve(payout: string, params?: types.PayoutsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Payout>> {
    return this.requester.request<types.Payout>({ method: 'GET', path: `/v1/payouts/${segment(payout)}`, params, options })
  }

  /**
   * Pointer un virement à la main.
   *
   * Avec `bank_transaction`, rattache ce crédit du relevé au virement. Sans lui, pointe le virement
   * tel quel, vu sur le compte. Le virement passe à `reconciled`, ses écarts gardés.
   *
   * `POST /v1/payouts/{payout}/reconcile`
   */
  reconcile(payout: string, params?: types.PayoutsReconcileParams, options?: RequestOptions): Promise<OphelixResponse<types.Payout>> {
    return this.requester.request<types.Payout>({ method: 'POST', path: `/v1/payouts/${segment(payout)}/reconcile`, params, options })
  }
}

/** Les routes `practices` de l'API. */
export class PracticesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les cabinets rattachés.
   *
   * `GET /v1/practices`
   */
  list(params?: types.PracticesListParams, options?: RequestOptions): ListPromise<types.Practice> {
    return this.requester.list<types.Practice>({ path: '/v1/practices', params, options })
  }

  /**
   * Lire un cabinet rattaché.
   *
   * `GET /v1/practices/{practice}`
   */
  retrieve(practice: string, params?: types.PracticesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Practice>> {
    return this.requester.request<types.Practice>({ method: 'GET', path: `/v1/practices/${segment(practice)}`, params, options })
  }
}

/** Les routes `practitioners` de l'API. */
export class PractitionersService {
  readonly situations: PractitionersSituationsService

  constructor(protected readonly requester: Requester) {
    this.situations = new PractitionersSituationsService(requester)
  }

  /**
   * Lister les praticiens.
   *
   * `GET /v1/practitioners`
   */
  list(params?: types.PractitionersListParams, options?: RequestOptions): ListPromise<types.Practitioner> {
    return this.requester.list<types.Practitioner>({ path: '/v1/practitioners', params, options })
  }

  /**
   * Lire une carte de praticien.
   *
   * Crée le praticien avec toutes ses situations, ou le remet à jour s'il existe déjà. Ses
   * situations viennent de la carte et ne se saisissent pas.
   *
   * `POST /v1/practitioners`
   */
  create(params: types.PractitionersCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Practitioner>> {
    return this.requester.request<types.Practitioner>({ method: 'POST', path: '/v1/practitioners', params, options })
  }

  /**
   * Lire un praticien.
   *
   * `GET /v1/practitioners/{practitioner}`
   */
  retrieve(practitioner: string, params?: types.PractitionersRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Practitioner>> {
    return this.requester.request<types.Practitioner>({ method: 'GET', path: `/v1/practitioners/${segment(practitioner)}`, params, options })
  }

  /**
   * Modifier un praticien.
   *
   * Règle l'heure de l'envoi quotidien de ses lots. Le reste vient de sa carte.
   *
   * `PATCH /v1/practitioners/{practitioner}`
   */
  update(practitioner: string, params: types.PractitionersUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Practitioner>> {
    return this.requester.request<types.Practitioner>({ method: 'PATCH', path: `/v1/practitioners/${segment(practitioner)}`, params, options })
  }

  /**
   * Suspendre un praticien.
   *
   * Une relecture de sa carte ne lève pas la suspension.
   *
   * `POST /v1/practitioners/{practitioner}/suspend`
   */
  suspend(practitioner: string, params?: types.PractitionersSuspendParams, options?: RequestOptions): Promise<OphelixResponse<types.Practitioner>> {
    return this.requester.request<types.Practitioner>({ method: 'POST', path: `/v1/practitioners/${segment(practitioner)}/suspend`, params, options })
  }

  /**
   * Lever une suspension.
   *
   * `POST /v1/practitioners/{practitioner}/reactivate`
   */
  reactivate(practitioner: string, params?: types.PractitionersReactivateParams, options?: RequestOptions): Promise<OphelixResponse<types.Practitioner>> {
    return this.requester.request<types.Practitioner>({ method: 'POST', path: `/v1/practitioners/${segment(practitioner)}/reactivate`, params, options })
  }
}

/** Les routes `prescriptionSlips` de l'API. */
export class PrescriptionSlipsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Éditer le bordereau d'accompagnement des ordonnances.
   *
   * Pour un auxiliaire médical ou un fournisseur, qui adresse ses ordonnances à la caisse : les
   * feuilles de soins électroniques des lots envoyés sur la période, rangées par régime, par
   * organisme, par lot puis par numéro de facture, avec le nombre de feuilles et d'ordonnances de
   * chaque bordereau. Une facture dont les pièces sont parties par SCOR n'y figure pas. La réponse
   * porte le numéro d'immatriculation entier de chaque assuré : elle demande les droits de lire les
   * factures et les patients, et chaque lecture est tracée.
   *
   * `GET /v1/prescription-slips`
   */
  retrieve(params?: types.PrescriptionSlipsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.PrescriptionSlip>> {
    return this.requester.request<types.PrescriptionSlip>({ method: 'GET', path: '/v1/prescription-slips', params, options })
  }
}

/** Les routes `priorAgreements` de l'API. */
export class PriorAgreementsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les demandes d'entente préalable.
   *
   * `GET /v1/prior-agreements`
   */
  list(params?: types.PriorAgreementsListParams, options?: RequestOptions): ListPromise<types.PriorAgreement> {
    return this.requester.list<types.PriorAgreement>({ path: '/v1/prior-agreements', params, options })
  }

  /**
   * Préparer une demande d'entente préalable.
   *
   * Sur un devis, elle en reprend le praticien, le patient et les lignes. Sans devis, elle nomme ses
   * actes.
   *
   * `POST /v1/prior-agreements`
   */
  create(params?: types.PriorAgreementsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'POST', path: '/v1/prior-agreements', params, options })
  }

  /**
   * Lire une demande d'entente préalable.
   *
   * `GET /v1/prior-agreements/{agreement}`
   */
  retrieve(agreement: string, params?: types.PriorAgreementsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'GET', path: `/v1/prior-agreements/${segment(agreement)}`, params, options })
  }

  /**
   * Envoyer une demande d'entente préalable.
   *
   * `paper` retient la date d'envoi du formulaire. `online` passe par le simulateur en mode test ;
   * le téléservice n'est pas encore raccordé en production : 503.
   *
   * `POST /v1/prior-agreements/{agreement}/send`
   */
  send(agreement: string, params: types.PriorAgreementsSendParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'POST', path: `/v1/prior-agreements/${segment(agreement)}/send`, params, options })
  }

  /**
   * Enregistrer la réponse de la caisse.
   *
   * Accord ou refus d'une demande envoyée. Le silence au-delà du délai l'accorde de lui-même.
   *
   * `POST /v1/prior-agreements/{agreement}/answer`
   */
  answer(agreement: string, params: types.PriorAgreementsAnswerParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'POST', path: `/v1/prior-agreements/${segment(agreement)}/answer`, params, options })
  }

  /**
   * Annuler une demande d'entente préalable.
   *
   * `POST /v1/prior-agreements/{agreement}/cancel`
   */
  cancel(agreement: string, params?: types.PriorAgreementsCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.PriorAgreement>> {
    return this.requester.request<types.PriorAgreement>({ method: 'POST', path: `/v1/prior-agreements/${segment(agreement)}/cancel`, params, options })
  }
}

/** Les routes `quotes` de l'API. */
export class QuotesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les devis.
   *
   * Chaque devis rendu laisse une trace dans le journal d'audit.
   *
   * `GET /v1/quotes`
   */
  list(params?: types.QuotesListParams, options?: RequestOptions): ListPromise<types.Quote> {
    return this.requester.list<types.Quote>({ path: '/v1/quotes', params, options })
  }

  /**
   * Ouvrir un devis.
   *
   * Mêmes champs qu'une facture. Les parts s'estiment par les règles de la facture, à la date
   * prévue.
   *
   * `POST /v1/quotes`
   */
  create(params: types.QuotesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'POST', path: '/v1/quotes', params, options })
  }

  /**
   * Lire un devis.
   *
   * `GET /v1/quotes/{quote}`
   */
  retrieve(quote: string, params?: types.QuotesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'GET', path: `/v1/quotes/${segment(quote)}`, params, options })
  }

  /**
   * Modifier un brouillon de devis.
   *
   * `lines`, quand il est donné, remplace toutes les lignes. Les parts se réestiment.
   *
   * `PATCH /v1/quotes/{quote}`
   */
  update(quote: string, params?: types.QuotesUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'PATCH', path: `/v1/quotes/${segment(quote)}`, params, options })
  }

  /**
   * Remettre un devis au patient.
   *
   * Les parts s'estiment une dernière fois, puis le devis ne se modifie plus.
   *
   * `POST /v1/quotes/{quote}/finalize`
   */
  finalize(quote: string, params?: types.QuotesFinalizeParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'POST', path: `/v1/quotes/${segment(quote)}/finalize`, params, options })
  }

  /**
   * Le patient accepte le devis.
   *
   * Passé `valid_until`, le devis expire et répond 409.
   *
   * `POST /v1/quotes/{quote}/accept`
   */
  accept(quote: string, params?: types.QuotesAcceptParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'POST', path: `/v1/quotes/${segment(quote)}/accept`, params, options })
  }

  /**
   * Le patient refuse le devis.
   *
   * `POST /v1/quotes/{quote}/decline`
   */
  decline(quote: string, params?: types.QuotesDeclineParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'POST', path: `/v1/quotes/${segment(quote)}/decline`, params, options })
  }

  /**
   * Annuler un devis.
   *
   * `POST /v1/quotes/{quote}/cancel`
   */
  cancel(quote: string, params?: types.QuotesCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.Quote>> {
    return this.requester.request<types.Quote>({ method: 'POST', path: `/v1/quotes/${segment(quote)}/cancel`, params, options })
  }

  /**
   * Facturer un devis accepté.
   *
   * Ouvre la facture en brouillon, avec les lignes du devis à la date des soins et l'entente
   * préalable du devis sur chaque ligne. Rend la facture.
   *
   * `POST /v1/quotes/{quote}/invoice`
   */
  invoice(quote: string, params?: types.QuotesInvoiceParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/quotes/${segment(quote)}/invoice`, params, options })
  }
}

/** Les routes `rejections` de l'API. */
export class RejectionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les rejets.
   *
   * Ce que les organismes refusent ou diffèrent, avec le motif qu'ils donnent et ce qui se corrige,
   * du plus récent au plus ancien.
   *
   * `GET /v1/rejections`
   */
  list(params?: types.RejectionsListParams, options?: RequestOptions): ListPromise<types.Rejection> {
    return this.requester.list<types.Rejection>({ path: '/v1/rejections', params, options })
  }

  /**
   * Lire un rejet.
   *
   * `GET /v1/rejections/{rejection}`
   */
  retrieve(rejection: string, params?: types.RejectionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Rejection>> {
    return this.requester.request<types.Rejection>({ method: 'GET', path: `/v1/rejections/${segment(rejection)}`, params, options })
  }

  /**
   * Rapprocher un rejet à la main.
   *
   * Rattache à une facture un retour que le rapprochement automatique n'a pas reconnu : ce rejet et
   * tout ce que porte le même retour. Rend la facture, dans son nouvel état.
   *
   * `POST /v1/rejections/{rejection}/match`
   */
  match(rejection: string, params: types.RejectionsMatchParams, options?: RequestOptions): Promise<OphelixResponse<types.Claim>> {
    return this.requester.request<types.Claim>({ method: 'POST', path: `/v1/rejections/${segment(rejection)}/match`, params, options })
  }
}

/** Les routes `remittances` de l'API. */
export class RemittancesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les retours de paiement.
   *
   * Les fichiers de retours reçus, du plus récent au plus ancien, avec leurs écarts.
   *
   * `GET /v1/remittances`
   */
  list(params?: types.RemittancesListParams, options?: RequestOptions): ListPromise<types.Remittance> {
    return this.requester.list<types.Remittance>({ path: '/v1/remittances', params, options })
  }

  /**
   * Lire un retour de paiement.
   *
   * `GET /v1/remittances/{remittance}`
   */
  retrieve(remittance: string, params?: types.RemittancesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Remittance>> {
    return this.requester.request<types.Remittance>({ method: 'GET', path: `/v1/remittances/${segment(remittance)}`, params, options })
  }
}

/** Les routes `replacementSessions` de l'API. */
export class ReplacementSessionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les sessions de remplacement.
   *
   * `GET /v1/replacement-sessions`
   */
  list(params?: types.ReplacementSessionsListParams, options?: RequestOptions): ListPromise<types.ReplacementSession> {
    return this.requester.list<types.ReplacementSession>({ path: '/v1/replacement-sessions', params, options })
  }

  /**
   * Ouvrir une session de remplacement.
   *
   * Le titulaire déclare son remplaçant, par son identifiant national saisi ou par le praticien que
   * la lecture de sa carte a créé. Tant que la session est ouverte, le remplaçant facture sous une
   * situation du titulaire, avec sa propre carte. Une session close du même titulaire pour le même
   * remplaçant se rouvre : l'appel rend alors la même session. `card` est la CPS de qui agit, lue à
   * l'appel : seule celle du titulaire prépare une session.
   *
   * `POST /v1/replacement-sessions`
   */
  create(params: types.ReplacementSessionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.ReplacementSession>> {
    return this.requester.request<types.ReplacementSession>({ method: 'POST', path: '/v1/replacement-sessions', params, options })
  }

  /**
   * Lire une session de remplacement.
   *
   * `GET /v1/replacement-sessions/{session}`
   */
  retrieve(session: string, params?: types.ReplacementSessionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.ReplacementSession>> {
    return this.requester.request<types.ReplacementSession>({ method: 'GET', path: `/v1/replacement-sessions/${segment(session)}`, params, options })
  }

  /**
   * Modifier une session de remplacement.
   *
   * Le titulaire mémorise ou corrige le rythme du remplacement : ses périodes, et les jours de la
   * semaine d'un remplacement régulier. Seul le titulaire modifie : `card` est la CPS de qui agit,
   * et toute autre carte que la sienne, celle du remplaçant comprise, est refusée.
   *
   * `POST /v1/replacement-sessions/{session}`
   */
  update(session: string, params: types.ReplacementSessionsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.ReplacementSession>> {
    return this.requester.request<types.ReplacementSession>({ method: 'POST', path: `/v1/replacement-sessions/${segment(session)}`, params, options })
  }

  /**
   * Clore une session de remplacement.
   *
   * Le remplaçant ne facture plus au nom du titulaire. `pending_claim_count` dit les factures de la
   * session qui ne sont pas encore en lot. Avec `purge`, l'identifiant déclaré du remplaçant et le
   * rythme mémorisé sont supprimés et la session ne se rouvre plus. Seul le titulaire clôt et
   * supprime : `card` est la CPS de qui agit, et toute autre carte que la sienne est refusée.
   *
   * `POST /v1/replacement-sessions/{session}/close`
   */
  close(session: string, params: types.ReplacementSessionsCloseParams, options?: RequestOptions): Promise<OphelixResponse<types.ReplacementSession>> {
    return this.requester.request<types.ReplacementSession>({ method: 'POST', path: `/v1/replacement-sessions/${segment(session)}/close`, params, options })
  }
}

/** Les routes `screeningEnvelopes` de l'API. */
export class ScreeningEnvelopesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les enveloppes du dépistage.
   *
   * `GET /v1/screening_envelopes`
   */
  list(params?: types.ScreeningEnvelopesListParams, options?: RequestOptions): ListPromise<types.ScreeningEnvelope> {
    return this.requester.list<types.ScreeningEnvelope>({ path: '/v1/screening_envelopes', params, options })
  }

  /**
   * Composer une enveloppe du dépistage.
   *
   * Chez l'orthoptiste, depuis sa rétinographie télétransmise (AMY 6,7) signée en SESAM-Vitale ou en
   * mode dégradé : les quatre clichés, les coordonnées du prescripteur et du patient, les données
   * cliniques d'orientation et le compte rendu, ces deux derniers facultatifs. Le fichier des
   * données administratives vient de la facture. L'enveloppe attend son envoi (`draft`).
   *
   * `POST /v1/screening_envelopes`
   */
  create(params: types.ScreeningEnvelopesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: '/v1/screening_envelopes', params, options })
  }

  /**
   * Lire une enveloppe du dépistage.
   *
   * `GET /v1/screening_envelopes/{envelope}`
   */
  retrieve(envelope: string, params?: types.ScreeningEnvelopesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'GET', path: `/v1/screening_envelopes/${segment(envelope)}`, params, options })
  }

  /**
   * Lire le contenu d'une enveloppe du dépistage.
   *
   * Les clichés, les données cliniques, le compte rendu de l'orthoptiste, les coordonnées du patient
   * et du prescripteur, et le fichier des données administratives lu : identification du
   * bénéficiaire et contexte de facturation à montrer avant de facturer la lecture. Chez
   * l'orthoptiste, l'archive telle qu'elle part. Des numéros d'immatriculation entiers : chaque
   * lecture se trace, et une consultation de support ne l'obtient pas.
   *
   * `GET /v1/screening_envelopes/{envelope}/contents`
   */
  contents(envelope: string, params?: types.ScreeningEnvelopesContentsParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelopeContents>> {
    return this.requester.request<types.ScreeningEnvelopeContents>({ method: 'GET', path: `/v1/screening_envelopes/${segment(envelope)}/contents`, params, options })
  }

  /**
   * Demander les droits du bénéficiaire à ADRi.
   *
   * Chez l'ophtalmologiste, en maladie et en maternité seulement : Ophelix interroge le service ADRi
   * avec l'identification que porte le fichier des données administratives de l'enveloppe reçue, et
   * rattache à l'enveloppe la couverture qui en naît (`rights_coverage`). La feuille de la lecture
   * s'appuie alors sur elle, et le fichier ne donne plus que le contexte de facturation. Hors
   * maladie et maternité, 409. Une faute d'ADRi (`adri_fault`, `adri_response_unusable`) ne rattache
   * rien : la feuille se prépare d'après le fichier.
   *
   * `POST /v1/screening_envelopes/{envelope}/rights`
   */
  rights(envelope: string, params: types.ScreeningEnvelopesRightsParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: `/v1/screening_envelopes/${segment(envelope)}/rights`, params, options })
  }

  /**
   * Déposer une enveloppe reçue.
   *
   * Chez l'ophtalmologiste, la pièce jointe `IHE_XDM.zip` d'un courriel du dispositif reçu hors
   * d'une boîte MSSanté réglée dans Ophelix. Sa structure et son fichier des données administratives
   * se contrôlent, ses éléments s'extraient, l'archive elle-même ne se garde pas. Une enveloppe
   * illisible répond 422 sur `archive` : l'ophtalmologiste se tourne vers l'orthoptiste.
   *
   * `POST /v1/screening_envelopes/import`
   */
  import(params: types.ScreeningEnvelopesImportParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: '/v1/screening_envelopes/import', params, options })
  }

  /**
   * Envoyer une enveloppe du dépistage.
   *
   * Par la boîte MSSanté du praticien, avec un objet `[CRRTN][id]` et une demande d'accusé de
   * réception. L'enveloppe passe `sending`, puis `sent` une fois remise au serveur, puis
   * `acknowledged` à l'accusé de l'ophtalmologiste. Une enveloppe `failed` se renvoie. En mode test
   * sans boîte MSSanté, le simulateur la tient pour remise.
   *
   * `POST /v1/screening_envelopes/{envelope}/send`
   */
  send(envelope: string, params?: types.ScreeningEnvelopesSendParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: `/v1/screening_envelopes/${segment(envelope)}/send`, params, options })
  }

  /**
   * Rattacher la facture de la lecture.
   *
   * Chez l'ophtalmologiste, la facture de la lecture différée (BGQP140) tirée de l'enveloppe reçue :
   * les deux factures du dépistage sont alors liées par l'enveloppe. Sans `claim`, Ophelix prépare
   * la feuille brouillon de la lecture d'après le fichier des données administratives : le patient
   * et ses droits saisis, la nature d'assurance et son contexte, l'acte BGQP140. Le praticien la
   * complète et la signe ; elle part en SESAM sans Vitale.
   *
   * `POST /v1/screening_envelopes/{envelope}/reading_claim`
   */
  readingClaim(envelope: string, params?: types.ScreeningEnvelopesReadingClaimParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningEnvelope>> {
    return this.requester.request<types.ScreeningEnvelope>({ method: 'POST', path: `/v1/screening_envelopes/${segment(envelope)}/reading_claim`, params, options })
  }
}

/** Les routes `screeningFiles` de l'API. */
export class ScreeningFilesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un fichier du dépistage de la rétinopathie.
   *
   * Pour un ophtalmologiste qui facture la lecture différée d'une rétinographie (BGQP140) : le
   * fichier des données administratives que l'orthoptiste a joint à l'enveloppe du volet CRRTN se
   * contrôle et se lit. La réponse rend l'identification du bénéficiaire et le contexte de
   * facturation à montrer, et les parties du fichier qui servent à facturer selon la nature
   * d'assurance et la réponse du téléservice ADR. Un fichier mal formé, d'une autre version ou
   * incomplet est refusé en entier (422 sur `contents`) : l'ophtalmologiste se tourne vers
   * l'orthoptiste. Rien n'est gardé.
   *
   * `POST /v1/screening-files/read`
   */
  read(params: types.ScreeningFilesReadParams, options?: RequestOptions): Promise<OphelixResponse<types.ScreeningFile>> {
    return this.requester.request<types.ScreeningFile>({ method: 'POST', path: '/v1/screening-files/read', params, options })
  }
}

/** Les routes `sites` de l'API. */
export class SitesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les sites.
   *
   * `GET /v1/sites`
   */
  list(params?: types.SitesListParams, options?: RequestOptions): ListPromise<types.Site> {
    return this.requester.list<types.Site>({ path: '/v1/sites', params, options })
  }

  /**
   * Créer un site.
   *
   * Un lieu de la structure : centre de santé, maison de santé, cabinet de groupe. Son numéro de
   * structure range sous lui, d'office, les situations d'exercice dont la carte CPS porte ce numéro,
   * avec leurs factures et leurs lots. Deux sites ouverts ne portent pas le même numéro.
   *
   * `POST /v1/sites`
   */
  create(params: types.SitesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.Site>> {
    return this.requester.request<types.Site>({ method: 'POST', path: '/v1/sites', params, options })
  }

  /**
   * Le tableau consolidé des sites.
   *
   * Pour chaque site : ses praticiens, ses postes, et sur la période ses factures parties, leur
   * montant, ses rejets et ses lots. Que des comptes, aucune facture ni aucun patient.
   *
   * `GET /v1/sites/overview`
   */
  overview(params?: types.SitesOverviewParams, options?: RequestOptions): Promise<OphelixResponse<types.SiteOverview>> {
    return this.requester.request<types.SiteOverview>({ method: 'GET', path: '/v1/sites/overview', params, options })
  }

  /**
   * Lire un site.
   *
   * `GET /v1/sites/{site}`
   */
  retrieve(site: string, params?: types.SitesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Site>> {
    return this.requester.request<types.Site>({ method: 'GET', path: `/v1/sites/${segment(site)}`, params, options })
  }

  /**
   * Modifier un site.
   *
   * Changer son numéro de structure range à nouveau les situations : celles du nouveau numéro le
   * rejoignent, celles de l'ancien le quittent. Un site archivé ne se modifie plus.
   *
   * `POST /v1/sites/{site}`
   */
  update(site: string, params: types.SitesUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Site>> {
    return this.requester.request<types.Site>({ method: 'POST', path: `/v1/sites/${segment(site)}`, params, options })
  }

  /**
   * Archiver un site.
   *
   * Il ne prend plus de situation ni de poste : les siens le quittent. Les factures et les lots déjà
   * faits restent. Un site archivé ne se rouvre pas.
   *
   * `POST /v1/sites/{site}/archive`
   */
  archive(site: string, params?: types.SitesArchiveParams, options?: RequestOptions): Promise<OphelixResponse<types.Site>> {
    return this.requester.request<types.Site>({ method: 'POST', path: `/v1/sites/${segment(site)}/archive`, params, options })
  }
}

/** Les routes `supportingDocumentBatches` de l'API. */
export class SupportingDocumentBatchesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les lots de pièces.
   *
   * Les lots de pièces justificatives SCOR, du plus récent au plus ancien. Ils ne portent ni pièce
   * ni patient : leur nom, leurs compteurs et leur accusé.
   *
   * `GET /v1/supporting-document-batches`
   */
  list(params?: types.SupportingDocumentBatchesListParams, options?: RequestOptions): ListPromise<types.SupportingDocumentBatch> {
    return this.requester.list<types.SupportingDocumentBatch>({ path: '/v1/supporting-document-batches', params, options })
  }

  /**
   * Lire un lot de pièces.
   *
   * `GET /v1/supporting-document-batches/{supportingDocumentBatch}`
   */
  retrieve(supportingDocumentBatch: string, params?: types.SupportingDocumentBatchesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentBatch>> {
    return this.requester.request<types.SupportingDocumentBatch>({ method: 'GET', path: `/v1/supporting-document-batches/${segment(supportingDocumentBatch)}`, params, options })
  }

  /**
   * Traiter un lot de pièces à la main.
   *
   * L'acceptation du praticien pour un lot qui ne peut plus repartir (`manually_handleable`) :
   * refusé ou resté sans réponse après son renvoi, ou gardé trop longtemps par le réseau. Ses pièces
   * encore parties passent à `paper` : elles sont à adresser à la caisse sur papier.
   *
   * `POST /v1/supporting-document-batches/{supportingDocumentBatch}/handle_manually`
   */
  handleManually(supportingDocumentBatch: string, params?: types.SupportingDocumentBatchesHandleManuallyParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentBatch>> {
    return this.requester.request<types.SupportingDocumentBatch>({ method: 'POST', path: `/v1/supporting-document-batches/${segment(supportingDocumentBatch)}/handle_manually`, params, options })
  }
}

/** Les routes `supportingDocumentDiscs` de l'API. */
export class SupportingDocumentDiscsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les disques de pièces.
   *
   * Les disques de pièces justificatives construits pour le repli sur disque, du plus récent au plus
   * ancien.
   *
   * `GET /v1/supporting-document-discs`
   */
  list(params?: types.SupportingDocumentDiscsListParams, options?: RequestOptions): ListPromise<types.SupportingDocumentDisc> {
    return this.requester.list<types.SupportingDocumentDisc>({ path: '/v1/supporting-document-discs', params, options })
  }

  /**
   * Construire un disque de pièces.
   *
   * Réunit les lots de pièces gardés pour le disque d'un praticien en l'archive qu'il grave sur un
   * disque non réinscriptible : un répertoire par régime, par organisme destinataire et par lot de
   * factures, les pages récapitulatives, les bordereaux, les entêtes, les index et les pièces en
   * clair. La réponse dit l'étiquette à porter sur le disque. 409 si aucun lot n'attend.
   *
   * `POST /v1/supporting-document-discs`
   */
  create(params: types.SupportingDocumentDiscsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentDisc>> {
    return this.requester.request<types.SupportingDocumentDisc>({ method: 'POST', path: '/v1/supporting-document-discs', params, options })
  }

  /**
   * Lire un disque de pièces.
   *
   * `GET /v1/supporting-document-discs/{supportingDocumentDisc}`
   */
  retrieve(supportingDocumentDisc: string, params?: types.SupportingDocumentDiscsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentDisc>> {
    return this.requester.request<types.SupportingDocumentDisc>({ method: 'GET', path: `/v1/supporting-document-discs/${segment(supportingDocumentDisc)}`, params, options })
  }

  /**
   * Lire l'archive d'un disque.
   *
   * Le ZIP à graver, encodé en base 64. Il porte le numéro d'immatriculation des assurés : la
   * lecture est tracée.
   *
   * `GET /v1/supporting-document-discs/{supportingDocumentDisc}/file`
   */
  file(supportingDocumentDisc: string, params?: types.SupportingDocumentDiscsFileParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentDiscFile>> {
    return this.requester.request<types.SupportingDocumentDiscFile>({ method: 'GET', path: `/v1/supporting-document-discs/${segment(supportingDocumentDisc)}/file`, params, options })
  }

  /**
   * Dire un disque remis à la caisse.
   *
   * Ses lots et leurs pièces passent à `disc_archived`, et se gardent jusqu'à `retained_until`. 409
   * si le disque est déjà remis, ou si l'un de ses lots ne l'attend plus.
   *
   * `POST /v1/supporting-document-discs/{supportingDocumentDisc}/transmit`
   */
  transmit(supportingDocumentDisc: string, params?: types.SupportingDocumentDiscsTransmitParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentDisc>> {
    return this.requester.request<types.SupportingDocumentDisc>({ method: 'POST', path: `/v1/supporting-document-discs/${segment(supportingDocumentDisc)}/transmit`, params, options })
  }
}

/** Les routes `supportingDocuments` de l'API. */
export class SupportingDocumentsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les pièces justificatives.
   *
   * Du plus récent au plus ancien. Chaque lecture d'une pièce est tracée.
   *
   * `GET /v1/supporting-documents`
   */
  list(params?: types.SupportingDocumentsListParams, options?: RequestOptions): ListPromise<types.SupportingDocument> {
    return this.requester.list<types.SupportingDocument>({ path: '/v1/supporting-documents', params, options })
  }

  /**
   * Déposer une pièce justificative.
   *
   * Reçoit une ordonnance ou la feuille de soins papier d'une feuille dégradée, en PDF ou en images,
   * et la convertit au format SCOR : PDF/A-1b en noir et blanc, 200 points par pouce, 250 Ko au
   * plus. Une page blanche, trop sombre ou en double est refusée. Avec `nature` et `claims`, la
   * pièce est jointe et partira avec le lot de pièces qui suit le lot de ses feuilles. Trop lourde,
   * elle se numérise à nouveau à une définition plus basse (`resolution`), ou s'abandonne pour le
   * papier (`send_on_paper`).
   *
   * `POST /v1/supporting-documents`
   */
  create(params?: types.SupportingDocumentsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocument>> {
    return this.requester.request<types.SupportingDocument>({ method: 'POST', path: '/v1/supporting-documents', params, options })
  }

  /**
   * Lire une pièce justificative.
   *
   * `GET /v1/supporting-documents/{supportingDocument}`
   */
  retrieve(supportingDocument: string, params?: types.SupportingDocumentsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocument>> {
    return this.requester.request<types.SupportingDocument>({ method: 'GET', path: `/v1/supporting-documents/${segment(supportingDocument)}`, params, options })
  }

  /**
   * Qualifier une pièce justificative.
   *
   * Sa nature, son prescripteur, la date de la prescription. Une pièce partie ne se modifie plus.
   *
   * `PATCH /v1/supporting-documents/{supportingDocument}`
   */
  update(supportingDocument: string, params?: types.SupportingDocumentsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocument>> {
    return this.requester.request<types.SupportingDocument>({ method: 'PATCH', path: `/v1/supporting-documents/${segment(supportingDocument)}`, params, options })
  }

  /**
   * Retirer une pièce justificative.
   *
   * Seulement avant son départ, et avec `confirmed` : votre logiciel demande au praticien de
   * confirmer toute suppression d'une pièce avant de l'envoyer. Ses feuilles retrouvent leur état
   * d'avant.
   *
   * `DELETE /v1/supporting-documents/{supportingDocument}`
   */
  delete(supportingDocument: string, params: types.SupportingDocumentsDeleteParams, options?: RequestOptions): Promise<OphelixResponse<types.DeletedObject>> {
    return this.requester.request<types.DeletedObject>({ method: 'DELETE', path: `/v1/supporting-documents/${segment(supportingDocument)}`, params, options })
  }

  /**
   * Lire le fichier d'une pièce.
   *
   * Le PDF/A-1b que SCOR transmet, encodé en base 64. La lecture est tracée.
   *
   * `GET /v1/supporting-documents/{supportingDocument}/file`
   */
  file(supportingDocument: string, params?: types.SupportingDocumentsFileParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocumentFile>> {
    return this.requester.request<types.SupportingDocumentFile>({ method: 'GET', path: `/v1/supporting-documents/${segment(supportingDocument)}/file`, params, options })
  }

  /**
   * Joindre une pièce à ses feuilles.
   *
   * La première feuille porte la pièce dans son dossier ; les suivantes la citeront par son
   * identifiant une fois accusée. Les feuilles sont signées, du même praticien, signées il y a
   * trente jours au plus.
   *
   * `POST /v1/supporting-documents/{supportingDocument}/attach`
   */
  attach(supportingDocument: string, params: types.SupportingDocumentsAttachParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocument>> {
    return this.requester.request<types.SupportingDocument>({ method: 'POST', path: `/v1/supporting-documents/${segment(supportingDocument)}/attach`, params, options })
  }

  /**
   * Adresser une pièce sur papier.
   *
   * Le praticien abandonne la numérisation d'une pièce mal numérisée et revient au papier : la pièce
   * passe à `paper`, et le dossier de sa feuille la citera comme pièce adressée sur papier.
   * Seulement avant son départ (`draft` ou `attached`) ; sinon `409 conflict`.
   *
   * `POST /v1/supporting-documents/{supportingDocument}/send_on_paper`
   */
  sendOnPaper(supportingDocument: string, params?: types.SupportingDocumentsSendOnPaperParams, options?: RequestOptions): Promise<OphelixResponse<types.SupportingDocument>> {
    return this.requester.request<types.SupportingDocument>({ method: 'POST', path: `/v1/supporting-documents/${segment(supportingDocument)}/send_on_paper`, params, options })
  }
}

/** Les routes `treatingDoctorDeclarations` de l'API. */
export class TreatingDoctorDeclarationsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire une déclaration de médecin traitant.
   *
   * L'accusé de réception, et la trace de l'échange avec le service : la requête envoyée, la réponse
   * reçue, l'erreur rendue s'il y en a une.
   *
   * `GET /v1/treating_doctor_declarations/{treatingDoctorDeclaration}`
   */
  retrieve(treatingDoctorDeclaration: string, params?: types.TreatingDoctorDeclarationsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.TreatingDoctorDeclaration>> {
    return this.requester.request<types.TreatingDoctorDeclaration>({ method: 'GET', path: `/v1/treating_doctor_declarations/${segment(treatingDoctorDeclaration)}`, params, options })
  }

  /**
   * Déclarer le médecin traitant.
   *
   * Transmet à l'Assurance Maladie la déclaration du praticien de la CPS comme médecin traitant du
   * bénéficiaire choisi sur la carte Vitale lue, ou dans le contexte encore valable de l'appli carte
   * Vitale. Le praticien confirme d'abord, par deux gestes distincts, avoir informé le patient et
   * accepter : `patient_informed` et `practitioner_accepted`. Un bénéficiaire ne se déclare qu'une
   * fois par jour. L'accusé de réception se garde et se relit, pour être imprimé et remis au
   * patient.
   *
   * `POST /v1/treating_doctor_declarations`
   */
  create(params: types.TreatingDoctorDeclarationsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.TreatingDoctorDeclaration>> {
    return this.requester.request<types.TreatingDoctorDeclaration>({ method: 'POST', path: '/v1/treating_doctor_declarations', params, options })
  }
}

/** Les routes `treatingDoctorLookups` de l'API. */
export class TreatingDoctorLookupsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire une consultation du médecin traitant.
   *
   * Le résultat, et la trace de l'échange avec le service : la requête envoyée, la réponse reçue,
   * l'erreur rendue s'il y en a une.
   *
   * `GET /v1/treating_doctor_lookups/{treatingDoctorLookup}`
   */
  retrieve(treatingDoctorLookup: string, params?: types.TreatingDoctorLookupsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.TreatingDoctorLookup>> {
    return this.requester.request<types.TreatingDoctorLookup>({ method: 'GET', path: `/v1/treating_doctor_lookups/${segment(treatingDoctorLookup)}`, params, options })
  }

  /**
   * Consulter le médecin traitant d'un patient.
   *
   * Interroge le service de l'Assurance Maladie qui dit le médecin traitant déclaré d'un
   * bénéficiaire, depuis la carte Vitale lue, un patient connu ou un bénéficiaire saisi. Le service
   * peut n'en connaître aucun : `found` vaut alors `false`. Une erreur du service répond
   * `treating_doctor_fault` et cite la consultation, qui garde son détail.
   *
   * `POST /v1/treating_doctor_lookups`
   */
  create(params?: types.TreatingDoctorLookupsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.TreatingDoctorLookup>> {
    return this.requester.request<types.TreatingDoctorLookup>({ method: 'POST', path: '/v1/treating_doctor_lookups', params, options })
  }
}

/** Les routes `vitaleAppCalls` de l'API. */
export class VitaleAppCallsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un échange avec le service de l'appli carte Vitale.
   *
   * La trace d'un appel au service de l'appli carte Vitale : l'opération, la requête envoyée et la
   * réponse reçue, l'erreur rendue s'il y en a une, le contexte et la facture qu'il concerne. Une
   * erreur `vitale_app_failed` ou `vitale_app_signature_limit` cite l'échange sous
   * `vitale_app_call`.
   *
   * `GET /v1/vitale_app_calls/{vitaleAppCall}`
   */
  retrieve(vitaleAppCall: string, params?: types.VitaleAppCallsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.VitaleAppCall>> {
    return this.requester.request<types.VitaleAppCall>({ method: 'GET', path: `/v1/vitale_app_calls/${segment(vitaleAppCall)}`, params, options })
  }
}

/** Les routes `vitaleAppContexts` de l'API. */
export class VitaleAppContextsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un contexte de l'appli carte Vitale.
   *
   * `GET /v1/vitale_app_contexts/{vitaleAppContext}`
   */
  retrieve(vitaleAppContext: string, params?: types.VitaleAppContextsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.VitaleAppContext>> {
    return this.requester.request<types.VitaleAppContext>({ method: 'GET', path: `/v1/vitale_app_contexts/${segment(vitaleAppContext)}`, params, options })
  }

  /**
   * Détruire un contexte de l'appli carte Vitale.
   *
   * Demande au service la destruction du contexte. Ophelix la demande aussi d'office quand le
   * patient présente un autre support. Quoi que le service réponde, le contexte ne sert plus :
   * `destruction` dit sa réponse, à montrer au praticien.
   *
   * `DELETE /v1/vitale_app_contexts/{vitaleAppContext}`
   */
  delete(vitaleAppContext: string, params?: types.VitaleAppContextsDeleteParams, options?: RequestOptions): Promise<OphelixResponse<types.VitaleAppContext>> {
    return this.requester.request<types.VitaleAppContext>({ method: 'DELETE', path: `/v1/vitale_app_contexts/${segment(vitaleAppContext)}`, params, options })
  }

  /**
   * Authentifier l'appli carte Vitale.
   *
   * Demande au service l'authentification de l'utilisateur de l'appli, que le poste a lue par QR
   * code ou sans contact, et rend le contexte créé : les bénéficiaires inscrits, à montrer dans
   * l'ordre rendu, et la fin de validité. Le bénéficiaire se choisit ensuite par `POST
   * /v1/coverages` (`source: vitale_app`, `vitale_app_context`, `beneficiary_rank`), qui appelle
   * ADRi. Une erreur du service rend `vitale_app_failed`, avec ce qu'il a dit sous `fault` et, quand
   * le service a répondu, la trace de l'échange sous `vitale_app_call`.
   *
   * `POST /v1/vitale_app_contexts`
   */
  create(params?: types.VitaleAppContextsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.VitaleAppContext>> {
    return this.requester.request<types.VitaleAppContext>({ method: 'POST', path: '/v1/vitale_app_contexts', params, options })
  }

  /**
   * Redemander un contexte de l'appli carte Vitale.
   *
   * Redemande au service un contexte déjà obtenu, encore valable : après une perte sur le poste, ou
   * pour finir sur un autre poste. Un contexte périmé ou détruit rend `vitale_app_context_expired` :
   * authentifiez de nouveau l'appli.
   *
   * `POST /v1/vitale_app_contexts/{vitaleAppContext}/restore`
   */
  restore(vitaleAppContext: string, params?: types.VitaleAppContextsRestoreParams, options?: RequestOptions): Promise<OphelixResponse<types.VitaleAppContext>> {
    return this.requester.request<types.VitaleAppContext>({ method: 'POST', path: `/v1/vitale_app_contexts/${segment(vitaleAppContext)}/restore`, params, options })
  }
}

/** Les routes `webhookEndpoints` de l'API. */
export class WebhookEndpointsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les points de terminaison.
   *
   * `GET /v1/webhook-endpoints`
   */
  list(params?: types.WebhookEndpointsListParams, options?: RequestOptions): ListPromise<types.WebhookEndpoint> {
    return this.requester.list<types.WebhookEndpoint>({ path: '/v1/webhook-endpoints', params, options })
  }

  /**
   * Créer un point de terminaison.
   *
   * Le secret de signature n'apparaît que dans cette réponse, sous `secret`.
   *
   * `POST /v1/webhook-endpoints`
   */
  create(params: types.WebhookEndpointsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookEndpoint>> {
    return this.requester.request<types.WebhookEndpoint>({ method: 'POST', path: '/v1/webhook-endpoints', params, options })
  }

  /**
   * Lire un point de terminaison.
   *
   * `GET /v1/webhook-endpoints/{webhookEndpoint}`
   */
  retrieve(webhookEndpoint: string, params?: types.WebhookEndpointsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookEndpoint>> {
    return this.requester.request<types.WebhookEndpoint>({ method: 'GET', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}`, params, options })
  }

  /**
   * Modifier un point de terminaison.
   *
   * Passer `status` à `enabled` réactive un point désactivé après trois jours d'échecs.
   *
   * `PATCH /v1/webhook-endpoints/{webhookEndpoint}`
   */
  update(webhookEndpoint: string, params?: types.WebhookEndpointsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookEndpoint>> {
    return this.requester.request<types.WebhookEndpoint>({ method: 'PATCH', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}`, params, options })
  }

  /**
   * Supprimer un point de terminaison.
   *
   * `DELETE /v1/webhook-endpoints/{webhookEndpoint}`
   */
  delete(webhookEndpoint: string, params?: types.WebhookEndpointsDeleteParams, options?: RequestOptions): Promise<OphelixResponse<types.DeletedObject>> {
    return this.requester.request<types.DeletedObject>({ method: 'DELETE', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}`, params, options })
  }

  /**
   * Lister les livraisons d'un point de terminaison.
   *
   * `GET /v1/webhook-endpoints/{webhookEndpoint}/deliveries`
   */
  deliveries(webhookEndpoint: string, params?: types.WebhookEndpointsDeliveriesParams, options?: RequestOptions): ListPromise<types.WebhookDelivery> {
    return this.requester.list<types.WebhookDelivery>({ path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}/deliveries`, params, options })
  }

  /**
   * Renouveler le secret de signature.
   *
   * L'ancien secret cesse de signer aussitôt. Le nouveau n'apparaît que dans cette réponse.
   *
   * `POST /v1/webhook-endpoints/{webhookEndpoint}/rotate-secret`
   */
  rotateSecret(webhookEndpoint: string, params?: types.WebhookEndpointsRotateSecretParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookEndpoint>> {
    return this.requester.request<types.WebhookEndpoint>({ method: 'POST', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}/rotate-secret`, params, options })
  }

  /**
   * Envoyer un événement de test.
   *
   * Produit un événement `webhook_endpoint.test`, livré à ce seul point.
   *
   * `POST /v1/webhook-endpoints/{webhookEndpoint}/test`
   */
  test(webhookEndpoint: string, params?: types.WebhookEndpointsTestParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookDelivery>> {
    return this.requester.request<types.WebhookDelivery>({ method: 'POST', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}/test`, params, options })
  }

  /**
   * Renvoyer un événement à un point de terminaison.
   *
   * `POST /v1/webhook-endpoints/{webhookEndpoint}/resend`
   */
  resend(webhookEndpoint: string, params: types.WebhookEndpointsResendParams, options?: RequestOptions): Promise<OphelixResponse<types.WebhookDelivery>> {
    return this.requester.request<types.WebhookDelivery>({ method: 'POST', path: `/v1/webhook-endpoints/${segment(webhookEndpoint)}/resend`, params, options })
  }
}

/** Les routes `workstationActions` de l'API. */
export class WorkstationActionsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les demandes aux postes.
   *
   * `GET /v1/workstation-actions`
   */
  list(params?: types.WorkstationActionsListParams, options?: RequestOptions): ListPromise<types.WorkstationAction> {
    return this.requester.list<types.WorkstationAction>({ path: '/v1/workstation-actions', params, options })
  }

  /**
   * Demander une lecture ou une signature à un poste.
   *
   * L'agent du poste relève la demande en deux secondes au plus tant qu'une page est associée, sinon
   * à son prochain appel d'état. Elle expire au bout de deux minutes si personne ne la prend.
   * Suivez-la par `workstation_action.succeeded` et `workstation_action.failed`, ou en la relisant.
   *
   * `POST /v1/workstation-actions`
   */
  create(params: types.WorkstationActionsCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationAction>> {
    return this.requester.request<types.WorkstationAction>({ method: 'POST', path: '/v1/workstation-actions', params, options })
  }

  /**
   * Lire une demande à un poste.
   *
   * `GET /v1/workstation-actions/{workstationAction}`
   */
  retrieve(workstationAction: string, params?: types.WorkstationActionsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationAction>> {
    return this.requester.request<types.WorkstationAction>({ method: 'GET', path: `/v1/workstation-actions/${segment(workstationAction)}`, params, options })
  }

  /**
   * Annuler une demande à un poste.
   *
   * Seulement tant que l'agent ne l'a pas prise.
   *
   * `POST /v1/workstation-actions/{workstationAction}/cancel`
   */
  cancel(workstationAction: string, params?: types.WorkstationActionsCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationAction>> {
    return this.requester.request<types.WorkstationAction>({ method: 'POST', path: `/v1/workstation-actions/${segment(workstationAction)}/cancel`, params, options })
  }
}

/** Les routes `workstationChallenges` de l'API. */
export class WorkstationChallengesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Demander un défi de poste.
   *
   * Une clé d'API ne lit ni ne signe une carte relayée par un poste sans prouver qu'elle agit depuis
   * ce poste. Remettez `challenge` à l'agent du poste par la boucle locale (`POST
   * http://127.0.0.1:7421/attest`, corps `{"challenge": "wac_…"}`) dans les deux minutes, puis
   * joignez-le en `Ophelix-Workstation-Proof` aux appels qui touchent une carte de ce poste. Cette
   * route ignore `Idempotency-Key` : un rejeu devrait garder le défi en clair.
   *
   * `POST /v1/workstation-challenges`
   */
  create(params?: types.WorkstationChallengesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationChallenge>> {
    return this.requester.request<types.WorkstationChallenge>({ method: 'POST', path: '/v1/workstation-challenges', params, options })
  }
}

/** Les routes `workstationPairingCodes` de l'API. */
export class WorkstationPairingCodesService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lire un code d'appairage.
   *
   * `GET /v1/workstation-pairing-codes/{code}`
   */
  retrieve(code: string, params?: types.WorkstationPairingCodesRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationPairingCode>> {
    return this.requester.request<types.WorkstationPairingCode>({ method: 'GET', path: `/v1/workstation-pairing-codes/${segment(code)}`, params, options })
  }

  /**
   * Créer un code d'appairage.
   *
   * Valable dix minutes et une seule fois, dans le mode de la requête. `code` ne se rend qu'ici.
   * Cette route ignore `Idempotency-Key` : un rejeu devrait garder le code en clair.
   *
   * `POST /v1/workstation-pairing-codes`
   */
  create(params?: types.WorkstationPairingCodesCreateParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationPairingCode>> {
    return this.requester.request<types.WorkstationPairingCode>({ method: 'POST', path: '/v1/workstation-pairing-codes', params, options })
  }

  /**
   * Confirmer le rattachement d'un poste déjà appairé.
   *
   * Quand `stage` vaut `already_paired`. Le poste quitte son organisation au moment où l'agent
   * termine l'appairage.
   *
   * `POST /v1/workstation-pairing-codes/{code}/confirm-transfer`
   */
  confirmTransfer(code: string, params?: types.WorkstationPairingCodesConfirmTransferParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationPairingCode>> {
    return this.requester.request<types.WorkstationPairingCode>({ method: 'POST', path: `/v1/workstation-pairing-codes/${segment(code)}/confirm-transfer`, params, options })
  }

  /**
   * Annuler un code d'appairage.
   *
   * `POST /v1/workstation-pairing-codes/{code}/cancel`
   */
  cancel(code: string, params?: types.WorkstationPairingCodesCancelParams, options?: RequestOptions): Promise<OphelixResponse<types.WorkstationPairingCode>> {
    return this.requester.request<types.WorkstationPairingCode>({ method: 'POST', path: `/v1/workstation-pairing-codes/${segment(code)}/cancel`, params, options })
  }
}

/** Les routes `workstations` de l'API. */
export class WorkstationsService {
  constructor(protected readonly requester: Requester) {}

  /**
   * Lister les postes.
   *
   * `GET /v1/workstations`
   */
  list(params?: types.WorkstationsListParams, options?: RequestOptions): ListPromise<types.Workstation> {
    return this.requester.list<types.Workstation>({ path: '/v1/workstations', params, options })
  }

  /**
   * Lire un poste.
   *
   * `GET /v1/workstations/{workstation}`
   */
  retrieve(workstation: string, params?: types.WorkstationsRetrieveParams, options?: RequestOptions): Promise<OphelixResponse<types.Workstation>> {
    return this.requester.request<types.Workstation>({ method: 'GET', path: `/v1/workstations/${segment(workstation)}`, params, options })
  }

  /**
   * Modifier un poste.
   *
   * Le renommer, ou le ranger sous un site de la structure avec ses lecteurs (`site`, null pour l'en
   * retirer). Un poste révoqué ne se range plus, ni sous un site archivé.
   *
   * `PATCH /v1/workstations/{workstation}`
   */
  update(workstation: string, params?: types.WorkstationsUpdateParams, options?: RequestOptions): Promise<OphelixResponse<types.Workstation>> {
    return this.requester.request<types.Workstation>({ method: 'PATCH', path: `/v1/workstations/${segment(workstation)}`, params, options })
  }

  /**
   * Révoquer un poste.
   *
   * Son jeton cesse à la requête suivante, sans délai de grâce.
   *
   * `POST /v1/workstations/{workstation}/revoke`
   */
  revoke(workstation: string, params?: types.WorkstationsRevokeParams, options?: RequestOptions): Promise<OphelixResponse<types.Workstation>> {
    return this.requester.request<types.Workstation>({ method: 'POST', path: `/v1/workstations/${segment(workstation)}/revoke`, params, options })
  }
}

/** Les routes `racine` de l'API. */
export class OphelixServices {
  readonly acts: ActsService
  readonly adriCalls: AdriCallsService
  readonly aldiCalls: AldiCallsService
  readonly requests: RequestsService
  readonly bankStatements: BankStatementsService
  readonly bankTransactions: BankTransactionsService
  readonly testHelpers: TestHelpersService
  readonly batches: BatchesService
  readonly billingSessions: BillingSessionsService
  readonly billingSystem: BillingSystemService
  readonly browserOrigins: BrowserOriginsService
  readonly browserSessions: BrowserSessionsService
  readonly ccamReferential: CcamReferentialService
  readonly certifications: CertificationsService
  readonly claims: ClaimsService
  readonly claimImports: ClaimImportsService
  readonly complaintReports: ComplaintReportsService
  readonly coverages: CoveragesService
  readonly digitalPrescriptions: DigitalPrescriptionsService
  readonly events: EventsService
  readonly insiBatches: InsiBatchesService
  readonly insiCalls: InsiCallsService
  readonly invoices: InvoicesService
  readonly usage: UsageService
  readonly onboardingSessions: OnboardingSessionsService
  readonly patients: PatientsService
  readonly payments: PaymentsService
  readonly payouts: PayoutsService
  readonly practices: PracticesService
  readonly practitioners: PractitionersService
  readonly prescriptionSlips: PrescriptionSlipsService
  readonly priorAgreements: PriorAgreementsService
  readonly quotes: QuotesService
  readonly rejections: RejectionsService
  readonly remittances: RemittancesService
  readonly replacementSessions: ReplacementSessionsService
  readonly screeningEnvelopes: ScreeningEnvelopesService
  readonly screeningFiles: ScreeningFilesService
  readonly sites: SitesService
  readonly supportingDocumentBatches: SupportingDocumentBatchesService
  readonly supportingDocumentDiscs: SupportingDocumentDiscsService
  readonly supportingDocuments: SupportingDocumentsService
  readonly treatingDoctorDeclarations: TreatingDoctorDeclarationsService
  readonly treatingDoctorLookups: TreatingDoctorLookupsService
  readonly vitaleAppCalls: VitaleAppCallsService
  readonly vitaleAppContexts: VitaleAppContextsService
  readonly webhookEndpoints: WebhookEndpointsService
  readonly workstationActions: WorkstationActionsService
  readonly workstationChallenges: WorkstationChallengesService
  readonly workstationPairingCodes: WorkstationPairingCodesService
  readonly workstations: WorkstationsService

  constructor(protected readonly requester: Requester) {
    this.acts = new ActsService(requester)
    this.adriCalls = new AdriCallsService(requester)
    this.aldiCalls = new AldiCallsService(requester)
    this.requests = new RequestsService(requester)
    this.bankStatements = new BankStatementsService(requester)
    this.bankTransactions = new BankTransactionsService(requester)
    this.testHelpers = new TestHelpersService(requester)
    this.batches = new BatchesService(requester)
    this.billingSessions = new BillingSessionsService(requester)
    this.billingSystem = new BillingSystemService(requester)
    this.browserOrigins = new BrowserOriginsService(requester)
    this.browserSessions = new BrowserSessionsService(requester)
    this.ccamReferential = new CcamReferentialService(requester)
    this.certifications = new CertificationsService(requester)
    this.claims = new ClaimsService(requester)
    this.claimImports = new ClaimImportsService(requester)
    this.complaintReports = new ComplaintReportsService(requester)
    this.coverages = new CoveragesService(requester)
    this.digitalPrescriptions = new DigitalPrescriptionsService(requester)
    this.events = new EventsService(requester)
    this.insiBatches = new InsiBatchesService(requester)
    this.insiCalls = new InsiCallsService(requester)
    this.invoices = new InvoicesService(requester)
    this.usage = new UsageService(requester)
    this.onboardingSessions = new OnboardingSessionsService(requester)
    this.patients = new PatientsService(requester)
    this.payments = new PaymentsService(requester)
    this.payouts = new PayoutsService(requester)
    this.practices = new PracticesService(requester)
    this.practitioners = new PractitionersService(requester)
    this.prescriptionSlips = new PrescriptionSlipsService(requester)
    this.priorAgreements = new PriorAgreementsService(requester)
    this.quotes = new QuotesService(requester)
    this.rejections = new RejectionsService(requester)
    this.remittances = new RemittancesService(requester)
    this.replacementSessions = new ReplacementSessionsService(requester)
    this.screeningEnvelopes = new ScreeningEnvelopesService(requester)
    this.screeningFiles = new ScreeningFilesService(requester)
    this.sites = new SitesService(requester)
    this.supportingDocumentBatches = new SupportingDocumentBatchesService(requester)
    this.supportingDocumentDiscs = new SupportingDocumentDiscsService(requester)
    this.supportingDocuments = new SupportingDocumentsService(requester)
    this.treatingDoctorDeclarations = new TreatingDoctorDeclarationsService(requester)
    this.treatingDoctorLookups = new TreatingDoctorLookupsService(requester)
    this.vitaleAppCalls = new VitaleAppCallsService(requester)
    this.vitaleAppContexts = new VitaleAppContextsService(requester)
    this.webhookEndpoints = new WebhookEndpointsService(requester)
    this.workstationActions = new WorkstationActionsService(requester)
    this.workstationChallenges = new WorkstationChallengesService(requester)
    this.workstationPairingCodes = new WorkstationPairingCodesService(requester)
    this.workstations = new WorkstationsService(requester)
  }

  /**
   * Vérifier que l'API répond.
   *
   * Ne demande aucune clé.
   *
   * `GET /v1/ping`
   */
  ping(params?: types.PingParams, options?: RequestOptions): Promise<OphelixResponse<types.Ping>> {
    return this.requester.request<types.Ping>({ method: 'GET', path: '/v1/ping', params, options })
  }

  /**
   * Lire l'état de la plateforme.
   *
   * Ne demande aucune clé. L'état se relève au plus toutes les trente secondes. Les incidents sont
   * ceux que notre équipe a publiés sur la page de statut, en cours ou résolus depuis une semaine.
   *
   * `GET /v1/status`
   */
  status(params?: types.StatusParams, options?: RequestOptions): Promise<OphelixResponse<types.Status>> {
    return this.requester.request<types.Status>({ method: 'GET', path: '/v1/status', params, options })
  }
}
