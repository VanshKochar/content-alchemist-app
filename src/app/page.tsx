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
    <div className="min-h-screen w-full">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-4 mb-4">
            <AlchemyIcon className="w-12 h-12 text-primary" />
            <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight text-primary">
              Content Alchemy
            </h1>
          </div>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            Transform your ideas into high-impact, platform-optimized content. Let AI be your creative partner in growth.
          </p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <ContentForm formAction={formAction} />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ContentDisplay state={state} />
          </div>
        </div>
      </main>
      <footer className="text-center py-6 border-t mt-12">
        <p className="text-sm text-muted-foreground">
          Powered by Creator Studio AI
        </p>
      </footer>
    </div>
  );
}
