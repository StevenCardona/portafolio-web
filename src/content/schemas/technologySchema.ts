import { z } from 'zod';
import { nameSchema } from '@/content/schemas/textSchema';

/** Rows of the technology filter, in order. Their labels are in messages (technologyArea). */
export const technologyAreas = ['frontend', 'backend', 'data', 'ai', 'mobile', 'quality'] as const;

export const technologySchema = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'must be kebab-case'),
  name: nameSchema,
  area: z.enum(technologyAreas),
});

export type Technology = z.infer<typeof technologySchema>;
