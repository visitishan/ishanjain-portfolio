import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    category: z.enum(['AI & LLMs', 'Data Engineering', 'Open Source', 'Archive']),
    stack: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    repoUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
    problem: z.string().optional(),
    architecture: z.string().optional(),
    impact: z.string().optional(),
  }),
});

const sparks = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sparks' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Ideas', 'Milestones', 'Engineering & AI', 'Archive']),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
  }),
});

const beyond = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/beyond' }),
  schema: z.object({
    title: z.string(),
    theme: z.enum(['Photography', 'Travel', 'Automobiles & DIY', 'Curiosities']),
    summary: z.string(),
    image: z.string().optional(),
    images: z.array(z.string()).optional(),
    caption: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { projects, sparks, beyond };
