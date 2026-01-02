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
