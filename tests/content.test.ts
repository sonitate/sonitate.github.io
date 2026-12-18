import { describe, it, expect } from 'vitest';
import { filesSource as src } from '../src/lib/content/files';

describe('content source (files)', () => {
  it('loads and validates every collection', async () => {
    const [site, about, research, projects, pubs, affil] = await Promise.all([
      src.getSite(),
      src.getAbout(),
      src.getResearch(),
      src.listProjects(),
      src.listPublications(),
      src.listAffiliations(),
    ]);
    expect(site.name).toBeTruthy();
    expect(about.paragraphs.length).toBeGreaterThanOrEqual(1);
    expect(research.pipeline.length).toBeGreaterThanOrEqual(2);
    expect(projects.length).toBeGreaterThan(0);
    expect(pubs.length).toBeGreaterThan(0);
    expect(affil.length).toBeGreaterThan(0);
  });

  it('lists publications newest year first, keeping written order within a year', async () => {
    const pubs = await src.listPublications();
    const years = pubs.map((p) => p.year);
    expect(years).toEqual([...years].sort((a, b) => b - a));
    const y2027 = pubs.filter((p) => p.year === 2027).map((p) => p.venue);
    expect(y2027[0]).toBe('CSEDU 2027');
  });

  it('has exactly one core contribution and one human step in the pipeline', async () => {
    const r = await src.getResearch();
    expect(r.contributions.filter((c) => c.core)).toHaveLength(1);
    expect(r.pipeline.filter((s) => s.human)).toHaveLength(1);
  });

  it('only uses https for profile links and local paths for the photo', async () => {
    const site = await src.getSite();
    for (const l of site.links) expect(l.href).toMatch(/^https:\/\//);
    if (site.photo) expect(site.photo.startsWith('/')).toBe(true);
  });
});
