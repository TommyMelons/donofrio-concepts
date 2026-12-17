# D'Onofrio Homepage Concepts

`index.html` is the working D'Onofrio site (the Hybrid direction). The original concept selector lives at `concepts.html`.

Site pages: `index.html`, `projects.html`, `project-idlewild.html`, `project-coned-74th.html`, `services.html`, `about.html`, `contact.html`. Shared styles are `styles/concept-5.css` plus `styles/pages.css`. Client job photos live in `assets/work/` (resized, metadata stripped, `-sm` variants for mobile). `scripts/gallery.js` powers the project photo lightbox.

Concept 5, Hybrid, is the direction to build. It keeps Concept 1’s editorial layout and Archivo Black headlines, with Concept 2’s navy, cream, and brick palette, the family seal, the navy trust band, and the family story. Drone footage and other client media replace the hero when they are received.

## Concept 1: Editorial / Studio

This direction puts the work in the same visual class as a strong architecture practice. Oversized type, a restrained cream and red palette, large project photography, and an asymmetric portfolio grid make D'Onofrio feel precise and established. It is best for owners, agencies, engineers, and project partners who judge capability through the quality of completed work.

## Concept 2: Heritage / Family Business

This direction makes the D'Onofrio name the center of the story. Warm paper tones, navy, brick red, serif headlines, family history, and client quotes create a personal but serious presentation. It is best for clients who value continuity, direct accountability, and a contractor whose leadership stays close to the field.

## Concept 3: Industrial / Bold

This direction leads with scale, equipment, coverage, and measurable proof. The dark field, safety yellow, condensed type, capability ledger, operating map, and project index feel direct and operational. It is best for procurement teams, public agencies, utilities, and partners who need to qualify capacity quickly.

## Concept 4: Modern Minimal / Trades Meets Tech

This direction presents D'Onofrio as a modern operator without losing its construction identity. A clean interface, a featured project image, structured service system, project filters, and a clear four-step process make the company easy to understand. It is best for a broad mix of public and private clients and provides the strongest base for a larger future site.

## Recommendation

Concept 5, Hybrid, is the direction to build. Drone footage and other client media replace the hero when they are received. Credentials, project years, and testimonials still need client confirmation.

## Needed before the next pass

- Approved, high-resolution project photos with project names, locations, completion years, scopes, and photographer rights.
- Approved family, leadership, crew, yard, fleet, equipment, and active site photography.
- Permission to use client names, logos, and testimonials.
- Confirmed phone number, email address, license numbers, insurance language, bonding capacity, union affiliations, and certifications.
- Confirmed service areas, states, boroughs, waterways, and emergency response coverage.
- Verified company metrics, including fleet size, project value, safety record, and workforce count.
- Final service priorities and the type of estimate or qualification request the contact form should collect.

Project sections use names and photography published on D'Onofrio's current website. Remaining stock hero and crew photography is representative and should be replaced with approved D'Onofrio assets before launch.

## Launch checklist

1. Confirm the domain (donofrio.biz or donofriogc.com) and move hosting off this public concepts repo to a private repo on Netlify or similar.
2. Remove `<meta name="robots" content="noindex, nofollow">` from every page.
3. Add a canonical tag, sitemap.xml and robots.txt for the real domain, and update og:url, og:image and JSON-LD URLs.
4. Fix 404.html paths (currently prefixed with /donofrio-concepts/ for GitHub Pages).
5. Remove concepts.html and concept-1 to concept-5 from the production build.
6. Confirm reception@donofriogc.com is a monitored inbox.
