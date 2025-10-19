/**
 * Constantes pour l'interface de négociation
 */

export const NEGOTIATION_STATUSES = [
  { value: 'active', label: 'Active', color: 'green' },
  { value: 'paused', label: 'En pause', color: 'yellow' },
  { value: 'completed', label: 'Terminée', color: 'blue' },
  { value: 'cancelled', label: 'Annulée', color: 'red' },
] as const;

export const NEGOTIATION_PHASES = [
  { value: 'initial_contact', label: 'Contact initial', order: 1 },
  { value: 'price_negotiation', label: 'Négociation des prix', order: 2 },
  { value: 'terms_negotiation', label: 'Négociation des conditions', order: 3 },
  { value: 'finalization', label: 'Finalisation', order: 4 },
  { value: 'closed', label: 'Clôturée', order: 5 },
] as const;

export const PARTICIPANT_ROLES = [
  { value: 'cooperative_representative', label: 'Représentant Coopérative', icon: 'Users' },
  { value: 'supplier_representative', label: 'Représentant Fournisseur', icon: 'Building2' },
  { value: 'ai_assistant', label: 'Assistant IA', icon: 'Zap' },
  { value: 'legal_advisor', label: 'Conseiller Juridique', icon: 'Shield' },
] as const;

export const MESSAGE_TYPES = [
  { value: 'text', label: 'Message texte', icon: 'MessageSquare' },
  { value: 'proposal', label: 'Proposition', icon: 'FileText' },
  { value: 'counter_offer', label: 'Contre-offre', icon: 'RefreshCw' },
  { value: 'question', label: 'Question', icon: 'HelpCircle' },
  { value: 'clarification', label: 'Clarification', icon: 'Info' },
  { value: 'agreement', label: 'Accord', icon: 'CheckCircle' },
  { value: 'rejection', label: 'Rejet', icon: 'XCircle' },
] as const;

export const PROPOSAL_STATUSES = [
  { value: 'pending', label: 'En attente', color: 'yellow', icon: 'Clock' },
  { value: 'accepted', label: 'Acceptée', color: 'green', icon: 'CheckCircle' },
  { value: 'rejected', label: 'Rejetée', color: 'red', icon: 'XCircle' },
  { value: 'counter_offered', label: 'Contre-offre', color: 'blue', icon: 'RefreshCw' },
  { value: 'expired', label: 'Expirée', color: 'gray', icon: 'AlertCircle' },
] as const;

export const ATTACHMENT_TYPES = [
  { value: 'document', label: 'Document', icon: 'FileText', accept: '.pdf,.doc,.docx' },
  { value: 'image', label: 'Image', icon: 'Image', accept: '.jpg,.jpeg,.png,.gif' },
  { value: 'contract', label: 'Contrat', icon: 'FileSignature', accept: '.pdf' },
  { value: 'specification', label: 'Spécification', icon: 'FileCode', accept: '.pdf,.doc,.docx' },
] as const;

export const PAYMENT_TERMS = [
  '100% à la commande',
  '50% à la commande, 50% à la livraison',
  '30% à la commande, 70% à la livraison',
  'Paiement à 30 jours',
  'Paiement à 60 jours',
  'Paiement à 90 jours',
  'Paiement progressif',
] as const;

export const DELIVERY_TERMS = [
  'Franco de port',
  'Départ usine',
  'Livraison sur site',
  'Livraison échelonnée',
  'Livraison express',
  'Livraison standard',
] as const;

export const QUALITY_STANDARDS = [
  'Certification Bio',
  'Certification ISO 9001',
  'Certification HACCP',
  'Label Commerce Équitable',
  'Norme AFNOR',
  'Certification Halal',
  'Sans OGM',
  'Agriculture raisonnée',
] as const;

/**
 * Configuration des permissions par défaut par rôle
 */
export const DEFAULT_PERMISSIONS = {
  cooperative_representative: {
    can_send_messages: true,
    can_make_proposals: true,
    can_view_details: true,
    can_decide: true,
    can_invite_others: true,
  },
  supplier_representative: {
    can_send_messages: true,
    can_make_proposals: true,
    can_view_details: true,
    can_decide: true,
    can_invite_others: false,
  },
  ai_assistant: {
    can_send_messages: true,
    can_make_proposals: false,
    can_view_details: true,
    can_decide: false,
    can_invite_others: false,
  },
  legal_advisor: {
    can_send_messages: true,
    can_make_proposals: false,
    can_view_details: true,
    can_decide: false,
    can_invite_others: false,
  },
} as const;

/**
 * Seuils et limites
 */
export const NEGOTIATION_LIMITS = {
  MAX_PARTICIPANTS: 10,
  MAX_MESSAGES_PER_DAY: 100,
  MAX_PROPOSALS: 20,
  MAX_ATTACHMENT_SIZE_MB: 10,
  MAX_ATTACHMENTS_PER_MESSAGE: 5,
  MESSAGE_MAX_LENGTH: 2000,
  PROPOSAL_VALIDITY_DAYS: 7,
  AUTO_CLOSE_AFTER_DAYS: 30,
} as const;

/**
 * Messages d'assistance IA
 */
export const AI_SUGGESTIONS = {
  price_too_high: "Le prix proposé est supérieur à votre budget cible. Considérez une contre-offre ou négociez les conditions de paiement.",
  good_deal: "Cette proposition semble avantageuse par rapport à vos objectifs. Envisagez de l'accepter.",
  deadline_approaching: "La date limite de livraison approche. Assurez-vous que le fournisseur peut respecter ce délai.",
  quality_concern: "Vérifiez que les standards de qualité proposés correspondent à vos exigences.",
  payment_terms_favorable: "Les conditions de paiement proposées sont favorables pour votre trésorerie.",
  delivery_delay: "Le délai de livraison proposé est plus long que prévu. Négociez un délai plus court.",
} as const;

/**
 * Templates de messages
 */
export const MESSAGE_TEMPLATES = {
  initial_contact: "Bonjour, nous sommes intéressés par votre offre pour {product_name}. Pouvons-nous discuter des détails ?",
  price_inquiry: "Quel est votre meilleur prix pour une quantité de {quantity} {unit} ?",
  counter_offer: "Nous apprécions votre proposition, mais nous aimerions proposer {counter_price} FCFA par {unit}.",
  acceptance: "Nous acceptons votre proposition. Quelles sont les prochaines étapes ?",
  rejection_polite: "Merci pour votre proposition. Malheureusement, elle ne correspond pas à nos critères actuels.",
  request_clarification: "Pouvez-vous clarifier les points suivants : {points} ?",
  delivery_inquiry: "Quel est le délai de livraison pour cette commande ?",
  quality_inquiry: "Quelles certifications de qualité pouvez-vous fournir ?",
} as const;

/**
 * Critères d'évaluation des fournisseurs
 */
export const SUPPLIER_RATING_CRITERIA = [
  { key: 'reliability_score', label: 'Fiabilité', weight: 0.25 },
  { key: 'quality_score', label: 'Qualité', weight: 0.30 },
  { key: 'price_competitiveness', label: 'Compétitivité Prix', weight: 0.20 },
  { key: 'delivery_performance', label: 'Performance Livraison', weight: 0.15 },
  { key: 'communication_quality', label: 'Qualité Communication', weight: 0.10 },
] as const;

