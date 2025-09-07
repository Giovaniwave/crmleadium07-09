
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  email: z.string().email({ message: 'E-mail inválido.' }),
  password: z.string(), // A senha não será verificada, mas o campo permanece na UI
});

export default function LoginPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const q = query(collection(db, "leads"), where("email", "==", values.email));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        // Email existe no banco de dados
        toast({
          title: 'Login bem-sucedido!',
          description: "Redirecionando para o dashboard."
        });
        router.push('/dashboard');
      } else {
        // Email não encontrado
        toast({
          title: 'Erro de Autenticação!',
          description: 'O e-mail fornecido não foi encontrado.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      console.error('Erro ao verificar o e-mail: ', error);
      toast({
        title: 'Erro!',
        description: 'Ocorreu um erro ao tentar fazer o login.',
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-sm bg-black text-white">
        <CardHeader className="text-center">
            <Image 
                src="https://i.ibb.co/XfwSQ84z/logoofic-removebg-preview.png"
                width={200}
                height={50}
                alt="LeadFlow Logo"
                className="mx-auto mb-4"
            />
          <CardTitle>Bem-vindo de volta!</CardTitle>
          <CardDescription className="text-gray-400">Faça login para acessar seu painel.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>E-mail</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="seu@email.com" 
                        {...field} 
                        className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="********" 
                        {...field} 
                        className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Verificando...' : 'Entrar'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
