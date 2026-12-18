import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

/**
 * RULE (docs/decisions/0001-content-access-layer.md):
 * only src/lib/content/** may read content storage. Everything else uses `content` from
 * src/lib/content, so the storage can change (files -> D1) without touching any page.
 */
describe('content access rule', () => {
  const ui = ['src/pages', 'src/components', 'src/layouts'].flatMap((d) => walk(join(root, d)));

  it.each(ui.map((f) => [relative(root, f), f]))(
    '%s does not read storage directly',
    (_n, file) => {
      const src = readFileSync(file, 'utf8');
      expect(src).not.toMatch(/from ['"]astro:content['"]/);
      expect(src).not.toMatch(/data\/[\w-]+\.json/);
      expect(src).not.toMatch(/src\/content\//);
    },
  );
});
