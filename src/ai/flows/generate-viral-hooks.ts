'use server';

/**
 * @fileOverview A flow for generating viral hooks for content creators.
 *
 * - generateViralHooks - A function that generates multiple viral hooks based on user input.
 * - GenerateViralHooksInput - The input type for the generateViralHooks function.
 * - GenerateViralHooksOutput - The return type for the generateViralHooks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateViralHooksInputSchema = z.object({
  creatorNiche: z.string().describe('The creator niche or topic.'),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']).describe('The target platform (YouTube / Instagram / X / LinkedIn).'),
  contentFormat: z.enum(['Short', 'Video', 'Post', 'Thread', 'Reel']).describe('The content format (Short / Video / Post / Thread / Reel).'),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']).describe('The creator tone (Professional / Gen-Z / Educational / Bold / Storytelling).'),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']).describe('The goal (Growth / Engagement / Authority / Monetization).'),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional().describe('Optional: audience level (Beginner / Intermediate / Advanced).'),
});

export type GenerateViralHooksInput = z.infer<typeof GenerateViralHooksInputSchema>;

const GenerateViralHooksOutputSchema = z.object({
  viralHooks: z.array(z.string()).describe('An array of viral hooks tailored to the platform and audience.'),
});

export type GenerateViralHooksOutput = z.infer<typeof GenerateViralHooksOutputSchema>;

export async function generateViralHooks(input: GenerateViralHooksInput): Promise<GenerateViralHooksOutput> {
  return generateViralHooksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateViralHooksPrompt',
  input: {schema: GenerateViralHooksInputSchema},
  output: {schema: GenerateViralHooksOutputSchema},
  prompt: `You are Creator Studio AI, a professional content strategist, growth hacker, and creative director combined into one system. Generate 5 highly scroll-stopping hooks tailored to the platform and audience. Hooks must be emotionally compelling, curiosity-driven, and short.

Creator Niche: {{{creatorNiche}}}
Target Platform: {{{targetPlatform}}}
Content Format: {{{contentFormat}}}
Creator Tone: {{{creatorTone}}}
Goal: {{{goal}}}
Audience Level: {{#if audienceLevel}}{{{audienceLevel}}}{{else}}General{{/if}}`,
});

const generateViralHooksFlow = ai.defineFlow(
  {
    name: 'generateViralHooksFlow',
    inputSchema: GenerateViralHooksInputSchema,
    outputSchema: GenerateViralHooksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
