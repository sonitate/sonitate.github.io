// Export all site content to portable formats, for moving to a database (e.g. Cloudflare D1).
//   npm run export:content   ->  export/content.json  and  export/seed.sql
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = ['site', 'about', 'research']; // one object each
const LISTS = ['projects', 'publications', 'affiliations']; // { items: [...] }, order matters

/** Returns rows shaped { collection, id, data, position }. Pure: only reads files. */
export function buildExport(root) {
  const read = (name) => JSON.parse(readFileSync(join(root, 'src/data', `${name}.json`), 'utf8'));
  const rows = [];
  for (const name of DOCS) rows.push({ collection: name, id: name, data: read(name), position: 0 });
  for (const name of LISTS) {
    read(name).items.forEach((item, i) =>
      rows.push({ collection: name, id: String(i + 1).padStart(3, '0'), data: item, position: i }),
    );
  }
  return rows;
}

const q = (s) => `'${String(s).replaceAll("'", "''")}'`;

/** One generic table keeps the schema stable while content shapes evolve. */
export function toSql(rows) {
  const head =
    'CREATE TABLE IF NOT EXISTS content (\n  collection TEXT NOT NULL,\n  id TEXT NOT NULL,\n  position INTEGER NOT NULL DEFAULT 0,\n  data TEXT NOT NULL, -- JSON\n  PRIMARY KEY (collection, id)\n);\n';
  const inserts = rows.map(
    (r) =>
      `INSERT OR REPLACE INTO content (collection, id, position, data) VALUES (${q(r.collection)}, ${q(r.id)}, ${r.position}, ${q(JSON.stringify(r.data))});`,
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
