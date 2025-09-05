
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import { mockLeads } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

async function getExperts() {
  // In a real app, you'd fetch this from your database
  return mockLeads.filter((lead) => lead.status === "Contratado");
}

export default async function ExpertsPage() {
  const data = await getExperts();

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Experts</h2>
        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/leads/new">
              <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Expert
            </Link>
          </Button>
        </div>
      </div>
      <DataTable columns={columns} data={data} filterKey="name" />
    </div>
  );
}
