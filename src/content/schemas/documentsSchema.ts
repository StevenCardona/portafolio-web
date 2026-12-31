import { z } from 'zod';
import { nameSchema } from '@/content/schemas/textSchema';

/** Files are inside public/documents/. */
export const documentsSchema = z.strictObject({
  cvs: z.array(z.strictObject({ language: z.enum(['es', 'en']), file: z.string().min(1) })).min(1),
  certificates: z.array(
    z.strictObject({
      title: nameSchema,
      issuer: z.string().min(1),
      date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'must be YYYY-MM'),
      /** null while the PDF or picture is missing: the card has no link */
      file: z.string().min(1).nullable(),
    }),
  ),
});

export type Documents = z.infer<typeof documentsSchema>;
