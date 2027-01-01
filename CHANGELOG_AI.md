# CHANGELOG_AI.md

Running record of changes made by AI assistants (Grok, ChatGPT, or others) on The Family Tree Stump website.

## 2026-12-27

- **ChatGPT**: Prepared search-discovery branch: corrected homepage social and structured-data URLs to the custom domain, added canonical links to key pages and the two archive prototypes, added About and Contact descriptions, and rebuilt robots/sitemap URLs using the custom domain. Sitemap includes 41 stories linked from the archive index plus six core pages. No historical narrative or image assets changed. Production not verified.

## 2026-12-26

- **Grok**: Created PROJECT_CONTEXT.md and CHANGELOG_AI.md in the repository root to establish shared collaboration rules and a change log between AI assistants. No other files modified.
- **Grok** (with ChatGPT review + user approval): Updated css/style.css only — warm archival-paper background (#f4efe6), dark forest-green accents (#1e3a34 / #2f5a50), darker sepia (#76583d) for contrast, 17px body / 1.7 line-height, 15.5px sources, mobile mugshot stacking. No HTML, content, or image files changed. Deploy Preview requested before any production publish.

- **ChatGPT**: Prepared `design/archive-story-rollout` for 37 of the remaining 39 indexed Mugshot Stories, applying the shared archival layout, responsive mugshot presentation where an original image exists, full-size links for existing evidence images, and canonical URLs/descriptions. Original narratives, images, captions, and sources were retained. Catherine and Myra prototypes remain intact. Mary Borich and Zoe Kathleen Crofts are placeholder-only files and were left unchanged; no historical content was invented. Preview and production verification pending.


## 2026-12-27 — Archive image recovery (checkpoint)
- Restored 135 original archival image files across 18 story pages on the preview branch, including the previously missing Mary Borich and Zoe Kathleen Crofts story text from the original site.
- Used the original Google Sites story images, retained existing identical files, and placed archival evidence in the approved responsive column layout. No original image bytes edited. Retained source labels where available and linked each recovered story to the original.
- Further indexed story restorations are being prepared; production unchanged.


## 2026-12-27 — Completed 41 indexed story archive-image recovery on preview
- Recovered and verified 384 original-site image file blobs, embedded or restored across the indexed story collection. The 41 preview stories now contain 466 images, including newspaper clippings, Police Gazette extracts, family photographs and headstones. Existing identical files retained; image bytes are unedited. Excluded 69 redundant/duplicate entries and logged nine unavailable source-image entries in ARCHIVE_IMAGE_AUDIT.md.
- Restored Mary Borich and Zoe Kathleen Crofts from the original site, retained sources and story text, and corrected Mary Borich’s fine/default terms to match the two restored articles. Preserved source labeling, adding cautious descriptive captions for unlabeled images and a link back to source story.
- Standardized archive image placement, including Ruby Bowen's scattered clippings; reserved image space during lazy loading; ensured two tall clippings sit side by side and very wide Gazette extracts have full article width. The approved Myra Fairhead images and layout remain intact.
- Validated all 466 visible image references and captions. Added a per-story recovery audit and recorded further old-site pages not currently indexed. Production not changed; review Netlify deploy preview #3.


## 2026-12-27 — Approved archive rollout merged with concurrent site updates
- Reconciled the approved archive branch with the latest main branch without overwriting homepage/contact/feedback work. Retained the approved archive column layout and corrected the Lavinia Donovan next-story link. User approved publishing the 41-story recovery.


## 2026-12-27 — Remainder of Google Sites migration prepared
- Recovered all nine previously unavailable scans and added them to seven existing stories; no artwork or scans edited.
- Migrated all 23 original photo-only 1932 pages and the separate Myra Aitken Gazette record, yielding 65 indexed archive entries with 500 images on individual story and record pages. No invented biographies.
- Recovered original homepage mosaic and logo, and the three surname examples. Added visual galleries for 1932/1933 using original story images, client references and full pricing, original source questionnaire link and legacy path redirects. Expanded sitemap and source-image audit. Existing content and contemporary site additions retained.
- This second major migration is staged on a separate preview for user approval; first 41-story archive recovery already merged and verified live.


## 2026-12-27 — Client questionnaire and free consultation workflow
- User approved creating a website-native questionnaire based on the original Google Forms questions. Added an accessible, mobile-friendly grouped form to Contact; phone optional, name/email/preferred contact and enquiry consent required. Retained NZSL and original Google questionnaire fallback; added privacy notice and submission confirmation page.
- Homepage, services and pricing now explain questionnaire first, free one-hour consultation second, agreed scope and price before any paid research. Existing rates, pricing ranges and archive material unchanged.
- Configured HTML for Netlify Forms with a named static form, honeypot and success route. Email notifications require activation and recipient verification in Netlify; verify delivery to thefamilytreestump@gmail.com before publishing. Preview for review; no production form changed yet.

- Netlify form detection enabled; corrected the custom confirmation route to its extensionless path and added a recognisable notification subject. Next deploy will register the form; email destination still requires configuration and a test submission.

- Netlify Forms registered `client-questionnaire` with honeypot enabled. Two labelled preview submissions reached Netlify, including one after adding form-specific email notifications to thefamilytreestump@gmail.com. User confirmed receipt of the test email. The remaining website migration and client intake workflow are approved for production; original Google questionnaire retained as a backup. No changes to Google Sites, domain configuration or historical imagery.


## 2026-12-27 — Caption readability cleanup
- At the user's request, removed three redundant visible captions from Funny Last Names and 259 repeated generic or headline-only generated captions from 32 Mugshot Story pages. Matching descriptions remain on the original image alt text and full-size image link, preserving accessible identification. Kept informative captions, original mugshot labels, family-photo identifications, dating, sources, and archival attributions intact. All 500 story images and links remain unchanged.

## 2026-12-27 — Complete Gazette story navigation and retire old-site links
- Added consistent Back and Next links to all 65 indexed Gazette story and photograph-only pages in the existing archive index order. Links continue across archive years and wrap at the ends; the All stories navigation remains available. Corrected the existing links that skipped stories.
- Removed 63 hyperlinks to the former Google Sites website, retaining their original source descriptions as plain text and preserving all archival images, captions and research. The separate Google Forms questionnaire backup and internal legacy route redirects remain intact.

## 2026-12-28 — Myrene Edlin

- Published the expanded 1933 Mugshot Story through Amy Edlin’s June 1956 notice. Corrected Myrene’s age and documented disputed dates and the December 1932 discharge on licence.
- Kept the mugshot and all files unchanged. Placed relevant clippings alongside the text and in expandable groups, with the unrelated Gore clipping linked separately in the notes. Retained previous and next navigation.

## 2026-12-28 · Client references

- Replaced the placeholder on the existing Client References page with A Few Kind Words, signed by Tasha and Echo, and the first anonymous testimonial in the client’s original wording.


## 2026-12-30 — Search and AI discovery

- Align all canonical and search-discovery metadata with the live primary apex domain (www redirects to it). Add curated llms.txt, page-specific social metadata, organization/service structured data, and distinct Article versus photograph-only archive metadata with breadcrumbs.
- Explain NZSL-accessible genealogy consultations on the services page and link from the homepage. Clarify the distinction between sourced biographies and photograph-only records at the archive index.
- Preserve every story body, original image byte, caption, source and navigation link. Keep the questionnaire and confirmation flow unchanged. Regenerate sitemap from public pages at deploy time so future published archive entries are included; exclude empty and noindex files. No change to existing crawl permissions.

## 31 December 2026 · Lavinia Donovan and Edna May Burt

- Corrected the account of Nessie Carter’s theft from Lavinia Donovan and separated it from Lavinia’s own Gazette entry. Added the Gazette references and corrected the clipping caption.
- Matched Edna’s continuation against image 6 in the old site recovery archive. Moved the existing identical archive scan into the part 2 position and added a descriptive caption. Both statement files and every original image remain intact.
- Checked the local image paths, sequence, mugshot references and navigation on both pages. Prepared for review.


## 2027-01-02 — Cloudflare Pages migration preparation

- Connected the existing GitHub repository to Cloudflare Pages, restricted to this repository, and successfully deployed main to the free Pages hostname. Prepared the Cloudflare-only build with a public-file allowlist, automatic sitemap generation and extensionless canonical URLs matching Pages routing. Historical stories and image bytes are not edited; Netlify build/source remains unchanged.
- Cloudflare contact page uses the existing verified-accessible Google Forms questionnaire link as an interim intake method, with privacy and email fallback. The existing Netlify questionnaire is preserved in repository source. Added a Cloudflare 404 page and preserved legacy redirect paths. Domain activation and questionnaire notification delivery still require verification.
