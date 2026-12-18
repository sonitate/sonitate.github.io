import { describe, it, expect } from 'vitest';
import { buildExport, toSql } from '../scripts/export-content.mjs';

const root = new URL('..', import.meta.url).pathname;

describe('content export', () => {
  const rows = buildExport(root);

  it('includes every collection', () => {
    const names = new Set(rows.map((r: { collection: string }) => r.collection));
    for (const c of ['publications', 'projects', 'timeline', 'skills', 'focus', 'site', 'about']) {
      expect(names.has(c)).toBe(true);
    }
  });

  it('keeps Markdown bodies', () => {
    const pub = rows.find((r: { collection: string }) => r.collection === 'publications');
    expect(pub?.body.length).toBeGreaterThan(20);
  });

  it('generates SQL with escaped quotes and one insert per row', () => {
    const sql = toSql([{ collection: 'x', id: "o'brien", data: { a: "it's" }, body: '' }]);
    expect(sql).toContain("'o''brien'");
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS content');
    expect(toSql(rows).match(/INSERT OR REPLACE/g)).toHaveLength(rows.length);
  });
});
