'use client';

import { useActionState } from 'react';
import type { GenerateAudiencePersonaOutput } from '@/ai/flows/generate-audience-persona';
import { generateAudiencePersonaAction } from './actions';
import { PersonaForm } from './_components/persona-form';
import { PersonaDisplay } from './_components/persona-display';

type InitialState = {
  data: GenerateAudiencePersonaOutput | null;
  error: string | null;
};

const initialState: InitialState = {
  data: null,
  error: null,
};

export default function PersonaPage() {
    const [state, formAction] = useActionState(generateAudiencePersonaAction, initialState);

  return (
    <main className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-4 text-balance">
          AI Audience Persona Generator
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12">
            Describe your ideal follower, and let AI build a detailed persona to guide your content strategy.
        </p>
      </div>
      
      <div className="flex flex-col items-center w-full">
        <PersonaForm formAction={formAction} />
      </div>

      <div className="mt-16">
        <PersonaDisplay state={state} />
      </div>
    </main>
  );
}
