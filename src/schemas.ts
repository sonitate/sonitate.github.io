import { z } from 'astro/zod';

/** Pure schemas, shared by the content source and the tests. */
const link = z.object({ label: z.string().min(1), href: z.string().min(1) });

export const siteSchema = z.object({
  name: z.string().min(1),
  role: z.string(),
  tagline: z.string(),
  description: z.string().max(200),
  footer: z.string(),
  email: z.union([z.literal(''), z.string().email()]).default(''),
  photo: z.union([z.literal(''), z.string().startsWith('/')]).default(''),
  links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
});

export const aboutSchema = z.object({ paragraphs: z.array(z.string()).min(1) });

export const researchSchema = z.object({
  title: z.string(),
  titleNote: z.string().optional(),
  summary: z.string(),
  pipeline: z.array(z.object({ label: z.string(), human: z.boolean().default(false) })).min(2),
  contributions: z.array(z.object({ title: z.string(), core: z.boolean().default(false) })).min(1),
});

export const projectSchema = z.object({
  title: z.string(),
  summary: z.string(),
  status: z.string().optional(),
  links: z.array(link).default([]),
});

export const publicationSchema = z.object({
  title: z.string(),
  type: z.string(),
  venue: z.string(),
  location: z.string().optional(),
  year: z.number().int(),
  status: z.enum(['Submitted', 'Accepted', 'Presented', 'Published', 'Under review', 'Upcoming']),
  links: z.array(link).default([]),
});

export const affiliationSchema = z.object({ name: z.string(), detail: z.string().default('') });

export const projectsFile = z.object({ items: z.array(projectSchema) });
export const publicationsFile = z.object({ items: z.array(publicationSchema) });
export const affiliationsFile = z.object({ items: z.array(affiliationSchema) });
