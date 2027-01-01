#!/usr/bin/env node
// Cloudflare Pages-only build. Netlify source and original archival assets stay untouched.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
execFileSync(process.execPath,[path.join(__dirname,'update-sitemap.cjs')],{stdio:'inherit'});
fs.rmSync(out,{recursive:true,force:true});
fs.mkdirSync(out);
const publicFiles = ['index.html','about.html','contact.html','services.html','pricing.html','client-references.html','funny-last-names.html','questionnaire-thanks.html','css','images','mugshot-stories','favicon.ico','_redirects','robots.txt','llms.txt','sitemap.xml'];
for(const file of publicFiles) fs.cpSync(path.join(root,file),path.join(out,file),{recursive:true});
const canonicalize = s => s.replace(/https:\/\/familytreestump\.co\.nz\/([\w%/-]+)\.html(?=["'#<\s]|$)/g,'https://familytreestump.co.nz/$1');
function sweep(dir) {
 for (const entry of fs.readdirSync(dir,{withFileTypes:true})) {
  const f=path.join(dir,entry.name);
  if(entry.isDirectory()) { if(entry.name!=='images'&&entry.name!=='css') sweep(f); continue; }
  if(entry.name.endsWith('.html')||entry.name==='sitemap.xml'||entry.name==='llms.txt'){
   const original=fs.readFileSync(f,'utf8');
   const next=canonicalize(original);
   if(next!==original) fs.writeFileSync(f,next);
  }
 }
}
sweep(out);
const redirects=path.join(out,'_redirects');
fs.writeFileSync(redirects,fs.readFileSync(redirects,'utf8').replace(/(\s\/[^\s]+)\.html(\s+301\s*$)/gm,'$1$2'));
const contact=path.join(out,'contact.html');
const existing=fs.readFileSync(contact,'utf8');
const form=/<form name="client-questionnaire"[\s\S]*?<\/form>/;
if (!form.test(existing)) throw Error('Expected Netlify questionnaire not found; refusing to publish a broken form');
const replacement=`<div class="questionnaire-privacy"><h3>Your privacy</h3><p>The questionnaire is hosted using our existing Google Form. Your answers are used to review your enquiry and arrange your free consultation, not published on the website. Please avoid passwords, identity documents and private details about living people or children. For access, correction or removal requests, email <a href="mailto:thefamilytreestump@gmail.com">thefamilytreestump@gmail.com</a>.</p></div>
<p><a class="button" href="https://forms.gle/64Fpc51pXByyyjgR9">Open the client questionnaire</a></p>
<p class="questionnaire-help">The form opens securely in Google Forms. If it isn't suitable, email us directly. Completing it does not commit you to paid research.</p>`;
fs.writeFileSync(contact,existing.replace(form,replacement));
fs.writeFileSync(path.join(out,'404.html'),`<!doctype html><html lang="en-NZ"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | The Family Tree Stump</title><link rel="stylesheet" href="/css/style.css"></head><body><header><div class="container"><h1><a href="/">The Family Tree Stump</a></h1></div></header><main class="container"><h2>Page not found</h2><p>The page may have moved. Try the <a href="/">homepage</a> or browse <a href="/mugshot-stories/">Mugshot Stories</a>.</p></main></body></html>`);
console.log('Cloudflare Pages build ready in dist/; original archival images preserved byte-for-byte.');
