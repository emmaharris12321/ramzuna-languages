#!/usr/bin/env python3
"""Audit generated HTML and sitemap after npm run build; no third-party packages."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote
import json, sys, xml.etree.ElementTree as ET
root = Path(sys.argv[1] if len(sys.argv)>1 else 'dist')
if not root.is_dir(): sys.exit('Build the project first: npm run build')
class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.meta={}; self.canon=[]; self.title='';self.t=False;self.json=False;self.ld=[];self.h1=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='meta': self.meta[a.get('name') or a.get('property')]=a.get('content','')
        if tag=='link' and a.get('rel')=='canonical': self.canon.append(a.get('href'))
        if tag=='title': self.t=True
        if tag=='h1': self.h1+=1
        if tag=='script' and a.get('type')=='application/ld+json': self.json=True;self.ld.append('')
    def handle_endtag(self,tag):
        if tag=='title': self.t=False
        if tag=='script': self.json=False
    def handle_data(self,data):
        if self.t:self.title+=data
        if self.json:self.ld[-1]+=data
pages={}; errors=[]; warnings=[]; titles={}
for f in sorted(root.rglob('*.html')):
    p=Head();p.feed(f.read_text(encoding='utf-8'))
    if not p.canon:
        if f.relative_to(root).as_posix() in ('faq/index.html','faq-students/index.html'):continue
        errors.append(f'{f}: no canonical');continue
    canonical=p.canon[0]; noindex='noindex' in p.meta.get('robots','')
    if len(p.canon)!=1 or not canonical:errors.append(f'{f}: invalid canonical')
    if not p.title.strip() or not p.meta.get('description'):errors.append(f'{f}: missing title or description')
    if p.meta.get('og:url')!=canonical:errors.append(f'{f}: inconsistent OG URL')
    image=p.meta.get('og:image',''); target=root/unquote(urlparse(image).path).lstrip('/')
    if not image.startswith('https://') or not target.is_file():errors.append(f'{f}: missing OG image {image}')
    for value in p.ld:
        try:json.loads(value)
        except Exception as e:errors.append(f'{f}: malformed JSON-LD: {e}')
    if not noindex and not p.ld:errors.append(f'{f}: missing structured data')
    if not noindex and p.h1!=1:warnings.append(f'{f}: {p.h1} H1 headings; review')
    if not noindex:
        if p.title in titles and titles[p.title]!=canonical:warnings.append(f'{f}: duplicate title across different canonicals')
        titles[p.title]=canonical
    rel=f.relative_to(root).as_posix(); pages[rel]=(canonical,noindex)
urls=set()
for f in root.glob('sitemap*.xml'):
    tree=ET.parse(f)
    for u in tree.getroot().findall('{*}url/{*}loc'):urls.add(u.text)
if not urls:errors.append('No sitemap page URLs found')
for url in urls:
    path=unquote(urlparse(url).path).strip('/');key=(path+'/' if path else '')+'index.html'
    if key not in pages:errors.append(f'Sitemap entry has no HTML page: {url}')
    elif pages[key]!=(url,False):errors.append(f'Sitemap entry does not match indexable canonical: {url}')
for key,(canonical,noindex) in pages.items():
    if noindex and canonical in urls:errors.append(f'Noindex page listed: {key}')
    if not noindex and canonical not in urls:errors.append(f'Canonical missing from sitemap: {key}: {canonical}')
for w in warnings:print('WARNING:',w)
for e in errors:print('ERROR:',e)
print(f'{len(pages)} HTML pages, {len(urls)} sitemap URLs, {len(warnings)} warnings, {len(errors)} errors')
sys.exit(bool(errors))
