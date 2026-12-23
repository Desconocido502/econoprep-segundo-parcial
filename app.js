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
    hoja: {},
    lab: { tab: "pe", pe: { ...TRIGAL }, er: { ...GOMERA }, ej: null }
  });
  let DATA;
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      DATA = raw ? Object.assign(defaultData(), JSON.parse(raw)) : defaultData();
      DATA.config = Object.assign(defaultData().config, DATA.config || {});
      DATA.lab = Object.assign(defaultData().lab, DATA.lab || {});
    } catch (e) { DATA = defaultData(); }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(DATA)); }
    catch (e) { toast("No se pudo guardar en el navegador. Exporta un respaldo."); }
  }

  /* ---------- Navegación ---------- */
  const VIEWS = [
    { id: "panel", label: "Panel", icon: "home" },
    { id: "hoja", label: "Preguntas del documento", icon: "check2" },
    { id: "lab", label: "Calculadora y ejercicios", icon: "calc" },
    { id: "conceptos", label: "Apacha el concepto", icon: "tap" },
    { id: "nuevo", label: "Nuevo examen", icon: "play" },
    { id: "examen", label: "Examen en curso", icon: "edit", onlyIf: () => DATA.enCurso },
    { id: "banco", label: "Banco de preguntas", icon: "book" },
    { id: "tarjetas", label: "Tarjetas de repaso", icon: "cards" },
    { id: "temas", label: "Resúmenes", icon: "layers" },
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
    const fn = { panel: viewPanel, temas: viewTemas, hoja: viewHoja, conceptos: viewConceptos, lab: viewLab, nuevo: viewNuevo, examen: viewExamen, banco: viewBanco, tarjetas: viewTarjetas, historial: viewHistorial, resultado: viewResultado }[view];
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
  const CNT = t => BANCO.filter(q => q.tipo === t).length;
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
          <p>Practica las 15 definiciones, resuelve los dos problemas paso a paso y mide tu nota sobre 100.</p>
          <div class="row">
            <button class="btn btn-primary btn-lg" data-go="hoja">${ico("check2")}Preguntas del documento</button>
            <button class="btn btn-ghost btn-lg" data-go="lab">${ico("calc")}Practicar cálculos</button>
            <button class="btn btn-ghost btn-lg" id="simulacro">${ico("graduation")}Simulacro de 40</button>
          </div>
        </div>
        <svg class="hero-pic" viewBox="0 0 290 200" aria-hidden="true"><path d="M30 172V122L152 82z" fill="#ff9d80" opacity=".3"/><path d="M152 82L262 0V46z" fill="#8ff0c8" opacity=".35" transform="translate(0 6)"/><path d="M30 14V172H276" stroke="#a9d3e6" stroke-width="2" fill="none"/><path d="M30 122H262" stroke="#c9b8ff" stroke-width="3"/><path d="M30 122L262 52" stroke="#ff9d80" stroke-width="4" stroke-linecap="round"/><path d="M30 172L262 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M152 85V172" stroke="#ffd166" stroke-width="2" stroke-dasharray="4 5"/><circle cx="152" cy="85" r="8" fill="#ffd166"/><g fill="#fff" font-size="12.5" font-weight="600"><text x="146" y="66" text-anchor="end">Punto de equilibrio</text><text x="152" y="190" text-anchor="middle">1,600</text><text x="262" y="138" text-anchor="end">Costo fijo</text><text x="284" y="94" text-anchor="end">Costo total</text><text x="210" y="16" text-anchor="end">Ingreso total</text></g></svg>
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
          <button class="btn btn-primary" style="width:100%;margin-top:8px" id="quick15">${ico("zap")}Examen rápido de 15</button>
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

    $("#quick15").onclick = () => iniciarExamen({ ...DATA.config, cantidad: 15, temas: Object.keys(TEMAS), tipo: "todas", soloFalladas: false, tiempo: false }, "Examen rápido");
    $("#simulacro").onclick = simulacro;
    const rf = $("#repFall"); if (rf) rf.onclick = () => iniciarExamen({ ...DATA.config, cantidad: Math.min(fall, 25), temas: Object.keys(TEMAS), tipo: "todas", modo: "practica", tiempo: false, soloFalladas: true }, "Repaso de errores");
  }
  const simulacro = () => iniciarExamen({ ...DATA.config, cantidad: 40, temas: Object.keys(TEMAS), tipo: "todas", modo: "examen", tiempo: true, minutos: 60, soloFalladas: false }, "Simulacro de 40 preguntas");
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
  function viewNuevo() {
    setHeader("Nuevo examen", "Configura tu examen de práctica");
    const c = DATA.config;
    const draw = () => {
      const pool = poolFor(c);
      const n = Math.min(c.cantidad, pool.length);
      $("#view").innerHTML = `
      <div class="grid g-21">
        <div class="card">
          <div class="field"><span class="field-title">Número de preguntas</span>
            <div class="chips">${[10, 15, 20, 25, 30, 50, 100, BANCO.length].map(v => `<button class="chip ${c.cantidad === v ? "on" : ""}" data-cant="${v}">${v}</button>`).join("")}</div>
          </div>
          <div class="field"><span class="field-title">Modo</span>
            <div class="mode-cards">
              <div role="button" tabindex="0" class="mode ${c.modo === "practica" ? "on" : ""}" data-modo="practica"><b>${ico("eye")}Práctica</b><span>Ves la respuesta correcta y la explicación al instante después de cada pregunta.</span></div>
              <div role="button" tabindex="0" class="mode ${c.modo === "examen" ? "on" : ""}" data-modo="examen"><b>${ico("graduation")}Examen real</b><span>Respondes todo y ves respuestas, explicaciones y nota al final.</span></div>
            </div>
          </div>
          <div class="field"><span class="field-title">Secciones <button class="btn btn-sm btn-ghost" id="allT" style="margin-left:8px">${c.temas.length === Object.keys(TEMAS).length ? "Quitar todos" : "Todos"}</button></span>
            <div class="check-grid">${Object.entries(TEMAS).map(([k, t]) => {
              const on = c.temas.includes(k);
              return `<label role="checkbox" tabindex="0" aria-checked="${on}" class="check ${on ? "on" : ""}" data-tema="${k}"><span class="box">${ico("check")}</span><span><b style="font-size:14px">${t.nombre}</b><small>${BANCO.filter(q => q.tema === k).length} preguntas</small></span></label>`;
            }).join("")}</div>
          </div>
          <div class="field"><span class="field-title">Tipo de pregunta</span>
            <div class="chips">${[["todas", `Todas (${BANCO.length})`], ...Object.entries(TIPOS).map(([k, l]) => [k, `${l} (${CNT(k)})`])].map(([k, l]) => `<button class="chip ${c.tipo === k ? "on" : ""}" data-tipo="${k}">${l}</button>`).join("")}</div>
          </div>
          <div class="field" style="display:flex;flex-direction:column;gap:14px">
            <div role="switch" tabindex="0" aria-checked="${c.tiempo}" class="toggle ${c.tiempo ? "on" : ""}" id="tgTime"><span class="sw"></span><span><b>Tiempo límite</b> <span class="muted">— el examen se entrega solo al acabarse</span></span></div>
            ${c.tiempo ? `<div class="row" style="padding-left:54px"><input type="number" min="1" max="240" class="num-input" id="mins" value="${c.minutos}"><span class="muted">minutos</span></div>` : ""}
            <div role="switch" tabindex="0" aria-checked="${c.ordenDoc}" class="toggle ${c.ordenDoc ? "on" : ""}" id="tgEx"><span class="sw"></span><span><b>Opciones en orden fijo</b> <span class="muted">— A, B, C y D siempre en el mismo lugar</span></span></div>
            <div role="switch" tabindex="0" aria-checked="${c.soloFalladas}" class="toggle ${c.soloFalladas ? "on" : ""}" id="tgFall"><span class="sw"></span><span><b>Solo preguntas que fallé</b> <span class="muted">— ${falladasIds().length} disponibles</span></span></div>
          </div>
        </div>
        <div>
          <div class="card" style="position:sticky;top:20px">
            <h3>${ico("flag")}Resumen</h3>
            <div class="summary-box">
              <div class="big">${n}</div>
              <div class="muted">preguntas aleatorias de ${pool.length} disponibles</div>
            </div>
            <ul style="padding-left:18px;color:var(--text-2);font-size:14px;margin:14px 0">
              <li>Modo: <b>${c.modo === "practica" ? "Práctica (respuestas al instante)" : "Examen real"}</b></li>
              <li>Tiempo: <b>${c.tiempo ? c.minutos + " min" : "sin límite"}</b></li>
              <li>${c.ordenDoc ? "Preguntas al azar; opciones en orden fijo" : "Preguntas y opciones en orden aleatorio"}</li>
              <li>Nota sobre 100 · se aprueba con ${NOTA_APROBAR}</li>
            </ul>
            ${n < c.cantidad && pool.length ? `<p style="font-size:13px;color:var(--warn)">Solo hay ${pool.length} preguntas con estos filtros.</p>` : ""}
            <button class="btn btn-primary btn-lg" style="width:100%" id="start" ${n ? "" : "disabled"}>${ico("play")}Comenzar examen</button>
            ${!n ? `<p style="font-size:13px;color:var(--bad);margin-bottom:0">No hay preguntas con estos filtros.</p>` : ""}
          </div>
        </div>
      </div>`;
      $$("[data-cant]").forEach(b => b.onclick = () => { c.cantidad = +b.dataset.cant; save(); draw(); });
      $$("[data-modo]").forEach(b => b.onclick = () => { c.modo = b.dataset.modo; save(); draw(); });
      $$("[data-tipo]").forEach(b => b.onclick = () => { c.tipo = b.dataset.tipo; save(); draw(); });
      $$("[data-tema]").forEach(b => b.onclick = e => { e.preventDefault(); const k = b.dataset.tema; c.temas = c.temas.includes(k) ? c.temas.filter(x => x !== k) : [...c.temas, k]; save(); draw(); });
      $("#allT").onclick = () => { c.temas = c.temas.length === Object.keys(TEMAS).length ? [] : Object.keys(TEMAS); save(); draw(); };
      $("#tgTime").onclick = () => { c.tiempo = !c.tiempo; save(); draw(); };
      $("#tgEx").onclick = () => { c.ordenDoc = !c.ordenDoc; save(); draw(); };
      $("#tgFall").onclick = () => { c.soloFalladas = !c.soloFalladas; save(); draw(); };
      const m = $("#mins"); if (m) m.onchange = () => { c.minutos = Math.max(1, Math.min(240, +m.value || 20)); save(); draw(); };
      $("#start").onclick = () => iniciarExamen(c, "Examen personalizado");
    };
    draw();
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
    if (!E) { go("nuevo"); return; }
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
              <span class="pill">${TIPOS[q.tipo]}</span>
            </div>
            ${q.tipo === "co" ? `<div class="co-ask">Apacha el concepto que corresponde a esta definición</div>` : ""}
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
              <button class="btn btn-primary" data-go="nuevo">${ico("play")}Nuevo examen</button>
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

  /* =================== VISTA: BANCO =================== */
  function viewBanco() {
    setHeader("Banco de preguntas", `${BANCO.length} preguntas con su respuesta y explicación`);
    let q = "", tema = "", tipo = "", mostrar = true;
    $("#view").innerHTML = `
      <div class="card">
        <div class="row">
          <div class="search">${ico("search")}<input id="bq" aria-label="Buscar en el banco" placeholder="Buscar: Giffen, elasticidad, margen, misión..."></div>
          <select class="sel" id="bt" aria-label="Sección"><option value="">Todas las secciones</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join("")}</select>
          <select class="sel" id="bty" aria-label="Tipo"><option value="">Todos los tipos</option>${Object.entries(TIPOS).map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select>
        </div>
        <div class="row" style="margin-top:12px">
          <div role="switch" tabindex="0" class="toggle on" id="bshow"><span class="sw"></span><b>Mostrar respuestas</b></div>
          <div class="spacer"></div><span class="muted" id="bcount"></span>
        </div>
      </div>
      <div class="mt" id="blist"></div>`;
    const draw = () => {
      const qq = q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      const list = BANCO.filter(x => (!tema || x.tema === tema) && (!tipo || x.tipo === tipo) &&
        (!qq || norm(x.pregunta + " " + x.opciones.join(" ") + " " + x.explicacion).includes(qq)));
      $("#bcount").textContent = `${list.length} resultado(s)`;
      $("#blist").className = "mt " + (mostrar ? "" : "hidden-ans");
      $("#blist").innerHTML = list.length ? list.map(x => {
        const s = DATA.stats[x.id];
        return `<div class="bank-item">
          <div class="row"><span class="q-num">Pregunta ${x.n}</span><span class="pill"><span class="dot" style="background:${TEMAS[x.tema].color}"></span>${TEMAS[x.tema].nombre}</span><span class="pill">${TIPOS[x.tipo]}</span>${s ? `<span class="pill ${s.ultimo ? "pill-ok" : "pill-bad"}">${s.aciertos}✓ ${s.fallos}✗</span>` : ""}</div>
          <div class="bq">${esc(x.pregunta)}</div>
          <ul class="bopts">${x.opciones.map((o, i) => `<li class="${i === x.correcta ? "c" : ""}">${x.tipo !== "vf" ? `<b>${LETRAS[i]})</b> ` : ""}${esc(o)}</li>`).join("")}</ul>
          <div class="bx">${esc(x.explicacion)} <span class="muted">— ${esc(x.fuente)}</span></div>
        </div>`;
      }).join("") : `<div class="card empty">${ico("search")}Sin resultados.</div>`;
    };
    $("#bq").oninput = e => { q = e.target.value; draw(); };
    $("#bt").onchange = e => { tema = e.target.value; draw(); };
    $("#bty").onchange = e => { tipo = e.target.value; draw(); };
    $("#bshow").onclick = e => { mostrar = !mostrar; e.currentTarget.classList.toggle("on", mostrar); draw(); };
    draw();
  }

  /* =================== VISTA: TARJETAS =================== */
  function viewTarjetas() {
    setHeader("Tarjetas de repaso", "Lee la pregunta, piensa la respuesta y voltea la tarjeta");
    let tema = "", deck = [], i = 0, flip = false, fuente = "quince";
    const MAZO = { quince: BANCO.filter(q => q.id <= 15), conceptos: BANCO.filter(q => q.tipo === "co"), banco: BANCO.filter(q => q.tipo === "mc"), casos: BANCO.filter(q => q.tipo === "si" || q.tipo === "ca") };
    const build = () => { deck = shuffle(MAZO[fuente].filter(x => !tema || x.tema === tema)); i = 0; flip = false; };
    build();
    $("#view").innerHTML = `
      <div class="row" style="justify-content:center;margin-bottom:18px">
        <select class="sel" id="fsrc" aria-label="Mazo"><option value="quince">Las 15 definiciones del parcial</option><option value="conceptos">Definiciones con otras palabras (${CNT("co")})</option><option value="banco">Preguntas del documento (${CNT("mc")})</option><option value="casos">Cálculos y casos (${CNT("ca") + CNT("si")})</option></select>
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
    $("#fsrc").onchange = e => { fuente = e.target.value; build(); draw(); };
    document.onkeydown = e => {
      if (current !== "tarjetas") return;
      if (e.target.tagName === "SELECT") return;
      if (e.key === " ") { e.preventDefault(); $("#fc").click(); }
      if (e.key === "ArrowRight") $("#fnx").click();
      if (e.key === "ArrowLeft") $("#fp").click();
    };
    draw();
  }

  /* =================== VISTA: RESÚMENES =================== */
  let temaSel = "s1";
  function viewTemas() {
    setHeader("Resúmenes por sección", "Lo esencial de cada sección y lo que más se confunde");
    const keys = Object.keys(RESUMENES);
    const draw = () => {
      const n = BANCO.filter(q => q.tema === temaSel).length;
      $("#view").innerHTML = `
        <div class="tabs topic-tabs">${keys.map(k => `<button data-t="${k}" class="${k === temaSel ? "on" : ""}"><span class="dot" style="background:${TEMAS[k].color}"></span>${TEMAS[k].nombre}</button>`).join("")}</div>
        <div class="card mt resumen">${RESUMENES[temaSel]}</div>
        <div class="row mt">
          <button class="btn btn-primary" id="practT">${ico("play")}Practicar esta sección (${n} preguntas)</button>
          <button class="btn btn-ghost" data-go="tarjetas">${ico("cards")}Tarjetas</button>
        </div>`;
      pinta($("#view"));
      $$(".resumen .stack td").forEach(c => { c.dataset.l = c.closest("table").rows[0].cells[c.cellIndex].textContent; });
      $$(".topic-tabs [data-t]").forEach(b => b.onclick = () => { temaSel = b.dataset.t; draw(); window.scrollTo({ top: 0 }); });
      $("#practT").onclick = () => iniciarExamen({ ...DATA.config, cantidad: n, temas: [temaSel], tipo: "todas", modo: "practica", tiempo: false, soloFalladas: false }, "Práctica: " + TEMAS[temaSel].nombre);
    };
    draw();
  }

  /* =================== VISTA: HOJA ORIGINAL =================== */
  let hojaVer = false;
  function viewHoja() {
    const H = DATA.hoja;
    const cont = () => { const v = Object.entries(H); $("#hcount").textContent = `${v.length}/${DOC.length} respondidas · ${v.filter(([n, r]) => DOC[n - 1].c === r).length} correctas`; $("#hbar").style.width = v.length / DOC.length * 100 + "%"; };
    setHeader("Preguntas del documento", `${DOC.length} preguntas: las 15 definiciones textuales, los dos problemas y diversificación`,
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
      <div class="card mt row"><b>¿Ya la dominas?</b><div class="spacer"></div><button class="btn btn-primary" id="hsim">${ico("graduation")}Hacer el simulacro de 40</button></div>`;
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

  /* =================== VISTA: CALCULADORA Y EJERCICIOS =================== */
  function viewLab() {
    const L = DATA.lab;
    setHeader("Calculadora y ejercicios", "Cambia los números, mira el procedimiento y practica con problemas nuevos");
    const tabs = [["pe", "Punto de equilibrio"], ["er", "Estado de resultados"], ["ej", "Ejercicios nuevos"]];
    $("#view").innerHTML = `<div class="tabs" id="ltabs">${tabs.map(([k, t]) => `<button data-l="${k}" class="${L.tab === k ? "on" : ""}">${t}</button>`).join("")}</div><div id="lbody"></div>`;
    $$("#ltabs button").forEach(b => b.onclick = () => { L.tab = b.dataset.l; save(); viewLab(); });
    ({ pe: labPE, er: labER, ej: labEj })[L.tab]();
  }
  const irTema = t => { const b = $("#lres"); if (b) b.onclick = () => { temaSel = t; go("temas"); }; };
  const campo = (k, t, v, u) => `<label class="campo" for="c-${k}"><span>${t}</span><span class="ent">${u !== "%" && u ? `<i>${u}</i>` : ""}<input type="number" inputmode="decimal" min="0" step="any" id="c-${k}" data-k="${k}" value="${esc(v)}">${u === "%" ? "<i>%</i>" : ""}</span></label>`;
  const leer = (o, f) => $$("#lbody [data-k]").forEach(e => e.oninput = () => { const v = parseFloat(e.value); o[e.dataset.k] = isFinite(v) && v >= 0 ? Math.min(v, e.dataset.k.length === 1 && "itr".includes(e.dataset.k) ? 100 : 1e9) : 0; save(); f(); });
  function pasosPE(d) {
    const x = calcPE(d);
    if (x.pe === null) return `<p>P − CV = ${nf(d.p, 2)} − ${nf(d.cv, 2)} = <b>${Qz(x.m)}</b>. Sin margen positivo no hay punto de equilibrio.</p>`;
    const u = v => nf(v, Number.isInteger(+v.toFixed(6)) ? 0 : 2), sube = v => Number.isInteger(+v.toFixed(6)) ? "" : ` <span class="muted">(en la práctica, ${nf(Math.ceil(v))})</span>`;
    return `<h3>Margen de contribución</h3><p class="fm">${nf(d.p, 2)} − ${nf(d.cv, 2)} = <mark>${Qz(x.m)}</mark></p>
      <h3>Punto de equilibrio</h3><p class="fm">${fr(nf(d.cf), nf(x.m, 2))} = <mark>${u(x.pe)} unidades</mark>${sube(x.pe)}</p><p>En quetzales: <b>${Qz(x.peq)}</b></p>
      <h3>Para ganar ${Qz(d.meta)}</h3><p class="fm">${fr(nf(d.cf) + " + " + nf(d.meta), nf(x.m, 2))} = <mark>${u(x.qm)} unidades</mark>${sube(x.qm)}</p><p>En quetzales: <b>${Qz(x.qm * d.p)}</b></p>
      <h3>Al vender ${nf(d.q)} unidades</h3><p>${nf(x.it)} − ${nf(x.cvt)} − ${nf(d.cf)}</p><p class="res ${x.g < 0 ? "bad" : "ok"}">${Math.abs(x.g) < .005 ? "No gana ni pierde" : (x.g < 0 ? "Pierde " : "Gana ") + Qz(Math.abs(x.g))}</p>`;
  }
  function labPE() {
    const L = DATA.lab, d = L.pe;
    $("#lbody").innerHTML = `<div class="grid g-12"><div class="card"><h2 class="lab-h">Datos del problema</h2>${campo("p", "Precio de venta (P)", d.p, "Q")}${campo("cv", "Costo variable por unidad (CV)", d.cv, "Q")}${campo("cf", "Costos fijos (CF)", d.cf, "Q")}${campo("meta", "Ganancia deseada", d.meta, "Q")}${campo("q", "Unidades vendidas", d.q, "")}
      <button class="btn btn-ghost mt" id="lreset">${ico("refresh")}Volver a El Trigal</button></div>
      <div class="card resumen pasos" id="pasos"></div></div>
      <div class="card mt"><h2 class="lab-h">Gráfica</h2><div class="gpe" id="gpe"></div><p class="mut">La zona roja es pérdida y la verde es ganancia. El punto morado son las unidades vendidas.</p></div>
      <div class="row mt"><button class="btn btn-primary" id="lres">${ico("layers")}Ver el problema resuelto</button></div>`;
    const draw = () => { $("#pasos").innerHTML = pasosPE(d); const g = $("#gpe"); g.innerHTML = grafPE(d, Math.max(280, Math.round(g.clientWidth))); };
    leer(d, draw); $("#lreset").onclick = () => { L.pe = { ...TRIGAL }; save(); viewLab(); };
    irTema("s5"); draw();
  }
  function labER() {
    const L = DATA.lab, d = L.er;
    $("#lbody").innerHTML = `<div class="grid g-12"><div class="card"><h2 class="lab-h">Datos de la empresa</h2>${campo("u", "Unidades vendidas", d.u, "")}${campo("p", "Precio de venta", d.p, "Q")}${campo("c", "Costo por unidad", d.c, "Q")}${campo("g", "Gastos administrativos", d.g, "Q")}${campo("i", "Intereses", d.i, "%")}${campo("t", "Impuestos", d.t, "%")}${campo("r", "Utilidades a repartir", d.r, "%")}
      <button class="btn btn-ghost mt" id="lreset">${ico("refresh")}Volver a La Gomera</button></div>
      <div class="card"><h2 class="lab-h">Estado de resultados</h2><div id="tabla"></div><p class="mut" id="ernota"></p></div></div>
      <div class="row mt"><button class="btn btn-primary" id="lres">${ico("layers")}Ver el problema resuelto</button></div>`;
    const draw = () => { $("#tabla").innerHTML = tablaER(d); $("#ernota").textContent = calcER(d).o < 0 ? "Con pérdida, esta calculadora no aplica intereses, impuestos ni reparto." : "Igual que en el documento, los intereses se calculan sobre la ganancia antes de intereses e impuestos."; };
    leer(d, draw); $("#lreset").onclick = () => { L.er = { ...GOMERA }; save(); viewLab(); };
    irTema("s6"); draw();
  }
  /* ---------- Ejercicios con números al azar ---------- */
  const al = a => a[Math.floor(Math.random() * a.length)];
  const NEG = [["Una panadería", "bandejas de pan"], ["Un vivero", "pilones"], ["Una quesería", "libras de queso"], ["Un apiario", "frascos de miel"], ["Una tostaduría", "bolsas de café"]];
  const FIN = ["Finca El Rosario", "Finca Santa Elena", "Finca Las Nubes", "Finca San Miguel"];
  function nuevoEj(t) {
    if (t === "pe") {
      const m = al([5, 8, 10, 15, 20, 25, 40]), cv = al([10, 15, 20, 30, 35, 45, 60]), pe = al([400, 500, 600, 800, 1000, 1200, 1500]), k = al([50, 100, 200]);
      return { t, n: Math.floor(Math.random() * NEG.length), d: { p: cv + m, cv, cf: m * pe, meta: m * k, q: pe + al([-200, -100, 100, 200, 300]) }, r: {}, ok: false };
    }
    const c = al([10, 15, 20, 25, 30]), mu = al([10, 15, 20, 25]), u = al([1000, 1500, 2000, 2400, 3000]);
    return { t: "er", n: Math.floor(Math.random() * FIN.length), d: { u, p: c + mu, c, g: Math.round(u * mu * al([.3, .4, .5, .6]) / 1000) * 1000, i: al([4, 5, 8, 10]), t: al([5, 10, 25]), r: al([20, 30, 40, 50]) }, r: {}, ok: false };
  }
  function labEj() {
    const L = DATA.lab; if (!L.ej) { L.ej = nuevoEj("pe"); save(); }
    const E = L.ej, d = E.d, pe = E.t === "pe", x = pe ? calcPE(d) : calcER(d), neg = NEG[E.n] || NEG[0];
    const F = pe ? [["m", "Margen de contribución", x.m, "Q"], ["pe", "Punto de equilibrio en unidades", x.pe, ""], ["peq", "Punto de equilibrio en quetzales", x.peq, "Q"], ["qm", `Unidades para ganar Q${nf(d.meta)}`, x.qm, ""], ["g", `Resultado con ${nf(d.q)} unidades (si pierde, con signo menos)`, x.g, "Q"]]
      : [["b", "Ganancia bruta", x.b, "Q"], ["o", "Ganancia antes de intereses e impuestos", x.o, "Q"], ["a", "Ganancia antes de impuestos", x.a, "Q"], ["n", "Ganancia neta sin repartir", x.n, "Q"], ["ret", "Ganancia neta retenida", x.ret, "Q"]];
    const enun = pe ? `${neg[0]} vende ${neg[1]} a <b>Q${nf(d.p, 2)}</b> cada unidad. El costo variable es de <b>Q${nf(d.cv, 2)}</b> por unidad y los costos fijos son de <b>Q${nf(d.cf, 2)}</b>.`
      : `La ${FIN[E.n] || FIN[0]} vendió <b>${nf(d.u)}</b> unidades a <b>Q${nf(d.p, 2)}</b>. Producir cada una costó <b>Q${nf(d.c, 2)}</b>. Tuvo gastos administrativos de <b>Q${nf(d.g, 2)}</b>, paga <b>${d.i}%</b> de intereses, <b>${d.t}%</b> de impuestos y reparte el <b>${d.r}%</b> de utilidades.`;
    const val = k => { const t = String(E.r[k] ?? "").replace(/[Qq,\s]/g, "").replace("−", "-"); return t === "" ? null : Number(t); };
    const bien = f => { const v = val(f[0]); return v !== null && Math.abs(v - f[2]) < .011; };
    $("#lbody").innerHTML = `<div class="row" style="margin-bottom:16px"><button class="btn btn-ghost" data-nv="pe">${ico("shuffle")}Otro de punto de equilibrio</button><button class="btn btn-ghost" data-nv="er">${ico("shuffle")}Otro de estado de resultados</button></div>
      <div class="grid g-2"><div class="card"><h2 class="lab-h">${pe ? "Punto de equilibrio" : "Estado de resultados"}</h2><p class="enun">${enun}</p>
      ${F.map(f => { const k = f[0], b = bien(f); return `<label class="campo ${E.ok ? (b ? "ok" : "bad") : ""}" for="e-${k}"><span>${f[1]}</span><span class="ent">${f[3] ? `<i>${f[3]}</i>` : ""}<input type="text" inputmode="text" autocomplete="off" id="e-${k}" data-e="${k}" value="${esc(E.r[k] ?? "")}"></span>${E.ok ? `<em>${ico(b ? "check" : "x")}${b ? "Correcto" : "Es " + (f[3] ? Qz(f[2]) : nf(f[2]))}</em>` : ""}</label>`; }).join("")}
      <button class="btn btn-primary mt" id="erev">${ico("check")}Revisar respuestas</button></div>
      <div class="card resumen pasos">${E.ok ? `<div class="res ${F.every(bien) ? "ok" : "bad"}">${F.filter(bien).length} de ${F.length} correctas</div>${pe ? pasosPE(d) : tablaER(d)}` : `<h2>Procedimiento</h2><p>Resuélvelo en papel, escribe tus respuestas y revisa. Aquí aparece el procedimiento completo.</p><h3>Fórmulas</h3>${pe ? `<p class="fm">Margen = P − CV</p><p class="fm">PE = ${fr("CF", "P − CV")}</p><p class="fm">Unidades = ${fr("CF + Ganancia", "P − CV")}</p>` : `<ol><li>Ventas − costos = ganancia bruta</li><li>− gastos administrativos</li><li>− intereses (% del paso 2)</li><li>− impuestos (% del paso 3)</li><li>− utilidades (% del paso 4)</li></ol>`}`}</div></div>`;
    $$("[data-e]").forEach(e => e.oninput = () => { E.r[e.dataset.e] = e.value; save(); });
    $$("[data-nv]").forEach(b => b.onclick = () => { L.ej = nuevoEj(b.dataset.nv); save(); labEj(); });
    $("#erev").onclick = () => { if (!F.some(f => val(f[0]) !== null)) { toast("Escribe al menos una respuesta"); return; } E.ok = true; save(); labEj(); };
  }

  /* =================== VISTA: APACHA EL CONCEPTO =================== */
  let coSec = "", coDeck = [], coI = 0, coR = null, coOk = 0, coRacha = 0, coOrden = [];
  function coNuevo(lista) { coDeck = shuffle(lista || BANCO.filter(q => q.tipo === "co" && (!coSec || q.tema === coSec))); coI = 0; coOk = 0; coRacha = 0; coMal = []; coPaso(); }
  let coMal = [];
  function coPaso() { coR = null; if (coDeck[coI]) coOrden = ordenar(coDeck[coI]); }
  function viewConceptos() {
    setHeader("Apacha el concepto", "Lee la definición y apacha el término correcto");
    if (!coDeck.length) coNuevo();
    const draw = () => {
      const q = coDeck[coI], fin = !q, rev = coR !== null;
      $("#view").innerHTML = `
        <div class="row" style="margin-bottom:16px"><select class="sel" id="cosec" aria-label="Sección"><option value="">Todas las secciones (${CNT("co")})</option>${Object.entries(TEMAS).map(([k, t]) => `<option value="${k}" ${k === coSec ? "selected" : ""}>${t.nombre} (${BANCO.filter(x => x.tipo === "co" && x.tema === k).length})</option>`).join("")}</select>
          <button class="btn btn-ghost" id="cosh">${ico("shuffle")}Mezclar y reiniciar</button></div>
        <div class="exam-head"><span class="q-num">${fin ? "Terminado" : `${coI + 1} de ${coDeck.length}`}</span><div class="progress"><span style="width:${(coI + (rev ? 1 : 0)) / coDeck.length * 100}%"></span></div><span class="score-live">${coOk} correctas · racha ${coRacha}</span></div>
        ${fin ? `<div class="card empty"><div class="verdict ${coOk / coDeck.length >= .61 ? "ok" : "bad"}">${coOk} de ${coDeck.length} correctas</div><p>${coMal.length ? "Repite las que fallaste hasta que salgan todas." : "Todas correctas. Prueba otra sección."}</p><div class="row" style="justify-content:center">${coMal.length ? `<button class="btn btn-primary" id="comal">${ico("refresh")}Repetir las ${coMal.length} falladas</button>` : ""}<button class="btn btn-ghost" id="coag">${ico("shuffle")}Jugar de nuevo</button></div></div>`
        : `<div class="card qcard co"><div class="q-meta"><span class="pill"><span class="dot" style="background:${TEMAS[q.tema].color}"></span>${TEMAS[q.tema].nombre}</span></div>
          <div class="q-text">${esc(q.pregunta)}</div>
          <div class="opts">${coOrden.map((o, p) => { const c = rev ? (o === q.correcta ? "right" : o === coR ? "wrong" : "") : ""; return `<button class="opt ${c}" data-co="${o}" ${rev ? "disabled" : ""}><span class="k">${LETRAS[p]}</span><span>${esc(q.opciones[o])}</span>${c ? ico(c === "right" ? "check" : "x", "ico-r") : ""}</button>`; }).join("")}</div>
          ${rev ? `<div class="feedback ${coR === q.correcta ? "ok" : "bad"}"><div class="fb-title">${ico(coR === q.correcta ? "check" : "x")}${coR === q.correcta ? "¡Correcto!" : "Incorrecto · es " + esc(q.opciones[q.correcta])}</div><div>${esc(q.explicacion)}</div><div class="fb-src">${ico("source")}${esc(q.fuente)}</div></div>` : ""}
          <div class="q-nav"><span></span><button class="btn btn-primary" id="conx" ${rev ? "" : "disabled"}>${coI === coDeck.length - 1 ? "Ver resultado" : "Siguiente"}${ico("arrowR")}</button></div></div>
          <p class="kbd-hint">Atajos: <kbd>1-4</kbd> responder · <kbd>Enter</kbd> siguiente</p>`}`;
      const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
      $$("[data-co]").forEach(b => b.onclick = () => pick(+b.dataset.co));
      on("#conx", next); on("#cosh", () => { coNuevo(); draw(); }); on("#coag", () => { coNuevo(); draw(); }); on("#comal", () => { coNuevo(coMal); draw(); });
      $("#cosec").onchange = e => { coSec = e.target.value; coNuevo(); draw(); };
    };
    const pick = o => { const q = coDeck[coI]; if (!q || coR !== null) return; coR = o; const ok = o === q.correcta; if (ok) { coOk++; coRacha++; } else { coRacha = 0; coMal.push(q); } anotar(q.id, ok); save(); draw(); $("#conx").focus({ preventScroll: true }); };
    const next = () => { if (coR === null) return; coI++; coPaso(); draw(); };
    draw();
    document.onkeydown = e => {
      if (current !== "conceptos" || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === "SELECT") return;
      const p = "1234".indexOf(e.key); if (p >= 0 && coDeck[coI]) pick(coOrden[p]);
      if (e.key === "Enter" && e.target.tagName !== "BUTTON") next();
    };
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
        : `<div class="empty">${ico("history")}Todavía no hay exámenes guardados.<div class="mt"><button class="btn btn-primary" data-go="nuevo">${ico("play")}Hacer mi primer examen</button></div></div>`}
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
        DATA = Object.assign(defaultData(), x); DATA.config = Object.assign(defaultData().config, x.config || {}); DATA.lab = Object.assign(defaultData().lab, x.lab || {});
        save(); close(); go("historial"); toast("Respaldo cargado");
      } catch (err) { toast("Ese texto no es un respaldo válido"); }
    };
  }

  /* La gráfica se redibuja si cambia el ancho */
  let anchoW = innerWidth, rz;
  addEventListener("resize", () => { if (innerWidth === anchoW) return; anchoW = innerWidth; clearTimeout(rz); rz = setTimeout(() => { if (current === "temas") pinta($("#view")); const g = $("#gpe"); if (current === "lab" && g) g.innerHTML = grafPE(DATA.lab.pe, Math.max(280, Math.round(g.clientWidth))); }, 150); });

  /* ---------- Inicio ---------- */
  load();
  go("panel");
})();
