
'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import type { Lead } from '@/types';
import { User, Mail, Phone, Calendar, Info, CheckCircle, Flame, Clock, Radio, BarChart2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';

type LeadDetailsSheetProps = {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => (
  <div className="flex items-start gap-3">
    <Icon className="h-5 w-5 text-muted-foreground mt-1" />
    <div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <p className="text-base text-foreground">{value || '-'}</p>
    </div>
  </div>
);

export function LeadDetailsSheet({ lead, open, onOpenChange }: LeadDetailsSheetProps) {
  if (!lead) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-2xl flex items-center gap-3">
             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <User className="h-8 w-8 text-black" />
             </div>
             {lead.name}
          </SheetTitle>
          <SheetDescription>
            ID do Lead: {lead.id}
          </SheetDescription>
        </SheetHeader>
        <div className="mt-6 space-y-6">
          
          {/* Contato e Status */}
          <div className="space-y-4 p-4 rounded-lg border">
            <h4 className="font-semibold text-lg">Informações de Contato</h4>
            <DetailItem icon={Mail} label="Email" value={lead.email} />
            <DetailItem icon={Phone} label="WhatsApp" value={lead.whatsapp} />
             <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-muted-foreground mt-1" />
                <div>
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <Badge variant="secondary" className="text-base">{lead.status}</Badge>
                </div>
            </div>
            <div className="flex items-start gap-3">
                <Flame className="h-5 w-5 text-muted-foreground mt-1" />
                <div>
                <p className="text-sm font-medium text-muted-foreground">Score</p>
                 {lead.score ? (
                    <Badge variant={lead.score > 80 ? 'default' : 'outline'} className="text-base">
                        <Star className="mr-1 h-3 w-3" />
                        {lead.score}
                    </Badge>
                ) : '-'}
                </div>
            </div>
             {lead.rationale && <DetailItem icon={Info} label="Justificativa do Score" value={lead.rationale} />}
          </div>

          {/* Detalhes do Lead */}
           <div className="space-y-4 p-4 rounded-lg border">
             <h4 className="font-semibold text-lg">Qualificação</h4>
             <DetailItem icon={Clock} label="Influencer há" value={lead.influencerTime} />
             <DetailItem icon={BarChart2} label="Nicho" value={lead.niche} />
             <DetailItem icon={Radio} label="Redes Sociais Principais" value={lead.mainSocialNetworks?.join(', ')} />
             <DetailItem icon={Info} label="Situação Atual" value={lead.currentSituation} />
             <DetailItem icon={CheckCircle} label="Meta de Faturamento" value={lead.monthlyGoal} />
           </div>


          {/* Cronologia */}
          <div className="space-y-4 p-4 rounded-lg border">
             <h4 className="font-semibold text-lg">Histórico</h4>
            <DetailItem icon={Calendar} label="Data de Entrada" value={format(new Date(lead.entryDate), 'dd/MM/yyyy HH:mm')} />
             {lead.closingDate && <DetailItem icon={Calendar} label="Data de Fechamento" value={format(new Date(lead.closingDate), 'dd/MM/yyyy HH:mm')} />}
            <DetailItem icon={User} label="Responsável" value={lead.agent?.name || 'Não atribuído'} />
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
}
