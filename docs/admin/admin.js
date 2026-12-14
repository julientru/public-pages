/* The private stats page of the whole site (www.julientruchot.com/admin/). Not linked from anywhere.
   Every game of the site shares one Supabase project; this page reads it through the functions in
   kids-games' supabase/update-12-site-stats.sql. Sign-in: the password (checked by the database) and a
   Cloudflare Turnstile check, always. The session token is kept in this browser tab only. */
(function () {
  // The Supabase project (the same public URL and publishable key as the games' config) and the Turnstile site key
  // (public too; the same one as the games' sign-up check). The secret key is only in Supabase Vault.
  const CONFIG = {
    url: 'https://evwcfqrhrfvaovboevto.supabase.co',
    key: 'sb_publishable_gfw0jfYXsgoG7uCF5edgMg_Wui6a95e',
    turnstileSiteKey: '0x4AAAAAAGudOFf4Qu3SPj06',
  };
  const URL0 = CONFIG.url.replace(/\/+$/, ''), KEY = CONFIG.key;
  // (tests set their own key in localStorage: the key is public, only the database's check counts)
  const SITE_KEY = CONFIG.turnstileSiteKey || (function () { try { return localStorage.getItem('jt-stats-sitekey') || ''; } catch (e) { return ''; } })();
  const K_SESSION = 'jt-stats-session', K_PICK = 'jt-stats-pick';
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nf = new Intl.NumberFormat();
  const num = n => (n == null ? '–' : nf.format(n));
  const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();

  /* ---------------- Names ---------------- */
  const APPS = { kids: '🧒 Kids Games', 'army-city': '🏙️ Army Rush City', pirates: '🏴‍☠️ Plunder or Sink' };
  const MODES = { solo: 'Single player', ocean: 'True Ocean' };
  const KIDS = { tetris: '🎉 Block Party', jump: '🐸 Jumpy Frog', memory: '🃏 Memory Match', lights: '💡 Lights Out', slide: '🧩 Slide Puzzle',
    sudoku: '🍎 Picture Sudoku', simon: '🎵 Copy Me', hanoi: '🗼 Tower Move', pattern: "🔁 What's Next?", maze: '🐭 Mouse Maze', odd: '🔍 Odd One Out',
    flood: '🌊 Color Flood', tictactoe: '❌ Tic-Tac-Toe', army: '🪖 Army Rush', army3d: '🪖 Army Rush 3D', armyfps: '🪖 Army Rush FPS',
    ferries: '⛴️ Hong Kong Ferries', tables: '🥚 Times Table Eggs', wobbly: '🦒 Wobbly Tower', candy: '🍭 Candy Shop', clock: '⏰ Kitten Clock',
    spell: '✏️ Spell the Time', calendar: '📅 Calendar Cat', bricks: '🧱 Legoworld', bruno: '🤪 Bruno Délire', math: '🚀 Math Rocket',
    snap: '⚡ Snap Match', apples: '🍎 Apple Grab', connect4: '🔴 Four in a Row', race: '🏁 Maths Race', deepsea: '🤿 Deep Sea Adventure' };
  const gameName = g => APPS[g] && g !== 'kids' ? APPS[g] : KIDS[g] || g;
  const splitName = k => APPS[k] || MODES[k] || 'Players';
  // fixed colours by what a series is, never by its rank
  const COLOUR = { kids: 'c1', 'army-city': 'c2', pirates: 'c3', solo: 'c1', ocean: 'c2', all: 'c1' };
  const colourVar = k => 'var(--s' + (COLOUR[k] || 'c1').slice(1) + ')';
  const dot = k => `<i class="dot ${COLOUR[k] || 'c1'}"></i>`;

  async function rpc(name, args) {
    const h = { apikey: KEY, 'Content-Type': 'application/json' };
    if (KEY.startsWith('eyJ')) h.Authorization = 'Bearer ' + KEY;
    const res = await fetch(URL0 + '/rest/v1/rpc/' + name, { method: 'POST', headers: h, body: JSON.stringify(args) });
    if (!res.ok) throw new Error('Supabase answered ' + res.status + (res.status === 404 ? ' (has kids-games supabase/update-12-site-stats.sql been run?)' : ''));
    return res.json();
  }

  /* ---------------- Sign in ---------------- */
  let cfToken = '', cfId = null;
  const ERR = {
    locked: 'Too many failed tries. Wait 15 minutes.',
    captcha_off: 'The Turnstile secret is not saved in Supabase Vault yet (name: turnstile_secret), so this page stays closed.',
    captcha: 'The human check failed. Try again.',
    no_password: 'No password is set yet: run site_admin_set_password in the Supabase SQL Editor.',
    wrong: 'Wrong password.',
  };
  function loadTurnstile() {
    return new Promise((ok, ko) => {
      if (window.turnstile) return ok(window.turnstile);
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
      s.onload = () => (window.turnstile ? ok(window.turnstile) : ko(new Error('turnstile')));
      s.onerror = () => ko(new Error('turnstile'));
      document.head.appendChild(s);
    });
  }
  function resetCaptcha() { cfToken = ''; $('#go').disabled = true; try { if (cfId !== null) window.turnstile.reset(cfId); } catch (e) { /* gone */ } }
  async function showLogin(msg) {
    $('#dash').hidden = true; $('#login').hidden = false; $('#err').textContent = msg || '';
    if (!SITE_KEY) { $('#err').textContent = 'No Turnstile site key in admin.js (turnstileSiteKey), so this page stays closed.'; return; }
    if (cfId !== null) { resetCaptcha(); return; }
    try {
      const ts = await loadTurnstile();
      cfId = ts.render('#cf', {
        sitekey: SITE_KEY, action: 'stats', theme: 'dark', appearance: 'always',
        callback: t => { cfToken = t; $('#go').disabled = false; },
        'expired-callback': () => resetCaptcha(),
        'error-callback': () => { $('#err').textContent = 'The human check could not load. Reload the page.'; },
      });
    } catch (e) { $('#err').textContent = 'The human check (Cloudflare Turnstile) could not load. Check the connection and reload.'; }
  }
  $('#login').addEventListener('submit', async e => {
    e.preventDefault(); if (!cfToken) return;
    $('#go').disabled = true; $('#err').textContent = '';
    try {
      const out = await rpc('site_admin_log_in', { p_password: $('#pw').value, p_captcha: cfToken });
      if (out.error) { $('#err').textContent = ERR[out.error] || 'Something went wrong.'; resetCaptcha(); return; }
      sessionStorage.setItem(K_SESSION, out.token); $('#pw').value = ''; load();
    } catch (err) { $('#err').textContent = err.message; resetCaptcha(); }
  });
  $('#out').onclick = () => {
    const t = sessionStorage.getItem(K_SESSION); sessionStorage.removeItem(K_SESSION);
    if (t) rpc('site_admin_log_out', { p_session: t }).catch(() => {});
    data = null; showLogin('Signed out.');
  };
  $('#refresh').onclick = () => load();

  /* ---------------- Data ---------------- */
  let data = null, sortKey = 'last_seen', sortDir = -1;
  let pick = sessionStorage.getItem(K_PICK) || 'all';
  $('#pick').onchange = () => { pick = $('#pick').value; sessionStorage.setItem(K_PICK, pick); load(); };
  async function load() {
    const t = sessionStorage.getItem(K_SESSION); if (!t) return showLogin();
    let out;
    try { out = await rpc('site_admin_stats', { p_session: t, p_filter: pick, p_tz: TZ }); }
    catch (e) { $('#upd').textContent = 'Could not refresh: ' + e.message; return; }
    if (out.error) { sessionStorage.removeItem(K_SESSION); return showLogin('Session ended. Sign in again.'); }
    data = out; $('#login').hidden = true; $('#dash').hidden = false; render();
  }
  setInterval(() => { if (!document.hidden && !$('#dash').hidden) load(); }, 60000);

  /* ---------------- Time ---------------- */
  const fmtDate = d => (d ? new Date(d).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '–');
  function ago(d) {
    if (!d) return '–'; const s = (Date.now() - new Date(d).getTime()) / 1000;
    if (s < 180) return 'online now'; if (s < 3600) return Math.round(s / 60) + ' min ago';
    if (s < 86400) return Math.round(s / 3600) + ' h ago';
    const n = Math.round(s / 86400); return n + (n === 1 ? ' day ago' : ' days ago');
  }

  /* ---------------- Charts (plain SVG, a tooltip on every bar) ---------------- */
  function niceStep(max) { const raw = max / 4, p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].map(m => m * p).find(s => s >= raw) || p * 10; }
  function bars(el, rows, { series, value, label, tip }) {
    const W = Math.max(280, el.clientWidth || 600), H = 190, L = 34, B = 22, T = 8, R = 6;
    const max = Math.max(1, ...rows.map(r => series.reduce((a, k) => a + (value(r, k) || 0), 0)));
    const step = niceStep(max), top = Math.ceil(max / step) * step;
    const bw = (W - L - R) / Math.max(1, rows.length), y = v => T + (H - T - B) * (1 - v / top);
    let g = '';
    for (let v = 0; v <= top; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${num(v)}</text>`;
    const every = Math.ceil(rows.length / Math.max(1, Math.floor((W - L) / 46)));
    rows.forEach((r, i) => {
      const x = L + i * bw, w = Math.max(2, bw - 2); let acc = 0;
      series.forEach(k => {
        const v = value(r, k) || 0; if (!v) return;
        const y1 = y(acc + v), y0 = y(acc); acc += v;
        g += `<rect x="${x + 1}" y="${y1 + 1}" width="${w}" height="${Math.max(0, y0 - y1 - 2)}" rx="${Math.min(4, w / 2)}" fill="${colourVar(k)}"/>`;
      });
      g += `<rect class="hit" data-i="${i}" x="${x}" y="${T}" width="${bw}" height="${H - T - B}" fill="transparent"/>`;
      if (i % every === 0) g += `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${esc(label(r, i))}</text>`;
    });
    el.innerHTML = `<svg width="${W}" height="${H}" role="img">${g}</svg><div class="tip"></div>`;
    const tipEl = el.querySelector('.tip');
    el.querySelectorAll('.hit').forEach(h => {
      h.onmouseenter = h.onclick = () => { const i = +h.dataset.i; tipEl.innerHTML = tip(rows[i]); tipEl.style.display = 'block';
        const x = L + i * bw + bw / 2; tipEl.style.left = Math.min(W - tipEl.offsetWidth - 4, Math.max(0, x - tipEl.offsetWidth / 2)) + 'px'; tipEl.style.top = '0px';
        h.setAttribute('fill', '#ffffff10'); };
      h.onmouseleave = () => { tipEl.style.display = 'none'; h.setAttribute('fill', 'transparent'); };
    });
  }

  /* ---------------- Render ---------------- */
  const tile = (k, v, s) => `<div class="tile"><div class="k">${k}</div><div class="v">${v}</div>${s ? `<div class="s">${s}</div>` : ''}</div>`;
  function table(cols, rows) {
    return `<table><thead><tr>${cols.map(c => `<th class="${c.n ? 'n' : ''}">${c.h}</th>`).join('')}</tr></thead><tbody>${
      rows.map(r => `<tr>${cols.map(c => `<td class="${c.n ? 'n' : ''}">${c.f(r)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function picker() {
    const games = (data.games || []).filter(g => g.app === 'kids').map(g => g.game);
    const opts = [['all', 'All games'], ['kids', APPS.kids + ' (all)'], ['army-city', APPS['army-city']], ['pirates', APPS.pirates]]
      .concat(games.sort((a, b) => gameName(a).localeCompare(gameName(b))).map(g => [g, '  ' + gameName(g)]));
    if (!opts.some(o => o[0] === pick)) opts.push([pick, gameName(pick)]);
    $('#pick').innerHTML = opts.map(([v, t]) => `<option value="${esc(v)}"${v === pick ? ' selected' : ''}>${esc(t)}</option>`).join('');
  }
  function render() {
    const d = data, a = d.active || {};
    picker();
    // the series: the apps (all games), the two modes (Plunder or Sink), or one
    const series = pick === 'all' ? ['kids', 'army-city', 'pirates'] : pick === 'pirates' ? ['solo', 'ocean'] : ['all'];
    const splitOf = w => series.length > 1 ? series.map(k => `${dot(k)}${num((w.split || {})[k] || 0)}`).join(' &nbsp; ') : '';
    $('#legend').innerHTML = series.length > 1 ? series.map(k => `<span>${dot(k)}${esc(splitName(k))}</span>`).join('') : '';
    $('#upd').textContent = 'Updated ' + new Date(d.now).toLocaleTimeString() + ' · times in ' + TZ + ' · refreshes every minute';
    $('#since').textContent = (d.logging_since ? 'Sessions are counted since ' + fmtDate(d.logging_since) + '. ' : 'No session counted yet: it starts once the new game versions are published. ')
      + 'Signed-in players also show up from what the games saved before (scores and voyages).';
    const p = d.people || {}, w = k => a[k] || {};
    $('#tiles').innerHTML = [
      tile('Playing right now', num(w('now').total), splitOf(w('now'))),
      tile('Last 24 hours', num(w('24h').total), splitOf(w('24h'))),
      tile('Last 7 days', num(w('7d').total), splitOf(w('7d'))),
      tile('Last 30 days', num(w('30d').total), splitOf(w('30d')) + (series.length > 1 ? '<br>' : '') + `${num(w('30d').guests)} signed out`),
      tile('Saved a score or voyage, 7 days', num(w('7d').saved), 'signed-in players'),
      tile('Players ever', num(p.total), `${num(p.accounts)} accounts · ${num(p.guests)} signed-out devices`),
      tile('New in 7 days', num(p.new_7d), `${num(p.returning_7d)} came back (first seen earlier)`),
      tile('Played only once', num(p.once_only), 'one day and one session at most'),
      tile('Phones / computers', `${num(p.phones_30d)} / ${num(p.desktops_30d)}`, 'people, last 30 days'),
    ].join('');

    const dayLbl = r => new Date(r.day + 'T12:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
    bars($('#daily'), d.daily || [], { series, value: (r, k) => (series.length > 1 ? (r.split || {})[k] : r.people), label: dayLbl,
      tip: r => `<b>${dayLbl(r)}</b><br>` + (series.length > 1 ? series.map(k => `${dot(k)}${num((r.split || {})[k] || 0)} ${esc(splitName(k))}`).join('<br>') + '<br>' : `${num(r.people)} people<br>`)
        + `${num(r.visits)} sessions · ${num(r.mins)} min played<br>${num(r.saved)} scores/voyages saved by ${num(r.savers)} players · ${num(r.new)} new` });
    const hh = h => String(h).padStart(2, '0');
    bars($('#hours'), d.hours || [], { series: ['all'], value: r => r.n, label: r => hh(r.h) + 'h', tip: r => `<b>${hh(r.h)}:00–${hh(r.h)}:59</b><br>${num(r.n)}` });
    const WD = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    bars($('#week'), d.weekdays || [], { series: ['all'], value: r => r.n, label: r => WD[r.d], tip: r => `<b>${WD[r.d]}</b><br>${num(r.n)}` });

    const inPick = g => pick === 'all' || g.app === pick || g.game === pick;
    const games = (d.games || []).filter(inPick).sort((x, y) => (y.people_30d - x.people_30d) || (y.saved_30d - x.saved_30d));
    $('#games').innerHTML = games.length ? table([
      { h: 'Game', f: g => `${dot(g.app)}${esc(gameName(g.game))}` },
      { h: 'People 7 d', n: 1, f: g => num(g.people_7d) }, { h: 'People 30 d', n: 1, f: g => num(g.people_30d) },
      { h: 'Sessions', n: 1, f: g => num(g.sessions_30d) }, { h: 'Avg session', n: 1, f: g => (g.avg_mins == null ? '–' : g.avg_mins + ' min') },
      { h: 'Saved (rounds or voyages)', n: 1, f: g => num(g.saved_30d) }, { h: 'by players', n: 1, f: g => num(g.savers_30d) },
      { h: 'Last played', f: g => ago(g.last) },
    ], games) : '<span class="sub">Nothing yet.</span>';
    const ses = d.sessions || {};
    const sk = Object.keys(ses);
    $('#sess').innerHTML = sk.length ? table([
      { h: '', f: k => `${dot(k)}${esc(series.length > 1 ? splitName(k) : 'All')}` },
      { h: 'Sessions', n: 1, f: k => num(ses[k].visits) },
      { h: 'Average', n: 1, f: k => (ses[k].avg_mins == null ? '–' : ses[k].avg_mins + ' min') },
      { h: 'Median', n: 1, f: k => (ses[k].median_mins == null ? '–' : ses[k].median_mins + ' min') },
    ], sk) : '<span class="sub">No session yet.</span>';
    const ac = d.accounts || {};
    $('#accts').innerHTML = table([{ h: '', f: r => r[0] }, { h: '', n: 1, f: r => num(r[1]) }],
      [['Accounts', ac.total], ['New accounts, 7 days', ac.new_7d], ['New accounts, 30 days', ac.new_30d], ['Sign-ins, 7 days', ac.sign_ins_7d], ['Sign-ins, 30 days', ac.sign_ins_30d]]);
    $('#vers').innerHTML = (d.versions || []).length ? table([{ h: 'Game', f: r => esc(gameName(r.game)) }, { h: 'Version', f: r => esc(r.v || '?') }, { h: 'People', n: 1, f: r => num(r.n) }], d.versions) : '<span class="sub">No session in the last 7 days.</span>';

    const pir = d.pirates;
    $('#pir').hidden = !pir;
    if (pir) {
      const voy = pir.voyages || {};
      $('#modes').innerHTML = table([
        { h: '', f: m => `${dot(m)}${MODES[m]}` },
        { h: 'Voyages', n: 1, f: m => num(voy[m] && voy[m].total) }, { h: 'Going on', n: 1, f: m => num(voy[m] && voy[m].running) },
        { h: 'Started 7 d / 30 d', n: 1, f: m => num(voy[m] && voy[m].started_7d) + ' / ' + num(voy[m] && voy[m].started_30d) },
        { h: 'Avg ended voyage', n: 1, f: m => (voy[m] && voy[m].avg_mins_ended != null ? voy[m].avg_mins_ended + ' min' : '–') },
        { h: 'Avg treasure', n: 1, f: m => num(voy[m] && voy[m].avg_money) },
      ], ['solo', 'ocean']);
      const causes = [...new Set(['solo', 'ocean'].flatMap(m => Object.keys((voy[m] && voy[m].ends) || {})))].sort();
      $('#ends').innerHTML = causes.length ? table([{ h: '', f: c => esc(c) }, ...['solo', 'ocean'].map(m => ({ h: `${dot(m)}${MODES[m]}`, n: 1, f: c => num(((voy[m] && voy[m].ends) || {})[c] || 0) }))], causes) : '<span class="sub">No voyage yet.</span>';
      $('#top').innerHTML = table([
        { h: 'Captain', f: r => esc(r.name) }, { h: 'Mode', f: r => `${dot(r.mode)}${MODES[r.mode] || esc(r.mode)}` },
        { h: 'Treasure', n: 1, f: r => num(r.money) }, { h: 'Fleet', n: 1, f: r => num(r.fleet) }, { h: 'Sunk', n: 1, f: r => num(r.sunk) },
        { h: 'Taken', n: 1, f: r => num(r.captured) }, { h: 'Played', n: 1, f: r => num(r.mins) + ' min' }, { h: 'Status', f: r => esc(r.status) },
      ], pir.top || []);
      $('#ocean').innerHTML = table([{ h: '', f: r => r[0] }, { h: '', n: 1, f: r => num(r[1]) }],
        [['Islands held by captains', pir.islands_held], ['Captains with ships docked', pir.captains_docked], ['Captains beaten by other captains (all time)', pir.pvp_wins]]);
    }
    renderPlayers();
  }

  const PCOLS = [
    { k: 'name', h: 'Player', f: r => esc(r.name) + (r.guest ? ' <span class="tag">signed out</span>' : '') },
    { k: 'last_seen', h: 'Last connection', f: r => `${ago(r.last_seen)} <span class="sub">${fmtDate(r.last_seen)}</span>` },
    { k: 'last_game', h: 'Last played', f: r => esc(r.last_game ? (MODES[r.last_game] || gameName(r.last_game)) : '–') },
    { k: 'games', h: 'Games', f: r => { const g = (r.games || []).map(gameName); return esc(g.slice(0, 3).join(', ')) + (g.length > 3 ? ` <span class="sub" title="${esc(g.join(', '))}">+${g.length - 3}</span>` : ''); }, sort: r => (r.games || []).length },
    { k: 'visits_7d', h: 'Sessions 7 d', n: 1 }, { k: 'visits_30d', h: 'Sessions 30 d', n: 1 },
    { k: 'days_30d', h: 'Days played (30)', n: 1 },
    { k: 'avg_gap_days', h: 'Comes back every', n: 1, f: r => (r.avg_gap_days == null ? '–' : r.avg_gap_days + ' d') },
    { k: 'mins_30d', h: 'Minutes 30 d', n: 1 }, { k: 'rounds_30d', h: 'Rounds saved 30 d', n: 1 },
    { k: 'voyages', h: 'Voyages', n: 1 }, { k: 'best_treasure', h: 'Best treasure', n: 1 },
    { k: 'first_seen', h: 'First seen', f: r => fmtDate(r.first_seen) },
    { k: 'version', h: 'Version', f: r => esc(r.version || '–') + (r.phone ? ' 📱' : '') },
  ];
  function renderPlayers() {
    const q = $('#q').value.trim().toLowerCase(), fw = $('#fw').value;
    let rows = (data.players || []).filter(r => (!q || String(r.name).toLowerCase().includes(q)) && (!fw || (fw === 'guest') === !!r.guest));
    const col = PCOLS.find(c => c.k === sortKey) || PCOLS[1], val = col.sort || (r => r[sortKey]);
    rows = rows.slice().sort((a, b) => { const x = val(a), y = val(b); if (x == null) return 1; if (y == null) return -1; return (x > y ? 1 : x < y ? -1 : 0) * sortDir; });
    $('#count').textContent = rows.length + ' of ' + (data.players || []).length;
    $('#players').innerHTML = `<table><thead><tr>${PCOLS.map(c => `<th data-k="${c.k}" class="${c.n ? 'n' : ''}">${c.h}${c.k === sortKey ? (sortDir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>${
      rows.map(r => `<tr>${PCOLS.map(c => `<td class="${c.n ? 'n' : ''}">${c.f ? c.f(r) : num(r[c.k])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    $('#players').querySelectorAll('th').forEach(th => { th.onclick = () => { const k = th.dataset.k; if (k === sortKey) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'name' ? 1 : -1; } renderPlayers(); }; });
  }
  ['#q', '#fw'].forEach(s => $(s).addEventListener('input', () => data && renderPlayers()));
  addEventListener('resize', () => { if (data && !$('#dash').hidden) render(); });

  if (sessionStorage.getItem(K_SESSION)) load(); else showLogin();
})();
