import { z } from 'zod';

export const createLinkSchema = z.object({
  url: z
    .string()
    .url('Please enter a valid URL')
    .min(1, 'URL is required'),
  shortCode: z
    .string()
    .min(2, 'Short code must be at least 2 characters')
    .max(20, 'Short code must be at most 20 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Short code can only contain letters, numbers, hyphens, and underscores')
    .optional(),
});

export type CreateLinkInput = z.infer<typeof createLinkSchema>;

export const editLinkSchema = z.object({
  id: z.number(),
  url: z
    .string()
    .url('Please enter a valid URL')
    .min(1, 'URL is required')
    .optional(),
  shortCode: z
    .string()
    .min(2, 'Short code must be at least 2 characters')
    .max(20, 'Short code must be at most 20 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Short code can only contain letters, numbers, hyphens, and underscores')
    .optional(),
});

export type EditLinkInput = z.infer<typeof editLinkSchema>;

export const deleteLinkSchema = z.object({
  id: z.number(),
});

export type DeleteLinkInput = z.infer<typeof deleteLinkSchema>;
