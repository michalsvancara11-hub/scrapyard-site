# Scrapyard Site – free website template for scrap metal buyers

A simple, free, open-source website for small **scrap metal and recycling buyers** (výkupne kovov a druhotných surovín).
The owner updates prices in a **Google Sheet** and the website shows them automatically. No server, no database, no CMS, no monthly fees.

## Why

Most small scrapyards have no website, or one with a price list that is months out of date, because changing it means calling a web developer. Customers then call just to ask "how much for copper today?".
This template fixes that: the price list lives in a spreadsheet the owner already knows how to edit.

## Features

- 📋 Price list loaded live from a published Google Sheet (CSV), with a local `prices.csv` fallback
- 🔍 Instant search (works without diacritics: "med" finds "Meď")
- 🗂️ Prices grouped by category
- 🕒 Opening hours, contact info, optional Google Map
- 🌍 Slovak and English UI
- 📱 Mobile-friendly, ~10 KB of plain HTML/CSS/JS, no build step, no dependencies
- 🆓 Free hosting on GitHub Pages, Netlify or any static host

## Quick start

1. Download or fork this repository.
2. Edit **`config.js`** – company name, phone, address, opening hours.
3. Set up prices (choose one):
   - **Google Sheet (recommended):** create a sheet with columns `category, material, price, unit, note`, then *File → Share → Publish to web → CSV → Publish*. Paste the link into `pricesCsvUrl` in `config.js`.
   - **Local file:** edit `prices.csv` directly.
4. Open `index.html` in a browser – or publish it (see below).

> Note: when opened directly from disk (`file://`), some browsers block loading `prices.csv`. Use GitHub Pages, or run `python -m http.server` in the folder and open `http://localhost:8000`.

## Publish for free on GitHub Pages

1. Push the files to a GitHub repository.
2. *Settings → Pages → Branch: main → / (root) → Save*.
3. Your site is live at `https://<username>.github.io/<repo>/` within a minute.

## Price sheet format

| category | material | price | unit | note |
|---|---|---|---|---|
| Farebné kovy | Meď – lesklá | 7.20 | kg | čistá bez izolácie |
| Železo | Železo – ťažké | 0.22 | kg | nad 5 mm |

Decimal comma (`7,20`) is accepted too.

## Customise

- Colour: change `--accent` in `style.css`.
- Texts: translations are in the `TEXT` object at the top of `app.js`.

## Roadmap

- [ ] More languages (CZ, HU, PL, DE)
- [ ] "Price changed" arrows (up/down vs. previous value)
- [ ] Simple weight × price calculator for customers
- [ ] Optional news / announcements block from a second sheet tab
- [ ] Structured data (schema.org LocalBusiness) for better Google results

Contributions are welcome – open an issue or pull request.

---

## 🇸🇰 Po slovensky

Jednoduchá bezplatná šablóna webu pre výkupne kovov. Ceny meníte v Google tabuľke a web ich zobrazí automaticky.
Upravte `config.js`, nastavte odkaz na publikovanú tabuľku (CSV) a web zverejnite cez GitHub Pages zadarmo.

## License

MIT – free for personal and commercial use.
