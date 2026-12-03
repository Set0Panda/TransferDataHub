// Players directory: index.html
(function () {
  const { esc: e, short, loadAll, worldsHonour } = window.TDH;
  const $ = (id) => document.getElementById(id);
  const ROLE_ORDER = ["Top", "Jungle", "Mid", "Bot", "ADC", "Support"];
  let players = [];

  loadAll().then(list => {
    players = list.map(p => ({
      ...p,
      _prize: p.prize ? p.prize.total : 0,
      _contract: p.contract && (!p.contract.team || p.contract.team === p.team) ? p.contract.endSeason : null,
      _worlds: (worldsHonour(p) || { count: 0 }).count,
      _search: [p.handle, p.name, p.nativeName, p.team].join(" ").toLowerCase()
    }));
    fillSelect("league", [...new Set(players.map(p => p.league))].sort());
    fillSelect("role", [...new Set(players.map(p => p.role))].sort((a, b) => ROLE_ORDER.indexOf(a) - ROLE_ORDER.indexOf(b)));
    readUrl();
    draw();
  }).catch(() => {
    $("rows").innerHTML = `<tr><td colspan="7" class="muted">The player list could not be loaded. Please try again later.</td></tr>`;
  });

  function fillSelect(id, values) {
    $(id).insertAdjacentHTML("beforeend", values.map(v => `<option>${e(v)}</option>`).join(""));
  }

  // keep filters in the URL so a filtered view can be shared
  function readUrl() {
    const u = new URLSearchParams(location.search);
    ["q", "league", "role", "sort"].forEach(k => { if (u.get(k)) $(k).value = u.get(k); });
  }
  function writeUrl() {
    const u = new URLSearchParams();
    ["q", "league", "role", "sort"].forEach(k => { const v = $(k).value; if (v && !(k === "sort" && v === "prize")) u.set(k, v); });
    history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
  }

  function draw() {
    const q = $("q").value.trim().toLowerCase(), league = $("league").value, role = $("role").value, sort = $("sort").value;
    const rows = players
      .filter(p => (!q || p._search.includes(q)) && (!league || p.league === league) && (!role || p.role === role))
      .sort((a, b) => sort === "handle" ? a.handle.localeCompare(b.handle)
        : sort === "contract" ? (a._contract ?? 9999) - (b._contract ?? 9999) || b._prize - a._prize
        : b._prize - a._prize);

    $("rows").innerHTML = rows.map(p => `
      <tr>
        <td><a class="player-link" href="player.html?p=${e(p.id)}">${e(p.handle)}</a><small>${e(p.name)}</small></td>
        <td>${e(p.team)}<small>${e(p.league)}</small></td>
        <td>${e(p.role)}</td>
        <td>${e(p.nationality || "")}</td>
        <td class="num">${p._contract ?? "–"}</td>
        <td class="num">${p._worlds || "–"}</td>
        <td class="num">${p._prize ? short(p._prize) : "–"}</td>
      </tr>`).join("");
    $("empty").hidden = rows.length > 0;
    $("count").textContent = `${players.length} player${players.length === 1 ? "" : "s"}`;
    writeUrl();
  }

  ["q", "league", "role", "sort"].forEach(id => $(id).addEventListener("input", draw));
})();
