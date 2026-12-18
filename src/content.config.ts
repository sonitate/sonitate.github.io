import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import {
  projectSchema,
  publicationSchema,
  skillSchema,
  timelineSchema,
  focusSchema,
} from './schemas';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: projectSchema,
});
const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: publicationSchema,
});
const timeline = defineCollection({
  loader: file('./src/data/timeline.json'),
  schema: timelineSchema,
});
const skills = defineCollection({
  loader: file('./src/data/skills.json'),
  schema: skillSchema,
});

const focus = defineCollection({
  loader: file('./src/data/focus.json'),
  schema: focusSchema,
});

export const collections = { projects, publications, timeline, skills, focus };
