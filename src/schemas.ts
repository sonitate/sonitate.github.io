import { z } from 'astro/zod';

/** Pure schemas, shared by the Astro content config and the unit tests. */
export const projectSchema = z.object({
  title: z.string(),
  order: z.number().int(),
  badge: z.string(),
  summary: z.string(),
  href: z.string().startsWith('/').optional(),
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
});

export const publicationSchema = z.object({
  title: z.string(),
  type: z.string(),
  status: z.enum(['Accepted', 'Presented', 'Published', 'Under review', 'In preparation']),
  venue: z.string(),
  location: z.string().optional(),
  year: z.number().int(),
  keywords: z.array(z.string()).default([]),
  method: z.array(z.object({ title: z.string(), description: z.string() })).default([]),
  links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
});

export const timelineSchema = z.object({
  id: z.string(),
  order: z.number().int(),
  title: z.string(),
  place: z.string(),
  note: z.string(),
});

export const skillSchema = z.object({
  id: z.string(),
  order: z.number().int(),
  title: z.string(),
  icon: z.string(),
  items: z.array(z.string()).min(1),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  role: z.string(),
  tagline: z.string(),
  description: z.string().max(200),
  footer: z.string(),
  links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
});

export const aboutSchema = z.object({
  question: z.string(),
  paragraphs: z.array(z.string()).min(1),
});

export const focusSchema = z.object({
  id: z.string(),
  order: z.number().int(),
  title: z.string(),
  accent: z.enum(['teal', 'steel', 'indigo', 'slate']),
  description: z.string(),
  skills: z.array(z.string()).min(1),
  href: z.string().startsWith('/').optional(),
});
