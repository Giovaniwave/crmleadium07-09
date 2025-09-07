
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
import type { Lead, ImplementationPaymentStatus } from '@/types';
import { useEffect } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const formSchema = z.object({
  implementationValue: z.coerce.number().min(0, {
    message: 'O valor deve ser positivo.',
  }).optional(),
  commissionPercentage: z.coerce.number().min(0).max(100, {
    message: 'A comissão deve ser entre 0 e 100%.',
  }).optional(),
  implementationPaymentStatus: z.enum(['Não Pago', '50% Pago', 'Pago Integralmente', 'Contrato de P/%']).optional(),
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
      implementationPaymentStatus: 'Não Pago',
    },
  });

  useEffect(() => {
    if (lead) {
      form.setValue('implementationValue', lead.implementationValue || 0);
      form.setValue('commissionPercentage', lead.commissionPercentage || 0);
      form.setValue('implementationPaymentStatus', lead.implementationPaymentStatus || 'Não Pago');
    }
  }, [lead, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!lead) return;

    try {
      const leadRef = doc(db, 'leads', lead.id);
      
      let paymentStatus: ImplementationPaymentStatus | undefined = values.implementationPaymentStatus;

      // Logic for the new status
      if (values.implementationValue === 0 && values.commissionPercentage && values.commissionPercentage > 0) {
        paymentStatus = 'Contrato de P/%';
      }

      const updateData: Partial<Lead> = {
        implementationValue: values.implementationValue,
        commissionPercentage: values.commissionPercentage,
        implementationPaymentStatus: paymentStatus,
      };

      if (lead.status !== 'Contratado' && (values.implementationValue || 0) >= 0 && (values.commissionPercentage || 0) > 0) {
        updateData.status = 'Contratado';
        updateData.closingDate = new Date().toISOString();
      }

      await updateDoc(leadRef, updateData);

      toast({
        title: 'Valores do Lead Atualizados!',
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
  
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Valores: {lead?.name}</DialogTitle>
          <DialogDescription>
            Ajuste os valores de implementação, comissão e status do pagamento para este contrato.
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

            <FormField
              control={form.control}
              name="implementationPaymentStatus"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Status do Pagamento da Implementação</FormLabel>
                   <FormDescription>Será definido como "Contrato de P/%" se o valor for 0 e a comissão maior que 0.</FormDescription>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Não Pago" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Não Pago
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="50% Pago" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          50% Pago
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Pago Integralmente" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Pago Integralmente
                        </FormLabel>
                      </FormItem>
                       <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Contrato de P/%" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Contrato de P/%
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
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
                {form.formState.isSubmitting ? 'Salvando...' : 'Salvar'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
