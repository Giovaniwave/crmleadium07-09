
'use client';

import type { Lead, LeadStatus, ImplementationPaymentStatus } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Star, User, Instagram, MessageCircle, Tag, MoreHorizontal, Edit, DollarSign } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from '@/hooks/use-toast';
import { leadStatuses } from '@/lib/utils';
import { ContractLeadDialog } from './contract-lead-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';


const paymentStatusColors: Record<ImplementationPaymentStatus, string> = {
    'Não Pago': 'bg-red-500/10 text-red-600 border-red-500/20',
    '50% Pago': 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    'Pago Integralmente': 'bg-green-500/10 text-green-600 border-green-500/20',
    'Contrato de P/%': 'bg-green-500/10 text-green-600 border-green-500/20',
};

function KanbanCard({ lead, onEditClick, onDetailsClick }: { lead: Lead, onEditClick: () => void, onDetailsClick: () => void }) {
  return (
    <Card
      className="mb-4 group"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('leadId', lead.id);
        e.dataTransfer.setData('currentStatus', lead.status);
      }}
    >
      <CardContent className="p-4 space-y-3 cursor-pointer" onClick={onDetailsClick}>
        <div className="flex justify-between items-start">
          <p className="font-semibold text-sm pr-2">{lead.name}</p>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                <DropdownMenuItem onClick={onEditClick}>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar Valores
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onDetailsClick}>
                    <User className="mr-2 h-4 w-4" />
                    Ver Detalhes
                </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        
        <div className="space-y-2 text-xs text-muted-foreground">
            {lead.instagram && (
                <div className="flex items-center gap-2">
                    <Instagram className="h-3 w-3" />
                    <span>{lead.instagram}</span>
                </div>
            )}
            {lead.whatsapp && (
                <div className="flex items-center gap-2">
                    <MessageCircle className="h-3 w-3" />
                    <span>{lead.whatsapp}</span>
                </div>
            )}
            {lead.niche && (
                <div className="flex items-center gap-2">
                    <Tag className="h-3 w-3" />
                    <span>{lead.niche}</span>
                </div>
            )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
            {lead.score && (
                <Badge variant={lead.score > 80 ? 'default' : 'secondary'}>
                    <Star className="mr-1 h-3 w-3" />
                    {lead.score}
                </Badge>
            )}
            {lead.status === 'Contratado' && lead.implementationPaymentStatus && (
                <Badge className={cn(paymentStatusColors[lead.implementationPaymentStatus])}>
                    <DollarSign className="mr-1 h-3 w-3" />
                    {lead.implementationPaymentStatus}
                </Badge>
            )}
        </div>

        {lead.score && (
          <p className="text-xs text-muted-foreground truncate pt-1">
            {lead.rationale}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function KanbanColumn({
  status,
  leads,
  onDrop,
  onEditClick,
  onDetailsClick,
}: {
  status: LeadStatus;
  leads: Lead[];
  onDrop: (status: LeadStatus, leadId: string, currentStatus: LeadStatus) => void;
  onEditClick: (lead: Lead) => void;
  onDetailsClick: (lead: Lead) => void;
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

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsOver(false);
    const leadId = e.dataTransfer.getData('leadId');
    const currentStatus = e.dataTransfer.getData('currentStatus') as LeadStatus;
    if (leadId) {
      onDrop(status, leadId, currentStatus);
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      className={cn(
        'flex-1 min-w-[280px] rounded-lg transition-colors',
        statusColors[status],
        isOver && 'ring-2 ring-primary ring-offset-2'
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
        {leads.length > 0 ? (
          leads.map((lead) => (
            <KanbanCard key={lead.id} lead={lead} onEditClick={() => onEditClick(lead)} onDetailsClick={() => onDetailsClick(lead)} />
          ))
        ) : (
           <div className="flex h-full items-center justify-center">
                <p className="text-xs text-muted-foreground">Arraste um lead para cá</p>
           </div>
        )}
      </div>
    </div>
  );
}

export function KanbanBoard({ leads: initialLeads, onDetailsClick, onEditClick }: { leads: Lead[], onDetailsClick: (lead: Lead) => void; onEditClick: (lead: Lead) => void; }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  useEffect(() => {
    setLeads(initialLeads);
  }, [initialLeads]);


  const handleDrop = async (newStatus: LeadStatus, leadId: string, currentStatus: LeadStatus) => {
    if (newStatus === currentStatus) return;

    if (newStatus === 'Contratado') {
        const leadToEdit = leads.find(l => l.id === leadId);
        if (leadToEdit) {
            handleEditClick(leadToEdit);
        }
        return; // Don't update status directly, dialog will handle it
    }
    
    // Optimistic UI update
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      )
    );

    const leadRef = doc(db, 'leads', leadId);
    try {
      const updateData: { status: LeadStatus, closingDate?: string | null } = { status: newStatus };
      if (newStatus !== 'Contratado') {
          updateData.closingDate = null;
      }

      await updateDoc(leadRef, updateData);

      toast({
          title: "Status Atualizado!",
          description: `O lead foi movido para "${newStatus}".`
      })
    } catch (error) {
        console.error("Error updating lead status: ", error);
         // Revert UI on error
         setLeads((prevLeads) =>
            prevLeads.map((lead) =>
              lead.id === leadId ? { ...lead, status: currentStatus } : lead
            )
          );
         toast({
            title: "Erro!",
            description: "Não foi possível atualizar o status do lead.",
            variant: "destructive"
        })
    }
  };

  const handleEditDialogClose = (updatedLead?: Partial<Lead> & { id: string }) => {
    if (updatedLead) {
        setLeads(prevLeads => prevLeads.map(l => l.id === updatedLead.id ? {...l, ...updatedLead} : l));
    }
    setEditingLead(null);
  }

  const handleEditClick = (lead: Lead) => {
    setEditingLead(lead);
  };

  return (
    <>
    <div
      className="flex gap-6 overflow-x-auto p-1"
    >
      {leadStatuses.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          leads={leads.filter((lead) => lead.status === status)}
          onDrop={handleDrop}
          onEditClick={handleEditClick}
          onDetailsClick={onDetailsClick}
        />
      ))}
    </div>
    <ContractLeadDialog 
        lead={editingLead}
        open={!!editingLead}
        onClose={handleEditDialogClose}
    />
    </>
  );
}
