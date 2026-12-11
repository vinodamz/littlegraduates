import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().optional(),
    image: z.string().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    seoDescription: z.string().optional(),
    draft: z.boolean().default(false),
    video: z.string().optional(),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    ages: z.string(),
    order: z.number().default(99),
    level: z.number().optional(),   // Montessori level 0–3 (Playgroup→UKG); omit for Daycare/Afterschool
    excerpt: z.string().optional(),
    image: z.string().optional(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    location: z.string().default('The Little Graduates, Kaloor, Kochi'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageWidth: z.number().int().positive().optional(),
    imageHeight: z.number().int().positive().optional(),
    imageSrcset: z.string().optional(),
    time: z.string().optional(),
    public: z.boolean().default(false),
    registrationUrl: z.string().url().optional(),
    ctaLabel: z.string().optional(),
    ctaUrl: z.string().url().optional(),
    landing: z.string().optional(),
    instagram: z.string().url().optional(),
    excerpt: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

export const collections = { blog, programs, events };
