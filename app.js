(function () {
  const cfg = window.SITE_CONFIG || {};

  const TEXT = {
    sk: {
      navPrices: "Cenník", navAbout: "O nás", navContact: "Kontakt",
      ctaPrices: "Aktuálny cenník", ctaCall: "Zavolajte nám",
      pricesTitle: "Aktuálny cenník", pricesNote: "Ceny sú orientačné, za kg bez DPH. Aktualizované:",
      loading: "Načítavam cenník…", searchPh: "Hľadať materiál (napr. meď)…",
      noMatch: "Žiadny materiál nevyhovuje hľadaniu.", loadError: "Cenník sa nepodarilo načítať. Zavolajte nám pre aktuálne ceny.",
      aboutTitle: "O nás", hoursTitle: "Otváracie hodiny", contactTitle: "Kontakt",
      phone: "Telefón", email: "E-mail", address: "Adresa", per: "/"
    },
    en: {
      navPrices: "Prices", navAbout: "About", navContact: "Contact",
      ctaPrices: "Current prices", ctaCall: "Call us",
      pricesTitle: "Current prices", pricesNote: "Prices are indicative, excl. VAT. Updated:",
      loading: "Loading prices…", searchPh: "Search material (e.g. copper)…",
      noMatch: "No material matches your search.", loadError: "Prices could not be loaded. Please call us for current prices.",
      aboutTitle: "About us", hoursTitle: "Opening hours", contactTitle: "Contact",
      phone: "Phone", email: "E-mail", address: "Address", per: "/"
    }
  };
  const lang = TEXT[cfg.language] ? cfg.language : "sk";
  const t = TEXT[lang];
  document.documentElement.lang = lang;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---- static texts ----
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n] || ""; });
  document.title = (cfg.companyName || "") + " – " + t.pricesTitle;
  $("brand").textContent = cfg.companyName || "";
  $("company").textContent = cfg.companyName || "";
  $("tagline").textContent = cfg.tagline || "";
  $("about").textContent = cfg.about || "";
  $("search").placeholder = t.searchPh;
  $("callBtn").href = "tel:" + (cfg.phone || "").replace(/\s/g, "");
  $("phone").href = "tel:" + (cfg.phone || "").replace(/\s/g, "");
  $("phone").textContent = cfg.phone || "";
  $("email").href = "mailto:" + (cfg.email || "");
  $("email").textContent = cfg.email || "";
  $("address").textContent = cfg.address || "";
  $("footer").textContent = "© " + new Date().getFullYear() + " " + (cfg.companyName || "");
  $("hours").innerHTML = (cfg.openingHours || []).map(([d, h]) => `<tr><td>${esc(d)}</td><td><strong>${esc(h)}</strong></td></tr>`).join("");
  if (cfg.mapEmbedUrl) {
    $("map").innerHTML = `<iframe src="${esc(cfg.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>`;
  }

  // ---- CSV parsing (handles quoted fields with commas) ----
  function parseCSV(text) {
    const rows = []; let row = []; let field = ""; let q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
        else if (c === '"') q = false;
        else field += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); rows.push(row); row = []; field = "";
      } else field += c;
    }
    if (field || row.length) { row.push(field); rows.push(row); }
    const header = (rows.shift() || []).map((h) => h.trim().toLowerCase());
    return rows
      .filter((r) => r.some((v) => v.trim()))
      .map((r) => Object.fromEntries(header.map((h, i) => [h, (r[i] || "").trim()])));
  }

  function formatPrice(p) {
    const n = parseFloat(String(p).replace(",", "."));
    if (isNaN(n)) return esc(p);
    return n.toLocaleString(lang === "sk" ? "sk-SK" : "en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " " + esc(cfg.currency || "€");
  }

  let items = [];
  function render(filter) {
    const f = (filter || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const shown = items.filter((it) => !f || norm(it.material + " " + it.category).includes(f));
    if (!shown.length) { $("prices").innerHTML = `<p class="muted">${t.noMatch}</p>`; return; }
    const groups = {};
    shown.forEach((it) => { (groups[it.category || "—"] ||= []).push(it); });
    $("prices").innerHTML = Object.entries(groups).map(([cat, list]) => `
      <div class="category">
        <h3>${esc(cat)}</h3>
        <table class="price-table">
          ${list.map((it) => `<tr>
            <td>${esc(it.material)}${it.note ? `<span class="note">${esc(it.note)}</span>` : ""}</td>
            <td class="price">${formatPrice(it.price)} ${t.per} ${esc(it.unit || "kg")}</td>
          </tr>`).join("")}
        </table>
      </div>`).join("");
  }

  async function loadCsv(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    return parseCSV(await res.text());
  }

  async function loadPrices() {
    const sources = [cfg.pricesCsvUrl, cfg.fallbackCsv || "prices.csv"].filter(Boolean);
    for (const src of sources) {
      try {
        items = (await loadCsv(src)).filter((r) => r.material);
        if (items.length) {
          $("updated").textContent = new Date().toLocaleDateString(lang === "sk" ? "sk-SK" : "en-GB");
          render($("search").value);
          return;
        }
      } catch (e) { console.warn("Price source failed:", src, e); }
    }
    $("prices").innerHTML = `<p class="muted">${t.loadError}</p>`;
  }

  $("search").addEventListener("input", (e) => render(e.target.value));
  loadPrices();
})();
