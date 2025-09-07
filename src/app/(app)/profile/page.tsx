
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, User } from 'lucide-react';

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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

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
            <AvatarFallback className="text-3xl">
              {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-3xl">{user.displayName || 'Usuário'}</CardTitle>
          <CardDescription className="text-base">{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">Detalhes da Conta</h3>
          <div className="space-y-6">
             <DetailItem icon={User} label="Nome do Perfil" value={user.displayName || 'Não definido'} />
             <DetailItem icon={Mail} label="Email" value={user.email} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
