import site from '../../data/site.json';
import about from '../../data/about.json';
import research from '../../data/research.json';
import projects from '../../data/projects.json';
import publications from '../../data/publications.json';
import affiliations from '../../data/affiliations.json';
import {
  aboutSchema,
  affiliationsFile,
  projectsFile,
  publicationsFile,
  researchSchema,
  siteSchema,
} from '../../schemas';
import type { ContentSource } from './types';

/** Content stored as JSON files in this repository (the current source). */
export const filesSource: ContentSource = {
  getSite: async () => siteSchema.parse(site),
  getAbout: async () => aboutSchema.parse(about),
  getResearch: async () => researchSchema.parse(research),
  listProjects: async () => projectsFile.parse(projects).items,
  listPublications: async () =>
    // Array.prototype.sort is stable, so entries in the same year keep the order written.
    [...publicationsFile.parse(publications).items].sort((a, b) => b.year - a.year),
  listAffiliations: async () => affiliationsFile.parse(affiliations).items,
};
