/* =========================================================
   LAS 15 PREGUNTAS — Economía General, segundo parcial
   Las definiciones van textuales y en su orden original.
   Formato: [sección, pregunta, correcta, [distractores], explicación, página]
   La posición A-D de la correcta la asigna colocar(), siempre igual para cada número.
   ========================================================= */
const SECCIONES = [
  "Oferta, demanda y equilibrio",
  "Utilidad y elección del consumidor",
  "Tipos de bienes",
  "Sectores, producción y empresa"
];
const PATRON = [1, 3, 0, 2, 3, 1, 2, 0, 2, 0, 3, 1, 0, 2, 1, 3];
const colocar = (n, ok, mal) => { const c = PATRON[n % PATRON.length], o = mal.slice(); o.splice(c, 0, ok); return { o, c }; };

const DOC_RAW = [
/* ---------- 1. Oferta, demanda y equilibrio ---------- */
[1, "Es la ley económica que establece que, manteniendo todo lo demás constante, la cantidad ofrecida de un bien aumenta a medida que sube su precio.", "Ley de la oferta", ["Ley de la demanda", "Equilibrio de mercado", "Ley de la utilidad marginal decreciente"], "La pista es «cantidad ofrecida»: el precio y la cantidad se mueven en la misma dirección.", 2],
[1, "Es la situación de mercado donde la cantidad que los compradores quieren comprar es exactamente igual a la cantidad que los vendedores quieren vender.", "Equilibrio de mercado", ["Punto de equilibrio de la empresa", "Demanda inelástica", "Recta presupuestaria"], "La cantidad demandada es igual a la cantidad ofrecida: no sobra ni falta producto.", 2],
[1, "Es el tipo de demanda que muestra una baja sensibilidad ante variaciones en el precio, resultando en un coeficiente de elasticidad menor a uno.", "Demanda inelástica", ["Demanda elástica", "Demanda unitaria", "Elasticidad ingreso de la demanda"], "Coeficiente menor a uno: la cantidad cambia en menor proporción que el precio.", 2],
[1, "Es el indicador económico que mide cómo varía la cantidad demandada de un bien ante cambios en los niveles de ingresos de los consumidores.", "Elasticidad ingreso de la demanda", ["Elasticidad precio de la demanda", "Elasticidad cruzada de la demanda", "Ley de la demanda"], "La pista es «niveles de ingresos». Si dijera «precio», sería la elasticidad precio.", 2],
/* ---------- 2. Utilidad ---------- */
[2, "Es la satisfacción total que obtiene un individuo por el consumo de una cantidad determinada de bienes o servicios.", "Utilidad total", ["Utilidad marginal", "Curva de indiferencia", "Ganancia bruta"], "Suma la satisfacción de todas las unidades consumidas, no solo de la última.", 3],
[2, "Es la ley que establece que a medida que se consume más de un bien, la utilidad obtenida por cada unidad adicional es cada vez menor.", "Ley de la utilidad marginal decreciente", ["Ley de la oferta", "Ley de la demanda", "Ley de los rendimientos decrecientes de la producción"], "«Cada unidad adicional» es marginal y «cada vez menor» es decreciente.", 3],
[2, "Es la línea que representa gráficamente todas las combinaciones de dos bienes que proporcionan el mismo nivel de satisfacción al consumidor.", "Curva de indiferencia", ["Recta presupuestaria", "Frontera de posibilidades de producción", "Curva de demanda"], "Como todas dan la misma satisfacción, al consumidor le es indiferente cuál elegir.", 3],
[2, "Es la recta que representa el límite de combinaciones de bienes que un consumidor puede adquirir en función de sus ingresos y los precios del mercado.", "Recta presupuestaria", ["Curva de indiferencia", "Curva de oferta", "Función de producción"], "Muestra lo que el consumidor puede pagar con su ingreso.", 3],
/* ---------- 3. Bienes ---------- */
[3, "Es el tipo de bien cuya demanda disminuye cuando incrementa el ingreso del consumidor.", "Bien inferior", ["Bien normal", "Bien Giffen", "Bien sustituto"], "Al ganar más, la persona compra menos de ese bien y lo cambia por otro.", 3],
[3, "Son aquellos bienes que se consumen de forma conjunta, por lo que el aumento de precio de uno reduce la demanda del otro.", "Bienes complementarios", ["Bienes sustitutos", "Bienes inferiores", "Bienes normales"], "La pista es «de forma conjunta». Los sustitutos se usan uno en lugar del otro.", 3],
[3, "Es un bien de subsistencia extrema que contradice la ley de la demanda porque su consumo aumenta cuando su precio sube, debido a un fuerte efecto ingreso.", "Bien Giffen", ["Bien inferior", "Bien complementario", "Bien de lujo"], "Es el único de la lista que contradice la ley de la demanda.", 3],
/* ---------- 4. Producción y empresa ---------- */
[4, "Es el sector de la producción encargado de transformar la materia prima en productos manufacturados o industriales.", "Sector secundario", ["Sector primario", "Sector terciario", "Sector informal"], "Transformar es industria: sector secundario.", 4],
[4, "Es el sector de la producción enfocado en la provisión de servicios, comercio y actividades intangibles.", "Sector terciario", ["Sector secundario", "Sector primario", "Sector agropecuario"], "Servicios y comercio: sector terciario.", 4],
[4, "Es la relación matemática que muestra la cantidad máxima de producto que se puede obtener combinando determinados factores de producción.", "Función de producción", ["Punto de equilibrio", "Recta presupuestaria", "Frontera de posibilidades de producción"], "Relaciona los factores que se usan con el producto máximo que se obtiene.", 4],
[4, "Es la declaración formal que define el propósito actual, la razón de ser y la actividad principal de una empresa en el mercado.", "Misión", ["Visión", "Valores", "Estrategia"], "«Propósito actual» es misión. La visión habla de lo que quiere llegar a ser.", 4]
];
const DOC = DOC_RAW.map(([s, q, ok, mal, e, d], i) => { const n = i + 1, { o, c } = colocar(n, ok, mal); return { n, s, q, o, c, e, d }; });

const TEMAS = {
  s1: { nombre: "Oferta, demanda y equilibrio", color: "#1976d2" },
  s2: { nombre: "Utilidad y consumidor", color: "#8b5cf6" },
  s3: { nombre: "Tipos de bienes", color: "#0d9488" },
  s4: { nombre: "Producción y empresa", color: "#db2777" }
};
const BANCO = DOC.map(d => ({ id: d.n, n: d.n, tema: "s" + d.s, tipo: "mc", pregunta: d.q, opciones: d.o, correcta: d.c, explicacion: d.e, fuente: "Documento, página " + d.d }));
