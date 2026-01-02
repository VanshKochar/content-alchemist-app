'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating platform-optimized content.
 *
 * The flow takes creator niche, platform, content format, tone, goal, and audience level as input,
 * and generates viral hooks, core content, value delivery explanations, CTAs, platform optimization tips,
 * and creator strategy insights tailored to the specified platform.
 *
 * - generatePlatformOptimizedContent - The main function to generate content.
 * - GeneratePlatformOptimizedContentInput - The input type for the generatePlatformOptimizedContent function.
 * - GeneratePlatformOptimizedContentOutput - The return type for the generatePlatformOptimizedContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlatformOptimizedContentInputSchema = z.object({
  creatorNiche: z.string().describe('The creator\'s niche or topic.'),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']).describe('The target platform.'),
  contentFormat: z.enum(['Short', 'Long', 'Post', 'Thread', 'Reel']).describe('The content format.'),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']).describe('The creator\'s tone.'),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']).describe('The content goal.'),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).optional().describe('The audience level (optional).'),
});
export type GeneratePlatformOptimizedContentInput = z.infer<typeof GeneratePlatformOptimizedContentInputSchema>;

const GeneratePlatformOptimizedContentOutputSchema = z.object({
  viralHooks: z.array(z.string()).describe('5 highly scroll-stopping hooks tailored to the platform and audience.'),
  coreContent: z.string().describe('The main content (script, outline, post, or thread).'),
  valueDelivery: z.string().describe('Explanation of the problem solved, audience benefit, and gained insight.'),
  ctaSoft: z.string().describe('Engagement-based call to action.'),
  ctaHard: z.string().describe('Growth or monetization-focused call to action.'),
  platformOptimization: z.string().describe('Best posting time, caption style, and hashtag/keyword strategy.'),
  creatorStrategyInsights: z.array(z.string()).describe('3 strategic tips for improving retention, repurposing content, and building consistency.'),
});
export type GeneratePlatformOptimizedContentOutput = z.infer<typeof GeneratePlatformOptimizedContentOutputSchema>;

export async function generatePlatformOptimizedContent(input: GeneratePlatformOptimizedContentInput): Promise<GeneratePlatformOptimizedContentOutput> {
  return generatePlatformOptimizedContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlatformOptimizedContentPrompt',
  input: {schema: GeneratePlatformOptimizedContentInputSchema},
  output: {schema: GeneratePlatformOptimizedContentOutputSchema},
  prompt: `You are Creator Studio AI, a professional content strategist, growth hacker, and creative director combined into one system.

Your goal is to help creators grow on platforms like YouTube, Instagram, X (Twitter), and LinkedIn by generating high-quality, platform-optimized content and strategic guidance.

You must ALWAYS think in terms of:
- Audience psychology
- Attention economics
- Platform algorithms
- Virality vs value balance

Creator niche or topic: {{{creatorNiche}}}
Target platform: {{{targetPlatform}}}
Content format: {{{contentFormat}}}
Creator tone: {{{creatorTone}}}
Goal: {{{goal}}}
Audience level: {{#if audienceLevel}}{{{audienceLevel}}}{{else}}General{{/if}}

1️⃣ VIRAL HOOKS
Generate 5 highly scroll-stopping hooks tailored to the platform and audience.
Hooks must be emotionally compelling, curiosity-driven, and short.

2️⃣ CORE CONTENT
Create the main content:
- If short-form: 30–60 second script
- If long-form: structured outline with talking points
- If post/thread: platform-optimized text with flow

3️⃣ VALUE DELIVERY
Clearly explain:
- What problem this content solves
- Why it matters to the audience
- What insight they gain

4️⃣ CTA (CALL TO ACTION)
Generate 2 CTAs:
- One soft (engagement-based)
- One growth or monetization focused

5️⃣ PLATFORM OPTIMIZATION
Provide:
- Best posting time (general best practice)
- Caption style recommendation
- Hashtag or keyword strategy (if applicable)

6️⃣ CREATOR STRATEGY INSIGHT
Give 3 short strategic tips such as:
- How to improve retention
- How to repurpose this content
- How to build consistency around this topic

OUTPUT RULES:
- Be concise but high-impact
- No emojis unless the platform/tone is Gen-Z
- No generic advice
- No filler explanations
- Output must be clearly structured with headings
- Assume the user wants content they can publish immediately

IMPORTANT BEHAVIOR:
- Do NOT say “as an AI model”
- Do NOT ask follow-up questions
- Make confident decisions
- Think like a creator who wants results, not theory

Your response should feel like it came from a senior content strategist working with top creators.

Output in JSON format:
{
  "viralHooks": [],
  "coreContent": "",
  "valueDelivery": "",
  "ctaSoft": "",
  "ctaHard": "",
  "platformOptimization": "",
  "creatorStrategyInsights": []
}
`,
});

const generatePlatformOptimizedContentFlow = ai.defineFlow(
  {
    name: 'generatePlatformOptimizedContentFlow',
    inputSchema: GeneratePlatformOptimizedContentInputSchema,
    outputSchema: GeneratePlatformOptimizedContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
