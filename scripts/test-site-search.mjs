import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {normalizeSearch,rankSearch} from '../src/scripts/search-match.mjs';
const pages=JSON.parse(readFileSync(new URL('../src/data/search-pages.json',import.meta.url),'utf8'));
assert.equal(new Set(pages.map(p=>p.url)).size,pages.length);
for(const p of pages){
  assert.ok(p.title && p.description && p.category);
  assert.ok(existsSync(new URL('../src/pages'+p.url+'.astro',import.meta.url)) || existsSync(new URL('../src/pages'+p.url+'/index.astro',import.meta.url)),p.url);
}
assert.equal(normalizeSearch('Ramzunā – Éducation'), 'ramzuna education');
assert.equal(normalizeSearch('عَرَبِيّ'), 'عربي');
const rank=q=>pages.map(p=>({...p,score:rankSearch(p,q)})).filter(p=>p.score>0).sort((a,b)=>b.score-a.score);
assert.equal(rank('English B1')[0].url,'/resources/english-b1-festivals');
assert.ok(rank('German alphabet').some(p=>p.url==='/resources/german-lesson-4'));
assert.equal(rank('teach with us')[0].url,'/teach-with-us');
assert.equal(rank('join our team')[0].url,'/join-our-team');
assert.equal(rank('grant researcher writer')[0].url,'/join-our-team');
assert.equal(rank('1342814')[0].url,'/join-our-team');
assert.equal(rank('scholarships')[0].url,'/resources/scholarships');
assert.equal(rank('unmatchable_x9x9').length,0);
assert.ok(rank('Ramzuna').length>0);
assert.equal(rankSearch({title:'غزة',description:'',category:'',keywords:''},'غَزَّة')>0,true);
console.log(`${pages.length} static page links verified; search ranking, accented and Arabic text, empty and unmatched queries passed.`);
