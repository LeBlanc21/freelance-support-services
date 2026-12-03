# Freelance Support Services

Static HTML/CSS/JS site for FSS Team. No dependencies or build step are needed to deploy. `python3 build.py` regenerates pages from content in build.py.

## Before launch

1. Replace remaining bracketed placeholders in the HTML pages before considering the site complete.
2. The contact form uses Formspree. Its endpoint is configured in `contact.html`. Spam: a honeypot is included; enable reCAPTCHA/rate limits in Formspree.
3. Add a real profile photo (compress to WebP) in place of the placeholder boxes, with descriptive alt text.
4. Have Privacy and Terms reviewed. Site sets no cookies, so no cookie banner is needed; add one if you add analytics.

## Deploy

The project is a static site. Import the GitHub repository into Vercel with the project root set to this directory; leave the build command empty and deploy the project root. `vercel.json` configures security headers for Vercel. `_headers` provides equivalent headers for Cloudflare Pages and Netlify.
