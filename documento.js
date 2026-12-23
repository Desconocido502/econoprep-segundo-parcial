/* =========================================================
   PREGUNTAS DEL DOCUMENTO — Economía General, segundo parcial
   Las 15 definiciones van textuales y en su orden original.
   Formato: [sección, pregunta, correcta, [distractores], explicación, página]
   La posición A-D de la correcta la asigna colocar(), siempre igual para cada número.
   ========================================================= */
const SECCIONES = [
  "Oferta, demanda y equilibrio",
  "Utilidad y elección del consumidor",
  "Tipos de bienes",
  "Sectores, producción y empresa",
  "Punto de equilibrio: Panadería El Trigal",
  "Estado de resultados: Finca La Gomera",
  "Diversificación de la empresa"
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
[4, "Es la declaración formal que define el propósito actual, la razón de ser y la actividad principal de una empresa en el mercado.", "Misión", ["Visión", "Valores", "Estrategia"], "«Propósito actual» es misión. La visión habla de lo que quiere llegar a ser.", 4],
/* ---------- 5. Punto de equilibrio ---------- */
[5, "El Trigal vende cada paquete a Q75.00 y su costo variable es de Q50.00. ¿Cuál es el margen de contribución?", "Q25.00 por paquete", ["Q125.00 por paquete", "Q50.00 por paquete", "Q1.50 por paquete"], "P − CV = 75 − 50 = 25.", 5],
[5, "¿Con qué fórmula se calcula el punto de equilibrio en unidades?", "CF ÷ (P − CV)", ["(P − CV) ÷ CF", "CF ÷ (P + CV)", "CF × (P − CV)"], "Los costos fijos se dividen entre el margen de contribución.", 5],
[5, "Con costos fijos de Q40,000.00, precio de Q75.00 y costo variable de Q50.00, ¿cuál es el punto de equilibrio?", "1,600 paquetes", ["800 paquetes", "533 paquetes", "2,000 paquetes"], "40,000 ÷ (75 − 50) = 40,000 ÷ 25 = 1,600.", 5],
[5, "¿A cuánto equivale en quetzales el punto de equilibrio de El Trigal?", "Q120,000.00", ["Q80,000.00", "Q40,000.00", "Q135,000.00"], "Se multiplica por el precio: 1,600 × 75 = 120,000.", 5],
[5, "¿Qué fórmula da las unidades que hay que vender para lograr una ganancia deseada?", "(CF + Ganancia) ÷ (P − CV)", ["(CF − Ganancia) ÷ (P − CV)", "CF ÷ (P − CV) + Ganancia", "(CF + Ganancia) ÷ P"], "La ganancia deseada se suma a los costos fijos antes de dividir.", 5],
[5, "¿Cuántos paquetes debe vender El Trigal para ganar Q5,000.00?", "1,800 paquetes", ["1,600 paquetes", "1,400 paquetes", "2,000 paquetes"], "(40,000 + 5,000) ÷ 25 = 45,000 ÷ 25 = 1,800.", 5],
[5, "¿Cuánto debe vender El Trigal, en quetzales, para ganar Q5,000.00?", "Q135,000.00", ["Q125,000.00", "Q90,000.00", "Q150,000.00"], "1,800 × 75 = 135,000.", 5],
[5, "Si El Trigal vende 2,000 paquetes, ¿cuál es su ingreso total?", "Q150,000.00", ["Q100,000.00", "Q140,000.00", "Q190,000.00"], "2,000 × 75 = 150,000.", 5],
[5, "Si El Trigal vende 2,000 paquetes, ¿cuál es su costo variable total?", "Q100,000.00", ["Q140,000.00", "Q40,000.00", "Q150,000.00"], "2,000 × 50 = 100,000. Los Q40,000.00 fijos se restan aparte.", 5],
[5, "¿Cuánto gana El Trigal al vender 2,000 paquetes?", "Q10,000.00", ["Q50,000.00", "Q5,000.00", "Q110,000.00"], "150,000 − 100,000 − 40,000 = 10,000.", 5],
[5, "En la gráfica, ¿qué rectas se cruzan en el punto de equilibrio?", "Ingreso total y costo total", ["Ingreso total y costo fijo", "Costo variable y costo fijo", "Costo total y costo variable"], "Ahí el ingreso total iguala al costo total: 1,600 paquetes y Q120,000.", 6],
[5, "En la gráfica, ¿qué recta es horizontal?", "La de costo fijo", ["La de costo total", "La de costo variable", "La de ingreso total"], "Se queda en Q40,000 aunque cambie la cantidad vendida.", 6],
[5, "En la gráfica, ¿qué representa la zona entre las rectas antes de los 1,600 paquetes?", "Pérdida", ["Ganancia", "Margen de contribución", "Costo fijo"], "Antes del punto de equilibrio el costo total está por encima del ingreso total.", 6],
[5, "En la gráfica, ¿desde qué valor arranca la recta de costo total?", "Q40,000", ["Q0", "Q120,000", "Q50,000"], "Con cero paquetes vendidos ya hay que pagar los costos fijos.", 6],
/* ---------- 6. Estado de resultados ---------- */
[6, "La Finca La Gomera vende 2,000 unidades a Q40.00. ¿A cuánto ascienden sus ventas?", "Q80,000.00", ["Q40,000.00", "Q60,000.00", "Q120,000.00"], "2,000 × 40 = 80,000.", 7],
[6, "Si producir cada unidad cuesta Q20.00 y vende 2,000, ¿cuál es el costo de lo vendido?", "Q40,000.00", ["Q20,000.00", "Q80,000.00", "Q100,000.00"], "2,000 × 20 = 40,000.", 7],
[6, "¿Cómo se obtiene la ganancia bruta?", "Ventas − costos de lo vendido", ["Ventas − gastos administrativos", "Ventas − intereses − impuestos", "Costos + gastos administrativos"], "80,000 − 40,000 = 40,000.", 7],
[6, "Con ganancia bruta de Q40,000.00 y gastos administrativos de Q20,000.00, ¿cuál es la ganancia antes de intereses e impuestos?", "Q20,000.00", ["Q60,000.00", "Q19,000.00", "Q40,000.00"], "40,000 − 20,000 = 20,000.", 7],
[6, "¿Cuánto paga la finca de intereses, si son el 5% de los Q20,000.00?", "Q1,000.00", ["Q4,000.00", "Q2,000.00", "Q100.00"], "20,000 × 5% = 1,000.", 7],
[6, "¿Cuál es la ganancia antes de impuestos de la finca?", "Q19,000.00", ["Q20,000.00", "Q17,100.00", "Q21,000.00"], "20,000 − 1,000 = 19,000.", 7],
[6, "En el documento, ¿sobre qué monto se calcula el 10% de impuestos?", "Sobre la ganancia que queda después de restar los intereses", ["Sobre la ganancia que queda antes de restar los intereses", "Sobre el total de las ventas del período", "Sobre la ganancia bruta del período"], "Se aplica sobre Q19,000.00, no sobre Q20,000.00.", 7],
[6, "¿Cuánto paga la finca de impuestos?", "Q1,900.00", ["Q2,000.00", "Q1,000.00", "Q8,000.00"], "19,000 × 10% = 1,900.", 7],
[6, "¿Cuáles son las ganancias netas sin repartir utilidades?", "Q17,100.00", ["Q17,000.00", "Q19,000.00", "Q8,550.00"], "19,000 − 1,900 = 17,100.", 7],
[6, "Si la finca reparte el 50% de utilidades, ¿cuánto reparte?", "Q8,550.00", ["Q9,500.00", "Q10,000.00", "Q17,100.00"], "17,100 × 50% = 8,550.", 7],
[6, "¿Cómo se llama lo que le queda a la finca después de repartir utilidades?", "Ganancia neta retenida", ["Ganancia bruta", "Ganancia antes de impuestos", "Margen de contribución"], "17,100 − 8,550 = 8,550 retenidos.", 7],
[6, "En el estado de resultados, ¿qué se le resta primero a las ventas?", "Los costos de lo vendido", ["Los gastos administrativos", "Los intereses", "Los impuestos"], "El orden es: costos, gastos administrativos, intereses, impuestos y utilidades.", 7],
/* ---------- 7. Diversificación ---------- */
[7, "¿Qué significa que una empresa se diversifique?", "Que empieza un negocio nuevo", ["Que cierra uno de sus negocios", "Que baja el precio de sus productos", "Que contrata a más trabajadores"], "Diversificar es que una empresa empiece un negocio nuevo.", 1],
[7, "¿Cuándo es relacionada la diversificación?", "Cuando el negocio nuevo se parece al que ya tiene", ["Cuando el negocio nuevo no se parece en nada al que ya tiene", "Cuando la empresa compra a todos sus competidores", "Cuando la empresa abre en otro país"], "Se parece al actual y aprovecha lo mismo que ya usa.", 1],
[7, "¿Qué ejemplo da el documento de diversificación relacionada?", "Una panadería que ahora también vende pasteles", ["Una panadería que abre una venta de repuestos para carros", "Una finca lechera que invierte en un hotel", "Una panadería que sube el precio del pan"], "Usa el mismo horno, la misma harina y los mismos clientes.", 1],
[7, "¿Cuándo es no relacionada la diversificación?", "Cuando el negocio nuevo no se parece en nada al actual", ["Cuando el negocio nuevo usa los mismos clientes y materiales", "Cuando la empresa amplía el horario del negocio actual", "Cuando la empresa mejora el producto que ya vende"], "Son negocios sin parecido entre sí.", 1],
[7, "¿Qué ejemplo da el documento de diversificación no relacionada?", "Una panadería que abre una venta de repuestos para carros", ["Una panadería que ahora también vende pasteles", "Una panadería que abre otra sucursal igual", "Una panadería que compra un horno más grande"], "El pan y los repuestos no comparten equipo, insumos ni clientes.", 1],
[7, "¿Para qué sirve la diversificación relacionada?", "Para aprovechar lo que la empresa ya tiene y ya sabe hacer", ["Para repartir el riesgo entre negocios muy distintos", "Para dejar de pagar los costos fijos que tiene", "Para eliminar la competencia en su mercado"], "Aprovecha recursos y experiencia que ya existen.", 1],
[7, "¿Para qué sirve la diversificación no relacionada?", "Para repartir el riesgo", ["Para usar el mismo horno y la misma harina", "Para atender mejor a los mismos clientes", "Para aprovechar lo que ya sabe hacer"], "Si un negocio va mal, el otro sostiene a la empresa.", 1],
[7, "¿Qué comparten el pan y los pasteles en el ejemplo de la panadería?", "El horno, la harina y los clientes", ["Los repuestos, los clientes y el local", "El precio, la receta y el empaque", "Los impuestos, los intereses y el riesgo"], "Por compartir todo eso es una diversificación relacionada.", 1]
];
const DOC = DOC_RAW.map(([s, q, ok, mal, e, d], i) => { const n = i + 1, { o, c } = colocar(n, ok, mal); return { n, s, q, o, c, e, d }; });
