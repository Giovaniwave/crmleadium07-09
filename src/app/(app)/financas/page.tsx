import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export default function FinancasPage() {
  return (
    <div className="flex h-full flex-1 items-center justify-center p-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <TrendingUp className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl">Módulo Financeiro</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Estamos trabalhando para trazer uma gestão financeira completa para
            você.
          </p>
          <p className="mt-2 font-semibold text-lg text-primary">Em breve!</p>
        </CardContent>
      </Card>
    </div>
  );
}
