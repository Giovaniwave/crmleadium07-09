
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Lead } from '@/types';
import { useEffect } from 'react';

const formSchema = z.object({
  implementationValue: z.coerce.number().min(0, {
    message: 'O valor deve ser positivo.',
  }).optional(),
  commissionPercentage: z.coerce.number().min(0).max(100, {
    message: 'A comissão deve ser entre 0 e 100%.',
  }).optional(),
});

type ContractLeadDialogProps = {
  lead: Lead | null;
  open: boolean;
  onClose: (updatedLead?: Partial<Lead> & { id: string }) => void;
};

export function ContractLeadDialog({
  lead,
  open,
  onClose,
}: ContractLeadDialogProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      implementationValue: 0,
      commissionPercentage: 0,
    },
  });

  useEffect(() => {
    if (lead) {
      form.setValue('implementationValue', lead.implementationValue || 0);
      form.setValue('commissionPercentage', lead.commissionPercentage || 0);
    }
  }, [lead, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!lead) return;

    try {
      const leadRef = doc(db, 'leads', lead.id);
      const updateData: Partial<Lead> = {
        implementationValue: values.implementationValue,
        commissionPercentage: values.commissionPercentage,
        status: 'Contratado',
        closingDate: lead.status !== 'Contratado' ? new Date().toISOString() : lead.closingDate,
      };

      await updateDoc(leadRef, updateData);

      toast({
        title: 'Lead Contratado!',
        description: `Os dados financeiros do lead "${lead.name}" foram salvos.`,
      });
      
      onClose({ id: lead.id, ...updateData });
      form.reset();
    } catch (error) {
      console.error('Error updating lead: ', error);
      toast({
        title: 'Erro!',
        description: 'Não foi possível atualizar os valores do lead.',
        variant: 'destructive',
      });
    }
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      form.reset();
      onClose();
    }
  };
  
  const title = lead?.status === 'Contratado' ? `Editar Valores: ${lead?.name}` : `Contratar Lead: ${lead?.name}`;
  const description = lead?.status === 'Contratado'
    ? 'Ajuste os valores de implementação e comissão para este contrato.'
    : 'Preencha os valores para mover o lead para "Contratado".';


  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {description}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
            <FormField
              control={form.control}
              name="implementationValue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Valor de Implementação (R$)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ex: 1500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="commissionPercentage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Comissão sobre o Expert (%)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ex: 40" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onClose()}>
                Cancelar
              </Button>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Salvando...' : 'Salvar e Contratar'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
