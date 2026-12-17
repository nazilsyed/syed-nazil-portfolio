# Build my portfolio website — Syed Nazil, Digital Marketing Strategist

You are building my personal portfolio website. I'm a digital marketer (Meta Ads, social media marketing, website development). The site's single job is to make a business owner or hiring manager scroll through and think: **"this guy gets results — I want him."** My work and my numbers are the hero, not the animations.

All images are already in the `/assets` folder of this project (see the asset map at the bottom). Use every relevant one. Move them into `/public/assets/` keeping the same folder structure.

Anything written like `[[THIS]]` is a placeholder I'll fill in later — keep it as a clearly marked placeholder in the content file, don't invent it.

---

## 1. Tech stack

- **Next.js (App Router) + TypeScript + Tailwind CSS**, deployable to Vercel with zero config.
- **Framer Motion** only for the small effects listed in section 4.
- Use `next/image` for every image (lazy loading, proper `sizes`, blur placeholder).
- Put **all text, numbers, links and image paths in one file: `/content/site.ts`** so I can edit everything without touching components.
- Single long scrolling page (`/`) plus a simple lightbox for viewing screenshots full size. No other pages needed for v1.
- Lighthouse target: 90+ on Performance, Accessibility, SEO on mobile.

---

## 2. Design direction

**References (take the feeling, don't copy):**
- zuppo.webflow.io — bold, confident agency energy, big type, clean blocks.
- ysuriadesign.co — personal-portfolio tone: huge headline with one *italic* emphasis word, small uppercase labels, numbered chapters (01, 02, 03…).
- dkton.at — simple flow: intro → services → projects → contact, bracketed lowercase section labels like `[ work ]`, each project card shows the visual first and the credits/details second.

**My visual identity** (comes straight from my two portfolio decks — keep it consistent):
- **Background:** near-black with a purple tint `#0B0612`, alternate sections slightly lighter `#140B22`.
- **Primary purple:** `#7B2FF7` (gradients from `#4B12A8` → `#9B4DFF`). Use `brand/purple-silk-background.webp` as a subtle, darkened backdrop in the hero and the final CTA only.
- **Accent lime:** `#C6FF3D` — use sparingly for numbers/KPIs, the "Available for work" dot, and primary buttons. (This lime came from my Aqla deck; purple came from my Upleads deck — the combo ties both chapters together.)
- **Text:** `#F5F3FA` main, `#A99BBF` muted.
- **Fonts:** Display = **Clash Display** (Fontshare) or fallback **Syne** (Google Fonts), heavy weight, tight tracking. Body = **Inter**. Numbers in the display font, very large.
- **Cards:** rounded `24px`, 1px border `rgba(255,255,255,0.08)`, soft inner glow on hover. Screenshots of ad dashboards are white UI — always place them inside a dark card with padding and a thin border so they look intentional, never raw on the background.
- **Phone mockups:** Instagram profile/grid screenshots (tall images) should be displayed inside a simple CSS phone frame (rounded rectangle with a notch), slightly rotated −3° / +3° when shown in pairs.
- **Browser mockups:** website screenshots go inside a minimal browser frame (three dots + URL bar showing the real domain).
- Generous whitespace. Max content width ~1240px. Mobile-first — most visitors will come from Instagram/WhatsApp links on phones.

---

## 3. Page structure (in this order)

### 00 — Navbar (sticky, minimal)
- Left: "Syed Nazil" wordmark.
- Center (desktop): Work · Websites · Aqla · Services · Contact (anchor links).
- Right: green-dot pill "Available for work" + lime button **"Let's talk"** → WhatsApp link `[[WHATSAPP_NUMBER]]`.
- Becomes slightly blurred/darker background after scrolling 40px. Mobile: hamburger → full-screen menu.

### 01 — Hero
- Small label: `[ digital marketing strategist · kerala, india ]`
- Headline (huge, 2 lines): **"I turn ad spend into *real leads.*"** (italic on "real leads").
- Sub-text: "Hi, I'm Syed Nazil. 2 years running Meta Ads, social media and websites for brands across India and the GCC — Dubai, Abu Dhabi, Oman, Qatar and Bahrain."
- Buttons: **"See my work ↓"** (scrolls to Work) and **"Let's talk"** (WhatsApp).
- Right side: `brand/syed-nazil-portrait.webp` large, with `brand/neon-wave-lines.webp` faintly behind it.
- **KPI strip under the hero** (4 big lime numbers with small labels — this is the most important part of the page):
  - **2,655** qualified leads generated (Elixir Softwares, GCC)
  - **12.4L+** ad impressions delivered
  - **₹4.8L+** ad spend managed
  - **1M+** organic reach (Healing Hands)
- Numbers count up once when they enter view.

### 02 — Brands I've worked with
A slow, infinite horizontal marquee of brand names in large outlined/muted text (text only, no logos needed):
Elixir Softwares · Concept Interior · Skape Clothing · Susi Perfume · Surplus · Healing Hands · Aqla Digital · Habzan · Cocomom Cakes · BASE Builders · Alpha Healthkare · Infonode Technologies

### 03 — Featured case study: Elixir Softwares (Upleads) — THE BIGGEST SECTION
Label: `[ 01 — featured work ]` · Tag pill: **"@ Upleads"**

Intro: "Elixir Softwares provides POS, billing, inventory and business-management software. I managed their Meta Ads and social media across four GCC markets, focused on reaching the right business owners and generating quality leads."

**Market switcher:** 4 tabs (Dubai & Abu Dhabi / Oman / Qatar / Bahrain). Each tab shows a stat row + the campaign table screenshot big + the ad result screenshots in a 2×2 grid (click → lightbox).

| Market | Leads | Ad spend | CTR | Impressions | Images |
|---|---|---|---|---|---|
| Dubai & Abu Dhabi | 1,520 | ₹3,01,537 | — | 5,52,023 | `dubai-abudhabi-campaign-table` + `dubai-abudhabi-ads-result-1…8` |
| Oman | 535 | ₹66,000 | 2.18% | 2,86,372 | `oman-campaign-table` + `oman-ads-result-1…4` |
| Qatar | 356 | ₹60,000 | 1.89% | 1,82,113 | `qatar-campaign-table` + `qatar-ads-result-1…4` |
| Bahrain | 244 | ₹53,651 | 1.71% | 2,22,048 | `bahrain-campaign-table` + `bahrain-ads-result-1…4` |

Above the tabs, a total bar: **2,655 leads · ₹4.81L spend · 12.4L impressions · 4 countries**.
Beside it, two phone mockups: `elixir/instagram-profile.webp` and `elixir/instagram-grid.webp` with caption "Social media management".

### 04 — More Upleads work (case cards)
Label: `[ 02 — client work @ upleads ]`
Large alternating cards (image side left/right alternates). Each card: client name, industry, "My role" chips, one result sentence, phone mockups of IG profile + grid, and 1–2 ad screenshots. Button "View all results" opens a lightbox gallery with every image for that client.

1. **Concept Interior** — Interior design academy/brand. Role: Meta Ads · Social media · Strategy. "Ran Meta campaigns to grow brand awareness and generate more leads, with targeted strategies that kept improving campaign performance." Images: `concept-interior/*`.
2. **Skape Clothing** — Clothing brand. Role: Meta Ads · Social media management. "Managed the brand's online presence and optimised campaigns to reach the right audience — improving engagement, awareness and leads." Images: `skape-clothing/*`.
3. **Susi Perfume** — Perfume e-commerce (Shopify). Role: Shopify store · Meta Ads · Social media · Strategy. "Ran sales-focused Meta campaigns driving website purchases." Images: `susi-perfume/*` (use `purchases-chart` as the hero result).
4. **Surplus Pvt Ltd** — Clothing e-commerce (Shopify). Role: Shopify store · Meta Ads · Social · Strategy. Highlight result in big lime text: **"₹1 lakh+ in sales from ~₹27,000 ad spend in 1.5 months (~3.7× return)."** Images: `surplus/shopify-sales-1lakh.webp` (hero), `surplus/shopify-products.webp`.

### 05 — Websites I've built
Label: `[ 03 — websites ]`
Headline: "Websites that *sell*, not just sit there."
A 2-column grid of 4 large browser-mockup cards. **Take fresh full-page and above-the-fold screenshots of each live site yourself (desktop 1440×900 and mobile 390×844) with the browser tool**, save them to `/public/assets/websites/<name>-desktop.webp` and `-mobile.webp`. Show the desktop shot in the browser frame with the mobile shot overlapping the bottom-right corner in a phone frame.
On hover the desktop screenshot slowly scrolls down inside the frame (pure CSS `object-position` transition — the only "fancy" effect here). Each card has a "Visit live site ↗" button.

1. **BlueBay** — https://bluebay-iota.vercel.app/ — `[[ONE-LINE DESCRIPTION]]` · Custom build
2. **BASE Builders & Interiors** — https://basebuildersco.com — Architecture, interiors & construction firm, Calicut
3. **Cocomom Cakes & Pastry** — https://cocomomcakes.ae/ — Bakery in Abu Dhabi with WhatsApp ordering · WordPress
4. **Alpha Healthkare** — https://alphahealthkare.com — `[[ONE-LINE DESCRIPTION]]`

Below the grid, a small two-column list titled **"Also managing & maintaining"**:
- Shopify: susiperfumes.com · surplusstore.online
- WordPress: theelixirsoftwares.com · cocomomcakes.ae · elixirlearninghub.com
Caption: "Content, product updates, optimisation and ongoing maintenance."

### 06 — Where it started: Aqla Digital
Label: `[ 04 — @ aqla digital ]` · Short intro: "My first chapter — a B2B digital agency in Kozhikode where I earned the in-house **Meta Ads Specialist** title."
Bento grid of 4 project tiles (different sizes):

1. **Healing Hands (mental health service)** — big tile. Result: **"0 → 1.6K followers and 1M+ people reached organically in 5 months."** Images: `healing-hands/instagram-profile`, `instagram-grid` (phone mockups), `views-1M-reach`, `audience-insights`, `meta-ads-result-1…4` (gallery).
2. **Personal branding — Habzan** — **"67K+ views and 90+ followers organically in 2 months."** Images: `habzan/views-67K`, `habzan/instagram-reels`.
3. **Aqla Connect** — handled the agency's own B2B brand page and ads. Images: `aqla-connect/instagram-profile`, `ads-result-1`, `ads-result-2`.
4. **Google Business Profiles** — set up and optimised local listings for Aqla, Infonode Technologies, Sarvodaya Business Associates and Healing Hands. Show the 4 `google-business-profile/*` screenshots as a fanned/overlapping stack.

### 07 — Experience timeline
Simple vertical timeline, 2 entries:
- **Upleads** — Digital Marketing Strategist · `[[START MONTH YEAR]]` – Present · Meta Ads for GCC clients, social media, Shopify & WordPress sites.
- **Aqla Digital** — Meta Ads Specialist / Digital Marketer · `[[START]]` – `[[END]]` · B2B agency work, organic growth, GBP, personal branding.

### 08 — Services
Label: `[ services ]` · 6 cards in a 3×2 grid, each with a simple line icon (lucide-react), title and one line:
1. **Meta Ads** — Lead-gen and sales campaigns that hit cost-per-result targets.
2. **Google Ads** — Search campaigns that catch buyers at the moment of intent.
3. **Social Media Marketing** — Content and management that grows real audiences.
4. **Website Development** — Shopify, WordPress and custom sites built to convert.
5. **Google Business Profile** — Local listings that bring in calls and walk-ins.
6. **Personal Branding** — Strategy and content for founders and professionals.

### 09 — Recognition
Two cards side by side with the images:
- **Meta Ads Specialist title — Aqla Digital** → `achievements/meta-ads-specialist-aqla.webp`
- **Winner, Website Design Competition — Opentutor Academy** → `achievements/website-design-winner-opentutor.webp`

### 10 — Final CTA
Full-width block on the purple silk background (darkened).
Headline (huge): **"Let's grow your *brand.*"**
Sub: "Tell me about your business — I'll reply within 24 hours."
Buttons: WhatsApp `[[WHATSAPP_NUMBER]]` (lime, primary) · Email `[[EMAIL]]` · LinkedIn `[[LINKEDIN_URL]]` · Instagram `[[INSTAGRAM_URL]]` · "Download CV" `[[CV_PDF]]` (hide the button if empty).

### 11 — Footer
"© 2026 Syed Nazil" · small links · "Back to top ↑".

---

## 4. Motion — keep it light
Allowed:
- Fade + 16px slide-up when sections enter view (once, 0.5s, staggered children).
- KPI numbers count up once.
- Brand marquee (slow, pauses on hover).
- Cards lift 4px + border brightens on hover.
- Website screenshot scroll-on-hover (section 05).
- Lightbox opens with a quick fade/scale.

Not allowed: preloaders, custom cursors, scroll-jacking, parallax on every element, page transitions, autoplay audio/video. Respect `prefers-reduced-motion` (turn all motion off).

## 5. Lightbox / gallery
- Clicking any screenshot opens it full-size in a lightbox with prev/next arrows, swipe on mobile, Esc to close, and a counter "3 / 8".
- Each client has its own gallery array in `site.ts`.

## 6. SEO & polish
- Title: "Syed Nazil — Digital Marketing Strategist | Meta Ads, Social Media & Websites"
- Meta description: "Digital marketer from Kerala running Meta Ads, social media and websites for brands in India and the GCC. 2,655+ leads generated."
- Open Graph image: generate one 1200×630 from the hero (name + headline + portrait on purple).
- Proper alt text for every image (describe what result it shows, e.g. "Meta Ads results for Elixir Softwares in Oman: 535 leads").
- Favicon: "SN" monogram in lime on purple.
- Semantic HTML, keyboard-accessible tabs, menu and lightbox, visible focus states, AA colour contrast.

## 7. When you're done
1. Run it locally and check every section on desktop (1440px) and mobile (390px) with the browser tool; fix any overflow, cropped images or layout breaks.
2. Make sure every image in `/public/assets` is actually used somewhere (gallery counts).
3. Give me a short list of the placeholders `[[…]]` I still need to fill in.

---

## Asset map (`/assets`)
```
brand/        purple-silk-background, neon-wave-lines, syed-nazil-portrait
achievements/ meta-ads-specialist-aqla, website-design-winner-opentutor
upleads/elixir/          instagram-profile, instagram-grid,
                         dubai-abudhabi-campaign-table, dubai-abudhabi-ads-result-1..8,
                         oman-campaign-table, oman-ads-result-1..4,
                         qatar-campaign-table, qatar-ads-result-1..4,
                         bahrain-campaign-table, bahrain-ads-result-1..4
upleads/concept-interior/ instagram-profile, instagram-grid, campaign-table, ads-result-1..4
upleads/skape-clothing/   instagram-profile, instagram-grid, campaign-table, ads-result-1..4
upleads/susi-perfume/     instagram-profile, instagram-grid, campaign-table,
                          purchases-chart, purchases-chart-2, purchases-summary
upleads/surplus/          shopify-sales-1lakh, shopify-products
aqla/healing-hands/       instagram-profile, instagram-grid, views-1M-reach,
                          audience-insights, meta-ads-result-1..4
aqla/habzan/              views-67K, instagram-reels
aqla/aqla-connect/        instagram-profile, ads-result-1, ads-result-2
aqla/google-business-profile/ aqla, infonode, sarvodaya, healing-hands
aqla/                     old-personal-website-hero, services-i-offer  (optional — use the old site hero as a small "where I started" thumbnail in the Aqla section)
```
All files are `.webp`.
