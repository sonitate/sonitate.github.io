import { describe, it, expect } from 'vitest';
import { renderMarkdown } from '../src/lib/markdown';

describe('renderMarkdown', () => {
  it('renders emphasis and paragraphs', async () => {
    const html = await renderMarkdown('A **bold** claim.\n\nSecond _para_.');
    expect(html).toContain('<strong>bold</strong>');
    expect(html.match(/<p>/g)).toHaveLength(2);
  });
});
