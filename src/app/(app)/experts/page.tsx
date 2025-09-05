
'use client';

import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Lead } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";


export default function ExpertsPage() {
  const [data, setData] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "leads"), where("status", "==", "Contratado"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const expertsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Lead));
      setData(expertsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
      return (
          <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
              <div className="flex items-center justify-between space-y-2">
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-10 w-40" />
              </div>
              <Skeleton className="h-96 w-full" />
          </div>
      )
  }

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
