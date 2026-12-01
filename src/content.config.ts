import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const image = z.object({
  src: z.string(), // path under /public, e.g. "/projects/sumo-robot/cover.jpg"
  alt: z.string().min(1, 'Every image needs alt text'),
  caption: z.string().optional(),
  // Optional .mp4 under /public. When set, it plays (muted, looping) in place
  // of the image, and the image becomes its poster frame.
  video: z.string().optional(),
  // Set to false for a video without a sound track, to hide its Sound on/off button.
  audio: z.boolean().default(true),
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
