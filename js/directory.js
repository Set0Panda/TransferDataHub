// Homepage: transfer window feed + players table.
(function () {
  const T = window.TDH, e = T.esc;
  const $ = (id) => document.getElementById(id);
  const ROLE_ORDER = ["Top", "Jungle", "Mid", "Bot", "Support"];
  const state = { league: "", team: "", role: "", q: "", sort: "prize", dir: -1 };
  let players = [], byId = {}, sparkFrom = 2013, sparkTo = 2026;

  T.loadAll().then(list => {
    players = list.map(p => ({
      ...p,
      _prize: p.prize ? p.prize.total : 0,
      _contract: T.contract(p).sort,
      _worlds: (T.worldsHonour(p) || { count: 0 }).count,
      _age: p.born ? T.age(p.born, p.asOf).n : 999,
      _search: [p.handle, p.name, p.nativeName, p.team, T.team(p.team).short].join(" ").toLowerCase()
    }));
    byId = Object.fromEntries(players.map(p => [p.id, p]));
    const years = players.flatMap(p => (p.prize?.byYear || []).map(d => d.year));
    if (years.length) { sparkFrom = Math.min(...years); sparkTo = Math.max(...years); }
    const asOf = players.map(p => p.asOf).sort().at(-1);
    if (asOf) $("updated").textContent = "Updated " + T.longDate(asOf);
    buildFilters();
    readUrl();
    drawMoves();
    draw();
  }).catch(() => {
    $("rows").innerHTML = `<tr><td colspan="9" class="empty">The player list could not be loaded. Please try again later.</td></tr>`;
    $("moves").tBodies[0].innerHTML = "";
  });

  // ---------- transfer window ----------
  function drawMoves() {
    const w = window.TDH_WINDOW || { label: "Transfer window" };
    const moves = (window.TDH_TRANSFERS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    $("window-title").textContent = w.label.replace(/^./, c => c.toUpperCase());
    const confirmed = moves.filter(m => m.status === "verified").length;
    const leagues = [...new Set(moves.map(m => byId[m.player]?.league).filter(Boolean))].join(", ");
    $("window-meta").textContent = `${leagues ? leagues + " · " : ""}${moves.length} moves · ${confirmed} confirmed by clubs`;
    $("moves").tBodies[0].innerHTML = moves.map(m => {
      const p = byId[m.player];
      const name = p ? `<a href="player.html?p=${e(p.id)}">${e(p.handle)}</a><span class="real">${e(p.role)}</span>` : e(m.player);
      const move = m.type === "re-sign"
        ? `<span class="muted">Re-signed with</span> ${T.chip(m.to, true)}`
        : `${T.chip(m.from, true)}<span class="arrow">→</span>${T.chip(m.to, true)}`;
      const tag = m.status === "verified" ? `<span class="tag ok">Confirmed</span>` : `<span class="tag rep" title="${e(m.note || "Press reports or roster trackers; not yet confirmed by the club")}">Reported</span>`;
      return `<tr>
        <td class="muted">${T.day(m.date)}</td>
        <td class="player">${name}</td>
        <td>${move}</td>
        <td class="hide-sm">${e(m.length)}</td>
        <td>${tag}</td>
        <td class="hide-sm src">${m.sources.map(s => `<a href="${e(s.url)}" target="_blank" rel="noopener">${e(s.label)}</a>`).join(", ")}</td>
      </tr>`;
    }).join("") || `<tr><td colspan="6" class="empty">No moves recorded yet.</td></tr>`;
  }

  // ---------- filters ----------
  const LEAGUE_ORDER = ["LCK", "LPL", "LEC", "LTA", "LCP"];
  function buildTeams() {
    const teams = [...new Set(players.filter(p => !state.league || p.league === state.league).map(p => p.team))]
      .sort((a, b) => T.team(a).short.localeCompare(T.team(b).short));
    $("teams").innerHTML = [`<button data-team="" aria-pressed="true">All teams</button>`]
      .concat(teams.map(t => `<button data-team="${e(t)}" aria-pressed="false" title="${e(t)}" style="--c:${e(T.team(t).color)}"><i></i>${e(T.team(t).short)}</button>`)).join("");
  }
  function buildFilters() {
    const leagues = [...new Set(players.map(p => p.league))].sort((a, b) => (LEAGUE_ORDER.indexOf(a) + 99) % 99 - (LEAGUE_ORDER.indexOf(b) + 99) % 99);
    $("leagues").innerHTML = [`<button data-league="" aria-pressed="true">All leagues</button>`]
      .concat(leagues.map(l => `<button data-league="${e(l)}" aria-pressed="false">${e(l)}</button>`)).join("");
    $("leagues").addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return;
      state.league = b.dataset.league;
      if (state.team && !players.some(p => p.team === state.team && (!state.league || p.league === state.league))) state.team = "";
      buildTeams(); draw();
    });
    buildTeams();
    $("teams").addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return;
      state.team = b.dataset.team; draw();
    });
    const roles = [...new Set(players.map(p => p.role))].sort((a, b) => ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b));
    $("role").insertAdjacentHTML("beforeend", roles.map(r => `<option>${e(r)}</option>`).join(""));
    $("role").addEventListener("input", () => { state.role = $("role").value; draw(); });
    $("q").addEventListener("input", () => { state.q = $("q").value.trim().toLowerCase(); draw(); });
    document.querySelectorAll("#players th[data-sort] button").forEach(b => b.addEventListener("click", () => {
      const key = b.parentElement.dataset.sort;
      if (state.sort === key) state.dir *= -1;
      else { state.sort = key; state.dir = ["handle", "role", "age", "contract"].includes(key) ? 1 : -1; }
      draw();
    }));
  }

  function readUrl() {
    const u = new URLSearchParams(location.search);
    if (u.get("league")) { state.league = u.get("league"); buildTeams(); }
    if (u.get("team")) state.team = u.get("team");
    if (u.get("role")) state.role = $("role").value = u.get("role");
    if (u.get("q")) { $("q").value = u.get("q"); state.q = u.get("q").toLowerCase(); }
    if (u.get("sort")) { state.sort = u.get("sort"); state.dir = u.get("dir") === "asc" ? 1 : -1; }
  }
  function writeUrl() {
    const u = new URLSearchParams();
    if (state.league) u.set("league", state.league);
    if (state.team) u.set("team", state.team);
    if (state.role) u.set("role", state.role);
    if (state.q) u.set("q", state.q);
    if (state.sort !== "prize" || state.dir !== -1) { u.set("sort", state.sort); u.set("dir", state.dir === 1 ? "asc" : "desc"); }
    history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
  }

  // ---------- players table ----------
  const KEY = { handle: p => p.handle.toLowerCase(), role: p => ROLE_ORDER.indexOf(p.role), age: p => p._age,
    contract: p => p._contract, worlds: p => p._worlds, prize: p => p._prize };

  function draw() {
    document.querySelectorAll("#leagues button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.league === state.league)));
    document.querySelectorAll("#teams button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.team === state.team)));
    document.querySelectorAll("#players th[data-sort]").forEach(th => {
      if (th.dataset.sort === state.sort) th.setAttribute("aria-sort", state.dir === 1 ? "ascending" : "descending");
      else th.removeAttribute("aria-sort");
    });
    const k = KEY[state.sort] || KEY.prize;
    const rows = players
      .filter(p => (!state.league || p.league === state.league) && (!state.team || p.team === state.team) && (!state.role || p.role === state.role) && (!state.q || p._search.includes(state.q)))
      .sort((a, b) => { const x = k(a), y = k(b); return (x < y ? -1 : x > y ? 1 : 0) * state.dir || b._prize - a._prize; });

    $("rows").innerHTML = rows.map(p => `
      <tr>
        <td class="player"><a href="player.html?p=${e(p.id)}">${e(p.handle)}</a><span class="real">${e(p.name)}</span></td>
        <td>${T.chip(p.team)}</td>
        <td>${e(p.role)}</td>
        <td class="num hide-sm">${p.born ? T.age(p.born, p.asOf).age : "–"}</td>
        <td class="hide-sm muted">${e(T.country(p.nationality))}</td>
        <td class="num">${T.contractCell(p)}</td>
        <td class="num">${p._worlds || '<span class="muted">–</span>'}</td>
        <td class="hide-sm">${T.spark(p.prize?.byYear, sparkFrom, sparkTo)}</td>
        <td class="num"><b>${p._prize ? T.short(p._prize) : "–"}</b></td>
      </tr>`).join("") || `<tr><td colspan="9" class="empty">No players match those filters.</td></tr>`;
    $("count").textContent = rows.length === players.length ? `${players.length} players` : `${rows.length} of ${players.length} players`;
    writeUrl();
  }
})();
