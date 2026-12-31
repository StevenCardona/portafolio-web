import { z } from 'zod';
import { localizedTextSchema, nameSchema } from '@/content/schemas/textSchema';

export const heroSchema = z.strictObject({
  /** What the camera visits before it enters the projects */
  stops: z.array(
    z.strictObject({
      id: z.enum(['about', 'ai', 'team']),
      title: localizedTextSchema,
      subtitle: localizedTextSchema,
      points: z.array(z.strictObject({ label: localizedTextSchema, text: localizedTextSchema })).min(1),
    }),
  ),
  aiTools: z.array(z.strictObject({ name: nameSchema, logo: z.string().nullable(), use: localizedTextSchema })),
});

export type Hero = z.infer<typeof heroSchema>;
