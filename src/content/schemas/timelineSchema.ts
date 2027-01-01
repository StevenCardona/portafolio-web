import { z } from 'zod';
import { localizedTextSchema, nameSchema } from '@/content/schemas/textSchema';

const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must be YYYY-MM');

const roleSchema = z.strictObject({
  title: nameSchema,
  start: monthSchema,
  /** null means today */
  end: monthSchema.nullable(),
  summary: localizedTextSchema,
  highlights: z.array(localizedTextSchema),
  tools: z.array(z.string()),
});

export const timelineSchema = z.strictObject({
  career: z.array(
    z.strictObject({ organization: z.string().min(1), place: localizedTextSchema, roles: z.array(roleSchema).min(1) }),
  ),
  education: z.array(
    z.strictObject({
      title: localizedTextSchema,
      organization: z.string().min(1),
      place: nameSchema,
      start: z.int(),
      end: z.int(),
    }),
  ),
});

export type Timeline = z.infer<typeof timelineSchema>;
