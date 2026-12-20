# ZETICUZ · Linkin Park–Inspired Sidefolio Portfolio

A Linkin Park–inspired clone of the Sidefolio Framer template, preserving all original Framer Motion transitions, fonts, blur-reveal hero animation, sidebar layout, search, and Light/Dark theme toggle—fully rebranded for **Sam Pangilinan (ZETICUZ)** with recent GitHub projects and a floating YouTube music player.

## Features

- **100% original Framer motion & layout:** Preserved via `Nightteye/uncage` export across all 32 pages (`/`, `/about`, `/work`, `/services`, `/store`, `/blog`, `/contact`, and detail pages).
- **Complete rebrand & zero old template assets:** All 142 raster images and 16 SVG logos replaced with Sam's portrait, monochrome org wordmarks (`ZETICUZ`, `EL FARM`, `ZETICA`, `DSWD`, `MATATAG`, `NEXUS`, `USC`, `DICT`), and custom Linkin Park (`From Zero` × `Meteora`) visuals.
- **Featured GitHub Projects:**
  - **Colin Browning** (`https://colinbrowning.vercel.app/`) — Next.js 16 author platform for *A Leopard on My Roof*
  - **James Gholson Jr.** (`https://james-gholson.vercel.app`) — Author & clarinetist platform with 3D bookshelf
  - **El Farm Cafe & POS** (`https://el-farm-official.vercel.app`) — WebGL site & Cloud Supabase POS
  - **Zetica Creative Suite** (`https://zetica.vercel.app/`) — 14 free native Rust creative apps
  - **Barangay Matatag 3D** (`https://smart-brgy-portal.vercel.app`) — 3D satellite GIS GovTech portal
  - **NEXUS 3.0 Streaming** (`https://nexus-test-ruby.vercel.app`) — Multi-source HLS PWA
- **Floating Linkin Park Music Player:** Ported from `ZETIC7Z/netflix-style-portfolio` using the YouTube IFrame API (Play/Pause/Prev/Next, seek bar, volume, minimize pill, `localStorage` persistence, add/remove YouTube URLs). Default tracks:
  1. **The Emptiness Machine** — Linkin Park (*From Zero*, `SRXH9AbT280`)
  2. **More the Victim** — Linkin Park (*Meteora 20th*, `Ysb4Md4XYsc`)

## Run Locally on Your Laptop

No proxy or install required—just Node.js 18+:

```bash
git clone https://github.com/ZETIC7Z/sidefolio-lp.git
cd sidefolio-lp
node server.mjs
```

Then open **`http://localhost:3005`** directly in Google Chrome.

## 📁 Project Structure

```text
sidefolio-lp/
├── index.html              # Home page (rebranded Framer export)
├── about.html              # About page
├── work.html               # Projects archive (+ work/*.html detail pages)
├── services.html           # Capabilities (+ services/*.html detail pages)
├── store.html              # More shipped builds (+ store/*.html pages)
├── blog.html               # Engineering notes (+ blog/*.html articles)
├── contact.html            # Contact page
├── server.mjs              # Clean-URL local HTTP server (port 3005)
├── assets/
│   ├── lp-theme.css        # Linkin Park accents, portrait framing & player UI
│   ├── lp-rebrand.js       # Zero-leak runtime rebrand guard & h1 word-span map
│   ├── lp-music-player.js  # YouTube playlist player (The Emptiness Machine & More the Victim)
│   ├── lp-media/           # Sam's portrait + Linkin Park–inspired project artwork
│   ├── images/             # Replaced raster assets & monochrome SVG wordmarks
│   ├── fonts/              # Local Framer webfonts
│   └── js/                 # Exported Framer runtime bundles & CMS chunks
├── LICENSE                 # MIT License
└── README.md               # Documentation
```

## 👨‍💻 Developer & Attribution

**SITE DEVELOPED BY:** Sam Pangilinan · © 2026  
- **Portfolio:** https://www.zeticuz.xyz/  
- **GitHub:** [@ZETIC7Z](https://github.com/ZETIC7Z)

## ⭐ Star History

<a href="https://star-history.com/#ZETIC7Z/sidefolio-lp&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=ZETIC7Z/sidefolio-lp&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=ZETIC7Z/sidefolio-lp&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=ZETIC7Z/sidefolio-lp&type=Date" />
  </picture>
</a>
