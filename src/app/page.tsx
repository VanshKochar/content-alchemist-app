'use client';

import { useActionState } from 'react';
import { generateContent } from '@/app/actions';
import { ContentForm } from '@/components/content-form';
import { ContentDisplay } from '@/components/content-display';
import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { Badge } from '@/components/ui/badge';
import { Wand2 } from 'lucide-react';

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
    <main className="container mx-auto max-w-5xl px-4 py-8 md:py-16">
      <div className="flex flex-col items-center text-center">
        <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/10 text-primary font-medium py-1 px-3">
            <Wand2 className="w-3 h-3 mr-2"/>
            Content Alchemist
        </Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-4 text-balance">
          AI Content Generator
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12">
          Generate free scripts, posts, and ideas for social media videos, explainers, marketing campaigns, and more.
        </p>
      </div>
      
      <div className="flex flex-col items-center w-full">
        <ContentForm formAction={formAction} />
      </div>

      <div className="mt-16">
        <ContentDisplay state={state} />
      </div>
    </main>
  );
}
