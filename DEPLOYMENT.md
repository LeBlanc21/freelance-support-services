# Deploying the Nisey Santos portfolio

## Stack and cost
The website uses React, TanStack Start, Tailwind and Lucide (open-source). No database, authentication, payment processing, paid API, analytics or premium plugin is required. DM Sans and Cormorant Garamond use open font licenses. The workspace photograph comes from Unsplash (https://unsplash.com/photos/1499951360447-b19be8fe80f5 source image: https://images.unsplash.com/photo-1499951360447-b19be8fe80f5); it is illustrative, not the owner's office or client work.

## Contact delivery — owner action required
Receiving email: niseysantos0509@gmail.com. Override with public `VITE_CONTACT_EMAIL` at deployment if needed. An email address is not a private API key. No secrets are required.

The form posts real inquiries to https://formsubmit.co/ajax/{email}. FormSubmit advertises free use with no registration at https://formsubmit.co/. Its documentation: https://formsubmit.co/documentation. Its free service may impose anti-spam limits; it provides no guaranteed delivery SLA. AJAX does not support automatic replies. Do not promise instant replies or unlimited guaranteed throughput.

1. Submit a real test inquiry from the deployed site.
2. The first use triggers an activation email to the receiving inbox. The owner must confirm the email link.
3. Submit again after activation and confirm the inquiry arrives in the receiving inbox and that Reply-To works.
4. Do not consider inbox delivery verified until the owner confirms receipt. An HTTP success means the service accepted the request, not proof of inbox delivery. Direct email remains available.

Validation rejects invalid email and blank/short fields, limits lengths, requires privacy consent and includes a honeypot. FormSubmit applies its own anti-spam controls. The client cannot provide authoritative rate limiting; add a free server-side endpoint with validation and rate limiting if abuse requires it. Never claim client validation alone prevents all abuse. No application database or authenticated session exists, so there is no SQL or authenticated CSRF surface. React escapes rendered text. Avoid rendering raw submitted HTML.

## Publishing and a free hosting alternative
Use Lovable's publish control when its available hosting tier suits your account. The application source does not require a Lovable subscription to run. For an independent free option, Cloudflare Workers offers a free tier with usage limits; check https://developers.cloudflare.com/workers/platform/pricing/ before deployment (typically 100,000 daily requests and free-tier CPU limits). No paid features are essential, but traffic above a free tier may require limiting traffic or changing hosting.

Use the template's Worker build/adapter and deploy the generated Worker entry and assets with Wrangler; do not deploy only the client asset folder because these routes use SSR. Configure only `VITE_CONTACT_EMAIL` if overriding the default email. Follow the current TanStack/Cloudflare deployment recipe for the generated entry paths instead of assuming build artifact filenames.

## Public domain / SEO setup still required
No production domain exists yet. Canonical URLs and an XML sitemap are intentionally deferred, not generated with a preview host. Once a production URL is assigned, install the router-derived sitemap helper and endpoint following the platform sitemap recipe, set an explicit inclusion decision for each route, add same-domain canonical links to every content leaf, and add an absolute Sitemap directive to the existing robots.txt. Do not use guessed or preview URLs.

All nine content pages already have individual titles/descriptions and social metadata. Person and FAQ structured data contain only the visible information; no invented credentials, ratings or clients. Social image tags are omitted because the current image pointer resolves relative; hosting can supply its preview.

## Owner content checklist
Replace clearly identified professional photo, education, work experience, teaching-background, certifications, software proficiency, and social-profile placeholders with verified information. Do not add unverified client results. Review legal text for actual business practices and applicable Philippine requirements before accepting engagements. No optional trackers/cookies are currently installed.

## Validation
Run `bunx vitest run --maxWorkers=2`. Review all pages and the mobile menu, FAQ, required-field feedback and the direct email link. After activating FormSubmit, verify inbox delivery from the real deployed site. Check Core Web Vitals on the published domain; no score is guaranteed. Assets are compressed WebP, dimensions reserved, below-fold content is lightweight, and animations respect reduced motion.
