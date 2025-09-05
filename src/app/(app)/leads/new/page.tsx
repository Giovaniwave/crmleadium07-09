
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Checkbox } from '@/components/ui/checkbox';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const socialNetworks = ['Instagram', 'Facebook', 'TikTok', 'YouTube'] as const;

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'O nome deve ter pelo menos 2 caracteres.',
  }),
  instagram: z.string().optional(),
  influencerTime: z.string().optional(),
  mainSocialNetworks: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: 'Você precisa selecionar pelo menos uma rede social.',
    })
    .refine((value) => value.length <= 2, {
      message: 'Você pode selecionar no máximo duas redes sociais.',
    }),
  niche: z.string().optional(),
  monetization: z.enum([
    'Publis / parcerias',
    'Consultorias individuais',
    'Produtos físicos',
    'Ainda não monetizo',
    'Infoprodutos',
  ]),
  currentSituation: z.enum([
    'Tenho engajamento, mas não sei transformar em vendas.',
    'Estou esgotado(a) com horas de consultoria.',
    'Minha receita é instável, sobe e desce.',
    'Não faço ideia por onde começar.',
  ]),
  monthlyGoal: z.enum(['R$ 5k', 'R$ 10k', 'R$ 20k+']),
  weeklyHours: z.enum([
    'Até 3 horas',
    'Entre 3 e 10 horas',
    'Mais de 10 horas',
  ]),
  paidTraffic: z.enum([
    'Sim, estou pronto.',
    'Talvez, quero entender melhor.',
    'Não, não tenho interesse.',
  ]),
  startDate: z.enum(['Agora', 'Nos próximos 30 dias', 'Ainda estou pensando']),
  whatsapp: z.string().min(10, { message: 'Número de WhatsApp inválido' }),
  email: z.string().email({ message: 'E-mail inválido.' }),
  social1: z.string().optional(),
  social2: z.string().optional(),
});

export default function NewLeadPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      instagram: '',
      influencerTime: '',
      mainSocialNetworks: [],
      niche: '',
      whatsapp: '',
      email: '',
      social1: '',
      social2: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await addDoc(collection(db, 'leads'), {
        ...values,
        status: 'Novo',
        entryDate: new Date().toISOString(),
        score: null,
        rationale: null,
        agent: {
          name: 'John Doe', // Placeholder, replace with actual agent logic
        },
        createdAt: serverTimestamp(),
      });
      toast({
        title: 'Lead Cadastrado!',
        description: 'O novo lead foi cadastrado com sucesso.',
      });
      router.push('/leads');
    } catch (error) {
      console.error('Error adding document: ', error);
      toast({
        title: 'Erro!',
        description: 'Não foi possível cadastrar o lead.',
        variant: 'destructive',
      });
    }
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Cadastrar Novo Lead</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Informações Básicas */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Informações Básicas</h3>
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="instagram"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Instagram (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="@seuinstagram" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="influencerTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quanto tempo você é influencer?</FormLabel>
                      <FormControl>
                        <Input placeholder="Ex: 2 anos" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mainSocialNetworks"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">
                          Qual rede social você tem mais audiência?
                        </FormLabel>
                        <FormDescription>
                          Selecione até duas opções.
                        </FormDescription>
                      </div>
                      {socialNetworks.map((item) => (
                        <FormField
                          key={item}
                          control={form.control}
                          name="mainSocialNetworks"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item)}
                                    onCheckedChange={(checked) => {
                                      const currentValue = field.value || [];
                                      if (checked) {
                                        if (currentValue.length < 2) {
                                           field.onChange([...currentValue, item]);
                                        }
                                      } else {
                                        field.onChange(
                                          currentValue.filter(
                                            (value) => value !== item
                                          )
                                        );
                                      }
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {item}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="niche"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nicho de atuação?</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ex: Fitness, Culinária"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Qualificação */}
              <div className="space-y-6">
                <h3 className="text-lg font-medium">Qualificação do Lead</h3>

                <FormField
                  control={form.control}
                  name="monetization"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Como você ganha dinheiro atualmente com sua audiência?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Publis / parcerias" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Publis / parcerias
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Consultorias individuais" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Consultorias individuais
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Produtos físicos" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Produtos físicos
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Ainda não monetizo" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Ainda não monetizo
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Infoprodutos" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Infoprodutos
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="currentSituation"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Qual dessas frases mais representa você hoje?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Tenho engajamento, mas não sei transformar em vendas." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Tenho engajamento, mas não sei transformar em
                              vendas.
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Estou esgotado(a) com horas de consultoria." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Estou esgotado(a) com horas de consultoria.
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Minha receita é instável, sobe e desce." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Minha receita é instável, sobe e desce.
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Não faço ideia por onde começar." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Não faço ideia por onde começar.
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="monthlyGoal"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Se você tivesse um produto digital rodando no
                        automático, quanto gostaria de faturar por mês?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="R$ 5k" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              R$ 5k
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="R$ 10k" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              R$ 10k
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="R$ 20k+" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              R$ 20k+
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="weeklyHours"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Quantas horas por semana você está disposto(a) a
                        investir para estruturar esse crescimento?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Até 3 horas" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Até 3 horas
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Entre 3 e 10 horas" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Entre 3 e 10 horas
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Mais de 10 horas" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Mais de 10 horas
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="paidTraffic"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Você estaria disposto(a) a investir em tráfego pago
                        junto com a Leadium para acelerar os resultados?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Sim, estou pronto." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Sim, estou pronto.
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Talvez, quero entender melhor." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Talvez, quero entender melhor.
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Não, não tenho interesse." />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Não, não tenho interesse.
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Quando você gostaria de começar a transformar sua
                        audiência em faturamento previsível?
                      </FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Agora" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Agora
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Nos próximos 30 dias" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Nos próximos 30 dias
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Ainda estou pensando" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              Ainda estou pensando
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Dados de Agendamento */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Dados de Agendamento</h3>
                <FormField
                  control={form.control}
                  name="whatsapp"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp</FormLabel>
                      <FormControl>
                        <Input placeholder="(XX) XXXXX-XXXX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl>
                        <Input placeholder="seu@email.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="social1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rede Social 1 (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Link para perfil" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="social2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rede Social 2 (Opcional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Link para perfil" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Cadastrando...' : 'Cadastrar Lead'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
