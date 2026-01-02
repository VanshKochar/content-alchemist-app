'use client';

import { useActionState } from 'react';
import { generateContent } from '@/app/actions';
import { ContentForm } from '@/components/content-form';
import { ContentDisplay } from '@/components/content-display';
import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { AlchemyIcon } from '@/components/icons';

type InitialState = {
  data: GeneratePlatformOptimizedContentOutput | null;
  error: string | null;
};

const initialState: InitialState = {
  data: null,
  error: null,
};

export default function Home() {
  const [state, formAction] = useActionState(generateContent, initialState);

  return (
    <>
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-lg border-b border-primary/10">
        <div className="container mx-auto flex h-20 items-center px-4">
          <div className="flex items-center gap-3">
            <AlchemyIcon className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground tracking-wider">
              Content Alchemy
            </h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-4 py-8 md:py-12">
        <div className="space-y-12">
          <ContentForm formAction={formAction} />
          <ContentDisplay state={state} />
        </div>
      </main>
    </>
  );
}
