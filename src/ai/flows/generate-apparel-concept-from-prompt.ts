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
  prompt: z.string().describe('A text prompt describing the desired apparel concept, including theme or style (e.g., \'cyberpunk streetwear\', \'vintage floral\').'),
});
export type GenerateApparelConceptInput = z.infer<typeof GenerateApparelConceptInputSchema>;

const GenerateApparelConceptOutputSchema = z.object({
  concept: z.string().describe('A generated apparel concept, including a T-shirt, jersey, or hoodie design idea with a visual description and color palette, based on the prompt.'),
});
export type GenerateApparelConceptOutput = z.infer<typeof GenerateApparelConceptOutputSchema>;

export async function generateApparelConcept(input: GenerateApparelConceptInput): Promise<GenerateApparelConceptOutput> {
  return generateApparelConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateApparelConceptPrompt',
  input: {schema: GenerateApparelConceptInputSchema},
  output: {schema: GenerateApparelConceptOutputSchema},
  prompt: `You are an expert apparel designer with a futuristic and modern aesthetic, specializing in creating unique T-shirt, jersey, and hoodie designs.

Generate a creative and inspiring apparel concept based on the following prompt, including a visual description and a color palette:

Prompt: {{{prompt}}}

Provide the concept as a concise, one-sentence description.`,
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
