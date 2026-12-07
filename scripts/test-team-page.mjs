import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canonicalPath, inSitemap } from '../src/data/seo-routes.mjs';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const roles = JSON.parse(read('src/data/team-roles.json'));
assert.equal(roles.length, 2);
assert.equal(new Set(roles.map(r => r.id)).size, 2);
for (const role of roles) {
  assert.ok(role.title && role.summary && role.impactIntro);
  assert.equal(role.responsibilities.length, 5);
  assert.equal(role.requirements.length, 5);
  assert.equal(role.impact.length, 3);
}
assert.equal(roles[0].reference, '1342814');
assert.equal(roles[0].applicationUrl, 'https://reachvolunteering.org.uk/opp/volunteer-programme-coordinator-2');
assert.equal(roles[1].commitment, null);
assert.equal(roles[1].applicationUrl, null);
assert.match(read('src/content/config/site.yaml'), /text: Teach With Us\s+url: \/teach-with-us\s+- text: Partner With Us\s+url: \/partners\s+- text: Join Our Team\s+url: \/join-our-team/);
for (const path of ['src/components/Footer.astro','src/pages/get-involved.astro','src/data/search-pages.json']) assert.ok(read(path).includes('/join-our-team'),path);
const page = read('src/pages/join-our-team.astro');
assert.ok(page.includes('role.applicationUrl || enquiry(role.title)'));
assert.ok(page.includes('site.email'));
assert.ok(page.includes('What will you be doing?') && page.includes('What are we looking for?') && page.includes('What difference will you make?'));
assert.equal(canonicalPath('/join-our-team'), '/join-our-team/');
assert.ok(inSitemap('/join-our-team'));
console.log('Team role data, application links, navigation, search and SEO source checks passed.');
