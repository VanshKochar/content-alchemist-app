'use client';

import type { RepurposeContentOutput } from '@/ai/flows/repurpose-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardList, Copy, Youtube, Instagram, Twitter, Linkedin } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CopyButton } from '@/components/copy-button';

type RepurposeDisplayProps = {
  state: {
    data: RepurposeContentOutput | null;
    error: string | null;
  };
};

const platformMeta = {
    x: { icon: Twitter, label: 'X (Twitter)' },
    instagram: { icon: Instagram, label: 'Instagram' },
    youtube: { icon: Youtube, label: 'YouTube' },
    linkedin: { icon: Linkedin, label: 'LinkedIn' },
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
       {[...Array(2)].map((_, i) => (
        <Card key={i} className="bg-card border-border shadow-sm">
          <CardHeader>
            <Skeleton className="h-6 w-1/3" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full mt-4" />
          </CardContent>
        </Card>
       ))}
    </div>
  );
}

export function RepurposeDisplay({ state }: RepurposeDisplayProps) {
  const { pending } = useFormStatus();
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  if (pending) {
    return <LoadingSkeleton />;
  }

  if (!state.data) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-xl h-96">
        <div className="bg-primary/10 p-4 rounded-full mb-6">
          <ClipboardList className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-balance">Your repurposed content will appear here</h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-balance">
          Paste your original content and let the AI adapt it for every platform.
        </p>
      </div>
    );
  }
  
  const platforms = Object.keys(state.data).filter(key => state.data[key as keyof RepurposeContentOutput]) as (keyof RepurposeContentOutput)[];

  return (
    <div className="animate-in fade-in-50 duration-500">
        <Tabs defaultValue={platforms[0]} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                {platforms.map((platform) => {
                    const MetaIcon = platformMeta[platform].icon;
                    return (
                        <TabsTrigger key={platform} value={platform} className="h-12 text-base gap-2">
                           <MetaIcon className="w-5 h-5"/> {platformMeta[platform].label}
                        </TabsTrigger>
                    )
                })}
            </TabsList>
            {platforms.map((platform) => {
                 const content = state.data[platform] as { format: string; content: string };
                 if (!content) return null;
                return (
                    <TabsContent key={platform} value={platform}>
                        <Card className="mt-6">
                            <CardHeader>
                                <CardTitle className="text-xl font-semibold text-foreground capitalize flex items-center justify-between">
                                    <span>{content.format}</span>
                                    <CopyButton textToCopy={content.content} />
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="p-4 border border-border rounded-lg bg-background whitespace-pre-wrap leading-relaxed">
                                    {content.content}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                )
            })}
        </Tabs>
    </div>
  );
}
