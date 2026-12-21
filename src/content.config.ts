import { defineCollection, z } from "astro:content";
import { file } from "astro/loaders";

const skyImage = z.string().regex(/^img\/[a-z0-9-]+\.webp$/);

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
    // the scene pop-up's first words, cut off just before the name's meaning ("Tamu means")
    tease: z.string().min(1),
    // the live glass bottle: share of light left after the thickest part of the juice (red, green, blue, 0 to 1), and the juice colour TJ approved
    juice: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1), z.number().min(0).max(1)]),
    body: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
    // the quiz result: "<name> brings <trait>", and the line under the match
    trait: z.string().min(1),
    line: z.string().min(1),
    // the scene sky picture, wide (computers) and tall (phones); plain path, cache tags are added automatically at build time.
    sky: skyImage,
    skyTall: skyImage,
  }),
});

const pages = defineCollection({
  loader: file("src/data/pages.json"),
  schema: z
    .object({
      id: z.string().regex(/^[a-z0-9-]+$/),
      path: z.union([z.literal(""), z.string().regex(/^[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/)]),
      order: z.number().int().positive(),
      sitemapGroup: z.enum(["beforeScents", "afterScents"]),
      menu: z.enum(["pages", "legal"]).optional(),
      label: z.string().min(1).optional(),
    })
    .refine((p) => (p.menu === undefined) === (p.label === undefined), {
      message: "menu and label must be set together",
    }),
});

export const collections = { scents, pages };
