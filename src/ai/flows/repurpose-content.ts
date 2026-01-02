'use server';
/**
 * @fileOverview This file defines a Genkit flow for repurposing content across multiple platforms.
 * It takes a source content and transforms it into optimized formats for X, Instagram, YouTube, and LinkedIn.
 * 
 * - repurposeContent - The main function to repurpose content.
 * - RepurposeContentInput - The input type for the repurposeContent function.
 * - RepurposeContentOutput - The return type for the repurposeContent function.
 */

import { ai } from '@/ai/genkit';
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

export async function repurposeContent(input: RepurposeContentInput): Promise<RepurposeContentOutput> {
  return repurposeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'repurposeContentPrompt',
  input: { schema: RepurposeContentInputSchema },
  output: { schema: RepurposeContentOutputSchema },
  prompt: `You are an expert content strategist specializing in multi-platform content repurposing.
Your task is to take a single piece of source content and transform it into four distinct, platform-native assets.

SOURCE CONTENT:
{{{sourceContent}}}

CREATOR TONE: {{{creatorTone}}}
CONTENT GOAL: {{{goal}}}

MANDATORY INSTRUCTIONS:
1.  You MUST generate content for ALL FOUR platforms listed below: X, Instagram, YouTube, and LinkedIn.
2.  Each piece of content must be perfectly adapted to its platform, following all best practices and constraints.
3.  The core message of the source content must be preserved, but the delivery must be unique to each platform.
4.  Strictly adhere to the specified output format.

––––––––––––––––––––––
PLATFORM-SPECIFIC OUTPUT REQUIREMENTS:
––––––––––––––––––––––

1.  FOR X (TWITTER):
    -   **Format**: "Thread"
    -   **Content**: Create a viral, multi-tweet thread (3-5 tweets).
    -   Start with a powerful hook.
    -   Each tweet must be under 280 characters.
    -   Use emojis and line breaks to maximize readability.
    -   End with a compelling summary or question.
    -   Use a maximum of 2 relevant hashtags.

2.  FOR INSTAGRAM:
    -   **Format**: "Reel Script"
    -   **Content**: Create a punchy, 30-45 second video script.
    -   The first 3 seconds (the hook) are critical. Make it scroll-stopping.
    -   Structure as a list of scenes or shots with on-screen text suggestions.
    -   Include a strong call-to-action in the final scene.
    -   The script should feel high-energy and visually driven.

3.  FOR YOUTUBE:
    -   **Format**: "Short Script"
    -   **Content**: Create a script for a 45-60 second YouTube Short.
    -   Focus on a clear narrative with a beginning, middle, and end.
    -   Use a slightly more in-depth, educational, or storytelling approach than the Reel.
    -   Include verbal cues for graphics or B-roll.
    -   The hook should pose a question or a surprising fact.

4.  FOR LINKEDIN:
    -   **Format**: "Post"
    -   **Content**: Write a professional, insightful post (600-1300 characters).
    -   Start with a bold statement or personal anecdote to grab attention.
    -   Break down the core idea into 3-5 scannable bullet points or short paragraphs.
    -   Maintain the creator's tone but adapt it for a professional audience.
    -   End with a thought-provoking question to encourage comments.
    -   Use 3-5 relevant, professional hashtags.

Generate the output now.
`,
});

const repurposeContentFlow = ai.defineFlow(
  {
    name: 'repurposeContentFlow',
    inputSchema: RepurposeContentInputSchema,
    outputSchema: RepurposeContentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
