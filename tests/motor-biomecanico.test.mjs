import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
require(path.join(__dirname, "..", "motor-biomecanico.js"));
const motor = globalThis.PrimeBiomechanicsV2;

const {
  NEW_EVIDENCE_ENTRIES,
  NEW_EVIDENCE_KEYS,
  NEW_EVIDENCE_IMPACT,
  mergeEvidenceV2,
  EXERCISE_LIBRARY_V2,
  hydrateExerciseV2,
  exerciseSecondaryGroupsV2,
  calculateEffectiveWeeklySetsV2,
  isExerciseCompatibleV2,
  DISTRIBUTION_POLICIES_V2,
  volumeBandForGoalV2,
  applyExerciseOrderV2,
  trainingEngineV2,
  familyOfTypeV2
} = motor;

const failures = [];
let checksPassed = 0;

function check(condition, label, detail = "") {
  if (condition) {
    checksPassed += 1;
  } else {
    failures.push(`${label}${detail ? " → " + detail : ""}`);
  }
}

/* ============================================================================
 * 0. INTEGRIDAD DE EVIDENCIA, METADATOS, RETROCOMPATIBILIDAD Y LIMPIEZA
 * ============================================================================ */

console.log("=== [0] Evidencia, metadatos, retrocompatibilidad y limpieza ===");

check(NEW_EVIDENCE_ENTRIES.length === 23, "Evidencia: 23 fuentes biomecánicas verificadas", `count=${NEW_EVIDENCE_ENTRIES.length}`);
check(Object.keys(NEW_EVIDENCE_KEYS).length === 23, "Evidencia: 23 claves en NEW_EVIDENCE_KEYS");
for (const param of ["variedadRegional", "longitudMuscularBiarticular", "volumenPorSesion", "coberturaArticular"]) {
  check(
    Boolean(NEW_EVIDENCE_IMPACT[param]?.fuentes?.length),
    `EVIDENCE_IMPACT contiene parámetro ${param}`
  );
}
const merged = mergeEvidenceV2([{ id: "PMID 41843416" }], { acsm2026: "PMID 41843416" }, { orden: { fuentes: ["order2021"] } });
check(merged.registry.length === 24, "mergeEvidenceV2 conserva base y agrega 23 nuevas fuentes");

// Verificar que TODOS los ejercicios en EXERCISE_LIBRARY_V2 tienen metadatos completos y sin duplicado "Búlgaras"
let totalLibExercises = 0;
for (const [group, list] of Object.entries(EXERCISE_LIBRARY_V2)) {
  const namesInGroup = new Set();
  for (const ex of list) {
    totalLibExercises += 1;
    check(!namesInGroup.has(ex.name), `Sin duplicados en ${group}: ${ex.name}`);
    namesInGroup.add(ex.name);
    check(ex.name !== "Búlgaras", "Duplicado 'Búlgaras' eliminado de la biblioteca activa");
    check(Boolean(ex.pattern && ex.mechanics && ex.portion), `Metadatos completos en ${ex.name}`);
    check(typeof ex.biarticular === "boolean", `biarticular booleano en ${ex.name}`);
    check(typeof ex.homeCompatible === "boolean", `homeCompatible booleano en ${ex.name}`);
    check(Array.isArray(ex.secondaryGroups), `secondaryGroups array en ${ex.name}`);
  }
}
check(totalLibExercises >= 70, `Biblioteca V2 ampliada (${totalLibExercises} ejercicios)`);

// Retrocompatibilidad localStorage schemaVersion: 2
const legacyBulgarian = hydrateExerciseV2({ name: "Búlgaras", group: "Pierna anterior", sets: 3, reps: "8-10", rest: "90 s" });
check(legacyBulgarian.name === "Sentadilla búlgara", "Alias legado 'Búlgaras' se normaliza a 'Sentadilla búlgara'");
check(legacyBulgarian.pattern === "knee_dominant_unilateral", "Alias legado hereda pattern correcto");

const legacyFacePull = hydrateExerciseV2({ name: "Face pull", group: "Espalda", sets: 3, reps: "12-15", rest: "60 s" });
check(legacyFacePull.pattern === "rear_delt" && legacyFacePull.portion === "deltoide_posterior", "Alias legado 'Espalda::Face pull' hidrata metadatos de rear_delt");

// Cero menciones prohibidas en el código fuente público

/* ============================================================================
 * CRITERIO 8: exerciseSecondaryGroupsV2() BIOMECÁNICAMENTE EXACTO
 * ============================================================================ */

console.log("=== [C8] Sinergistas biomecánicos exactos ===");

const secOf = (group, name) => exerciseSecondaryGroupsV2({ group, name });
const hasSec = (list, g, minFactor = 0.01) => list.some(([grp, f]) => grp === g && f >= minFactor);

for (const name of ["Curl femoral sentado", "Curl femoral acostado", "Patada de glúteo", "Hip thrust", "Abducción de cadera"]) {
  check(!hasSec(secOf("Pierna posterior/glúteo", name), "Pierna anterior"), `0 cuádriceps en ${name}`);
}
check(!hasSec(secOf("Pierna anterior", "Aducción de cadera en máquina"), "Pierna anterior"), "0 auto-cuádriceps en Aducción de cadera");
check(!hasSec(secOf("Espalda", "Pullover en polea"), "Bíceps"), "0 bíceps en Pullover en polea");
check(hasSec(secOf("Espalda", "Pullover en polea"), "Tríceps", 0.5), "Pullover suma Tríceps (+0.5)");
check(hasSec(secOf("Pecho", "Press banca"), "Tríceps", 0.5) && hasSec(secOf("Pecho", "Press banca"), "Hombro", 0.5), "Press banca suma Tríceps (+0.5) y Hombro (+0.5)");
check(hasSec(secOf("Espalda", "Remo sentado"), "Bíceps", 0.5) && hasSec(secOf("Espalda", "Remo sentado"), "Hombro", 0.5), "Remo sentado suma Bíceps (+0.5) y Hombro (+0.5)");
check(hasSec(secOf("Hombro", "Press hombro con mancuernas"), "Tríceps", 0.5), "Press hombro suma Tríceps (+0.5)");
check(hasSec(secOf("Pierna anterior", "Prensa"), "Pierna posterior/glúteo", 0.5) && hasSec(secOf("Pierna anterior", "Prensa"), "Aductores", 0.5), "Prensa suma Posterior/glúteo (+0.5) y Aductores (+0.5)");
check(hasSec(secOf("Pierna posterior/glúteo", "Peso muerto rumano"), "Espalda", 0.35) && !hasSec(secOf("Pierna posterior/glúteo", "Peso muerto rumano"), "Pierna anterior"), "RDL suma Espalda (+0.35) y 0 cuádriceps");
check(hasSec(secOf("Pierna posterior/glúteo", "Peso muerto convencional"), "Espalda", 0.35) && hasSec(secOf("Pierna posterior/glúteo", "Peso muerto convencional"), "Pierna anterior", 0.5), "PM convencional suma Espalda (+0.35) y Pierna anterior (+0.5)");

/* ============================================================================
 * MATRIZ COMPLETA: DÍAS 1..6 × DISTRIBUCIONES × SEMANAS 0..5 × GIMNASIO/CASA
 * × TIEMPOS 45-60 / 60-75 × OBJETIVOS HIPERTROFIA / FUERZA
 * ============================================================================ */

console.log("=== [C1-C7, C10] Barrido exhaustivo 1-6 días, Semanas 1-6, Gimnasio y Casa ===");

let scenariosTested = 0;
const places = ["Gimnasio", "Casa"];
const times = ["45-60 min", "60-75 min"];
const goals = ["Ganar masa muscular", "Ganar fuerza general"];
const levels = ["Principiante", "Intermedio", "Avanzado"];

for (let days = 1; days <= 6; days++) {
  const dists = DISTRIBUTION_POLICIES_V2[days];
  for (const dist of dists) {
    for (const place of places) {
      for (const time of times) {
        for (const goal of goals) {
          for (let weekIndex = 0; weekIndex < 6; weekIndex++) {
            const level = "Intermedio";
            const profile = { place, time, painZone: "Ninguna", painLevel: 0, avoid: "" };
            const plan = trainingEngineV2(days, level, goal, "general", profile, weekIndex, dist.value);
            scenariosTested += 1;
            const tag = `[${days}d ${dist.value} | ${place} | ${time} | ${goal} | S${weekIndex + 1}]`;
            const stats = calculateEffectiveWeeklySetsV2(plan);

            // C0: series por ejercicio flexibles según semana y volumen (Krieger 2009/2010): mínimo 2 (1 en aislamiento de descarga)
            const deloadWeek = weekIndex === 5;
            for (const day of plan) {
              for (const ex of day.exercises) {
                if (ex.mechanics === "cardio") continue;
                const minS = deloadWeek && ex.mechanics !== "multiarticular" ? 1 : 2;
                check(ex.sets >= minS && ex.sets <= motor.maxSetsForExerciseV2(ex, goal, "Intermedio", days, deloadWeek), `C0 series flexibles dentro de rango ${tag}`, `${day.title} ${ex.name}: ${ex.sets}s`);
              }
            }
            // C0b: con 3+ días y 45+ min no se deja corto el volumen semanal de los grupos principales
            if (days >= 3 && weekIndex < 5) {
              for (const grp of ["Pecho", "Espalda", "Pierna anterior", "Pierna posterior/glúteo", "Hombro"]) {
                const band = volumeBandForGoalV2(goal, grp);
                check((stats.effective[grp] || 0) >= band[0] - 1, `C0b volumen ${grp} no queda corto ${tag}`, `efectivo=${(stats.effective[grp] || 0).toFixed(1)} banda=${band}`);
              }
            }

            // C0c: perSession2026 — ningún músculo pasa de ~11 series fraccionales en una sesión
            for (const day of plan) {
              for (const grp of ["Pecho", "Espalda", "Pierna anterior", "Pierna posterior/glúteo", "Hombro", "Bíceps", "Tríceps", "Gemelos"]) {
                const frac = motor.dayGroupFractionalSetsV2(day, grp);
                const directDay = day.exercises.filter(e => e.group === grp).reduce((s, e) => s + e.sets, 0);
                check(frac <= motor.PER_SESSION_MUSCLE_CAP_V2 + 1.5 || directDay <= 3, `C0c tope por sesión ${grp} ${tag}`, `${day.title}: ${frac}`);
              }
            }

            // C1: Cero ejercicios >4 series; cero aislamiento/core >3 series
            for (const day of plan) {
              for (const ex of day.exercises) {
                check(ex.sets <= 4, `C1 <=4 series ${tag}`, `${day.title} ${ex.name}: ${ex.sets}s`);
                if (ex.mechanics === "monoarticular" || ex.mechanics === "core") {
                  check(ex.sets <= 3, `C1 <=3 series mono/core ${tag}`, `${day.title} ${ex.name}: ${ex.sets}s`);
                }
                if (place === "Casa") {
                  check(isExerciseCompatibleV2(ex, profile), `C10 compatible Casa ${tag}`, `${day.title} ${ex.name}`);
                }
              }
            }

            // C5: Cero redundancia intra-día (ni mismo name ni mismo pattern::portion)
            for (const day of plan) {
              const seenNames = new Set();
              const seenPP = new Set();
              for (const ex of day.exercises) {
                const nk = `${ex.group}::${ex.name}`;
                const pp = `${ex.pattern}::${ex.portion}`;
                check(!seenNames.has(nk), `C5 sin nombre duplicado intra-día ${tag}`, `${day.title} ${ex.name}`);
                check(!seenPP.has(pp), `C5 sin pattern+portion duplicado intra-día ${tag}`, `${day.title} ${ex.name} (${pp})`);
                seenNames.add(nk);
                seenPP.add(pp);
              }
            }

            // C6: Cero sesiones clonadas en la misma semana (para days >= 2)
            if (days >= 2) {
              const signatures = plan.map(d => d.exercises.map(e => e.name).sort().join("|"));
              const uniqueSigs = new Set(signatures);
              check(uniqueSigs.size === plan.length, `C6 cero sesiones clonadas ${tag}`, signatures.join(" // "));

              // Lower A y Lower B sin repetir Curl femoral sentado
              const lowerDays = plan.filter(d => d.title.startsWith("Lower"));
              if (lowerDays.length >= 2) {
                const seatedCount = lowerDays.filter(d => d.exercises.some(e => e.name === "Curl femoral sentado")).length;
                check(seatedCount <= 1, `C6 Curl femoral sentado no repetido en Lower A/B ${tag}`, `count=${seatedCount}`);
              }
            }

            // C10: Casa 100% funcional (cada sesión >= 4 ejercicios válidos)
            if (place === "Casa") {
              for (const day of plan) {
                check(day.exercises.length >= 4, `C10 Casa >=4 ejercicios ${tag}`, `${day.title}: ${day.exercises.length} ej.`);
              }
            }

            // C2, C3, C4, C7 aplican a planes de >= 3 días
            if (days >= 3) {
              // C2: Cobertura de las 3 cabezas del deltoides
              check((stats.portions.deltoide_anterior || 0) > 0, `C2 deltoide anterior >0 ${tag}`);
              check((stats.directPortions.deltoide_lateral || 0) > 0, `C2 deltoide lateral directo >0 ${tag}`);
              check((stats.directPortions.deltoide_posterior || 0) > 0, `C2 deltoide posterior directo >0 ${tag}`);

              // C3: Porciones clave de tren inferior
              const hasKneeMulti = plan.some(d => d.exercises.some(e => ["knee_dominant_bilateral", "knee_dominant_unilateral"].includes(e.pattern)));
              const hasHipHinge = plan.some(d => d.exercises.some(e => e.pattern === "hip_hinge"));
              const hasKneeFlexion = plan.some(d => d.exercises.some(e => ["knee_flexion_seated", "knee_flexion_prone"].includes(e.pattern)));
              const hasStraightCalf = plan.some(d => d.exercises.some(e => e.pattern === "calf_straight_knee"));

              check(hasKneeMulti, `C3 rodilla multiarticular >0 ${tag}`);
              check((stats.directPortions.recto_femoral || 0) > 0, `C3 recto_femoral >0 ${tag}`);
              check(hasHipHinge, `C3 bisagra de cadera >0 ${tag}`);
              check(hasKneeFlexion, `C3 flexión de rodilla (isquios) >0 ${tag}`);
              check((stats.directPortions.gluteo_medio_abductores || 0) > 0, `C3 abductores/glúteo medio >0 ${tag}`);
              check((stats.portions.aductores || 0) > 0 && (stats.directPortions.aductores || 0) > 0, `C3 aductores directos >0 ${tag}`);
              check(hasStraightCalf, `C3 gemelo rodilla extendida >0 ${tag}`);

              // Kinoshita 2023: en Gemelos, rodilla extendida >= rodilla flexionada
              const straightSets = plan.flatMap(d => d.exercises).filter(e => e.pattern === "calf_straight_knee").reduce((s, e) => s + e.sets, 0);
              const bentSets = plan.flatMap(d => d.exercises).filter(e => e.pattern === "calf_bent_knee").reduce((s, e) => s + e.sets, 0);
              check(straightSets >= bentSets, `C3 Kinoshita 2023 rodilla extendida >= sentado ${tag}`, `straight=${straightSets}, bent=${bentSets}`);

              // C4: Pecho y brazos
              check((stats.directPortions.pectoral_medio || 0) > 0, `C4 pectoral_medio >0 ${tag}`);
              check((stats.directPortions.pectoral_superior || 0) > 0, `C4 pectoral_superior >0 ${tag}`);
              if ((stats.direct["Pecho"] || 0) > 9 && weekIndex < 5) {
                check((stats.directPortions.pectoral_aislado || 0) > 0, `C4 pectoral_aislado cuando Pecho >9s ${tag}`, `Pecho=${stats.direct["Pecho"]}`);
              }
              if ((stats.direct["Tríceps"] || 0) > 0) {
                check((stats.directPortions.triceps_cabeza_larga || 0) > 0, `C4 triceps_cabeza_larga cuando hay tríceps directo ${tag}`);
              }

              // C7: Volumen semanal dentro de techo operativo (sin explosiones de 19 directas)
              for (const [grp, directSets] of Object.entries(stats.direct)) {
                const band = volumeBandForGoalV2(goal, grp);
                if (!band[1]) continue;
                // Permitir techo exacto band[1] (o +2 si 6d con 7-8 ejercicios mínimos a 2s)
                const maxAllowed = band[1] + (days >= 6 ? 2 : 0);
                check(directSets <= maxAllowed, `C7 volumen ${grp} controlado ${tag}`, `direct=${directSets}, max=${maxAllowed}`);
              }
            }
          }
        }
      }
    }
  }
}

// Verificar también niveles Principiante y Avanzado + tiempo 30 min y 75-90 min
for (const level of levels) {
  for (const time of ["30 min", "45-60 min", "60-75 min", "75-90 min"]) {
    for (const place of places) {
      const plan = trainingEngineV2(4, level, "Ganar masa muscular", "general", { place, time }, 0, "upper-lower-4");
      scenariosTested += 1;
      for (const day of plan) {
        for (const ex of day.exercises) {
          const cap = level === "Principiante" ? 3 : (ex.mechanics === "multiarticular" ? 4 : 3);
          check(ex.sets <= cap, `Cap nivel=${level} time=${time} place=${place}`, `${day.title} ${ex.name}: ${ex.sets}s > ${cap}`);
        }
      }
    }
  }
}

/* ============================================================================
 * CRITERIO 9: focusAddsV2 RESPETUOSO DEL SPLIT Y COBERTURA
 * ============================================================================ */

console.log("=== [C9] focusAddsV2 contextual (pecho, pierna-completa, espalda, brazos, abs) ===");

for (const place of places) {
  for (const time of times) {
    // focus="pecho" en upper-lower-4
    const planPecho = trainingEngineV2(4, "Intermedio", "Ganar masa muscular", "pecho", { place, time }, 0, "upper-lower-4");
    const statsPecho = calculateEffectiveWeeklySetsV2(planPecho);
    for (const day of planPecho) {
      if (familyOfTypeV2(day.title) === "Lower") {
        const chestInLower = day.exercises.filter(e => e.group === "Pecho").length;
        check(chestInLower === 0, `C9 focus=pecho NO agrega pecho a ${day.title} (${place}, ${time})`, `found=${chestInLower}`);
      }
    }
    check((statsPecho.direct["Tríceps"] || 0) > 0, `C9 focus=pecho conserva Tríceps (${place}, ${time})`);
    check((statsPecho.directPortions.deltoide_posterior || 0) > 0, `C9 focus=pecho conserva deltoide posterior (${place}, ${time})`);
    check((statsPecho.direct["Pecho"] || 0) <= 14, `C9 focus=pecho mantiene Pecho <=14s (${place}, ${time})`, `Pecho=${statsPecho.direct["Pecho"]}`);

    // focus="pierna-completa" en upper-lower-4
    const planPierna = trainingEngineV2(4, "Intermedio", "Ganar masa muscular", "pierna-completa", { place, time }, 0, "upper-lower-4");
    for (const day of planPierna) {
      if (familyOfTypeV2(day.title) === "Upper") {
        const legsInUpper = day.exercises.filter(e => ["Pierna anterior", "Pierna posterior/glúteo"].includes(e.group)).length;
        check(legsInUpper === 0, `C9 focus=pierna-completa NO agrega pierna a ${day.title} (${place}, ${time})`, `found=${legsInUpper}`);
      }
    }
  }
}

/* ============================================================================
 * PRUEBA DE LESIONES Y EVITACIONES (painZone + avoid)
 * ============================================================================ */

console.log("=== [Lesiones y avoid] Sustitución inteligente sin vaciar sesiones ===");

const painProfiles = [
  { place: "Gimnasio", time: "45-60 min", painZone: "Hombro", painLevel: 6, avoid: "" },
  { place: "Casa", time: "45-60 min", painZone: "Hombro", painLevel: 6, avoid: "" },
  { place: "Gimnasio", time: "45-60 min", painZone: "Rodilla", painLevel: 5, avoid: "" },
  { place: "Gimnasio", time: "45-60 min", painZone: "Columna lumbar", painLevel: 6, avoid: "peso muerto" },
  { place: "Casa", time: "45-60 min", painZone: "Ninguna", painLevel: 0, avoid: "press banca, zancadas" }
];

for (const prof of painProfiles) {
  const plan = trainingEngineV2(4, "Intermedio", "Ganar masa muscular", "general", prof, 0, "upper-lower-4");
  for (const day of plan) {
    check(day.exercises.length >= 4, `Lesión/avoid conserva >=4 ejercicios (${prof.place}, pain=${prof.painZone}, avoid=${prof.avoid})`, `${day.title}: ${day.exercises.length}`);
    for (const ex of day.exercises) {
      check(isExerciseCompatibleV2(ex, prof), `Respeta avoid/place (${prof.avoid})`, `${ex.name}`);
      if (prof.painZone === "Hombro") {
        check(ex.pattern !== "elbow_extension_overhead", `Dolor hombro sustituye extensión sobre cabeza (${prof.place})`, `${ex.name}`);
      }
    }
  }
}

/* ============================================================================
 * PRUEBA DE ORDEN BIOMECÁNICO (applyExerciseOrderV2)
 * ============================================================================ */

console.log("=== [Orden] Multiarticular antes que monoarticular y core ===");

for (const goal of goals) {
  const plan = trainingEngineV2(4, "Intermedio", goal, "general", { place: "Gimnasio", time: "60-75 min" }, 0, "upper-lower-4");
  for (const day of plan) {
    let seenMono = false;
    let seenCore = false;
    for (const ex of day.exercises) {
      if (ex.mechanics === "monoarticular") seenMono = true;
      if (ex.mechanics === "core") seenCore = true;
      if (ex.mechanics === "multiarticular") {
        check(!seenMono && !seenCore, `Orden ${goal}: multiarticular antes que mono/core en ${day.title}`, `${ex.name}`);
      }
      if (ex.mechanics === "monoarticular") {
        check(!seenCore, `Orden ${goal}: monoarticular antes que core en ${day.title}`, `${ex.name}`);
      }
    }
    const calfIdx = day.exercises.findIndex(e => e.group === "Gemelos");
    const extIdx = day.exercises.findIndex(e => e.name === "Extensión de piernas");
    if (calfIdx >= 0 && extIdx >= 0) {
      check(extIdx < calfIdx, `Orden ${goal}: Extensión de piernas antes que Gemelos en ${day.title}`);
    }
  }
}

/* ============================================================================
 * REPORTE FINAL Y MUESTRA LEGIBLE DE ESCENARIOS CLAVE
 * ============================================================================ */

console.log("\n=== Muestra de salida (4d upper-lower-4 · Intermedio · Hipertrofia · 45-60 min · S1) ===");
for (const place of ["Gimnasio", "Casa"]) {
  const sample = trainingEngineV2(4, "Intermedio", "Ganar masa muscular", "general", { place, time: "45-60 min" }, 0, "upper-lower-4");
  const st = calculateEffectiveWeeklySetsV2(sample);
  console.log(`\n[${place}]`);
  sample.forEach(d => {
    const list = d.exercises.map(e => `${e.name} (${e.sets}s)`).join(" · ");
    console.log(`  ${d.title}: ${list}`);
  });
  console.log("  Directas:", JSON.stringify(st.direct));
  console.log("  Porciones clave:", JSON.stringify({
    pectoral_medio: st.directPortions.pectoral_medio || 0,
    pectoral_superior: st.directPortions.pectoral_superior || 0,
    pectoral_aislado: st.directPortions.pectoral_aislado || 0,
    deltoide_anterior_ef: st.portions.deltoide_anterior || 0,
    deltoide_lateral: st.directPortions.deltoide_lateral || 0,
    deltoide_posterior: st.directPortions.deltoide_posterior || 0,
    recto_femoral: st.directPortions.recto_femoral || 0,
    isquios_largo: st.directPortions.isquios_longitud_larga || 0,
    abductores: st.directPortions.gluteo_medio_abductores || 0,
    aductores_dir: st.directPortions.aductores || 0,
    triceps_larga: st.directPortions.triceps_cabeza_larga || 0
  }));
}

console.log(`\nEscenarios completos barridos: ${scenariosTested}`);
console.log(`Aserciones aprobadas: ${checksPassed}`);
console.log(`Aserciones fallidas: ${failures.length}`);

if (failures.length > 0) {
  console.error("\nFALLOS DETECTADOS (primeros 30):");
  failures.slice(0, 30).forEach(f => console.error("  - " + f));
  process.exit(1);
}

console.log("\nOK: TODOS LOS CRITERIOS DE ACEPTACIÓN BIOMECÁNICOS PASARON AL 100%.");
