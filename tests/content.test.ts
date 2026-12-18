import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import {
  projectSchema,
  publicationSchema,
  timelineSchema,
  skillSchema,
  siteSchema,
  focusSchema,
  aboutSchema,
} from '../src/schemas';

const root = new URL('..', import.meta.url).pathname;
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const frontmatter = (src: string) => parse(/^---\n([\s\S]*?)\n---/.exec(src)![1]);
const mdFiles = (dir: string) =>
  readdirSync(join(root, dir))
    .filter((f) => f.endsWith('.md'))
    .map((f) => [f, read(`${dir}/${f}`)] as const);

describe('content validates against schemas', () => {
  it.each(mdFiles('src/content/projects'))('project %s', (_f, src) => {
    expect(() => projectSchema.parse(frontmatter(src))).not.toThrow();
  });
  it.each(mdFiles('src/content/publications'))('publication %s', (_f, src) => {
    expect(() => publicationSchema.parse(frontmatter(src))).not.toThrow();
  });
  it('timeline', () => {
    for (const e of JSON.parse(read('src/data/timeline.json')).items) timelineSchema.parse(e);
  });
  it('skills', () => {
    for (const e of JSON.parse(read('src/data/skills.json')).items) skillSchema.parse(e);
  });
  it('focus', () => {
    for (const e of JSON.parse(read('src/data/focus.json')).items) focusSchema.parse(e);
  });
  it('site + about', () => {
    siteSchema.parse(JSON.parse(read('src/data/site.json')));
    aboutSchema.parse(JSON.parse(read('src/data/about.json')));
  });
});

describe('content integrity', () => {
  it('has unique order values per collection', () => {
    const orders = (items: { order: number }[]) => items.map((i) => i.order);
    const t = orders(JSON.parse(read('src/data/timeline.json')).items);
    const s = orders(JSON.parse(read('src/data/skills.json')).items);
    const p = mdFiles('src/content/projects').map(([, src]) => frontmatter(src).order as number);
    for (const list of [t, s, p]) expect(new Set(list).size).toBe(list.length);
  });
  it('site links are absolute https URLs', () => {
    const site = siteSchema.parse(JSON.parse(read('src/data/site.json')));
    for (const l of site.links) expect(l.href).toMatch(/^https:\/\//);
  });
});
