import { z } from 'zod';
import { localizedTextSchema } from '@/content/schemas/textSchema';

export const skillsSchema = z.strictObject({
  areas: z.array(
    z.strictObject({
      title: localizedTextSchema,
      text: localizedTextSchema,
      tools: z.array(z.string()).min(1),
      places: localizedTextSchema,
    }),
  ),
  learning: z.array(z.strictObject({ title: localizedTextSchema, text: localizedTextSchema })),
});

export type Skills = z.infer<typeof skillsSchema>;
