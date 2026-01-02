'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a detailed audience persona.
 * It takes a brief audience description and niche, and creates a rich profile.
 * 
 * - generateAudiencePersona - The main function to generate the persona.
 * - GenerateAudiencePersonaInput - The input type for the function.
 * - GenerateAudiencePersonaOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const GenerateAudiencePersonaInputSchema = z.object({
  audienceDescription: z.string().describe('A brief description of the target audience, including demographics, interests, and struggles.'),
  creatorNiche: z.string().describe("The creator's primary niche or topic area (e.g., 'sustainable travel', 'AI for marketing')."),
});
export type GenerateAudiencePersonaInput = z.infer<typeof GenerateAudiencePersonaInputSchema>;

export const GenerateAudiencePersonaOutputSchema = z.object({
  personaName: z.string().describe("A catchy, alliterative name for this persona (e.g., 'Sustainable Sarah', 'Startup Steve')."),
  personaImagePrompt: z.string().describe("A detailed DALL-E prompt to generate a photorealistic image of this persona. Example: 'Photorealistic image of a 30-year-old woman with blonde hair, wearing glasses, working on a laptop in a cafe, looking thoughtful.'"),
  keyDemographics: z.array(z.string()).describe('A bulleted list of 3-4 key demographic points (age, location, occupation, etc.).'),
  psychographicsAndValues: z.array(z.string()).describe('A bulleted list of 3-4 psychographic traits and core values (e.g., "Values experiences over possessions").'),
  painPoints: z.array(z.string()).describe("A bulleted list of 3-4 major struggles and pain points this persona faces, relevant to the creator's niche."),
  goals: z.array(z.string()).describe("A bulleted list of 3-4 key goals and aspirations for this persona, relevant to the creator's niche."),
  contentOpportunities: z.array(z.string()).describe("A bulleted list of 3-5 specific, actionable content ideas (e.g., video topics, post titles) that would directly address this persona's pain points and goals."),
});
export type GenerateAudiencePersonaOutput = z.infer<typeof GenerateAudiencePersonaOutputSchema>;

export async function generateAudiencePersona(input: GenerateAudiencePersonaInput): Promise<GenerateAudiencePersonaOutput> {
  return generateAudiencePersonaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAudiencePersonaPrompt',
  input: { schema: GenerateAudiencePersonaInputSchema },
  output: { schema: GenerateAudiencePersonaOutputSchema },
  prompt: `You are a world-class brand strategist and market research analyst.
Your task is to take a creator's description of their target audience and expand it into a detailed, actionable persona.

CREATOR'S NICHE: {{{creatorNiche}}}
AUDIENCE DESCRIPTION: {{{audienceDescription}}}

MANDATORY INSTRUCTIONS:
1.  Analyze the provided description and niche to infer deeper insights.
2.  You MUST generate a complete response for EVERY section of the output schema.
3.  The persona name must be catchy and alliterative.
4.  The content opportunities must be highly specific and directly linked to the persona's stated pains and goals. Do not give generic advice.

Generate the detailed persona now.
`,
});

const generateAudiencePersonaFlow = ai.defineFlow(
  {
    name: 'generateAudiencePersonaFlow',
    inputSchema: GenerateAudiencePersonaInputSchema,
    outputSchema: GenerateAudiencePersonaOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
