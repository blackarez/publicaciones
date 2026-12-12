import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    titulo: z.string().optional(),
    Host: z.string().optional(),
    Imagen: z.string().optional(),
    description: z.string().optional()
  }),
});

export const collections = { notas };
