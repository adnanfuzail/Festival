# FestivCount — Project & AdSense Notes

> **Owner:** Adnan Fuzail (`adnanfuzail77@gmail.com`)  
> **Last Updated:** December 23, 2026

---

## 1. Live Website & Project Details

- **Public Live URL:** https://festivcount.vercel.app
- **Local Project Folder:** `C:\Users\adnan\OneDrive\Desktop\html`
- **Main Files:** `index.html` and `festival-final.html` (keep both in sync)
- **Vercel Account:** `adnanfuzail` (`adnanfuzails-projects/festivcount`)
- **Footer Text:**
  - English: `🎉 FestivCount · Celebrating Every Festival · Made with ❤️ by Adnan Fuzail`
  - Marathi: `🎉 FestivCount · प्रत्येक सणाचा आनंद · Adnan Fuzail यांनी ❤️ ने बनवले`
  - Hindi: `🎉 FestivCount · हर त्योहार का जश्न · Adnan Fuzail द्वारा ❤️ से बनाया गया`
- **Important Git Fix:** Local repo `user.email` typo (`gmai.com` → `gmail.com`) fixed.  
  Optional global fix for all repos:
  ```powershell
  git config --global user.email "adnanfuzail77@gmail.com"
  ```

---

## 2. What Has Been Fixed & Built

### Security & Bug Fixes
- Escaped all user/API data (`escapeHtml()`) to prevent XSS (including custom link preview).
- Replaced inline `onclick` / `onmouseenter` string handlers with `data-*` attributes and event delegation.
- Validated `?theme=` and `?lang=` URL parameters against allowlists.
- Added `noopener,noreferrer` to external share links and security headers in `vercel.json`.
- Fixed background particle timer leaks & Diwali diya cleanup.
- Fixed Custom Link button classes, `#hash` URL stripping, and shared greeting overwrite.
- Fixed country public holiday switcher (`baseFestivals` + deduplication by date & name).
- Wrapped `localStorage` access in `try/catch`, added clipboard fallback, and handled cancelled `navigator.share()`.
- Made greeting card canvas patterns deterministic (no flickering while typing).
- Added SVG favicon, Open Graph/Twitter meta tags, canonical URL, `robots` meta, ARIA accessibility attributes, and `prefers-reduced-motion` support.
- Safely paused placeholder AdSense (`ADSENSE_CONFIG.enabled = false` in `index.html` line ~781) so there are zero console errors or blank boxes until real IDs are added.

### Languages (1-Click Tabs)
- Added **`English | मराठी | हिंदी`** 1-click language tabs in the header.
- Translates nav tabs, controls, countdown, greeting composer, templates, 40 festival names, 8 card titles & canvas text, calendar, custom link generator, footer, and toasts.
- Loads **Noto Sans Devanagari** font for crisp Marathi and Hindi rendering.
- Saves selected language in `localStorage` and supports `?lang=mr|hi|en` in shared links.
- Note: The `India / USA / UK / Australia` dropdown changes **public holidays only**, not language.

### AdSense-Ready Pages & SEO Files (all verified `HTTP 200` live)
- `legal.css` — shared responsive stylesheet for policy & article pages
- `about.html` — About Us (Adnan Fuzail & FestivCount)
- `contact.html` — Contact Us (`adnanfuzail77@gmail.com`)
- `privacy.html` — Privacy Policy (cookies, Google AdSense/DoubleClick, opt-out links, external APIs, children's privacy)
- `terms.html` — Terms of Service
- `disclaimer.html` — Disclaimer (lunar festival dates & ads disclosure)
- `articles/` — 8 standalone crawlable festival history pages:
  - `diwali.html`
  - `holi.html`
  - `eid-al-fitr.html`
  - `christmas.html`
  - `navratri.html`
  - `ganesh-chaturthi.html`
  - `independence-day.html`
  - `new-years-day.html`
- `robots.txt` — allows `Googlebot` and `Mediapartners-Google` (AdSense crawler)
- `sitemap.xml` — lists all 14 URLs
- `vercel.json` — `"cleanUrls": false` + security headers (serves `.html` URLs with direct `200 OK`)
- `.vercelignore` — hides draft files and `NOTES.md` from public deployment
- `netlify.toml` and `.nojekyll` — backup configs for Netlify / GitHub Pages

---

## 3. How to Redeploy Updates on Vercel

Whenever you edit `index.html` (or any page):

```powershell
cd C:\Users\adnan\OneDrive\Desktop\html
git add .
git commit -m "Describe your update"
npx vercel --prod
```

*(Note: Recommended — enable 2FA on your Vercel account at https://vercel.com/account/settings/authentication?setup=authenticator)*

---

## 4. Vercel + Google AdSense Approval Roadmap

**Yes, Vercel (free hosting) + Google AdSense approval is 100% possible!**  
However, Google often rejects free `.vercel.app` subdomains — a **custom domain** gives much higher approval chances.

### Checklist
- [x] Fix code bugs, security issues, and mobile responsiveness
- [x] Add `about.html`, `contact.html`, `privacy.html`, `terms.html`, `disclaimer.html`
- [x] Add standalone crawlable article pages (`articles/*.html`)
- [x] Add `robots.txt` and `sitemap.xml`
- [x] Deploy live on Vercel (`https://festivcount.vercel.app`)
- [ ] **Buy a custom domain** (recommended, approx ₹400–₹900/yr): e.g. `festivcount.in` or `festivcount.com` (Cloudflare, Namecheap, Hostinger, or GoDaddy)
- [ ] **Connect domain in Vercel:** Project `festivcount` → **Settings** → **Domains** (HTTPS/SSL is automatic & free)
- [ ] **Update canonical & sitemap URLs** from `festivcount.vercel.app` to your custom domain
- [ ] **Verify in Google Search Console:** https://search.google.com/search-console → submit `sitemap.xml`
- [ ] **Grow content & traffic:** Add more original festival guides and keep updating lunar festival dates each year
- [ ] **Apply for Google AdSense:** https://adsense.google.com → add your site URL → submit identity, address, bank/payment, and tax details
- [ ] **Add `ads.txt` at site root:**
  ```text
  google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
  ```
- [ ] **Enable ads in `index.html` & `festival-final.html` (`ADSENSE_CONFIG`):**
  ```js
  const ADSENSE_CONFIG = {
    enabled: true,
    client: "ca-pub-YOUR_REAL_ID",
    slots: {
      top: "YOUR_TOP_SLOT_ID",
      mid: "YOUR_MID_SLOT_ID",
      sidebar: "YOUR_SIDEBAR_SLOT_ID",
      modal: "YOUR_MODAL_SLOT_ID"
    }
  };
  ```
- [ ] **Redeploy:** `npx vercel --prod`

---

## 5. GitHub Backup Note

Both old remotes (`https://github.com/adnanfuzail/festival.git` and `festival_wish.git`) returned `Repository not found`. To back up your code on GitHub later:
1. Create a new repo at https://github.com/new (e.g. `festival`).
2. Run:
   ```powershell
   cd C:\Users\adnan\OneDrive\Desktop\html
   git remote set-url origin https://github.com/adnanfuzail/<your-repo>.git
   git push -u origin main
   ```

---

## 6. Important Reminders
- **Lunar festival dates** (Diwali, Holi, Eid, Navratri, Ganesh Chaturthi, Easter, etc.) are fixed `MM-DD` values in `baseFestivals` — update them each year for exact dates.
- **Hard refresh** (`Ctrl + Shift + R`) in your browser whenever checking newly deployed updates.
- Never put fake `pub-XXXXXXXXXXXXXXXX` IDs inside `ads.txt`. Wait for Google's real Publisher ID first.
