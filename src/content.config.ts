import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    titulo: z.string().optional(),
    Host: z.string().optional(),
    Imagen: z.string().optional(),
    Url: z.string().url().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).nullable().optional(),
  }),
});

export const collections = { notas };
