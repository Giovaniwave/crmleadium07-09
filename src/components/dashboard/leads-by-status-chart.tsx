
"use client";

import {
  Line,
  LineChart,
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
        return {
          date,
          count: leads.filter(
            (lead) =>
              lead.status === status &&
              format(new Date(lead.entryDate), "yyyy-MM-dd") <= date
          ).length,
        };
      }),
    };
  });

  const formattedData = last30Days.map((date, index) => {
    const entry: { date: string; [key: string]: any } = { date };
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
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(str) => format(new Date(str), "dd/MM")}
            />
            <YAxis />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                borderColor: "hsl(var(--border))",
              }}
            />
            <Legend />
            {leadStatuses.map((status) => (
              <Line
                key={status}
                type="monotone"
                dataKey={status}
                stroke={statusColors[status]}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
