#!/usr/bin/env node
// Regenerate discovery index from the static site on every Netlify build.
// Put unpublished pages outside mugshot-stories/, or mark them noindex.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const origin = 'https://familytreestump.co.nz';
const core = ['index.html', 'services.html', 'about.html', 'contact.html',
  'pricing.html', 'client-references.html', 'funny-last-names.html'];
function walk(dir) {
  return fs.readdirSync(path.join(root, dir), {withFileTypes: true}).flatMap(entry => {
    const rel = path.posix.join(dir, entry.name);
    if (entry.name.startsWith('.')) return [];
    return entry.isDirectory() ? walk(rel) : (entry.isFile() && rel.endsWith('.html') ? [rel] : []);
  });
}
function publicUrl(file) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  if (!html.trim() || !/<title\b/i.test(html) || !/<body\b/i.test(html)) return null;
  const head = html.split(/<\/head\s*>/i)[0];
  if (/<meta\b[^>]*\bname\s*=\s*["'](?:robots|googlebot|bingbot)["'][^>]*\bcontent\s*=\s*["'][^"']*\b(?:noindex|none)\b/i.test(head) ||
      /<meta\b[^>]*\bcontent\s*=\s*["'][^"']*\b(?:noindex|none)\b[^>]*\bname\s*=\s*["'](?:robots|googlebot|bingbot)["']/i.test(head)) return null;
  const route = file === 'index.html' ? '/' :
      '/' + file.replace(/(^|\/)index\.html$/, '$1').split('/').map(encodeURIComponent).join('/');
  return origin + route;
}
const urls = [...new Set([...core, ...walk('mugshot-stories')].filter(file =>
  fs.existsSync(path.join(root, file))).map(publicUrl).filter(Boolean))].sort();
const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(url => '  <url><loc>' + escapeXml(url) + '</loc></url>').join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);
console.log('Discovery sitemap: ' + urls.length + ' public pages');
