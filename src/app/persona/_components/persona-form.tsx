'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const formSchema = z.object({
    audienceDescription: z.string().min(10, 'Please describe your audience (min 10 characters).').max(500, 'Description must be 500 characters or less.'),
    creatorNiche: z.string().min(3, 'Please enter your niche (min 3 characters).').max(100, 'Niche must be 100 characters or less.'),
});

type FormValues = z.infer<typeof formSchema>;

type PersonaFormProps = {
  formAction: (payload: FormData) => void;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Users className="mr-2 h-4 w-4" />}
      Generate Persona
    </Button>
  );
}

export function PersonaForm({ formAction }: PersonaFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      audienceDescription: '',
      creatorNiche: '',
    },
  });

  return (
    <Form {...form}>
      <form action={formAction} className="w-full max-w-3xl space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="creatorNiche"
            render={({ field }) => (
                <FormItem>
                <FormLabel className="text-base font-medium text-muted-foreground">Your Niche/Topic</FormLabel>
                <FormControl>
                    <Input
                    placeholder="e.g., Sustainable travel, AI productivity, etc."
                    {...field}
                    className="h-12 text-base"
                    />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="audienceDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-medium text-muted-foreground">Audience Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe your target audience. Include their age, interests, what they struggle with, and what they want to achieve. e.g., 'Young professionals (25-35) who love to travel but are budget-conscious. They struggle with finding unique, affordable destinations...'"
                  {...field}
                  className="min-h-[150px] rounded-2xl border-border/10 bg-card p-6 text-base resize-y shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-center">
            <SubmitButton />
        </div>
      </form>
    </Form>
  );
}
