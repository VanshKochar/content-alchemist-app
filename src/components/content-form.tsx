'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from './icons';

const formSchema = z.object({
  creatorNiche: z
    .string()
    .min(3, 'Niche must be at least 3 characters.')
    .max(500, 'Niche must be 500 characters or less.'),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']),
  contentFormat: z.enum(['Short', 'Long', 'Post', 'Thread', 'Reel']),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'general']),
});

type ContentFormProps = {
  formAction: (payload: FormData) => void;
};

const platformIcons: Record<string, React.ElementType> = {
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  X: XIcon,
  LinkedIn: LinkedinIcon,
};

const platformFormats: Record<string, string[]> = {
    YouTube: ['Long', 'Short'],
    Instagram: ['Post', 'Reel'],
    X: ['Post', 'Thread'],
    LinkedIn: ['Post'],
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full font-bold text-lg py-7 transition-all duration-300 transform hover:scale-105 active:scale-100" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-6 w-6 animate-spin" />
          Conjuring...
        </>
      ) : (
        <>
          <Wand2 className="mr-3 h-6 w-6" />
          Start Alchemy
        </>
      )}
    </Button>
  );
}

export function ContentForm({ formAction }: ContentFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      creatorNiche: '',
      targetPlatform: 'Instagram',
      contentFormat: 'Reel',
      creatorTone: 'Bold',
      goal: 'Engagement',
      audienceLevel: 'general',
    },
  });

  const watchedPlatform = form.watch('targetPlatform');
  const availableFormats = platformFormats[watchedPlatform] || [];

  React.useEffect(() => {
    const currentFormat = form.getValues('contentFormat');
    if (!availableFormats.includes(currentFormat)) {
      form.setValue('contentFormat', availableFormats[0]);
    }
  }, [watchedPlatform, availableFormats, form]);


  return (
    <Card className="shadow-xl shadow-primary/10 border-primary/20">
      <CardHeader>
        <CardTitle className="text-3xl font-bold tracking-wider">Content Strategy Session</CardTitle>
        <CardDescription className="text-xl text-muted-foreground pt-1">
          Fill out your content details below to generate a personalized strategy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form 
            action={formAction}
            onSubmit={form.handleSubmit(() => {
              // handleSubmit will trigger validation.
              // If validation passes, the form's action will be called by React.
              // We don't need to manually call formAction here.
            })}
            className="space-y-8"
          >
            <FormField
              control={form.control}
              name="creatorNiche"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Topic / Niche</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="e.g., AI for indie hackers, sustainable fashion..." 
                      {...field} 
                      name={field.name}
                      className="min-h-[120px] text-lg" 
                     />
                  </FormControl>
                  <FormDescription className="text-base">
                    What is the core subject of your content?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="targetPlatform"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Platform</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                      <FormControl>
                        <SelectTrigger className="text-lg">
                            <SelectValue placeholder="Select a platform" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.keys(platformFormats).map((platform) => {
                          const Icon = platformIcons[platform];
                          return (
                            <SelectItem key={platform} value={platform} className="text-lg">
                              <div className="flex items-center gap-2">
                                {Icon && <Icon className="w-5 h-5" />}
                                {platform}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contentFormat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Format</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} name={field.name}>
                      <FormControl>
                        <SelectTrigger className="text-lg">
                          <SelectValue placeholder="Select a format" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {availableFormats.map((format) => (
                          <SelectItem key={format} value={format} className="text-lg">
                            {format}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FormField
                control={form.control}
                name="creatorTone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Tone of Voice</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                      <FormControl>
                        <SelectTrigger className="text-lg">
                          <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling'].map((tone) => (
                          <SelectItem key={tone} value={tone} className="text-lg">
                            {tone}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="goal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Primary Goal</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                      <FormControl>
                          <SelectTrigger className="text-lg">
                            <SelectValue placeholder="Select a goal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {['Growth', 'Engagement', 'Authority', 'Monetization'].map((goal) => (
                          <SelectItem key={goal} value={goal} className="text-lg">
                            {goal}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="audienceLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-semibold">Audience</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                      <FormControl>
                        <SelectTrigger className="text-lg">
                          <SelectValue placeholder="Optional" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="general" className="text-lg">General</SelectItem>
                        <SelectItem value="Beginner" className="text-lg">Beginner</SelectItem>
                        <SelectItem value="Intermediate" className="text-lg">Intermediate</SelectItem>
                        <SelectItem value="Advanced" className="text-lg">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="pt-6">
              <SubmitButton />
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
