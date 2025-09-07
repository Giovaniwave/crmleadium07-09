
'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import type { Lead, ImplementationPaymentStatus } from '@/types';
import { User, Mail, Phone, Calendar, Info, CheckCircle, Flame, Clock, Radio, BarChart2, DollarSign, Percent, CreditCard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type LeadDetailsSheetProps = {
  lead: Lead | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const DetailItem = ({ icon: Icon, label, value, children }: { icon: React.ElementType, label: string, value?: React.ReactNode, children?: React.ReactNode }) => (
  <div className="flex items-start gap-3">
    <Icon className="h-5 w-5 text-muted-foreground mt-1" />
    <div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      {value ? <p className="text-base text-foreground">{value}</p> : null}
      {children}
    </div>
  </div>
);

const paymentStatusColors: Record<ImplementationPaymentStatus, string> = {
    'Não Pago': 'bg-red-500/10 text-red-600 border-red-500/20',
    '50% Pago': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    'Pago Integralmente': 'bg-green-500/10 text-green-600 border-green-500/20',
    'Contrato de P/%': 'bg-green-500/10 text-green-600 border-green-500/20',
};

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
             <DetailItem icon={Info} label="Status">
                <Badge variant="secondary" className="text-base">{lead.status}</Badge>
            </DetailItem>
             <DetailItem icon={Flame} label="Score">
                 {lead.score ? (
                    <Badge variant={lead.score > 80 ? 'default' : 'outline'} className="text-base">
                        <Star className="mr-1 h-3 w-3" />
                        {lead.score}
                    </Badge>
                ) : <p className="text-base text-foreground">-</p>}
            </DetailItem>
             {lead.rationale && <DetailItem icon={Info} label="Justificativa do Score" value={lead.rationale} />}
          </div>

          {/* Financeiro */}
          {lead.status === 'Contratado' && (
            <div className="space-y-4 p-4 rounded-lg border">
                <h4 className="font-semibold text-lg">Financeiro</h4>
                <DetailItem 
                    icon={DollarSign} 
                    label="Valor de Implementação" 
                    value={lead.implementationValue ? `R$ ${lead.implementationValue.toFixed(2)}` : 'R$ 0,00'} 
                />
                <DetailItem 
                    icon={Percent} 
                    label="Comissão sobre o Expert" 
                    value={lead.commissionPercentage ? `${lead.commissionPercentage}%` : 'Não definido'} 
                />
                <DetailItem icon={CreditCard} label="Status do Pagamento">
                    {lead.implementationPaymentStatus ? (
                        <Badge className={cn('text-base', paymentStatusColors[lead.implementationPaymentStatus])}>
                           {lead.implementationPaymentStatus}
                        </Badge>
                    ) : (
                        <Badge className={cn('text-base', paymentStatusColors['Não Pago'])}>
                           Não Pago
                        </Badge>
                    )}
                </DetailItem>
            </div>
          )}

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
