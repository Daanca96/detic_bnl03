window.PUENTE_TECH = {
  proa: [
    ["Referencia visual", "La línea de crujía y el horizonte permiten apreciar rumbo, abatimiento y deriva sin cambiar de puesto."],
    ["Comprobación", "Seguir una boya o marca fija: si se desplaza lateralmente, el buque está cayendo o derivando."],
    ["Limitación", "Lluvia, roción y reflejos reducen contraste; mantener el cristal limpio y la iluminación interior baja."]
  ],
  babor: [
    ["Referencia", "Permite controlar el través de babor, la separación al muelle y el movimiento lateral del costado."],
    ["Lectura operativa", "Las marcas fijas del muelle revelan avance, retroceso, deriva y velocidad de aproximación."],
    ["Limitación", "No cubre la popa ni la zona inmediata bajo la amurada; esa zona muerta exige otro vigía, cámara o espejo si el buque los tiene."]
  ],
  timon: [
    ["Actuación", "La rueda ordena al servotimón; el indicador de ángulo de pala confirma la respuesta real en grados."],
    ["Efecto hidrodinámico", "La pala genera momento de guiñada cuando recibe flujo; su eficacia aumenta con la arrancada y el chorro de la hélice."],
    ["Control", "A la vía corresponde pala a 0°. Sin velocidad ni flujo, el gobierno con timón es muy limitado."]
  ],
  joystick: [
    ["Control", "Su deflexión suele ser proporcional: a mayor desplazamiento, mayor empuje solicitado al propulsor asignado."],
    ["Aplicación", "Está destinado a maniobra fina a baja velocidad, no a sustituir máquina principal ni timón cuando el buque ya tiene arrancada."],
    ["Antes de usarlo", "Confirmar el modo activo y el propulsor gobernado; un mismo joystick puede cambiar de función según el selector del buque."]
  ],
  rpm: [
    ["Lectura", "Muestra las revoluciones por minuto de cada motor o eje y permite comparar el régimen ordenado con el realmente alcanzado."],
    ["Diagnóstico", "Una caída, oscilación o diferencia entre bandas puede indicar sobrecarga, limitador, problema de combustible o falla de propulsión."],
    ["Uso operativo", "Después de mover la palanca, esperar la estabilización del régimen antes de dar una nueva orden."]
  ],
  pito: [
    ["Duración normalizada", "Según el COLREG, una pitada corta dura alrededor de 1 segundo y una prolongada entre 4 y 6 segundos."],
    ["Señales de maniobra", "Una corta: caigo a estribor. Dos cortas: caigo a babor. Tres cortas: máquina atrás. Cinco o más: duda o peligro."],
    ["Uso", "Se emplea en maniobra y con visibilidad reducida; no es una alarma interna de la consola."]
  ],
  "palancas-motores": [
    ["Orden transmitida", "Cada palanca regula sentido y régimen de un eje o propulsor; el centro corresponde a paro o desembrague según la instalación."],
    ["Secuencia segura", "Moverlas progresivamente y comprobar RPM, velocidad y respuesta del buque antes de aumentar la orden."],
    ["Precaución", "Evitar inversiones bruscas de avante a atrás salvo emergencia: producen cargas elevadas en motor, transmisión y hélice."]
  ],
  parabrisas: [
    ["Elementos de control", "Selector de velocidad o intermitencia y, si el buque lo equipa, mando del lavaparabrisas."],
    ["Objetivo", "Mantener despejados los sectores de visión de proa durante lluvia, roción o salpicaduras."],
    ["Mantenimiento", "Si deja bandas o rayas, revisar escobillas, presión del brazo y boquillas antes de atribuirlo al cristal."]
  ],
  distribucion: [
    ["Función eléctrica", "Los interruptores alimentan y protegen circuitos locales de la consola: pantallas, alumbrado y servicios del puesto."],
    ["Diagnóstico", "Ante un equipo apagado, comprobar primero su interruptor y solo rearmar tras descartar cortocircuito o sobrecarga."],
    ["Alcance", "Es un tablero local del puente, no el cuadro eléctrico principal del buque; nunca deben puentearse sus protecciones."]
  ],
  "puesto-timon": [
    ["Alineación", "El operador queda enfrentado a rueda, indicador de pala y cristal de proa, con la referencia de crujía delante."],
    ["Ergonomía", "La altura y profundidad del asiento deben permitir ver simultáneamente la proa, la rueda y los instrumentos."],
    ["Disciplina de órdenes", "Toda orden de timón debe repetirse, ejecutarse y confirmarse con el nuevo rumbo o ángulo de pala."]
  ],
  palanca: [
    ["Empuje transversal", "Acciona la hélice de proa u otro propulsor asignado para mover la proa lateralmente durante la maniobra."],
    ["Eficacia", "Su efecto es máximo con el buque casi parado y disminuye a medida que aumenta la velocidad avante."],
    ["Precaución", "No confundirla con el joystick del timón ni mantener plena potencia de forma prolongada sin respetar el régimen de servicio del equipo."]
  ],
  radar: [
    ["Presentación", "La imagen PPI representa blancos alrededor del buque; escala, anillos, EBL y VRM permiten medir distancias y demoras."],
    ["Ajustes críticos", "Ganancia, supresión de mar y supresión de lluvia deben equilibrarse: un exceso elimina blancos pequeños y un defecto satura la imagen."],
    ["Limitación", "Puede haber zonas de sombra y blancos ocultos por mar, lluvia o superestructura; debe contrastarse con vigilancia visual y AIS cuando estén disponibles."]
  ],
  gps: [
    ["Datos de salida", "Entrega latitud, longitud, rumbo y velocidad sobre el fondo y hora; normalmente utiliza el datum WGS-84."],
    ["Calidad de posición", "Hay que vigilar el indicador de integridad, número de satélites o HDOP y detectar saltos bruscos de posición."],
    ["Comprobación", "La posición debe contrastarse con radar, carta y referencias visuales; por eso el buque lleva receptores redundantes."]
  ],
  compas: [
    ["Dato entregado", "Proporciona el rumbo verdadero de la proa a radar, carta electrónica, piloto automático y demás equipos conectados."],
    ["Ventaja", "Al obtenerlo por GNSS no depende del desvío magnético producido por el casco y la carga de acero."],
    ["Limitación", "Una falla de antena o de señal GNSS puede afectar al rumbo; debe compararse con otra referencia independiente."]
  ],
  ecosonda: [
    ["Principio", "Calcula la profundidad por el tiempo de ida y vuelta de un pulso acústico entre el transductor y el fondo."],
    ["Corrección necesaria", "La lectura puede estar referida al transductor; para obtener resguardo bajo la quilla debe aplicarse el calado y el offset configurado."],
    ["Limitación", "Aireación, turbulencia de hélice, alta velocidad o fondo muy blando pueden producir ecos débiles o lecturas inestables."]
  ],
  monitor: [
    ["Función", "Muestra la fuente seleccionada en cada momento: carta, cámara, ordenador de guardia u otro dato auxiliar."],
    ["Ajuste nocturno", "El brillo debe reducirse para no destruir la adaptación visual a la oscuridad ni crear reflejos en los cristales."],
    ["Limitación", "Es una pantalla, no un sensor; si la imagen se congela debe verificarse el equipo principal que genera la información."]
  ],
  "puesto-babor": [
    ["Función del puesto", "Permite vigilar radar y carta manteniendo cerca el ventanal para contrastar cada contacto con la situación real."],
    ["Ergonomía", "La silla debe situar la vista sobre las pantallas sin obligar a perder de vista el exterior durante periodos largos."],
    ["Trabajo de guardia", "Los contactos deben anticiparse informando demora, distancia, rumbo y riesgo de colisión, no solo su presencia."]
  ],
  luces: [
    ["Adaptación nocturna", "De noche se reduce la intensidad o se usa luz roja para conservar la sensibilidad visual exterior."],
    ["Control por zonas", "La iluminación debe poder atenuarse por sectores para evitar reflejos de la consola en los cristales de proa."],
    ["Precaución", "Una luz blanca intensa dentro del puente puede anular temporalmente la visión exterior y reflejarse en todo el ventanal."]
  ],
  emergencia: [
    ["Identificación correcta", "Antes de nombrarlo debe leerse su rótulo: tipo de equipo, capacidad, instrucciones y fecha de revisión."],
    ["Inspección visible", "Comprobar trincaje firme, acceso libre, precintos y que no presente daños ni corrosión."],
    ["Limitación de la foto", "La imagen no permite asegurar si se trata de una balsa u otro equipo; la referencia válida es la etiqueta y el plano de seguridad del buque."]
  ],
  puerta: [
    ["Cierre", "La junta perimetral y los elementos de apriete reparten el cierre; deben comprobarse continuidad de la junta y cierre completo."],
    ["Función", "Aísla el puente de agua, viento y ruido por estribor y forma parte de la ruta de salida de esa banda."],
    ["Operación", "En navegación debe permanecer cerrada y nunca bloqueada con muebles, cables u objetos." ]
  ],
  salida: [
    ["Función en evacuación", "La señal identifica la dirección de escape hacia la puerta y, desde allí, la ruta prevista hasta el punto de reunión."],
    ["Visibilidad", "Debe permanecer legible y sin obstáculos también con alumbrado reducido o ambiente con humo."],
    ["Inspección", "Señal íntegra, puerta operativa y recorrido libre son tres comprobaciones distintas." ]
  ],
  casilleros: [
    ["Contenido técnico", "Ordenan cartas de papel, derroteros, libros de faros, avisos a los navegantes y planos de consulta."],
    ["Control documental", "Cada publicación debe estar corregida hasta el último aviso vigente; un documento obsoleto puede inducir una derrota insegura."],
    ["Organización", "La ubicación fija por casillas permite localizar el documento rápidamente durante una maniobra o emergencia."]
  ],
  calefactor: [
    ["Función térmica", "Aporta aire caliente a la banda de estribor y ayuda a desempañar el cristal cuando hay contraste térmico."],
    ["Regulación", "Se controla por termostato y velocidad del ventilador; las lamas no deben quedar obstruidas."],
    ["Seguridad", "Mantener papel, textiles y cables alejados de la salida de aire caliente." ]
  ],
  clima: [
    ["Control ambiental", "Regula temperatura y humedad; un aire más seco reduce condensación en cristales y condensación sobre equipos electrónicos."],
    ["Mantenimiento", "Filtros sucios o drenaje de condensado obstruido reducen rendimiento y pueden producir goteos."],
    ["Uso operativo", "Ante empañamiento, dirigir el flujo hacia el ventanal y bajar la humedad interior, no solo aumentar la temperatura." ]
  ],
  cubierta: [
    ["Seguridad de pisada", "El relieve aumenta la fricción entre calzado y cubierta cuando entra agua de ropa, puertas o limpieza."],
    ["Mantenimiento", "Debe limpiarse sin ceras ni productos deslizantes y revisar el desgaste en zonas de paso y frente a consolas."],
    ["Referencia visual", "El color contrasta con consolas y asientos, ayudando a percibir límites y obstáculos al moverse con rapidez." ]
  ]
};
