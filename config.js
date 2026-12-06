// ============================================================
//  CONFIG – edit only this file to make the site your own.
//  KONFIGURÁCIA – stačí upraviť iba tento súbor.
// ============================================================
window.SITE_CONFIG = {
  // Company / Firma
  companyName: "Výkup Demo s.r.o.",
  tagline: "Výkup kovov a druhotných surovín za férové ceny",
  phone: "+421 900 000 000",
  email: "info@example.com",
  address: "Priemyselná 1, 000 00 Mesto",
  // Google Maps embed URL (Share → Embed a map → copy the src="..." value). Leave "" to hide the map.
  mapEmbedUrl: "",

  // Opening hours / Otváracie hodiny
  openingHours: [
    ["Pondelok – Piatok", "7:00 – 16:00"],
    ["Sobota", "8:00 – 12:00"],
    ["Nedeľa", "zatvorené"]
  ],

  // Price list source.
  // 1) In Google Sheets: File → Share → Publish to web → choose the sheet → "Comma-separated values (.csv)" → Publish.
  // 2) Paste the link here. Leave "" to use the local file prices.csv instead.
  // Zdroj cenníka: Google Sheets → Súbor → Zdieľať → Publikovať na webe → CSV → vložte odkaz sem.
  pricesCsvUrl: "",
  fallbackCsv: "prices.csv",

  currency: "€",
  language: "sk", // "sk" or "en"

  // Optional: short "about us" text
  about: "Sme rodinná firma, ktorá vykupuje farebné kovy, železo, káble a elektroodpad. Vážime na certifikovaných váhach a platíme ihneď."
};
