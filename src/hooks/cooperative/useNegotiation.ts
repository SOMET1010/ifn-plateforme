import { useState, useCallback, useEffect } from 'react';

/**
 * Types pour la négociation
 */
export interface NegotiationSession {
  id: string;
  order_id: string;
  product_name: string;
  total_quantity: number;
  unit: string;
  status: 'active' | 'paused' | 'completed' | 'cancelled';
  current_phase: 'initial_contact' | 'price_negotiation' | 'terms_negotiation' | 'finalization' | 'closed';
  started_at: string;
  estimated_duration: string;
  participants: NegotiationParticipant[];
  messages: NegotiationMessage[];
  proposals: NegotiationProposal[];
  current_best_offer?: NegotiationProposal;
  supplier_ratings?: SupplierRating[];
  negotiation_goals: NegotiationGoals;
  constraints: NegotiationConstraints;
  ai_assistance_enabled: boolean;
}

export interface NegotiationParticipant {
  id: string;
  name: string;
  role: 'cooperative_representative' | 'supplier_representative' | 'ai_assistant' | 'legal_advisor';
  organization: string;
  contact_info: {
    email?: string;
    phone?: string;
    position?: string;
  };
  permissions: ParticipantPermissions;
  is_active: boolean;
  joined_at: string;
}

export interface ParticipantPermissions {
  can_send_messages: boolean;
  can_make_proposals: boolean;
  can_view_details: boolean;
  can_decide: boolean;
  can_invite_others: boolean;
}

export interface NegotiationMessage {
  id: string;
  session_id: string;
  sender_id: string;
  sender_name: string;
  sender_role: string;
  content: string;
  timestamp: string;
  type: 'text' | 'proposal' | 'counter_offer' | 'question' | 'clarification' | 'agreement' | 'rejection';
  attachments?: MessageAttachment[];
  is_read: boolean;
  reactions?: MessageReaction[];
}

export interface MessageAttachment {
  id: string;
  name: string;
  type: 'document' | 'image' | 'contract' | 'specification';
  url: string;
  size: number;
}

export interface MessageReaction {
  user_id: string;
  emoji: string;
  timestamp: string;
}

export interface NegotiationProposal {
  id: string;
  session_id: string;
  proposer_id: string;
  proposer_name: string;
  proposer_role: string;
  price_per_unit: number;
  total_price: number;
  quantity: number;
  delivery_terms: string;
  payment_terms: string;
  quality_standards: string;
  delivery_date: string;
  validity_period: string;
  special_conditions?: string;
  status: 'pending' | 'accepted' | 'rejected' | 'counter_offered' | 'expired';
  created_at: string;
  responded_at?: string;
  response_notes?: string;
}

export interface SupplierRating {
  supplier_id: string;
  supplier_name: string;
  overall_rating: number;
  reliability_score: number;
  quality_score: number;
  price_competitiveness: number;
  delivery_performance: number;
  communication_quality: number;
  past_transactions_count: number;
  last_transaction_date: string;
  recommended: boolean;
}

export interface NegotiationGoals {
  target_price: number;
  max_acceptable_price: number;
  min_quantity: number;
  preferred_delivery_date: string;
  latest_acceptable_delivery_date: string;
  quality_requirements: string[];
  payment_preferences: string[];
}

export interface NegotiationConstraints {
  budget_limit: number;
  delivery_deadline: string;
  quality_certifications_required: string[];
  payment_method_restrictions: string[];
  geographical_restrictions?: string[];
}

/**
 * Hook personnalisé pour gérer la logique de négociation
 */
export const useNegotiation = (initialSession?: NegotiationSession) => {
  const [session, setSession] = useState<NegotiationSession | null>(initialSession || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [selectedProposal, setSelectedProposal] = useState<NegotiationProposal | null>(null);

  /**
   * Envoyer un message dans la négociation
   */
  const sendMessage = useCallback(async (
    content: string,
    type: NegotiationMessage['type'] = 'text',
    attachments?: MessageAttachment[]
  ) => {
    if (!session) return;

    setIsLoading(true);
    try {
      const message: NegotiationMessage = {
        id: `msg-${Date.now()}`,
        session_id: session.id,
        sender_id: 'current-user-id', // À remplacer par l'ID réel
        sender_name: 'Utilisateur Actuel',
        sender_role: 'cooperative_representative',
        content,
        timestamp: new Date().toISOString(),
        type,
        attachments,
        is_read: false,
      };

      setSession(prev => prev ? {
        ...prev,
        messages: [...prev.messages, message]
      } : null);

      setNewMessage('');
      setError(null);
    } catch (err) {
      setError('Erreur lors de l\'envoi du message');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  /**
   * Créer une nouvelle proposition
   */
  const createProposal = useCallback(async (proposalData: Omit<NegotiationProposal, 'id' | 'session_id' | 'created_at' | 'status'>) => {
    if (!session) return;

    setIsLoading(true);
    try {
      const proposal: NegotiationProposal = {
        ...proposalData,
        id: `prop-${Date.now()}`,
        session_id: session.id,
        status: 'pending',
        created_at: new Date().toISOString(),
      };

      setSession(prev => prev ? {
        ...prev,
        proposals: [...prev.proposals, proposal]
      } : null);

      setError(null);
    } catch (err) {
      setError('Erreur lors de la création de la proposition');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  /**
   * Accepter une proposition
   */
  const acceptProposal = useCallback(async (proposalId: string) => {
    if (!session) return;

    setIsLoading(true);
    try {
      setSession(prev => {
        if (!prev) return null;
        
        return {
          ...prev,
          proposals: prev.proposals.map(p =>
            p.id === proposalId
              ? { ...p, status: 'accepted' as const, responded_at: new Date().toISOString() }
              : p
          ),
          current_best_offer: prev.proposals.find(p => p.id === proposalId),
        };
      });

      setError(null);
    } catch (err) {
      setError('Erreur lors de l\'acceptation de la proposition');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  /**
   * Rejeter une proposition
   */
  const rejectProposal = useCallback(async (proposalId: string, notes?: string) => {
    if (!session) return;

    setIsLoading(true);
    try {
      setSession(prev => {
        if (!prev) return null;
        
        return {
          ...prev,
          proposals: prev.proposals.map(p =>
            p.id === proposalId
              ? {
                  ...p,
                  status: 'rejected' as const,
                  responded_at: new Date().toISOString(),
                  response_notes: notes,
                }
              : p
          ),
        };
      });

      setError(null);
    } catch (err) {
      setError('Erreur lors du rejet de la proposition');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  /**
   * Calculer le score d'une proposition par rapport aux objectifs
   */
  const calculateProposalScore = useCallback((proposal: NegotiationProposal): number => {
    if (!session) return 0;

    const { negotiation_goals } = session;
    let score = 100;

    // Pénalité pour prix élevé
    if (proposal.price_per_unit > negotiation_goals.target_price) {
      const priceDeviation = (proposal.price_per_unit - negotiation_goals.target_price) / negotiation_goals.target_price;
      score -= priceDeviation * 50;
    }

    // Bonus pour prix bas
    if (proposal.price_per_unit < negotiation_goals.target_price) {
      const priceBonus = (negotiation_goals.target_price - proposal.price_per_unit) / negotiation_goals.target_price;
      score += priceBonus * 20;
    }

    // Pénalité pour livraison tardive
    const deliveryDate = new Date(proposal.delivery_date);
    const preferredDate = new Date(negotiation_goals.preferred_delivery_date);
    if (deliveryDate > preferredDate) {
      score -= 10;
    }

    return Math.max(0, Math.min(100, score));
  }, [session]);

  /**
   * Obtenir la meilleure proposition actuelle
   */
  const getBestProposal = useCallback((): NegotiationProposal | null => {
    if (!session || session.proposals.length === 0) return null;

    const pendingProposals = session.proposals.filter(p => p.status === 'pending');
    if (pendingProposals.length === 0) return null;

    return pendingProposals.reduce((best, current) => {
      const bestScore = calculateProposalScore(best);
      const currentScore = calculateProposalScore(current);
      return currentScore > bestScore ? current : best;
    });
  }, [session, calculateProposalScore]);

  /**
   * Changer la phase de négociation
   */
  const changePhase = useCallback((newPhase: NegotiationSession['current_phase']) => {
    setSession(prev => prev ? { ...prev, current_phase: newPhase } : null);
  }, []);

  /**
   * Obtenir les statistiques de la négociation
   */
  const getStatistics = useCallback(() => {
    if (!session) return null;

    return {
      totalMessages: session.messages.length,
      totalProposals: session.proposals.length,
      acceptedProposals: session.proposals.filter(p => p.status === 'accepted').length,
      rejectedProposals: session.proposals.filter(p => p.status === 'rejected').length,
      pendingProposals: session.proposals.filter(p => p.status === 'pending').length,
      averageResponseTime: '2h 30min', // À calculer réellement
      participantsCount: session.participants.length,
      activeParticipants: session.participants.filter(p => p.is_active).length,
    };
  }, [session]);

  return {
    session,
    isLoading,
    error,
    newMessage,
    setNewMessage,
    selectedProposal,
    setSelectedProposal,
    sendMessage,
    createProposal,
    acceptProposal,
    rejectProposal,
    calculateProposalScore,
    getBestProposal,
    changePhase,
    getStatistics,
  };
};

