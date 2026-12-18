import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders";

const scents = defineCollection({
  loader: file("src/data/scents.json"),
  schema: z.object({
    n: z.number().int().positive(),
    name: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    desc: z.string().min(1),
    notes: z.object({
      top: z.array(z.string().min(1)).min(1),
      heart: z.array(z.string().min(1)).min(1),
      base: z.array(z.string().min(1)).min(1),
    }),
    colour: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    ink: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    wallOrder: z.number().int().min(1),
    gridOrder: z.number().int().min(1),
    shareImage: z.string().regex(/^share-[a-z0-9-]+\.jpg$/),
  }),
});

export const collections = { scents };
