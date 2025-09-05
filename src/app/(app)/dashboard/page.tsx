import { mockLeads } from "@/lib/data";
import { StatsCard } from "@/components/dashboard/stats-card";
import { LeadsByStatusChart } from "@/components/dashboard/leads-by-status-chart";
import { Activity, CheckCircle, Clock, Users } from "lucide-react";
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { LeadStatus } from "@/types";
import { cn } from "@/lib/utils";

const statusColors: Record<LeadStatus, string> = {
  'Novo': 'bg-blue-500/10 text-blue-600 border-blue-500/20',
  'Em Contato': 'bg-orange-500/10 text-orange-600 border-orange-500/20',
  'Em Negociação': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
  'Contratado': 'bg-green-500/10 text-green-600 border-green-500/20',
  'Remarketing': 'bg-purple-500/10 text-purple-600 border-purple-500/20',
  'Finalizado': 'bg-red-500/10 text-red-600 border-red-500/20',
};


export default function DashboardPage() {
  const totalLeads = mockLeads.length;
  const contractedLeads = mockLeads.filter(
    (lead) => lead.status === "Contratado"
  ).length;
  const conversionRate =
    totalLeads > 0 ? ((contractedLeads / totalLeads) * 100).toFixed(1) : "0";

  const recentLeads = mockLeads.slice(0, 5);

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
          description={`${contractedLeads} leads contratados`}
          iconColor="text-green-500"
          bgColor="bg-green-100"
        />
        <StatsCard
          title="Tempo Médio Fechamento"
          value="14 dias"
          icon={Clock}
          description="Desde o primeiro contato"
          iconColor="text-yellow-500"
          bgColor="bg-yellow-100"
        />
        <StatsCard
          title="Novos Leads (Mês)"
          value="23"
          icon={Users}
          description="+5.2% vs mês passado"
          iconColor="text-purple-500"
          bgColor="bg-purple-100"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6">
        <LeadsByStatusChart leads={mockLeads} />
        <Card>
          <CardHeader>
            <CardTitle>Leads Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={lead.avatar} alt={lead.name} />
                          <AvatarFallback>
                            {lead.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}