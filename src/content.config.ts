import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Одна работа = папка src/content/work/<slug>/ с ru.md и en.md.
// Как работа выглядит и что умеет в ленте, описано в src/components/Show.astro
const work = defineCollection({
  loader: glob({
    pattern: '*/{ru,en}.md',
    base: './src/content/work',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    line: z.string(),
    order: z.number(),
    page: z.boolean().default(true),
    // Страница работы: что это такое, сцена «было → стало», проблема, решения с причинами, итог и роль.
    // short у решения: одна фраза под кадром истории (Story.astro).
    // Картинки к решениям лежат в src/components/cases, порядок такой же, как у moves
    what: z.string().default(''),
    why: z.string().default(''),
    problem: z.string().default(''),
    moves: z.array(z.object({ title: z.string(), short: z.string().default(''), text: z.string() })).default([]),
    result: z.string().default(''),
    after: z.string().default(''),
    role: z.string().default(''),
    credit: z.string().optional(),
    links: z.array(z.tuple([z.string(), z.url()])).default([]),
  }),
});

export const collections = { work };
