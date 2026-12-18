// Export all site content to portable formats, for moving to a database (e.g. Cloudflare D1).
//   npm run export:content   ->  export/content.json  and  export/seed.sql
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const MARKDOWN = { publications: 'src/content/publications', projects: 'src/content/projects' };
const JSON_LISTS = {
  timeline: 'src/data/timeline.json',
  skills: 'src/data/skills.json',
  focus: 'src/data/focus.json',
};
const JSON_DOCS = { site: 'src/data/site.json', about: 'src/data/about.json' };

/** Returns rows shaped { collection, id, data, body }. Pure: only reads files. */
export function buildExport(root) {
  const rows = [];
  for (const [collection, dir] of Object.entries(MARKDOWN)) {
    for (const file of readdirSync(join(root, dir)).filter((f) => f.endsWith('.md'))) {
      const src = readFileSync(join(root, dir, file), 'utf8');
      const m = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(src);
      rows.push({
        collection,
        id: file.replace(/\.md$/, ''),
        data: parse(m[1]),
        body: m[2].trim(),
      });
    }
  }
  for (const [collection, path] of Object.entries(JSON_LISTS)) {
    for (const item of JSON.parse(readFileSync(join(root, path), 'utf8')).items) {
      rows.push({ collection, id: item.id, data: item, body: '' });
    }
  }
  for (const [collection, path] of Object.entries(JSON_DOCS)) {
    rows.push({
      collection,
      id: collection,
      data: JSON.parse(readFileSync(join(root, path), 'utf8')),
      body: '',
    });
  }
  return rows;
}

const q = (s) => `'${String(s).replaceAll("'", "''")}'`;

/** One generic table keeps the schema stable while content shapes evolve. */
export function toSql(rows) {
  const head =
    "CREATE TABLE IF NOT EXISTS content (\n  collection TEXT NOT NULL,\n  id TEXT NOT NULL,\n  data TEXT NOT NULL, -- JSON\n  body TEXT NOT NULL DEFAULT '',\n  PRIMARY KEY (collection, id)\n);\n";
  const inserts = rows.map(
    (r) =>
      `INSERT OR REPLACE INTO content (collection, id, data, body) VALUES (${q(r.collection)}, ${q(r.id)}, ${q(JSON.stringify(r.data))}, ${q(r.body)});`,
  );
  return `${head}${inserts.join('\n')}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const rows = buildExport(root);
  mkdirSync(join(root, 'export'), { recursive: true });
  writeFileSync(join(root, 'export/content.json'), JSON.stringify(rows, null, 2));
  writeFileSync(join(root, 'export/seed.sql'), toSql(rows));
  console.log(`Exported ${rows.length} items to export/content.json and export/seed.sql`);
}
