/* =========================================================
   BANCO — Economía General, segundo parcial
   mc = del documento (documento.js)
   ca = cálculo con números nuevos
   si = caso práctico
   co = apacha el concepto: definición → término
   vf = verdadero / falso
   Los id no deben cambiar: el progreso guardado depende de ellos.
   Para agregar preguntas, ponlas al FINAL de cada lista.
   ========================================================= */
const TEMAS = {
  s1: { nombre: "Oferta, demanda y equilibrio", color: "#1976d2" },
  s2: { nombre: "Utilidad y consumidor", color: "#8b5cf6" },
  s3: { nombre: "Tipos de bienes", color: "#0d9488" },
  s4: { nombre: "Producción y empresa", color: "#64748b" },
  s5: { nombre: "Punto de equilibrio", color: "#e2552b" },
  s6: { nombre: "Estado de resultados", color: "#d99a00" },
  s7: { nombre: "Diversificación", color: "#db2777" }
};
const TIPOS = { mc: "Del documento", ca: "Cálculo", si: "Caso práctico", co: "Apacha el concepto", vf: "Verdadero / Falso" };
const BANCO = DOC.map(d => ({ id: d.n, n: d.n, tema: "s" + d.s, tipo: "mc", pregunta: d.q, opciones: d.o, correcta: d.c, explicacion: d.e, fuente: "Documento, página " + d.d }));

/* [sección, pregunta, correcta, [distractores], explicación] */
const CALCULO = [
[1, "El precio sube 10% y la cantidad demandada baja 4%. ¿Cómo es la demanda?", "Inelástica, con coeficiente 0.4", ["Elástica, con coeficiente 2.5", "Elástica, con coeficiente 0.4", "Unitaria, con coeficiente 1"], "4% ÷ 10% = 0.4 (sin signo). Es menor a uno: inelástica."],
[1, "El precio sube 20% y la cantidad demandada baja 30%. ¿Cómo es la demanda?", "Elástica, con coeficiente 1.5", ["Inelástica, con coeficiente 0.67", "Inelástica, con coeficiente 1.5", "Unitaria, con coeficiente 1"], "30% ÷ 20% = 1.5 (sin signo). Es mayor a uno: elástica."],
[1, "El ingreso de las personas sube 10% y la cantidad demandada de un bien sube 5%. ¿Cuál es la elasticidad ingreso?", "0.5", ["2", "−0.5", "15"], "5% ÷ 10% = 0.5. Es positiva, así que es un bien normal."],
[1, "A Q10.00, los compradores quieren 200 unidades y los vendedores ofrecen 260. ¿Qué ocurre?", "Sobran 60 unidades", ["Faltan 60 unidades", "Hay equilibrio de mercado", "Faltan 460 unidades"], "260 − 200 = 60 de exceso de oferta. El precio tiende a bajar."],
[1, "A Q5 se demandan 100 y se ofrecen 60; a Q6 se demandan 80 y se ofrecen 80; a Q7 se demandan 60 y se ofrecen 100. ¿Dónde está el equilibrio?", "Q6 y 80 unidades", ["Q5 y 100 unidades", "Q7 y 100 unidades", "Q5 y 60 unidades"], "Solo a Q6 la cantidad demandada es igual a la ofrecida."],
[2, "La utilidad total de 3 tacos es 30 y la de 4 tacos es 36. ¿Cuál es la utilidad marginal del cuarto taco?", "6", ["9", "66", "36"], "Es lo que agrega la última unidad: 36 − 30 = 6."],
[2, "Tres vasos de agua dan utilidades marginales de 10, 8 y 5. ¿Cuál es la utilidad total?", "23", ["5", "8", "18"], "Se suman: 10 + 8 + 5 = 23."],
[2, "Tienes Q100.00 y el pan cuesta Q5.00. Si gastas todo en pan, ¿cuántos compras?", "20", ["25", "95", "500"], "100 ÷ 5 = 20. Es un extremo de la recta presupuestaria."],
[2, "Tienes Q200.00. El bien A cuesta Q10.00 y el B, Q20.00. Si compras 8 de A y gastas todo, ¿cuántos de B compras?", "6", ["10", "12", "4"], "200 − 80 = 120, y 120 ÷ 20 = 6."],
[3, "El ingreso sube 10% y la demanda de un bien baja 3%. ¿Qué tipo de bien es?", "Inferior, con elasticidad ingreso de −0.3", ["Normal, con elasticidad ingreso de 0.3", "Normal, con elasticidad ingreso de −0.3", "Inferior, con elasticidad ingreso de 3.3"], "−3% ÷ 10% = −0.3. Una elasticidad ingreso negativa indica un bien inferior."],
[4, "Con 5 trabajadores se producen 100 quintales y con 6 se producen 112. ¿Cuánto aporta el sexto trabajador?", "12 quintales", ["112 quintales", "18.7 quintales", "20 quintales"], "112 − 100 = 12 quintales adicionales."],
[5, "P = Q100, CV = Q60 y CF = Q20,000. ¿Cuál es el punto de equilibrio?", "500 unidades", ["200 unidades", "333 unidades", "125 unidades"], "20,000 ÷ (100 − 60) = 20,000 ÷ 40 = 500."],
[5, "P = Q100, CV = Q60 y CF = Q20,000. ¿Cuál es el punto de equilibrio en quetzales?", "Q50,000", ["Q30,000", "Q20,000", "Q80,000"], "500 unidades × Q100 = Q50,000."],
[5, "P = Q100, CV = Q60 y CF = Q20,000. ¿Cuántas unidades hay que vender para ganar Q8,000?", "700 unidades", ["500 unidades", "280 unidades", "900 unidades"], "(20,000 + 8,000) ÷ 40 = 700."],
[5, "P = Q100, CV = Q60 y CF = Q20,000. ¿Qué pasa si se venden 400 unidades?", "Pierde Q4,000", ["Gana Q4,000", "Gana Q16,000", "No gana ni pierde"], "400 × 40 = 16,000, y 16,000 − 20,000 = −4,000."],
[5, "P = Q20, CV = Q12 y CF = Q6,400. ¿Cuál es el punto de equilibrio?", "800 unidades", ["320 unidades", "533 unidades", "200 unidades"], "6,400 ÷ (20 − 12) = 6,400 ÷ 8 = 800."],
[5, "Si El Trigal sube el precio de Q75 a Q90 y no cambian sus costos, ¿cuál es su nuevo punto de equilibrio?", "1,000 paquetes", ["1,600 paquetes", "444 paquetes", "1,920 paquetes"], "40,000 ÷ (90 − 50) = 1,000. Con más margen se necesita vender menos."],
[5, "Si los costos fijos de El Trigal bajan a Q30,000, ¿cuál es su nuevo punto de equilibrio?", "1,200 paquetes", ["1,600 paquetes", "400 paquetes", "600 paquetes"], "30,000 ÷ 25 = 1,200."],
[5, "Si el costo variable de El Trigal sube a Q55, ¿cuál es su nuevo punto de equilibrio?", "2,000 paquetes", ["1,600 paquetes", "1,333 paquetes", "727 paquetes"], "40,000 ÷ (75 − 55) = 40,000 ÷ 20 = 2,000."],
[5, "¿Qué resultado tiene El Trigal si vende 1,500 paquetes?", "Pierde Q2,500", ["Gana Q2,500", "Pierde Q40,000", "Gana Q37,500"], "1,500 × 25 = 37,500, y 37,500 − 40,000 = −2,500."],
[5, "Una empresa tiene CF de Q15,000 y punto de equilibrio de 1,000 unidades. ¿Cuál es su margen de contribución?", "Q15.00", ["Q1.50", "Q150.00", "Q14.00"], "Se despeja: margen = CF ÷ PE = 15,000 ÷ 1,000 = 15."],
[6, "Ventas de Q120,000 y costo de lo vendido de Q70,000. ¿Cuál es la ganancia bruta?", "Q50,000", ["Q190,000", "Q70,000", "Q60,000"], "120,000 − 70,000 = 50,000."],
[6, "Ganancia bruta de Q50,000 y gastos administrativos de Q20,000. ¿Cuál es la ganancia antes de intereses e impuestos?", "Q30,000", ["Q70,000", "Q50,000", "Q20,000"], "50,000 − 20,000 = 30,000."],
[6, "Ganancia antes de intereses e impuestos de Q30,000 e intereses del 5% sobre ella. ¿Cuál es la ganancia antes de impuestos?", "Q28,500", ["Q31,500", "Q25,000", "Q29,950"], "30,000 × 5% = 1,500, y 30,000 − 1,500 = 28,500."],
[6, "Ganancia antes de impuestos de Q28,500 e impuestos del 10%. ¿Cuál es la ganancia neta?", "Q25,650", ["Q31,350", "Q2,850", "Q28,490"], "28,500 × 10% = 2,850, y 28,500 − 2,850 = 25,650."],
[6, "Ganancia neta de Q25,650. Si se reparte el 40%, ¿cuánto se retiene?", "Q15,390", ["Q10,260", "Q12,825", "Q25,610"], "Se reparten 10,260 y quedan 25,650 − 10,260 = 15,390."],
[6, "Si La Gomera repartiera solo el 30% de sus Q17,100, ¿cuánto retendría?", "Q11,970", ["Q5,130", "Q8,550", "Q13,680"], "17,100 × 30% = 5,130, y 17,100 − 5,130 = 11,970."],
[6, "Si La Gomera vende 2,500 unidades con el mismo precio, costo y gastos, ¿cuál es su ganancia antes de intereses e impuestos?", "Q30,000", ["Q20,000", "Q50,000", "Q80,000"], "100,000 − 50,000 − 20,000 = 30,000."]
];
const CASOS = [
[1, "Sube el precio del aguacate y los productores deciden cosechar y vender más. ¿Qué explica esto?", "La ley de la oferta", ["La ley de la demanda", "La utilidad marginal decreciente", "El equilibrio de mercado"], "A mayor precio, mayor cantidad ofrecida."],
[1, "La insulina sube de precio y los pacientes casi no reducen su compra. ¿Cómo es su demanda?", "Inelástica", ["Elástica", "Unitaria", "Complementaria"], "La cantidad casi no responde al precio porque es un producto necesario."],
[1, "En un mercado cantonal, a cierto precio se vende todo el tomate y nadie se queda sin comprar. ¿Qué hay?", "Equilibrio de mercado", ["Exceso de oferta", "Exceso de demanda", "Un bien Giffen"], "Lo que se quiere comprar es igual a lo que se quiere vender."],
[1, "Un analista quiere saber cuánto cambiará la compra de carne si suben los salarios. ¿Qué indicador usa?", "Elasticidad ingreso de la demanda", ["Elasticidad precio de la demanda", "Margen de contribución", "Punto de equilibrio"], "Lo que cambia es el ingreso, no el precio."],
[2, "Después de caminar bajo el sol, el primer vaso de agua te encanta y el quinto ya casi no te gusta. ¿Qué ley se cumple?", "Utilidad marginal decreciente", ["Ley de la oferta", "Ley de la demanda", "Rendimientos a escala"], "Cada vaso adicional da menos satisfacción que el anterior."],
[2, "A Ana le da igual 2 panes con 4 quesos que 4 panes con 2 quesos. ¿Dónde están esas dos combinaciones?", "En la misma curva de indiferencia", ["En dos curvas de indiferencia distintas", "Fuera de su recta presupuestaria", "En la curva de oferta del pan"], "Le dan el mismo nivel de satisfacción."],
[2, "A Luis le suben el sueldo y los precios no cambian. ¿Qué pasa con su recta presupuestaria?", "Se aleja del origen", ["Se acerca al origen", "Se vuelve horizontal", "Se queda igual"], "Con más ingreso alcanza combinaciones mayores de los dos bienes."],
[2, "Una combinación queda más allá de la recta presupuestaria. ¿Qué significa?", "Que no la puede pagar con su ingreso", ["Que no le da ninguna satisfacción", "Que le sobra dinero al comprarla", "Que es la que más le conviene comprar"], "La recta es el límite de lo que puede adquirir."],
[3, "Al ganar más, una familia deja de comprar ropa usada y compra nueva. ¿Qué es la ropa usada para ella?", "Un bien inferior", ["Un bien normal", "Un bien Giffen", "Un bien complementario"], "Su demanda baja cuando sube el ingreso."],
[3, "Sube mucho el precio de las impresoras y baja la venta de tinta. ¿Qué son estos bienes?", "Complementarios", ["Sustitutos", "Inferiores", "Giffen"], "Se usan juntos: si se compra menos de uno, se compra menos del otro."],
[3, "Sube el precio de la margarina y la gente compra más mantequilla. ¿Qué son estos bienes?", "Sustitutos", ["Complementarios", "Inferiores", "Giffen"], "Uno se usa en lugar del otro."],
[3, "Una familia muy pobre come casi solo papa. Sube la papa, ya no le alcanza para carne y termina comprando más papa. ¿Qué es la papa en este caso?", "Un bien Giffen", ["Un bien normal", "Un bien sustituto", "Un bien complementario"], "Sube el precio y aumenta el consumo, por un fuerte efecto ingreso."],
[4, "Un beneficio convierte la caña en azúcar empacada. ¿A qué sector pertenece?", "Secundario", ["Primario", "Terciario", "Informal"], "Transforma materia prima en un producto industrial."],
[4, "Un banco y una empresa de transporte, ¿a qué sector pertenecen?", "Terciario", ["Secundario", "Primario", "Manufacturero"], "Los dos prestan servicios."],
[4, "Una finca que cosecha maíz y lo vende sin procesar, ¿a qué sector pertenece?", "Primario", ["Secundario", "Terciario", "Industrial"], "Obtiene la materia prima directamente de la naturaleza."],
[4, "«Producimos lácteos de calidad para las familias guatemaltecas.» ¿Qué es esta frase para la empresa?", "Su misión", ["Su visión", "Su punto de equilibrio", "Su estado de resultados"], "Dice qué hace hoy y para quién."],
[4, "«Ser en 2035 la empresa de lácteos líder de Centroamérica.» ¿Qué es esta frase para la empresa?", "Su visión", ["Su misión", "Su función de producción", "Su diversificación"], "Habla de lo que quiere llegar a ser, no de su propósito actual."],
[5, "Un vendedor exactamente en su punto de equilibrio dice que «no está ganando nada». ¿Tiene razón?", "Sí, sus ingresos solo cubren sus costos", ["No, ya gana su margen de contribución", "No, porque ya cubrió solo los costos fijos", "Sí, porque no ha vendido ninguna unidad"], "En ese punto la ganancia es cero y tampoco hay pérdida."],
[5, "¿Cuál de estos es un costo fijo de una panadería?", "El alquiler del local", ["La harina de cada paquete", "La bolsa de cada paquete", "La levadura de cada paquete"], "Se paga igual aunque se venda poco o mucho."],
[5, "Una panadería quiere bajar su punto de equilibrio. ¿Qué le ayuda?", "Reducir el costo variable de cada paquete", ["Alquilar un local más caro", "Bajar el precio de cada paquete", "Contratar más personal con sueldo fijo"], "Al bajar CV sube el margen y se necesitan menos unidades."],
[6, "Una finca tiene ganancia bruta alta, pero al final gana muy poco. ¿Dónde conviene revisar?", "En gastos administrativos, intereses e impuestos", ["Solo en el costo de cada unidad vendida", "Solo en el precio de venta del producto", "En la cantidad de unidades vendidas"], "Son los rubros que se restan después de la ganancia bruta."],
[6, "El dueño quiere reinvertir más en la finca el próximo año. ¿Qué le conviene?", "Repartir un porcentaje menor de utilidades", ["Repartir un porcentaje mayor de utilidades", "Aumentar los gastos administrativos", "Pagar más intereses"], "Lo que no se reparte queda como ganancia retenida."],
[7, "Un productor de café empieza a tostarlo, empacarlo y venderlo con su marca. ¿Qué diversificación es?", "Relacionada", ["No relacionada", "Ninguna, porque sigue vendiendo café", "Una fusión con otra empresa"], "El negocio nuevo aprovecha su café y lo que ya sabe hacer."],
[7, "Un ingenio azucarero compra una cadena de gimnasios. ¿Qué diversificación es y qué busca?", "No relacionada, para repartir el riesgo", ["Relacionada, para repartir el riesgo", "No relacionada, para usar los mismos equipos", "Relacionada, para usar los mismos equipos"], "Son negocios sin parecido: si uno va mal, el otro sostiene a la empresa."]
];
const CONCEPTO = [
[1, "Si el precio sube, los vendedores quieren vender más.", "Ley de la oferta", ["Ley de la demanda", "Demanda inelástica", "Equilibrio de mercado"], "Precio y cantidad ofrecida van en la misma dirección."],
[1, "Si el precio sube, los compradores quieren comprar menos.", "Ley de la demanda", ["Ley de la oferta", "Bien Giffen", "Equilibrio de mercado"], "Precio y cantidad demandada van en dirección contraria."],
[1, "No sobra ni falta producto en el mercado.", "Equilibrio de mercado", ["Punto de equilibrio", "Utilidad total", "Ley de la oferta"], "La cantidad demandada es igual a la ofrecida."],
[1, "El precio cambia bastante y la cantidad comprada casi no se mueve.", "Demanda inelástica", ["Demanda elástica", "Ley de la oferta", "Bien complementario"], "Coeficiente menor a uno."],
[1, "El precio cambia poco y la cantidad comprada cambia mucho.", "Demanda elástica", ["Demanda inelástica", "Ley de la oferta", "Bien Giffen"], "Coeficiente mayor a uno."],
[1, "Mide la respuesta de la cantidad demandada cuando cambia el sueldo de la gente.", "Elasticidad ingreso", ["Elasticidad precio", "Elasticidad cruzada", "Utilidad marginal"], "Compara el cambio en la cantidad con el cambio en el ingreso."],
[2, "Toda la satisfacción que te dejan los cinco tacos que te comiste.", "Utilidad total", ["Utilidad marginal", "Utilidad neta", "Ganancia bruta"], "Es la suma de la satisfacción de todas las unidades."],
[2, "La satisfacción que agrega solo el último taco que te comiste.", "Utilidad marginal", ["Utilidad total", "Utilidad retenida", "Margen de contribución"], "Marginal es lo que aporta una unidad adicional."],
[2, "Cada unidad extra satisface menos que la anterior.", "Utilidad marginal decreciente", ["Utilidad total", "Ley de la oferta", "Demanda inelástica"], "Se cumple conforme se consume más del mismo bien."],
[2, "Línea donde todas las combinaciones dan la misma satisfacción.", "Curva de indiferencia", ["Recta presupuestaria", "Curva de oferta", "Función de producción"], "Al consumidor le da igual cualquiera de sus puntos."],
[2, "Línea que marca hasta dónde alcanza el dinero del consumidor.", "Recta presupuestaria", ["Curva de indiferencia", "Curva de demanda", "Costo total"], "Depende del ingreso y de los precios."],
[3, "Al ganar más, se compra menos de este bien.", "Bien inferior", ["Bien normal", "Bien complementario", "Bien sustituto"], "Su demanda se mueve al contrario del ingreso."],
[3, "Al ganar más, se compra más de este bien.", "Bien normal", ["Bien inferior", "Bien Giffen", "Bien complementario"], "Su demanda se mueve igual que el ingreso."],
[3, "Bienes que se usan juntos, como el carro y la gasolina.", "Complementarios", ["Sustitutos", "Inferiores", "Giffen"], "Si sube el precio de uno, baja la demanda del otro."],
[3, "Bienes que se usan uno en lugar del otro, como el té y el café.", "Sustitutos", ["Complementarios", "Inferiores", "Giffen"], "Si sube el precio de uno, sube la demanda del otro."],
[3, "Sube su precio y la gente compra más, aunque sea por necesidad.", "Bien Giffen", ["Bien inferior", "Bien normal", "Bien sustituto"], "Contradice la ley de la demanda por un fuerte efecto ingreso."],
[4, "Agricultura, ganadería, pesca y minería.", "Sector primario", ["Sector secundario", "Sector terciario", "Función de producción"], "Obtiene los recursos de la naturaleza."],
[4, "Fábricas e industria.", "Sector secundario", ["Sector primario", "Sector terciario", "Diversificación"], "Transforma la materia prima."],
[4, "Bancos, tiendas, transporte y turismo.", "Sector terciario", ["Sector primario", "Sector secundario", "Función de producción"], "Presta servicios y comercio."],
[4, "Con estos factores, esto es lo máximo que puedes producir.", "Función de producción", ["Recta presupuestaria", "Punto de equilibrio", "Ley de la oferta"], "Relaciona factores con producto máximo."],
[4, "Dice qué hace la empresa hoy y por qué existe.", "Misión", ["Visión", "Diversificación", "Función de producción"], "Es su propósito actual."],
[4, "Dice qué quiere llegar a ser la empresa.", "Visión", ["Misión", "Diversificación", "Función de producción"], "Mira al futuro."],
[5, "Precio de venta menos costo variable de cada unidad.", "Margen de contribución", ["Punto de equilibrio", "Ganancia bruta", "Costo total"], "Es lo que cada unidad aporta para cubrir los costos fijos."],
[5, "Nivel de ventas en el que la empresa no gana ni pierde.", "Punto de equilibrio", ["Equilibrio de mercado", "Margen de contribución", "Ganancia bruta"], "El ingreso total es igual al costo total."],
[5, "Costo que se paga igual aunque no se venda nada.", "Costo fijo", ["Costo variable", "Costo de lo vendido", "Margen de contribución"], "En El Trigal son Q40,000.00."],
[5, "Costo que sube con cada unidad que se produce.", "Costo variable", ["Costo fijo", "Gasto administrativo", "Impuesto"], "En El Trigal son Q50.00 por paquete."],
[5, "Precio multiplicado por la cantidad vendida.", "Ingreso total", ["Costo total", "Ganancia neta", "Margen de contribución"], "En El Trigal, 2,000 × 75 = Q150,000."],
[6, "Informe que va de las ventas a la ganancia neta de un período.", "Estado de resultados", ["Punto de equilibrio", "Función de producción", "Recta presupuestaria"], "El de La Gomera cubre del 1/01/26 al 31/12/26."],
[6, "Ventas menos costos de lo vendido.", "Ganancia bruta", ["Ganancia neta", "Ganancia retenida", "Ingreso total"], "Todavía no se restan gastos, intereses ni impuestos."],
[6, "Lo que queda después de restar costos, gastos, intereses e impuestos.", "Ganancia neta", ["Ganancia bruta", "Ingreso total", "Margen de contribución"], "En La Gomera son Q17,100.00 antes de repartir."],
[6, "Parte de la ganancia neta que no se reparte y se queda en la empresa.", "Ganancia retenida", ["Ganancia bruta", "Costo fijo", "Ingreso total"], "En La Gomera son Q8,550.00."],
[7, "La empresa entra a un negocio parecido al que ya tiene.", "Diversificación relacionada", ["Diversificación no relacionada", "Función de producción", "Equilibrio de mercado"], "Aprovecha lo que ya tiene y ya sabe hacer."],
[7, "La empresa entra a un negocio que no tiene nada que ver con el suyo.", "Diversificación no relacionada", ["Diversificación relacionada", "Bienes complementarios", "Sector secundario"], "Reparte el riesgo."]
];
/* [sección, afirmación, 1 = verdadero, explicación] */
const VF = [
[1, "Según la ley de la oferta, si sube el precio, baja la cantidad ofrecida.", 0, "Es al revés: la cantidad ofrecida aumenta."],
[1, "En el equilibrio de mercado, la cantidad demandada es igual a la ofrecida.", 1, "Esa es su definición."],
[1, "Una demanda con coeficiente de 0.3 es inelástica.", 1, "Es menor a uno."],
[1, "Una demanda inelástica reacciona mucho a los cambios de precio.", 0, "Muestra baja sensibilidad al precio."],
[1, "La elasticidad ingreso mide el efecto de un cambio en el precio del bien.", 0, "Mide el efecto de un cambio en el ingreso de los consumidores."],
[1, "La ley de la oferta supone que todo lo demás se mantiene constante.", 1, "Así lo dice la definición del documento."],
[2, "La utilidad total es la satisfacción que da solo la última unidad.", 0, "Esa es la utilidad marginal."],
[2, "La utilidad marginal decreciente dice que cada unidad adicional satisface menos.", 1, "Se cumple conforme se consume más de un bien."],
[2, "Dos puntos de la misma curva de indiferencia dan distinta satisfacción.", 0, "Dan el mismo nivel de satisfacción."],
[2, "La recta presupuestaria depende del ingreso y de los precios.", 1, "Los dos definen lo que se puede adquirir."],
[2, "La recta presupuestaria muestra los gustos del consumidor.", 0, "Los gustos los muestra la curva de indiferencia; la recta muestra lo que puede pagar."],
[3, "La demanda de un bien inferior sube cuando sube el ingreso.", 0, "Disminuye. La que sube es la de un bien normal."],
[3, "Si sube el precio de un bien, baja la demanda de su complementario.", 1, "Porque se consumen de forma conjunta."],
[3, "El bien Giffen cumple la ley de la demanda.", 0, "La contradice: su consumo aumenta cuando sube su precio."],
[3, "El bien Giffen se explica por un fuerte efecto ingreso.", 1, "Es un bien de subsistencia extrema."],
[3, "Bien inferior significa que el producto es de mala calidad.", 0, "Se refiere a cómo cambia su demanda con el ingreso, no a la calidad."],
[4, "El sector secundario transforma la materia prima.", 1, "La convierte en productos manufacturados o industriales."],
[4, "El comercio pertenece al sector secundario.", 0, "Pertenece al terciario."],
[4, "La función de producción muestra la cantidad mínima de producto que se puede obtener.", 0, "Muestra la cantidad máxima."],
[4, "La misión define el propósito actual de la empresa.", 1, "También su razón de ser y su actividad principal."],
[5, "En el punto de equilibrio, la ganancia es cero.", 1, "El ingreso total es igual al costo total."],
[5, "El margen de contribución de El Trigal es de Q25.00 por paquete.", 1, "75 − 50 = 25."],
[5, "Si suben los costos fijos, baja el punto de equilibrio.", 0, "Sube: hay que vender más para cubrirlos."],
[5, "Con 1,700 paquetes vendidos, El Trigal pierde dinero.", 0, "Pasa de 1,600, así que gana: 100 × 25 = Q2,500."],
[5, "El costo total es la suma del costo fijo y el costo variable.", 1, "Por eso su recta arranca en Q40,000."],
[5, "Para obtener una ganancia deseada, esta se resta de los costos fijos.", 0, "Se suma: (CF + Ganancia) ÷ (P − CV)."],
[6, "La ganancia bruta ya tiene restados los impuestos.", 0, "Solo se le restaron los costos de lo vendido."],
[6, "En La Gomera, los intereses se restan antes que los impuestos.", 1, "Primero 1,000 de intereses y luego 1,900 de impuestos."],
[6, "La Gomera reparte la mitad de sus ganancias netas.", 1, "Reparte el 50%: Q8,550.00."],
[6, "Los gastos administrativos de La Gomera son de Q40,000.00.", 0, "Son de Q20,000.00. Los Q40,000.00 son los costos de lo vendido."],
[6, "El estado de resultados de La Gomera cubre un año.", 1, "Va del 1/01/26 al 31/12/26."],
[7, "Una panadería que vende pasteles hace una diversificación no relacionada.", 0, "Es relacionada: usa el mismo horno, harina y clientes."],
[7, "La diversificación no relacionada ayuda a repartir el riesgo.", 1, "Si un negocio va mal, el otro sostiene a la empresa."],
[7, "La diversificación relacionada aprovecha lo que la empresa ya sabe hacer.", 1, "También aprovecha lo que ya tiene."]
];
const agrega = (base, tipo, lista, fte) => lista.forEach(([s, q, ok, mal, e], i) => {
  const { o, c } = colocar(i * 5 + base, ok, mal);
  BANCO.push({ id: base + i + 1, n: i + 1, tema: "s" + s, tipo, pregunta: q, opciones: o, correcta: c, explicacion: e, fuente: fte });
});
agrega(200, "ca", CALCULO, "Ejercicio con el método del documento");
agrega(300, "si", CASOS, "Caso de práctica");
agrega(400, "co", CONCEPTO, "Definición con otras palabras");
VF.forEach(([s, t, v, e], i) => BANCO.push({ id: 501 + i, n: i + 1, tema: "s" + s, tipo: "vf", pregunta: t, opciones: ["Verdadero", "Falso"], correcta: v ? 0 : 1, explicacion: e, fuente: "Repaso del documento" }));
