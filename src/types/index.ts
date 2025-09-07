

export type LeadStatus =
  | 'Novo'
  | 'Em Contato'
  | 'Em Negociação'
  | 'Contratado'
  | 'Remarketing'
  | 'Finalizado';

export type ImplementationPaymentStatus = 'Não Pago' | '50% Pago' | 'Pago Integralmente' | 'Contrato de P/%';

export type Lead = {
  id: string;
  name: string;
  email: string;
  instagram?: string;
  influencerTime?: string;
  mainSocialNetworks?: string[];
  niche?: string;
  monetization?: string;
  currentSituation?: string;
  monthlyGoal?: string;
  weeklyHours?: string;
  paidTraffic?: string;
  startDate?: string;
  whatsapp?: string;
  social1?: string;
  social2?: string;
  company: string;
  status: LeadStatus;
  entryDate: string;
  closingDate?: string; // Add closingDate
  score: number | null;
  rationale: string | null;
  agent: {
    name: string;
  };
  implementationValue?: number;
  commissionPercentage?: number;
  implementationPaymentStatus?: ImplementationPaymentStatus;
};
