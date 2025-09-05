export type LeadStatus =
  | 'Novo'
  | 'Em Contato'
  | 'Em Negociação'
  | 'Contratado'
  | 'Remarketing'
  | 'Finalizado';

export type Lead = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: LeadStatus;
  entryDate: string;
  closingDate?: string; // Add closingDate
  score: number | null;
  rationale: string | null;
  agent: {
    name: string;
  };
};
