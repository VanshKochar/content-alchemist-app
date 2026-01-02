'use server';

import {
  generatePlatformOptimizedContent,
  type GeneratePlatformOptimizedContentInput,
  type GeneratePlatformOptimizedContentOutput,
} from '@/ai/flows/generate-platform-optimized-content';
import { z } from 'zod';

const formSchema = z.object({
  creatorNiche: z.string().min(3, 'Niche must be at least 3 characters.'),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']),
  contentFormat: z.enum(['Short', 'Long', 'Post', 'Thread', 'Reel']),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'general']).optional(),
});

type State = {
  data: GeneratePlatformOptimizedContentOutput | null;
  error: string | null;
};

export async function generateContent(prevState: State, formData: FormData): Promise<State> {
  const rawFormData = Object.fromEntries(formData.entries());
  
  const parsed = formSchema.safeParse(rawFormData);

  if (!parsed.success) {
    // A more detailed error message can be constructed from parsed.error
    return { data: null, error: 'Invalid form data. Please check your inputs.' };
  }
  
  const input: GeneratePlatformOptimizedContentInput = {
    creatorNiche: parsed.data.creatorNiche,
    targetPlatform: parsed.data.targetPlatform,
    contentFormat: parsed.data.contentFormat,
    creatorTone: parsed.data.creatorTone,
    goal: parsed.data.goal,
    audienceLevel: parsed.data.audienceLevel === 'general' ? undefined : parsed.data.audienceLevel,
  };

  try {
    const result = await generatePlatformOptimizedContent(input);
    return { data: result, error: null };
  } catch (e: unknown) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate content: ${error}` };
  }
}
