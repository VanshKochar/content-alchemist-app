'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useFormStatus } from 'react-dom';
import { Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  YoutubeIcon,
  InstagramIcon,
  XIcon,
  LinkedinIcon,
} from '@/components/icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const formSchema = z.object({
  creatorNiche: z
    .string()
    .min(3, 'Please enter a topic.')
    .max(500, 'Topic must be 500 characters or less.'),
  targetPlatform: z.enum(['YouTube', 'Instagram', 'X', 'LinkedIn']),
  contentFormat: z.enum(['Short', 'Video', 'Post', 'Thread', 'Reel']),
  creatorTone: z.enum(['Professional', 'Gen-Z', 'Educational', 'Bold', 'Storytelling']),
  goal: z.enum(['Growth', 'Engagement', 'Authority', 'Monetization']),
  audienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced', 'general']),
});

type ContentFormProps = {
  formAction: (payload: FormData) => void;
};

const platformFormats: Record<string, ('Short' | 'Video' | 'Post' | 'Thread' | 'Reel')[]> = {
  YouTube: ['Video', 'Short'],
  Instagram: ['Post', 'Reel', 'Thread'],
  X: ['Post', 'Thread'],
  LinkedIn: ['Post', 'Video'],
};

const platformIcons: Record<string, React.FC<any>> = {
  YouTube: YoutubeIcon,
  Instagram: InstagramIcon,
  X: XIcon,
  LinkedIn: LinkedinIcon,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      size="icon"
      disabled={pending}
      className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300 flex-shrink-0"
    >
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Wand2 className="h-5 w-5" />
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
        className="w-full max-w-3xl"
      >
        <div className="relative w-full">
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
                    className="w-full min-h-[140px] rounded-3xl border-border/10 bg-card p-6 pr-16 text-lg resize-none shadow-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  />
                </FormControl>
                <FormMessage className="absolute -bottom-6 left-4 text-red-500" />
              </FormItem>
            )}
          />
          <SubmitButton />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-y-6">
            <div className="space-y-3">
                 <h3 className="text-base font-medium text-muted-foreground">Platform</h3>
                 <FormField
                    control={form.control}
                    name="targetPlatform"
                    render={({ field }) => (
                    <FormItem>
                        <Controller
                        control={form.control}
                        name="targetPlatform"
                        render={({ field }) => (
                            <ToggleGroup
                            type="single"
                            value={field.value}
                            onValueChange={(value) => {
                                if (value) field.onChange(value);
                            }}
                            className="gap-2 justify-start flex-wrap"
                            name={field.name}
                            >
                            {Object.keys(platformFormats).map((platform) => {
                                const Icon = platformIcons[platform];
                                return(
                                <FormItem key={platform}>
                                    <FormControl>
                                    <ToggleGroupItem value={platform} className="h-11 px-4 text-base rounded-full data-[state=on]:bg-primary/10 data-[state=on]:text-primary data-[state=on]:border-primary/20 border-2 border-transparent">
                                        <Icon className="w-5 h-5 mr-2" />
                                        {platform}
                                    </ToggleGroupItem>
                                    </FormControl>
                                </FormItem>
                                );
                            })}
                            </ToggleGroup>
                        )}
                        />
                    </FormItem>
                    )}
                />
            </div>
            <div className="space-y-3">
                 <h3 className="text-base font-medium text-muted-foreground">Format</h3>
                 <FormField
                    control={form.control}
                    name="contentFormat"
                    render={({ field }) => (
                    <FormItem>
                        <Controller
                        control={form.control}
                        name="contentFormat"
                        render={({ field }) => (
                            <ToggleGroup
                            type="single"
                            value={field.value}
                            onValueChange={(value) => {
                                if (value) field.onChange(value);
                            }}
                            className="gap-2 justify-start flex-wrap"
                            name={field.name}
                          >
                            {availableFormats.map((format) => (
                              <FormItem key={format}>
                                <FormControl>
                                  <ToggleGroupItem
                                    value={format}
                                    className="h-11 px-4 text-base rounded-full data-[state=on]:bg-primary/10 data-[state=on]:text-primary data-[state=on]:border-primary/20 border-2 border-transparent"
                                  >
                                    {format}
                                  </ToggleGroupItem>
                                </FormControl>
                              </FormItem>
                            ))}
                          </ToggleGroup>
                        )}
                      />
                    </FormItem>
                    )}
                />
            </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="creatorTone"
            render={({ field }) => (
              <FormItem>
                <h3 className="text-base font-medium text-muted-foreground mb-3">Tone</h3>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a tone" />
                    </SelectTrigger>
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
          <FormField
            control={form.control}
            name="goal"
            render={({ field }) => (
              <FormItem>
                <h3 className="text-base font-medium text-muted-foreground mb-3">Goal</h3>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a goal" />
                    </SelectTrigger>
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
          <FormField
            control={form.control}
            name="audienceLevel"
            render={({ field }) => (
              <FormItem>
                <h3 className="text-base font-medium text-muted-foreground mb-3">Audience</h3>
                <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select audience level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>
      </form>
    </Form>
  );
}
