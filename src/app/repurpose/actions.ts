'use server';

import {
  repurposeContent,
} from '@/ai/flows/repurpose-content';
import type { RepurposeContentInput, RepurposeContentOutput } from '@/ai/schemas/repurpose';
import { z } from 'zod';

const formSchema = z.object({
  sourceContent: z.string().min(50, 'Source content must be at least 50 characters.'),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']),
});

type State = {
  data: RepurposeContentOutput | null;
  error: string | null;
};

export async function repurposeContentAction(prevState: State, formData: FormData): Promise<State> {
  const parsed = formSchema.safeParse({
    sourceContent: formData.get('sourceContent'),
    creatorTone: formData.get('creatorTone'),
    goal: formData.get('goal'),
  });

  if (!parsed.success) {
    const errorMessages = parsed.error.errors.map((e) => `${e.path.join('.')} is ${e.message}`).join(', ');
    return { data: null, error: `Invalid form data: ${errorMessages}` };
  }
  
  const input: RepurposeContentInput = parsed.data;

  try {
    const result = await repurposeContent(input);
    return { data: result, error: null };
  } catch (e: unknown) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to repurpose content: ${error}` };
  }
}
