import { filesSource } from './files';
import type { ContentSource } from './types';

export type * from './types';

/**
 * The active content source. Pages, layouts and components import `content` from here and
 * nowhere else (enforced by tests/architecture.test.ts).
 *
 * Moving to a database later: implement `ContentSource` in e.g. ./d1.ts, export it, and
 * change the line below. No page needs to change. See docs/decisions/0001-content-access-layer.md.
 */
export const content: ContentSource = filesSource;
