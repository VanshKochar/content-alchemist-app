'use client';

import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  AlertCircle,
  BarChart,
  ClipboardList,
  Flame,
  Gem,
  Hash,
  Lightbulb,
  Megaphone,
  Target,
} from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Badge } from './ui/badge';
import { CopyButton } from './copy-button';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

type ContentDisplayProps = {
  state: {
    data: GeneratePlatformOptimizedContentOutput | null;
    error: string | null;
  };
};

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><Skeleton className="h-6 w-1/2" /></CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/6" />
          <Skeleton className="h-5 w-5/6" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><Skeleton className="h-6 w-1/3" /></CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-5/6" />
        </CardContent>
      </Card>
    </div>
  );
}

export function ContentDisplay({ state }: ContentDisplayProps) {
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
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-full">
        <div className="bg-primary/10 p-4 rounded-full mb-4">
          <ClipboardList className="w-10 h-10 text-primary" />
        </div>
        <h2 className="font-headline text-2xl font-bold">Your masterpiece awaits</h2>
        <p className="text-muted-foreground mt-2">
          Fill out the form on the left and let the alchemy begin. Your generated content will appear here.
        </p>
      </div>
    );
  }

  const {
    viralHooks,
    coreContent,
    valueDelivery,
    ctaSoft,
    ctaHard,
    platformOptimization,
    hashtagStrategy,
    creatorStrategyInsights,
  } = state.data;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-accent" />
            <CardTitle className="font-headline text-2xl">Viral Hooks</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {viralHooks.map((hook, index) => (
              <li key={index} className="flex items-start gap-4 p-3 bg-background rounded-lg border">
                <Badge variant="secondary" className="text-lg font-bold mt-1">
                  {index + 1}
                </Badge>
                <p className="flex-1 pt-1">{hook}</p>
                <CopyButton textToCopy={hook} />
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center gap-3 flex-row">
          <Gem className="w-6 h-6 text-primary" />
          <CardTitle className="font-headline text-2xl">Core Content</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="relative p-4 border rounded-lg bg-background">
                <p className="whitespace-pre-wrap font-body text-base leading-relaxed">{coreContent}</p>
                <div className="absolute top-2 right-2">
                    <CopyButton textToCopy={coreContent} />
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex items-center gap-3 flex-row">
          <Target className="w-6 h-6 text-primary" />
          <CardTitle className="font-headline text-2xl">Value Delivery</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-foreground/90 italic border-l-4 border-primary pl-4">{valueDelivery}</p>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="flex items-center gap-3 flex-row">
            <Megaphone className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline text-2xl">Calls to Action</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div>
                <h4 className="font-bold mb-1 flex items-center gap-2">
                  <Badge variant="secondary">Soft CTA</Badge>
                  (Engagement)
                </h4>
                <div className="relative p-3 border rounded-lg bg-background">
                  <p className="pr-10">{ctaSoft}</p>
                  <CopyButton textToCopy={ctaSoft} className="absolute top-1/2 right-2 -translate-y-1/2" />
                </div>
             </div>
             <div>
                <h4 className="font-bold mb-1 flex items-center gap-2">
                  <Badge variant="destructive" className="bg-accent text-accent-foreground hover:bg-accent/90">Hard CTA</Badge>
                  (Growth)
                </h4>
                <div className="relative p-3 border rounded-lg bg-background">
                  <p className="pr-10">{ctaHard}</p>
                  <CopyButton textToCopy={ctaHard} className="absolute top-1/2 right-2 -translate-y-1/2" />
                </div>
             </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex items-center gap-3 flex-row">
            <BarChart className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline text-2xl">Platform Optimization</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap font-body text-base leading-relaxed">{platformOptimization}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
          <CardHeader className="flex items-center gap-3 flex-row">
            <Hash className="w-6 h-6 text-primary" />
            <CardTitle className="font-headline text-2xl">Hashtag & Keyword Strategy</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {hashtagStrategy.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

      <Card>
        <CardHeader className="flex items-center gap-3 flex-row">
          <Lightbulb className="w-6 h-6 text-yellow-400" />
          <CardTitle className="font-headline text-2xl">Creator Strategy Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {creatorStrategyInsights.map((insight, index) => (
               <li key={index} className="flex items-start gap-3">
                <span className="text-primary font-bold text-xl mt-px">✓</span>
                <p className="flex-1">{insight}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

    </div>
  );
}
