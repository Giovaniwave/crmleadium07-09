
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, updateProfile, type User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

const profileFormSchema = z.object({
  displayName: z.string().min(2, { message: 'O nome deve ter pelo menos 2 caracteres.' }),
});

const DetailItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: React.ReactNode }) => (
    <div className="flex items-start gap-4">
      <Icon className="h-6 w-6 text-muted-foreground mt-1" />
      <div>
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold text-foreground">{value || '-'}</p>
      </div>
    </div>
  );

export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      displayName: '',
    },
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        form.setValue('displayName', currentUser.displayName || '');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [form]);

  async function onSubmit(values: z.infer<typeof profileFormSchema>) {
    if (!user) return;

    try {
      await updateProfile(user, {
        displayName: values.displayName,
      });
      // Force a re-render to get the latest user info
      setUser({ ...user }); 
      toast({
        title: 'Perfil Atualizado!',
        description: 'Seu nome de perfil foi alterado com sucesso.',
      });
    } catch (error) {
      console.error('Error updating profile: ', error);
      toast({
        title: 'Erro!',
        description: 'Não foi possível atualizar seu perfil.',
        variant: 'destructive',
      });
    }
  }


  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
        <Card className="w-full max-w-lg">
          <CardHeader className="items-center text-center">
             <Skeleton className="h-24 w-24 rounded-full" />
             <Skeleton className="h-8 w-40 mt-4" />
             <Skeleton className="h-4 w-56 mt-2" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return (
        <div className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8">
            <Card className="w-full max-w-lg">
                 <CardHeader>
                    <CardTitle>Usuário não encontrado</CardTitle>
                    <CardDescription>
                        Não foi possível carregar as informações do usuário. Por favor, tente fazer login novamente.
                    </CardDescription>
                 </CardHeader>
            </Card>
        </div>
    )
  }

  return (
    <div className="flex flex-1 items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-50/50">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="items-center text-center p-6">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
            <AvatarFallback className="text-3xl bg-black text-white">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl">{user.displayName || 'Usuário'}</CardTitle>
          <CardDescription className="text-base">{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <h3 className="text-xl font-semibold mb-4 border-b pb-2">Editar Perfil</h3>
                <FormField
                    control={form.control}
                    name="displayName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nome do Perfil</FormLabel>
                        <FormControl>
                        <Input placeholder="Seu nome" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <DetailItem icon={Mail} label="Email" value={user.email} />
                 <Button type="submit" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
                </Button>
            </form>
          </Form>

        </CardContent>
      </Card>
    </div>
  );
}
