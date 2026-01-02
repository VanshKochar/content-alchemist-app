'use client';

import { useActionState } from 'react';
import { generateContent } from '@/app/actions';
import { ContentForm } from '@/components/content-form';
import { ContentDisplay } from '@/components/content-display';
import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { AlchemyIcon } from '@/components/icons';
import { Separator } from '@/components/ui/separator';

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
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <AlchemyIcon className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary tracking-tight">
                Content Alchemy
              </h1>
            </div>
            <p className="hidden md:block text-sm text-muted-foreground">
              Your AI-powered content strategy partner
            </p>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-1/3 lg:max-w-md">
            <div className="sticky top-24 space-y-6">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold tracking-tight">
                  Transform Your Ideas
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Fill in the details below to generate high-impact, platform-optimized content.
                </p>
              </div>
              <ContentForm formAction={formAction} />
            </div>
          </aside>
          
          <Separator orientation="vertical" className="hidden lg:block h-auto mx-4" />

          <div className="flex-1 min-w-0">
            <ContentDisplay state={state} />
          </div>
        </div>
      </main>

      <footer className="mt-16 py-6 border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>Powered by Creator Studio AI</p>
        </div>
      </footer>
    </div>
  );
}
