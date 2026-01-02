'use client';

import type { GeneratePlatformOptimizedContentOutput } from '@/ai/flows/generate-platform-optimized-content';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  BarChart,
  ClipboardList,
  Copy,
  Flame,
  Gem,
  Hash,
  Lightbulb,
  Megaphone,
  Repeat,
  Target,
} from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { Badge } from './ui/badge';
import { CopyButton } from './copy-button';
import { Skeleton } from './ui/skeleton';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"


type ContentDisplayProps = {
  state: {
    data: GeneratePlatformOptimizedContentOutput | null;
    error: string | null;
  };
};

function LoadingSkeleton() {
  return (
    <div className="space-y-6">
       {[...Array(3)].map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-1/2 mt-2" />
          </CardHeader>
          <CardContent className="space-y-4 pt-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
            <Skeleton className="h-5 w-full" />
          </CardContent>
        </Card>
       ))}
    </div>
  );
}

const iconMap: { [key: string]: React.ElementType } = {
  'Viral Hooks': Flame,
  'Core Content': Gem,
  'Value Delivery': Target,
  'Calls to Action': Megaphone,
  'Platform Optimization': BarChart,
  'Hashtag & Keyword Strategy': Hash,
  'Creator Strategy Insights': Lightbulb,
};

const SectionCard: React.FC<{ title: string; children: React.ReactNode; icon?: React.ElementType, description?: string, fullWidth?: boolean }> = ({ title, children, description, fullWidth }) => {
  const Icon = iconMap[title];
  return (
    <Card className={fullWidth ? "col-span-1 md:col-span-2" : ""}>
      <CardHeader>
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-7 h-7 text-primary" />}
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
        </div>
        {description && <CardDescription className="pt-1">{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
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
      <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-xl h-full min-h-[70vh] bg-muted/30">
        <div className="bg-primary/10 p-4 rounded-full mb-6">
          <ClipboardList className="w-12 h-12 text-primary" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-balance">Your Masterpiece Awaits</h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-balance">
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <SectionCard title="Viral Hooks" description="5 scroll-stopping hooks to grab attention." fullWidth>
            <ul className="space-y-4">
                {viralHooks.map((hook, index) => (
                <li key={index} className="flex items-start gap-4 p-4 bg-background rounded-lg border">
                    <Badge variant="outline" className="text-sm font-bold mt-1 shrink-0 px-2.5 py-1">
                    {index + 1}
                    </Badge>
                    <p className="flex-1 text-base">{hook}</p>
                    <CopyButton textToCopy={hook} size="sm" variant="ghost"/>
                </li>
                ))}
            </ul>
        </SectionCard>

        <SectionCard title="Core Content" description="The main script, outline, or post.">
          <div className="relative p-4 border rounded-lg bg-background">
              <p className="whitespace-pre-wrap text-base leading-relaxed">{coreContent}</p>
              <div className="absolute top-2 right-2">
                  <CopyButton textToCopy={coreContent} />
              </div>
          </div>
        </SectionCard>
        
        <SectionCard title="Value Delivery" description="The core problem you solve for your audience.">
            <p className="text-base italic border-l-4 border-primary pl-4 py-2 bg-primary/5">{valueDelivery}</p>
        </SectionCard>
        
        <SectionCard title="Calls to Action" description="Guide your audience to the next step.">
          <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                  <Badge variant="secondary">Soft CTA (Engagement)</Badge>
                </h4>
                <div className="relative p-3 border rounded-lg bg-background">
                  <p className="pr-10 text-base">{ctaSoft}</p>
                  <CopyButton textToCopy={ctaSoft} className="absolute top-1/2 right-2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                   <Badge variant="default" className="bg-primary/90 text-primary-foreground">Hard CTA (Growth)</Badge>
                </h4>
                <div className="relative p-3 border rounded-lg bg-background">
                  <p className="pr-10 text-base">{ctaHard}</p>
                  <CopyButton textToCopy={ctaHard} className="absolute top-1/2 right-2 -translate-y-1/2" />
                </div>
              </div>
          </div>
        </SectionCard>

        <SectionCard title="Creator Strategy Insights" description="Actionable tips to boost your content game.">
            <Accordion type="single" collapsible className="w-full">
              {creatorStrategyInsights.map((insight, index) => (
                 <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-base text-left hover:no-underline font-medium">
                      {insight.split(':')[0]}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-1">
                      {insight.substring(insight.indexOf(':') + 1).trim()}
                    </AccordionContent>
                 </AccordionItem>
              ))}
            </Accordion>
        </SectionCard>

        <SectionCard title="Platform Optimization" description="Algorithm-friendly tips for maximum reach." fullWidth>
            <p className="whitespace-pre-wrap text-base leading-relaxed p-4 border rounded-lg bg-background">{platformOptimization}</p>
        </SectionCard>
        
        <SectionCard title="Hashtag & Keyword Strategy" description="A mix of broad, niche, and community tags." fullWidth>
            <div className="flex flex-wrap gap-2">
              {hashtagStrategy.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-base font-medium py-1 px-3">
                  {tag}
                </Badge>
              ))}
            </div>
             <div className="relative mt-4">
                <CopyButton textToCopy={hashtagStrategy.join(' ')} size="sm" variant="outline" className="w-full">
                    <Copy className="w-4 h-4 mr-2"/>
                    Copy All Hashtags
                </CopyButton>
             </div>
        </SectionCard>

        <Card className="col-span-1 md:col-span-2">
            <CardHeader className='flex-row items-center justify-between'>
                <div className="flex items-center gap-3">
                    <Repeat className="w-7 h-7 text-primary" />
                    <CardTitle className="text-xl font-bold">Repurpose Content</CardTitle>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Lightbulb className="w-4 h-4 mr-2" />
                            How to use
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle>Repurposing Your Content</DialogTitle>
                        <DialogDescription>
                            This feature helps you adapt your generated Core Content for different platforms. Select a new platform and format, and the AI will generate a new version optimized for it.
                        </DialogDescription>
                        </DialogHeader>
                        <div className='text-sm p-4 bg-muted/50 rounded-lg mt-4'>
                            <p><strong>Example:</strong> Take a 'Long' YouTube script and repurpose it into a 'Thread' for X, or a 'Reel' for Instagram.</p>
                            <p className='mt-2'>This is a powerful way to maximize your content's reach with minimal extra effort.</p>
                        </div>
                    </DialogContent>
                </Dialog>
            </CardHeader>
            <CardContent>
                <p className="text-base text-muted-foreground mb-4">
                    Adapt your core content for another platform to maximize its reach.
                </p>
                {/* Repurpose functionality will be implemented here */}
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
