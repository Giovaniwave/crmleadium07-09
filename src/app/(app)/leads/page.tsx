
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KanbanBoard } from "@/components/leads/kanban-board";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { columns } from "@/components/leads/columns";
import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Lead } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { LeadDetailsSheet } from "@/components/leads/lead-details-sheet";
import { ContractLeadDialog } from "@/components/leads/contract-lead-dialog";


export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'leads'), (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
      setLeads(leadsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDetailsClick = (lead: Lead) => {
    setSelectedLead(lead);
  };

  const handleEditClick = (lead: Lead) => {
    setEditingLead(lead);
  };

  const handleSheetOpenChange = (open: boolean) => {
    if (!open) {
      setSelectedLead(null);
    }
  };
  
  const handleDialogClose = (updatedLead?: Partial<Lead> & { id: string }) => {
      if (updatedLead) {
        setLeads(prevLeads => prevLeads.map(l => l.id === updatedLead.id ? {...l, ...updatedLead} : l));
      }
      setEditingLead(null);
  }

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Leads</h2>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/leads/new">
              <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Lead
            </Link>
          </Button>
        </div>
      </div>
      <Tabs defaultValue="kanban" className="space-y-4">
        <TabsList>
          <TabsTrigger value="kanban">Kanban</TabsTrigger>
          <TabsTrigger value="lista">Lista</TabsTrigger>
        </TabsList>
        <TabsContent value="kanban" className="m-0">
          {loading ? <Skeleton className="h-[600px] w-full" /> : <KanbanBoard leads={leads} onDetailsClick={handleDetailsClick} onEditClick={handleEditClick} />}
        </TabsContent>
        <TabsContent value="lista" className="space-y-4">
           {loading ? <Skeleton className="h-[600px] w-full" /> : <DataTable columns={columns({ onDetailsClick: handleDetailsClick, onEditClick: handleEditClick })} data={leads} filterKey="name" />}
        </TabsContent>
      </Tabs>
      <LeadDetailsSheet 
        lead={selectedLead}
        open={!!selectedLead}
        onOpenChange={handleSheetOpenChange}
      />
      <ContractLeadDialog
        lead={editingLead}
        open={!!editingLead}
        onClose={handleDialogClose}
      />
    </div>
  );
}
