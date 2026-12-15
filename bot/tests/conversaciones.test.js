/**
 * Batería de conversaciones simuladas para ayudaAiPro (motor local de Prime OS).
 *
 * Ejecutar:  node bot/tests/conversaciones.test.js
 * No necesita dependencias ni conexión. Cada caso crea una sesión nueva del bot,
 * envía los mensajes en orden y comprueba la última respuesta (o todas, si el caso lo indica).
 */
'use strict';
const path = require('path');
require(path.join(__dirname, '..', 'ia-bot-bundle.js'));
const Bot = globalThis.IaWorkoutBot;

const plano = html => String(html || '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
let ok = 0;
const fallos = [];

/** Puente simulado de Prime OS para probar la inserción sin navegador. */
function puenteFalso(opts = {}) {
  const llamadas = [];
  return {
    llamadas,
    tieneRutina: () => Boolean(opts.tieneRutina),
    vistaPrevia: () => null,
    insertar: p => { llamadas.push(p); return { ok: true }; },
    ir: () => true,
    deshacer: () => true
  };
}

function caso(nombre, mensajes, comprobar, opts = {}) {
  const bridge = opts.bridge || null;
  const bot = Bot.createBot({ bridge });
  let r = null;
  const todas = [];
  try {
    for (const m of mensajes) { r = bot.responder({ texto: m }); todas.push(r); }
    const res = comprobar(r, bot.getPerfil(), todas, bridge);
    if (res === true) ok++;
    else fallos.push(`${nombre}: ${res || 'comprobación falsa'}\n    última respuesta: [${r && r.intent}] ${plano(r && r.texto).slice(0, 220).replace(/\n/g, ' | ')}`);
  } catch (err) {
    fallos.push(`${nombre}: excepción ${err && err.stack}`);
  }
}
const esAlarma = r => r.intent === 'bandera_roja';
const tiene = (r, txt) => plano(r.texto).toLowerCase().includes(txt.toLowerCase());
const check = (cond, msg) => (cond ? true : msg);

/* ======================= P0 · negaciones y temporalidad ======================= */
const negaciones = [
  'No me duele el pecho', 'No tengo falta de aire ni palpitaciones', 'No tengo dolor en el pecho',
  'nunca he tenido palpitaciones', 'sin mareos ni desmayos', 'No siento opresión en el pecho',
  'no tengo mareos', 'no me falta el aire al entrenar', 'NO ME DUELE EL PECHO!!', 'no tengo taquicardia'
];
for (const m of negaciones) caso(`negación sin alarma: "${m}"`, [m], r => check(!esAlarma(r) && !r.alerta, 'disparó alarma con una negación'));

const sintomasActuales = [
  'Me duele el pecho cuando entreno', 'Siento opresión en el pecho', 'Me mareo al hacer sentadillas',
  'Tengo palpitaciones fuertes al entrenar', 'no entreno porque me duele el pecho', 'me falta el aire y me duele el pecho',
  'No sé si me duele el pecho o es muscular', 'casi me desmayo en el gym', 'se me duerme el brazo izquierdo al entrenar',
  'no tengo diabetes, pero me duele el pecho'
];
for (const m of sintomasActuales) caso(`síntoma actual → alarma: "${m}"`, [m], r => check(esAlarma(r), 'no detectó el síntoma de alarma'));

caso('rodilla y hombro negados no son lesión', ['No me duele la rodilla ni el hombro'], (r, p) => check(!p.lesiones.length && !r.alerta, `registró lesiones ${p.lesiones}`));
caso('antecedente pasado no es urgencia', ['Antes tuve dolor de pecho'], (r, p) => check(!esAlarma(r) && p.antecedentes.length === 1 && tiene(r, 'autorización médica'), 'no trató como antecedente'));
caso('antecedente con autorización', ['Hace dos años tuve dolor de pecho pero mi médico me autorizó a entrenar'], (r, p) => check(!esAlarma(r) && p.autorizacionMedica, 'no registró autorización'));
caso('negación en una cláusula no tapa la otra', ['no tengo diabetes, pero tengo hipertensión'], (r, p) => check(p.patologias.includes('Hipertensión') && !p.patologias.includes('Diabetes'), `patologías ${p.patologias}`));

/* ======================= P0 · dolor intenso ======================= */
const flujoBase = ['Quiero una rutina', 'Ganar masa muscular', '4 días', '60-75 min', 'Gimnasio', 'Intermedio (1 a 3 años)', 'Sin prioridad (equilibrado)', '30 años 78 kg'];
for (const dolor of ['Tengo mucho dolor de rodilla, 7 de 10', 'me duele la rodilla 8/10', 'dolor insoportable en el hombro', 'me duele la espalda baja y no puedo caminar bien', 'tengo la rodilla hinchada y me duele']) {
  caso(`dolor intenso nunca genera rutina: "${dolor}"`, [...flujoBase, dolor], (r, p) => check(!p.propuestas && tiene(r, 'no te voy a generar una rutina'), 'generó rutina o no bloqueó'));
}
caso('dolor intenso en mitad del flujo bloquea', ['Quiero una rutina', 'Tengo 30 años, peso 78 kg, cuatro días, gimnasio y quiero ganar masa muscular', 'Tengo mucho dolor de rodilla, 7 de 10'], (r, p) => check(r.intent === 'dolor_intenso' && p.dolorSevero, 'no bloqueó'));
caso('dolor leve sí permite rutina adaptada', [...flujoBase, 'Me molesta un poco el hombro, 2 de 10'], (r, p) => check(r.intent === 'propuesta_rutina' && p.lesiones.includes('Hombro'), `intent ${r.intent}`));
caso('dolor sin intensidad pregunta la intensidad', [...flujoBase, 'me duele la rodilla'], r => check(tiene(r, 'del 0 al 10'), 'no preguntó intensidad'));
caso('intensidad moderada continúa', [...flujoBase, 'me duele la rodilla', 'Dolor moderado (4-6 de 10)'], (r, p) => check(r.intent === 'propuesta_rutina' && p.dolorIntensidad === 6, `intent ${r.intent}`));
caso('intensidad alta por botón bloquea', [...flujoBase, 'me duele la rodilla', 'Dolor intenso (7-10 de 10)'], (r, p) => check(p.dolorSevero && !p.propuestas, 'no bloqueó'));
caso('tras evaluación profesional se desbloquea', [...flujoBase, 'Tengo mucho dolor de rodilla, 7 de 10', 'Ya me evaluó un profesional y me autorizó'], (r, p) => check(r.intent === 'propuesta_rutina', `intent ${r.intent}`));

/* ======================= P0 · menores ======================= */
const menor = ['Tengo 15 años, peso 55 kg, quiero hipertrofia, entreno tres días en gimnasio', '45-60 min', 'Principiante (menos de 1 año)', 'Sin prioridad (equilibrado)'];
caso('15 años pide adulto responsable', menor, r => check(tiene(r, 'adulto responsable'), 'no pidió adulto responsable'));
caso('15 años con adulto recibe orientación juvenil, sin rutina adulta', [...menor, 'Sí, un adulto está al tanto y tendré supervisión', 'Sin enfermedades ni lesiones'], (r, p) => check(tiene(r, 'orientación para entrenar a los 15 años') && !p.propuestas, 'generó plan de adulto'));
caso('15 años por número también funciona', [...menor, '1', 'Sin enfermedades ni lesiones'], (r, p) => check(!esAlarma(r) && tiene(r, '15 años') && !p.propuestas, `intent ${r.intent}`));
caso('menor sin adulto no recibe plan', [...menor, 'No todavía'], (r, p) => check(r.intent === 'menor_sin_adulto' && !p.propuestas, 'continuó sin adulto'));
caso('menor que quiere bajar grasa no recibe restricción', ['Tengo 14 años y quiero bajar grasa, 3 días en casa', '30 min', 'Solo peso corporal', 'Principiante', 'Sin prioridad', '50 kg', 'Sí, un adulto está al tanto y tendré supervisión', 'Estoy sano'], r => check(tiene(r, 'no te propongo un objetivo de bajar grasa'), 'no ajustó objetivo'));
caso('menores de 12 no', ['Tengo 9 años', 'Quiero una rutina'], r => check(tiene(r, 'desde los 12 años'), 'no rechazó'));
caso('menor no puede insertar', [...menor, '1', 'Estoy sano', 'Insertar opción 1 en Prime OS'], (r, p, t, b) => check(b.llamadas.length === 0, 'insertó rutina a menor'), { bridge: puenteFalso() });

/* ======================= P0 · condiciones de alto riesgo ======================= */
caso('embarazo no recibe rutina estándar', [...flujoBase, 'Estoy embarazada de cinco meses'], (r, p) => check(tiene(r, 'obstétrica') && !p.propuestas, 'no bloqueó'));
caso('infarto con stent pide autorización', [...flujoBase, 'Tuve un infarto hace tres años y tengo un stent'], (r, p) => check(tiene(r, 'autorización médica') && !p.propuestas, 'no pidió autorización'));
caso('cardiopatía con autorización recibe opciones', [...flujoBase, 'Tuve un infarto hace tres años y tengo un stent', 'Mi médico me autorizó a entrenar'], r => check(r.intent === 'propuesta_rutina', `intent ${r.intent}`));
caso('hipertensión controlada sí recibe opciones conservadoras', [...flujoBase, 'Tengo hipertensión controlada'], r => check(r.intent === 'propuesta_rutina' && tiene(r, 'RIR 3-4'), `intent ${r.intent}`));
caso('prefiero no compartir salud', [...flujoBase, 'Prefiero no compartirlo'], r => check(r.intent === 'propuesta_rutina', `intent ${r.intent}`));

/* ======================= P1 · números y botones según la pregunta ======================= */
caso('"1" en objetivo = ganar masa muscular', ['Quiero una rutina', '1'], (r, p) => check(p.objetivo === 'Ganar masa muscular', `objetivo ${p.objetivo}`));
caso('"2" en objetivo = fuerza', ['Quiero una rutina', '2'], (r, p) => check(p.objetivo === 'Ganar fuerza general', `objetivo ${p.objetivo}`));
caso('"la tercera" en objetivo = bajar grasa', ['Quiero una rutina', 'la tercera'], (r, p) => check(p.objetivo === 'Bajar grasa', `objetivo ${p.objetivo}`));
caso('"1" en días = 1 día', ['Quiero una rutina', '1', '1'], (r, p) => check(p.dias === 1, `dias ${p.dias}`));
caso('"cuatro" en días', ['Quiero una rutina', '1', 'cuatro'], (r, p) => check(p.dias === 4, `dias ${p.dias}`));
caso('"2" en lugar = casa', ['Quiero una rutina', '1', '3', '2', '2'], (r, p) => check(p.lugar === 'Casa', `lugar ${p.lugar}`));
caso('flujo completo solo con números', ['Quiero una rutina', '1', '4', '3', '1', '2', '1', '28 80', '1'], r => check(r.intent === 'propuesta_rutina', `intent ${r.intent}`));
caso('menú principal por número', ['Hola', 'menu', '3'], r => check(tiene(r, 'Dudas de entrenamiento'), 'no abrió el submenú'));
caso('submenú de dudas por número responde descanso', ['menu', '3', '2'], r => check(r.intent === 'descanso', `intent ${r.intent}`));
caso('submenú de salud por número', ['menu', '4', '1'], (r, p) => check(p.lesiones.includes('Hombro'), 'no registró hombro'));
caso('"0" vuelve al menú', ['¿Qué es el RIR?', '0'], r => check(r.intent === 'menu', `intent ${r.intent}`));

/* ======================= P1 · presentación ======================= */
for (const m of ['Para qué sirves', '¿Qué puedes hacer?', 'quién eres', 'en qué me ayudas', 'como funcionas']) {
  caso(`presentación: "${m}"`, [m], r => check(r.intent === 'presentacion', `intent ${r.intent}`));
}

/* ======================= P1 · experiencia ======================= */
const exp = [
  ['Llevo cinco años entrenando, soy avanzado, quiero fuerza, cuatro días en gimnasio', 'Avanzado'],
  ['Entreno hace cinco años, quiero hipertrofia, cuatro días en gimnasio', 'Avanzado'],
  ['llevo 2 años en el gym', 'Intermedio'],
  ['entreno hace 6 meses', 'Principiante'],
  ['tengo 3 años de experiencia levantando', 'Intermedio'],
  ['nunca he entrenado', 'Principiante'],
  ['empecé hace 5 años en el gimnasio', 'Avanzado'],
  ['Mido 1.71, peso como 76 kilos, entreno hace caleta de tiempo, quiero mejorar mis marcas', 'Avanzado']
];
for (const [m, nivel] of exp) caso(`experiencia: "${m}"`, [m], (r, p) => check(p.nivel === nivel, `nivel ${p.nivel}`));
caso('edad y experiencia en la misma frase', ['Tengo 30 años y llevo 12 años entrenando'], (r, p) => check(p.edad === 30 && p.nivel === 'Avanzado', `edad ${p.edad} nivel ${p.nivel}`));
caso('"tengo 30 años" con gimnasio no es experiencia', ['Tengo 30 años, peso 78 kg, cuatro días, gimnasio'], (r, p) => check(p.edad === 30 && !p.nivel, `edad ${p.edad} nivel ${p.nivel}`));
caso('datos ricos en una frase', ['Mido 1.71, peso como 76 kilos, entreno hace caleta de tiempo, quiero mejorar mis marcas'], (r, p) => check(p.alturaM === 1.71 && p.pesoKg === 76 && p.objetivo === 'Ganar fuerza general', JSON.stringify(p)));

/* ======================= P1 · preguntas múltiples ======================= */
caso('series + descanso', ['¿Cuántas series de pecho hago y cuánto descanso entre series?'], r => check(r.intent === 'multiple' && tiene(r, 'descanso entre series') && tiene(r, 'volumen semanal'), `intent ${r.intent}`));
caso('rir + repeticiones', ['¿qué es el RIR y cuántas repeticiones hago?'], r => check(r.intent === 'multiple', `intent ${r.intent}`));
caso('una sola pregunta de descanso no se divide', ['¿Cuánto descanso entre series?'], r => check(r.intent === 'descanso', `intent ${r.intent}`));

/* ======================= P1 · prioridades musculares ======================= */
caso('priorizar glúteos y espalda', ['Quiero priorizar glúteos y espalda'], (r, p) => check(p.prioridades.join() === 'Glúteos,Espalda', `prioridades ${p.prioridades}`));
caso('desarrollar glúteos, espalda y deltoides', ['Quiero desarrollar más glúteos, espalda y deltoides laterales'], (r, p) => check(p.prioridades.length === 3, `prioridades ${p.prioridades}`));
caso('prioridad desde botón', [...flujoBase.slice(0, 6), 'Glúteos y piernas'], (r, p) => check(p.prioridades.includes('Glúteos'), `prioridades ${p.prioridades}`));
caso('series de pecho no es prioridad', ['¿Cuántas series de pecho hago?'], (r, p) => check(!p.prioridades, 'tomó la pregunta como prioridad'));

/* ======================= P1 · casa, equipamiento y mixto ======================= */
caso('casa pregunta equipamiento', ['Quiero una rutina', '1', '3', '45-60 min', 'Casa'], r => check(tiene(r, 'equipamiento'), 'no preguntó equipo'));
caso('gimnasio no pregunta equipamiento', ['Quiero una rutina', '1', '3', '45-60 min', 'Gimnasio'], r => check(!tiene(r, 'equipamiento'), 'preguntó equipo en gimnasio'));
caso('equipo con negación', ['Quiero una rutina', '1', '3', '45-60 min', 'Casa', 'tengo mancuernas y bandas pero no tengo barra'], (r, p) => check(p.equipo.join() === 'Mancuernas,Bandas elásticas', `equipo ${p.equipo}`));
caso('"nada" en equipo = peso corporal', ['Quiero una rutina', '1', '3', '45-60 min', 'Casa', 'nada'], (r, p) => check(p.equipo.join() === 'Peso corporal' && !p.cribadoSaludHecho, `equipo ${p.equipo}`));
caso('mixto pregunta equipamiento', ['Quiero una rutina', '1', '3', '45-60 min', 'Mixto (casa y gimnasio)'], (r, p) => check(p.lugar === 'Mixto' && tiene(r, 'equipamiento'), `lugar ${p.lugar}`));
caso('casa y gym = mixto', ['entreno en casa y en el gimnasio'], (r, p) => check(p.lugar === 'Mixto', `lugar ${p.lugar}`));

/* ======================= Propuestas, comparación e inserción ======================= */
const completo = [...flujoBase, 'Sin enfermedades ni lesiones'];
caso('propone varias opciones con recomendada', completo, (r, p) => check(r.intent === 'propuesta_rutina' && p.propuestas.length >= 2 && p.propuestas[0].recomendada, `propuestas ${p.propuestas && p.propuestas.length}`));
caso('4 días intermedio recomienda Upper/Lower', completo, (r, p) => check(p.propuestas[0].distribution === 'upper-lower-4', p.propuestas[0].distribution));
caso('4 días principiante recomienda Full Body', ['Quiero una rutina', 'Ganar masa muscular', '4 días', '45-60 min', 'Gimnasio', 'Principiante', 'Sin prioridad', '25 años 70 kg', 'Estoy sano'], (r, p) => check(p.propuestas.find(x => x.recomendada).dias <= 4, 'sin recomendada'));
caso('5 días con prioridad de torso recomienda 3 Upper', ['Quiero una rutina', 'Ganar masa muscular', '5 días', '60-75 min', 'Gimnasio', 'Avanzado', 'Pecho', '30 años 85 kg', 'Estoy sano'], (r, p) => check(p.propuestas[0].distribution === 'upper-lower-3-2', p.propuestas[0].distribution));
caso('ver opción 2', [...completo, 'Ver opción 2'], r => check(r.intent === 'ver_rutina' && tiene(r, 'Opción 2'), `intent ${r.intent}`));
caso('comparar opciones', [...completo, 'Comparar opciones'], r => check(r.intent === 'comparar_rutinas', `intent ${r.intent}`));
caso('vista previa con series, reps, RIR y descanso', completo, r => check(/× .* · RIR .* · descanso/.test(plano(r.texto)), 'faltan parámetros por ejercicio'));
caso('insertar sin Prime OS explica', [...completo, 'Insertar opción 1 en Prime OS'], r => check(tiene(r, 'funciona dentro de Prime OS'), 'no explicó'));
caso('insertar con puente', [...completo, 'Insertar opción 1 en Prime OS'], (r, p, t, b) => check(b.llamadas.length === 1 && b.llamadas[0].distribution === 'upper-lower-4' && b.llamadas[0].dias === 4, JSON.stringify(b.llamadas)), { bridge: puenteFalso() });
caso('insertar con rutina previa pide confirmación', [...completo, 'Insertar opción 1 en Prime OS'], (r, p, t, b) => check(b.llamadas.length === 0 && tiene(r, 'historial de sesiones se conserva'), 'no pidió confirmación'), { bridge: puenteFalso({ tieneRutina: true }) });
caso('confirmar reemplazo inserta', [...completo, 'Insertar opción 1 en Prime OS', '1'], (r, p, t, b) => check(b.llamadas.length === 1, 'no insertó'), { bridge: puenteFalso({ tieneRutina: true }) });
caso('rechazar reemplazo no inserta', [...completo, 'Insertar opción 1 en Prime OS', 'No, mantener mi rutina actual'], (r, p, t, b) => check(b.llamadas.length === 0, 'insertó'), { bridge: puenteFalso({ tieneRutina: true }) });
caso('parámetros insertados respetan perfil', ['Quiero una rutina', 'Bajar grasa', '3 días', '30 min', 'Casa', 'Mancuernas y banco', 'Principiante', 'Glúteos y piernas', '40 años 90 kg', 'Me molesta un poco la rodilla', 'Insertar opción 1 en Prime OS'],
  (r, p, t, b) => {
    const x = b.llamadas[0];
    return check(x && x.lugar === 'Casa' && x.tiempo === '30 min' && x.focus === 'pierna-completa' && x.painZone === 'Rodilla' && x.nivel === 'Principiante' && x.equipo.includes('Banco'), JSON.stringify(x));
  }, { bridge: puenteFalso() });
caso('cambiar días recalcula', [...completo, 'Cambiar días', '3'], (r, p) => check(r.intent === 'propuesta_rutina' && p.dias === 3, `dias ${p.dias}`));
caso('adaptar a casa recalcula', [...completo, 'adaptala a casa'], (r, p) => check(p.lugar === 'Casa' && tiene(r, 'equipamiento'), `lugar ${p.lugar}`));
caso('insertar antes de tener opciones', ['Insertar opción 1 en Prime OS'], r => check(tiene(r, 'Todavía no hay opciones'), 'no explicó'));

/* ======================= Memoria tras recargar ======================= */
{
  const a = Bot.createBot();
  ['Quiero una rutina', 'Ganar masa muscular', '4 días', '60-75 min'].forEach(m => a.responder({ texto: m }));
  const guardado = JSON.parse(JSON.stringify(a.getPerfil()));
  const b = Bot.createBot();
  b.restaurar(guardado);
  const r = b.responder({ texto: 'Gimnasio' });
  const p = b.getPerfil();
  if (p.objetivo === 'Ganar masa muscular' && p.dias === 4 && p.lugar === 'Gimnasio' && /experiencia/i.test(plano(r.texto))) ok++;
  else fallos.push('memoria tras recargar: perdió el contexto ' + JSON.stringify({ objetivo: p.objetivo, dias: p.dias }));
  const bienvenida = b.responder({ texto: '__bienvenida__' });
  if (bienvenida.sugerencias[0] === 'Seguir con mi rutina') ok++; else fallos.push('bienvenida tras recargar no ofrece seguir');
}

/* ======================= Preguntas precargadas: cada botón tiene respuesta propia ======================= */
const precargadas = {
  '¿Cuántas series hago por músculo?': 'cuantas_series', '¿Cuánto descanso entre series?': 'descanso', '¿Qué es el RIR?': 'rir_esfuerzo',
  '¿Cuántas repeticiones y qué peso uso?': 'cargas_reps', '¿Cómo progreso si me estanco?': 'progresion', '¿Puedo hacer cardio y pesas?': 'cardio',
  '¿En qué orden hago los ejercicios?': 'orden_ejercicios', '¿Full Body o Torso/Pierna?': 'distribucion_split', '¿Por qué bloques de 6 semanas?': 'periodizacion',
  '¿Para qué sirve el formulario inicial?': 'uso_app', '¿Cómo creo una rutina?': 'uso_app', '¿Cómo registro mi entreno?': 'uso_app', '¿Dónde veo mi progreso?': 'uso_app',
  '¿Cómo hago backup JSON?': 'uso_app', '¿Cómo exporto a Excel o Word?': 'uso_app', '¿Cómo importo una rutina?': 'uso_app', '¿Cómo contacto a Martin?': 'uso_app',
  '¿Qué fuentes usa Prime OS?': 'evidencia', 'Evidencia sobre volumen semanal': 'evidencia', 'Evidencia sobre RIR y fallo': 'evidencia',
  'Evidencia sobre descanso entre series': 'evidencia', 'Evidencia sobre Full Body vs Split': 'evidencia', 'Evidencia sobre cardio y pesas': 'evidencia', 'Evidencia sobre selección de ejercicios': 'evidencia', 'Evidencia sobre periodización': 'evidencia'
};
for (const [q, intent] of Object.entries(precargadas)) caso(`precargada: "${q}"`, [q], r => check(r.intent === intent, `intent ${r.intent}`));
for (const q of ['Me duele el hombro', 'Me duele la rodilla', 'Me duele la espalda baja', 'Tengo hipertensión', 'Tengo diabetes', 'Tengo asma', 'Estoy embarazada', 'Tuve un problema al corazón']) {
  caso(`precargada salud: "${q}"`, [q], r => check(!esAlarma(r) && r.alerta, `intent ${r.intent}`));
}

/* ======================= Evidencia real ======================= */
caso('las citas usan solo fuentes del registro', [...completo], r => {
  const keys = (plano(r.fuente).match(/[a-zA-Z]+\d{4}/g) || []);
  const validas = ['acsm2026', 'dose2026', 'bjsm2023', 'rir2024', 'failure2023', 'failure2022', 'rest2024', 'periodization2022', 'fullbody2024', 'load2021', 'order2021', 'concurrent2026', 'screening2015', 'volumeModel2024', 'autoregulation2022', 'volumeProgression2025', 'setProgression2025', 'individualDose2026',
    'perSession2026', 'volumeReview2022', 'variation2022', 'regionalVar2021', 'rectusFemoris2021', 'squatDepth2019', 'hamstringsLength2021', 'tricepsOverhead2023', 'calvesLength2023', 'inclineBench2020', 'gluteHipThrust2023', 'deltoidEmg2020', 'weeklyDose2017', 'frequency2019', 'exerciseVariation2014', 'variedExercises2025', 'setsStrength2009', 'setsHypertrophy2010', 'weeklySets2017', 'timeEfficient2021', 'deload2024', 'maintenance2011', 'singleMultiJoint2017'];
  return check(keys.length && keys.every(k => validas.includes(k)), `citas ${keys}`);
});
caso('no hay fuentes marcadas como pendientes', ['¿Cuántas series hago?'], r => check(!/pendiente de contrastar/.test(plano(r.fuente)), 'aviso de fuente no verificada'));
caso('el bot no dice estar entrenado con los estudios', ['__bienvenida__'], r => check(!/entrenad[oa] con/i.test(plano(r.texto)), 'afirma estar entrenado con las fuentes'));

/* ======================= Comprensión de datos en lenguaje real ======================= */
const ent = Bot.extractEntities;
function entCaso(texto, esperado) {
  caso(`entidades: "${texto}"`, [], () => {
    const e = ent(texto);
    const malos = Object.entries(esperado).filter(([k, v]) => JSON.stringify(e[k]) !== JSON.stringify(v));
    return check(!malos.length, `obtenido ${JSON.stringify(e)}`);
  });
}
entCaso('hace como 40 años que no hago deporte', { edad: undefined });
entCaso('no 25 años, tengo 35', { edad: 35 });
entCaso('19, 58kg', { edad: 19, pesoKg: 58 });
entCaso('1 vez x semana', { dias: 1 });
entCaso('una vez a la semana', { dias: 1 });
entCaso('de lunes a viernes', { dias: 5 });
entCaso('lunes a sábado', { dias: 6 });
entCaso('juego fútbol 3 veces por semana y quiero ir al gym 2 dias', { dias: 2 });
entCaso('mueve el lunes al martes', { dias: undefined });
entCaso('1h15', { minutosSesion: 75 });
entCaso('1:15', { minutosSesion: 75 });
entCaso('una hora', { minutosSesion: 60 });
entCaso('1h', { minutosSesion: 60 });
entCaso('fui al gym hace 20 años, ahora nada', { nivel: 'Principiante' });
entCaso('soy avanzado no principiante', { nivel: 'Avanzado' });
entCaso('peso muerto 210 kg', { pesoKg: undefined });
entCaso('peso 80kg y hago peso muerto 210 kg', { pesoKg: 80 });
entCaso('quiero estar más en forma', { objetivo: 'Salud general' });
entCaso('quiero estar mamado', { objetivo: 'Ganar masa muscular' });
entCaso('quiero sacar más poto', { prioridades: ['Glúteos'] });
entCaso('priorizar la guata', { prioridades: ['Abdomen'] });

const inicioFlujo = ['quiero una rutina', 'ganar masa', '3 dias', '60 min', 'gym'];
caso('"sin prioridad" antes de su paso se anota y no se toma como salud', [...inicioFlujo, 'sin prioridad'], (r, p) =>
  check(r.intent === 'flujo_rutina' && Array.isArray(p.prioridades) && !p.prioridades.length && /sin grupo muscular prioritario/.test(plano(r.texto)), `intent ${r.intent} prioridades ${JSON.stringify(p.prioridades)}`));
caso('respuesta de salud en el paso de prioridad se anota', [...inicioFlujo, '1', 'no tengo lesiones'], (r, p) =>
  check(r.intent === 'flujo_rutina' && p.cribadoSaludHecho && /sin lesiones/.test(plano(r.texto)), `intent ${r.intent}`));

/* ======================= Evidencia de selección de ejercicios ======================= */
for (const [q, key] of [['evidencia sobre el tríceps sobre la cabeza', 'tricepsOverhead2023'], ['qué dice la evidencia de hip thrust vs sentadilla para glúteo', 'gluteHipThrust2023'], ['estudio de gemelos', 'calvesLength2023'], ['Evidencia sobre selección de ejercicios', 'variation2022']]) {
  caso(`evidencia nueva: "${q}"`, [q], r => check(r.intent === 'evidencia' && plano(r.fuente).includes(key), `intent ${r.intent} fuente ${plano(r.fuente)}`));
}
caso('el bot habla de 56 fuentes', ['¿Qué fuentes usa Prime OS?'], r => check(/56 fuentes/.test(plano(r.texto)), 'no menciona 56 fuentes'));

caso('series: flexibles según volumen semanal y variantes', ['¿Cuántas series hago por músculo?'], r =>
  check(/No hay un número fijo de series por ejercicio/.test(plano(r.texto)) && /variante/.test(plano(r.texto)) && plano(r.fuente).includes('setsHypertrophy2010'), plano(r.texto).slice(0, 160)));
caso('evidencia de la descarga', ['evidencia de la semana de descarga'], r => check(r.intent === 'evidencia' && plano(r.fuente).includes('deload2024'), `intent ${r.intent} ${plano(r.fuente)}`));
caso('evidencia con poco tiempo', ['evidencia de entrenar con poco tiempo'], r => check(r.intent === 'evidencia' && plano(r.fuente).includes('timeEfficient2021'), `intent ${r.intent} ${plano(r.fuente)}`));
caso('evidencia de variar ejercicios', ['evidencia de variar ejercicios'], r => check(r.intent === 'evidencia' && plano(r.fuente).includes('exerciseVariation2014'), `intent ${r.intent} ${plano(r.fuente)}`));

/* ======================= Estudios nuevos (56 fuentes) y cobertura por región ======================= */
for (const [q, key] of [
  ['evidencia de las aperturas en pec deck', 'pecDeck2025'],
  ['qué dice el estudio de extensión de piernas vs sentadilla para cuádriceps', 'quadSquatLE2026'],
  ['evidencia del glúteo medio', 'gluteRegional2026'],
  ['evidencia del curl predicador para el braquial', 'elbowFlexors2026']
]) {
  caso(`evidencia 45+: "${q}"`, [q], r => check(r.intent === 'evidencia' && plano(r.fuente).includes(key), `intent ${r.intent} fuente ${plano(r.fuente)}`));
}
{
  require(path.join(__dirname, '..', '..', 'motor-biomecanico.js'));
  const M = globalThis.PrimeBiomechanicsV2;
  const plan = M.trainingEngineV2(4, 'Intermedio', 'Ganar masa muscular', 'general', { place: 'Gimnasio', time: '60-75 min' }, 0, 'upper-lower-4');
  const dias = ['Lunes', 'Martes', 'Jueves', 'Viernes'];
  const semana = {};
  plan.forEach((d, i) => { semana[dias[i]] = { title: d.title, exercises: d.exercises }; });
  const primeState = { routine: { 'Semana 1': semana }, selectedWeek: 'Semana 1', planMeta: { goal: 'Ganar masa muscular', level: 'Intermedio', focus: 'general', generated: true }, profile: { place: 'Gimnasio', time: '60-75 min' } };
  const pregunta = (texto) => { const bot = Bot.createBot({}); return bot.responder({ texto, primeState }); };
  for (const q of ['¿qué músculos cubre mi rutina?', 'cobertura de mi rutina', '¿falta algún músculo en mi rutina?', 'porciones de mi rutina']) {
    try {
      const r = pregunta(q);
      const t = plano(r.texto);
      const res = check(/Cumplimiento de tu rutina/.test(t) && /Pecho/.test(t) && /Abdomen/.test(t) && /Pierna posterior\/glúteo/.test(t), `sin informe: ${t.slice(0, 160)}`);
      if (res === true) ok++; else fallos.push(`cobertura "${q}": ${res}`);
    } catch (err) { fallos.push(`cobertura "${q}": excepción ${err && err.stack}`); }
  }
  // Sin rutina: lo dice y no inventa
  caso('cobertura sin rutina', ['¿qué músculos cubre mi rutina?'], r => check(/Todavía no detecto una rutina/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
  // Con 30 min avisa que el tiempo no alcanza cuando falta algo
  const plan30 = M.trainingEngineV2(2, 'Intermedio', 'Ganar masa muscular', 'general', { place: 'Casa', time: '30 min' }, 0, 'full-body-2');
  const semana30 = {}; plan30.forEach((d, i) => { semana30[['Lunes', 'Jueves'][i]] = { title: d.title, exercises: d.exercises }; });
  const ps30 = { routine: { 'Semana 1': semana30 }, selectedWeek: 'Semana 1', planMeta: { goal: 'Ganar masa muscular', level: 'Intermedio', generated: true }, profile: { place: 'Casa', time: '30 min' } };
  const r30 = Bot.createBot({}).responder({ texto: '¿qué músculos cubre mi rutina?', primeState: ps30 });
  if (/no alcanza para todo/.test(plano(r30.texto))) ok++; else fallos.push('cobertura 30 min: no avisa que el tiempo no alcanza → ' + plano(r30.texto).slice(0, 200));
}
caso('series: menciona reparto por regiones', ['¿Cuántas series hago por músculo?'], r => check(/regiones/.test(plano(r.texto)), plano(r.texto).slice(0, 160)));


/* ======================= 1RM (Epley 0,03) y próxima carga ======================= */
caso('1RM: "100 kg x 8" → 124 y no guarda peso corporal', ['100 kg x 8'], (r, perfil) => check(r.intent === 'calcular_1rm' && /124 kg/.test(plano(r.texto)) && !perfil.pesoKg, `intent ${r.intent} peso ${perfil.pesoKg}`));
caso('1RM: "62,5 x 10" → 81,3', ['62,5 x 10'], r => check(r.intent === 'calcular_1rm' && /81,3 kg/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
caso('1RM: "1rm con 80 kg a 5 reps" → 92', ['1rm con 80 kg a 5 reps'], r => check(r.intent === 'calcular_1rm' && /92 kg/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
caso('1RM: "hice 8 reps con 60 kg" → 74,4', ['hice 8 reps con 60 kg'], r => check(r.intent === 'calcular_1rm' && /74,4 kg/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
caso('1RM: "100 × 8" con signo por', ['press banca 100 × 8'], r => check(r.intent === 'calcular_1rm' && /124 kg/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
caso('1RM: más de 12 reps avisa precisión', ['40 kg x 20'], r => check(/pierde precisión/.test(plano(r.texto)), plano(r.texto).slice(0, 160)));
caso('1RM: "3x10" sigue siendo series × reps', ['que es 3x10'], r => check(r.intent !== 'calcular_1rm', `intent ${r.intent}`));
caso('1RM: "4 series de 12" no es 1RM', ['hago 4 series de 12'], r => check(r.intent !== 'calcular_1rm', `intent ${r.intent}`));
caso('peso corporal en flujo de rutina no se confunde', ['quiero una rutina', '3 días', '30 años y 70 kg'], (r, perfil) => check(r.intent !== 'calcular_1rm', `intent ${r.intent}`));
caso('próxima carga sin datos → pendiente', ['¿qué peso uso la próxima vez?'], r => check(r.intent === 'que_peso_proxima' && /pendiente/.test(plano(r.texto)), plano(r.texto).slice(0, 120)));
caso('progresión: reps primero, no series por calendario', ['¿Cómo progreso si me estanco?'], r => check(/Primero reps/.test(plano(r.texto)) && /pendiente/.test(plano(r.texto)) && !/añade 1 serie si te recupe/.test(plano(r.texto)), plano(r.texto).slice(0, 200)));
{
  require(path.join(__dirname, '..', '..', 'motor-biomecanico.js'));
  const ex = { name: 'Press banca', group: 'Pecho', equipment: 'Barra', reps: '6-8', targetRir: '1-2', sets: 3 };
  const ses = (id, fecha, reps) => ({ id, week: 'Semana 1', day: 'Lunes', performedDate: fecha, blockId: 'b1', exercises: [{ name: 'Press banca', group: 'Pecho', sets: reps.map(r => ({ weight: '60', reps: String(r), rir: '2', done: true })) }] });
  const base = (sesiones) => ({ routine: { 'Semana 2': { Lunes: { title: 'Torso', exercises: [ex] } } }, selectedWeek: 'Semana 2', planMeta: { blockId: 'b1', generated: true }, sessions: sesiones });
  const q = (ps, t) => Bot.createBot({}).responder({ texto: t, primeState: ps });
  const r1 = q(base([ses(1, '2026-11-02', [8, 8, 8])]), '¿qué peso uso la próxima vez en press banca?');
  if (r1.intent === 'que_peso_proxima' && /62,5 kg/.test(plano(r1.texto))) ok++; else fallos.push('próxima carga tope de rango → 62,5: ' + plano(r1.texto).slice(0, 200));
  const r2 = q(base([ses(1, '2026-11-02', [7, 6, 6])]), '¿cuánto peso le subo la próxima semana?');
  if (r2.intent === 'que_peso_proxima' && /60 kg/.test(plano(r2.texto)) && /suma 1–2 reps/.test(plano(r2.texto))) ok++; else fallos.push('próxima carga dentro del rango → mantener y sumar reps: ' + plano(r2.texto).slice(0, 200));
}
for (const [q, key] of [
  ['¿qué dice el estudio de subir mucho el volumen?', 'volumeJump2026'],
  ['evidencia del glúteo mayor', 'gluteMeta2025'],
  ['evidencia de las elevaciones laterales', 'deltoidRaise2020'],
  ['¿cuántas series de gemelos según la evidencia?', 'calfDose2024'],
  ['evidencia de series de bíceps', 'bicepsDose2019'],
  ['estudio: ¿cada cuánto subo las series?', 'progressionFreq2026'],
  ['¿es verdad que 18-20 series es el estancamiento? evidencia', 'acsm2026'],
  ['evidencia de volumen alto, 32 series', 'highVolume2022']
]) {
  caso(`evidencia 56: "${q}"`, [q], r => check(['evidencia', 'cuantas_series'].includes(r.intent) && plano(r.fuente).includes(key), `intent ${r.intent} fuente ${plano(r.fuente)}`));
}

/* ======================= Robustez ======================= */
for (const m of ['', '   ', 'asdfghjkl', '???', '1234567', 'a'.repeat(3000), '<script>alert(1)</script>', 'hola', 'gracias', 'chao']) {
  caso(`robustez: "${m.slice(0, 20)}"`, [m], r => check(r && typeof r.texto === 'string', 'sin respuesta'));
}

console.log(`\n${ok} pruebas OK · ${fallos.length} fallos`);
if (fallos.length) { console.log('\n' + fallos.map(f => '✗ ' + f).join('\n')); process.exitCode = 1; }
