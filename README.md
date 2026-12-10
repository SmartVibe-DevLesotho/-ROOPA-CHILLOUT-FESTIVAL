# Roopa Chillout Festival 2026 — Website handoff

A complete, mobile-first static event website built with the official event artwork and venue photographs supplied by the organisers.

## Confirmed event details
- Event: Roopa Chillout Festival 2026
- Date: 26 December 2026
- Time: approximately 10:00 AM on 26 December, continuing into 27 December (exact closing time not specified)
- Ticket price shown on the official poster: M30
- Theme: Green & White
- Cooler box: Free
- Location: Roopa, Makhunoane, Butha-Buthe, Lesotho
- WhatsApp: +266 5997 2943
- Email: thabisomalitse20@gmail.com
- Facebook: https://www.facebook.com/profile.php?id=61585984380162
- Presented by: Wa Mochini Ent. & #TeamHair
- Host: Mathaby Wa Mochini
- MC: Moden
- Artists: Mike Webb, P Filp, Ivy, Rayvolt, Kaybisto, De-Soul, DJ Kayrah, Major DJ
- Website developer: SmartVibe Digital Innovations — https://smartvibe-digital-innovations-v2.onrender.com

## Included features
- Responsive festival landing page and mobile navigation
- Official logo, poster, ticket artwork and three supplied venue photographs
- Live countdown to the event date (Lesotho UTC+02:00)
- Confirmed artist lineup, hosts and MC
- Click-to-enlarge venue gallery with keyboard support
- Interactive General Admission quantity estimate at M30 per ticket and WhatsApp booking request
- VIP booking enquiry option; price and inclusions are explicitly left for organiser confirmation
- Calendar download (`festival.ics`)
- Native share action with clipboard fallback
- Festival location search link (area search, not a verified exact venue pin)
- FAQ section
- WhatsApp, Facebook, email and location contact cards
- Search-engine metadata and Event structured data
- Privacy notice
- Custom 404 page and basic security headers in `render.yaml`
- SmartVibe Digital Innovations developer credit linking to the supplied portfolio URL

## Deployment configuration
This is a static HTML/CSS/JavaScript site. No build step, database, API, environment variables, payment provider or server-side runtime is required.

For Render Static Site:
- Repository: `https://github.com/SmartVibe-DevLesotho/-ROOPA-CHILLOUT-FESTIVAL`
- Branch: `main`
- Build command: leave blank
- Publish directory: `.`
- The included `render.yaml` is a static-site Blueprint configuration.

## Important product boundaries
This version is an informational and WhatsApp booking-request website. It does not process online payments, issue digital tickets, receive or store booking submissions, or validate QR tickets. Ticket availability and official purchase arrangements must be confirmed by the organisers; VIP price and inclusions are not supplied. The booking form prepares a message in the visitor's browser and only sends it to WhatsApp if the visitor chooses to continue. The free Google Maps embed and link show Butha-Buthe, Lesotho as an area reference, not a verified exact Roopa venue pin. The organiser has supplied an approximate 10:00 AM start on 26 December, continuing into 27 December; no exact closing time has been supplied. Age restrictions, parking and entry rules have not been invented.

## Before publishing
1. Preserve the supplied official image files in `assets/` without replacing them with stock images.
2. Verify all assets load from the deployed site.
3. Test WhatsApp, email, Facebook, calendar download, share button, mobile menu and gallery lightbox on mobile and desktop.
4. Confirm the exact Roopa venue pin and closing time with the organisers if they want those details published.
5. After the final Render URL is assigned, add its absolute URL to `sitemap.xml` and the `Sitemap:` directive in `robots.txt`, then redeploy.


## Current official poster and organiser-supplied assets

- `assets/latest-official-poster.jpg`: current official 2026 poster, shown at the top of the homepage with the countdown directly beneath it and used for social previews.
- `assets/upcoming-2026-flyer.jpg`: earlier supplied 2026 artwork retained in the repository.
- `assets/last-year-event-1.jpg` to `assets/last-year-event-5.jpg`: photographs from the previous year's event, displayed as a clearly labelled gallery.
- `assets/festival-founder-manager.jpg`: portrait supplied for the Festival Founder & Event Manager section. The person's name was not supplied, so the website does not invent one.

The current official poster lists Mike Webb, P Filp, Ivy, Rayvolt, Kaybisto, De-Soul, DJ Kayrah and Major DJ. Hosts are Mathaby Wa Mochini and Tumi Wa Lipotso; MC: Moden.
