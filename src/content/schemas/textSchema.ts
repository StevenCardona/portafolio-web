import { z } from 'zod';

const filledText = z.string().trim().min(1);

/** A text the visitor reads: always in both languages. */
export const localizedTextSchema = z.strictObject({ es: filledText, en: filledText });

/** A name: one string when it is written the same in both languages. */
export const nameSchema = z.union([filledText, localizedTextSchema]);

export type LocalizedText = z.infer<typeof localizedTextSchema>;
export type Name = z.infer<typeof nameSchema>;
