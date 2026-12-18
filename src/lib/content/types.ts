import type { z } from 'astro/zod';
import type {
  aboutSchema,
  affiliationSchema,
  projectSchema,
  publicationSchema,
  researchSchema,
  siteSchema,
} from '../../schemas';

export type Site = z.infer<typeof siteSchema>;
export type About = z.infer<typeof aboutSchema>;
export type Research = z.infer<typeof researchSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Affiliation = z.infer<typeof affiliationSchema>;

/**
 * The only way the UI reads content. Implementations return plain, validated data in display
 * order. To move content to another store (Cloudflare D1, a CMS API), write one new
 * implementation of this interface and select it in ./index.ts.
 */
export interface ContentSource {
  getSite(): Promise<Site>;
  getAbout(): Promise<About>;
  getResearch(): Promise<Research>;
  listProjects(): Promise<Project[]>; // in the order written
  listPublications(): Promise<Publication[]>; // newest year first, otherwise as written
  listAffiliations(): Promise<Affiliation[]>; // in the order written
}
