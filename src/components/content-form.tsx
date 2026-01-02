'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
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
    <Button type="submit" disabled={pending} className="w-full font-semibold text-base py-6 transition-all duration-300 transform hover:scale-105 active:scale-100" size="lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-5 w-5" />
          Generate Content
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
    <Form {...form}>
      <form 
        action={formAction}
        onSubmit={(evt) => {
          form.handleSubmit(() => {
            const formData = new FormData(evt.currentTarget);
            formAction(formData);
          })(evt);
        }}
        className="space-y-6"
      >
        <FormField
          control={form.control}
          name="creatorNiche"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold">Topic / Niche</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="e.g., AI for indie hackers, sustainable fashion..." 
                  {...field} 
                  name={field.name}
                  className="min-h-[100px]" 
                 />
              </FormControl>
              <FormDescription>
                What is the core subject of your content?
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 gap-4">
          <FormField
            control={form.control}
            name="targetPlatform"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Platform</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a platform" />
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
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contentFormat"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Format</FormLabel>
                <Select onValueChange={field.onChange} value={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a format" />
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
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <FormField
            control={form.control}
            name="creatorTone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Tone of Voice</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a tone" />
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
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="goal"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-semibold">Primary Goal</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a goal" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {['Growth', 'Engagement', 'Authority', 'Monetization'].map((goal) => (
                      <SelectItem key={goal} value={goal}>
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
                <FormLabel className="font-semibold">Audience</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Optional" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div className="pt-4">
          <SubmitButton />
        </div>
      </form>
    </Form>
  );
}
