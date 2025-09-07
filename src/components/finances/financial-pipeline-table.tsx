
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Lead, ImplementationPaymentStatus, LeadStatus } from '@/types';
import { cn } from '@/lib/utils';
import { User, Tag } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const paymentStatusColors: Record<ImplementationPaymentStatus, string> = {
  'Não Pago': 'bg-red-500/10 text-red-600 border-red-500/20',
  '50% Pago': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'Pago Integralmente': 'bg-green-500/10 text-green-600 border-green-500/20',
  'Contrato de P/%': 'bg-green-500/10 text-green-600 border-green-500/20',
};

const leadStatusColors: Record<LeadStatus, string> = {
  'Novo': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  'Em Contato': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  'Em Negociação': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'Contratado': 'bg-green-500/10 text-green-600 border-green-500/20',
  'Remarketing': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  'Finalizado': 'bg-red-500/10 text-red-600 border-red-500/20',
};

export function FinancialPipelineTable({ leads }: { leads: Lead[] }) {
  const sortedLeads = leads
    .sort((a, b) => (a.implementationValue || 0) - (b.implementationValue || 0))
    .sort((a, b) => {
        const statusOrder = ['Em Negociação', 'Contratado'];
        return statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);
    });
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pipeline Financeiro</CardTitle>
        <CardDescription>Leads em negociação e já contratados.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px]">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Nicho</TableHead>
                <TableHead className="text-right">Valor</TableHead>
                <TableHead className="text-center">Pagamento</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {sortedLeads.length > 0 ? (
                sortedLeads.map((lead) => (
                    <TableRow key={lead.id}>
                    <TableCell>
                        <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100">
                            <User className="h-5 w-5 text-black" />
                        </div>
                        <div>
                            <p className="font-medium">{lead.name}</p>
                            <p className="text-sm text-muted-foreground">
                            {lead.email}
                            </p>
                        </div>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant="outline" className={cn(leadStatusColors[lead.status])}>
                        {lead.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                        <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">{lead.niche || '-'}</span>
                        </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">{formatCurrency(lead.implementationValue || 0)}</TableCell>
                    <TableCell className="text-center">
                        {lead.status === 'Contratado' ? (
                        <Badge variant="outline" className={cn(paymentStatusColors[lead.implementationPaymentStatus || 'Não Pago'])}>
                            {lead.implementationPaymentStatus || 'Não Pago'}
                        </Badge>
                        ) : (
                        <span className="text-muted-foreground">-</span>
                        )}
                    </TableCell>
                    </TableRow>
                ))
                ) : (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                    Nenhum lead em negociação ou contratado.
                    </TableCell>
                </TableRow>
                )}
            </TableBody>
            </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
