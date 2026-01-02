'use client';

import { useActionState } from 'react';
import type { RepurposeContentOutput } from '@/ai/flows/repurpose-content';
import { repurposeContentAction } from './actions';
import { RepurposeForm } from './_components/repurpose-form';
import { RepurposeDisplay } from './_components/repurpose-display';

type InitialState = {
  data: RepurposeContentOutput | null;
  error: string | null;
};

const initialState: InitialState = {
  data: null,
  error: null,
};

export default function RepurposePage() {
    const [state, formAction] = useActionState(repurposeContentAction, initialState);

  return (
    <main className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-4 text-balance">
          Content Repurposing Engine
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12">
            Turn any content into assets for multiple platforms. Paste a script, blog post, or video link.
        </p>
      </div>
      
      <div className="flex flex-col items-center w-full">
        <RepurposeForm formAction={formAction} />
      </div>

      <div className="mt-16">
        <RepurposeDisplay state={state} />
      </div>
    </main>
  );
}
