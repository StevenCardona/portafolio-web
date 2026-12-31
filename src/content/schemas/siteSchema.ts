import { z } from 'zod';
import { localizedTextSchema } from '@/content/schemas/textSchema';

export const siteSchema = z.strictObject({
  name: z.string().min(1),
  role: localizedTextSchema,
  phrase: localizedTextSchema,
  availability: localizedTextSchema,
  facts: z.array(z.strictObject({ title: localizedTextSchema, text: localizedTextSchema })).min(1),
  contact: z.strictObject({
    email: z.email(),
    github: z.url({ protocol: /^https$/ }),
    linkedin: z.url({ protocol: /^https$/ }),
    whatsapp: z.strictObject({
      number: z.string().regex(/^\d{10,15}$/, 'only digits, with the country code'),
      message: localizedTextSchema,
    }),
  }),
});

export type Site = z.infer<typeof siteSchema>;
