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
  avatar: string;
  status: LeadStatus;
  entryDate: string;
  score: number | null;
  rationale: string | null;
  agent: {
    name: string;
    avatar: string;
  };
};
