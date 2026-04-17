# PortfolioForge — No-API Portfolio Builder

## Project Structure

```
portfolio-builder/
├── index.html       ← The form app (open this in browser)
├── generator.js     ← The portfolio generator engine
└── README.md        ← This file
```

## How To Use

1. Put `index.html` and `generator.js` in the **same folder**
2. Open `index.html` in any browser (no server needed!)
3. Fill in the 7-step form
4. Click **Generate Portfolio**
5. Your portfolio opens in a new tab AND downloads as an HTML file

---

## Complete Flow Diagram

```
┌─────────────────────────────────────────────────┐
│              index.html (Form App)              │
│                                                 │
│  Step 1: Personal Info (name, title, contacts)  │
│  Step 2: About & Bio (summary, stats)           │
│  Step 3: Work Experience (repeater cards)       │
│  Step 4: Education (repeater cards)             │
│  Step 5: Skills (tag-based categories)          │
│  Step 6: Projects (cards with links)            │
│  Step 7: Theme Picker (6 themes)                │
│                     │                           │
│            [Generate Portfolio]                 │
└─────────────────────┼───────────────────────────┘
                      │ collectData()
                      ▼
┌─────────────────────────────────────────────────┐
│            generator.js (Engine)                │
│                                                 │
│  buildPortfolioHTML(data)                       │
│    ├─ buildNav()      → sticky navigation       │
│    ├─ buildHero()     → hero section            │
│    ├─ buildAbout()    → bio + stats             │
│    ├─ buildExperience() → timeline              │
│    ├─ buildSkills()   → skill tag groups        │
│    ├─ buildProjects() → project cards           │
│    ├─ buildEducation() → edu cards              │
│    ├─ buildContact()  → contact links           │
│    ├─ buildFooter()   → footer                  │
│    ├─ buildCSS(theme) → full stylesheet         │
│    └─ buildJS()       → scroll reveal + nav     │
└─────────────────────┼───────────────────────────┘
                      │ returns HTML string
                      ▼
┌─────────────────────────────────────────────────┐
│           Output: portfolio.html                │
│                                                 │
│  ✓ Single self-contained HTML file              │
│  ✓ No external dependencies                     │
│  ✓ Works 100% offline                           │
│  ✓ Mobile responsive                            │
│  ✓ Scroll animations                            │
│  ✓ 6 beautiful themes                           │
│  ✓ Deploy anywhere (GitHub Pages, Netlify...)   │
└─────────────────────────────────────────────────┘
```

---

## Technologies Used

| Layer | Technology |
|---|---|
| Form UI | HTML + CSS + Vanilla JS |
| Portfolio Engine | Vanilla JS (generator.js) |
| Fonts | Google Fonts (loaded per theme) |
| Animations | CSS + Intersection Observer API |
| File Download | Blob + URL.createObjectURL |
| Storage | None (zero backend) |

---

## 6 Built-in Themes

| Theme | Style | Color Palette |
|---|---|---|
| Dark Electric | Dark, modern | Deep dark + purple + coral |
| Light Minimal | Clean, corporate | White + blue |
| Warm Editorial | Magazine-style | Cream + terracotta |
| Neon Dark | Cyberpunk | Near-black + cyan + pink |
| Forest | Nature | Dark green + sage |
| Sunset | Romantic dark | Dark maroon + coral + gold |

---

## Deploying Your Generated Portfolio

The output is a **single HTML file** — deploy it anywhere for free:

- **GitHub Pages** — Push to a repo, enable Pages
- **Netlify Drop** — Drag & drop at netlify.com/drop
- **Vercel** — Import or drag & drop
- **Tiiny.host** — Instant free hosting for HTML files
