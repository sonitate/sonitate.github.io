import site from '../data/site.json';
import about from '../data/about.json';
import { siteSchema, aboutSchema } from '../schemas';

export const siteConfig = siteSchema.parse(site);
export const aboutContent = aboutSchema.parse(about);

export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Work', href: '/#work' },
  { label: 'Research', href: '/research' },
] as const;
