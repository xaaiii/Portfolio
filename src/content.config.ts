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
    // Who did the project, as the user named them, and who advised or supported it.
    members: z.array(z.string()).default([]),
    advisors: z.array(z.string()).default([]),
    advisorsLabel: z.string().default('Advised by'), // e.g. "Supervised by", "Supported by"
    // Key numbers shown big on the project page, counting up as they scroll in.
    // Only figures already stated in the write-up. value keeps its unit, e.g. "39 mm".
    stats: z.array(z.object({ value: z.string(), label: z.string() })).max(4).default([]),
    cover: image,
    gallery: z.array(image).default([]),
  }),
});

export const collections = { projects };
