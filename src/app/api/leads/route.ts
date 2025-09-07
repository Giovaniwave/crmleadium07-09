
import { NextResponse, type NextRequest } from 'next/server';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  email: z.string().email({ message: 'E-mail inválido.' }),
  instagram: z.string().optional(),
  influencerTime: z.string().optional(),
  mainSocialNetworks: z.array(z.string()).optional(),
  niche: z.string().optional(),
  monetization: z.enum([
    'Publis / parcerias',
    'Consultorias individuais',
    'Produtos físicos',
    'Ainda não monetizo',
    'Infoprodutos',
  ]).optional(),
  currentSituation: z.enum([
    'Tenho engajamento, mas não sei transformar em vendas.',
    'Estou esgotado(a) com horas de consultoria.',
    'Minha receita é instável, sobe e desce.',
    'Não faço ideia por onde começar.',
  ]).optional(),
  monthlyGoal: z.enum(['R$ 5k', 'R$ 10k', 'R$ 20k+']).optional(),
  weeklyHours: z.enum([
    'Até 3 horas',
    'Entre 3 e 10 horas',
    'Mais de 10 horas',
  ]).optional(),
  paidTraffic: z.enum([
    'Sim, estou pronto.',
    'Talvez, quero entender melhor.',
    'Não, não tenho interesse.',
  ]).optional(),
  startDate: z.enum(['Agora', 'Nos próximos 30 dias', 'Ainda estou pensando']).optional(),
  whatsapp: z.string().optional(),
  social1: z.string().optional(),
  social2: z.string().optional(),
  company: z.string().optional(), // Adding company
});


export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('Authorization');
  const expectedToken = `Bearer ${process.env.API_SECRET_KEY}`;

  if (!authHeader || authHeader !== expectedToken) {
    return NextResponse.json({ message: 'Acesso não autorizado.' }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Validate essential fields
    const { name, email } = body;
    if (!name || !email) {
      return NextResponse.json({ message: 'Nome e email são obrigatórios.' }, { status: 400 });
    }
    
    // Parse with the full schema, but only essentials are hard required
    const validatedData = formSchema.parse(body);

    const newLead = {
      ...validatedData,
      status: 'Novo' as const,
      entryDate: new Date().toISOString(),
      score: null,
      rationale: null,
      agent: {
        name: 'Automação', // Or any default agent for API submissions
      },
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(collection(db, 'leads'), newLead);

    return NextResponse.json({ message: 'Lead criado com sucesso!', id: docRef.id }, { status: 201 });

  } catch (error) {
    console.error('Erro ao criar lead via API:', error);
    if (error instanceof z.ZodError) {
        return NextResponse.json({ message: 'Dados inválidos.', errors: error.errors }, { status: 400 });
    }
    return NextResponse.json({ message: 'Erro interno do servidor.' }, { status: 500 });
  }
}
