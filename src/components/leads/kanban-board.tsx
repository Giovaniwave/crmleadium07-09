'use client';

import { leadStatuses, mockLeads } from '@/lib/data';
import type { Lead, LeadStatus } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

function KanbanCard({ lead }: { lead: Lead }) {
  return (
    <Card
      className="mb-4 cursor-grab active:cursor-grabbing"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('leadId', lead.id);
      }}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start">
          <p className="font-semibold text-sm">{lead.name}</p>
          <Avatar className="h-8 w-8">
            <AvatarImage src={lead.avatar} alt={lead.name} />
            <AvatarFallback>{lead.name[0]}</AvatarFallback>
          </Avatar>
        </div>
        <p className="text-xs text-muted-foreground">{lead.company}</p>
        {lead.score && (
          <div className="mt-3 flex items-center gap-2 text-sm">
            <Badge variant={lead.score > 80 ? 'default' : 'secondary'}>
              <Star className="mr-1 h-3 w-3" />
              {lead.score}
            </Badge>
            <p className="text-xs text-muted-foreground truncate">
              {lead.rationale}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function KanbanColumn({
  status,
  leads,
  onDrop,
}: {
  status: LeadStatus;
  leads: Lead[];
  onDrop: (status: LeadStatus) => void;
}) {
  const [isOver, setIsOver] = useState(false);

  const statusColors: Record<LeadStatus, string> = {
    'Novo': 'bg-blue-100 dark:bg-blue-900/20',
    'Em Contato': 'bg-orange-100 dark:bg-orange-900/20',
    'Em Negociação': 'bg-yellow-100 dark:bg-yellow-900/20',
    'Contratado': 'bg-green-100 dark:bg-green-900/20',
    'Remarketing': 'bg-purple-100 dark:bg-purple-900/20',
    'Finalizado': 'bg-red-100 dark:bg-red-900/20',
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsOver(false);
        onDrop(status);
      }}
      className={cn(
        'flex-1 min-w-[280px] rounded-lg transition-colors',
        statusColors[status],
        isOver && 'bg-accent/20'
      )}
    >
      <div className="p-4 border-b">
        <h3 className="font-semibold flex items-center gap-2">
          {status}
          <Badge variant="secondary" className="text-xs">
            {leads.length}
          </Badge>
        </h3>
      </div>
      <div className="p-4 h-full">
        {leads.map((lead) => (
          <KanbanCard key={lead.id} lead={lead} />
        ))}
      </div>
    </div>
  );
}

export function KanbanBoard() {
  const [leads, setLeads] = useState<Lead[]>(mockLeads);

  const handleDrop = (newStatus: LeadStatus, leadId: string) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      )
    );
  };

  return (
    <div
      className="flex gap-6 overflow-x-auto p-4"
      onDrop={(e) => {
        const leadId = e.dataTransfer.getData('leadId');
        const target = e.target as HTMLElement;
        const columnEl = target.closest('[data-status]');
        if (columnEl && leadId) {
          const newStatus = columnEl.getAttribute('data-status') as LeadStatus;
          handleDrop(newStatus, leadId);
        }
      }}
    >
      {leadStatuses.map((status) => (
        <div key={status} data-status={status}>
          <KanbanColumn
            status={status}
            leads={leads.filter((lead) => lead.status === status)}
            onDrop={(newStatus) => {
                // This is a fallback for dropping on the column itself
            }}
          />
        </div>
      ))}
    </div>
  );
}
