'use server';
/**
 * @fileOverview Generates soft and hard call-to-actions (CTAs) for creators.
 *
 * - suggestActionPrompts - A function that generates soft and hard CTAs.
 * - SuggestActionPromptsInput - The input type for the suggestActionPrompts function.
 * - SuggestActionPromptsOutput - The return type for the suggestActionPrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestActionPromptsInputSchema = z.object({
  platform: z
    .string()
    .describe('The target platform (YouTube, Instagram, X/Twitter, LinkedIn).'),
  tone: z.string().describe('The creator tone (Professional, Gen-Z, Educational, Bold, Storytelling).'),
  goal: z.string().describe('The content goal (Growth, Engagement, Authority, Monetization).'),
});
export type SuggestActionPromptsInput = z.infer<typeof SuggestActionPromptsInputSchema>;

const SuggestActionPromptsOutputSchema = z.object({
  softCTA: z.string().describe('An engagement-based call to action.'),
  hardCTA: z.string().describe('A growth or monetization-focused call to action.'),
});
export type SuggestActionPromptsOutput = z.infer<typeof SuggestActionPromptsOutputSchema>;

export async function suggestActionPrompts(input: SuggestActionPromptsInput): Promise<SuggestActionPromptsOutput> {
  return suggestActionPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestActionPromptsPrompt',
  input: {schema: SuggestActionPromptsInputSchema},
  output: {schema: SuggestActionPromptsOutputSchema},
  prompt: `You are a content strategist generating call-to-actions (CTAs) for creators.

  Generate one soft CTA (engagement-based) and one hard CTA (growth/monetization-focused) based on the following information:

  Platform: {{{platform}}}
  Tone: {{{tone}}}
  Goal: {{{goal}}}

  Soft CTA:
  Hard CTA:`,
});

const suggestActionPromptsFlow = ai.defineFlow(
  {
    name: 'suggestActionPromptsFlow',
    inputSchema: SuggestActionPromptsInputSchema,
    outputSchema: SuggestActionPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
