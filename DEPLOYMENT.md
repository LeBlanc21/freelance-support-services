# Deploying Freelance Support Services

## Stack and cost

The website uses React, TanStack Start, Tailwind and Lucide (open-source). No database, authentication, payment processing, paid API, analytics or premium plugin is required. DM Sans and Cormorant Garamond use open font licenses. The workspace illustration is a local asset included for reliable previews and deployment.

## Contact delivery — configuration required

Contact delivery is unconfigured by default. Set `VITE_CONTACT_EMAIL` to the FSS Team receiving inbox before enabling production inquiries. The address is public website configuration, not a private API key. No secrets are required.

The form posts real inquiries to https://formsubmit.co/ajax/{email}. FormSubmit advertises free use with no registration at https://formsubmit.co/. Its documentation: https://formsubmit.co/documentation. Its free service may impose anti-spam limits; it provides no guaranteed delivery SLA. AJAX does not support automatic replies. Do not promise instant replies or unlimited guaranteed throughput.

1. Submit a real test inquiry from the deployed site.
2. The first use triggers an activation email to the receiving inbox. FSS Team must confirm the email link.
3. Submit again after activation and confirm the inquiry arrives in the receiving inbox and that Reply-To works.
4. Do not consider inbox delivery verified until FSS Team confirms receipt. An HTTP success means the service accepted the request, not proof of inbox delivery.

Validation rejects invalid email and blank/short fields, limits lengths, requires privacy consent and includes a honeypot. FormSubmit applies its own anti-spam controls. The client cannot provide authoritative rate limiting; add a free server-side endpoint with validation and rate limiting if abuse requires it. Never claim client validation alone prevents all abuse. No application database or authenticated session exists, so there is no SQL or authenticated CSRF surface. React escapes rendered text. Avoid rendering raw submitted HTML.

## Publishing and a free hosting alternative

Use Vercel or Lovable to publish the website. The application source does not require a Lovable subscription to run. For an independent free option, Cloudflare Workers offers a free tier with usage limits; check https://developers.cloudflare.com/workers/platform/pricing/ before deployment (typically 100,000 daily requests and free-tier CPU limits). No paid features are essential, but traffic above a free tier may require limiting traffic or changing hosting.

Use the platform's supported TanStack Start deployment adapter; do not deploy only the client asset folder because these routes use SSR. Set `VITE_CONTACT_EMAIL` to the FSS Team receiving inbox if contact delivery should be enabled.

## Public domain / SEO setup still required

No production domain exists yet. Canonical URLs and an XML sitemap are intentionally deferred, not generated with a preview host. Once a production URL is assigned, install the router-derived sitemap helper and endpoint following the platform sitemap recipe, set an explicit inclusion decision for each route, add same-domain canonical links to every content leaf, and add an absolute Sitemap directive to the existing robots.txt. Do not use guessed or preview URLs.

All nine content pages already have individual titles/descriptions and social metadata. Organization and FAQ structured data contain only the visible information; no invented credentials, ratings or clients. Social image tags are omitted because the current image pointer resolves relative; hosting can supply its preview.

## FSS Team content checklist

Replace clearly identified team, education, work experience, certifications, software proficiency, and social-profile placeholders with verified information. Do not add unverified client results. Review legal text for actual business practices and applicable Philippine requirements before accepting engagements. No optional trackers/cookies are currently installed.

## Validation

Run `bunx vitest run --maxWorkers=2`. Review all pages and the mobile menu, FAQ, required-field feedback and the direct email link. After activating FormSubmit, verify inbox delivery from the real deployed site. Check Core Web Vitals on the published domain; no score is guaranteed. Assets are compressed WebP, dimensions reserved, below-fold content is lightweight, and animations respect reduced motion.
