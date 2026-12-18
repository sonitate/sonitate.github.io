import site from '../data/site.json';
import about from '../data/about.json';
import { siteSchema, aboutSchema } from '../schemas';

export const siteConfig = siteSchema.parse(site);
export const aboutContent = aboutSchema.parse(about);

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Research', href: '/research' },
  { label: 'Experience', href: '/experience' },
] as const;
