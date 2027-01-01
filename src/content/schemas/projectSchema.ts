import { z } from 'zod';
import { localizedTextSchema, nameSchema } from '@/content/schemas/textSchema';

const urlSchema = z.url({ protocol: /^https$/, message: 'must be an https address' });
const colorSchema = z.string().regex(/^#[0-9a-f]{6}$/i, 'must be a colour like #0c2350');
const fileSchema = z.string().min(1);
const titledTextSchema = z.strictObject({ title: localizedTextSchema, text: localizedTextSchema });

/** Without `demo`, the project shows the website its GitHub repository declares, if any. */
const demoSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('live'), url: urlSchema }),
  z.strictObject({ kind: z.literal('video'), url: urlSchema }),
  z.strictObject({ kind: z.literal('none') }),
]);

const coverSchema = z.strictObject({
  file: fileSchema,
  alt: localizedTextSchema,
  /** The picture is a design, not the working app */
  isDesign: z.boolean().optional(),
});

const baseProjectSchema = z.strictObject({
  name: nameSchema,
  group: z.enum(['product', 'client', 'lab', 'learning']),
  /** Replaces the name of the group, for example "Technical test" */
  kind: localizedTextSchema.optional(),
  order: z.int().positive(),
  stack: z.array(z.string()).min(1),
  repo: urlSchema.nullable(),
  demo: demoSchema.optional(),
});

/** Has a chapter in the gallery and its own page. */
const featuredProjectSchema = baseProjectSchema.extend({
  featured: z.literal(true),
  status: z.enum(['live', 'done', 'in-progress', 'design']),
  tagline: localizedTextSchema,
  page: z.strictObject({
    problem: localizedTextSchema,
    solution: localizedTextSchema,
    audience: localizedTextSchema,
    features: z.array(localizedTextSchema).min(1),
    goal: localizedTextSchema,
    flow: z.array(z.strictObject({ name: localizedTextSchema, detail: nameSchema })).min(1),
  }),
  details: z.strictObject({
    steps: z.array(titledTextSchema).min(1),
    parts: z
      .array(z.strictObject({ name: localizedTextSchema, technology: nameSchema, text: localizedTextSchema }))
      .min(1),
    tools: z.array(z.strictObject({ names: nameSchema, use: localizedTextSchema })).min(1),
    ai: z.array(titledTextSchema).min(1).optional(),
    quality: z.array(titledTextSchema).min(1),
  }),
  media: z.strictObject({
    cover: coverSchema,
    phoneCover: fileSchema.optional(),
    screenshots: z.array(
      z.strictObject({ file: fileSchema, caption: localizedTextSchema, device: z.enum(['laptop', 'phone']) }),
    ),
  }),
  theme: z.strictObject({ surface: colorSchema, accent: colorSchema }),
});

/** Only appears as a card in the list of all projects. */
const listedProjectSchema = baseProjectSchema.extend({
  featured: z.literal(false),
  summary: localizedTextSchema,
  media: z.strictObject({ cover: coverSchema.nullable() }),
});

export const projectSchema = z.discriminatedUnion('featured', [featuredProjectSchema, listedProjectSchema]);

/** The slug is the name of the project's folder. */
export type Project = z.infer<typeof projectSchema> & { slug: string };
export type FeaturedProject = Extract<Project, { featured: true }>;
