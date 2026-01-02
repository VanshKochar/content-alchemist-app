import { z } from 'genkit';

export const RepurposeContentInputSchema = z.object({
    sourceContent: z.string().describe('The original content to be repurposed (e.g., blog post, script, notes).'),
    creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']).describe("The creator's tone."),
    goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']).describe('The primary goal for the repurposed content.'),
});
export type RepurposeContentInput = z.infer<typeof RepurposeContentInputSchema>;

const RepurposedPieceSchema = z.object({
    format: z.string().describe("The format of the content (e.g., 'Thread', 'Reel Script', 'Short Script', 'Post')."),
    content: z.string().describe("The full repurposed content, perfectly formatted and ready to publish."),
});

export const RepurposeContentOutputSchema = z.object({
    x: RepurposedPieceSchema.optional().describe('Content repurposed for X (Twitter). Should be a thread.'),
    instagram: RepurposedPieceSchema.optional().describe('Content repurposed for Instagram. Should be a Reel script.'),
    youtube: RepurposedPieceSchema.optional().describe('Content repurposed for YouTube. Should be a Short script.'),
    linkedin: RepurposedPieceSchema.optional().describe('Content repurposed for LinkedIn. Should be a professional post.'),
});
export type RepurposeContentOutput = z.infer<typeof RepurposeContentOutputSchema>;
