"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { Lead } from "@/types";

const chartConfig = {
  leads: {
    label: "Leads",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

interface LeadsByStatusChartProps {
  leads: Lead[];
}

export function LeadsByStatusChart({ leads }: LeadsByStatusChartProps) {
    const data = leads.reduce((acc, lead) => {
        const status = lead.status;
        const existingStatus = acc.find((item) => item.status === status);
        if (existingStatus) {
            existingStatus.leads++;
        } else {
            acc.push({ status, leads: 1 });
        }
        return acc;
    }, [] as { status: string; leads: number }[]);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Leads by Status</CardTitle>
        <CardDescription>Distribution of leads across different stages.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="status"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="leads" fill="var(--color-leads)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
