'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a detailed audience persona.
 * It takes a brief audience description and niche, and creates a rich profile.
 * 
 * - generateAudiencePersona - The main function to generate the persona.
 */

import { ai } from '@/ai/genkit';
import { GenerateAudiencePersonaInputSchema, GenerateAudiencePersonaOutputSchema, type GenerateAudiencePersonaInput } from '@/ai/schemas/persona';

export async function generateAudiencePersona(input: GenerateAudiencePersonaInput): Promise<import("@/ai/schemas/persona").GenerateAudiencePersonaOutput> {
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
