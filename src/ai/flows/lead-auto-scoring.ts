'use server';

/**
 * @fileOverview Automatically scores leads based on their characteristics.
 *
 * - leadAutoScoring - A function that scores a lead.
 * - LeadAutoScoringInput - The input type for the leadAutoScoring function.
 * - LeadAutoScoringOutput - The return type for the leadAutoScoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LeadAutoScoringInputSchema = z.object({
  leadData: z.record(z.any()).describe('Detailed information about the lead, including contact details, source, interaction history, and any other relevant data.'),
  predictiveModels: z.string().describe('Description of predictive models and its parameters used for lead scoring.'),
});
export type LeadAutoScoringInput = z.infer<typeof LeadAutoScoringInputSchema>;

const LeadAutoScoringOutputSchema = z.object({
  score: z.number().describe('The calculated score for the lead, ranging from 0 to 100, indicating its potential value.'),
  rationale: z.string().describe('Explanation of why the lead received the assigned score, detailing the factors that influenced the scoring.'),
});
export type LeadAutoScoringOutput = z.infer<typeof LeadAutoScoringOutputSchema>;

export async function leadAutoScoring(input: LeadAutoScoringInput): Promise<LeadAutoScoringOutput> {
  return leadAutoScoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadAutoScoringPrompt',
  input: {schema: LeadAutoScoringInputSchema},
  output: {schema: LeadAutoScoringOutputSchema},
  prompt: `You are an AI assistant specialized in scoring leads for sales teams.

  Based on the lead data provided and the predictive models in use, you will assess each lead and provide a score reflecting its potential value.

  Lead Data: {{{JSON.stringify leadData}}}
  Predictive Models: {{{predictiveModels}}}

  Assign a score between 0 and 100. Provide a rationale explaining the factors that influenced the scoring.
  Be concise.
`,
});

const leadAutoScoringFlow = ai.defineFlow(
  {
    name: 'leadAutoScoringFlow',
    inputSchema: LeadAutoScoringInputSchema,
    outputSchema: LeadAutoScoringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
