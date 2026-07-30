# Maple & Crumb — demo cake business website

A 4-page static website built as a portfolio demo for a one-person cake
business in Toronto. No frameworks, no build step, no CDN —
open `index.html` in any browser and it works, online or offline.

---

## 1. What's in here

```
maple-and-crumb/
├─ index.html          Home — hero, cake gallery, why-me, how it works, reviews, CTA
├─ menu.html           Menu — layer cakes, sizes table, small bakes, celebration cakes
├─ about.html          About — story, how I work, timeline, favourite bakes
├─ contact.html        Contact — order form, details sidebar, FAQ
├─ css/styles.css      One stylesheet, sectioned and commented
├─ js/main.js          Nav, sticky header, scroll reveal, form validation
├─ assets/*.svg        12 hand-written SVGs — 10 cake illustrations, 1 portrait, 1 logo
└─ README.md           This file
```

**Page weight:** roughly 120 KB total for the whole site, images included.
Nothing loads from a third party, so there is no cookie banner to worry about
and nothing to slow the first paint.

## 2. Design notes

| Choice | Reason |
|---|---|
| Warm cream / caramel / blush palette | Reads as home baking rather than corporate patisserie. |
| Serif headings, sans body | Headings feel handmade; body text stays easy on phones. |
| System font stack only | No Google Fonts request — faster, and works offline. |
| SVG illustrations | Placeholders that still look intentional. Swap for real photos any time (see §4). |
| Motion: scroll fade-ins, card lifts, floating hero cards, marquee ribbon | Enough life to feel current, restrained enough to stay readable. All of it respects `prefers-reduced-motion`. |

Accessibility done as standard: skip link, landmarks, visible focus rings,
`aria-current` on the active nav item, labelled form fields, real `<table>`
markup for the size chart, alt text on every illustration.

Tested at 375 px, 768 px and 1280 px.

## 3. Things to change before this goes live for a real client

Everything below is **placeholder content**, invented for the demo:

- Business name, baker's name ("Alex"), and the story on `about.html`
- All prices, sizes and lead times
- The three testimonials on `index.html`
- Email `hello@mapleandcrumb.ca`, phone `(416) 555-0139` (a reserved
  fictional number), and the Instagram links, which point at instagram.com
- The "Demo concept site" line in the footer — delete it once real content is in

## 4. Swapping illustrations for real photos

Every image is a plain `<img>` in a square frame, so a photo drops straight in:

```html
<img src="assets/photos/maple-pecan.jpg"
     alt="Maple pecan layer cake with candied pecans"
     width="800" height="800" loading="lazy">
```

Recommended: square crops, 800×800 for gallery cards, ~1200×1200 for the hero,
saved as WebP or JPEG at 70–80% quality. Instagram photos work well because
they're already square.

## 5. Making the contact form actually send

The form currently validates and shows a success state, but nothing is sent —
it's a demo. Three ways to wire it up, cheapest first:

**a) Netlify Forms** (free tier, no code)
Add `netlify` to the form tag and deploy to Netlify. Submissions appear in the
site dashboard with email notifications.

```html
<form id="order-form" name="order" method="POST" data-netlify="true">
```

**b) Formspree** (free tier, works on any host)

```html
<form id="order-form" action="https://formspree.io/f/YOUR_ID" method="POST">
```

**c) Your own endpoint** — replace the success block in
[js/main.js](js/main.js) with a `fetch()` POST.

In all three cases, delete the demo success block marked
`DEMO ONLY` in `js/main.js` so the real submission runs. The validation code
above it can stay.

## 6a. Deploying to GitHub Pages

This folder is already a git repository: branch `main`, all 21 files staged, and
a `.nojekyll` file so GitHub serves the files as-is instead of running Jekyll
over them. All asset paths are relative, so the site works from a subdirectory
like `/maple-and-crumb-demo/` without any base-href changes.

Remaining steps (they need your GitHub login, so run them yourself):

```bash
winget install --id GitHub.cli -e
```

Restart the terminal, then:

```bash
gh auth login
```

Set your commit identity and make the first commit — use your GitHub username in
the noreply address so your real email stays out of the public log:

```bash
git config user.name "Your Name"
git config user.email "YOUR_USERNAME@users.noreply.github.com"
git commit -m "Maple & Crumb: 4-page static demo site"
```

Create the repo and push:

```bash
gh repo create maple-and-crumb-demo --public --source . --remote origin --push
```

Turn on Pages (from inside the repo folder):

```bash
gh api --method POST /repos/{owner}/{repo}/pages -f "source[branch]=main" -f "source[path]=/"
```

Or click instead: **Settings → Pages → Source: Deploy from a branch →
Branch: `main` / `/ (root)` → Save**.

The site appears at `https://YOUR_USERNAME.github.io/maple-and-crumb-demo/`
after about a minute. Pages must be public for the free plan; on a private repo
it requires GitHub Pro.

## 6b. Deploying anywhere else

Any static host works. Fastest free options:

```bash
npx netlify-cli deploy --prod --dir .
```

Or drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
GitHub Pages and Cloudflare Pages work the same way — upload the folder as-is,
no build command.

A custom domain (e.g. `mapleandcrumb.ca`) runs about CAD $20/year; hosting on
any of the above is free at this traffic level.

## 7. Suggested next steps for a real build

Not included in this demo, but worth considering for a real build:

1. Real photography — the single biggest upgrade to a bakery site
2. Google Business Profile + local SEO (`LocalBusiness` structured data)
3. Instagram feed embed, so the homepage refreshes itself
4. Deposit payments through Stripe Checkout or Square
5. A simple availability calendar showing which weekends are full
