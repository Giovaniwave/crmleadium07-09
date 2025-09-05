"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Lead } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, User } from "lucide-react";

export const columns: ColumnDef<Lead>[] = [
  {
    accessorKey: "name",
    header: "Expert",
    cell: ({ row }) => {
      const lead = row.original;
      return (
        <div className="flex items-center gap-3">
           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
             <User className="h-6 w-6 text-black" />
           </div>
          <div>
            <div className="font-medium">{lead.name}</div>
            <div className="text-sm text-muted-foreground">{lead.email}</div>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "company",
    header: "Empresa",
  },
    {
    accessorKey: "score",
    header: "Score",
    cell: ({ row }) => {
      const score = row.original.score;
      if (!score) return <span className="text-muted-foreground">-</span>;
      return (
        <Badge variant={'default'}>
          <Star className="mr-1 h-3 w-3" />
          {score}
        </Badge>
      );
    },
  },
  {
    accessorKey: "entryDate",
    header: "Data Contrato",
    cell: ({ row }) => {
      const date = new Date(row.getValue("entryDate"));
      return new Intl.DateTimeFormat("pt-BR").format(date);
    },
  },
  {
    accessorKey: "agent",
    header: "Responsável",
    cell: ({ row }) => {
        const agent = row.original.agent;
        return (
            <div className="flex items-center gap-2">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                    <User className="h-4 w-4 text-black" />
                </div>
                <span className="text-sm">{agent.name}</span>
            </div>
        )
    }
  },
];
