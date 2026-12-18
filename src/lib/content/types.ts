import type { z } from 'astro/zod';
import type {
  aboutSchema,
  focusSchema,
  projectSchema,
  publicationSchema,
  siteSchema,
  skillSchema,
  timelineSchema,
} from '../../schemas';

export type Site = z.infer<typeof siteSchema>;
export type About = z.infer<typeof aboutSchema>;
export type Project = z.infer<typeof projectSchema> & { id: string };
export type Publication = z.infer<typeof publicationSchema> & { id: string; body: string };
export type TimelineItem = z.infer<typeof timelineSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type FocusArea = z.infer<typeof focusSchema>;

/**
 * The only way the UI reads content. Implementations return plain data, already sorted,
 * with Markdown bodies as strings. To move content to another store (Cloudflare D1, a CMS API),
 * write one new implementation of this interface and select it in ./index.ts.
 */
export interface ContentSource {
  getSite(): Promise<Site>;
  getAbout(): Promise<About>;
  listPublications(): Promise<Publication[]>; // newest first
  listProjects(): Promise<Project[]>; // by `order`
  listTimeline(): Promise<TimelineItem[]>; // by `order`
  listSkills(): Promise<Skill[]>; // by `order`
  listFocus(): Promise<FocusArea[]>; // by `order`
}
