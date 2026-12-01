import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const image = z.object({
  src: z.string(), // path under /public, e.g. "/projects/sumo-robot/cover.jpg"
  alt: z.string().min(1, 'Every image needs alt text'),
  caption: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // one or two sentences, shown on the card
    category: z.enum(['robotics', 'embedded', 'design', 'fabrication']),
    featured: z.boolean().default(false),
    order: z.number().default(100), // lower = earlier within its group
    context: z.string(), // e.g. "Senior design project", "Personal build"
    team: z.enum(['Team', 'Personal']),
    status: z.string(), // "Complete", "In progress", or a placeholder
    role: z.string(),
    tech: z.array(z.string()).default([]),
    cover: image,
    gallery: z.array(image).default([]),
  }),
});

export const collections = { projects };
