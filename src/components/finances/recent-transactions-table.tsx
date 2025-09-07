
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Lead, ImplementationPaymentStatus } from '@/types';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { User } from 'lucide-react';

const paymentStatusColors: Record<ImplementationPaymentStatus, string> = {
  'Não Pago': 'bg-red-500/10 text-red-600 border-red-500/20',
  '50% Pago': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'Pago Integralmente': 'bg-green-500/10 text-green-600 border-green-500/20',
};

export function RecentTransactionsTable({ leads }: { leads: Lead[] }) {
  const sortedLeads = leads
    .filter(lead => lead.closingDate)
    .sort((a, b) => new Date(b.closingDate!).getTime() - new Date(a.closingDate!).getTime())
    .slice(0, 5);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Contratos Recentes</CardTitle>
        <CardDescription>Os 5 últimos leads contratados.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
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
                          {format(new Date(lead.closingDate!), 'dd/MM/yyyy')}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">{formatCurrency(lead.implementationValue || 0)}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className={cn(paymentStatusColors[lead.implementationPaymentStatus || 'Não Pago'])}>
                        {lead.implementationPaymentStatus || 'Não Pago'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  Nenhum contrato recente.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

    