'use server';
/**
 * @fileOverview An AI tool to generate names and descriptions for custom apparel.
 *
 * - generateApparelNameAndDescription - Generates a name and description for a given apparel design.
 * - GenerateApparelNameAndDescriptionInput - The input type for the generateApparelNameAndDescription function.
 * - GenerateApparelNameAndDescriptionOutput - The output type for the generateApparelNameAndDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateApparelNameAndDescriptionInputSchema = z.object({
  designDescription: z.string().describe('A detailed description of the apparel design, including its style, colors, and any specific elements or themes.'),
});
export type GenerateApparelNameAndDescriptionInput = z.infer<typeof GenerateApparelNameAndDescriptionInputSchema>;

const GenerateApparelNameAndDescriptionOutputSchema = z.object({
  name: z.string().describe('A catchy and compelling name for the apparel.'),
  description: z.string().describe('A persuasive product description that highlights the design's unique features and appeal.'),
});
export type GenerateApparelNameAndDescriptionOutput = z.infer<typeof GenerateApparelNameAndDescriptionOutputSchema>;

export async function generateApparelNameAndDescription(input: GenerateApparelNameAndDescriptionInput): Promise<GenerateApparelNameAndDescriptionOutput> {
  return generateApparelNameAndDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateApparelNameAndDescriptionPrompt',
  input: {schema: GenerateApparelNameAndDescriptionInputSchema},
  output: {schema: GenerateApparelNameAndDescriptionOutputSchema},
  prompt: `You are an expert apparel marketer and copywriter specializing in creating compelling product listings.

Generate a catchy name and a persuasive product description for a custom apparel item based on the following design details:

Design Description: {{{designDescription}}}

Provide the output as a JSON object with 'name' and 'description' keys. Ensure the name is attention-grabbing and the description effectively communicates the unique value and aesthetic of the design.`,
});

const generateApparelNameAndDescriptionFlow = ai.defineFlow(
  {
    name: 'generateApparelNameAndDescriptionFlow',
    inputSchema: GenerateApparelNameAndDescriptionInputSchema,
    outputSchema: GenerateApparelNameAndDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
