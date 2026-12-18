import { describe, it, expect } from 'vitest';
import { buildExport, toSql } from '../scripts/export-content.mjs';

const root = new URL('..', import.meta.url).pathname;

type Row = { collection: string; id: string; data: unknown; position: number };

describe('content export', () => {
  const rows: Row[] = buildExport(root);

  it('includes every collection', () => {
    const names = new Set(rows.map((r) => r.collection));
    for (const c of ['site', 'about', 'research', 'projects', 'publications', 'affiliations']) {
      expect(names.has(c)).toBe(true);
    }
  });

  it('keeps list order as position', () => {
    const projects = rows.filter((r) => r.collection === 'projects');
    expect(projects.map((r) => r.position)).toEqual(projects.map((_, i) => i));
  });

  it('generates SQL with escaped quotes and one insert per row', () => {
    const sql = toSql([{ collection: 'x', id: "o'brien", data: { a: "it's" }, position: 0 }]);
    expect(sql).toContain("'o''brien'");
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS content');
    expect(toSql(rows).match(/INSERT OR REPLACE/g)).toHaveLength(rows.length);
  });
});
