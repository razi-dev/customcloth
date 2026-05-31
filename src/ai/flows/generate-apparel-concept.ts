'use server';
/**
 * @fileOverview An AI Design Assistant for generating apparel concepts.
 *
 * - generateApparelConcept - A function that generates apparel concepts based on a text prompt.
 * - GenerateApparelConceptInput - The input type for the generateApparelConcept function.
 * - GenerateApparelConceptOutput - The return type for the generateApparelConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateApparelConceptInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired apparel concept.'),
});
export type GenerateApparelConceptInput = z.infer<typeof GenerateApparelConceptInputSchema>;

const GenerateApparelConceptOutputSchema = z.object({
  concept: z.string().describe('A generated apparel concept based on the prompt.'),
});
export type GenerateApparelConceptOutput = z.infer<typeof GenerateApparelConceptOutputSchema>;

export async function generateApparelConcept(input: GenerateApparelConceptInput): Promise<GenerateApparelConceptOutput> {
  return generateApparelConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateApparelConceptPrompt',
  input: {schema: GenerateApparelConceptInputSchema},
  output: {schema: GenerateApparelConceptOutputSchema},
  prompt: `You are an expert apparel designer with a futuristic and modern aesthetic, specializing in creating unique T-shirt and jersey designs.\n\nGenerate a creative and inspiring apparel concept based on the following prompt:\n\nPrompt: {{{prompt}}}\n\nProvide the concept as a concise, one-sentence description.`,
});

const generateApparelConceptFlow = ai.defineFlow(
  {
    name: 'generateApparelConceptFlow',
    inputSchema: GenerateApparelConceptInputSchema,
    outputSchema: GenerateApparelConceptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
