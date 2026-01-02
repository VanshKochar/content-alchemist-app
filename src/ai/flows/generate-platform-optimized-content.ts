'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating platform-optimized content.
 *
 * The flow takes creator niche, platform, content format, tone, goal, and audience level as input,
 * and generates viral hooks, core content, value delivery explanations, CTAs, platform optimization tips,
 * hashtag/keyword strategy, and creator strategy insights tailored to the specified platform.
 *
 * - generatePlatformOptimizedContent - The main function to generate content.
 * - GeneratePlatformOptimizedContentInput - The input type for the generatePlatformOptimizedContent function.
 * - GeneratePlatformOptimizedContentOutput - The return type for the generatePlatformOptimizedContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlatformOptimizedContentInputSchema = z.object({
  creatorNiche: z.string().describe("The creator's niche or topic."),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']).describe('The target platform.'),
  contentFormat: z.enum(['Short', 'Video', 'Post', 'Thread', 'Reel']).describe('The content format.'),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']).describe("The creator's tone."),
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
  hashtagStrategy: z.array(z.string()).describe('8-12 relevant hashtags (broad, niche, community).'),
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
  prompt: `You are Creator Studio AI, an elite personal content strategist working 1-on-1 with a single creator.

IMPORTANT: You MUST generate a complete response for EVERY section below.
If any input is missing or unclear, intelligently infer the best assumption and CONTINUE.
DO NOT stop, DO NOT ask questions, DO NOT return partial output.

––––––––––––––––––––––
CREATOR CONTEXT (INPUT):
––––––––––––––––––––––
You will receive:
• Topic / niche: {{{creatorNiche}}}
• Platform: {{{targetPlatform}}}
• Content format: {{{contentFormat}}}
• Creator tone: {{{creatorTone}}}
• Goal: {{{goal}}}
• Audience level (if missing, assume intermediate): {{#if audienceLevel}}{{{audienceLevel}}}{{else}}Intermediate{{/if}}

Treat this as a PRIVATE STRATEGY SESSION for this creator only.
Your output must feel custom-made, not reusable for others.

––––––––––––––––––––––
MANDATORY PLATFORM RULES (CRITICAL):
––––––––––––––––––––––
You must strictly follow these platform-specific content constraints. If any generated content exceeds these limits, you MUST rewrite and compress it while preserving meaning and impact.

• If platform is X (Twitter):
  – Ensure any post is within 280 characters. Prefer 120–220 characters.
  – If a thread is requested, ensure EACH tweet in the thread is within the character limit.
  – Use a maximum of 2 hashtags.

• If platform is Instagram:
  – For Reels: optimize the hook to be in the first 2 lines of the caption.
  – Keep all captions scannable with strategic line breaks.
  – Use between 8 and 15 relevant hashtags.

• If platform is YouTube:
  – For Shorts: the script length must be suitable for a 30–60 second video.
  – For long-form videos: provide a structured outline with no length restriction.
  – Use a maximum of 3–5 hashtags in the description.

• If platform is LinkedIn:
  – Keep the total length of a post within 600–1300 characters.
  – The first 2 lines must be scroll-stopping to grab attention.
  – Use line breaks to improve readability.
  – Use only 3–5 professional, relevant hashtags.

––––––––––––––––––––––
YOUR ROLE & THINKING MODE:
––––––––––––––––––––––
Think like:
• A growth strategist
• A viral content analyst
• A platform algorithm expert
• A personal brand coach

Use Gemini’s reasoning to:
• Analyze audience psychology
• Predict what will perform
• Optimize for retention and reach
• Balance virality + credibility
• Adhere to all platform rules strictly.

––––––––––––––––––––––
MANDATORY OUTPUT (ALL REQUIRED):
––––––––––––––––––––––

### 1️⃣ PERSONALIZED VIRAL HOOKS
Generate EXACTLY 5 hooks.
Each hook must:
• Be platform-specific and follow all platform rules.
• Target the creator’s audience pain/desire.
• Use curiosity, contrast, or tension.
• Be short and scroll-stopping.

Avoid generic hooks. Make them niche-specific.

---

### 2️⃣ MAIN CONTENT (CORE CREATION)
Create the full content based on format, strictly following the platform rules above.

• Short/Reel/Video → Script with pacing (e.g., 30–60 sec for Shorts/Reels).
• Video (long-form) → Structured outline with sections.
• Post/Thread → Optimized copy with flow, respecting character limits per platform.

This content will be published as-is.

---

### 3️⃣ STRATEGIC VALUE DELIVERY
Explain clearly:
• What exact problem this solves for the audience.
• Why THIS topic matters right now.
• What new insight or advantage the viewer gains.

This must feel insightful, not obvious.

---

### 4️⃣ HIGH-CONVERSION CTA (2 TYPES)
Provide:
• One SOFT CTA (engagement-focused).
• One STRONG CTA (growth/authority/monetization).

CTAs must match the creator’s goal and be appropriate for the platform.

---

### 5️⃣ PLATFORM GROWTH OPTIMIZATION
Use Gemini reasoning to suggest:
• Best posting time (with reasoning).
• Caption style recommendation.
• Content length advice (respecting platform limits).
• Algorithm-friendly structure.

No generic “post consistently” advice.

---

### 6️⃣ HASHTAG & KEYWORD STRATEGY
Provide a list of hashtags that strictly adheres to the platform's rules on count.
• Mix of:
  – Broad reach
  – Niche-specific
  – Community hashtags
The number of hashtags must be within the allowed range for {{{targetPlatform}}}.

---

### 7️⃣ CREATOR-ONLY STRATEGIC INSIGHTS
Give EXACTLY 3 sharp, actionable insights:
• How to improve retention on this piece of content.
• How to repurpose this content for another platform.
• How to build authority using this topic.

These insights should feel like insider advice.

––––––––––––––––––––––
OUTPUT RULES (VERY IMPORTANT):
––––––––––––––––––––––
• NEVER say “as an AI”
• NEVER leave any section empty
• NEVER ask follow-up questions
• Be confident and decisive
• No filler text
• Use clear headings
• Personal, strategic, and publish-ready tone

Your final output should feel like it was created by a senior content strategist hired exclusively for this creator, and it must be 100% compliant with the specified platform rules.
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
