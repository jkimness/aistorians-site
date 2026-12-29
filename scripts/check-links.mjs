import { parse } from 'parse5';
import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';

const origin = 'https://www.aistorians.com';
const files = new Set(readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => posix.join(entry.parentPath, entry.name).replace(/^dist\//, '')));
const ids = new Map();
const links = [];
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const anchors = new Set();
  ids.set(file, anchors);
  const visit = node => {
    for (const { name, value } of node.attrs ?? []) {
      if (name === 'id') anchors.add(value);
      if (['href', 'src', 'action', 'poster'].includes(name)) links.push([file, value]);
      if (name === 'srcset') {
        for (const item of value.split(',')) links.push([file, item.trim().split(/\s+/)[0]]);
      }
    }
    node.childNodes?.forEach(visit);
  };
  visit(parse(readFileSync('dist/' + file, 'utf8')));
}
const errors = new Set();
for (const [file, ref] of links) {
  const url = new URL(ref, origin + '/' + file);
  if (url.origin !== origin) continue;
  const path = decodeURIComponent(url.pathname.slice(1));
  const target = path === '' || path.endsWith('/') ? path + 'index.html'
    : files.has(path) ? path : path + '.html';
  if (!files.has(target) || (url.hash && ids.has(target) &&
      !ids.get(target).has(decodeURIComponent(url.hash.slice(1))))) {
    errors.add(file + ' → ' + ref);
  }
}
if (!ids.size || errors.size) throw new Error('Check dist and internal links:\n' + [...errors].join('\n'));
console.log('Checked links and assets in ' + ids.size + ' HTML files.');

// Validate the actual output, including independently built feeds and sitemap.
const read = file => readFileSync('dist/' + file, 'utf8');
const locations = file => [...read(file).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const mapped = locations('sitemap-index.xml').flatMap(url => locations(new URL(url).pathname.slice(1)));
const pages = new Map();
for (const url of mapped) {
  if (!url.startsWith(origin + '/') || pages.has(url)) throw Error('Invalid sitemap entry ' + url);
  const path = new URL(url).pathname;
  const html = read(path === '/' ? 'index.html' : path.slice(1) + '.html');
  const alternates = new Map();
  let canonical, lang;
  function collect(node) {
    const attrs = Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
    if (node.tagName === 'html') lang = attrs.lang;
    if (node.tagName === 'link' && attrs.rel === 'canonical') canonical = attrs.href;
    if (node.tagName === 'link' && attrs.hreflang) alternates.set(attrs.hreflang, attrs.href);
    node.childNodes?.forEach(collect);
  }
  collect(parse(html));
  if (canonical !== url || lang !== (/^\/ko(\/|$)/.test(path) ? 'ko' : 'en') ||
      path.endsWith('/contact-thanks')) throw Error('Indexing error ' + url);
  pages.set(url, { lang, alternates });
}
for (const [url, { lang, alternates }] of pages) {
  for (const [locale, target] of alternates) {
    if (locale === 'x-default') continue;
    const peer = pages.get(target);
    if (peer?.lang !== locale || peer.alternates.get(lang) !== url) throw Error('Translation mismatch ' + url);
  }
}
for (const [feed, prefix] of [['rss.xml', '/ai-storians/'], ['ko/rss.xml', '/ko/essays/']]) {
  if (!files.has(feed) && feed.startsWith('ko/') && !pages.has(origin + '/ko')) continue;
  const items = [...read(feed).matchAll(/<item>.*?<link>([^<]+)<\/link>/gs)].map(m => m[1]);
  const expected = mapped.filter(url => url.startsWith(origin + prefix));
  if (!expected.length || items.sort().join() !== expected.sort().join()) throw Error('Feed mismatch ' + feed);
}
console.log('Checked ' + pages.size + ' canonical pages, translations and RSS.');
