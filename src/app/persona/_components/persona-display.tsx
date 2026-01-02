'use client';

import type { GenerateAudiencePersonaOutput } from '@/ai/flows/generate-audience-persona';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardList, User, Heart, ThumbsDown, Wand, Lightbulb, Users } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';

type PersonaDisplayProps = {
  state: {
    data: GenerateAudiencePersonaOutput | null;
    error: string | null;
  };
};

const iconMap: { [key: string]: React.ElementType } = {
    'Key Demographics': User,
    'Psychographics & Values': Heart,
    'Pain Points & Challenges': ThumbsDown,
    'Goals & Aspirations': Wand,
    'Content Opportunities': Lightbulb,
};

const SectionCard: React.FC<{ title: string; children: React.ReactNode; icon?: React.ElementType, description?: string }> = ({ title, children, description }) => {
  const Icon = iconMap[title];
  return (
    <Card className="bg-card border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-5 h-5 text-primary" />}
          <CardTitle className="text-xl font-semibold text-foreground">{title}</CardTitle>
        </div>
        {description && <CardDescription className="pt-1 text-sm">{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}


function LoadingSkeleton() {
  return (
    <div className="space-y-6">
       {[...Array(3)].map((_, i) => (
        <Card key={i} className="bg-card border-border shadow-sm">
          <CardHeader>
            <Skeleton className="h-6 w-1/3" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
       ))}
    </div>
  );
}

export function PersonaDisplay({ state }: PersonaDisplayProps) {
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
          <Users className="w-10 h-10 text-primary" />
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-balance">Your audience persona will appear here</h2>
        <p className="text-muted-foreground mt-2 max-w-sm text-balance">
          Fill out the form to generate a detailed profile of your ideal follower.
        </p>
      </div>
    );
  }

  const { personaName, personaImagePrompt, keyDemographics, psychographicsAndValues, painPoints, goals, contentOpportunities } = state.data;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-500">
        <div className='text-center'>
            <Badge variant="secondary" className="text-base py-1 px-4">{personaName}</Badge>
        </div>
      
        <SectionCard title="Key Demographics">
            <ul className="space-y-2 list-disc list-inside">
                {keyDemographics.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </SectionCard>

        <SectionCard title="Psychographics & Values">
            <ul className="space-y-2 list-disc list-inside">
                {psychographicsAndValues.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </SectionCard>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SectionCard title="Pain Points & Challenges">
                <ul className="space-y-2 list-disc list-inside">
                    {painPoints.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </SectionCard>
            <SectionCard title="Goals & Aspirations">
                <ul className="space-y-2 list-disc list-inside">
                    {goals.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </SectionCard>
        </div>

        <SectionCard title="Content Opportunities" description={`Content ideas tailored for '${personaName}'.`}>
            <ul className="space-y-3">
                {contentOpportunities.map((idea, index) => (
                <li key={index} className="p-4 bg-background rounded-lg border border-border">
                    <p className="flex-1 leading-relaxed">{idea}</p>
                </li>
                ))}
            </ul>
        </SectionCard>
    </div>
  );
}
