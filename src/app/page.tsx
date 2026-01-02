'use client';

import { useActionState } from 'react';
import { generateContent } from '@/app/actions';
import { ContentForm } from '@/components/content-form';
import { ContentDisplay } from '@/components/content-display';
import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { AlchemyIcon } from '@/components/icons';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';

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
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-3 py-2">
            <AlchemyIcon className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold text-foreground tracking-tight">
              Content Alchemy
            </h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-0">
          <ContentForm formAction={formAction} />
        </SidebarContent>
      </Sidebar>
      
      <SidebarInset>
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b md:hidden">
            <div className="container mx-auto px-4 h-14 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlchemyIcon className="w-6 h-6 text-primary" />
                <h1 className="text-lg font-bold text-primary tracking-tight">
                  Content Alchemy
                </h1>
              </div>
              <SidebarTrigger />
            </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">
            <ContentDisplay state={state} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
