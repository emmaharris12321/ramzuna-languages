import { canonicalPath, normaliseRoute, isIndexable } from './seo-routes.mjs';
import images from './social-images.json';
import pageImages from './seo-page-images.json';

type Schema = Record<string, unknown>;
export interface SEOOptions {
  image?: string;
  imageAlt?: string;
  kind?: 'article' | 'creative';
  author?: string;
  date?: string;
  category?: string;
  languages?: string[];
  alternateName?: string[];
  structuredData?: Schema[];
}
export const DEFAULT_IMAGE = '/assets/img/og-image.png';
const socialImages: Record<string, string> = images;
const routeImages: Record<string, string> = pageImages;
const pageTitles: Record<string, string> = {
  '/resources': 'Free Language Learning Resources for Palestinian Students',
  '/resources/scholarships': 'Scholarships and Academic Funding for Palestinian Students',
  '/resources/language-resources': 'Free English, French, German and IELTS Resources',
  '/resources/german-async': 'Free Beginner German Lessons and Self-Paced Learning',
  '/resources/english-lesson-plans': 'Free English Lesson Plans by CEFR Level',
  '/resources/grenzenlos-deutsch': 'German Lesson 1: Introduce Yourself | Grenzenlos Deutsch',
  '/resources/youtube-channels': 'Language Learning YouTube Channels',
  '/palestinian-voices': 'Palestinian Voices: Poetry, Stories and Writing',
  '/blog': 'Blog: Language Learning, Education and Palestinian Stories',
  '/our-approach': 'Our Approach to Free Language Education',
  '/join-our-team': 'Join Our Team: Volunteer Coordination and Grant Writing',
  '/our-name': 'Our Name: The Story Behind Ramzunā',
};
export function seoFor(pathname: string, title: string, description: string, origin: URL, name: string, options: SEOOptions = {}) {
  const route = normaliseRoute(pathname);
  const url = new URL(canonicalPath(route), origin).href;
  let pageTitle = pageTitles[route] || title;
  if (/^\/resources\/german-lesson-/.test(route) && /^Lesson /.test(pageTitle)) pageTitle = `German ${pageTitle}`;
  const fullTitle = pageTitle.endsWith(name) ? pageTitle : `${pageTitle} | ${name}`;
  const source = options.image || routeImages[route];
  const generated = source && socialImages[source];
  // Unmapped future images use the branded fallback until a share preview is prepared.
  const image = new URL(generated || DEFAULT_IMAGE, origin).href;
  return { route, url, pageTitle, fullTitle, description: description.replace(/\s+/g, ' ').trim(), image,
    imageAlt: generated ? (options.imageAlt || pageTitle) : name,
    indexable: isIndexable(route), type: options.kind === 'article' ? 'article' : 'website' };
}
export function isoDate(value?: string) {
  if (!value) return undefined;
  const parsed = Date.parse(value.replace(/([A-Za-z])(?=\d)/g, '$1 '));
  return Number.isFinite(parsed) ? new Date(parsed).toISOString().slice(0, 10) : undefined;
}
export function safeJson(value: unknown) { return JSON.stringify(value).replace(/</g, '\\u003c'); }
export function breadcrumbs(route: string, title: string, origin: URL) {
  if (route === '/' || !isIndexable(route)) return undefined;
  const items: { name: string; path: string }[] = [{name: 'Home', path: '/'}];
  if (route.startsWith('/blog/')) items.push({name: 'Blog', path: '/blog'});
  if (route.startsWith('/voices/')) items.push({name: 'Palestinian Voices', path: '/palestinian-voices'});
  if (route.startsWith('/resources/')) {
    items.push({name: 'Resources', path: '/resources'});
    if (/^\/resources\/(german-lesson-|grenzenlos-deutsch)/.test(route)) items.push({name:'German learning path',path:'/resources/german-async'});
    if (route === '/resources/english-b1-festivals') items.push({name:'English lesson plans',path:'/resources/english-lesson-plans'});
  }
  if (route === '/join-our-team') items.push({name:'Get Involved',path:'/get-involved'});
  if (/-classes$/.test(route)) items.push({name:'Study with Us',path:'/study-with-us'});
  items.push({name: title, path: route});
  return {'@type':'BreadcrumbList', itemListElement:items.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:new URL(canonicalPath(item.path),origin).href}))};
}
