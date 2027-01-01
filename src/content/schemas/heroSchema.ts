import { z } from 'zod';
import { localizedTextSchema, nameSchema } from '@/content/schemas/textSchema';

const codeSchema = z.array(z.string()).min(1);

/** What the monitors of the studio show. It is scenery: the texts of the stops say the same in words. */
const screensSchema = z.strictObject({
  editor: z.strictObject({
    /** The first one is open */
    files: z.array(z.string().min(1)).min(1),
    /** Lines of the open file. src/modules/hero/splitCodeLine.ts colours them */
    code: z.strictObject({ es: codeSchema, en: codeSchema }),
    status: z.array(nameSchema),
  }),
  chat: z.strictObject({
    workspace: z.strictObject({ initials: z.string().min(1), name: localizedTextSchema }),
    channelsLabel: localizedTextSchema,
    channels: z.array(
      z.strictObject({
        name: localizedTextSchema,
        isActive: z.boolean().optional(),
        unread: z.int().positive().optional(),
      }),
    ),
    peopleLabel: localizedTextSchema,
    people: z.array(z.strictObject({ name: z.string().min(1), isOnline: z.boolean() })),
    members: localizedTextSchema,
    day: localizedTextSchema,
    messages: z.array(
      z.strictObject({
        author: z.string().min(1),
        time: z.string().regex(/^\d{1,2}:\d{2}$/, 'must be like 9:12'),
        text: localizedTextSchema,
        file: z.strictObject({ name: localizedTextSchema, detail: localizedTextSchema }).optional(),
        thread: z.strictObject({ replies: localizedTextSchema, lastReply: localizedTextSchema }).optional(),
        reactions: z.array(z.string().min(1)).optional(),
      }),
    ),
    placeholder: localizedTextSchema,
  }),
  aiToolsTitle: localizedTextSchema,
  checks: z.strictObject({
    title: localizedTextSchema,
    steps: z.array(z.strictObject({ name: localizedTextSchema, result: localizedTextSchema })),
  }),
});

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
  /** `logo` is a file of public/media/ai-tools/ */
  aiTools: z.array(z.strictObject({ name: nameSchema, logo: z.string().nullable(), use: localizedTextSchema })),
  screens: screensSchema,
});

export type Hero = z.infer<typeof heroSchema>;
