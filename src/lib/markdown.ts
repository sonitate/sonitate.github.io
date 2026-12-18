import { marked } from 'marked';

/** Render a Markdown string (from any content source) to HTML. */
export async function renderMarkdown(md: string): Promise<string> {
  return await marked.parse(md, { gfm: true });
}
