
'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2, ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
        className="w-full h-14 text-lg font-semibold rounded-xl bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300"
    >
      {pending ? (
          <Loader2 className="h-6 w-6 animate-spin mr-3" />
      ) : (
          <Wand2 className="h-6 w-6 mr-3" />
      )}
      Generate Content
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
          const formData = new FormData(evt.currentTarget);
          form.handleSubmit(() => {
            // Validated, let the form action proceed
          })(evt).catch(() => {
            // Prevent form submission if validation fails
            evt.preventDefault();
          });
        }}
        className="w-full max-w-3xl"
      >
        <div className="relative w-full shadow-2xl shadow-primary/10 rounded-3xl bg-card border border-border/10">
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
                    className="w-full min-h-[120px] rounded-t-3xl border-0 bg-transparent p-6 text-base resize-none focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </FormControl>
                <FormMessage className="absolute -bottom-6 left-4 text-red-500" />
              </FormItem>
            )}
          />
          <div className="p-4 border-t border-border/10 flex flex-wrap items-center justify-start gap-3">
             <FormField
              control={form.control}
              name="creatorTone"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                    <FormControl>
                      <SelectTrigger className="rounded-full shadow-sm bg-background border-border/80 h-10 text-sm font-medium focus:ring-primary">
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
                      <SelectTrigger className="rounded-full shadow-sm bg-background border-border/80 h-10 text-sm font-medium focus:ring-primary">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.keys(platformFormats).map((platform) => (
                          <SelectItem key={platform} value={platform}>
                            {platform}
                          </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contentFormat"
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value} name={field.name}>
                    <FormControl>
                      <SelectTrigger className="rounded-full shadow-sm bg-background border-border/80 h-10 text-sm font-medium focus:ring-primary">
                        <SelectValue/>
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {availableFormats.map((format) => (
                        <SelectItem key={format} value={format}>
                          {format}
                        </SelectItem>
                      ))}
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
                      <SelectTrigger className="rounded-full shadow-sm bg-background border-border/80 h-10 text-sm font-medium focus:ring-primary">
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
        </div>

        <div className="mt-8">
            <SubmitButton />
        </div>
        
        {/* Hidden field for goal, can be exposed if needed */}
        <input type="hidden" {...form.register('goal')} />
      </form>
    </Form>
  );
}
