
"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Lead } from "@/types";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Star, User, Edit } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

type ColumnsProps = {
  onDetailsClick: (lead: Lead) => void;
  onEditClick: (lead: Lead) => void;
}

export const columns = ({ onDetailsClick, onEditClick }: ColumnsProps): ColumnDef<Lead>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "name",
    header: "Cliente",
    cell: ({ row }) => {
      const lead = row.original;
      return (
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onDetailsClick(lead)}>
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
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      return <Badge variant="secondary">{row.getValue("status")}</Badge>;
    },
  },
  {
    accessorKey: "score",
    header: "Score",
    cell: ({ row }) => {
      const score = row.original.score;
      if (!score) return <span className="text-muted-foreground">-</span>;
      return (
        <Badge variant={score > 80 ? 'default' : 'outline'}>
          <Star className="mr-1 h-3 w-3" />
          {score}
        </Badge>
      );
    },
  },
  {
    accessorKey: "entryDate",
    header: "Data de Entrada",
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
  {
    id: "actions",
    cell: ({ row }) => {
      const lead = row.original;
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Ações</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onEditClick(lead)}>
              <Edit className="mr-2 h-4 w-4" />
              Editar Valores
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDetailsClick(lead)}>
              <User className="mr-2 h-4 w-4" />
              Ver detalhes
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(lead.id)}
            >
              Copiar ID do Lead
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
