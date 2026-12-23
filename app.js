/* =========================================================
   EconoPrep segundo parcial · Simulador de exámenes — lógica de la app
   Todo se guarda en el navegador (localStorage) y se puede
   copiar / pegar como texto de respaldo
   ========================================================= */
(function () {
  "use strict";

  const STORE_KEY = "econoprep_parcial2_v1";
  const NOTA_APROBAR = 61;

  /* ---------- Íconos (trazos estilo Lucide) ---------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5V21h16"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/>',
    check2: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    arrowR: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    arrowL: '<path d="M19 12H5M11 19l-7-7 7-7"/>',
    flag: '<path d="M4 22V4a1 1 0 0 1 1-1h11l-2 4 2 4H5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
    source: '<path d="M4 4h16v16H4z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    graduation: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
    calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8"/>',
    sprout: '<path d="M7 20h10M12 20V10"/><path d="M12 10C12 6 9 4 5 4c0 4 3 6 7 6zM12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    tap: '<path d="M9 11V5a2 2 0 0 1 4 0v6"/><path d="M13 11V9.5a2 2 0 0 1 4 0V12"/><path d="M17 12a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1a7 7 0 0 1-5.6-2.8L4 14.5a1.8 1.8 0 0 1 2.8-2.200L9 14.5V11"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  };
  const ico = (n, cls) => `<svg ${cls ? `class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;

  /* ---------- Utilidades ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byId = Object.fromEntries(BANCO.map(q => [q.id, q]));
  const fmtTime = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), x = s % 60; return `${m}:${String(x).padStart(2, "0")}`; };
  const fmtDate = ts => new Date(ts).toLocaleString("es-GT", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const notaColor = n => n >= 80 ? "var(--ok)" : n >= NOTA_APROBAR ? "var(--warn)" : "var(--bad)";
  const LETRAS = ["A", "B", "C", "D", "E"];

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2400);
  }

  /* Diálogo propio (confirm() no funciona dentro de un artefacto) */
  function ask(msg, okTxt = "Aceptar", danger = false) {
    return new Promise(res => {
      const d = $("#dlg");
      d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row" style="justify-content:flex-end"><button class="btn btn-ghost" data-a="0">Cancelar</button><button class="btn ${danger ? "btn-danger-solid" : "btn-primary"}" data-a="1">${esc(okTxt)}</button></div></div>`;
      d.classList.add("show");
      const close = v => { d.classList.remove("show"); d.innerHTML = ""; document.removeEventListener("keydown", k, true); res(v); };
      const k = e => { if (e.key === "Escape") { e.stopPropagation(); close(false); } };
      document.addEventListener("keydown", k, true);
      d.onclick = e => { const b = e.target.closest("[data-a]"); if (b) close(b.dataset.a === "1"); else if (e.target === d) close(false); };
      setTimeout(() => { const b = d.querySelector('[data-a="1"]'); if (b) b.focus(); }, 30);
    });
  }

  /* ---------- Almacenamiento ---------- */
  const defaultData = () => ({
    version: 1,
    intentos: [],
    stats: {},
    enCurso: null,
    config: { cantidad: 15, temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, minutos: 20, ordenDoc: false, soloFalladas: false },
    hoja: {}
  });
  let DATA;
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      DATA = raw ? Object.assign(defaultData(), JSON.parse(raw)) : defaultData();
      DATA.config = Object.assign(defaultData().config, DATA.config || {});
      /* Quita lo guardado de preguntas que ya no están */
      DATA.intentos = DATA.intentos.filter(t => t.detalle.every(x => byId[x.id]));
      if (DATA.enCurso && !DATA.enCurso.preguntas.every(x => byId[x.id])) DATA.enCurso = null;
      [DATA.stats, DATA.hoja].forEach(o => Object.keys(o).forEach(k => { if (!byId[k]) delete o[k]; }));
    } catch (e) { DATA = defaultData(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(DATA)); }
    catch (e) { toast("No se pudo guardar en el navegador. Exporta un respaldo."); }
  }

  /* ---------- Navegación ---------- */
  const VIEWS = [
    { id: "panel", label: "Panel", icon: "home" },
    { id: "hoja", label: "Las 15 preguntas", icon: "check2" },
    { id: "examen", label: "Examen en curso", icon: "edit", onlyIf: () => DATA.enCurso },
    { id: "tarjetas", label: "Tarjetas de repaso", icon: "cards" },
    { id: "historial", label: "Historial", icon: "history" }
  ];
  let current = "panel";
  let timerId = null;

  function renderNav() {
    $("#nav").innerHTML = VIEWS.filter(v => !v.onlyIf || v.onlyIf()).map(v =>
      `<button data-go="${v.id}" class="${current === v.id || (current === "resultado" && v.id === "historial") ? "active" : ""}">${ico(v.icon)}<span>${v.label}</span>${v.id === "examen" ? '<span class="badge">●</span>' : ""}</button>`
    ).join("");
  }
  function setHeader(title, sub, actions) {
    $("#view-title").textContent = title;
    $("#view-sub").textContent = sub || "";
    $("#topbar-actions").innerHTML = actions || "";
  }
  function go(view, arg) {
    clearInterval(timerId); timerId = null;
    current = view; document.onkeydown = null;
    renderNav();
    const fn = { panel: viewPanel, hoja: viewHoja, examen: viewExamen, tarjetas: viewTarjetas, historial: viewHistorial, resultado: viewResultado }[view];
    fn(arg);
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  document.addEventListener("click", e => {
    const g = e.target.closest("[data-go]");
    if (g) { go(g.dataset.go, g.dataset.arg); }
  });

  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches('[role="button"],[role="switch"],[role="checkbox"]')) { e.preventDefault(); e.target.click(); }
  });
  const ordenar = (q, doc) => q.tipo === "vf" || (doc && q.tipo === "mc") ? q.opciones.map((_, i) => i) : shuffle(q.opciones.map((_, i) => i));
  function anotar(id, ok) {
    const s = DATA.stats[id] || { aciertos: 0, fallos: 0, ultimo: null };
    if (ok) s.aciertos++; else s.fallos++;
    s.ultimo = ok; DATA.stats[id] = s;
  }

  /* ---------- Estadísticas ---------- */
  function statsPorTema() {
    const r = {};
    Object.keys(TEMAS).forEach(t => r[t] = { ok: 0, total: 0 });
    Object.entries(DATA.stats).forEach(([id, s]) => {
      const q = byId[id]; if (!q) return;
      r[q.tema].ok += s.aciertos; r[q.tema].total += s.aciertos + s.fallos;
    });
    return r;
  }
  function falladasIds() {
    return Object.entries(DATA.stats).filter(([id, s]) => byId[id] && s.ultimo === false).map(([id]) => +id);
  }

  /* =================== VISTA: PANEL =================== */
  function viewPanel() {
    setHeader("Panel", "Economía General · Segundo parcial");
    const I = DATA.intentos;
    const notas = I.map(i => i.nota);
    const prom = notas.length ? Math.round(notas.reduce((a, b) => a + b, 0) / notas.length) : 0;
    const mejor = notas.length ? Math.max(...notas) : 0;
    const vistas = Object.keys(DATA.stats).length;
    const fall = falladasIds().length;
    const st = statsPorTema();

    const resume = DATA.enCurso ? `<div class="card" style="border-color:var(--accent);background:var(--accent-50)"><div class="row"><div>${ico("edit")}</div><div><b>Tienes un examen sin terminar</b><div class="muted" style="font-size:13px">${DATA.enCurso.preguntas.length} preguntas · respondidas ${DATA.enCurso.respuestas.filter(x => x !== null).length}</div></div><div class="spacer"></div><button class="btn btn-accent" data-go="examen">${ico("play")}Continuar</button></div></div>` : "";

    $("#view").innerHTML = `
      ${resume}
      <div class="hero ${resume ? "mt" : ""}">
        <div class="hero-txt">
          <h2>Prepárate para el segundo parcial</h2>
          <p>Son 15 definiciones. Lee cada una, elige el concepto correcto y mide tu nota sobre 100.</p>
          <div class="row">
            <button class="btn btn-primary btn-lg" id="simulacro">${ico("play")}Empezar simulador</button>
            <button class="btn btn-ghost btn-lg" id="real">${ico("graduation")}Modo examen</button>
          </div>
        </div>
        <svg class="hero-pic" viewBox="0 0 290 200" aria-hidden="true"><path d="M30 14V172H276" stroke="#a9d3e6" stroke-width="2" fill="none"/><path d="M30 93H146V172" stroke="#a9d3e6" stroke-width="1.5" stroke-dasharray="4 5" fill="none"/><path d="M54 36L238 150" stroke="#ff9d80" stroke-width="4" stroke-linecap="round"/><path d="M54 150L238 36" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="146" cy="93" r="8" fill="#ffd166"/><g fill="#fff" font-size="13" font-weight="600"><text x="244" y="34">Oferta</text><text x="226" y="166" text-anchor="middle">Demanda</text><text x="146" y="66" text-anchor="middle">Equilibrio</text><text x="276" y="190" text-anchor="end">Cantidad</text><text x="38" y="20">Precio</text></g></svg>
      </div>

      <div class="grid g-4 mt">
        ${statCard("layers", "#0b6a8f", I.length, "Exámenes realizados")}
        ${statCard("target", "#7c3aed", notas.length ? prom : "—", "Promedio (sobre 100)")}
        ${statCard("trophy", "#d97706", notas.length ? mejor : "—", "Mejor nota")}
        ${statCard("book", "#0d9488", `${vistas}/${BANCO.length}`, "Preguntas practicadas")}
      </div>

      <div class="grid g-21 mt">
        <div class="card">
          <h3>${ico("chart")}Evolución de tus notas</h3>
          ${lineChart(I.slice(-15))}
        </div>
        <div class="card">
          <h3>${ico("refresh")}Repaso inteligente</h3>
          <p class="muted" style="margin-top:0">Preguntas que fallaste la última vez que aparecieron:</p>
          <div class="stat-val" style="color:${fall ? "var(--bad)" : "var(--ok)"}">${fall}</div>
          <button class="btn btn-ghost mt" style="width:100%" id="repFall" ${fall ? "" : "disabled"}>${ico("refresh")}Practicar mis errores</button>
        </div>
      </div>

      <div class="card mt">
        <h3>${ico("layers")}Dominio por tema</h3>
        <div class="grid g-2" style="gap:6px 30px">
          ${Object.entries(TEMAS).map(([k, t]) => {
            const s = st[k]; const pct = s.total ? Math.round(s.ok / s.total * 100) : 0;
            const n = BANCO.filter(q => q.tema === k).length;
            return `<div class="bar-row"><div class="bar-top"><b>${t.nombre}</b><span class="muted">${s.total ? pct + "% de aciertos" : "sin practicar"} · ${n} preg.</span></div><div class="bar"><span style="width:${pct}%;background:${t.color}"></span></div></div>`;
          }).join("")}
        </div>
      </div>`;

    $("#simulacro").onclick = simulacro; $("#real").onclick = examenReal;
    const rf = $("#repFall"); if (rf) rf.onclick = () => iniciarExamen({ ...DATA.config, cantidad: Math.min(fall, 25), temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, soloFalladas: true }, "Repaso de errores");
  }
  const base15 = () => ({ ...DATA.config, cantidad: 15, temas: Object.keys(TEMAS), tipo: "todas", ordenDoc: false, tiempo: false, soloFalladas: false });
  const simulacro = () => iniciarExamen({ ...base15(), modo: "practica" }, "Simulador de las 15");
  const examenReal = () => iniciarExamen({ ...base15(), modo: "examen" }, "Examen de las 15");
  document.addEventListener("click", e => { if (e.target.closest("[data-sim]")) simulacro(); });
  function statCard(icon, fg, val, lbl) {
    return `<div class="card stat"><div class="stat-ico" style="background:color-mix(in srgb,${fg} 14%,transparent);color:${fg}">${ico(icon)}</div><div><div class="stat-val">${val}</div><div class="stat-lbl">${lbl}</div></div></div>`;
  }
  function lineChart(list) {
    if (!list.length) return `<div class="empty">${ico("chart")}Aún no tienes exámenes. ¡Haz el primero!</div>`;
    const W = 640, H = 220, pl = 34, pr = 14, pt = 14, pb = 26;
    const n = list.length, x = i => pl + (n === 1 ? (W - pl - pr) / 2 : i * (W - pl - pr) / (n - 1)), y = v => pt + (100 - v) * (H - pt - pb) / 100;
    const pts = list.map((it, i) => [x(i), y(it.nota)]);
    const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const area = path + ` L${pts[n - 1][0]},${y(0)} L${pts[0][0]},${y(0)} Z`;
    let g = "";
    [0, 25, 50, 75, 100].forEach(v => g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--border)"/><text x="${pl - 8}" y="${y(v) + 4}" font-size="11" fill="var(--muted)" text-anchor="end">${v}</text>`);
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y(NOTA_APROBAR)}" y2="${y(NOTA_APROBAR)}" stroke="var(--bad)" stroke-dasharray="5 5" opacity=".6"/><text x="${W - pr}" y="${y(NOTA_APROBAR) - 6}" font-size="11" fill="var(--bad)" text-anchor="end">Aprobado 61</text>`;
    const dots = pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--surface)" stroke="${notaColor(list[i].nota)}" stroke-width="3"><title>${list[i].nota} pts · ${fmtDate(list[i].fecha)}</title></circle>`).join("");
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0b6a8f" stop-opacity=".25"/><stop offset="1" stop-color="#0b6a8f" stop-opacity="0"/></linearGradient></defs>${g}<path d="${area}" fill="url(#ga)"/><path d="${path}" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
  }

  /* =================== VISTA: NUEVO EXAMEN =================== */
  function poolFor(c) {
    let pool = BANCO.filter(q => c.temas.includes(q.tema));
    if (c.tipo !== "todas") pool = pool.filter(q => q.tipo === c.tipo);
    if (c.soloFalladas) { const f = new Set(falladasIds()); pool = pool.filter(q => f.has(q.id)); }
    return pool;
  }
  async function iniciarExamen(cfg, titulo) {
    if (DATA.enCurso && !(await ask("Tienes un examen sin terminar. ¿Descartarlo y empezar uno nuevo?", "Descartar y empezar", true))) return;
    const pool = poolFor(cfg);
    if (!pool.length) { toast("No hay preguntas con esos filtros"); return; }
    const sel = shuffle(pool).slice(0, Math.min(cfg.cantidad, pool.length));
    DATA.enCurso = {
      titulo, modo: cfg.modo, inicio: Date.now(),
      limiteSeg: cfg.tiempo ? cfg.minutos * 60 : null,
      preguntas: sel.map(q => ({ id: q.id, orden: ordenar(q, cfg.ordenDoc) })),
      respuestas: sel.map(() => null),
      idx: 0
    };
    save();
    go("examen");
  }

  /* =================== VISTA: EXAMEN =================== */
  function viewExamen() {
    const E = DATA.enCurso;
    if (!E) { go("panel"); return; }
    const total = E.preguntas.length;
    const practica = E.modo === "practica";
    setHeader(E.titulo, `${practica ? "Modo práctica · verás la respuesta al instante" : "Modo examen · respuestas al final"}`,
      `<button class="btn btn-ghost btn-sm" id="abandon">${ico("x")}Descartar</button><button class="btn btn-primary btn-sm" id="finish">${ico("flag")}Entregar examen</button>`);

    const draw = () => {
      const P_ = E.preguntas[E.idx];
      const q = byId[P_.id];
      const resp = E.respuestas[E.idx];
      const answered = resp !== null;
      const reveal = practica && answered;
      const nAns = E.respuestas.filter(r => r !== null).length;
      const nOk = E.respuestas.filter((r, i) => r !== null && r === byId[E.preguntas[i].id].correcta).length;
      const tema = TEMAS[q.tema];

      const opts = P_.orden.map((orig, pos) => {
        let cls = "";
        if (reveal) { if (orig === q.correcta) cls = "right"; else if (orig === resp) cls = "wrong"; }
        else if (orig === resp) cls = "sel";
        const icR = reveal && orig === q.correcta ? ico("check", "ico-r") : reveal && orig === resp ? ico("x", "ico-r") : "";
        return `<button class="opt ${cls}" data-opt="${orig}" ${reveal ? "disabled" : ""}><span class="k">${q.tipo === "vf" ? (orig === 0 ? "V" : "F") : LETRAS[pos]}</span><span>${esc(q.opciones[orig])}</span>${icR}</button>`;
      }).join("");

      const okAns = resp === q.correcta;
      const fb = reveal ? `
        <div class="feedback ${okAns ? "ok" : "bad"}">
          <div class="fb-title">${ico(okAns ? "check" : "x")}${okAns ? "¡Correcto!" : "Incorrecto"}</div>
          ${okAns ? "" : `<div class="fb-ans">Respuesta correcta: ${esc(q.opciones[q.correcta])}</div>`}
          <div>${esc(q.explicacion)}</div>
          <div class="fb-src">${ico("source")}${esc(q.fuente)}</div>
        </div>` : "";

      $("#view").innerHTML = `
        <div class="exam-head">
          <span class="q-num">Pregunta ${E.idx + 1} de ${total}</span>
          <div class="progress"><span style="width:${(nAns / total) * 100}%"></span></div>
          ${practica ? `<span class="score-live">${nOk}/${nAns} correctas</span>` : `<span class="score-live">${nAns}/${total} respondidas</span>`}
          ${E.limiteSeg ? `<span class="timer" id="timer">${ico("clock")}<span>--:--</span></span>` : ""}
        </div>
        <div class="grid g-21">
          <div class="card qcard ${q.tipo}">
            <div class="q-meta">
              <span class="pill"><span class="dot" style="background:${tema.color}"></span>${tema.nombre}</span>
            </div>
            <div class="q-text">${esc(q.pregunta)}</div>
            <div class="opts">${opts}</div>
            ${fb}
            <div class="q-nav">
              <button class="btn btn-ghost" id="prev" ${E.idx === 0 ? "disabled" : ""}>${ico("arrowL")}Anterior</button>
              ${E.idx < total - 1
                ? `<button class="btn btn-primary" id="next">Siguiente${ico("arrowR")}</button>`
                : `<button class="btn btn-primary" id="finish2">${ico("flag")}Entregar y ver nota</button>`}
            </div>
            <div class="kbd-hint">Atajos: <kbd>${q.tipo === "vf" ? "V / F" : "1-4"}</kbd> responder · <kbd>←</kbd> <kbd>→</kbd> navegar · <kbd>Enter</kbd> siguiente</div>
          </div>
          <div class="card">
            <h3>${ico("layers")}Navegador</h3>
            <div class="navgrid">${E.preguntas.map((p, i) => {
              const r = E.respuestas[i]; let c = "";
              if (r !== null) c = practica ? (r === byId[p.id].correcta ? "r" : "w") : "ans";
              return `<button class="${c} ${i === E.idx ? "cur" : ""}" data-jump="${i}">${i + 1}</button>`;
            }).join("")}</div>
            <div class="legend">${practica
              ? `<span><i style="background:var(--ok-50);border:1px solid var(--ok-b)"></i>Correcta</span><span><i style="background:var(--bad-50);border:1px solid var(--bad-b)"></i>Incorrecta</span>`
              : `<span><i style="background:var(--accent-50);border:1px solid var(--accent)"></i>Respondida</span>`}<span><i style="background:var(--surface);border:1px solid var(--border)"></i>Pendiente</span></div>
          </div>
        </div>`;

      $$("[data-opt]").forEach(b => b.onclick = () => responder(+b.dataset.opt));
      $$("[data-jump]").forEach(b => b.onclick = () => { E.idx = +b.dataset.jump; save(); draw(); });
      const pv = $("#prev"); if (pv) pv.onclick = () => { if (E.idx > 0) { E.idx--; save(); draw(); } };
      const nx = $("#next"); if (nx) nx.onclick = () => { E.idx++; save(); draw(); };
      const f2 = $("#finish2"); if (f2) f2.onclick = () => entregar(false);
      tick();
    };

    function responder(orig) {
      if (practica && E.respuestas[E.idx] !== null) return;
      E.respuestas[E.idx] = orig;
      save(); draw();
      if (!practica && E.idx < total - 1) setTimeout(() => { if (DATA.enCurso === E && E.respuestas[E.idx] === orig) { E.idx++; save(); draw(); } }, 280);
    }

    function tick() {
      if (!E.limiteSeg) return;
      const el = $("#timer"); if (!el) return;
      const rest = E.limiteSeg - (Date.now() - E.inicio) / 1000;
      el.querySelector("span").textContent = fmtTime(rest);
      el.classList.toggle("low", rest < 60);
      if (rest <= 0) { clearInterval(timerId); toast("¡Se acabó el tiempo!"); entregar(true); }
    }
    clearInterval(timerId);
    if (E.limiteSeg) timerId = setInterval(tick, 500);

    document.onkeydown = e => {
      if (current !== "examen" || !DATA.enCurso) return;
      if (e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey || $("#dlg").classList.contains("show")) return;
      if (e.key === "Enter" && e.target.tagName === "BUTTON") return;
      const q = byId[E.preguntas[E.idx].id];
      const k = e.key.toLowerCase();
      if (q.tipo === "vf" && (k === "v" || k === "f")) { responder(k === "v" ? 0 : 1); return; }
      if (q.tipo !== "vf" && ["1", "2", "3", "4", "a", "b", "c", "d"].includes(k)) {
        const pos = isNaN(+k) ? "abcd".indexOf(k) : +k - 1;
        if (E.preguntas[E.idx].orden[pos] !== undefined) responder(E.preguntas[E.idx].orden[pos]);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "Enter") { if (E.idx < total - 1) { E.idx++; save(); draw(); } else if (e.key === "Enter") entregar(false); }
      if (e.key === "ArrowLeft" && E.idx > 0) { E.idx--; save(); draw(); }
    };

    $("#finish").onclick = () => entregar(false);
    $("#abandon").onclick = async () => { if (await ask("¿Descartar este examen? No se guardará la nota.", "Descartar", true)) { DATA.enCurso = null; save(); go("panel"); } };
    draw();
  }

  async function entregar(auto) {
    const E = DATA.enCurso; if (!E) return;
    const pend = E.respuestas.filter(r => r === null).length;
    if (!auto && pend && !(await ask(`Tienes ${pend} pregunta(s) sin responder; contarán como incorrectas. ¿Entregar de todos modos?`, "Entregar"))) return;
    if (DATA.enCurso !== E) return;
    clearInterval(timerId);
    const det = E.preguntas.map((p, i) => {
      const q = byId[p.id], r = E.respuestas[i], ok = r === q.correcta;
      anotar(p.id, ok);
      return { id: p.id, orden: p.orden, r, ok };
    });
    const correctas = det.filter(d => d.ok).length;
    const intento = {
      fecha: Date.now(), titulo: E.titulo, modo: E.modo,
      duracion: Math.round((Date.now() - E.inicio) / 1000),
      n: det.length, correctas, nota: Math.round(correctas / det.length * 100), detalle: det
    };
    DATA.intentos.push(intento);
    DATA.enCurso = null;
    save();
    go("resultado", DATA.intentos.length - 1);
  }

  /* =================== VISTA: RESULTADO =================== */
  function viewResultado(idx) {
    idx = idx === undefined ? DATA.intentos.length - 1 : +idx;
    const it = DATA.intentos[idx];
    if (!it) { go("historial"); return; }
    setHeader("Resultado", `${it.titulo} · ${fmtDate(it.fecha)}`,
      `<button class="btn btn-ghost btn-sm" data-go="historial">${ico("history")}Historial</button>`);
    const aprobado = it.nota >= NOTA_APROBAR;
    const C = 2 * Math.PI * 72, off = C * (1 - it.nota / 100);
    const porTema = {};
    it.detalle.forEach(d => { const t = byId[d.id] && byId[d.id].tema; if (!t) return; porTema[t] = porTema[t] || { ok: 0, n: 0 }; porTema[t].n++; if (d.ok) porTema[t].ok++; });
    const fallas = it.detalle.filter(d => !d.ok).length;
    let filtro = "todas";

    $("#view").innerHTML = `
      <div class="card">
        <div class="result-hero">
          <div class="ring">
            <svg viewBox="0 0 170 170"><circle cx="85" cy="85" r="72" stroke="var(--border)" stroke-width="14" fill="none"/><circle cx="85" cy="85" r="72" stroke="${notaColor(it.nota)}" stroke-width="14" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset 1s"/></svg>
            <div class="ring-txt"><div><b style="color:${notaColor(it.nota)}">${it.nota}</b><span>de 100 puntos</span></div></div>
          </div>
          <div style="flex:1;min-width:240px">
            <div class="verdict ${aprobado ? "ok" : "bad"}">${it.nota >= 90 ? "¡Excelente! " : ""}${aprobado ? "Aprobado" : "Reprobado"}</div>
            <div class="muted">${aprobado ? "Vas por buen camino. Repasa los errores para asegurar la nota." : `Necesitas ${NOTA_APROBAR} puntos para aprobar. Repasa las preguntas falladas abajo.`}</div>
            <div class="kpis">
              <div><b style="color:var(--ok)">${it.correctas}</b><span>Correctas</span></div>
              <div><b style="color:var(--bad)">${fallas}</b><span>Incorrectas</span></div>
              <div><b>${it.n}</b><span>Preguntas</span></div>
              <div><b>${fmtTime(it.duracion)}</b><span>Tiempo</span></div>
            </div>
            <div class="row mt">
              ${fallas ? `<button class="btn btn-accent" id="retryFails">${ico("refresh")}Repetir las ${fallas} falladas</button>` : ""}
              <button class="btn btn-primary" data-sim>${ico("play")}Repetir las 15</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card mt">
        <h3>${ico("layers")}Resultado por sección</h3>
        <div class="grid g-2" style="gap:6px 30px">${Object.entries(porTema).map(([k, s]) => {
          const pct = Math.round(s.ok / s.n * 100);
          return `<div class="bar-row"><div class="bar-top"><b>${TEMAS[k].nombre}</b><span class="muted">${s.ok}/${s.n} · ${pct}%</span></div><div class="bar"><span style="width:${pct}%;background:${TEMAS[k].color}"></span></div></div>`;
        }).join("")}</div>
      </div>

      <div class="card mt">
        <h3>${ico("eye")}Revisión con respuestas</h3>
        <div class="tabs" id="rtabs">
          <button data-f="todas" class="on">Todas (${it.n})</button>
          <button data-f="mal">Incorrectas (${fallas})</button>
          <button data-f="bien">Correctas (${it.correctas})</button>
        </div>
        <div id="rlist"></div>
      </div>`;

    const drawList = () => {
      const list = it.detalle.map((d, i) => ({ ...d, i })).filter(d => filtro === "todas" || (filtro === "mal" ? !d.ok : d.ok));
      $("#rlist").innerHTML = list.length ? list.map(d => {
        const q = byId[d.id]; if (!q) return "";
        return `<div class="review-item ${d.ok ? "r" : "w"}">
          <div class="row"><span class="q-num">#${d.i + 1}</span><span class="pill ${d.ok ? "pill-ok" : "pill-bad"}">${d.ok ? "Correcta" : "Incorrecta"}</span><span class="pill"><span class="dot" style="background:${TEMAS[q.tema].color}"></span>${TEMAS[q.tema].nombre}</span></div>
          <div class="rq">${esc(q.pregunta)}</div>
          ${!d.ok ? `<div class="ra" style="color:var(--bad)">${ico("x")}<span>Tu respuesta: ${d.r === null ? "<i>sin responder</i>" : esc(q.opciones[d.r])}</span></div>` : ""}
          <div class="ra" style="color:var(--ok)">${ico("check")}<span><b>${esc(q.opciones[q.correcta])}</b></span></div>
          <div class="rx">${esc(q.explicacion)} <span class="muted">— ${esc(q.fuente)}</span></div>
        </div>`;
      }).join("") : `<div class="empty">${ico("check")}Nada que mostrar aquí.</div>`;
    };
    $$("#rtabs button").forEach(b => b.onclick = () => { filtro = b.dataset.f; $$("#rtabs button").forEach(x => x.classList.toggle("on", x === b)); drawList(); });
    drawList();
    const rf = $("#retryFails");
    if (rf) rf.onclick = async () => {
      const ids = new Set(it.detalle.filter(d => !d.ok).map(d => d.id));
      if (DATA.enCurso && !(await ask("Tienes un examen sin terminar. ¿Descartarlo?", "Descartar", true))) return;
      const sel = shuffle(BANCO.filter(q => ids.has(q.id)));
      DATA.enCurso = { titulo: "Repaso de errores", modo: "practica", inicio: Date.now(), limiteSeg: null, preguntas: sel.map(q => ({ id: q.id, orden: ordenar(q, DATA.config.ordenDoc) })), respuestas: sel.map(() => null), idx: 0 };
      save(); go("examen");
    };
  }

  /* =================== VISTA: TARJETAS =================== */
  function viewTarjetas() {
    setHeader("Tarjetas de repaso", "Lee la definición, piensa el concepto y voltea la tarjeta");
    let tema = "", deck = [], i = 0, flip = false;
    const build = () => { deck = shuffle(BANCO.filter(x => !tema || x.tema === tema)); i = 0; flip = false; };
    build();
    $("#view").innerHTML = `
      <div class="row" style="justify-content:center;margin-bottom:18px">
        <select class="sel" id="ft" aria-label="Sección"><option value="">Todas las secciones</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join("")}</select>
        <button class="btn btn-ghost" id="fs">${ico("shuffle")}Mezclar</button>
      </div>
      <div class="flash-wrap"><div class="flash" id="fc"></div></div>
      <div class="row" style="justify-content:center;margin-top:20px">
        <button class="btn btn-ghost" id="fp">${ico("arrowL")}Anterior</button>
        <span class="muted" id="fn" style="min-width:90px;text-align:center;font-weight:600"></span>
        <button class="btn btn-primary" id="fnx">Siguiente${ico("arrowR")}</button>
      </div>
      <p class="kbd-hint"><kbd>Espacio</kbd> voltear · <kbd>←</kbd> <kbd>→</kbd> navegar</p>`;
    const draw = () => {
      const x = deck[i];
      const fc = $("#fc");
      if (!x) { fc.innerHTML = `<div class="face front"><div class="q-text">No hay tarjetas para este tema.</div></div>`; $("#fn").textContent = "0 / 0"; return; }
      fc.classList.toggle("flip", flip);
      fc.innerHTML = `
        <div class="face front">
          <div class="row"><span class="pill"><span class="dot" style="background:${TEMAS[x.tema].color}"></span>${TEMAS[x.tema].nombre}</span></div>
          <div class="q-text">${esc(x.pregunta)}</div>
          <div class="hint">Toca para ver la respuesta</div>
        </div>
        <div class="face back">
          <div style="font-size:13px;opacity:.8;margin-bottom:8px">Respuesta</div>
          <div class="ans">${esc(x.opciones[x.correcta])}</div>
          ${x.explicacion ? `<p>${esc(x.explicacion)}</p>` : ""}
          <div class="hint">${esc(x.fuente)}</div>
        </div>`;
      $("#fn").textContent = `${i + 1} / ${deck.length}`;
    };
    $("#fc").onclick = () => { flip = !flip; $("#fc").classList.toggle("flip", flip); };
    $("#fnx").onclick = () => { if (!deck.length) return; i = (i + 1) % deck.length; flip = false; draw(); };
    $("#fp").onclick = () => { if (!deck.length) return; i = (i - 1 + deck.length) % deck.length; flip = false; draw(); };
    $("#fs").onclick = () => { build(); draw(); };
    $("#ft").onchange = e => { tema = e.target.value; build(); draw(); };
    document.onkeydown = e => {
      if (current !== "tarjetas") return;
      if (e.target.tagName === "SELECT") return;
      if (e.key === " ") { e.preventDefault(); $("#fc").click(); }
      if (e.key === "ArrowRight") $("#fnx").click();
      if (e.key === "ArrowLeft") $("#fp").click();
    };
    draw();
  }

  /* =================== VISTA: HOJA ORIGINAL =================== */
  let hojaVer = false;
  function viewHoja() {
    const H = DATA.hoja;
    const cont = () => { const v = Object.entries(H); $("#hcount").textContent = `${v.length}/${DOC.length} respondidas · ${v.filter(([n, r]) => DOC[n - 1].c === r).length} correctas`; $("#hbar").style.width = v.length / DOC.length * 100 + "%"; };
    setHeader("Las 15 preguntas", "Textuales y en el mismo orden del documento",
      `<button class="btn btn-ghost btn-sm" id="hclr">${ico("refresh")}Empezar de nuevo</button>`);
    const item = d => {
      const r = H[d.n], done = r !== undefined, rev = done || hojaVer;
      return `<div class="q-text">${d.n}. ${esc(d.q)}</div><div class="opts">${d.o.map((o, i) => {
        const c = rev && i === d.c ? "right" : done && i === r ? "wrong" : "";
        return `<button class="opt ${c}" data-h="${d.n}" data-o="${i}" ${rev ? "disabled" : ""}><span class="k">${LETRAS[i]}</span><span>${esc(o)}</span>${c ? ico(c === "right" ? "check" : "x", "ico-r") : ""}</button>`;
      }).join("")}</div>${rev ? `<div class="feedback ${!done || r === d.c ? "ok" : "bad"}"><div class="fb-title">${done ? ico(r === d.c ? "check" : "x") + (r === d.c ? "¡Correcto!" : "Incorrecto · la respuesta es la " + LETRAS[d.c]) : "Respuesta: " + LETRAS[d.c]}</div><div>${esc(d.e)}</div></div>` : ""}`;
    };
    const K = Object.keys(TEMAS);
    $("#view").innerHTML = `
      <div class="card hoja-bar"><div class="row"><b id="hcount"></b><div class="progress"><span id="hbar"></span></div><div role="switch" tabindex="0" aria-checked="${hojaVer}" class="toggle ${hojaVer ? "on" : ""}" id="hver"><span class="sw"></span><b>Ver todas las respuestas</b></div></div>
      <div class="jump">${K.map((k, i) => `<button class="chip" data-sec="${k}" title="${TEMAS[k].nombre}">Sección ${i + 1}</button>`).join("")}</div></div>
      ${K.map((k, i) => `<h2 class="sec-h" id="sec-${k}"><span class="dot" style="background:${TEMAS[k].color}"></span>Sección ${i + 1}: ${esc(SECCIONES[i])}</h2>${DOC.filter(d => d.s === i + 1).map(d => `<div class="card hq" id="hq${d.n}">${item(d)}</div>`).join("")}`).join("")}
      <div class="card mt row"><b>¿Ya la dominas?</b><div class="spacer"></div><button class="btn btn-primary" id="hsim">${ico("graduation")}Empezar simulador</button></div>`;
    cont();
    $("#view").onclick = e => {
      const b = e.target.closest("[data-h]"); if (!b || b.disabled || current !== "hoja") return;
      const n = +b.dataset.h, o = +b.dataset.o; H[n] = o; anotar(n, o === DOC[n - 1].c); save();
      $("#hq" + n).innerHTML = item(DOC[n - 1]); cont();
    };
    $$("[data-sec]").forEach(b => b.onclick = () => $("#sec-" + b.dataset.sec).scrollIntoView({ block: "start" }));
    $("#hver").onclick = () => { hojaVer = !hojaVer; viewHoja(); };
    $("#hclr").onclick = async () => { if (await ask("¿Borrar tus respuestas del cuestionario y empezar de nuevo?", "Empezar de nuevo", true)) { DATA.hoja = {}; hojaVer = false; save(); go("hoja"); } };
    $("#hsim").onclick = simulacro;
  }

  /* =================== VISTA: HISTORIAL =================== */
  function viewHistorial() {
    setHeader("Historial", "Tus exámenes guardados en este navegador",
      `<button class="btn btn-ghost btn-sm" id="cpy">${ico("copy")}Copiar respaldo</button><button class="btn btn-ghost btn-sm" id="imp">${ico("upload")}Pegar respaldo</button><button class="btn btn-danger btn-sm" id="rst">${ico("trash")}Borrar todo</button>`);
    const I = DATA.intentos.map((it, i) => ({ it, i })).reverse();
    $("#view").innerHTML = `
      <div class="card">
        ${I.length ? `<div style="overflow-x:auto"><table class="hist">
          <thead><tr><th>Fecha</th><th>Examen</th><th>Modo</th><th>Correctas</th><th>Tiempo</th><th>Nota</th><th></th></tr></thead>
          <tbody>${I.map(({ it, i }) => `<tr>
            <td>${fmtDate(it.fecha)}</td>
            <td><b>${esc(it.titulo)}</b></td>
            <td><span class="pill">${it.modo === "practica" ? "Práctica" : "Examen"}</span></td>
            <td>${it.correctas}/${it.n}</td>
            <td>${fmtTime(it.duracion)}</td>
            <td><b style="color:${notaColor(it.nota)};font-size:17px">${it.nota}</b></td>
            <td style="text-align:right;white-space:nowrap"><button class="btn btn-ghost btn-sm" data-go="resultado" data-arg="${i}">${ico("eye")}Ver</button> <button class="btn btn-danger btn-sm" data-del="${i}" title="Eliminar">${ico("trash")}</button></td>
          </tr>`).join("")}</tbody></table></div>`
        : `<div class="empty">${ico("history")}Todavía no hay exámenes guardados.<div class="mt"><button class="btn btn-primary" data-sim>${ico("play")}Empezar simulador</button></div></div>`}
      </div>
      <div class="card mt">
        <h3>${ico("copy")}Pasar tu progreso a otro dispositivo</h3>
        <p class="muted" style="margin:0">El progreso queda solo en este navegador. Usa <b>Copiar respaldo</b>, guárdalo en una nota y, en el otro dispositivo, usa <b>Pegar respaldo</b>.</p>
      </div>`;
    $$("[data-del]").forEach(b => b.onclick = async () => { if (await ask("¿Eliminar este examen del historial?", "Eliminar", true)) { DATA.intentos.splice(+b.dataset.del, 1); save(); viewHistorial(); toast("Examen eliminado"); } });
    $("#cpy").onclick = () => { navigator.clipboard.writeText(JSON.stringify(DATA)).then(() => toast("Respaldo copiado"), () => toast("No se pudo copiar")); };
    $("#imp").onclick = pegar;
    $("#rst").onclick = async () => {
      if (await ask("¿Borrar TODO el historial y estadísticas? Esta acción no se puede deshacer (copia un respaldo antes).", "Borrar todo", true)) {
        const cfg = DATA.config; DATA = defaultData(); DATA.config = cfg; save(); go("historial"); toast("Datos borrados");
      }
    };
  }

  function pegar() {
    const d = $("#dlg");
    d.innerHTML = `<div class="dlg-box" role="dialog" aria-modal="true"><p>Pega aquí tu respaldo. Reemplaza el progreso actual.</p><textarea id="ptxt" rows="6" aria-label="Respaldo"></textarea><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn btn-ghost" id="pno">Cancelar</button><button class="btn btn-primary" id="psi">Reemplazar</button></div></div>`;
    d.classList.add("show"); d.onclick = null; $("#ptxt").focus();
    const close = () => { d.classList.remove("show"); d.innerHTML = ""; };
    $("#pno").onclick = close;
    $("#psi").onclick = () => {
      try {
        const x = JSON.parse($("#ptxt").value);
        if (!x || !Array.isArray(x.intentos) || !x.stats || typeof x.stats !== "object") throw 0;
        DATA = Object.assign(defaultData(), x); DATA.config = Object.assign(defaultData().config, x.config || {});
        save(); close(); go("historial"); toast("Respaldo cargado");
      } catch (err) { toast("Ese texto no es un respaldo válido"); }
    };
  }

  /* ---------- Inicio ---------- */
  load();
  go("panel");
})();
