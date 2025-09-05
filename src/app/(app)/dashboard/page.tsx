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

export default function DashboardPage() {
  const totalLeads = mockLeads.length;
  const contractedLeads = mockLeads.filter(
    (lead) => lead.status === "Contratado"
  ).length;
  const conversionRate =
    totalLeads > 0 ? ((contractedLeads / totalLeads) * 100).toFixed(1) : "0";

  const recentLeads = mockLeads.slice(0, 5);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total de Leads"
          value={totalLeads.toString()}
          icon={Activity}
          description="Total de leads no funil"
        />
        <StatsCard
          title="Taxa de Conversão"
          value={`${conversionRate}%`}
          icon={CheckCircle}
          description={`${contractedLeads} leads contratados`}
        />
        <StatsCard
          title="Tempo Médio Fechamento"
          value="14 dias"
          icon={Clock}
          description="Desde o primeiro contato"
        />
        <StatsCard
          title="Novos Leads (Mês)"
          value="23"
          icon={Users}
          description="+5.2% vs mês passado"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <LeadsByStatusChart leads={mockLeads} />
        </div>
        <div className="lg:col-span-2">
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
                        <Badge variant="secondary">{lead.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
