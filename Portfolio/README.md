<p align="center">
  <img src="assets/forethinq-github-banner.svg" alt="FORETHINQ — AI Automation &amp; Workflow Systems Studio" width="100%" />
</p>

# FORETHINQ — Agency Portfolio Website

Zero-build, static agency portfolio for **FORETHINQ** (`ForeThinq Labs`), built with semantic HTML, Tailwind CSS (CDN), bespoke SVG brand marks, kinetic heading-matched service/project animations, and a dual-tab Contact Hub wired to Google Apps Script.

---

## Folder Structure

```text
forethinq-website/
├── index.html                        # Complete zero-build portfolio site
├── google-apps-script.gs             # Backend webhook for Contact Hub inquiries
├── README.md                         # Setup & deployment documentation
└── assets/
    ├── favicon.svg                   # 64×64 Q emblem browser favicon
    ├── forethinq-q-logo.svg          # Transparent brushed-alloy Q mark
    ├── forethinq-q-logo-dark-bg.svg  # 512×512 square dark avatar
    ├── forethinq-wordmark.svg        # Geometric FORETHINQ wordmark
    ├── forethinq-lockup.svg          # Horizontal Q + FORETHINQ lockup
    ├── forethinq-github-banner.svg   # 1280×360 studio README banner
    └── brand-tokens.css              # Design tokens (colors & typography)
```

---

## 1. Deploy to GitHub Pages (2 Minutes)

1. Create a new public repository on GitHub (or use `ForeThinq.github.io` for a root domain).
2. Upload `index.html`, `README.md`, and the `assets/` folder to the repository root (`google-apps-script.gs` can stay in the repo or be kept private).
3. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` · `/ (root)` → click **Save**.
4. Your site will go live at `https://forethinq.github.io/<repo-name>/` within ~60 seconds.

---

## 2. Wire Up the Inquiry Form (`google-apps-script.gs`)

1. Create a new Google Sheet to store incoming leads.
2. Open **Extensions → Apps Script**, replace the default code with the contents of `google-apps-script.gs`, and click **Save**.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy**, authorize permissions, and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
4. Open `index.html`, find `APPS_SCRIPT_WEBHOOK_URL`, and replace the placeholder string with your Web app URL.

---

## Highlights

- **Cinematic Title Sequence:** VisionQuest-inspired `Q` ember ignition → electric sapphire glide → out-of-order `FORETHINQ` emergence → traveling starlight spark (with `Skip Intro`, Hero replay button, and `prefers-reduced-motion` support).
- **Typography & Metallic Finish:** `Machine Bold` (+ `Chakra Petch` / `Teko` webfont fallbacks) with layered 3D metallic-titanium extrusion for headings, `Visitor TT2 BRK` (+ `Silkscreen` fallback) for navigation & subheadings, and `Inter` for crisp body readability.
- **Responsive & iOS Safari Polish:** `viewport-fit=cover`, safe-area insets, `100svh` hero sizing, `overflow-x: clip`, `16px` mobile form inputs to prevent iOS Safari zoom, and a slide-over mobile navigation drawer.
