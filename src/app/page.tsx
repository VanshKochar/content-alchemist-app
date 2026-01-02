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
    <div className="flex min-h-screen bg-background">
      <aside className="w-96 fixed top-0 left-0 h-full overflow-y-auto bg-background border-r border-border p-8">
        <div className="flex items-center gap-3 mb-10">
          <AlchemyIcon className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground tracking-wide">
            Content Alchemy
          </h1>
        </div>
        <ContentForm formAction={formAction} />
      </aside>

      <main className="ml-96 flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <ContentDisplay state={state} />
        </div>
      </main>
    </div>
  );
}
