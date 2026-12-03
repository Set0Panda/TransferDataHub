// Shared helpers for every page. Exposes window.TDH.
(function () {
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const usd = (n, d = 0) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const short = (n) => n >= 1e6 ? "$" + (n / 1e6).toFixed(n >= 1e7 ? 0 : 2).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "") + "M"
                    : n >= 1e3 ? "$" + Math.round(n / 1e3) + "K" : "$" + Math.round(n);
  const month = (ym) => { const [y, m] = String(ym).split("-"); return m ? new Date(+y, +m - 1).toLocaleString("en-GB", { month: "short", year: "numeric" }) : y; };
  const longDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  // born is "YYYY-MM-DD" or, under the data-minimisation rule, just "YYYY".
  function age(born, asOf) {
    const now = new Date(asOf);
    if (/^\d{4}$/.test(born)) return { text: born, age: `c. ${now.getFullYear() - +born}` };
    const b = new Date(born); let a = now.getFullYear() - b.getFullYear();
    if (now < new Date(now.getFullYear(), b.getMonth(), b.getDate())) a--;
    return { text: longDate(born), age: String(a) };
  }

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
    const ids = window.TDH_MANIFEST || [];
    const results = await Promise.allSettled(ids.map(loadPlayer));
    return results.filter(r => r.status === "fulfilled" && r.value).map(r => r.value);
  }

  const worldsHonour = (p) => (p.honours || []).find(h => /world champ/i.test(h.title));

  window.TDH = { esc, usd, short, month, longDate, age, loadPlayer, loadAll, safeId, worldsHonour };
})();
