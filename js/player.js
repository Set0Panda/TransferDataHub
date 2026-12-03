// Player profile page: player.html?p=<id>
(function () {
  const { esc: e, usd, short, month, longDate, age, loadPlayer, safeId, worldsHonour } = window.TDH;
  const id = safeId(new URLSearchParams(location.search).get("p") || "faker");
  const app = document.getElementById("app");
  const NUM = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

  loadPlayer(id).then(render).catch(() => render(null));

  function render(player) {
    if (!player) {
      app.innerHTML = `<p class="lede" style="margin-top:32px">No profile for “${e(id)}” yet. <a href="./">Browse all players</a>.</p>`;
      return;
    }

    const srcKeys = Object.keys(player.sources || {});
    const fn = (...ids) => ids.filter(k => srcKeys.includes(k))
      .map(k => `<sup class="fn"><a href="#src-${e(k)}">${srcKeys.indexOf(k) + 1}</a></sup>`).join("");
    const asOf = new Date(player.asOf);
    const yr = asOf.getFullYear();
    const eu = player.jurisdiction === "EU";

    const p0 = player.contract;
    // A contract recorded with a former team (player has since moved) is history, not current status.
    const moved = !!(p0 && p0.team && p0.team !== player.team);
    const c = moved ? null : p0, o = player.ownership, s = player.salary, p = player.prize;
    const hasSalary = s && s.pressLow && s.pressHigh;
    // Scenario modelling of a named person's pay is profiling under GDPR: off for EU players.
    const showScenario = !eu && hasSalary;
    const m = Object.assign({ valuationDefault: 200000000 }, player.model || {});
    const remaining = c ? Array.from({ length: Math.max(0, c.endSeason - yr) }, (_, i) => yr + 1 + i) : [];
    const worlds = worldsHonour(player);
    const winYears = new Set(worlds ? String(worlds.years).split(",").map(y => +y.trim()) : []);
    const byYear = (p && p.byYear) || [];
    const best = byYear.reduce((a, b) => (!a || b.usd > a.usd ? b : a), null);
    const born = player.born ? age(player.born, player.asOf) : null;

    document.getElementById("asof").textContent = longDate(player.asOf);
    document.title = `${player.handle} – earnings and contract · TransferDataHub`;

    // one-line summary built only from fields that exist
    const dekParts = [];
    if (worlds) dekParts.push(`${NUM[worlds.count] || worlds.count}-time world champion`);
    if (o) dekParts.push(`part-owner of ${e(player.team)}`);
    if (c) dekParts.push(`under contract through the ${c.endSeason} season`);
    let dek = dekParts.length ? dekParts.join(", ").replace(/^./, ch => ch.toUpperCase()) + "." : "";
    if (p && byYear.length) dek += ` ${short(p.total)} in recorded prize money across ${yr - byYear[0].year + 1} seasons.`;

    const figures = [];
    if (p) figures.push(["Career prize money", short(p.total), `${p.tournaments} paid tournaments${fn(p.source)}`]);
    if (c) figures.push(["Contract remaining", `${remaining.length} season${remaining.length === 1 ? "" : "s"}`,
      c.announced ? `Signed ${month(c.announced.slice(0, 7))}` : `Expires after ${c.endSeason}`]);
    if (hasSalary) figures.push(["Reported salary", `${short(s.pressLow).replace("M", "")}–${short(s.pressHigh)}`, "Per year; press estimates only"]);
    if (showScenario && o) figures.push(["Stake value, scenario", `<span id="fig-equity"></span>`, `<span id="fig-equity-c"></span>`]);
    if (figures.length < 4 && best) figures.push(["Best year", short(best.usd), `${best.year}`]);
    if (figures.length < 4 && worlds) figures.push(["World titles", String(worlds.count), e(worlds.years)]);

    app.innerHTML = `
    <div class="crumbs"><a href="./">Players</a><span>${e(player.league)}</span><span>${e(player.team)}</span></div>
    <div class="profile-head">
      <div>
        <h1>${e(player.handle)}</h1>
        <p class="who">${e(player.name)}${player.nativeName ? ` (${e(player.nativeName)})` : ""} · ${e(player.role)} · ${e(player.team)}</p>
        ${dek ? `<p class="dek">${dek}</p>` : ""}
      </div>
      <dl class="facts">
        ${born ? `<dt>Born</dt><dd>${born.text} (age ${born.age})</dd>` : ""}
        ${player.nationality ? `<dt>Nationality</dt><dd>${e(player.nationality)}</dd>` : ""}
        <dt>Club</dt><dd>${e(player.team)}, ${e(player.league)}</dd>
        ${c ? `<dt>Contract expires</dt><dd>End of ${c.endSeason} season${fn(...(c.sources || []))}</dd>` : ""}
        ${moved ? `<dt>Contract</dt><dd>With ${e(player.team)}; length not disclosed${fn(...(p0.sources || []))}</dd><dt>Previous contract</dt><dd>${e(p0.team)}, through ${p0.endSeason}</dd>` : ""}
        ${o ? `<dt>Ownership</dt><dd>c. ${o.stakePct}% of ${e(player.team)}<span class="q">reported</span>${fn(...(o.sources || []))}</dd>` : ""}
        ${hasSalary ? `<dt>Salary</dt><dd>${short(s.pressLow)}–${short(s.pressHigh)} a year<span class="q">unconfirmed</span></dd>` : ""}
      </dl>
    </div>

    <div class="figures" style="grid-template-columns:repeat(${Math.max(1, Math.min(4, figures.length))},1fr)">
      ${figures.slice(0, 4).map(([k, v, cap]) => `<div class="figure"><div class="k">${k}</div><div class="v">${v}</div><div class="c">${cap}</div></div>`).join("")}
    </div>

    <div class="layout">
      <div>
        ${byYear.length ? `<section>
          <h2>Prize money by year <span class="aside"><button class="linkish" id="toggle" aria-pressed="false">View as table</button></span></h2>
          <p class="lede">Share of team prize pools, ${byYear[0].year}–${byYear.at(-1).year}. Best year: ${best.year}, at ${usd(best.usd)}.${fn(p.source)}</p>
          <div id="chart-wrap">
            ${winYears.size ? `<div class="legend"><span><i style="background:var(--accent)"></i>World Championship won</span><span><i style="background:var(--muted-bar)"></i>Other years</span></div>` : ""}
            <div class="chart" id="chart"><div class="tooltip" id="tip"></div></div>
          </div>
          <div id="year-table" hidden></div>
        </section>` : ""}

        ${showScenario && remaining.length ? `<section>
          <h2>Scenario: contract${o ? " and equity" : ""}</h2>
          <p class="lede">Salary${o ? " and stake value are" : " is"} not public. Set the assumptions to see what they imply.</p>
          <div class="scenario">
            <div>
              <div class="input"><label for="sal">Annual salary <output id="sal-out"></output></label>
                <input id="sal" type="range" min="250000" max="12000000" step="250000" value="${m.salaryDefault || Math.round((s.pressLow + s.pressHigh) / 2)}">
                <div class="help">Press estimates range from ${short(s.pressLow)} to ${short(s.pressHigh)}.</div></div>
              ${o ? `<div class="input"><label for="val">${e(player.team)} valuation <output id="val-out"></output></label>
                <input id="val" type="range" min="50000000" max="500000000" step="10000000" value="${m.valuationDefault}">
                <div class="help">${e(player.team)} is privately held; no valuation is published.</div></div>
              <div class="input"><label for="stk">Ownership stake <output id="stk-out"></output></label>
                <input id="stk" type="range" min="0.5" max="10" step="0.1" value="${o.stakePct}">
                <div class="help">${e(o.stakeNote || "")}</div></div>` : ""}
            </div>
            <div>
              <table class="ledger">
                <thead><tr><th>Component</th><th class="num">Value</th></tr></thead>
                <tbody>
                  <tr><td>Salary, ${remaining[0]}–${remaining.at(-1)} season${remaining.length > 1 ? "s" : ""}</td><td class="num" id="r-contract"></td></tr>
                  ${o ? `<tr><td>Stake in ${e(player.team)}</td><td class="num" id="r-equity"></td></tr>` : ""}
                  ${p ? `<tr><td>Prize money to date</td><td class="num">${usd(p.total)}</td></tr>` : ""}
                  <tr class="total"><td>Total</td><td class="num" id="r-total"></td></tr>
                </tbody>
              </table>
              <p class="note">This excludes salary already paid, streaming, sponsorship, tax and spending. It is not an estimate of net worth.</p>
            </div>
          </div>
        </section>` : ""}

        ${p && p.top && p.top.length ? `<section>
          <h2>Largest prizes</h2>
          <table class="ledger">
            <thead><tr><th>Date</th><th>Event</th><th>Finish</th><th class="num">Share</th></tr></thead>
            <tbody>${p.top.map(r => `<tr><td>${month(r.date.slice(0, 7))}</td><td>${e(r.event)}</td><td>${e(r.place)}</td><td class="num">${usd(r.usd)}</td></tr>`).join("")}</tbody>
          </table>
        </section>` : ""}
      </div>

      <aside>
        ${player.honours && player.honours.length ? `<section>
          <h2>Honours</h2>
          <ul class="honours">${player.honours.map(h => `<li><b>${h.count}</b><span>${e(h.title)}<small>${e(h.years)}</small></span></li>`).join("")}</ul>
        </section>` : ""}
        ${s && (s.offers?.length || s.note) ? `<section>
          <h2>Pay on the record</h2>
          <ul class="plain">
            ${(s.offers || []).map(x => `<li>${e(x.text)}${fn(x.source)}</li>`).join("")}
            ${s.note ? `<li>${e(s.note)}</li>` : ""}
          </ul>
        </section>` : ""}
        ${player.timeline && player.timeline.length ? `<section>
          <h2>Career</h2>
          <ul class="plain timeline">${player.timeline.map(t => `<li><time>${month(t.date)}</time><span>${e(t.text)}</span></li>`).join("")}</ul>
        </section>` : ""}
        <section>
          <h2>Sources</h2>
          <ol class="sources">${srcKeys.map(k => `<li id="src-${e(k)}"><a href="${e(player.sources[k].url)}" target="_blank" rel="noopener">${e(player.sources[k].label)}</a></li>`).join("")}</ol>
        </section>
        <section class="rights">
          <h2>About this profile</h2>
          <p>Last reviewed ${longDate(player.asOf)}. Built from public sources only.</p>
          <p>Something wrong, or are you ${e(player.handle)}? <a href="privacy.html#requests">Request a correction or removal</a>.</p>
        </section>
      </aside>
    </div>`;

    if (byYear.length) drawChart(byYear, winYears, best, p);
    if (showScenario && remaining.length) wireScenario(remaining, p, !!o);
  }

  function niceStep(max) {
    const raw = max / 4, pow = 10 ** Math.floor(Math.log10(raw));
    return [1, 2, 2.5, 5, 10].map(f => f * pow).find(st => st >= raw);
  }

  function drawChart(data, winYears, best, p) {
    const W = 760, H = 260, pad = { t: 24, r: 0, b: 26, l: 48 };
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const step = niceStep(best.usd || 1), max = Math.ceil((best.usd * 1.08) / step) * step;
    const ticks = []; for (let t = 0; t <= max + 1; t += step) ticks.push(t);
    const band = iw / data.length, bw = Math.min(30, band * 0.6);
    const y = v => pad.t + ih - (v / max) * ih;
    const bar = (x, top, w) => { const b = pad.t + ih, r = Math.min(2, b - top);
      return `M${x},${b}V${top + r}Q${x},${top} ${x + r},${top}H${x + w - r}Q${x + w},${top} ${x + w},${top + r}V${b}Z`; };
    const tickLabel = t => t === 0 ? "0" : t >= 1e6 ? "$" + t / 1e6 + "M" : "$" + t / 1000 + "K";

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Prize money by year, ${data[0].year} to ${data.at(-1).year}. Best year ${best.year} at ${usd(best.usd)}.">`;
    ticks.forEach(t => {
      svg += `<line class="${t ? "gridline" : "baseline"}" x1="${pad.l}" x2="${W - pad.r}" y1="${y(t)}" y2="${y(t)}"/>`;
      svg += `<text x="0" y="${y(t) + 4}">${tickLabel(t)}</text>`;
    });
    data.forEach((d, i) => {
      const x = pad.l + i * band + (band - bw) / 2, top = y(d.usd);
      svg += `<path class="bar${winYears.has(d.year) ? " win" : ""}" data-i="${i}" d="${bar(x, top, bw)}"/>`;
      if (d === best) svg += `<text class="val" x="${x + bw / 2}" y="${top - 7}" text-anchor="middle">${short(d.usd)}</text>`;
      if (band > 46 || i % 2 === 0) svg += `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${band > 46 ? d.year : "’" + String(d.year).slice(2)}</text>`;
      svg += `<rect class="hit" data-i="${i}" x="${pad.l + i * band}" y="${pad.t}" width="${band}" height="${ih}"/>`;
    });
    svg += `</svg>`;
    const chart = document.getElementById("chart");
    chart.insertAdjacentHTML("beforeend", svg);

    const tip = document.getElementById("tip");
    chart.querySelectorAll(".hit").forEach(h => {
      const i = +h.dataset.i, d = data[i], el = chart.querySelector(`.bar[data-i="${i}"]`);
      h.addEventListener("mouseenter", () => {
        el.classList.add("on");
        tip.innerHTML = `<span>${d.year}${winYears.has(d.year) ? ", world champion" : ""}</span><strong>${usd(d.usd)}</strong><span>${d.events} paid event${d.events === 1 ? "" : "s"}</span>`;
        const cr = chart.getBoundingClientRect(), br = el.getBoundingClientRect();
        tip.style.left = Math.min(cr.width - 160, Math.max(0, br.left - cr.left + br.width / 2 - 60)) + "px";
        tip.style.top = Math.max(0, br.top - cr.top - 72) + "px";
        tip.classList.add("show");
      });
      h.addEventListener("mouseleave", () => { el.classList.remove("on"); tip.classList.remove("show"); });
    });

    const yt = document.getElementById("year-table");
    yt.innerHTML = `<table class="ledger"><thead><tr><th>Year</th><th>Worlds</th><th class="num">Paid events</th><th class="num">Prize money</th></tr></thead><tbody>
      ${data.map(d => `<tr><td>${d.year}</td><td>${winYears.has(d.year) ? "Won" : ""}</td><td class="num">${d.events}</td><td class="num">${usd(d.usd)}</td></tr>`).join("")}
      <tr class="total"><td>Total</td><td></td><td class="num">${p.tournaments}</td><td class="num">${usd(p.total)}</td></tr></tbody></table>`;
    const tg = document.getElementById("toggle");
    tg.addEventListener("click", () => {
      const table = tg.getAttribute("aria-pressed") === "false";
      tg.setAttribute("aria-pressed", table);
      tg.textContent = table ? "View as chart" : "View as table";
      document.getElementById("chart-wrap").hidden = table; yt.hidden = !table;
    });
  }

  function wireScenario(remaining, p, hasStake) {
    const $ = (x) => document.getElementById(x);
    const set = (x, t) => { const el = $(x); if (el) el.textContent = t; };
    const inputs = ["sal", "val", "stk"].map($).filter(Boolean);
    function recompute() {
      const salary = +$("sal").value, contract = salary * remaining.length;
      let equity = 0;
      set("sal-out", short(salary));
      set("r-contract", usd(contract));
      if (hasStake) {
        const valuation = +$("val").value, stake = +$("stk").value;
        equity = valuation * stake / 100;
        set("val-out", short(valuation));
        set("stk-out", stake.toFixed(1) + "%");
        set("r-equity", usd(equity));
        set("fig-equity", short(equity));
        set("fig-equity-c", `${stake.toFixed(1)}% at a ${short(valuation)} valuation`);
      }
      set("r-total", usd(contract + equity + (p ? p.total : 0)));
    }
    inputs.forEach(el => el.addEventListener("input", recompute));
    recompute();
  }
})();
