import { getCollection } from 'astro:content';
import site from '../../data/site.json';
import about from '../../data/about.json';
import { aboutSchema, siteSchema } from '../../schemas';
import { byOrder, newestFirst } from '../sort';
import type { ContentSource } from './types';

/** Content stored as Markdown and JSON files in this repository (the current source). */
export const filesSource: ContentSource = {
  getSite: async () => siteSchema.parse(site),
  getAbout: async () => aboutSchema.parse(about),
  listPublications: async () =>
    newestFirst(
      (await getCollection('publications')).map((e) => ({
        id: e.id,
        ...e.data,
        body: e.body ?? '',
      })),
    ),
  listProjects: async () =>
    byOrder((await getCollection('projects')).map((e) => ({ id: e.id, ...e.data }))),
  listTimeline: async () => byOrder((await getCollection('timeline')).map((e) => e.data)),
  listSkills: async () => byOrder((await getCollection('skills')).map((e) => e.data)),
  listFocus: async () => byOrder((await getCollection('focus')).map((e) => e.data)),
};
