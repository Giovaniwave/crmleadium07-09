
"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Lead, LeadStatus } from "@/types";
import { subDays, format } from "date-fns";
import { leadStatuses } from "@/lib/utils";

const statusColors: Record<LeadStatus, string> = {
  'Novo': '#3b82f6', // blue
  'Em Contato': '#f97316', // orange
  'Em Negociação': '#facc15', // yellow
  'Contratado': '#22c55e', // green
  'Remarketing': '#a855f7', // purple
  'Finalizado': '#ef4444', // red
};


export function LeadsByStatusChart({ leads }: { leads: Lead[] }) {
  const last30Days = Array.from({ length: 30 }, (_, i) =>
    format(subDays(new Date(), i), "yyyy-MM-dd")
  ).reverse();

  const dataByStatus = leadStatuses.map((status) => {
    return {
      name: status,
      data: last30Days.map((date) => {
        const dateObj = new Date(date);
        return {
          date,
          count: leads.filter(
            (lead) =>
              lead.status === status && new Date(lead.entryDate) <= dateObj
          ).length,
        };
      }),
    };
  });
  
  const formattedData = last30Days.map((date, index) => {
      const entry: { date: string; [key: string]: any } = { date: format(new Date(date), 'dd/MM') };
      dataByStatus.forEach((status) => {
        entry[status.name] = status.data[index].count;
      });
      return entry;
    });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Evolução de Leads por Status</CardTitle>
        <CardDescription>
          Acompanhe o crescimento de leads em cada etapa nos últimos 30 dias.
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={formattedData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
             <defs>
              {leadStatuses.map((status) => (
                <linearGradient key={status} id={`color${status.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={statusColors[status]} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={statusColors[status]} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
            />
            <Tooltip
                cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                contentStyle={{
                    backgroundColor: "hsl(var(--background))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                }}
            />
            <Legend wrapperStyle={{fontSize: "12px", paddingTop: '10px'}}/>
            {leadStatuses.map((status) => (
              <Area
                key={status}
                type="monotone"
                dataKey={status}
                stackId="1"
                stroke={statusColors[status]}
                strokeWidth={2}
                fill={`url(#color${status.replace(/\s+/g, '')})`}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
