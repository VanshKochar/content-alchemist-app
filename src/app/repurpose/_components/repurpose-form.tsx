'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Repeat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage, FormLabel } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
    sourceContent: z.string().min(50, 'Please paste your content (min 50 characters).').max(10000, 'Content must be 10000 characters or less.'),
    creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']),
    goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']),
});

type FormValues = z.infer<typeof formSchema>;

type RepurposeFormProps = {
  formAction: (payload: FormData) => void;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Repeat className="mr-2 h-4 w-4" />}
      Repurpose Content
    </Button>
  );
}

export function RepurposeForm({ formAction }: RepurposeFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceContent: '',
      creatorTone: 'Bold',
      goal: 'Engagement',
    },
  });

  return (
    <Form {...form}>
      <form action={formAction} className="w-full max-w-3xl space-y-8">
        <FormField
          control={form.control}
          name="sourceContent"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-muted-foreground">Source Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Paste your blog post, script, or ideas here..."
                  {...field}
                  className="min-h-[250px] rounded-2xl border-border/10 bg-card p-6 text-base resize-y shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField control={form.control} name="creatorTone" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base font-medium text-muted-foreground">Tone</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Gen-Z">Gen-Z</SelectItem>
                    <SelectItem value="Educational">Educational</SelectItem>
                    <SelectItem value="Bold">Bold</SelectItem>
                    <SelectItem value="Storytelling">Storytelling</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          <FormField control={form.control} name="goal" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-base font-medium text-muted-foreground">Goal</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Growth">Growth</SelectItem>
                    <SelectItem value="Engagement">Engagement</SelectItem>
                    <SelectItem value="Authority">Authority</SelectItem>
                    <SelectItem value="Monetization">Monetization</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-center">
            <SubmitButton />
        </div>
      </form>
    </Form>
  );
}
