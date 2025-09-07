
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import type { Lead } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, TrendingDown, Target, Banknote, Receipt } from 'lucide-react';
import { format, getMonth, getYear, startOfMonth, subMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { MonthlyRevenueChart } from '@/components/finances/monthly-revenue-chart';
import { RecentTransactionsTable } from '@/components/finances/recent-transactions-table';

const StatsCard = ({ title, value, icon: Icon, description }: { title: string; value: string; icon: React.ElementType, description: string }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-5 w-5 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </CardContent>
  </Card>
);

export default function FinancasPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'leads'), (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
      setLeads(leadsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const contractedLeads = leads.filter(lead => lead.status === 'Contratado');
  const finalizedLeads = leads.filter(lead => lead.status === 'Finalizado');

  const potentialRevenue = leads
    .filter(lead => lead.status !== 'Finalizado' && lead.implementationValue)
    .reduce((acc, lead) => acc + (lead.implementationValue || 0), 0);

  const realizedRevenue = contractedLeads
    .reduce((acc, lead) => acc + (lead.implementationValue || 0), 0);

  const totalReceived = contractedLeads.reduce((acc, lead) => {
    const value = lead.implementationValue || 0;
    if (lead.implementationPaymentStatus === 'Pago Integralmente') {
      return acc + value;
    }
    if (lead.implementationPaymentStatus === '50% Pago') {
      return acc + value * 0.5;
    }
    return acc;
  }, 0);
  
  const totalReceivable = contractedLeads.reduce((acc, lead) => {
      const value = lead.implementationValue || 0;
      if (lead.implementationPaymentStatus === 'Não Pago') {
          return acc + value;
      }
      if (lead.implementationPaymentStatus === '50% Pago') {
          return acc + value * 0.5;
      }
      return acc;
  }, 0);

  const averageTicket = contractedLeads.length > 0 ? realizedRevenue / contractedLeads.length : 0;

  const lostValue = finalizedLeads
    .reduce((acc, lead) => acc + (lead.implementationValue || 0), 0);
    
  const monthlyChartData = Array.from({ length: 12 }, (_, i) => {
    const date = subMonths(new Date(), i);
    return { name: format(date, 'MMM/yy', { locale: ptBR }), total: 0 };
  }).reverse();

  contractedLeads.forEach(lead => {
    if (lead.closingDate) {
      const closingDate = new Date(lead.closingDate);
      const month = getMonth(closingDate);
      const year = getYear(closingDate);
      const chartEntry = monthlyChartData.find(d => {
        const [chartMonth, chartYear] = d.name.split('/');
        const monthIndex = ptBR.localize?.month(ptBR.locale.months.findIndex(m => m.toLowerCase().startsWith(chartMonth.toLowerCase())), {width: 'abbreviated'})
        const date = new Date(`${monthIndex} 1, 20${chartYear}`);
        return getMonth(date) === month && getYear(date) === year;
      });
      if (chartEntry) {
        chartEntry.total += lead.implementationValue || 0;
      }
    }
  });


  if (loading) {
    return (
      <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <Skeleton className="h-[400px]" />
            </div>
            <div className="lg:col-span-2">
                <Skeleton className="h-[400px]" />
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard Financeiro</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatsCard 
          title="Faturamento Potencial" 
          value={formatCurrency(potentialRevenue)} 
          icon={TrendingUp}
          description="Soma de todos os leads no funil"
        />
        <StatsCard 
          title="Faturamento Realizado" 
          value={formatCurrency(realizedRevenue)} 
          icon={DollarSign}
          description="Soma dos leads 'Contratado'"
        />
        <StatsCard 
            title="Total Recebido" 
            value={formatCurrency(totalReceived)} 
            icon={Banknote}
            description="Valor efetivamente pago"
        />
        <StatsCard 
            title="Total a Receber" 
            value={formatCurrency(totalReceivable)} 
            icon={Receipt}
            description="Valor pendente de contratados"
        />
        <StatsCard 
          title="Ticket Médio" 
          value={formatCurrency(averageTicket)} 
          icon={Target}
          description="Valor médio por contrato fechado"
        />
        <StatsCard 
          title="Valor Perdido" 
          value={formatCurrency(lostValue)} 
          icon={TrendingDown}
          description="Leads 'Finalizado' com valor"
        />
      </div>
       <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <MonthlyRevenueChart data={monthlyChartData} />
            </div>
            <div className="lg:col-span-2">
                <RecentTransactionsTable leads={contractedLeads} />
            </div>
        </div>
    </div>
  );
}
