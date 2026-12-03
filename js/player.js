// Player profile page: player.html?p=<id>
(function () {
  const T = window.TDH, { esc: e, usd, short, month, longDate } = T;
  const id = T.safeId(new URLSearchParams(location.search).get("p") || "faker");
  const app = document.getElementById("app");

  T.loadPlayer(id).then(render).catch(() => render(null));

  function render(player) {
    if (!player) {
      app.innerHTML = `<p style="margin:40px 0">No profile for “${e(id)}” yet. <a href="./">Browse all players</a>.</p>`;
      return;
    }

    const srcKeys = Object.keys(player.sources || {});
    const fn = (...ids) => ids.filter(k => srcKeys.includes(k))
      .map(k => `<sup class="fn"><a href="#src-${e(k)}">${srcKeys.indexOf(k) + 1}</a></sup>`).join("");
    const yr = new Date(player.asOf).getFullYear();
    const eu = player.jurisdiction === "EU";
    const team = T.team(player.team);

    const k = T.contract(player), c = k.c, o = player.ownership, s = player.salary, p = player.prize;
    const hasSalary = !!(s && s.pressLow && s.pressHigh);
    // Scenario modelling of a named person's pay is profiling under GDPR: off for EU players.
    const showScenario = !eu && hasSalary;
    const m = Object.assign({ valuationDefault: 200000000 }, player.model || {});
    const remaining = c && !k.expired ? Array.from({ length: Math.max(0, c.endSeason - yr) }, (_, i) => yr + 1 + i) : [];
    const worlds = T.worldsHonour(player);
    const winYears = new Set(worlds ? String(worlds.years).split(",").map(y => +y.trim()) : []);
    const byYear = (p && p.byYear) || [];
    const best = byYear.reduce((a, b) => (!a || b.usd > a.usd ? b : a), null);
    const born = player.born ? T.age(player.born, player.asOf) : null;
    const move = T.transferFor(player.id);
    const statusTag = (st) => st === "verified" ? `<span class="tag ok">Confirmed</span>` : `<span class="tag rep">Reported</span>`;

    document.getElementById("updated").textContent = "Reviewed " + longDate(player.asOf);
    document.title = `${player.handle} · ${team.short} · TransferDataHub`;

    // contract block in the header
    let cVal = "–", cSub = "";
    if (k.moved) { cVal = "New deal"; cSub = `Length not disclosed${fn(...(k.prev.sources || []))}`; }
    else if (k.expired) { cVal = "Expired"; cSub = `Ended after ${c.endSeason}; no renewal found ${statusTag(c.status)}${fn(...(c.sources || []))}`; }
    else if (c) {
      cVal = `Until ${c.endSeason}`;
      cSub = `${remaining.length} season${remaining.length === 1 ? "" : "s"} left${c.announced ? ` · signed ${month(c.announced.slice(0, 7))}` : ""} ${statusTag(c.status)}${fn(...(c.sources || []))}`;
    }

    app.innerHTML = `
    <div class="crumbs"><a href="./?league=${encodeURIComponent(player.league)}">${e(player.league)}</a><a href="./?team=${encodeURIComponent(player.team)}">${e(player.team)}</a><span>${e(player.handle)}</span></div>
    <div class="p-head" style="--c:${e(team.color)}">
      <div>
        <h1>${e(player.handle)}</h1>
        <div class="p-meta">
          <span class="real">${e(player.name)}${player.nativeName ? ` <span class="muted">${e(player.nativeName)}</span>` : ""}</span>
          ${T.chip(player.team, true)}
          <span>${e(player.role)}</span>
          ${born ? `<span>Age ${born.age}</span>` : ""}
          ${player.nationality ? `<span>${e(player.nationality)}</span>` : ""}
        </div>
      </div>
      <div class="p-contract">
        <div class="lbl">Contract</div>
        <div class="val${k.final ? " final" : ""}">${cVal}</div>
        <div class="sub">${cSub}</div>
      </div>
    </div>

    ${move ? `<div class="notice">
      <b>${move.type === "re-sign" ? "Re-signed" : "Moving"} for ${(window.TDH_WINDOW || {}).season || yr + 1}</b>
      ${move.type === "re-sign" ? T.chip(move.to, true) : `${T.chip(move.from, true)}<span class="arrow">→</span>${T.chip(move.to, true)}`}
      <span class="muted">${e(move.length)}</span>
      ${statusTag(move.status)}
      <span class="src">${move.sources.map(x => `<a href="${e(x.url)}" target="_blank" rel="noopener">${e(x.label)}</a>`).join(", ")}</span>
    </div>` : ""}

    <div class="layout">
      <div>
        ${byYear.length ? `
        <div class="sec-head"><h2>Prize money</h2>
          <span class="meta">${usd(p.total)} career · ${p.tournaments} paid events${fn(p.source)}</span>
          <span class="right"><button class="linkish" id="toggle" aria-pressed="false">Table</button></span></div>
        <div id="chart-wrap">
          ${winYears.size ? `<div class="legend"><span><i style="background:var(--accent)"></i>Won Worlds</span><span><i style="background:var(--bar)"></i>Other years</span></div>` : ""}
          <div class="chart" id="chart"><div class="tooltip" id="tip"></div></div>
        </div>
        <div id="year-table" hidden></div>` : ""}

        ${showScenario && remaining.length ? `
        <div class="sec-head"><h2>Pay scenario</h2><span class="meta">Salary${o ? " and stake value are" : " is"} not public; adjust the assumptions</span></div>
        <div class="scenario">
          <div>
            <div class="input"><label for="sal">Annual salary <output id="sal-out"></output></label>
              <input id="sal" type="range" min="250000" max="12000000" step="250000" value="${m.salaryDefault || Math.round((s.pressLow + s.pressHigh) / 2)}">
              <div class="help">Press estimates: ${short(s.pressLow)} to ${short(s.pressHigh)} a year.</div></div>
            ${o ? `<div class="input"><label for="val">${e(team.short)} valuation <output id="val-out"></output></label>
              <input id="val" type="range" min="50000000" max="500000000" step="10000000" value="${m.valuationDefault}">
              <div class="help">${e(player.team)} is privately held; no valuation is published.</div></div>
            <div class="input"><label for="stk">Ownership stake <output id="stk-out"></output></label>
              <input id="stk" type="range" min="0.5" max="10" step="0.1" value="${o.stakePct}">
              <div class="help">${e(o.stakeNote || "")}</div></div>` : ""}
          </div>
          <div>
            <table class="grid compact">
              <tbody>
                <tr><td>Salary, ${remaining[0]}–${remaining.at(-1)}</td><td class="num" id="r-contract"></td></tr>
                ${o ? `<tr><td>Stake in ${e(team.short)}</td><td class="num" id="r-equity"></td></tr>` : ""}
                ${p ? `<tr><td>Prize money to date</td><td class="num">${usd(p.total)}</td></tr>` : ""}
                <tr class="total"><td>Total</td><td class="num" id="r-total"></td></tr>
              </tbody>
            </table>
            <p class="note">Excludes salary already paid, streaming, sponsorship, tax and spending. Not an estimate of net worth.</p>
          </div>
        </div>` : ""}

        ${p && p.top && p.top.length ? `
        <div class="sec-head"><h2>Largest prizes</h2></div>
        <table class="grid compact">
          <thead><tr><th>Date</th><th>Event</th><th>Finish</th><th class="num">Share</th></tr></thead>
          <tbody>${p.top.map(r => `<tr><td class="muted">${month(r.date.slice(0, 7))}</td><td>${e(r.event)}</td><td>${e(r.place)}</td><td class="num">${usd(r.usd)}</td></tr>`).join("")}</tbody>
        </table>` : ""}

        ${player.timeline && player.timeline.length ? `
        <div class="sec-head"><h2>Career</h2></div>
        <table class="grid compact">
          <tbody>${player.timeline.map(t => `<tr><td class="muted" style="width:96px">${month(t.date)}</td><td>${e(t.text)}</td></tr>`).join("")}</tbody>
        </table>` : ""}
      </div>

      <aside class="side">
        <div class="sec-head"><h2>Details</h2></div>
        <dl>
          ${born ? `<dt>Born</dt><dd>${born.text}</dd>` : ""}
          ${player.nationality ? `<dt>Nationality</dt><dd>${e(player.nationality)}</dd>` : ""}
          <dt>Team</dt><dd>${e(player.team)}</dd>
          <dt>League</dt><dd>${e(player.league)}</dd>
          ${k.moved ? `<dt>Previous contract</dt><dd>${e(k.prev.team)}, to ${k.prev.endSeason}</dd>` : ""}
          ${o ? `<dt>Ownership</dt><dd>c. ${o.stakePct}% of ${e(team.short)} <span class="tag rep">Reported</span>${fn(...(o.sources || []))}</dd>` : ""}
          ${hasSalary ? `<dt>Salary</dt><dd>${short(s.pressLow)}–${short(s.pressHigh)}/yr <span class="tag rep">Reported</span></dd>` : ""}
        </dl>

        ${player.honours && player.honours.length ? `
        <div class="sec-head"><h2>Honours</h2></div>
        <table class="grid compact"><tbody>
          ${player.honours.map(h => `<tr><td style="width:28px"><b>${h.count}×</b></td><td>${e(h.title)}<div class="muted" style="font-size:12px">${e(h.years)}</div></td></tr>`).join("")}
        </tbody></table>` : ""}

        ${s && (s.offers?.length || s.note) ? `
        <div class="sec-head"><h2>Pay on the record</h2></div>
        <ul class="list">
          ${(s.offers || []).map(x => `<li>${e(x.text)}${fn(x.source)}</li>`).join("")}
          ${s.note ? `<li>${e(s.note)}</li>` : ""}
        </ul>` : ""}

        ${c && c.note ? `<div class="sec-head"><h2>Contract notes</h2></div><p>${e(c.note)}</p>` : ""}
        ${k.moved && k.prev.note ? `<div class="sec-head"><h2>Contract notes</h2></div><p>${e(k.prev.note)}</p>` : ""}

        <div class="sec-head"><h2>Sources</h2></div>
        <ol class="sources">${srcKeys.map(x => `<li id="src-${e(x)}"><a href="${e(player.sources[x].url)}" target="_blank" rel="noopener">${e(player.sources[x].label)}</a></li>`).join("")}</ol>

        <div class="sec-head"><h2>About this profile</h2></div>
        <p>Reviewed ${longDate(player.asOf)} from public sources only.
          Are you ${e(player.handle)}, or is something wrong? <a href="privacy.html#requests">Request a correction or removal</a>.</p>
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
    const W = 760, H = 240, pad = { t: 22, r: 0, b: 26, l: 48 };
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const step = niceStep(best.usd || 1), max = Math.ceil((best.usd * 1.08) / step) * step;
    const ticks = []; for (let t = 0; t <= max + 1; t += step) ticks.push(t);
    const band = iw / data.length, bw = Math.min(28, band * 0.6);
    const y = v => pad.t + ih - (v / max) * ih;
    const bar = (x, top, w) => { const b = pad.t + ih, r = Math.min(3, b - top);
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
        tip.innerHTML = `<span>${d.year}${winYears.has(d.year) ? " · world champion" : ""}</span><strong>${usd(d.usd)}</strong><span>${d.events} paid event${d.events === 1 ? "" : "s"}</span>`;
        const cr = chart.getBoundingClientRect(), br = el.getBoundingClientRect();
        tip.style.left = Math.min(cr.width - 160, Math.max(0, br.left - cr.left + br.width / 2 - 60)) + "px";
        tip.style.top = Math.max(0, br.top - cr.top - 70) + "px";
        tip.classList.add("show");
      });
      h.addEventListener("mouseleave", () => { el.classList.remove("on"); tip.classList.remove("show"); });
    });

    const yt = document.getElementById("year-table");
    yt.innerHTML = `<table class="grid compact"><thead><tr><th>Year</th><th>Worlds</th><th class="num">Paid events</th><th class="num">Prize money</th></tr></thead><tbody>
      ${data.map(d => `<tr><td>${d.year}</td><td>${winYears.has(d.year) ? "Won" : ""}</td><td class="num">${d.events}</td><td class="num">${usd(d.usd)}</td></tr>`).join("")}
      <tr class="total"><td>Total</td><td></td><td class="num">${p.tournaments}</td><td class="num">${usd(p.total)}</td></tr></tbody></table>`;
    const tg = document.getElementById("toggle");
    tg.addEventListener("click", () => {
      const table = tg.getAttribute("aria-pressed") === "false";
      tg.setAttribute("aria-pressed", table);
      tg.textContent = table ? "Chart" : "Table";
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
      }
      set("r-total", usd(contract + equity + (p ? p.total : 0)));
    }
    inputs.forEach(el => el.addEventListener("input", recompute));
    recompute();
  }
})();
