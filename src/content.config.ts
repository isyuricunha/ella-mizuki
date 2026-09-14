import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  // Site docs live in the repository root docs/ folder so they are
  // versioned with the project and readable outside the site too.
  loader: glob({ base: './docs', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(100),
    updated: z.string(),
  }),
});

export const collections = { docs };