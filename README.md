# The Family Tree Stump

Genealogy business and Mugshot Stories archive from New Zealand Police Gazette records.

Site files for deployment on Netlify.

## Search discovery

The production domain is `https://familytreestump.co.nz` (www redirects there). Add new published archive pages under `mugshot-stories/` and link them from the relevant archive index. Give each page a unique title, description and canonical URL on the primary domain. Keep drafts outside the public tree or mark them `noindex` until published. Netlify runs `node scripts/update-sitemap.cjs` on every deploy; run it locally before committing updated sitemap.xml. The curated `llms.txt` links to the archive indexes and sitemap. Client form and confirmation routes are unchanged.
