/* Cálculos, gráfica y resúmenes por sección */
const nf = (v, d = 0) => Number(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const Qz = v => (v < -0.004 ? "−" : "") + "Q" + nf(Math.abs(v), 2);
const TRIGAL = { p: 75, cv: 50, cf: 40000, meta: 5000, q: 2000 };
const GOMERA = { u: 2000, p: 40, c: 20, g: 20000, i: 5, t: 10, r: 50 };

/* Punto de equilibrio */
function calcPE(d) {
  const m = d.p - d.cv, pe = m > 0 ? d.cf / m : null;
  return { m, pe, peq: pe === null ? null : pe * d.p, qm: m > 0 ? (d.cf + d.meta) / m : null, it: d.q * d.p, cvt: d.q * d.cv, g: d.q * m - d.cf };
}
/* Estado de resultados. El interés es un % de la ganancia antes de intereses, como en el documento. */
function calcER(d) {
  const v = d.u * d.p, c = d.u * d.c, b = v - c, o = b - d.g, i = Math.max(0, o) * d.i / 100, a = o - i, t = Math.max(0, a) * d.t / 100, n = a - t, r = Math.max(0, n) * d.r / 100;
  return { v, c, b, o, i, a, t, n, r, ret: n - r };
}
function tablaER(d) {
  const x = calcER(d), f = (cls, l, s, v) => `<tr class="${cls}"><td>${l}${s ? `<small>${s}</small>` : ""}</td><td>${Qz(v)}</td></tr>`;
  return `<table class="er"><tbody>${[
    f("", "Ventas (ingresos)", `${nf(d.u)} × ${d.p}`, x.v), f("", "(−) Costos de lo vendido", `${nf(d.u)} × ${d.c}`, x.c), f("s", "Ganancia bruta", "", x.b),
    f("", "(−) Gastos administrativos", "", d.g), f("s", "Ganancia antes de intereses e impuestos", "", x.o),
    f("", "(−) Intereses", d.i + "%", x.i), f("s", "Ganancia antes de impuestos", "", x.a), f("", "(−) Impuestos", d.t + "%", x.t),
    f("t", "Ganancia neta sin repartir", "", x.n), f("", "(−) Utilidades repartidas", d.r + "%", x.r), f("t", "Ganancia neta retenida", "", x.ret)].join("")}</tbody></table>`;
}
/* Gráfica dibujada al ancho real, para que el texto no se encoja en el teléfono */
function grafPE(d, W) {
  const x = calcPE(d);
  if (x.pe === null) return `<div class="empty">El precio debe ser mayor que el costo variable. Si no, cada venta aumenta la pérdida y no hay punto de equilibrio.</div>`;
  const H = W < 480 ? 330 : 400, L = 72, R = 104, T = 30, B = 46;
  const xm = Math.max(x.pe * 1.45, d.q * 1.15, 10), ym = Math.max(xm * d.p, d.cf + xm * d.cv) * 1.03;
  const X = v => L + v / xm * (W - L - R), Y = v => H - B - v / ym * (H - T - B), pt = (a, b) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`;
  const lin = [["Ingreso total", "--it", 0, d.p], ["Costo total", "--ct", d.cf, d.cv], ["Costo variable", "--cvv", 0, d.cv], ["Costo fijo", "--cff", d.cf, 0]];
  const et = lin.map(l => ({ l, y: Y(l[2] + l[3] * xm) })).sort((a, b) => a.y - b.y);
  et.forEach((e, i) => { if (i && e.y - et[i - 1].y < 18) e.y = et[i - 1].y + 18; });
  const ex = et[3].y - (H - B - 2); if (ex > 0) et.forEach(e => e.y -= ex);
  const marca = (q, y, c) => `<path d="M${L} ${Y(y)}H${X(q)}V${H - B}" fill="none" stroke="var(--muted)" stroke-dasharray="3 4"/><circle cx="${X(q)}" cy="${Y(y)}" r="6" fill="${c}" stroke="var(--surface)" stroke-width="2"/>`;
  const cerca = Math.abs(X(d.q) - X(x.pe)) < 46, yc = Math.abs(Y(x.it) - Y(x.peq)) < 16, ver = d.q > 0;
  const ycf = Math.abs(Y(d.cf) - Y(x.peq)) >= 16 && (!ver || Math.abs(Y(d.cf) - Y(x.it)) >= 16);
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Punto de equilibrio en ${nf(x.pe)} unidades y ${Qz(x.peq)}">
    <path d="M${pt(0, 0)}L${pt(0, d.cf)}L${pt(x.pe, x.peq)}z" fill="var(--bad)" opacity=".13"/><path d="M${pt(x.pe, x.peq)}L${pt(xm, xm * d.p)}L${pt(xm, d.cf + xm * d.cv)}z" fill="var(--ok)" opacity=".2"/>
    <path d="M${L} ${T - 8}V${H - B}H${W - R + 6}" fill="none" stroke="var(--text)" stroke-width="1.5"/>
    ${marca(x.pe, x.peq, "var(--text)")}${ver ? marca(d.q, x.it, "var(--accent)") : ""}
    ${lin.map(l => `<path d="M${pt(0, l[2])}L${pt(xm, l[2] + l[3] * xm)}" stroke="var(${l[1]})" stroke-width="3" fill="none"/>`).join("")}
    <circle cx="${X(x.pe)}" cy="${Y(x.peq)}" r="6" fill="var(--text)" stroke="var(--surface)" stroke-width="2"/>${ver ? `<circle cx="${X(d.q)}" cy="${Y(x.it)}" r="6" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>` : ""}
    <g font-size="13" font-weight="600">${et.map(e => `<text x="${W - R + 10}" y="${e.y + 4}" fill="var(${e.l[1]})">${e.l[0]}</text>`).join("")}</g>
    <g font-size="12.5" fill="var(--text-2)"><g text-anchor="end">${ycf ? `<text x="${L - 7}" y="${Y(d.cf) + 4}">Q${nf(d.cf)}</text>` : ""}<text x="${L - 7}" y="${Y(x.peq) + 4}" font-weight="700" fill="var(--text)">Q${nf(x.peq)}</text>${ver && !yc && Y(x.it) < H - B - 10 ? `<text x="${L - 7}" y="${Y(x.it) + 4}" fill="var(--accent)">Q${nf(x.it)}</text>` : ""}</g>
    <g text-anchor="middle"><text x="${X(x.pe)}" y="${H - B + 17}" font-weight="700" fill="var(--text)">${nf(x.pe)}</text>${ver ? `<text x="${X(d.q)}" y="${H - B + (cerca ? 33 : 17)}" fill="var(--accent)">${nf(d.q)}</text>` : ""}</g>
    <text x="${L}" y="${T - 15}" text-anchor="middle">Quetzales</text><text x="${W - R + 10}" y="${H - B + 17}">Unidades</text></g></svg>`;
}
const pinta = r => r.querySelectorAll("[data-gpe]").forEach(e => { e.innerHTML = grafPE(TRIGAL, Math.max(280, Math.round(e.clientWidth))); });

const fr = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const EJE = (a, b) => `<path d="M40 14V180H300" stroke="var(--muted)" stroke-width="2" fill="none"/><text x="46" y="20">${a}</text><text x="300" y="198" text-anchor="end">${b}</text>`;
const MERCADO = `<figure><svg viewBox="0 0 340 204" role="img" aria-label="La oferta sube, la demanda baja y se cruzan en el equilibrio"><g font-size="13" font-weight="600" fill="var(--text)">${EJE("Precio", "Cantidad")}<path d="M60 40L260 160" stroke="var(--ct)" stroke-width="3.500"/><path d="M60 160L260 40" stroke="var(--it)" stroke-width="3.500"/><path d="M40 100H160V180" stroke="var(--muted)" stroke-dasharray="4 4" fill="none"/><circle cx="160" cy="100" r="7"/><text x="266" y="44" fill="var(--it)">Oferta</text><text x="266" y="164" fill="var(--ct)">Demanda</text><text x="160" y="70" text-anchor="middle">Equilibrio</text></g></svg></figure>`;
const CONSUMO = `<figure><svg viewBox="0 0 340 204" role="img" aria-label="Curva de indiferencia tangente a la recta presupuestaria"><g font-size="13" font-weight="600" fill="var(--text)">${EJE("Bien A", "Bien B")}<path d="M40 50L240 180" stroke="var(--it)" stroke-width="3.500"/><path d="M78 34Q92 83.8 120 102Q165 131.250 290 140" stroke="var(--cff)" stroke-width="3.500" fill="none"/><text x="292" y="112" text-anchor="end" fill="var(--cff)">Curva de indiferencia</text><circle cx="120" cy="102" r="6"/><text x="48" y="172" fill="var(--it)">Recta presupuestaria</text></g></svg></figure>`;

const RESUMENES = {
s1: `<h2>Oferta, demanda y equilibrio</h2>${MERCADO}
<ul><li><b>Ley de la oferta:</b> si sube el precio, aumenta la cantidad ofrecida, con todo lo demás constante.</li><li><b>Equilibrio de mercado:</b> lo que se quiere comprar es igual a lo que se quiere vender.</li></ul>
<h3>Elasticidad</h3>
<table><tr><th>Concepto</th><th>Cómo reconocerlo</th></tr><tr><td><b>Demanda inelástica</b></td><td>Baja sensibilidad al precio. Coeficiente menor a uno.</td></tr><tr><td><b>Demanda elástica</b></td><td>Alta sensibilidad al precio. Coeficiente mayor a uno.</td></tr><tr><td><b>Elasticidad ingreso</b></td><td>Cómo cambia la cantidad demandada cuando cambian los ingresos.</td></tr></table>
<div class="key"><b>No lo confundas:</b> el equilibrio de <b>mercado</b> iguala oferta y demanda. El <b>punto de equilibrio</b> de una empresa iguala ingresos y costos.</div>`,
s2: `<h2>Utilidad y elección del consumidor</h2>
<ul><li><b>Utilidad total:</b> la satisfacción por toda la cantidad consumida.</li><li><b>Utilidad marginal decreciente:</b> cada unidad adicional satisface menos que la anterior.</li></ul>${CONSUMO}
<div class="compare"><div class="k"><b>Curva de indiferencia</b><p>Lo que le gusta: combinaciones con la misma satisfacción.</p></div><div class="l"><b>Recta presupuestaria</b><p>Lo que puede pagar: depende del ingreso y los precios.</p></div></div>`,
s3: `<h2>Tipos de bienes</h2>
<table><tr><th>Bien</th><th>Qué pasa</th><th>Ejemplo</th></tr><tr><td><b>Inferior</b></td><td>Sube el ingreso y baja su demanda</td><td>Ropa usada</td></tr><tr><td><b>Complementarios</b></td><td>Sube el precio de uno y baja la demanda del otro</td><td>Carro y gasolina</td></tr><tr><td><b>Giffen</b></td><td>Sube su precio y aumenta su consumo</td><td>Alimento básico en pobreza extrema</td></tr></table>
<div class="key"><b>Fíjate en qué cambia:</b> si cambia el <b>ingreso</b>, piensa en bien inferior. Si cambia el <b>precio del mismo bien</b> y se compra más, es Giffen. Si cambia el <b>precio de otro bien</b>, son complementarios.</div>
<p class="mut">También existen los bienes normales (sube el ingreso, sube su demanda) y los sustitutos (uno reemplaza al otro). No están en la lista del documento, pero ayudan a no confundirse.</p>`,
s4: `<h2>Sectores, producción y empresa</h2>
<table><tr><th>Sector</th><th>Qué hace</th><th>Ejemplo</th></tr><tr><td><b>Primario</b></td><td>Obtiene materia prima</td><td>Cultivo de trigo</td></tr><tr><td><b>Secundario</b></td><td>Transforma la materia prima en productos</td><td>Molino de harina</td></tr><tr><td><b>Terciario</b></td><td>Servicios, comercio y actividades intangibles</td><td>Tienda que vende el pan</td></tr></table>
<ul><li><b>Función de producción:</b> cantidad máxima de producto que se obtiene al combinar factores.</li><li><b>Misión:</b> propósito actual, razón de ser y actividad principal de la empresa.</li></ul>
<div class="key"><b>No lo confundas:</b> misión es lo que la empresa <b>hace hoy</b>. Visión es lo que <b>quiere llegar a ser</b>.</div>`,
s5: `<h2>Punto de equilibrio: Panadería El Trigal</h2>
<p><b>Datos:</b> precio Q75.00, costo variable Q50.00 y costos fijos Q40,000.00.</p>
<h3>1. Margen de contribución</h3><p class="fm">P − CV = 75 − 50 = <mark>Q25.00 por paquete</mark></p>
<h3>2. Punto de equilibrio</h3><p class="fm">${fr("CF", "P − CV")} = ${fr("40,000", "25")} = <mark>1,600 paquetes</mark></p><p>En quetzales: 1,600 × 75 = <b>Q120,000.00</b></p>
<h3>3. Ventas para ganar Q5,000.00</h3><p class="fm">${fr("CF + Ganancia", "P − CV")} = ${fr("45,000", "25")} = <mark>1,800 paquetes</mark></p><p>En quetzales: 1,800 × 75 = <b>Q135,000.00</b></p>
<h3>4. Ganancia al vender 2,000 paquetes</h3><p>150,000 − 100,000 − 40,000 = <b>Q10,000.00</b></p>
<h3>Gráfica</h3><div class="gpe" data-gpe></div>
<div class="key"><b>Para dibujarla:</b> el costo fijo es horizontal, el costo total arranca en el costo fijo y el ingreso total arranca en cero. Donde se cruzan ingreso total y costo total está el punto de equilibrio.</div>`,
s6: `<h2>Estado de resultados: Finca La Gomera</h2><p class="mut">Expresado en quetzales, del 1/01/26 al 31/12/26</p>${tablaER(GOMERA)}
<div class="key"><b>El orden:</b> ventas, costos, gastos administrativos, intereses, impuestos y utilidades. Cada porcentaje se aplica sobre la ganancia que quedó en el paso anterior.</div>
<p class="ojo"><b>Ojo con los impuestos.</b> El documento aplica el 10% después de restar los intereses (sobre Q19,000.00), y por eso la ganancia neta es de Q17,100.00. Si en clase lo aplican sobre los Q20,000.00, daría Q17,000.00. Confírmalo con tu catedrático.</p>`,
s7: `<h2>Diversificación de la empresa</h2><p>Diversificar es que una empresa empiece un <b>negocio nuevo</b>.</p>
<div class="compare"><div class="k"><b>Relacionada</b><p>El negocio nuevo se parece al actual. Una panadería que ahora también vende pasteles: mismo horno, misma harina y mismos clientes.</p><p><b>Sirve para</b> aprovechar lo que ya tiene y ya sabe hacer.</p></div><div class="l"><b>No relacionada</b><p>El negocio nuevo no se parece en nada. Una panadería que abre una venta de repuestos para carros.</p><p><b>Sirve para</b> repartir el riesgo: si uno va mal, el otro la sostiene.</p></div></div>
<div class="key"><b>Para una pregunta de desarrollo:</b> define diversificar, explica cada tipo con su ejemplo y cierra con para qué sirve cada uno.</div>`
};
