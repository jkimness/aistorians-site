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
