import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { canonicalPath, inSitemap, isIndexable } from '../src/data/seo-routes.mjs';
const checks = [
 ['/','/',true,true], ['/services','/study-with-us/',false,true], ['/services/','/study-with-us/',false,true],
 ['/search','/search/',false,false], ['/search/','/search/',false,false], ['/404','/404/',false,false], ['/404.html','/404.html',false,false],
 ['/faq','/faq/',false,true], ['/faq-students/','/faq-students/',false,true], ['/blog/example','/blog/example/',true,true],
 ['/join-our-team','/join-our-team/',true,true], ['/resources/scholarships/','/resources/scholarships/',true,true], ['/resources/german-lesson-9-extension','/resources/german-lesson-9-extension/',true,true],
];
for (const [route, canonical, sitemap, indexable] of checks) {
 assert.equal(canonicalPath(route), canonical); assert.equal(inSitemap(route), sitemap); assert.equal(isIndexable(route), indexable);
}
const manifest = JSON.parse(readFileSync(new URL('../src/data/social-images.json',import.meta.url),'utf8'));
for (const [original, preview] of Object.entries(manifest)) {
 for (const path of [original,preview]) assert.ok(existsSync(new URL('../public'+path,import.meta.url)), path);
 assert.ok(preview.endsWith('.jpg'));
}
console.log(`${checks.length*3} route assertions; ${Object.keys(manifest).length} social image mappings verified.`);
