// Shared helpers for every page. Exposes window.TDH.
(function () {
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const usd = (n, d = 0) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const short = (n) => n >= 1e6 ? "$" + (n / 1e6).toFixed(n >= 1e7 ? 0 : 2).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "") + "M"
                    : n >= 1e3 ? "$" + Math.round(n / 1e3) + "K" : "$" + Math.round(n);
  const month = (ym) => { const [y, m] = String(ym).split("-"); return m ? new Date(+y, +m - 1).toLocaleString("en-GB", { month: "short", year: "numeric" }) : y; };
  const day = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const longDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  // born is "YYYY-MM-DD" or, under the data-minimisation rule, just "YYYY".
  function age(born, asOf) {
    const now = new Date(asOf);
    if (/^\d{4}$/.test(born)) { const a = now.getFullYear() - +born; return { text: born, age: `c. ${a}`, n: a }; }
    const b = new Date(born); let a = now.getFullYear() - b.getFullYear();
    if (now < new Date(now.getFullYear(), b.getMonth(), b.getDate())) a--;
    return { text: longDate(born), age: String(a), n: a };
  }

  const COUNTRY = { "South Korea": "KOR", "China": "CHN", "Vietnam": "VIE", "Taiwan": "TPE", "Japan": "JPN", "United States": "USA", "Canada": "CAN",
    "Denmark": "DEN", "France": "FRA", "Germany": "GER", "Spain": "ESP", "Poland": "POL", "Sweden": "SWE", "Netherlands": "NED",
    "Belgium": "BEL", "Czech Republic": "CZE", "Slovenia": "SLO", "Greece": "GRE", "Turkey": "TUR", "United Kingdom": "GBR", "Brazil": "BRA" };
  const country = (n) => COUNTRY[n] || n || "";

  // ---------- teams ----------
  const team = (name) => (window.TDH_TEAMS || {})[name] || { short: name, color: "" };
  const chip = (name, long = false) => {
    const t = team(name);
    return `<span class="chip" style="--c:${esc(t.color)}" title="${esc(name)}"><i></i>${esc(long ? name : t.short)}</span>`;
  };

  // ---------- contract status ----------
  // A contract stored with a former team (player has since moved) is history, not current status.
  function contract(p) {
    const c = p.contract, yr = new Date(p.asOf).getFullYear();
    if (!c) return { text: "–", sort: 9999 };
    if (c.team && c.team !== p.team) return { text: "New deal", sub: "length not disclosed", sort: 9998, moved: true, prev: c };
    // Ended with the latest season and no renewal on record: show it as expired, not current.
    if (c.endSeason <= yr) return { text: "Expired", sort: c.endSeason, expired: true, status: c.status, c, prev: c };
    const final = c.endSeason === yr + 1;
    return { text: String(c.endSeason), sort: c.endSeason, final, status: c.status, c };
  }
  const contractCell = (p) => {
    const k = contract(p);
    if (k.moved) return `<span class="muted">New deal</span>`;
    if (k.expired) return `<span class="muted" title="Contract ended after the ${k.c.endSeason} season; no renewal found">Expired</span>`;
    if (k.final) return `<span class="final" title="Final contract year">${k.text}</span>`;
    return k.text;
  };

  // ---------- tiny bar chart for tables ----------
  function spark(byYear, from, to) {
    if (!byYear || !byYear.length) return "";
    const map = Object.fromEntries(byYear.map(d => [d.year, d.usd]));
    const years = []; for (let y = from; y <= to; y++) years.push(y);
    const max = Math.max(...byYear.map(d => d.usd)), w = 4, gap = 1.5, h = 18;
    const bars = years.map((y, i) => {
      const v = map[y] || 0, bh = v ? Math.max(1.5, (v / max) * h) : 0;
      return bh ? `<rect class="${v === max ? "best" : ""}" x="${i * (w + gap)}" y="${h - bh}" width="${w}" height="${bh}" rx="1"/>` : "";
    }).join("");
    return `<svg class="spark" width="${years.length * (w + gap)}" height="${h}" aria-hidden="true">${bars}</svg>`;
  }

  // ---------- loading ----------
  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => fail(new Error("Could not load " + src));
      document.head.appendChild(s);
    });
  }
  const safeId = (id) => String(id || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  async function loadPlayer(id) {
    id = safeId(id);
    await loadScript(`data/players/${id}.js`);
    return window.TDH_PLAYERS && window.TDH_PLAYERS[id];
  }
  // data/players/_manifest.js lists every published player id.
  async function loadAll() {
    await loadScript("data/players/_manifest.js");
    const results = await Promise.allSettled((window.TDH_MANIFEST || []).map(loadPlayer));
    return results.filter(r => r.status === "fulfilled" && r.value).map(r => r.value);
  }

  const worldsHonour = (p) => (p.honours || []).find(h => /world champ/i.test(h.title));
  const transferFor = (id) => (window.TDH_TRANSFERS || []).find(t => t.player === id);

  window.TDH = { esc, usd, short, month, day, longDate, age, country, team, chip, contract, contractCell, spark,
    loadPlayer, loadAll, safeId, worldsHonour, transferFor };
})();
