# LocalBoosting — Movers Landing Page (v3)

Static landing page for moving companies, with a two-step lead form. It needs no build step: deploy the folder as-is to any static host (Netlify, Vercel, S3, cPanel).

## Project structure

```
.
├── index.html              # Page markup (sections in page order)
├── README.md
└── assets/
    ├── css/                # Loaded in this order; order matters
    │   ├── base.css        # Design tokens (:root), reset, typography, utilities, buttons
    │   ├── layout.css      # Header, modal, sticky mobile bar, footer
    │   ├── sections.css    # Hero, pain, solution, Jeremy, story, offer, FAQ, final + form
    │   ├── animations.css  # Motion, story-strip loop, reduced-motion overrides
    │   └── responsive.css  # Breakpoints; must load last
    ├── js/                 # Plain scripts (no bundler), loaded at end of <body>
    │   ├── config.js       # LB_CONFIG: lead endpoint + privacy URL  ← edit before launch
    │   ├── core.js         # window.LB namespace: $, $$, track(), privacy link
    │   ├── campaign.js     # UTM / fbclid / gclid capture (sessionStorage)
    │   ├── modal.js        # CTA buttons → form popup
    │   ├── form.js         # Validation, 2 steps, submit; fires `lb:lead-submitted`
    │   └── scroll.js       # Sticky CTA, reveal-on-scroll, scroll-depth tracking
    └── img/                # WebP images
```

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Opening `index.html` directly also works.

## Configuration

Edit `assets/js/config.js`:

| Key          | Purpose                                                       |
|--------------|---------------------------------------------------------------|
| `endpoint`   | URL that receives each lead as a JSON `POST`. If it is empty, the lead is **not sent** (only logged in the console). |
| `privacyUrl` | Privacy policy URL. When set, it shows the footer link.       |

## Analytics events

`track()` pushes events to `window.dataLayer` (GTM) and to `fbq` (Meta Pixel) when either is present:
`cta_click`, `form_start`, `form_step2`, `lead_submit` (sent as Meta `Lead`), `scroll_depth`.

## Conventions

- Put new section styles in `sections.css` under a `/* SECTION NAME */` header, and put their breakpoints in `responsive.css`.
- Use the tokens in `base.css` (`--blue`, `--red`, `--mustard`, …) instead of hard-coded colours.
- JS modules communicate through `window.LB` and DOM events (`lb:*`), not through shared globals.
