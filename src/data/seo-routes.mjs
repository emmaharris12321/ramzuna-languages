// Shared by the page head and sitemap. Keep canonical paths in one place.
export const normaliseRoute = (pathname) => pathname.replace(/\/+$/, '') || '/';
export const canonicalPath = (pathname) => {
  const path = normaliseRoute(pathname);
  const canonical = path === '/services' ? '/study-with-us' : path;
  return canonical === '/' || canonical.endsWith('.html') ? canonical : `${canonical}/`;
};
export const isIndexable = (pathname) => !['/search', '/404', '/404.html'].includes(normaliseRoute(pathname));
export const inSitemap = (pathname) => isIndexable(pathname) && !['/services', '/faq', '/faq-students'].includes(normaliseRoute(pathname));
