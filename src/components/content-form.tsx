'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2, ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from './icons';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form';

const formSchema = z.object({
  creatorNiche: z
    .string()
    .min(3, 'Please enter a topic.')
    .max(500, 'Topic must be 500 characters or less.'),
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
    <Button 
        type="submit" 
        disabled={pending} 
        size="icon"
        className="absolute right-3 bottom-3 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 transform hover:scale-110 active:scale-100"
    >
      {pending ? (
          <Loader2 className="h-6 w-6 animate-spin" />
      ) : (
          <Wand2 className="h-6 w-6" />
      )}
      <span className="sr-only">Generate Content</span>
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
    <Form {...form}>
      <form 
        action={formAction}
        onSubmit={(evt) => {
          form.handleSubmit((data) => {
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => {
              formData.append(key, value);
            });
            formAction(formData);
          })(evt).catch(() => {});
        }}
        className="w-full max-w-3xl"
      >
        <div className="relative w-full shadow-xl shadow-primary/10 rounded-3xl">
          <FormField
            control={form.control}
            name="creatorNiche"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="e.g., The best beach for beginner surfers in Europe"
                    {...field}
                    name={field.name}
                    className="w-full min-h-[80px] rounded-3xl border-2 border-transparent bg-card p-6 pr-20 text-base focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  />
                </FormControl>
                <FormMessage className="absolute -bottom-6 left-2 text-red-500" />
              </FormItem>
            )}
          />
          <SubmitButton />
        </div>
        
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <FormField
              control={form.control}
              name="creatorTone"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                      <SelectTrigger className="rounded-full shadow-md shadow-primary/5 bg-card border-border/80 h-11 text-sm font-medium">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling'].map((tone) => (
                        <SelectItem key={tone} value={tone}>
                          {tone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetPlatform"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                      <SelectTrigger className="rounded-full shadow-md shadow-primary/5 bg-card border-border/80 h-11 text-sm font-medium">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.keys(platformFormats).map((platform) => {
                        const Icon = platformIcons[platform];
                        return (
                          <SelectItem key={platform} value={platform}>
                            <div className="flex items-center gap-2">
                              {Icon && <Icon className="w-4 h-4" />}
                              {platform}
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="audienceLevel"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                      <SelectTrigger className="rounded-full shadow-md shadow-primary/5 bg-card border-border/80 h-11 text-sm font-medium">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        <SelectItem value="general">General Audience</SelectItem>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
        </div>

        {/* Hidden fields for other form data */}
        <input type="hidden" {...form.register('contentFormat')} />
        <input type="hidden" {...form.register('goal')} />

      </form>
    </Form>
  );
}
