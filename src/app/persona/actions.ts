'use server';

import {
  generateAudiencePersona,
} from '@/ai/flows/generate-audience-persona';
import type { GenerateAudiencePersonaInput, GenerateAudiencePersonaOutput } from '@/ai/schemas/persona';
import { z } from 'zod';

const formSchema = z.object({
    audienceDescription: z.string().min(10, 'Audience description must be at least 10 characters.'),
    creatorNiche: z.string().min(3, 'Niche must be at least 3 characters.'),
});

type State = {
  data: GenerateAudiencePersonaOutput | null;
  error: string | null;
};

export async function generateAudiencePersonaAction(prevState: State, formData: FormData): Promise<State> {
  const parsed = formSchema.safeParse({
    audienceDescription: formData.get('audienceDescription'),
    creatorNiche: formData.get('creatorNiche'),
  });

  if (!parsed.success) {
    const errorMessages = parsed.error.errors.map((e) => `${e.path.join('.')} is ${e.message}`).join(', ');
    return { data: null, error: `Invalid form data: ${errorMessages}` };
  }
  
  const input: GenerateAudiencePersonaInput = parsed.data;

  try {
    const result = await generateAudiencePersona(input);
    return { data: result, error: null };
  } catch (e: unknown) {
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate persona: ${error}` };
  }
}
