import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './lib/categories';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    category: z.enum(categories),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// `review` es el slug del post con la reseña; `cover`, una imagen guardada en `public/books/`.
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    status: z.enum(['reading', 'read']),
    rating: z.number().min(1).max(5).optional(),
    year: z.number().int().optional(),
    cover: z.string().startsWith('/books/').optional(),
    review: z.string().optional(),
  }),
});

export const collections = { posts, books };
