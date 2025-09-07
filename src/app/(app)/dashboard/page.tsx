
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import type { Lead } from '@/types';
import { StatsCard } from "@/components/dashboard/stats-card";
import { LeadsByStatusChart } from "@/components/dashboard/leads-by-status-chart";
import { Activity, CheckCircle, Clock, Users, User } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { LeadStatus } from "@/types";
import { cn } from "@/lib/utils";
import { Skeleton } from '@/components/ui/skeleton';
import { differenceInDays, startOfMonth } from 'date-fns';

const statusColors: Record<LeadStatus, string> = {
  'Novo': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  'Em Contato': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  'Em Negociação': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'Contratado': 'bg-green-500/10 text-green-600 border-green-500/20',
  'Remarketing': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  'Finalizado': 'bg-red-500/10 text-red-600 border-red-500/20',
};


export default function DashboardPage() {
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

  const totalLeads = leads.length;
  const contractedLeads = leads.filter(
    (lead) => lead.status === "Contratado"
  );
  const conversionRate =
    totalLeads > 0 ? ((contractedLeads.length / totalLeads) * 100).toFixed(1) : "0";

  const avgClosingTime = () => {
    if (contractedLeads.length === 0) return "N/A";
    const totalDays = contractedLeads.reduce((acc, lead) => {
        if (lead.entryDate && lead.closingDate) {
            return acc + differenceInDays(new Date(lead.closingDate), new Date(lead.entryDate));
        }
        return acc;
    }, 0);
    const avg = Math.round(totalDays / contractedLeads.length);
    return `${avg} dia(s)`;
  }

  const newLeadsThisMonth = leads.filter(lead => {
    const entryDate = new Date(lead.entryDate);
    return entryDate >= startOfMonth(new Date());
  }).length;

  const recentLeads = leads.sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime()).slice(0, 5);

  if (loading) {
    return (
        <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
            </div>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Skeleton className="h-[450px]" />
                <Card>
                    <CardHeader>
                        <CardTitle>Leads Recentes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                            <Skeleton className="h-12 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total de Leads"
          value={totalLeads.toString()}
          icon={Activity}
          description="Total de leads no funil"
          iconColor="text-blue-500"
          bgColor="bg-blue-100"
        />
        <StatsCard
          title="Taxa de Conversão"
          value={`${conversionRate}%`}
          icon={CheckCircle}
          description={`${contractedLeads.length} leads contratados`}
          iconColor="text-green-500"
          bgColor="bg-green-100"
        />
        <StatsCard
          title="Tempo Médio Fechamento"
          value={avgClosingTime()}
          icon={Clock}
          description="Desde o primeiro contato"
          iconColor="text-yellow-500"
          bgColor="bg-yellow-100"
        />
        <StatsCard
          title="Novos Leads (Mês)"
          value={newLeadsThisMonth.toString()}
          icon={Users}
          description="Leads recebidos este mês"
          iconColor="text-purple-500"
          bgColor="bg-purple-100"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LeadsByStatusChart leads={leads} />
        <Card>
          <CardHeader>
            <CardTitle>Leads Recentes</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentLeads.length > 0 ? (
                    recentLeads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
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
                          <Badge variant="outline" className={cn(statusColors[lead.status])}>{lead.status}</Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={2}
                        className="h-24 text-center"
                      >
                        Nenhum lead recente.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
