'use server';
/**
 * @fileOverview An AI Design Assistant for suggesting design variations.
 *
 * - suggestDesignVariations - A function that suggests design variations based on a base design idea and a request.
 * - SuggestDesignVariationsInput - The input type for the suggestDesignVariations function.
 * - SuggestDesignVariationsOutput - The return type for the suggestDesignVariations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestDesignVariationsInputSchema = z.object({
  baseDesignIdea: z.string().describe('The original design idea provided by the user.'),
  variationRequest: z.string().describe('The user request for design variations (e.g., \'make this design more minimalist\', \'add a retro feel\', \'suggest alternative color schemes\').'),
});
export type SuggestDesignVariationsInput = z.infer<typeof SuggestDesignVariationsInputSchema>;

const SuggestDesignVariationsOutputSchema = z.object({
  variations: z.array(z.string()).describe('A list of suggested design variations.'),
});
export type SuggestDesignVariationsOutput = z.infer<typeof SuggestDesignVariationsOutputSchema>;

export async function suggestDesignVariations(input: SuggestDesignVariationsInput): Promise<SuggestDesignVariationsOutput> {
  return suggestDesignVariationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDesignVariationsPrompt',
  input: { schema: SuggestDesignVariationsInputSchema },
  output: { schema: SuggestDesignVariationsOutputSchema },
  prompt: `You are a creative and experienced apparel designer tasked with providing design variations.

Given a base design idea and a specific request for variation, generate a list of design variations that align with the request.

Base Design Idea: {{{baseDesignIdea}}}

Variation Request: {{{variationRequest}}}

Provide the variations as a JSON array of strings. Each string should be a concise description of a design variation.`,
});

const suggestDesignVariationsFlow = ai.defineFlow(
  {
    name: 'suggestDesignVariationsFlow',
    inputSchema: SuggestDesignVariationsInputSchema,
    outputSchema: SuggestDesignVariationsOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);
