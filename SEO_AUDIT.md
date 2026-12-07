# Mizan Academy SEO Audit

## Scope

Read-only audit of the repository for `https://mizan-academy.netlify.app/`, covering the homepage and `/online-quran-classes-uk/`. The live site could not be fetched from the audit environment, so live HTTP status, Lighthouse/Core Web Vitals, Search Console data and Analytics metrics remain **UNVERIFIED**.

## Findings

- `robots.txt` allows crawling and points to the canonical sitemap.
- `sitemap.xml` contains the homepage and UK landing page with canonical Netlify URLs.
- Both pages use self-referencing canonical tags and `index, follow` directives.
- Both pages have one clear H1, useful section headings, responsive CSS, skip-link support, visible focus styles, labelled form controls and mobile CTAs.
- The UK page has distinct UK intent: GMT/BST scheduling, UK families, GBP context and a UK-focused H1/title.
- The homepage is the global brand hub for children and adults; it links to the UK page.
- Homepage and UK page still share some teacher, course, trial and FAQ themes. Future content should make their search intent more distinct.
- Course-specific pages for Quran, Noorani Qaida, Tajweed, Hifz, Qiraat, Arabic, Hadith, Seerah and Islamic Studies are not yet present.
- The chatbot is a heavy third-party iframe. Phase 1 now defers the main embed until it is close to the viewport; the popup was already loaded on interaction.
- The trial form prepares a WhatsApp message, but does not itself store or confirm a booking. Phase 1 now states this honestly and provides a browser-blocked-window message.
- Analytics is not enabled and no measurement ID was invented. A consent-compatible configuration hook and event names are prepared.
- Existing structured data includes WebSite, EducationalOrganization, VideoObject and FAQPage on the homepage, and WebSite, BreadcrumbList, WebPage, EducationalOrganization and FAQPage on the UK page. No fake ratings or reviews were added.
- No physical business address, external reviews, traffic, rankings or safeguarding certification was assumed.

## Recommended priority

1. Deploy and then verify live status, redirects, canonical URLs, robots and sitemap in Search Console.
2. Add the real GA4 measurement ID only after consent requirements and user approval are settled.
3. Build the next three high-value pages: Noorani Qaida, Tajweed and Hifz.
4. Add country pages only after genuine country-specific schedules, pricing and support content are available.
5. Validate mobile performance and accessibility with browser tooling after deployment.
