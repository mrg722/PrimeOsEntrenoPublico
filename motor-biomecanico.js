/* ============================================================================
 * Prime OS · Motor Biomecánico v2 (Evidence Training Engine 2026)
 * Módulo autocontenido, puro JavaScript (cero dependencias externas),
 * 100% retrocompatible con localStorage (schemaVersion: 2) y diseñado como
 * integración directa (drop-in) sobre app.js.
 * ============================================================================ */
(function () {
"use strict";




const BIOMECH_ENGINE_VERSION = "4.0.0";
const BIOMECH_EVIDENCE_VERSION = "2026-12-15";
const INDIRECT_SET_FACTOR = 0.5;

const MUSCLES_V2 = [
  "Pierna anterior",
  "Pierna posterior/glúteo",
  "Gemelos",
  "Pecho",
  "Espalda",
  "Hombro",
  "Bíceps",
  "Tríceps",
  "Abdomen",
  "Cardio/recuperación",
  "General"
];

/* ----------------------------------------------------------------------------
 * 1. EVIDENCIA CIENTÍFICA BIOMECÁNICA VERIFICADA (12 FUENTES NUEVAS)
 * ---------------------------------------------------------------------------- */

const NEW_EVIDENCE_ENTRIES = [
  {
    key: "weeklyDose2017",
    source: "PubMed / J Sports Sci",
    type: "Systematic review + meta-analysis",
    year: 2017,
    authors: "Schoenfeld BJ, Ogborn D, Krieger JW",
    title: "Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis",
    id: "PMID 27433992 · DOI 10.1080/02640414.2016.1210197",
    url: "https://pubmed.ncbi.nlm.nih.gov/27433992/",
    use: "Relación dosis-respuesta graduada entre series semanales y crecimiento muscular: el motor completa el volumen semanal objetivo en vez de recortarlo."
  },
  {
    key: "frequency2019",
    source: "PubMed / J Sports Sci",
    type: "Systematic review + meta-analysis",
    year: 2019,
    authors: "Schoenfeld BJ, Grgic J, Krieger J",
    title: "How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis of studies examining the effects of resistance training frequency",
    id: "PMID 30558493 · DOI 10.1080/02640414.2018.1555906",
    url: "https://pubmed.ncbi.nlm.nih.gov/30558493/",
    use: "Con volumen igualado la frecuencia no cambió de forma relevante la hipertrofia: el volumen de un músculo puede repartirse en varios días y variantes."
  },
  {
    key: "exerciseVariation2014",
    source: "PubMed / J Strength Cond Res",
    type: "Randomized controlled trial (MRI)",
    year: 2014,
    authors: "Fonseca RM, Roschel H, Tricoli V, de Souza EO, Wilson JM, Laurentino GC, Aihara AY, de Souza Leão AR, Ugrinowitsch C",
    title: "Changes in exercises are more effective than in loading schemes to improve muscle strength",
    id: "PMID 24832974 · DOI 10.1519/JSC.0000000000000539",
    url: "https://pubmed.ncbi.nlm.nih.gov/24832974/",
    use: "Variar ejercicios logró hipertrofia en todas las cabezas del cuádriceps; con un único ejercicio no crecieron el vasto medial ni el recto femoral (crecimiento total similar)."
  },
  {
    key: "variedExercises2025",
    source: "PubMed / Res Q Exerc Sport",
    type: "Randomized controlled trial",
    year: 2025,
    authors: "Kassiano W, Costa B, Kunevaliki G, Nunes JP, et al.",
    title: "Muscle Hypertrophy and Strength Adaptations to Systematically Varying Resistance Exercises",
    id: "PMID 39388663 · DOI 10.1080/02701367.2024.2409961",
    url: "https://pubmed.ncbi.nlm.nih.gov/39388663/",
    use: "Con 2 series por ejercicio, rotar ejercicios entre sesiones dio hipertrofia y fuerza similares a repetirlos: la variedad planificada no cuesta resultados."
  },
  {
    key: "setsStrength2009",
    source: "PubMed / J Strength Cond Res",
    type: "Meta-regresión",
    year: 2009,
    authors: "Krieger JW",
    title: "Single versus multiple sets of resistance exercise: a meta-regression",
    id: "PMID 19661829 · DOI 10.1519/JSC.0b013e3181b370be",
    url: "https://pubmed.ncbi.nlm.nih.gov/19661829/",
    use: "2-3 series por ejercicio dieron 46% más fuerza que 1 serie; 4-6 series no fueron distintas de 2-3. Base del techo flexible por ejercicio."
  },
  {
    key: "setsHypertrophy2010",
    source: "PubMed / J Strength Cond Res",
    type: "Meta-análisis",
    year: 2010,
    authors: "Krieger JW",
    title: "Single vs. multiple sets of resistance exercise for muscle hypertrophy: a meta-analysis",
    id: "PMID 20300012 · DOI 10.1519/JSC.0b013e3181d4d436",
    url: "https://pubmed.ncbi.nlm.nih.gov/20300012/",
    use: "Varias series dieron ~40% más hipertrofia que 1; tendencia creciente (1 < 2-3 < 4-6 series) sin diferencia significativa entre 2-3 y 4-6."
  },
  {
    key: "weeklySets2017",
    source: "PubMed / Sports Med",
    type: "Meta-análisis",
    year: 2017,
    authors: "Ralston GW, Kilgore L, Wyatt FB, Baker JS",
    title: "The Effect of Weekly Set Volume on Strength Gain: A Meta-Analysis",
    id: "PMID 28755103 · DOI 10.1007/s40279-017-0762-7",
    url: "https://pubmed.ncbi.nlm.nih.gov/28755103/",
    use: "Relación dosis-respuesta entre series semanales y fuerza: volumen semanal medio o alto supera al bajo, en multiarticulares y aislamiento."
  },
  {
    key: "timeEfficient2021",
    source: "PubMed / Sports Med",
    type: "Revisión narrativa",
    year: 2021,
    authors: "Iversen VM, Norum M, Schoenfeld BJ, Fimland MS",
    title: "No Time to Lift? Designing Time-Efficient Training Programs for Strength and Hypertrophy: A Narrative Review",
    id: "PMID 34125411 · DOI 10.1007/s40279-021-01490-1",
    url: "https://pubmed.ncbi.nlm.nih.gov/34125411/",
    use: "Con poco tiempo: priorizar multiarticulares (empuje, tracción y pierna), mínimo 4 series semanales por músculo; el volumen semanal pesa más que la frecuencia."
  },
  {
    key: "deload2024",
    source: "PubMed / PeerJ",
    type: "Ensayo controlado aleatorizado",
    year: 2024,
    authors: "Coleman M, Burke R, Augustin F, et al., Schoenfeld BJ",
    title: "Gaining more from doing less? The effects of a one-week deload period during supervised resistance training on muscular adaptations",
    id: "PMID 38274324 · DOI 10.7717/peerj.16777",
    url: "https://pubmed.ncbi.nlm.nih.gov/38274324/",
    use: "Parar por completo una semana a mitad del programa no cambió la hipertrofia pero empeoró la fuerza: la descarga reduce volumen sin dejar de entrenar."
  },
  {
    key: "maintenance2011",
    source: "PubMed / Med Sci Sports Exerc",
    type: "Ensayo controlado aleatorizado",
    year: 2011,
    authors: "Bickel CS, Cross JM, Bamman MM",
    title: "Exercise dosing to retain resistance training adaptations in young and older adults",
    id: "PMID 21131862 · DOI 10.1249/MSS.0b013e318207c15d",
    url: "https://pubmed.ncbi.nlm.nih.gov/21131862/",
    use: "Un tercio (y hasta un noveno) de la dosis mantuvo la hipertrofia en jóvenes, pero no en mayores de 60: base de la descarga y del mantenimiento."
  },
  {
    key: "singleMultiJoint2017",
    source: "PubMed / Sports Med",
    type: "Revisión",
    year: 2017,
    authors: "Gentil P, Fisher J, Steele J",
    title: "A Review of the Acute Effects and Long-Term Adaptations of Single- and Multi-Joint Exercises during Resistance Training",
    id: "PMID 27677913 · DOI 10.1007/s40279-016-0627-5",
    url: "https://pubmed.ncbi.nlm.nih.gov/27677913/",
    use: "En brazos, sumar monoarticulares a un programa de multiarticulares no dio más tamaño ni fuerza a largo plazo; útiles para lumbares o desequilibrios."
  },
  {
    key: "pecDeck2025",
    source: "PubMed / J Strength Cond Res",
    type: "Ensayo intra-sujeto",
    year: 2025,
    authors: "Pinto MD, Ughini C, Nunes JP, Cadore EL, Pinto RS",
    title: "Pectoralis Clavicular and Sternocostal Thicknesses Increase Similarly in Response to One and Three Sets of Pec Deck Resistance Training in Untrained Young Men",
    id: "PMID 40266636 · DOI 10.1519/JSC.0000000000005045",
    url: "https://pubmed.ncbi.nlm.nih.gov/40266636/",
    use: "Las aperturas (pec deck) hicieron crecer por igual la porción clavicular y la esternocostal del pectoral; 1 y 3 series dieron resultados similares en principiantes."
  },
  {
    key: "quadSquatLE2026",
    source: "PubMed / J Strength Cond Res",
    type: "Ensayo controlado aleatorizado",
    year: 2026,
    authors: "Kassiano W, Costa B, Kunevaliki G, et al., Cyrino ES",
    title: "Comparison of Muscle Hypertrophy and Strength Adaptations Induced by Back Squat and Leg Extension Resistance Exercises",
    id: "PMID 41379528 · DOI 10.1519/JSC.0000000000005338",
    url: "https://pubmed.ncbi.nlm.nih.gov/41379528/",
    use: "En 63 mujeres: la extensión de piernas hizo crecer más el recto femoral y la sentadilla, más el vasto lateral distal. Base para combinar ambos patrones."
  },
  {
    key: "gluteRegional2026",
    source: "PubMed / J Strength Cond Res",
    type: "Ensayo intra-sujeto (resonancia)",
    year: 2026,
    authors: "Attarieh P, Nunes JP, Khani S, et al., Shahrbanian S",
    title: "Regional Hypertrophy of the Gluteal Muscles Is Task-Specific: Differential Responses to 10 Weeks of Hip Extension Versus Hip Abduction Training",
    id: "PMID 42842490 · DOI 10.1519/JSC.0000000000005701",
    url: "https://pubmed.ncbi.nlm.nih.gov/42842490/",
    use: "La extensión de cadera creció más el glúteo mayor (sobre todo distal) y no el medio/menor; la abducción creció el glúteo mayor proximal y algo el medio/menor."
  },
  {
    key: "elbowFlexors2026",
    source: "PubMed / J Sports Sci",
    type: "Ensayo intra-sujeto (resonancia)",
    year: 2026,
    authors: "Kobayashi Y, Maeo S, Eihara Y, et al., Isaka T",
    title: "Exercise-specific preferential hypertrophy of individual elbow flexor muscles after incline versus preacher dumbbell curl training",
    id: "PMID 42829982 · DOI 10.1080/02640414.2026.2741751",
    url: "https://pubmed.ncbi.nlm.nih.gov/42829982/",
    use: "El curl inclinado favoreció al bíceps braquial y el predicador al braquial y braquiorradial; el total de flexores del codo fue similar."
  },
  {
    key: "perSession2026",
    source: "PubMed / Sports Medicine",
    type: "Systematic review + meta-regresión",
    year: 2026,
    authors: "Remmert JF, Pelland JC, Robinson ZP, Hinson SR, Zourdos MC",
    title: "Is There Too Much of a Good Thing? Meta-regressions of the Effect of Per-Session Volume on Hypertrophy and Strength: A Systematic Review",
    id: "PMID 43155272 · DOI 10.1007/s40279-026-02590-6",
    url: "https://pubmed.ncbi.nlm.nih.gov/43155272/",
    use: "Muestra rendimientos decrecientes del volumen por sesión (punto sin superioridad detectable ~11 series fraccionales/sesión para hipertrofia y ~2 series directas/sesión para fuerza; los autores piden interpretarlo con cautela). Prime OS lo traduce, como decisión de diseño propia, en 2-3 series por ejercicio, como máximo ~11 series fraccionales por músculo en una sesión y el resto del volumen semanal en variantes complementarias."
  },
  {
    key: "volumeReview2022",
    source: "PubMed / J Hum Kinet",
    type: "Systematic review + meta-analysis",
    year: 2022,
    authors: "Baz-Valle E, Balsalobre-Fernández C, Alix-Fages C, Santos-Concejero J",
    title: "A Systematic Review of the Effects of Different Resistance Training Volumes on Muscle Hypertrophy",
    id: "PMID 35291645 · PMCID PMC8884877 · DOI 10.2478/hukin-2022-0017",
    url: "https://pubmed.ncbi.nlm.nih.gov/35291645/",
    use: "En hombres jóvenes entrenados no hubo diferencias entre 12-20 y >20 series semanales en cuádriceps ni bíceps (sí a favor de más volumen en tríceps); respalda bandas moderadas y recortar excesos automáticos en rutinas de 5-6 días."
  },
  {
    key: "variation2022",
    source: "PubMed / J Strength Cond Res",
    type: "Systematic review",
    year: 2022,
    authors: "Kassiano W, Nunes JP, Costa B, Ribeiro AS, Schoenfeld BJ, Cyrino ES",
    title: "Does Varying Resistance Exercises Promote Superior Muscle Hypertrophy and Strength Gains? A Systematic Review",
    id: "PMID 35438660 · DOI 10.1519/JSC.0000000000004258",
    url: "https://pubmed.ncbi.nlm.nih.gov/35438660/",
    use: "Cierta variación sistemática de ejercicios favorece la hipertrofia regional y la fuerza dinámica; la variación excesiva o aleatoria y los ejercicios redundantes pueden perjudicar las adaptaciones."
  },
  {
    key: "regionalVar2021",
    source: "PubMed / Int J Sports Med",
    type: "Randomized controlled trial",
    year: 2021,
    authors: "Costa BDV, Kassiano W, Nunes JP, Kunevaliki G, Castro-E-Souza P, Rodacki A, Cyrino LT, Cyrino ES, Fortes LS",
    title: "Does Performing Different Resistance Exercises for the Same Muscle Group Induce Non-Homogeneous Hypertrophy?",
    id: "PMID 33440446 · DOI 10.1055/a-1308-3674",
    url: "https://pubmed.ncbi.nlm.nih.gov/33440446/",
    use: "Variar ejercicios complementarios por grupo muscular produjo crecimiento significativo en todas las regiones medidas del muslo y los brazos, frente a zonas sin crecimiento al repetir siempre el mismo ejercicio."
  },
  {
    key: "rectusFemoris2021",
    source: "PubMed / J Sports Sci",
    type: "Randomized controlled trial",
    year: 2021,
    authors: "Zabaleta-Korta A, Fernández-Peña E, Torres-Unda J, Garbisu-Hualde A, Santos-Concejero J",
    title: "The role of exercise selection in regional Muscle Hypertrophy: A randomized controlled trial",
    id: "PMID 34743671 · DOI 10.1080/02640414.2021.1929736",
    url: "https://pubmed.ncbi.nlm.nih.gov/34743671/",
    use: "La extensión de piernas generó hipertrofia significativa en las 3 regiones del recto femoral (biarticular), mientras la sentadilla en Smith enfatizó el vasto lateral; justifica incluir extensión de rodilla semanalmente."
  },
  {
    key: "squatDepth2019",
    source: "PubMed / Eur J Appl Physiol",
    type: "Randomized controlled trial (MRI)",
    year: 2019,
    authors: "Kubo K, Ikebukuro T, Yata H",
    title: "Effects of squat training with different depths on lower limb muscle volumes",
    id: "PMID 31230110 · DOI 10.1007/s00421-019-04181-y",
    url: "https://pubmed.ncbi.nlm.nih.gov/31230110/",
    use: "La sentadilla profunda superó a media sentadilla en aductores (+6.2% vs +2.7%) y glúteo mayor (+6.7% vs +2.2%), pero ninguna profundidad aumentó significativamente el recto femoral ni los isquiosurales."
  },
  {
    key: "hamstringsLength2021",
    source: "PubMed / Med Sci Sports Exerc",
    type: "Randomized controlled trial (MRI)",
    year: 2021,
    authors: "Maeo S, Huang M, Wu Y, Sakurai H, Kusagawa Y, Sugiyama T, Kanehisa H, Isaka T",
    title: "Greater Hamstrings Muscle Hypertrophy but Similar Damage Protection after Training at Long versus Short Muscle Lengths",
    id: "PMID 33009197 · PMCID PMC7969179 · DOI 10.1249/MSS.0000000000002523",
    url: "https://pubmed.ncbi.nlm.nih.gov/33009197/",
    use: "El curl femoral sentado (isquios biarticulares estirados por flexión de cadera) produjo mayor hipertrofia total (~14% vs ~9%) que el curl acostado; se prioriza sentado y se complementa con bisagra de cadera."
  },
  {
    key: "tricepsOverhead2023",
    source: "PubMed / Eur J Sport Sci",
    type: "Randomized controlled trial (MRI)",
    year: 2023,
    authors: "Maeo S, Wu Y, Huang M, Sakurai H, Kusagawa Y, Sugiyama T, Kanehisa H, Isaka T",
    title: "Triceps brachii hypertrophy is substantially greater after elbow extension training performed in the overhead versus neutral arm position",
    id: "PMID 35819335 · DOI 10.1080/17461391.2022.2100279",
    url: "https://pubmed.ncbi.nlm.nih.gov/35819335/",
    use: "La extensión de tríceps sobre cabeza superó a brazo neutro en cabeza larga (+28.5% vs +19.6%) y tríceps total (+19.9% vs +13.9%); se incorpora sistemáticamente salvo restricción de hombro."
  },
  {
    key: "calvesLength2023",
    source: "PubMed / Front Physiol",
    type: "Randomized controlled trial (MRI)",
    year: 2023,
    authors: "Kinoshita M, Maeo S, Kobayashi Y, Eihara Y, Ono M, Sato M, Sugiyama T, Kanehisa H, Isaka T",
    title: "Triceps surae muscle hypertrophy is greater after standing versus seated calf-raise training",
    id: "PMID 38156065 · DOI 10.3389/fphys.2023.1272106",
    url: "https://pubmed.ncbi.nlm.nih.gov/38156065/",
    use: "Gemelos con rodilla extendida superó ampliamente a sentado en gastrocnemio lateral (+12.4% vs +1.7%) y medial (+9.2% vs +0.6%) con sóleo similar; se prioriza rodilla extendida como base semanal."
  },
  {
    key: "inclineBench2020",
    source: "PubMed / Int J Exerc Sci",
    type: "Randomized controlled trial",
    year: 2020,
    authors: "Chaves SFN, Rocha-Júnior VA, Encarnação IGA, Martins-Costa HC, Freitas EDS, Coelho DB, Franco FSC, Loenneke JP, Bottaro M, Ferreira-Júnior JB",
    title: "Effects of Horizontal and Incline Bench Press on Neuromuscular Adaptations in Untrained Young Men",
    id: "PMID 32922646 · PMCID PMC7449336 · DOI 10.70252/FDNB1158",
    url: "https://pubmed.ncbi.nlm.nih.gov/32922646/",
    use: "En hombres no entrenados, la fuerza mejoró igual con press plano, inclinado o ambos; el inclinado aumentó más el grosor en la zona superior del pectoral (2.º espacio intercostal). Sustenta mantener empuje inclinado junto al plano."
  },
  {
    key: "gluteHipThrust2023",
    source: "PubMed / Front Physiol",
    type: "Randomized controlled trial (MRI)",
    year: 2023,
    authors: "Plotkin DL, Rodas MA, Vigotsky AD, McIntosh MC, Breeze E, Ubrik R, Robitzsch C, Agyin-Birikorang A, Mattingly ML, Michel JM, Kontos NJ, Frugé AD, Wilburn CM, Weimar WH, Bashir A, Beyers RJ, Roberts MD",
    title: "Hip thrust and back squat training elicit similar gluteus muscle hypertrophy and transfer similarly to the deadlift",
    id: "PMID 37877099 · PMCID PMC10593473 · DOI 10.3389/fphys.2023.1279170",
    url: "https://pubmed.ncbi.nlm.nih.gov/37877099/",
    use: "Hip thrust y sentadilla lograron hipertrofia de glúteo similar; la sentadilla hipertrofió más cuádriceps y aductores, y el glúteo medio/menor creció poco con ambos. Apoya sumar trabajo específico de abductores."
  },
  {
    key: "deltoidEmg2020",
    source: "PubMed / J Hum Kinet",
    type: "Estudio EMG de porciones del deltoides",
    year: 2020,
    authors: "Campos YAC, Vianna JM, Guimarães MP, et al.",
    title: "Different Shoulder Exercises Affect the Activation of Deltoid Portions in Resistance-Trained Individuals",
    id: "PMID 33312291 · DOI 10.2478/hukin-2020-0033",
    url: "https://pubmed.ncbi.nlm.nih.gov/33312291/",
    use: "Estudio de activación (EMG): el press de hombro activa más el deltoide anterior y las elevaciones laterales el medio, mientras press banca y aperturas activan poco el medio y el posterior. Guía cubrir el deltoide lateral y posterior con trabajo directo."
  },
  {
    key: "individualVolume2022",
    source: "PubMed / J Strength Cond Res",
    type: "Ensayo aleatorizado intra-sujeto",
    year: 2022,
    authors: "Scarpelli MC, Nóbrega SR, Santanielo N, et al.",
    title: "Muscle Hypertrophy Response Is Affected by Previous Resistance Training Volume in Trained Individuals",
    id: "PMID 32108724 · DOI 10.1519/JSC.0000000000003558",
    url: "https://pubmed.ncbi.nlm.nih.gov/32108724/",
    use: "Individualizar el volumen (1,2× las series habituales) dio más hipertrofia del vasto lateral que 22 series estándar: el motor parte de bandas y ajusta según el registro real."
  },
  {
    key: "volumeJump2026",
    source: "PubMed / J Appl Physiol",
    type: "Ensayo aleatorizado intra-sujeto",
    year: 2026,
    authors: "Camargo JBB, Bittencourt D, Michel JM, et al.",
    title: "Large increases in resistance training volume do not impair muscle hypertrophy or anabolic-catabolic molecular signaling in trained individuals",
    id: "PMID 42461790 · DOI 10.1152/japplphysiol.00284.2026",
    url: "https://pubmed.ncbi.nlm.nih.gov/42461790/",
    use: "Subir el volumen +120% no dio más hipertrofia que +20%: el motor progresa con reps y carga y solo suma 1–2 series al músculo estancado."
  },
  {
    key: "deltoidRaise2020",
    source: "PubMed / IJERPH",
    type: "Estudio EMG transversal",
    year: 2020,
    authors: "Coratella G, Tornatore G, Longo S, Esposito F, Cè E",
    title: "An Electromyographic Analysis of Lateral Raise Variations and Frontal Raise in Competitive Bodybuilders",
    id: "PMID 32824894 · DOI 10.3390/ijerph17176015",
    url: "https://pubmed.ncbi.nlm.nih.gov/32824894/",
    use: "Activación (EMG, no hipertrofia medida): la elevación lateral con rotación neutra es el estímulo más directo del deltoide medio; la frontal activa sobre todo anterior y pectoral."
  },
  {
    key: "gluteMeta2025",
    source: "PubMed / Front Physiol",
    type: "Systematic review + meta-analysis",
    year: 2025,
    authors: "Krause Neto W, Krause TLV, Gama EF",
    title: "The impact of resistance training on gluteus maximus hypertrophy: a systematic review and meta-analysis",
    id: "PMID 40276368 · DOI 10.3389/fphys.2025.1542334",
    url: "https://pubmed.ncbi.nlm.nih.gov/40276368/",
    use: "Ejercicios de extensión de cadera, solos o combinados, hipertrofian el glúteo mayor (SMD 0,71): el motor combina sentadilla/prensa con hip thrust o patada según material."
  },
  {
    key: "fatigueFramework2026",
    source: "PubMed / J Funct Morphol Kinesiol",
    type: "Narrative review",
    year: 2026,
    authors: "Tsartsapakis I, Trigonis I, Lyrtzis C, et al.",
    title: "Resistance Training for Hypertrophy in Trained Populations: A Narrative Review and Fatigue-Management Framework (2020-2026)",
    id: "PMID 43081354 · DOI 10.3390/jfmk11040454",
    url: "https://pubmed.ncbi.nlm.nih.gov/43081354/",
    use: "Marco orientativo: 12–20 series semanales por grupo como punto de partida, RIR 1–3 sin fallo obligatorio, tensión en estiramiento y ajuste del volumen según fatiga."
  },
  {
    key: "bicepsDose2019",
    source: "PubMed / Int J Sports Physiol Perform",
    type: "Randomized controlled trial",
    year: 2019,
    authors: "Heaselgrave SR, Blacker J, Smeuninx B, et al.",
    title: "Dose-Response Relationship of Weekly Resistance-Training Volume and Frequency on Muscular Adaptations in Trained Men",
    id: "PMID 30160627 · DOI 10.1123/ijspp.2018-0427",
    url: "https://pubmed.ncbi.nlm.nih.gov/30160627/",
    use: "Bíceps: 9, 18 o 27 series semanales hicieron crecer el músculo sin diferencias significativas; 9 series en una sesión bastaron."
  },
  {
    key: "quadDose2022",
    source: "PubMed / J Strength Cond Res",
    type: "Randomized trial",
    year: 2022,
    authors: "Aube D, Wadhi T, Rauch J, et al.",
    title: "Progressive Resistance Training Volume: Effects on Muscle Thickness, Mass, and Strength Adaptations in Resistance-Trained Individuals",
    id: "PMID 32058362 · DOI 10.1519/JSC.0000000000003524",
    url: "https://pubmed.ncbi.nlm.nih.gov/32058362/",
    use: "Pierna en personas muy entrenadas: 12, 18 o 24 series semanales dieron crecimiento similar; 18 tendió a dar más fuerza que 24."
  },
  {
    key: "highVolume2022",
    source: "PubMed / J Strength Cond Res",
    type: "Randomized controlled trial",
    year: 2022,
    authors: "Brigatto FA, Lima LEM, Germano MD, et al.",
    title: "High Resistance-Training Volume Enhances Muscle Thickness in Resistance-Trained Men",
    id: "PMID 31868813 · DOI 10.1519/JSC.0000000000003413",
    url: "https://pubmed.ncbi.nlm.nih.gov/31868813/",
    use: "Con 32 series semanales hubo algo más de grosor y fuerza de pierna que con 16, con muestras muy pequeñas (9 por grupo)."
  },
  {
    key: "setProgression2024",
    source: "PubMed / Med Sci Sports Exerc",
    type: "Randomized trial",
    year: 2024,
    authors: "Enes A, De Souza EO, Souza-Junior TP",
    title: "Effects of Different Weekly Set Progressions on Muscular Adaptations in Trained Males: Is There a Dose-Response Effect?",
    id: "PMID 37796222 · DOI 10.1249/MSS.0000000000003317",
    url: "https://pubmed.ncbi.nlm.nih.gov/37796222/",
    use: "Sumar +4 o +6 series cada 2 semanas dio más 1RM que mantener el volumen; la hipertrofia no difirió entre grupos."
  },
  {
    key: "progressionFreq2026",
    source: "PubMed / J Strength Cond Res",
    type: "Within-subject trial",
    year: 2026,
    authors: "Enes A, Macedo ACG, Nass G, et al.",
    title: "How Often Should Volume Increase? Effects of Different Volume-Progression Frequencies on Strength and Hypertrophy Adaptations in Women",
    id: "PMID 43044063 · DOI 10.1519/JSC.0000000000005747",
    url: "https://pubmed.ncbi.nlm.nih.gov/43044063/",
    use: "Sumar 2 series cada 2 o cada 4 semanas dio la misma fuerza y el mismo crecimiento del cuádriceps en mujeres entrenadas."
  },
  {
    key: "calfDose2024",
    source: "PubMed / Int J Sports Med",
    type: "Randomized controlled trial",
    year: 2024,
    authors: "Kassiano W, Costa BDV, Kunevaliki G, et al.",
    title: "Bigger Calves from Doing Higher Resistance Training Volume?",
    id: "PMID 38684187 · DOI 10.1055/a-2316-7885",
    url: "https://pubmed.ncbi.nlm.nih.gov/38684187/",
    use: "Gemelos: 12 series semanales hicieron crecer más el tríceps sural que 6 en mujeres no entrenadas; 9 no difirió de ninguna."
  }
];

const NEW_EVIDENCE_KEYS = {
  perSession2026: "PMID 43155272",
  volumeReview2022: "PMID 35291645",
  variation2022: "PMID 35438660",
  regionalVar2021: "PMID 33440446",
  rectusFemoris2021: "PMID 34743671",
  squatDepth2019: "PMID 31230110",
  hamstringsLength2021: "PMID 33009197",
  tricepsOverhead2023: "PMID 35819335",
  calvesLength2023: "PMID 38156065",
  inclineBench2020: "PMID 32922646",
  gluteHipThrust2023: "PMID 37877099",
  deltoidEmg2020: "PMID 33312291",
  individualVolume2022: "PMID 32108724",
  volumeJump2026: "PMID 42461790",
  deltoidRaise2020: "PMID 32824894",
  gluteMeta2025: "PMID 40276368",
  fatigueFramework2026: "PMID 43081354",
  bicepsDose2019: "PMID 30160627",
  quadDose2022: "PMID 32058362",
  highVolume2022: "PMID 31868813",
  setProgression2024: "PMID 37796222",
  progressionFreq2026: "PMID 43044063",
  calfDose2024: "PMID 38684187",
  weeklyDose2017: "PMID 27433992",
  frequency2019: "PMID 30558493",
  exerciseVariation2014: "PMID 24832974",
  variedExercises2025: "PMID 39388663",
  setsStrength2009: "PMID 19661829",
  setsHypertrophy2010: "PMID 20300012",
  weeklySets2017: "PMID 28755103",
  timeEfficient2021: "PMID 34125411",
  deload2024: "PMID 38274324",
  maintenance2011: "PMID 21131862",
  singleMultiJoint2017: "PMID 27677913",
  pecDeck2025: "PMID 40266636",
  quadSquatLE2026: "PMID 41379528",
  gluteRegional2026: "PMID 42842490",
  elbowFlexors2026: "PMID 42829982"
};

const NEW_EVIDENCE_IMPACT = {
  variedadRegional: {
    fuentes: ["variation2022", "regionalVar2021", "exerciseVariation2014", "variedExercises2025", "inclineBench2020", "deltoidEmg2020", "deltoidRaise2020"],
    porQue: "Combinar patrones y porciones complementarias por grupo muscular favorece la cobertura regional sin variación aleatoria ni redundancia; en fuerza prima la especificidad."
  },
  longitudMuscularBiarticular: {
    fuentes: ["rectusFemoris2021", "hamstringsLength2021", "tricepsOverhead2023", "calvesLength2023"],
    porQue: "Los músculos biarticulares (recto femoral, isquiosurales, cabeza larga del tríceps y gastrocnemio) se benefician de ángulos y longitudes específicas que los compuestos solos no cubren por completo."
  },
  volumenPorSesion: {
    fuentes: ["perSession2026", "weeklyDose2017", "weeklySets2017", "setsStrength2009", "setsHypertrophy2010", "frequency2019", "variedExercises2025", "exerciseVariation2014", "timeEfficient2021", "singleMultiJoint2017", "deload2024", "maintenance2011", "volumeReview2022", "dose2026", "bicepsDose2019", "quadDose2022", "calfDose2024", "progressionFreq2026"],
    porQue: "Conclusión de la evidencia: no hay un número fijo de series por ejercicio ni de ejercicios por músculo. Manda el volumen semanal de cada músculo (weeklyDose2017, weeklySets2017, dose2026), que sale del objetivo, el nivel y la semana del bloque; repartirlo en más o menos días rinde parecido (frequency2019). Por ejercicio, 2-3 series dan la mayor parte del beneficio y 4-6 no difieren de 2-3 (setsStrength2009, setsHypertrophy2010), y en una misma sesión cada serie extra rinde menos (perSession2026: ~11 series fraccionales por músculo). Por eso el motor sube primero cada ejercicio a 3 series, luego suma una variante que aporte un patrón o porción nueva (exerciseVariation2014, variedExercises2025) y solo si aún falta volumen llega a 4 series en multiarticulares (3 en aislamiento y en principiantes). Con poco tiempo prioriza multiarticulares con más series (timeEfficient2021, singleMultiJoint2017) y en la descarga reduce volumen sin dejar de entrenar (deload2024, maintenance2011)."
  },
  coberturaRegional: {
    fuentes: ["inclineBench2020", "pecDeck2025", "quadSquatLE2026", "rectusFemoris2021", "gluteRegional2026", "gluteHipThrust2023", "hamstringsLength2021", "elbowFlexors2026", "tricepsOverhead2023", "calvesLength2023", "deltoidEmg2020", "squatDepth2019", "variation2022", "singleMultiJoint2017", "acsm2026", "gluteMeta2025", "deltoidRaise2020"],
    porQue: "Cada región muscular con evidencia se cubre sin redundancia: pectoral clavicular y esternocostal (inclineBench2020, pecDeck2025), vastos y recto femoral (quadSquatLE2026, rectusFemoris2021), glúteo mayor y medio (gluteRegional2026, gluteHipThrust2023), isquios por flexión de rodilla (hamstringsLength2021), bíceps, braquial y braquiorradial (elbowFlexors2026), cabeza larga del tríceps (tricepsOverhead2023) y gastrocnemio (calvesLength2023). Las regiones con solo biomecánica o EMG se cubren con menor exigencia, y no se inventan dosis por porción."
  },
  coberturaArticular: {
    fuentes: ["squatDepth2019", "gluteHipThrust2023", "deltoidEmg2020", "deltoidRaise2020", "gluteMeta2025"],
    porQue: "Asegura equilibrio articular y cobertura de abductores (glúteo medio), aductores y las tres cabezas del deltoides, corrigiendo sinergistas reales."
  }
};

function mergeEvidenceV2(baseRegistry, baseKeys, baseImpact) {
  const existingIds = new Set((baseRegistry || []).map(x => x.id));
  const mergedRegistry = [
    ...(baseRegistry || []),
    ...NEW_EVIDENCE_ENTRIES.filter(entry => !existingIds.has(entry.id))
  ];
  const mergedKeys = { ...(baseKeys || {}), ...NEW_EVIDENCE_KEYS };
  const mergedImpact = { ...(baseImpact || {}), ...NEW_EVIDENCE_IMPACT };
  return { registry: mergedRegistry, keys: mergedKeys, impact: mergedImpact };
}

/* ----------------------------------------------------------------------------
 * 2. FUNCIÓN lib(...) RETROCOMPATIBLE Y METADATOS BIOMECÁNICOS
 * ---------------------------------------------------------------------------- */

function lib(name, group, equipment, sets, reps, rest, objective, how, recommendation, meta = {}) {
  const safeMeta = meta && typeof meta === "object" ? meta : {};
  return {
    name,
    group,
    equipment,
    sets,
    reps,
    rest,
    baseReps: reps,
    baseRest: rest,
    loadLevel: "Moderado",
    objective,
    how,
    recommendation,
    note: recommendation,
    pattern: safeMeta.pattern || "general",
    mechanics: safeMeta.mechanics || "multiarticular",
    biarticular: Boolean(safeMeta.biarticular),
    portion: safeMeta.portion || "general",
    homeCompatible: typeof safeMeta.homeCompatible === "boolean" ? safeMeta.homeCompatible : true,
    secondaryGroups: Array.isArray(safeMeta.secondaryGroups)
      ? safeMeta.secondaryGroups
          .filter(pair => Array.isArray(pair) && pair[0] && Number.isFinite(Number(pair[1])))
          .map(([g, f]) => [g, Number(f)])
      : []
  };
}

const EXERCISE_ALIASES = {
  "Pierna anterior::Búlgaras": { group: "Pierna anterior", name: "Sentadilla búlgara" },
  "Búlgaras": { group: "Pierna anterior", name: "Sentadilla búlgara" },
  "Espalda::Face pull": { group: "Hombro", name: "Face pull" }
};

/* ----------------------------------------------------------------------------
 * 3. EXERCISE_LIBRARY_V2 COMPLETA (CONSERVA NOMBRES + ADUCTORES + CASA)
 * ---------------------------------------------------------------------------- */

const EXERCISE_LIBRARY_V2 = {
  "Pierna anterior": [
    lib(
      "Prensa", "Pierna anterior", "Máquina de prensa", 4, "8-12", "90-120 s",
      "Trabajar cuádriceps y pierna con estabilidad.",
      "Siéntate firme, pies al ancho de hombros, baja controlado y empuja sin bloquear agresivamente las rodillas.",
      "Muy buena opción general para piernas. Ajusta profundidad según comodidad de rodilla y cadera.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: false,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Extensión de piernas", "Pierna anterior", "Máquina de extensión", 3, "12-15", "60-90 s",
      "Aislar cuádriceps y estimular el recto femoral biarticular.",
      "Extiende las rodillas controlando el movimiento. Pausa breve arriba y baja lento.",
      "No uses rebotes. Si molesta la rodilla, baja carga o acorta rango.",
      {
        pattern: "knee_extension",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "recto_femoral",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Extensión de piernas con banda", "Pierna anterior", "Banda elástica + silla firme", 3, "12-18", "60 s",
      "Trabajar cuádriceps y recto femoral en casa con cadera fija.",
      "Siéntate firme con la banda anclada atrás al tobillo, extiende la rodilla con control y baja lento.",
      "Controla la fase excéntrica sin despegar la cadera del asiento.",
      {
        pattern: "knee_extension",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "recto_femoral",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Sentadilla goblet", "Pierna anterior", "Mancuerna o kettlebell", 3, "10-12", "90 s",
      "Aprender sentadilla profunda con carga simple.",
      "Sostén el peso frente al pecho, baja con control y mantén el torso firme.",
      "Ideal para principiantes y casa. Mantén talones apoyados.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Sentadilla en máquina Smith", "Pierna anterior", "Máquina Smith", 3, "8-12", "90-120 s",
      "Sentadilla guiada y estable.",
      "Ubícate cómodo bajo la barra, baja controlado y sube sin perder postura.",
      "Útil si la sentadilla libre se siente difícil.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: false,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Zancadas", "Pierna anterior", "Peso corporal o mancuernas", 3, "8-12 por pierna", "90 s",
      "Trabajar piernas y estabilidad unilateral.",
      "Da un paso firme, baja controlado y empuja con la pierna delantera.",
      "Empieza sin peso si pierdes equilibrio.",
      {
        pattern: "knee_dominant_unilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5]]
      }
    ),
    lib(
      "Sentadilla búlgara", "Pierna anterior", "Banco + mancuernas", 3, "8-10 por pierna", "90-120 s",
      "Trabajo unilateral intenso de pierna.",
      "Apoya el pie trasero en banco, baja controlado y empuja con la pierna delantera.",
      "Ejercicio demandante: empieza liviano.",
      {
        pattern: "knee_dominant_unilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5]]
      }
    ),
    lib(
      "Sentadilla con peso corporal", "Pierna anterior", "Peso corporal", 3, "10-15", "60-90 s",
      "Aprender patrón básico de sentadilla.",
      "Baja manteniendo el torso firme y rodillas alineadas con los pies.",
      "Buena opción inicial o para entrenar en casa sin material.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Sentadilla libre", "Pierna anterior", "Barra libre", 3, "6-10", "120 s",
      "Trabajar pierna completa y fuerza general.",
      "Barra estable, pies firmes, baja controlado y sube manteniendo torso firme.",
      "Usa solo si dominas técnica. Si no, elige goblet, prensa o Smith.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Sentadilla frontal", "Pierna anterior", "Barra libre o mancuernas", 3, "6-10", "120 s",
      "Dar énfasis a cuádriceps con torso más vertical.",
      "Sostén la carga al frente, mantén codos altos y baja controlado.",
      "Exige movilidad y postura; empieza liviano.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Hack squat", "Pierna anterior", "Máquina hack", 3, "8-12", "90-120 s",
      "Trabajar cuádriceps con guía estable.",
      "Apoya espalda en la máquina, baja controlado y empuja sin bloquear fuerte.",
      "Buena alternativa a sentadilla libre.",
      {
        pattern: "knee_dominant_bilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: false,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Subida al cajón", "Pierna anterior", "Cajón o banco bajo", 3, "8-12 por pierna", "90 s",
      "Pierna, estabilidad y coordinación.",
      "Sube empujando con la pierna apoyada en el cajón y baja controlado.",
      "Usa una altura segura y estable.",
      {
        pattern: "knee_dominant_unilateral",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "cuadriceps_vastos",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5]]
      }
    ),
    lib(
      "Aducción de cadera en máquina", "Pierna anterior", "Máquina de aductores", 3, "12-15", "60-90 s",
      "Fortalecer aductores de cadera con estabilidad.",
      "Ajusta el rango cómodo, junta las piernas de forma controlada y vuelve lento sin rebotes.",
      "Evita abrir más allá de tu rango cómodo de cadera.",
      {
        pattern: "hip_adduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "aductores",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Aducción de cadera con banda / Copenhague", "Pierna anterior", "Banda elástica o banco", 3, "10-15 por lado", "60 s",
      "Fortalecer aductores de cadera en casa o gimnasio.",
      "Realiza aducción lateral con banda al tobillo o plancha lateral Copenhague con rodilla apoyada en banco.",
      "Comienza con palanca corta (rodilla apoyada) y progresa gradualmente.",
      {
        pattern: "hip_adduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "aductores",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Pierna posterior/glúteo": [
    lib(
      "Hip thrust", "Pierna posterior/glúteo", "Banco + barra o máquina", 4, "8-12", "90-120 s",
      "Trabajar principalmente glúteo mayor.",
      "Apoya la espalda en banco, empuja con glúteos y pausa arriba sin arquear la espalda.",
      "Pausa arriba 1 segundo. Si sientes lumbar, baja carga.",
      {
        pattern: "hip_extension_bridge",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "gluteo_mayor",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl femoral sentado", "Pierna posterior/glúteo", "Máquina de curl femoral", 3, "10-15", "60-90 s",
      "Trabajar isquiosurales biarticulares en longitud larga.",
      "Flexiona las rodillas y vuelve lento, sin despegar la cadera del respaldo.",
      "Controla la bajada para mejor estímulo en isquios.",
      {
        pattern: "knee_flexion_seated",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "isquios_flexion_rodilla",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl femoral sentado con banda", "Pierna posterior/glúteo", "Banda elástica + silla firme", 3, "12-18", "60 s",
      "Trabajar isquiosurales con cadera flexionada en casa.",
      "Siéntate firme con la banda anclada al frente a los talones, flexiona las rodillas controlado y extiende lento.",
      "Mantén los muslos apoyados y evita despegar la cadera.",
      {
        pattern: "knee_flexion_seated",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "isquios_flexion_rodilla",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl femoral acostado", "Pierna posterior/glúteo", "Máquina de curl femoral acostado", 3, "10-15", "60-90 s",
      "Trabajar flexión de rodilla para isquiosurales.",
      "Flexiona las piernas sin levantar la cadera y baja lento.",
      "No uses impulso.",
      {
        pattern: "knee_flexion_prone",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "isquios_flexion_rodilla",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl femoral deslizante / con banda", "Pierna posterior/glúteo", "Toalla deslizante o banda", 3, "10-15", "60 s",
      "Trabajar flexión de rodilla de isquiosurales en casa.",
      "Boca arriba con cadera elevada en puente, desliza los talones hacia afuera y recoge controlado (o flexiona con banda).",
      "Mantén el abdomen firme para evitar arquear la zona lumbar.",
      {
        pattern: "knee_flexion_prone",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "isquios_flexion_rodilla",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Peso muerto rumano", "Pierna posterior/glúteo", "Barra o mancuernas", 3, "8-10", "120 s",
      "Trabajar glúteos e isquiosurales mediante bisagra de cadera.",
      "Lleva la cadera atrás, rodillas levemente flexionadas y espalda firme. Sube apretando glúteos.",
      "No necesitas bajar al suelo; baja hasta donde controles sin redondear la espalda.",
      {
        pattern: "hip_hinge",
        mechanics: "multiarticular",
        biarticular: true,
        portion: "isquios_extension_cadera",
        homeCompatible: true,
        secondaryGroups: [["Espalda", 0.35]]
      }
    ),
    lib(
      "Peso muerto convencional", "Pierna posterior/glúteo", "Barra", 3, "5-8", "120-180 s",
      "Trabajar fuerza general de cadena posterior.",
      "Barra cerca del cuerpo, espalda firme, empuja el suelo y sube controlado.",
      "Ejercicio técnico. No usar pesado si hay dolor lumbar o mala técnica.",
      {
        pattern: "hip_hinge",
        mechanics: "multiarticular",
        biarticular: true,
        portion: "isquios_extension_cadera",
        homeCompatible: false,
        secondaryGroups: [["Pierna anterior", 0.5], ["Espalda", 0.35]]
      }
    ),
    lib(
      "Peso muerto sumo", "Pierna posterior/glúteo", "Barra", 3, "5-8", "120-180 s",
      "Variante de peso muerto con postura amplia.",
      "Pies más abiertos, manos dentro de piernas, torso firme y empuje con piernas.",
      "Puede ser más cómodo para algunas caderas, pero requiere técnica.",
      {
        pattern: "hip_hinge",
        mechanics: "multiarticular",
        biarticular: true,
        portion: "isquios_extension_cadera",
        homeCompatible: false,
        secondaryGroups: [["Pierna anterior", 0.5], ["Espalda", 0.35], ["Aductores", 0.5]]
      }
    ),
    lib(
      "Peso muerto con mancuernas", "Pierna posterior/glúteo", "Mancuernas", 3, "8-12", "90-120 s",
      "Bisagra de cadera con carga simple.",
      "Mancuernas a los lados, cadera atrás y espalda firme.",
      "Más amigable que la barra para principiantes y casa.",
      {
        pattern: "hip_hinge",
        mechanics: "multiarticular",
        biarticular: true,
        portion: "isquios_extension_cadera",
        homeCompatible: true,
        secondaryGroups: [["Espalda", 0.35]]
      }
    ),
    lib(
      "Rack pull / peso muerto parcial", "Pierna posterior/glúteo", "Barra en rack", 3, "5-8", "120-180 s",
      "Trabajar parte alta del peso muerto con menor recorrido.",
      "Barra elevada, espalda firme y extensión controlada.",
      "Usar solo si se entiende la técnica.",
      {
        pattern: "hip_hinge",
        mechanics: "multiarticular",
        biarticular: true,
        portion: "isquios_extension_cadera",
        homeCompatible: false,
        secondaryGroups: [["Espalda", 0.35]]
      }
    ),
    lib(
      "Puente de glúteo", "Pierna posterior/glúteo", "Peso corporal, barra o mancuerna", 3, "12-15", "60-90 s",
      "Activar y fortalecer glúteo mayor.",
      "Acostado boca arriba, empuja la cadera hacia arriba apretando glúteos.",
      "Buena opción para casa y principiantes.",
      {
        pattern: "hip_extension_bridge",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "gluteo_mayor",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Prensa pies altos", "Pierna posterior/glúteo", "Máquina de prensa", 3, "10-12", "90 s",
      "Dar más énfasis a glúteos e isquios en prensa.",
      "Coloca los pies un poco más altos en la plataforma y empuja controlado.",
      "No bajes tanto si la pelvis se despega.",
      {
        pattern: "hip_extension_bridge",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "gluteo_mayor",
        homeCompatible: false,
        secondaryGroups: [["Pierna anterior", 0.5]]
      }
    ),
    lib(
      "Patada de glúteo", "Pierna posterior/glúteo", "Máquina o polea", 3, "12-15", "60 s",
      "Aislar extensión de cadera para glúteo mayor.",
      "Empuja la pierna hacia atrás sin mover la zona lumbar.",
      "Controla el movimiento, no balancees.",
      {
        pattern: "hip_extension_iso",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "gluteo_mayor",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Patada de glúteo con banda", "Pierna posterior/glúteo", "Banda elástica", 3, "12-18 por lado", "60 s",
      "Aislar glúteo mayor en casa sin máquinas.",
      "De pie con apoyo firme o en cuadrupedia, extiende la cadera hacia atrás contra la banda sin arquear la lumbar.",
      "Controla el retorno y mantén el abdomen firme.",
      {
        pattern: "hip_extension_iso",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "gluteo_mayor",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Abducción de cadera", "Pierna posterior/glúteo", "Máquina de abductores", 3, "12-20", "60 s",
      "Trabajar glúteo medio y abductores de cadera.",
      "Abre las piernas controlado y vuelve lento.",
      "Evita rebotes.",
      {
        pattern: "hip_abduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "gluteo_medio_menor",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Abducción de cadera con banda", "Pierna posterior/glúteo", "Banda elástica", 3, "15-20 por lado", "60 s",
      "Trabajar glúteo medio y abductores en casa o gimnasio.",
      "Con banda sobre rodillas o tobillos, realiza abducción lateral o caminatas laterales controladas.",
      "Mantén la pelvis nivelada sin inclinar el tronco.",
      {
        pattern: "hip_abduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "gluteo_medio_menor",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Pecho": [
    lib(
      "Press de pecho en máquina", "Pecho", "Máquina de pecho", 4, "8-12", "90 s",
      "Trabajar pecho medio con movimiento guiado y estable.",
      "Ajusta el asiento, apoya la espalda y empuja al frente sin despegar hombros.",
      "Si molesta el hombro, baja carga o cambia a una máquina más cómoda.",
      {
        pattern: "horizontal_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: false,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Press banca", "Pecho", "Barra o mancuernas", 3, "6-10", "120 s",
      "Trabajar pecho medio y fuerza general de empuje.",
      "Acostado en banco, baja controlado al pecho y empuja manteniendo hombros estables.",
      "Usa técnica y rango cómodo.",
      {
        pattern: "horizontal_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Press inclinado con mancuernas", "Pecho", "Banco inclinado + mancuernas", 3, "8-12", "90 s",
      "Dar énfasis a la porción superior/clavicular del pectoral.",
      "Banco levemente inclinado (30°), baja mancuernas controlado y empuja sin dolor.",
      "Si molesta el hombro, baja inclinación o carga.",
      {
        pattern: "incline_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_clavicular",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Flexiones", "Pecho", "Peso corporal", 3, "8-15", "60-90 s",
      "Trabajar pecho y control corporal.",
      "Cuerpo recto, baja controlado y empuja. Puedes apoyar rodillas.",
      "Ajusta dificultad según nivel.",
      {
        pattern: "horizontal_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Flexiones pies elevados / press inclinado en casa", "Pecho", "Peso corporal o mancuernas", 3, "8-15", "60-90 s",
      "Enfatizar la porción superior del pecho en casa.",
      "Eleva los pies en un banco firme manteniendo el torso recto y empuja controlado, o usa mancuernas en banco inclinado.",
      "Evita hundir la zona lumbar durante la bajada.",
      {
        pattern: "incline_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_clavicular",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Aperturas en máquina", "Pecho", "Máquina contractor / peck deck", 3, "12-15", "60-90 s",
      "Aislar pectoral mediante aducción horizontal.",
      "Junta los brazos al frente sin perder control. Evita estirar demasiado el hombro.",
      "No uses rebotes.",
      {
        pattern: "horizontal_adduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Aperturas en polea", "Pecho", "Poleas", 3, "12-15", "60-90 s",
      "Trabajar pecho con tensión continua en aducción horizontal.",
      "Con codos semiflexionados, junta las manos al frente controlando el movimiento.",
      "Mantén hombros estables.",
      {
        pattern: "horizontal_adduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Aperturas con mancuernas o banda", "Pecho", "Mancuernas o banda elástica", 3, "12-15", "60 s",
      "Aislar pectoral en casa con aducción horizontal.",
      "Con codos semiflexionados, abre hasta rango cómodo de hombro y junta al frente controlado.",
      "Prioriza control y evita sobreestirar la cápsula anterior del hombro.",
      {
        pattern: "horizontal_adduction",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Press inclinado en máquina", "Pecho", "Máquina inclinada", 3, "8-12", "90 s",
      "Pecho superior con movimiento guiado.",
      "Ajusta asiento, empuja en diagonal y controla la bajada.",
      "Alternativa segura al press inclinado libre.",
      {
        pattern: "incline_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_clavicular",
        homeCompatible: false,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Press con mancuernas plano", "Pecho", "Banco + mancuernas", 3, "8-12", "90 s",
      "Pecho medio y estabilidad escapular.",
      "Baja mancuernas controlado y empuja sin chocar arriba.",
      "Controla hombro y muñeca.",
      {
        pattern: "horizontal_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "pectoral_esternocostal",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5], ["Hombro", 0.5]]
      }
    )
  ],

  "Espalda": [
    lib(
      "Jalón al pecho", "Espalda", "Polea alta", 4, "8-12", "90 s",
      "Trabajar dorsales mediante tracción vertical.",
      "Tira la barra hacia la parte alta del pecho, baja hombros y evita balancearte.",
      "No lleves la barra detrás de la nuca.",
      {
        pattern: "vertical_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "dorsal_ancho",
        homeCompatible: false,
        secondaryGroups: [["Bíceps", 0.5]]
      }
    ),
    lib(
      "Jalón con banda elástica", "Espalda", "Banda elástica anclada arriba", 3, "10-15", "60-90 s",
      "Trabajar dorsales mediante tracción vertical en casa.",
      "Ancla la banda en un punto alto seguro, tira hacia el pecho juntando escápulas abajo y controla la vuelta.",
      "Ajusta la tensión de la banda para mantener técnica limpia.",
      {
        pattern: "vertical_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "dorsal_ancho",
        homeCompatible: true,
        secondaryGroups: [["Bíceps", 0.5]]
      }
    ),
    lib(
      "Remo sentado", "Espalda", "Polea baja", 3, "10-12", "90 s",
      "Trabajar espalda media y tracción horizontal.",
      "Tira el agarre hacia el abdomen y junta escápulas sin echarte hacia atrás.",
      "Mantén torso estable.",
      {
        pattern: "horizontal_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "espalda_media",
        homeCompatible: false,
        secondaryGroups: [["Bíceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Remo en máquina", "Espalda", "Máquina de remo", 3, "8-12", "90 s",
      "Espalda media con alta estabilidad.",
      "Apoya el pecho si la máquina lo permite y tira con codos hacia atrás.",
      "Ideal si cuesta la técnica libre.",
      {
        pattern: "horizontal_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "espalda_media",
        homeCompatible: false,
        secondaryGroups: [["Bíceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Remo con mancuerna", "Espalda", "Mancuerna + banco", 3, "10 por lado", "90 s",
      "Trabajar espalda media de forma unilateral.",
      "Apoya una mano en banco y tira la mancuerna hacia la cadera.",
      "Evita rotar el tronco.",
      {
        pattern: "horizontal_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "espalda_media",
        homeCompatible: true,
        secondaryGroups: [["Bíceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Remo invertido / con banda", "Espalda", "Barra baja, mesa firme o banda", 3, "10-15", "60-90 s",
      "Trabajar tracción horizontal en casa.",
      "Colócate bajo una barra estable o usa banda anclada al frente, lleva el pecho hacia las manos y controla la bajada.",
      "Mantén el cuerpo alineado y escápulas activas.",
      {
        pattern: "horizontal_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "espalda_media",
        homeCompatible: true,
        secondaryGroups: [["Bíceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Dominadas asistidas", "Espalda", "Máquina asistida o banda", 3, "6-10", "120 s",
      "Progresar en tracción vertical hacia dominadas.",
      "Sube controlado llevando el pecho hacia la barra y baja sin caer.",
      "Usa asistencia suficiente para técnica limpia.",
      {
        pattern: "vertical_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "dorsal_ancho",
        homeCompatible: true,
        secondaryGroups: [["Bíceps", 0.5]]
      }
    ),
    lib(
      "Pullover en polea", "Espalda", "Polea alta", 3, "12-15", "60-90 s",
      "Enfatizar dorsales mediante extensión de hombro.",
      "Con brazos casi estirados, lleva la barra hacia los muslos.",
      "No flexiones los codos para mantener el foco en dorsales.",
      {
        pattern: "shoulder_extension",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "dorsal_ancho",
        homeCompatible: false,
        secondaryGroups: [["Tríceps", 0.5]]
      }
    ),
    lib(
      "Pullover con mancuerna", "Espalda", "Mancuerna + banco", 3, "10-15", "60-90 s",
      "Trabajar dorsales mediante extensión de hombro en casa.",
      "Acostado en banco, lleva la mancuerna atrás con codos semiflexionados y vuelve controlado sobre el pecho.",
      "Controla el rango de hombro y evita arquear en exceso la lumbar.",
      {
        pattern: "shoulder_extension",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "dorsal_ancho",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5]]
      }
    ),
    lib(
      "Remo pecho apoyado", "Espalda", "Máquina o banco inclinado", 3, "8-12", "90 s",
      "Trabajar espalda media sin cargar la zona lumbar.",
      "Apoya el pecho y tira los codos hacia atrás.",
      "Buena opción segura en gimnasio o con mancuernas en banco inclinado.",
      {
        pattern: "horizontal_pull",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "espalda_media",
        homeCompatible: true,
        secondaryGroups: [["Bíceps", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Extensión lumbar en banco 45°", "Espalda", "Banco de hiperextensiones", 2, "12-15", "60-90 s",
      "Trabajo específico de erectores espinales (lumbares) y glúteo.",
      "Apoya la cadera en el banco, baja con la espalda neutra y sube hasta alinear el tronco con las piernas, sin hiperextender.",
      "Controla el recorrido; si molesta la zona lumbar, acorta el rango o reemplázalo por bisagra liviana.",
      {
        pattern: "back_extension",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "lumbares",
        homeCompatible: false,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5]]
      }
    ),
    lib(
      "Superman / extensión lumbar en el suelo", "Espalda", "Colchoneta", 2, "10-15", "60 s",
      "Trabajo específico de erectores espinales en casa.",
      "Boca abajo, eleva pecho y piernas unos centímetros con el cuello neutro y baja controlado.",
      "Movimiento corto y controlado; evita forzar la extensión.",
      {
        pattern: "back_extension",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "lumbares",
        homeCompatible: true,
        secondaryGroups: [["Pierna posterior/glúteo", 0.5]]
      }
    )
  ],

  "Hombro": [
    lib(
      "Press de hombro en máquina", "Hombro", "Máquina de hombro", 3, "8-12", "90 s",
      "Trabajar deltoide anterior y empuje vertical con guía.",
      "Ajusta asiento, empuja sobre la cabeza y baja controlado.",
      "No arquees la espalda.",
      {
        pattern: "vertical_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "deltoide_anterior",
        homeCompatible: false,
        secondaryGroups: [["Tríceps", 0.5]]
      }
    ),
    lib(
      "Press hombro con mancuernas", "Hombro", "Mancuernas", 3, "8-12", "90 s",
      "Hombro anterior y fuerza general de empuje vertical.",
      "Empuja las mancuernas sobre la cabeza con control.",
      "Usa respaldo si pierdes postura.",
      {
        pattern: "vertical_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "deltoide_anterior",
        homeCompatible: true,
        secondaryGroups: [["Tríceps", 0.5]]
      }
    ),
    lib(
      "Elevaciones laterales", "Hombro", "Mancuernas o polea", 3, "12-15", "60 s",
      "Trabajar deltoide lateral en el plano escapular.",
      "Sube los brazos hacia los lados hasta cerca de altura hombro.",
      "Sin impulso ni balanceo.",
      {
        pattern: "lateral_raise",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_lateral",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Elevaciones laterales con banda", "Hombro", "Banda elástica", 3, "12-18", "60 s",
      "Trabajar deltoide lateral en casa con tensión progresiva.",
      "Pisa la banda y eleva los brazos hacia los lados en el plano escapular hasta altura de hombro.",
      "Controla la bajada sin encoger los trapecios.",
      {
        pattern: "lateral_raise",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_lateral",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Pájaros / posterior de hombro", "Hombro", "Mancuernas o máquina", 3, "12-15", "60 s",
      "Trabajar deltoide posterior.",
      "Inclina el torso o usa máquina y abre los brazos con control.",
      "No uses demasiado peso.",
      {
        pattern: "rear_delt",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_posterior",
        homeCompatible: true,
        secondaryGroups: [["Espalda", 0.5]]
      }
    ),
    lib(
      "Face pull", "Hombro", "Polea + cuerda", 3, "12-15", "60 s",
      "Hombro posterior y control escapular.",
      "Tira hacia la cara con codos altos y rotación externa controlada.",
      "Excelente accesorio preventivo y de deltoide posterior.",
      {
        pattern: "rear_delt",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_posterior",
        homeCompatible: false,
        secondaryGroups: [["Espalda", 0.5]]
      }
    ),
    lib(
      "Face pull con banda", "Hombro", "Banda elástica", 3, "12-18", "60 s",
      "Hombro posterior y estabilidad escapular en casa.",
      "Ancla la banda a la altura del pecho o rostro y tira hacia la cara abriendo codos con control.",
      "Prioriza el control escapular sobre la tensión excesiva.",
      {
        pattern: "rear_delt",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_posterior",
        homeCompatible: true,
        secondaryGroups: [["Espalda", 0.5]]
      }
    ),
    lib(
      "Elevación frontal", "Hombro", "Mancuernas o disco", 2, "10-15", "60 s",
      "Trabajar hombro anterior de forma aislada.",
      "Eleva el peso al frente hasta altura hombro.",
      "No abusar si ya realizas varios presses.",
      {
        pattern: "front_raise",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_anterior",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Máquina de hombro lateral", "Hombro", "Máquina de elevación lateral", 3, "12-15", "60 s",
      "Deltoide lateral guiado.",
      "Ajusta asiento y sube controlado.",
      "Fácil de usar y muy estable.",
      {
        pattern: "lateral_raise",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "deltoide_lateral",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Encogimientos", "Hombro", "Mancuernas o barra", 3, "10-15", "60-90 s",
      "Trabajar trapecio superior.",
      "Sube hombros hacia arriba y baja lento.",
      "Opcional, no prioridad para todos.",
      {
        pattern: "shrug",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "trapecio_superior",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Bíceps": [
    lib(
      "Curl bíceps con mancuernas", "Bíceps", "Mancuernas", 3, "10-15", "60 s",
      "Trabajar bíceps con supinación natural.",
      "Sube las mancuernas sin balancear el cuerpo y baja lento.",
      "Codos relativamente quietos.",
      {
        pattern: "elbow_flexion_neutral",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "biceps_braquial",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl bíceps en polea", "Bíceps", "Polea baja", 3, "10-15", "60 s",
      "Bíceps con tensión constante.",
      "Toma la barra o cuerda y flexiona los codos controlado.",
      "Muy buena opción para control.",
      {
        pattern: "elbow_flexion_neutral",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "biceps_braquial",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl martillo", "Bíceps", "Mancuernas", 3, "10-12", "60 s",
      "Trabajar bíceps, braquial y braquiorradial.",
      "Palmas enfrentadas, sube y baja controlado.",
      "No balancees.",
      {
        pattern: "elbow_flexion_brachialis",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "braquial",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl predicador", "Bíceps", "Banco predicador o máquina", 3, "10-12", "60-90 s",
      "Flexores del codo con apoyo fijo: favorece braquial y braquiorradial.",
      "Apoya brazos y flexiona sin despegar codos.",
      "No hiperextiendas abajo.",
      {
        pattern: "elbow_flexion_preacher",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "braquial",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl barra Z", "Bíceps", "Barra Z", 3, "8-12", "60-90 s",
      "Bíceps con agarre cómodo para muñecas.",
      "Flexiona los codos manteniendo postura firme.",
      "Útil si la barra recta molesta muñecas.",
      {
        pattern: "elbow_flexion_neutral",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "biceps_braquial",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Curl inclinado", "Bíceps", "Banco inclinado + mancuernas", 3, "10-12", "60 s",
      "Bíceps cabeza larga en posición estirada.",
      "Apoya espalda en banco inclinado y sube controlado manteniendo los codos atrás.",
      "Solo si no molesta hombro o codo.",
      {
        pattern: "elbow_flexion_stretched",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "biceps_braquial",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Tríceps": [
    lib(
      "Tríceps en polea", "Tríceps", "Polea alta", 3, "10-15", "60 s",
      "Trabajar tríceps en brazo neutro de forma simple y segura.",
      "Codos pegados al cuerpo, extiende hacia abajo y vuelve lento.",
      "No balancees el torso.",
      {
        pattern: "elbow_extension_neutral",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Extensión de tríceps con cuerda", "Tríceps", "Polea + cuerda", 3, "10-15", "60 s",
      "Tríceps con buena libertad de muñeca.",
      "Extiende hacia abajo y abre levemente la cuerda al final.",
      "Controla la vuelta.",
      {
        pattern: "elbow_extension_neutral",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Extensión de tríceps con banda", "Tríceps", "Banda elástica", 3, "12-18", "60 s",
      "Trabajar tríceps en brazo neutro en casa.",
      "Ancla la banda arriba, mantén codos pegados al costado y extiende los antebrazos hacia abajo.",
      "Controla el retorno sin mover los hombros.",
      {
        pattern: "elbow_extension_neutral",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Extensión sobre cabeza", "Tríceps", "Mancuerna o polea", 3, "10-15", "60 s",
      "Trabajar cabeza larga biarticular del tríceps en posición estirada.",
      "Lleva el peso detrás de la cabeza manteniendo codos estables y extiende arriba.",
      "Evita o sustituye si existe dolor de hombro en flexión elevada.",
      {
        pattern: "elbow_extension_overhead",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "triceps_cabeza_larga",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Press francés con mancuernas", "Tríceps", "Banco + mancuernas", 3, "10-12", "60-90 s",
      "Trabajar cabeza larga del tríceps con mancuernas.",
      "Acostado con brazos ligeramente inclinados atrás, flexiona y extiende los codos controlado.",
      "Usa carga moderada para cuidar codos y hombros.",
      {
        pattern: "elbow_extension_overhead",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "triceps_cabeza_larga",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Fondos asistidos", "Tríceps", "Máquina asistida", 3, "8-12", "90 s",
      "Tríceps y empuje compuesto.",
      "Baja hasta rango cómodo y empuja sin dolor.",
      "No bajes profundo si molesta hombro.",
      {
        pattern: "triceps_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: false,
        secondaryGroups: [["Pecho", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Press cerrado en máquina", "Tríceps", "Máquina de press", 3, "8-12", "90 s",
      "Empuje con énfasis en tríceps.",
      "Usa agarre más cerrado y empuja controlado.",
      "Alternativa estable.",
      {
        pattern: "triceps_push",
        mechanics: "multiarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: false,
        secondaryGroups: [["Pecho", 0.5], ["Hombro", 0.5]]
      }
    ),
    lib(
      "Patada de tríceps", "Tríceps", "Mancuerna o polea", 3, "12-15", "60 s",
      "Accesorio liviano de tríceps en brazo neutro.",
      "Inclina torso, codo fijo y extiende atrás.",
      "Mejor con cargas moderadas.",
      {
        pattern: "elbow_extension_neutral",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "triceps_lateral_medial",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Gemelos": [
    lib(
      "Gemelos de pie", "Gemelos", "Máquina de gemelos o escalón", 3, "10-15", "60-90 s",
      "Trabajar gastrocnemio biarticular y sóleo con rodilla extendida.",
      "Sube los talones, pausa arriba y baja lento buscando rango completo.",
      "Mantén rodillas extendidas y evita rebotes.",
      {
        pattern: "calf_straight_knee",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "gastrocnemio",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Gemelos sentado", "Gemelos", "Máquina de gemelos sentado", 3, "12-20", "60-90 s",
      "Trabajar sóleo como complemento a rodilla extendida.",
      "Siéntate firme, empuja con la punta de los pies y baja controlado.",
      "Complemento secundario a gemelos con rodilla extendida.",
      {
        pattern: "calf_bent_knee",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "soleo",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Gemelos sentado con mancuerna", "Gemelos", "Silla + mancuerna sobre rodillas", 3, "12-20", "60 s",
      "Trabajar sóleo en casa con rodilla flexionada.",
      "Siéntate con puntas sobre un apoyo firme y mancuerna en rodillas, eleva y baja controlado.",
      "Evita rebotes en el fondo del recorrido.",
      {
        pattern: "calf_bent_knee",
        mechanics: "monoarticular",
        biarticular: false,
        portion: "soleo",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Gemelos en prensa", "Gemelos", "Máquina de prensa", 3, "12-20", "60-90 s",
      "Trabajar gemelos con rodilla extendida usando la prensa.",
      "Coloca la punta de los pies en la plataforma y mueve solo el tobillo.",
      "No bloquees agresivamente ni rebotes.",
      {
        pattern: "calf_straight_knee",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "gastrocnemio",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Gemelos unilateral", "Gemelos", "Escalón o mancuerna", 3, "10-15 por pierna", "60 s",
      "Trabajar gastrocnemio con rodilla extendida y equilibrar piernas.",
      "Realiza el movimiento con una pierna, sube y baja lento con rango completo.",
      "Usa apoyo si pierdes estabilidad.",
      {
        pattern: "calf_straight_knee",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "gastrocnemio",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Gemelos en Smith", "Gemelos", "Máquina Smith + plataforma", 3, "10-15", "60-90 s",
      "Cargar gemelos con rodilla extendida de forma estable.",
      "Barra sobre trapecios, puntas en plataforma y eleva talones.",
      "Usa carga moderada y rango completo.",
      {
        pattern: "calf_straight_knee",
        mechanics: "monoarticular",
        biarticular: true,
        portion: "gastrocnemio",
        homeCompatible: false,
        secondaryGroups: []
      }
    )
  ],

  "Abdomen": [
    lib(
      "Plancha", "Abdomen", "Colchoneta", 3, "20-45 s", "60 s",
      "Mejorar estabilidad anti-extensión del core.",
      "Codos bajo hombros, abdomen firme y cuerpo recto.",
      "No hundas la cadera.",
      {
        pattern: "core_anti_extension",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_antiextension",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Crunch", "Abdomen", "Colchoneta", 3, "12-20", "60 s",
      "Trabajar flexión abdominal simple.",
      "Flexiona el abdomen sin tirar del cuello.",
      "Controlado, sin impulso.",
      {
        pattern: "core_flexion",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_flexion",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Abdominal en máquina", "Abdomen", "Máquina abdominal", 3, "12-15", "60 s",
      "Abdomen con movimiento guiado.",
      "Ajusta la máquina y flexiona el tronco controlado.",
      "No tires solo con brazos.",
      {
        pattern: "core_flexion",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_flexion",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Elevación de piernas", "Abdomen", "Banco o paralelas", 3, "10-15", "60 s",
      "Trabajar abdomen y control pélvico.",
      "Eleva rodillas o piernas sin balancearte.",
      "Empieza con rodillas flexionadas.",
      {
        pattern: "core_flexion",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_flexion",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Dead bug", "Abdomen", "Colchoneta", 3, "8-12 por lado", "60 s",
      "Control lumbar y coordinación anti-extensión.",
      "Espalda baja estable mientras mueves brazo y pierna contraria.",
      "Lento y controlado.",
      {
        pattern: "core_anti_extension",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_antiextension",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Pallof press", "Abdomen", "Polea o banda", 3, "10-12 por lado", "60 s",
      "Resistir rotación del tronco.",
      "Empuja al frente sin dejar que el cuerpo rote.",
      "Muy bueno y seguro en gimnasio o casa con banda.",
      {
        pattern: "core_anti_rotation",
        mechanics: "core",
        biarticular: false,
        portion: "oblicuos_antirrotacion",
        homeCompatible: true,
        secondaryGroups: []
      }
    ),
    lib(
      "Crunch en polea", "Abdomen", "Polea alta", 3, "10-15", "60 s",
      "Abdomen con carga.",
      "Arrodillado, flexiona el abdomen llevando codos hacia abajo.",
      "No tires solo con brazos.",
      {
        pattern: "core_flexion",
        mechanics: "core",
        biarticular: false,
        portion: "abdomen_flexion",
        homeCompatible: false,
        secondaryGroups: []
      }
    ),
    lib(
      "Russian twist suave", "Abdomen", "Peso corporal o disco liviano", 2, "12-20", "60 s",
      "Rotación controlada.",
      "Gira el tronco suavemente de lado a lado.",
      "Evita si molesta lumbar.",
      {
        pattern: "core_anti_rotation",
        mechanics: "core",
        biarticular: false,
        portion: "oblicuos_antirrotacion",
        homeCompatible: true,
        secondaryGroups: []
      }
    )
  ],

  "Cardio/recuperación": [
    lib("Caminata inclinada", "Cardio/recuperación", "Cinta", 1, "20-35 min", "Suave", "Mejorar salud cardiovascular.", "Camina a ritmo conversable con inclinación moderada.", "Debe sentirse sostenible.", { pattern: "cardio", mechanics: "cardio", portion: "aerobico", homeCompatible: false, secondaryGroups: [] }),
    lib("Bicicleta estática", "Cardio/recuperación", "Bicicleta", 1, "20-35 min", "Suave/moderado", "Cardio de bajo impacto.", "Pedalea a ritmo constante.", "Buena si molestan rodillas o tobillos.", { pattern: "cardio", mechanics: "cardio", portion: "aerobico", homeCompatible: false, secondaryGroups: [] }),
    lib("Elíptica", "Cardio/recuperación", "Elíptica", 1, "20-35 min", "Suave/moderado", "Cardio general de bajo impacto.", "Mantén postura estable y ritmo cómodo.", "No hace falta ir al máximo.", { pattern: "cardio", mechanics: "cardio", portion: "aerobico", homeCompatible: false, secondaryGroups: [] }),
    lib("Caminata al aire libre", "Cardio/recuperación", "Sin equipo", 1, "20-45 min", "Suave", "Salud general y adherencia.", "Camina a paso cómodo.", "Excelente para principiantes.", { pattern: "cardio", mechanics: "cardio", portion: "aerobico", homeCompatible: true, secondaryGroups: [] }),
    lib("Movilidad general", "Cardio/recuperación", "Colchoneta", 1, "8-12 min", "Suave", "Recuperación y movilidad.", "Realiza movimientos suaves de cadera, hombros y columna.", "No fuerces rangos.", { pattern: "mobility", mechanics: "cardio", portion: "movilidad", homeCompatible: true, secondaryGroups: [] }),
    lib("Respiración + movilidad", "Cardio/recuperación", "Colchoneta", 1, "5-10 min", "Suave", "Bajar estrés y recuperar.", "Respira profundo y combina movilidad suave.", "Ideal para día rojo o descarga.", { pattern: "mobility", mechanics: "cardio", portion: "movilidad", homeCompatible: true, secondaryGroups: [] })
  ],

  "General": [
    lib("Ejercicio personalizado", "General", "Equipo a definir", 3, "10-12", "90 s", "Agregar un ejercicio no listado.", "Describe el ejercicio, selecciona grupo muscular y registra la ejecución.", "Úsalo cuando exista una indicación específica.", { pattern: "general", mechanics: "multiarticular", portion: "general", homeCompatible: true, secondaryGroups: [] })
  ]
};

function resolveLibraryExerciseV2(group, name) {
  const cleanName = String(name || "").trim();
  const cleanGroup = String(group || "").trim();
  const alias = EXERCISE_ALIASES[cleanGroup + "::" + cleanName] || EXERCISE_ALIASES[cleanName];
  const targetGroup = alias ? alias.group : cleanGroup;
  const targetName = alias ? alias.name : cleanName;
  const inGroup = (EXERCISE_LIBRARY_V2[targetGroup] || []).find(x => x.name === targetName);
  if (inGroup) return inGroup;
  for (const list of Object.values(EXERCISE_LIBRARY_V2)) {
    const found = list.find(x => x.name === targetName);
    if (found) return found;
  }
  return null;
}

/* ----------------------------------------------------------------------------
 * 4. SINERGISTAS BIOMECÁNICOS REALES Y COBERTURA REGIONAL
 * ---------------------------------------------------------------------------- */

function exerciseSecondaryGroupsV2(e) {
  if (!e) return [];
  if (Array.isArray(e.secondaryGroups) && e.secondaryGroups.length > 0) {
    return e.secondaryGroups.map(([g, f]) => [g, Number(f)]);
  }
  const found = resolveLibraryExerciseV2(e.group, e.name);
  if (found) {
    return (found.secondaryGroups || []).map(([g, f]) => [g, Number(f)]);
  }
  // Fallback conservador solo para ejercicios personalizados no listados
  const n = String(e.name || "").toLowerCase();
  const out = [];
  if (["curl femoral", "patada de glúteo", "abducción", "aducción", "hip thrust", "puente de glúteo"].some(x => n.includes(x))) {
    return [];
  }
  if (n.includes("pullover")) return [["Tríceps", INDIRECT_SET_FACTOR]];
  if (["press banca", "press inclinado", "press de pecho", "press con mancuernas plano", "flexiones", "fondos"].some(x => n.includes(x))) {
    out.push(["Tríceps", INDIRECT_SET_FACTOR], ["Hombro", INDIRECT_SET_FACTOR]);
  } else if (["press hombro", "press de hombro", "press militar"].some(x => n.includes(x))) {
    out.push(["Tríceps", INDIRECT_SET_FACTOR]);
  }
  if (["remo"].some(x => n.includes(x))) {
    out.push(["Bíceps", INDIRECT_SET_FACTOR], ["Hombro", INDIRECT_SET_FACTOR]);
  } else if (["jalón", "dominadas"].some(x => n.includes(x))) {
    out.push(["Bíceps", INDIRECT_SET_FACTOR]);
  }
  if (["peso muerto convencional", "peso muerto sumo"].some(x => n.includes(x))) {
    out.push(["Pierna anterior", INDIRECT_SET_FACTOR], ["Espalda", 0.35]);
  } else if (n.includes("peso muerto") || n.includes("rack pull")) {
    out.push(["Espalda", 0.35]);
  }
  if (["prensa", "sentadilla", "hack squat"].some(x => n.includes(x))) {
    out.push(["Pierna posterior/glúteo", INDIRECT_SET_FACTOR], ["Aductores", INDIRECT_SET_FACTOR]);
  } else if (["zancadas", "búlgara", "subida al cajón"].some(x => n.includes(x))) {
    out.push(["Pierna posterior/glúteo", INDIRECT_SET_FACTOR]);
  }
  return out;
}

function calculateEffectiveWeeklySetsV2(plan) {
  const direct = {};
  const effective = {};
  const portions = {};
  const directPortions = {};
  const perSessionSets = [];

  (plan || []).forEach(day => {
    let sessionTotal = 0;
    (day.exercises || []).forEach(e => {
      const sets = Math.max(0, Number(e.sets) || 0);
      sessionTotal += sets;
      direct[e.group] = (direct[e.group] || 0) + sets;
      effective[e.group] = (effective[e.group] || 0) + sets;

      const meta = resolveLibraryExerciseV2(e.group, e.name);
      const portion = e.portion || meta?.portion || "general";
      const pattern = e.pattern || meta?.pattern || "general";
      directPortions[portion] = (directPortions[portion] || 0) + sets;
      portions[portion] = (portions[portion] || 0) + sets;

      // Sub-regiones indirectas reales para trazabilidad biomecánica
      if (["horizontal_push", "incline_push", "triceps_push"].includes(pattern)) {
        portions.deltoide_anterior = (portions.deltoide_anterior || 0) + sets * INDIRECT_SET_FACTOR;
      }
      if (pattern === "horizontal_pull") {
        portions.deltoide_posterior = (portions.deltoide_posterior || 0) + sets * INDIRECT_SET_FACTOR;
      }
      exerciseSecondaryGroupsV2(e).forEach(([secGroup, factor]) => {
        effective[secGroup] = (effective[secGroup] || 0) + sets * factor;
        if (secGroup === "Aductores") {
          portions.aductores = (portions.aductores || 0) + sets * factor;
        }
      });
    });
    perSessionSets.push({ title: day.title, totalSets: sessionTotal });
  });

  return { direct, effective, portions, directPortions, perSessionSets };
}

/* ----------------------------------------------------------------------------
 * 5. REGLAS BASE DE PRESCRIPCIÓN Y PERIODIZACIÓN (PARIDAD CON app.js)
 * ---------------------------------------------------------------------------- */

const BASE_TRAINING_RULES_V2 = {
  "Ganar fuerza general": { repRange: [4, 8], targetRir: "2", rest: "2-4 min" },
  "Ganar masa muscular": { repRange: [6, 15], targetRir: "1-3", rest: "1.5-3 min" },
  "Recomposición corporal": { repRange: [6, 15], targetRir: "2-3", rest: "1.5-3 min" },
  "Bajar grasa": { repRange: [6, 15], targetRir: "2-3", rest: "1.5-3 min" },
  "Salud general": { repRange: [8, 15], targetRir: "3", rest: "1-3 min" },
  "Volver a entrenar": { repRange: [8, 15], targetRir: "3-4", rest: "1-3 min" }
};

function goalRuleV2(goal) {
  return BASE_TRAINING_RULES_V2[goal] || BASE_TRAINING_RULES_V2["Salud general"];
}

function rangeTextV2(a, b) {
  return a === b ? String(a) : a + "-" + b;
}

function periodizationForWeekV2(goal, weekIndex) {
  const g = goalRuleV2(goal);
  const i = Math.max(0, Math.min(5, Number(weekIndex) || 0));
  const isStrength = goal === "Ganar fuerza general";
  const isHypertrophyOrStrength = isStrength || goal === "Ganar masa muscular";
  const phases = [
    { phase: "Semana 1 · Base", loadLevel: "Moderado", rir: g.targetRir, volumeFactor: 1, repRange: [g.repRange[0], g.repRange[1]] },
    { phase: "Semana 2 · Progresión", loadLevel: "Moderado", rir: "2-3", volumeFactor: 1, repRange: [g.repRange[0], g.repRange[1]] },
    { phase: "Semana 3 · Progresión de dosis", loadLevel: "Moderado", rir: isHypertrophyOrStrength ? "1-2" : "2", volumeFactor: 1.05, volumeProgression: true, repRange: [isStrength ? 4 : 6, isStrength ? 6 : 12] },
    { phase: "Semana 4 · Intensificación", loadLevel: isStrength ? "Alto" : "Moderado", rir: isHypertrophyOrStrength ? "1-2" : g.targetRir, volumeFactor: 1.05, repRange: [isStrength ? 3 : 6, isStrength ? 6 : 10] },
    { phase: "Semana 5 · Consolidación", loadLevel: "Moderado", rir: isHypertrophyOrStrength ? "1-2" : g.targetRir, volumeFactor: 1, volumeProgression: true, repRange: [isStrength ? 4 : 6, isStrength ? 7 : 12] },
    { phase: "Semana 6 · Reducción de fatiga", loadLevel: "Moderado", rir: "3-4", volumeFactor: 0.65, repRange: [Math.max(6, g.repRange[0]), Math.min(15, g.repRange[1] + 2)] }
  ];
  return { ...phases[i], weekIndex: i };
}

function volumeBandForGoalV2(goal, group) {
  const major = new Set(["Pierna anterior", "Pierna posterior/glúteo", "Pecho", "Espalda", "Hombro"]);
  const small = new Set(["Bíceps", "Tríceps", "Gemelos", "Abdomen"]);
  if (group === "Cardio/recuperación" || group === "General") return [0, 0];
  const bands = {
    "Ganar fuerza general": { major: [8, 12], small: [6, 8] },
    "Ganar masa muscular": { major: [10, 14], small: [6, 10] },
    "Recomposición corporal": { major: [8, 12], small: [6, 8] },
    "Bajar grasa": { major: [8, 12], small: [6, 8] },
    "Salud general": { major: [6, 10], small: [4, 6] },
    "Volver a entrenar": { major: [6, 8], small: [3, 6] }
  };
  const p = bands[goal] || bands["Salud general"];
  return major.has(group) ? p.major : small.has(group) ? p.small : [0, 0];
}

function marginalGainForSetV2(setNumber, bandMax) {
  const s = Math.max(1, Number(setNumber) || 1);
  const cap = Math.max(1, Number(bandMax) || 12);
  const raw = Math.exp(-0.14 * s);
  return Number((s > cap ? raw * 0.5 : raw).toFixed(4));
}

function nonlinearVolumeTargetV2(band, level = "Intermedio", readinessFactor = 1) {
  if (!Array.isArray(band) || !band[1]) return 0;
  const [low, high] = band;
  const span = Math.max(0, high - low);
  if (span === 0) return low;
  const levelPos = level === "Principiante" ? 0.25 : level === "Avanzado" ? 0.80 : 0.55;
  const readiness = Math.max(0.75, Math.min(1.15, Number(readinessFactor) || 1));
  const rawPos = Math.max(0, Math.min(1, levelPos * readiness));
  const marginalAtPos = marginalGainForSetV2(low + rawPos * span, high);
  const marginalAtLow = marginalGainForSetV2(low, high);
  const efficiencyRatio = marginalAtLow > 0 ? Math.min(1, marginalAtPos / marginalAtLow) : 1;
  const dampedPos = rawPos * (0.88 + 0.12 * efficiencyRatio);
  return Math.max(low, Math.min(high, Math.round(low + span * dampedPos)));
}

function prescriptionSetsV2(e, goal, level, weekIndex) {
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const mech = e.mechanics || meta?.mechanics || "multiarticular";
  const phase = periodizationForWeekV2(goal, weekIndex);
  const isDeload = phase.volumeFactor < 0.8;
  const hardCap = maxSetsForExerciseV2({ ...e, mechanics: mech }, goal, level, 4, isDeload);
  let base = Math.min(hardCap, Math.max(2, Number(e.sets) || 3));
  if (mech === "monoarticular" || mech === "core") base = Math.min(base, 3);
  if (level === "Principiante" || goal === "Salud general" || goal === "Volver a entrenar") {
    base = Math.min(base, 3);
  }
  const scaled = Math.max(isDeload ? 1 : 2, Math.round(base * (phase.volumeFactor < 1 ? phase.volumeFactor : 1)));
  return Math.min(hardCap, scaled);
}

function buildBiomechTraceEntriesV2(e, goal) {
  const entries = [];
  if ((e.group || "") === "Cardio/recuperación") return entries;

  entries.push({
    param: "variedadRegional",
    value: `${e.pattern || "general"} · ${ANATOMY_REGIONS_V2[normalizePortionV2(e.portion)]?.label || e.portion || "general"}`,
    fuentes: NEW_EVIDENCE_IMPACT.variedadRegional.fuentes,
    porQue: NEW_EVIDENCE_IMPACT.variedadRegional.porQue
  });

  {
    const { primary } = exerciseRegionsV2(e);
    const regionKeys = primary.filter(r => ANATOMY_REGIONS_V2[r]);
    if (regionKeys.length) {
      entries.push({
        param: "coberturaRegional",
        value: regionKeys.map(r => `${ANATOMY_REGIONS_V2[r].label} (certeza ${ANATOMY_REGIONS_V2[r].tier})`).join(" · "),
        fuentes: Array.from(new Set(regionKeys.flatMap(r => ANATOMY_REGIONS_V2[r].evidencia))),
        porQue: NEW_EVIDENCE_IMPACT.coberturaRegional.porQue
      });
    }
  }

  if (e.biarticular) {
    entries.push({
      param: "longitudMuscularBiarticular",
      value: `Músculo biarticular priorizado (${e.portion})`,
      fuentes: NEW_EVIDENCE_IMPACT.longitudMuscularBiarticular.fuentes,
      porQue: NEW_EVIDENCE_IMPACT.longitudMuscularBiarticular.porQue
    });
  }

  entries.push({
    param: "volumenPorSesion",
    value: `${e.sets || 3} series (rango habitual ${e.mechanics === "monoarticular" || e.mechanics === "core" ? "2-3" : "2-4"}${e.capRelaxed ? "; +1 por falta de espacio" : ""})`,
    fuentes: NEW_EVIDENCE_IMPACT.volumenPorSesion.fuentes,
    porQue: NEW_EVIDENCE_IMPACT.volumenPorSesion.porQue
  });

  if (["deltoide_lateral", "deltoide_posterior", "gluteo_medio_menor", "aductores"].includes(normalizePortionV2(e.portion))) {
    entries.push({
      param: "coberturaArticular",
      value: `Cobertura directa de ${e.portion}`,
      fuentes: NEW_EVIDENCE_IMPACT.coberturaArticular.fuentes,
      porQue: NEW_EVIDENCE_IMPACT.coberturaArticular.porQue
    });
  }

  entries.push({
    param: "orden",
    value: goal === "Ganar fuerza general"
      ? "Multiarticulares pesados primero (prioridad fuerza)"
      : "Orden práctico multiarticular → monoarticular (gestión de fatiga; order2021 no asume ventaja de orden para hipertrofia)",
    fuentes: ["order2021", "acsm2026"],
    porQue: goal === "Ganar fuerza general"
      ? "Los movimientos prioritarios al inicio favorecen la ganancia de fuerza máxima."
      : "Facilita estabilidad y calidad técnica sin asumir superioridad de hipertrofia a volumen igualado."
  });

  return entries;
}

let FALLBACK_ID_SEQ_V2 = 0;

function makeExerciseFromLibraryV2(item, context = {}) {
  const e = {
    id: globalThis.crypto && typeof globalThis.crypto.randomUUID === "function"
      ? globalThis.crypto.randomUUID()
      : `ex_${Date.now()}_${++FALLBACK_ID_SEQ_V2}`,
    name: item.name,
    group: item.group,
    equipment: item.equipment,
    sets: item.sets,
    reps: item.reps,
    rest: item.rest,
    baseReps: item.baseReps || item.reps,
    baseRest: item.baseRest || item.rest,
    loadLevel: item.loadLevel || "Moderado",
    objective: item.objective,
    how: item.how,
    recommendation: item.recommendation,
    note: item.recommendation,
    pattern: item.pattern || "general",
    mechanics: item.mechanics || "multiarticular",
    biarticular: Boolean(item.biarticular),
    portion: item.portion || "general",
    homeCompatible: typeof item.homeCompatible === "boolean" ? item.homeCompatible : true,
    secondaryGroups: Array.isArray(item.secondaryGroups) ? item.secondaryGroups.map(([g, f]) => [g, Number(f)]) : []
  };
  return hydrateExerciseV2(e, context);
}

function hydrateExerciseV2(e, context = {}) {
  const found = resolveLibraryExerciseV2(e.group, e.name);
  if (found) {
    // Limpieza retrocompatible de alias duplicado "Búlgaras" sin romper backups
    if (e.name === "Búlgaras") e.name = found.name;
    e.equipment = e.equipment || found.equipment;
    e.objective = e.objective || found.objective;
    e.how = e.how || found.how;
    e.recommendation = e.recommendation || found.recommendation;
    e.note = e.note || found.recommendation;
    e.baseReps = e.baseReps || found.baseReps || found.reps;
    e.baseRest = e.baseRest || found.baseRest || found.rest;
    // Patrón y región salen de la biblioteca (fuente única); así un respaldo antiguo queda con etiquetas anatómicas.
    e.pattern = found.pattern || e.pattern;
    e.mechanics = e.mechanics || found.mechanics;
    if (typeof e.biarticular !== "boolean") e.biarticular = Boolean(found.biarticular);
    e.portion = found.portion || normalizePortionV2(e.portion);
    if (typeof e.homeCompatible !== "boolean") e.homeCompatible = Boolean(found.homeCompatible);
    if (!Array.isArray(e.secondaryGroups)) {
      e.secondaryGroups = (found.secondaryGroups || []).map(([g, f]) => [g, Number(f)]);
    }
  } else {
    e.equipment = e.equipment || "Equipo a definir";
    e.objective = e.objective || "Ejercicio personalizado.";
    e.how = e.how || "Describe cómo se ejecuta este ejercicio.";
    e.recommendation = e.recommendation || e.note || "Edita la recomendación.";
    e.note = e.note || e.recommendation;
    e.baseReps = e.baseReps || e.reps || "10-12";
    e.baseRest = e.baseRest || e.rest || "90 s";
    e.pattern = e.pattern || "general";
    e.mechanics = e.mechanics || "multiarticular";
    if (typeof e.biarticular !== "boolean") e.biarticular = false;
    e.portion = normalizePortionV2(e.portion);
    if (typeof e.homeCompatible !== "boolean") e.homeCompatible = true;
    if (!Array.isArray(e.secondaryGroups)) e.secondaryGroups = exerciseSecondaryGroupsV2(e);
  }
  e.loadLevel = e.loadLevel || "Moderado";
  const goal = context.goal || e.planGoal || "Salud general";
  const weekIndex = Number(context.weekIndex ?? e.weekIndex ?? 0);
  const phase = periodizationForWeekV2(goal, weekIndex);
  const rule = goalRuleV2(goal);
  if ((e.group || "") !== "Cardio/recuperación") {
    let low = phase.repRange[0];
    let high = phase.repRange[1];
    if (e.loadLevel === "Bajo") { low = Math.min(high, low + 2); high += 2; }
    if (e.loadLevel === "Alto") { low = Math.max(3, low - 1); }
    // Monoarticulares y gemelos se mantienen en rango articular amigable en fuerza
    if (goal === "Ganar fuerza general" && (e.mechanics === "monoarticular" || e.mechanics === "core")) {
      low = Math.max(8, low);
      high = Math.max(12, high);
    }
    e.suggestedReps = rangeTextV2(low, high);
    e.suggestedRest = (e.loadLevel === "Alto" || (goal === "Ganar fuerza general" && e.mechanics === "multiarticular"))
      ? (goal === "Ganar fuerza general" ? "2.5-4 min" : "2-3 min")
      : (e.mechanics === "monoarticular" || e.mechanics === "core" ? "60-90 s" : rule.rest);
    e.targetRir = phase.rir;
    if (!e.userOverrideReps) e.reps = e.suggestedReps || e.baseReps || e.reps;
    if (!e.userOverrideRest) e.rest = e.suggestedRest || e.baseRest || e.rest;
  }
  // squatDepth2019: la sentadilla profunda hizo crecer más glúteo mayor y aductores que la media sentadilla.
  if (e.pattern === "knee_dominant_bilateral" && /sentadilla|hack|squat/i.test(String(e.name || "")) && !/profundidad completa/.test(String(e.recommendation || ""))) {
    e.recommendation = `${e.recommendation || ""} Baja a profundidad completa si tu rodilla y cadera lo permiten sin dolor: trabaja más glúteo y aductores que la media sentadilla.`.trim();
  }
  return e;
}

/* ----------------------------------------------------------------------------
 * 6. COMPATIBILIDAD EN CASA, RESTRICCIONES DE DOLOR Y SUSTITUCIÓN POR PATTERN
 * ---------------------------------------------------------------------------- */

function isExerciseCompatibleV2(e, profile = {}) {
  if (!e) return false;
  const place = profile?.place || "Gimnasio";
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const homeOk = typeof e.homeCompatible === "boolean"
    ? e.homeCompatible
    : (meta ? Boolean(meta.homeCompatible) : true);

  if (place === "Casa" && !homeOk) return false;

  const avoidText = String(profile?.avoid || "").toLowerCase();
  if (avoidText.trim()) {
    const name = String(e.name || "").toLowerCase();
    const tokens = avoidText.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean);
    if (tokens.some(token => token.length >= 3 && (name.includes(token) || token.includes(name)))) {
      return false;
    }
  }
  return true;
}

function exerciseRestrictionNoteV2(e, profile = {}) {
  const zone = String(profile?.painZone || "Ninguna");
  if (zone === "Ninguna" || Number(profile?.painLevel || 0) <= 0) return "";
  const n = String(e.name || "").toLowerCase();
  const pat = e.pattern || resolveLibraryExerciseV2(e.group, e.name)?.pattern || "";

  if (zone === "Hombro" && (
    ["press", "aperturas", "fondos", "elevación frontal", "sobre cabeza", "francés"].some(x => n.includes(x)) ||
    ["vertical_push", "elbow_extension_overhead"].includes(pat)
  )) {
    return "Revisar por molestia declarada de hombro y ajustar o sustituir si aparece dolor.";
  }
  if (zone === "Rodilla" && ["sentadilla", "zancadas", "búlgara", "prensa", "subida al cajón", "hack squat"].some(x => n.includes(x))) {
    return "Revisar por molestia declarada de rodilla y ajustar rango/carga según tolerancia.";
  }
  if (zone === "Columna lumbar" && ["peso muerto", "remo con mancuerna", "rack pull", "russian twist"].some(x => n.includes(x))) {
    return "Revisar por molestia declarada lumbar y ajustar según tolerancia.";
  }
  if (zone === "Codo/muñeca" && ["curl barra", "press francés", "fondos", "dominadas"].some(x => n.includes(x))) {
    return "Revisar por molestia declarada en codo/muñeca y preferir agarre neutro o máquina.";
  }
  return "";
}

function findCompatibleSubstituteV2(item, profile, usedDayNames, usedWeekNames, usedDayPatternPortions, shouldAvoidPain = false) {
  const pool = EXERCISE_LIBRARY_V2[item.group] || [];
  const check = (cand, allowWeekReuse, allowPainFallback) => {
    if (!cand) return false;
    const key = cand.group + "::" + cand.name;
    if (usedDayNames.has(key)) return false;
    if (!allowWeekReuse && usedWeekNames.has(key)) return false;
    const pp = cand.pattern + "::" + cand.portion;
    if (usedDayPatternPortions.has(pp)) return false;
    if (!isExerciseCompatibleV2(cand, profile)) return false;
    if (shouldAvoidPain && !allowPainFallback && exerciseRestrictionNoteV2(cand, profile)) return false;
    return true;
  };

  // 1) Mismo pattern y misma portion (sin repetir en la semana)
  let found = pool.find(c => c.pattern === item.pattern && c.portion === item.portion && check(c, false, false));
  if (found) return found;

  // 2) Mismo pattern (sin repetir en la semana)
  found = pool.find(c => c.pattern === item.pattern && check(c, false, false));
  if (found) return found;

  // 3) Mismo pattern y misma portion (permitiendo reuso inter-día si Casa tiene 1 sola variante)
  found = pool.find(c => c.pattern === item.pattern && c.portion === item.portion && check(c, true, false));
  if (found) return found;

  // 4) Mismo pattern (permitiendo reuso inter-día)
  found = pool.find(c => c.pattern === item.pattern && check(c, true, false));
  if (found) return found;

  // 5) Mismo grupo muscular (sin dolor, sin repetir en la semana)
  found = pool.find(c => check(c, false, false));
  if (found) return found;

  // 6) Mismo grupo muscular (permitiendo reuso inter-día)
  found = pool.find(c => check(c, true, false));
  if (found) return found;

  // 7) Último recurso si dolor bloquea toda la categoría (conservar compatible con advertencia)
  if (shouldAvoidPain) {
    found = pool.find(c => c.pattern === item.pattern && check(c, true, true))
      || pool.find(c => check(c, true, true));
    if (found) return found;
  }

  return null;
}

/* ----------------------------------------------------------------------------
 * 7. DISTRIBUCIONES, PICK_VARIANTS_V2 Y ROTACIÓN INVARIANTE DE 6 SEMANAS
 * ---------------------------------------------------------------------------- */

const DISTRIBUTION_POLICIES_V2 = {
  1: [
    { value: "full-body-1", label: "Full Body", sessions: ["Full Body A"], basis: "Una sesión global." }
  ],
  2: [
    { value: "full-body-2", label: "Full Body A + Full Body B", sessions: ["Full Body A", "Full Body B"], basis: "Dos exposiciones globales; variantes A/B sin redundancia." },
    { value: "upper-lower", label: "Torso + Pierna", sessions: ["Upper A", "Lower A"], basis: "Una sesión completa de torso y otra de pierna." },
    { value: "lower-upper", label: "Pierna + Torso", sessions: ["Lower A", "Upper A"], basis: "Misma combinación con el orden invertido." },
    { value: "upper-upper", label: "Torso A + Torso B", sessions: ["Upper A", "Upper B"], basis: "Dos sesiones de torso distintas sin clonar ejercicios." },
    { value: "lower-lower", label: "Pierna A + Pierna B", sessions: ["Lower A", "Lower B"], basis: "Dos sesiones de pierna distintas sin clonar ejercicios." }
  ],
  3: [
    { value: "upper-lower-full", label: "Upper + Lower + Full Body", sessions: ["Upper A", "Lower A", "Full Body Mix"], basis: "Upper A + Lower A + tercera sesión Full Body complementaria sin duplicar ejercicios." },
    { value: "full-body-3", label: "Full Body ×3", sessions: ["Full Body A", "Full Body B", "Full Body C"], basis: "Tres exposiciones globales complementarias con cobertura completa de porciones." }
  ],
  4: [
    { value: "upper-lower-4", label: "Upper A + Lower A + Upper B + Lower B", sessions: ["Upper A", "Lower A", "Upper B", "Lower B"], basis: "Estructura Upper/Lower ×2 alternada sin redundancias intra ni inter-día." },
    { value: "full-body-4", label: "Full Body ×4", sessions: ["Full Body A", "Full Body B", "Full Body C", "Full Body D"], basis: "Cuatro exposiciones globales distintas (A/B/C/D) sin sesiones clonadas." }
  ],
  5: [
    { value: "upper-lower-2-full", label: "Upper A + Lower A + Upper B + Lower B + Full Body", sessions: ["Upper A", "Lower A", "Upper B", "Lower B", "Full Body Mix"], basis: "Estructura Upper/Lower ×2 más una quinta sesión global complementaria." },
    { value: "upper-lower-3-2", label: "Upper/Lower/Upper/Lower/Upper", sessions: ["Upper A", "Lower A", "Upper B", "Lower B", "Upper C"], basis: "Cinco sesiones alternadas (3 Upper distintos + 2 Lower distintos)." }
  ],
  6: [
    { value: "upper-lower-3", label: "Upper A + Lower A + Upper B + Lower B + Upper C + Lower C", sessions: ["Upper A", "Lower A", "Upper B", "Lower B", "Upper C", "Lower C"], basis: "Tres exposiciones Upper y tres Lower totalmente distintas con control de techo semanal." }
  ]
};

function distributionOptionsForDaysV2(days) {
  return DISTRIBUTION_POLICIES_V2[Number(days)] || DISTRIBUTION_POLICIES_V2[4];
}

function getDistributionV2(days, value) {
  const opts = distributionOptionsForDaysV2(days);
  return opts.find(x => x.value === value) || opts[0];
}

function splitForV2(days, focus = "general", goal = "Ganar masa muscular", distribution = null) {
  return getDistributionV2(days, distribution).sessions.slice(0, Number(days));
}

function summaryForSplitV2(name) {
  return {
    "Full Body A": "Cuerpo completo A: rodilla bilateral, empuje plano, tracción vertical, isquios largos, deltoide lateral y gemelo rodilla extendida.",
    "Full Body B": "Cuerpo completo B: bisagra de cadera, empuje inclinado, tracción horizontal, recto femoral, deltoide posterior y tríceps cabeza larga.",
    "Full Body C": "Cuerpo completo C: sentadilla profunda, glúteo mayor, tracción horizontal, aducción pectoral, abductores y aductores.",
    "Full Body D": "Cuerpo completo D: rodilla unilateral, empuje inclinado, tracción vertical, flexión de rodilla, deltoide posterior y tríceps neutro.",
    "Full Body Mix": "Cuerpo completo complementario: rodilla unilateral, empuje inclinado, tracción horizontal, deltoide posterior, aductores y bisagra de cadera.",
    "Upper Focus": "Torso completo: pecho, espalda, tres cabezas de deltoides y brazos.",
    "Lower Focus": "Pierna completa: cuádriceps, recto femoral, isquios, glúteo, abductores/aductores y gemelos.",
    "Upper A": "Torso A: empuje plano, tracción vertical/horizontal, deltoide lateral, tríceps cabeza larga y bíceps.",
    "Upper B": "Torso B: empuje inclinado, tracción vertical/horizontal, deltoide posterior, tríceps neutro y braquial.",
    "Upper C": "Torso C: empuje plano mancuernas, tracción horizontal, dorsal aislado, deltoide posterior/lateral y bíceps estirado.",
    "Lower A": "Pierna A: prensa, bisagra de cadera, recto femoral, isquios sentado, gemelo de pie y abductores.",
    "Lower B": "Pierna B: sentadilla profunda, glúteo mayor, isquios acostado, aductores, gemelo en prensa y core.",
    "Lower C": "Pierna C: unilateral, bisagra mancuernas, hack squat, glúteo aislado, sóleo y core."
  }[name] || "Rutina base general.";
}

const PICK_VARIANTS_V2 = {
  "Full Body A": [
    ["Pierna anterior", "Prensa"],
    ["Pecho", "Press banca"],
    ["Espalda", "Jalón al pecho"],
    ["Pierna posterior/glúteo", "Curl femoral sentado"],
    ["Hombro", "Elevaciones laterales"],
    ["Gemelos", "Gemelos de pie"],
    ["Abdomen", "Plancha"],
    ["Bíceps", "Curl bíceps con mancuernas"]
  ],
  "Full Body B": [
    ["Pierna posterior/glúteo", "Peso muerto rumano"],
    ["Pecho", "Press inclinado con mancuernas"],
    ["Espalda", "Remo pecho apoyado"],
    ["Pierna anterior", "Extensión de piernas"],
    ["Hombro", "Pájaros / posterior de hombro"],
    ["Tríceps", "Extensión sobre cabeza"],
    ["Abdomen", "Pallof press"],
    ["Bíceps", "Curl inclinado"]
  ],
  "Full Body C": [
    ["Pierna anterior", "Sentadilla goblet"],
    ["Pierna posterior/glúteo", "Hip thrust"],
    ["Espalda", "Remo en máquina"],
    ["Pecho", "Aperturas en máquina"],
    ["Pierna posterior/glúteo", "Abducción de cadera"],
    ["Pierna anterior", "Aducción de cadera en máquina"],
    ["Bíceps", "Curl martillo"],
    ["Abdomen", "Dead bug"]
  ],
  "Full Body D": [
    ["Pierna anterior", "Zancadas"],
    ["Pecho", "Press inclinado en máquina"],
    ["Espalda", "Dominadas asistidas"],
    ["Pierna posterior/glúteo", "Curl femoral acostado"],
    ["Hombro", "Face pull"],
    ["Tríceps", "Tríceps en polea"],
    ["Gemelos", "Gemelos en prensa"],
    ["Abdomen", "Elevación de piernas"]
  ],
  "Full Body Mix": [
    ["Pierna anterior", "Sentadilla búlgara"],
    ["Pecho", "Press inclinado en máquina"],
    ["Espalda", "Remo en máquina"],
    ["Hombro", "Face pull"],
    ["Pierna anterior", "Aducción de cadera con banda / Copenhague"],
    ["Pierna posterior/glúteo", "Peso muerto con mancuernas"],
    ["Pecho", "Aperturas con mancuernas o banda"],
    ["Abdomen", "Elevación de piernas"]
  ],
  "Upper A": [
    ["Pecho", "Press banca"],
    ["Espalda", "Jalón al pecho"],
    ["Espalda", "Remo sentado"],
    ["Hombro", "Elevaciones laterales"],
    ["Tríceps", "Extensión sobre cabeza"],
    ["Bíceps", "Curl bíceps con mancuernas"],
    ["Pecho", "Aperturas en máquina"],
    ["Hombro", "Press de hombro en máquina"]
  ],
  "Upper B": [
    ["Pecho", "Press inclinado con mancuernas"],
    ["Espalda", "Dominadas asistidas"],
    ["Espalda", "Remo pecho apoyado"],
    ["Hombro", "Pájaros / posterior de hombro"],
    ["Tríceps", "Tríceps en polea"],
    ["Bíceps", "Curl martillo"],
    ["Pecho", "Aperturas en polea"],
    ["Hombro", "Press hombro con mancuernas"]
  ],
  "Upper C": [
    ["Pecho", "Aperturas en máquina"],
    ["Espalda", "Remo en máquina"],
    ["Espalda", "Pullover en polea"],
    ["Hombro", "Face pull"],
    ["Hombro", "Máquina de hombro lateral"],
    ["Bíceps", "Curl inclinado"],
    ["Tríceps", "Extensión de tríceps con cuerda"],
    ["Pecho", "Press con mancuernas plano"]
  ],
  "Lower A": [
    ["Pierna anterior", "Prensa"],
    ["Pierna posterior/glúteo", "Peso muerto rumano"],
    ["Pierna anterior", "Extensión de piernas"],
    ["Pierna posterior/glúteo", "Curl femoral sentado"],
    ["Gemelos", "Gemelos de pie"],
    ["Pierna posterior/glúteo", "Abducción de cadera"],
    ["Abdomen", "Crunch"],
    ["Pierna anterior", "Subida al cajón"]
  ],
  "Lower B": [
    ["Pierna anterior", "Sentadilla goblet"],
    ["Pierna posterior/glúteo", "Hip thrust"],
    ["Pierna posterior/glúteo", "Curl femoral acostado"],
    ["Pierna anterior", "Aducción de cadera en máquina"],
    ["Gemelos", "Gemelos en prensa"],
    ["Abdomen", "Dead bug"],
    ["Abdomen", "Pallof press"],
    ["Pierna anterior", "Zancadas"]
  ],
  "Lower C": [
    ["Pierna anterior", "Sentadilla búlgara"],
    ["Pierna posterior/glúteo", "Peso muerto con mancuernas"],
    ["Pierna anterior", "Hack squat"],
    ["Pierna posterior/glúteo", "Patada de glúteo"],
    ["Gemelos", "Gemelos sentado"],
    ["Abdomen", "Elevación de piernas"],
    ["Abdomen", "Plancha"],
    ["Pierna posterior/glúteo", "Abducción de cadera con banda"]
  ]
};

const FAMILY_VARIANTS_V2 = {
  "Full Body": ["Full Body A", "Full Body B", "Full Body C", "Full Body D"],
  "Upper": ["Upper A", "Upper B", "Upper C"],
  "Lower": ["Lower A", "Lower B", "Lower C"]
};

function familyOfTypeV2(type) {
  const s = String(type || "");
  if (s.startsWith("Upper")) return "Upper";
  if (s.startsWith("Lower")) return "Lower";
  if (s.startsWith("Full Body")) return "Full Body";
  return s.replace(/\s+[A-D]$/, "").replace(" Focus", "").replace(" Mix", "");
}

/**
 * Mantiene la matriz de sesiones y porciones invariante a lo largo de las 6 semanas
 * (evita que Semanas 3-4 pierdan recto femoral o Semanas 5-6 pierdan deltoide lateral/posterior).
 * Si llega un tipo legado repetido ("Upper Focus", "Lower Focus"), usa dayIndex para no clonar sesiones.
 */
function sourceVariantForV2(type, weekIndex = 0, dayIndex = 0) {
  if (PICK_VARIANTS_V2[type]) return type;
  const family = familyOfTypeV2(type);
  const vars = FAMILY_VARIANTS_V2[family];
  if (!vars) return type;
  const idx = Math.max(0, Number(dayIndex) || 0) % vars.length;
  return vars[idx];
}

/**
 * Rotación opcional (desactivada por defecto) dentro del MISMO pattern y portion
 * (solo en objetivos no centrados en fuerza máxima, respetando variation2022).
 */
function rotateWithinPatternV2(item, weekIndex, goal, profile, usedDayNames, usedWeekNames, usedDayPatternPortions, shouldAvoidPain) {
  // Los ejercicios se mantienen fijos durante todo el bloque de 6 semanas: así cada carga
  // registrada sirve para calcular la siguiente (doble progresión). La variedad se logra
  // entre los días de la misma semana (variation2022: la variación excesiva o aleatoria puede
  // perjudicar; variedExercises2025: repetir los mismos ejercicios rinde igual).
  // La rotación por bloques solo se activa si se pide explícitamente (profile.rotateWithinBlock).
  if (!profile?.rotateWithinBlock) return item;
  const block = Math.floor(Math.max(0, Number(weekIndex) || 0) / 2);
  if (block === 0 || goal === "Ganar fuerza general") return item;

  const pool = (EXERCISE_LIBRARY_V2[item.group] || []).filter(cand => {
    if (cand.pattern !== item.pattern || cand.portion !== item.portion) return false;
    if (!isExerciseCompatibleV2(cand, profile)) return false;
    if (shouldAvoidPain && exerciseRestrictionNoteV2(cand, profile)) return false;
    return true;
  });

  if (pool.length <= 1) return item;

  const baseIdx = Math.max(0, pool.findIndex(c => c.name === item.name));
  for (let shift = 0; shift < pool.length; shift++) {
    const candidate = pool[(baseIdx + block + shift) % pool.length];
    const key = candidate.group + "::" + candidate.name;
    const pp = candidate.pattern + "::" + candidate.portion;
    if (!usedDayNames.has(key) && !usedWeekNames.has(key) && !usedDayPatternPortions.has(pp)) {
      return candidate;
    }
  }
  return item;
}

/* ----------------------------------------------------------------------------
 * 8. FOCUS CONTEXTUAL Y SELECCIÓN DE EJERCICIOS (exercisesForV2)
 * ---------------------------------------------------------------------------- */

const FOCUS_MAP_V2 = {
  abs: { groups: ["Abdomen"], families: ["Lower", "Full Body"] },
  pecho: { groups: ["Pecho"], families: ["Upper", "Full Body"] },
  espalda: { groups: ["Espalda"], families: ["Upper", "Full Body"] },
  brazos: { groups: ["Bíceps", "Tríceps"], families: ["Upper", "Full Body"] },
  "pierna-anterior": { groups: ["Pierna anterior"], families: ["Lower", "Full Body"] },
  "pierna-posterior": { groups: ["Pierna posterior/glúteo"], families: ["Lower", "Full Body"] },
  "pierna-completa": { groups: ["Pierna anterior", "Pierna posterior/glúteo"], families: ["Lower", "Full Body"] }
};

function focusGroupsForV2(focus) {
  return FOCUS_MAP_V2[focus]?.groups || [];
}

function matchesFocusGroupV2(group, focus) {
  return focusGroupsForV2(focus).includes(group);
}

function isFocusCompatibleWithSessionV2(focus, sessionType, allSessionTypes = []) {
  const cfg = FOCUS_MAP_V2[focus];
  if (!cfg) return false;
  const family = familyOfTypeV2(sessionType);
  if (cfg.families.includes(family)) return true;
  // Si el usuario eligió un split especial (ej. upper-upper con focus="abs"), permitir si no existe ninguna sesión compatible
  const hasAnyCompatible = (allSessionTypes || []).some(t => cfg.families.includes(familyOfTypeV2(t)));
  return !hasAnyCompatible && focus === "abs";
}

const PROTECTED_PORTIONS_V2 = new Set([
  "deltoide_posterior",
  "deltoide_lateral",
  "recto_femoral",
  "isquios_flexion_rodilla",
  "gluteo_medio_menor",
  "aductores",
  "triceps_cabeza_larga",
  "gastrocnemio",
  "pectoral_clavicular"
]);

function maxExercisesForTimeV2(time) {
  const maxByTime = { "30 min": 4, "45-60 min": 6, "60-75 min": 7, "75-90 min": 8 };
  return maxByTime[time] || 6;
}

function maxSessionSetsForTimeV2(time) {
  const maxSetsByTime = { "30 min": 15, "45-60 min": 22, "60-75 min": 24, "75-90 min": 27 };
  return maxSetsByTime[time] || 22;
}

function pickComplementaryForGroupV2(group, profile, usedDayNames, usedWeekNames, usedDayPatternPortions, shouldAvoidPain, preferredPatterns = []) {
  const pool = EXERCISE_LIBRARY_V2[group] || [];
  const isOk = (cand, allowWeekReuse) => {
    const key = cand.group + "::" + cand.name;
    const pp = cand.pattern + "::" + cand.portion;
    if (usedDayNames.has(key)) return false;
    if (!allowWeekReuse && usedWeekNames.has(key)) return false;
    if (usedDayPatternPortions.has(pp)) return false;
    if (!isExerciseCompatibleV2(cand, profile)) return false;
    if (shouldAvoidPain && exerciseRestrictionNoteV2(cand, profile)) return false;
    return true;
  };

  // Preferir patrones complementarios explícitos (ej. aducción horizontal para pecho, extensión rodilla para cuádriceps)
  for (const pat of preferredPatterns) {
    const hit = pool.find(c => c.pattern === pat && isOk(c, false));
    if (hit) return hit;
  }
  for (const pat of preferredPatterns) {
    const hit = pool.find(c => c.pattern === pat && isOk(c, true));
    if (hit) return hit;
  }
  // Cualquier patrón/porción distinto no usado en la semana
  const fresh = pool.find(c => isOk(c, false));
  if (fresh) return fresh;
  return pool.find(c => isOk(c, true)) || null;
}

const COMPLEMENTARY_PATTERNS_BY_GROUP_V2 = {
  "Pecho": ["horizontal_adduction", "incline_push", "horizontal_push"],
  "Espalda": ["horizontal_pull", "vertical_pull", "shoulder_extension"],
  "Hombro": ["rear_delt", "lateral_raise", "vertical_push"],
  "Pierna anterior": ["knee_extension", "hip_adduction", "knee_dominant_unilateral", "knee_dominant_bilateral"],
  "Pierna posterior/glúteo": ["knee_flexion_seated", "hip_hinge", "hip_abduction", "hip_extension_bridge", "knee_flexion_prone", "hip_extension_iso"],
  "Gemelos": ["calf_straight_knee", "calf_bent_knee"],
  "Bíceps": ["elbow_flexion_stretched", "elbow_flexion_preacher", "elbow_flexion_brachialis", "elbow_flexion_neutral"],
  "Tríceps": ["elbow_extension_overhead", "elbow_extension_neutral", "triceps_push"],
  "Abdomen": ["core_anti_rotation", "core_anti_extension", "core_flexion"]
};

function exercisesForV2(type, level, focus, context = {}) {
  const profile = context.profile || {};
  const weekIndex = Number(context.weekIndex || 0);
  const dayIndex = Number(context.dayIndex || 0);
  const currentGoal = context.goal || "Salud general";
  const allSessionTypes = context.allSessionTypes || [type];
  const usedWeekNames = context.usedWeekNames instanceof Set ? context.usedWeekNames : new Set();
  const usedWeekPortions = context.usedWeekPortions instanceof Set ? context.usedWeekPortions : new Set();

  const sourceType = sourceVariantForV2(type, weekIndex, dayIndex);
  const picks = PICK_VARIANTS_V2[sourceType] || [["General", "Ejercicio personalizado"]];
  const painZone = String(profile?.painZone || "Ninguna");
  const shouldSubstitutePain = painZone !== "Ninguna" && Number(profile?.painLevel || 0) >= 4;

  const maxBaseExercises = maxExercisesForTimeV2(profile.time);
  const usedDayNames = new Set();
  const usedDayPatternPortions = new Set();
  const selected = [];

  for (const [g, n] of picks) {
    if (selected.length >= maxBaseExercises) break;
    let item = resolveLibraryExerciseV2(g, n) || EXERCISE_LIBRARY_V2[g]?.[0];
    if (!item) continue;

    // Cobertura inteligente en Full Body Mix (5d): evitar duplicar porciones ya cubiertas por Upper B / Lower B
    if (sourceType === "Full Body Mix") {
      if (item.portion === "pectoral_clavicular" && usedWeekPortions.has("pectoral_clavicular") && !usedWeekPortions.has("pattern:horizontal_adduction")) {
        const fly = resolveLibraryExerciseV2("Pecho", "Aperturas en máquina");
        if (fly) item = fly;
      } else if (item.portion === "aductores" && usedWeekPortions.has("aductores")) {
        const coreAlt = resolveLibraryExerciseV2("Abdomen", "Plancha");
        if (coreAlt && !usedDayNames.has("Abdomen::Plancha")) item = coreAlt;
      }
    }

    // 1. Ejercicio fijo en el bloque (rotación solo si se pide explícitamente)
    item = rotateWithinPatternV2(
      item, weekIndex, currentGoal, profile,
      usedDayNames, usedWeekNames, usedDayPatternPortions, shouldSubstitutePain
    );

    const baseKey = item.group + "::" + item.name;
    const basePP = item.pattern + "::" + item.portion;
    const needsSub =
      !isExerciseCompatibleV2(item, profile) ||
      (shouldSubstitutePain && Boolean(exerciseRestrictionNoteV2(item, profile))) ||
      usedDayNames.has(baseKey) ||
      usedWeekNames.has(baseKey) ||
      usedDayPatternPortions.has(basePP);

    let chosenItem = item;
    let substitutedFrom = "";
    let customNote = "";

    if (needsSub) {
      const sub = findCompatibleSubstituteV2(
        item, profile, usedDayNames, usedWeekNames, usedDayPatternPortions, shouldSubstitutePain
      );
      if (sub) {
        substitutedFrom = item.name;
        if (!isExerciseCompatibleV2(item, profile)) {
          customNote = `Adaptado desde "${item.name}" por equipamiento o preferencia (${profile.place || "perfil"}).`;
        } else if (shouldSubstitutePain && exerciseRestrictionNoteV2(item, profile)) {
          customNote = `Sustituido desde "${item.name}" por molestia en ${painZone} (${profile.painLevel}/10).`;
        }
        chosenItem = sub;
      } else if (!isExerciseCompatibleV2(item, profile) || usedDayNames.has(baseKey) || usedDayPatternPortions.has(basePP)) {
        continue;
      }
    }

    const ex = makeExerciseFromLibraryV2(chosenItem, { goal: currentGoal, level, weekIndex });
    if (substitutedFrom && chosenItem.name !== substitutedFrom) ex.substitutedFrom = substitutedFrom;
    if (customNote) ex.restrictionNote = customNote;

    usedDayNames.add(ex.group + "::" + ex.name);
    usedWeekNames.add(ex.group + "::" + ex.name);
    usedWeekPortions.add(ex.portion);
    usedWeekPortions.add("pattern:" + ex.pattern);
    usedDayPatternPortions.add(ex.pattern + "::" + ex.portion);
    selected.push(ex);
  }

  // 2. Énfasis contextual (focusAddsV2): solo en sesiones compatibles y SIN expulsar porciones protegidas
  if (focus && focus !== "general" && isFocusCompatibleWithSessionV2(focus, type, allSessionTypes)) {
    const fGroups = focusGroupsForV2(focus);
    const maxWithFocus = profile.time === "30 min" ? maxBaseExercises : Math.min(8, maxBaseExercises + 1);

    for (const fg of fGroups) {
      if (selected.length >= maxWithFocus) {
        // Solo reemplazar si hay un ejercicio del mismo día que NO es porción protegida ni único de su grupo
        const groupCounts = {};
        selected.forEach(s => { groupCounts[s.group] = (groupCounts[s.group] || 0) + 1; });
        const replaceIdx = selected.findIndex(s =>
          s.group !== fg &&
          !PROTECTED_PORTIONS_V2.has(s.portion) &&
          (groupCounts[s.group] > 1 || s.mechanics === "core")
        );
        if (replaceIdx < 0) continue;
        const candidate = pickComplementaryForGroupV2(
          fg, profile, usedDayNames, usedWeekNames, usedDayPatternPortions,
          shouldSubstitutePain, COMPLEMENTARY_PATTERNS_BY_GROUP_V2[fg] || []
        );
        if (!candidate) continue;
        const removed = selected[replaceIdx];
        usedDayNames.delete(removed.group + "::" + removed.name);
        usedDayPatternPortions.delete(removed.pattern + "::" + removed.portion);
        const ex = makeExerciseFromLibraryV2(candidate, { goal: currentGoal, level, weekIndex });
        ex.focusAdded = true;
        selected[replaceIdx] = ex;
        usedDayNames.add(ex.group + "::" + ex.name);
        usedWeekNames.add(ex.group + "::" + ex.name);
        usedDayPatternPortions.add(ex.pattern + "::" + ex.portion);
        continue;
      }

      const candidate = pickComplementaryForGroupV2(
        fg, profile, usedDayNames, usedWeekNames, usedDayPatternPortions,
        shouldSubstitutePain, COMPLEMENTARY_PATTERNS_BY_GROUP_V2[fg] || []
      );
      if (candidate) {
        const ex = makeExerciseFromLibraryV2(candidate, { goal: currentGoal, level, weekIndex });
        ex.focusAdded = true;
        selected.push(ex);
        usedDayNames.add(ex.group + "::" + ex.name);
        usedWeekNames.add(ex.group + "::" + ex.name);
        usedDayPatternPortions.add(ex.pattern + "::" + ex.portion);
      }
    }
  }

  return selected.map(e => {
    hydrateExerciseV2(e, { goal: currentGoal, level, weekIndex });
    e.sets = prescriptionSetsV2(e, currentGoal, level, weekIndex);
    e.loadLevel = periodizationForWeekV2(currentGoal, weekIndex).loadLevel;
    e.weekIndex = weekIndex;
    e.planGoal = currentGoal;
    e.planLevel = level;
    e.variantBlock = 1;
    e.sourceVariant = sourceType;
    e.restrictionNote = e.restrictionNote || exerciseRestrictionNoteV2(e, profile);
    if (level === "Principiante") {
      e.recommendation = (e.recommendation || "") + " Parte con esfuerzo conservador y prioriza técnica.";
    }
    return e;
  });
}

/* ----------------------------------------------------------------------------
 * 9. DISTRIBUCIÓN INTELIGENTE DE SERIES Y EXPANSIÓN ANTI-5-SERIES
 * ---------------------------------------------------------------------------- */

function maxSetsForExerciseV2(e, goal = "Ganar masa muscular", level = "Intermedio", daysCount = 4, isDeload = false) {
  // Las series por ejercicio no son un número fijo: las define el volumen semanal a completar, la semana y el tiempo.
  // Krieger 2009/2010: 2-3 series por ejercicio rinden más que 1, y 4-6 no difieren de 2-3; por eso el techo es amplio
  // y el motor prefiere sumar variantes cuando aportan una porción o patrón nuevo (exerciseVariation2014, variation2022).
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const mech = e.mechanics || meta?.mechanics || "multiarticular";
  if (mech === "cardio") return 1;
  if (isDeload) return mech === "multiarticular" ? 3 : 2;
  // Multiarticulares hasta 4 (más series no suman según Krieger); aislamiento/core hasta 3 y luego se varía el ejercicio.
  // Principiantes: 2-3 series por ejercicio ya dan casi todo el beneficio (Krieger 2009/2010); se varía antes que acumular.
  if (level === "Principiante") return 3;
  if (mech === "multiarticular") return 4;
  return 3;
}

/** Series "cómodas" por ejercicio: hasta aquí se crece antes de decidir entre más series o una variante nueva. */
const COMFORT_SETS_PER_EXERCISE_V2 = 3;

/** Mínimo por ejercicio: en descarga un aislamiento puede quedar en 1 serie (Bickel 2011: un tercio de la dosis mantuvo la hipertrofia en jóvenes). */
function minSetsForExerciseV2(e, isDeload) {
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const mech = e.mechanics || meta?.mechanics || "multiarticular";
  return isDeload && mech !== "multiarticular" ? 1 : 2;
}

const MIN_SETS_PER_EXERCISE_V2 = 2;

/** perSession2026: en hipertrofia la ganancia deja de detectarse cerca de ~11 series fraccionales por músculo y sesión. */
const PER_SESSION_MUSCLE_CAP_V2 = 11;

/** Series fraccionales de un grupo en una sesión: directas + 0,5 (o la fracción definida) de los ejercicios donde actúa como sinergista. */
function dayGroupFractionalSetsV2(day, group) {
  let total = 0;
  (day.exercises || []).forEach(e => {
    const sets = Number(e.sets) || 0;
    if (e.group === group) { total += sets; return; }
    const sec = exerciseSecondaryGroupsV2(e).find(([g]) => g === group);
    if (sec) total += sets * sec[1];
  });
  return total;
}

/** Una variante es la única de su patrón en la semana: retirarla quitaría variedad (variation2022, regionalVar2021). */
function isOnlyPatternInWeekV2(plan, ex) {
  let n = 0;
  (plan || []).forEach(day => (day.exercises || []).forEach(e => { if (e.group === ex.group && e.pattern === ex.pattern) n += 1; }));
  return n <= 1;
}

function isGroupCompatibleWithSessionV2(group, sessionType) {
  const family = familyOfTypeV2(sessionType);
  if (family === "Full Body") return true;
  const upperGroups = new Set(["Pecho", "Espalda", "Hombro", "Bíceps", "Tríceps"]);
  const lowerGroups = new Set(["Pierna anterior", "Pierna posterior/glúteo", "Gemelos", "Abdomen"]);
  if (family === "Upper") return upperGroups.has(group);
  if (family === "Lower") return lowerGroups.has(group);
  return true;
}

function dayTotalSetsV2(day) {
  return (day.exercises || []).reduce((s, e) => s + (Number(e.sets) || 0), 0);
}

/* ----------------------------------------------------------------------------
 * 11. MAPA ANATÓMICO Y COBERTURA REGIONAL
 * Anatomía (región), patrón de movimiento y evidencia van por separado:
 * - portion: región anatómica principal del ejercicio (no una estrategia).
 * - pattern: patrón de movimiento.
 * - PATTERN_REGIONS_V2: qué regiones recibe cada patrón (principal = 1 serie; secundaria = fracción estimada).
 * Las fracciones son estimaciones transparentes (perSession2026 advierte que 0,5 no es una
 * equivalencia fisiológica demostrada); por eso el informe separa series directas de indirectas.
 * Niveles de certeza:
 *   A = hipertrofia regional medida (resonancia o ecografía) según el ejercicio.
 *   B = biomecánica, activación (EMG) o consenso práctico; no hay dosis regional demostrada.
 *   C = región que basta con cubrir de forma indirecta (agarre, estabilización, sinergistas).
 * No se inventan dosis por porción: la meta es cobertura suficiente (≥2 series efectivas por región A/B
 * a la semana, 1 en descarga) con la menor redundancia posible; el volumen total lo define el grupo.
 * ---------------------------------------------------------------------------- */

const ANATOMY_REGIONS_V2 = {
  pectoral_clavicular: { label: "Pectoral clavicular (superior)", group: "Pecho", tier: "A", evidencia: ["inclineBench2020", "pecDeck2025"], certeza: "Hipertrofia regional medida (press inclinado y aperturas)." },
  pectoral_esternocostal: { label: "Pectoral esternocostal (medio e inferior)", group: "Pecho", tier: "A", evidencia: ["inclineBench2020", "pecDeck2025"], certeza: "Hipertrofia regional medida (press plano y aperturas)." },
  dorsal_ancho: { label: "Dorsal ancho", group: "Espalda", tier: "B", evidencia: ["acsm2026", "variation2022"], certeza: "Consenso práctico: tracción vertical y horizontal; sin dosis regional demostrada." },
  espalda_media: { label: "Espalda media (romboides, trapecio medio)", group: "Espalda", tier: "B", evidencia: ["acsm2026", "variation2022"], certeza: "Consenso práctico: tracción horizontal (remos)." },
  lumbares: { label: "Erectores espinales (lumbares)", group: "Espalda", tier: "C", evidencia: ["singleMultiJoint2017"], certeza: "Biomecánica: bisagra de cadera y extensión lumbar; los lumbares pueden beneficiarse de trabajo específico." },
  deltoide_anterior: { label: "Deltoides anterior", group: "Hombro", tier: "C", evidencia: ["deltoidEmg2020"], certeza: "Activación (EMG): los presses de pecho y hombro lo trabajan de forma importante." },
  deltoide_lateral: { label: "Deltoides lateral", group: "Hombro", tier: "B", evidencia: ["deltoidEmg2020"], certeza: "Activación (EMG): la elevación lateral es el estímulo más directo; los presses lo activan poco." },
  deltoide_posterior: { label: "Deltoides posterior", group: "Hombro", tier: "B", evidencia: ["deltoidEmg2020"], certeza: "Activación (EMG): pájaros, face pull y remos." },
  trapecio_superior: { label: "Trapecio superior", group: "Hombro", tier: "C", evidencia: ["deltoidEmg2020"], certeza: "Biomecánica: encogimientos, press vertical y bisagra lo trabajan." },
  biceps_braquial: { label: "Bíceps braquial", group: "Bíceps", tier: "A", evidencia: ["elbowFlexors2026", "singleMultiJoint2017"], certeza: "Hipertrofia medida: el curl inclinado lo favoreció frente al predicador." },
  braquial: { label: "Braquial", group: "Bíceps", tier: "A", evidencia: ["elbowFlexors2026"], certeza: "Hipertrofia medida: el curl predicador lo favoreció frente al inclinado." },
  braquiorradial: { label: "Braquiorradial", group: "Bíceps", tier: "B", evidencia: ["elbowFlexors2026"], certeza: "Hipertrofia medida con predicador; curl martillo por biomecánica." },
  antebrazo: { label: "Antebrazo (flexores y extensores de muñeca, agarre)", group: "Bíceps", tier: "C", evidencia: ["singleMultiJoint2017"], certeza: "Biomecánica: el agarre en tracciones, bisagras y curls lo trabaja." },
  triceps_cabeza_larga: { label: "Tríceps cabeza larga", group: "Tríceps", tier: "A", evidencia: ["tricepsOverhead2023"], certeza: "Hipertrofia medida: la extensión sobre la cabeza la favoreció." },
  triceps_lateral_medial: { label: "Tríceps cabezas lateral y medial", group: "Tríceps", tier: "A", evidencia: ["tricepsOverhead2023", "singleMultiJoint2017"], certeza: "Hipertrofia medida; los presses también las trabajan." },
  cuadriceps_vastos: { label: "Cuádriceps: vastos", group: "Pierna anterior", tier: "A", evidencia: ["quadSquatLE2026", "squatDepth2019"], certeza: "Hipertrofia medida: la sentadilla favoreció el vasto lateral distal." },
  recto_femoral: { label: "Cuádriceps: recto femoral", group: "Pierna anterior", tier: "A", evidencia: ["rectusFemoris2021", "quadSquatLE2026"], certeza: "Hipertrofia medida: la extensión de rodilla lo hizo crecer más que la sentadilla." },
  aductores: { label: "Aductores", group: "Pierna anterior", tier: "B", evidencia: ["squatDepth2019"], certeza: "Hipertrofia medida con sentadilla profunda; aducción directa por biomecánica." },
  isquios_flexion_rodilla: { label: "Isquiosurales: flexión de rodilla", group: "Pierna posterior/glúteo", tier: "A", evidencia: ["hamstringsLength2021"], certeza: "Hipertrofia medida: el curl sentado superó al acostado." },
  isquios_extension_cadera: { label: "Isquiosurales: extensión de cadera", group: "Pierna posterior/glúteo", tier: "B", evidencia: ["variation2022"], certeza: "Biomecánica: bisagra de cadera (peso muerto rumano)." },
  gluteo_mayor: { label: "Glúteo mayor", group: "Pierna posterior/glúteo", tier: "A", evidencia: ["gluteHipThrust2023", "gluteRegional2026", "squatDepth2019"], certeza: "Hipertrofia medida: sentadilla, hip thrust y extensión de cadera." },
  gluteo_medio_menor: { label: "Glúteo medio y menor", group: "Pierna posterior/glúteo", tier: "A", evidencia: ["gluteRegional2026"], certeza: "Hipertrofia medida: la abducción los trabajó; la extensión de cadera no." },
  gastrocnemio: { label: "Gastrocnemio", group: "Gemelos", tier: "A", evidencia: ["calvesLength2023"], certeza: "Hipertrofia medida: de pie (rodilla extendida) superó a sentado." },
  soleo: { label: "Sóleo", group: "Gemelos", tier: "B", evidencia: ["calvesLength2023"], certeza: "Biomecánica: con rodilla flexionada el sóleo hace la mayor parte del trabajo." },
  abdomen_flexion: { label: "Abdomen: flexión (recto abdominal)", group: "Abdomen", tier: "B", evidencia: ["acsm2026"], certeza: "Biomecánica; no hay cuotas demostradas para abdomen superior e inferior." },
  abdomen_antiextension: { label: "Abdomen: anti-extensión", group: "Abdomen", tier: "B", evidencia: ["acsm2026"], certeza: "Biomecánica (plancha, dead bug)." },
  oblicuos_antirrotacion: { label: "Oblicuos: anti-rotación", group: "Abdomen", tier: "B", evidencia: ["acsm2026"], certeza: "Biomecánica (Pallof press)." }
};

/** Etiquetas antiguas de porción (estrategias) → región anatómica. Mantiene compatibles los respaldos guardados. */
const LEGACY_PORTION_MAP_V2 = {
  pectoral_medio: "pectoral_esternocostal",
  pectoral_superior: "pectoral_clavicular",
  pectoral_aislado: "pectoral_esternocostal",
  cuadriceps_unilateral: "cuadriceps_vastos",
  isquios_longitud_larga: "isquios_flexion_rodilla",
  isquios_rodilla: "isquios_flexion_rodilla",
  isquios_gluteo_cadera: "isquios_extension_cadera",
  gluteo_aislado: "gluteo_mayor",
  gluteo_medio_abductores: "gluteo_medio_menor",
  dorsal_vertical: "dorsal_ancho",
  dorsal_aislado: "dorsal_ancho",
  biceps_general: "biceps_braquial",
  biceps_cabeza_larga: "biceps_braquial",
  braquial_braquiorradial: "braquial",
  triceps_compuesto: "triceps_lateral_medial",
  gastrocnemio_soleo: "gastrocnemio",
  recto_abdominal: "abdomen_flexion",
  core_anterior: "abdomen_antiextension",
  oblicuos_estabilidad: "oblicuos_antirrotacion"
};

function normalizePortionV2(portion) {
  return LEGACY_PORTION_MAP_V2[portion] || portion || "general";
}

/** Regiones por patrón: principal (serie completa) y secundarias (fracción estimada). */
const PATTERN_REGIONS_V2 = {
  horizontal_push: { primary: ["pectoral_esternocostal"], secondary: [["pectoral_clavicular", 0.5], ["deltoide_anterior", 0.5], ["triceps_lateral_medial", 0.5]] },
  incline_push: { primary: ["pectoral_clavicular"], secondary: [["pectoral_esternocostal", 0.5], ["deltoide_anterior", 0.5], ["triceps_lateral_medial", 0.5]] },
  // pecDeck2025: las aperturas hicieron crecer por igual la porción clavicular y la esternocostal.
  horizontal_adduction: { primary: ["pectoral_esternocostal", "pectoral_clavicular"], secondary: [["deltoide_anterior", 0.25]] },
  vertical_pull: { primary: ["dorsal_ancho"], secondary: [["espalda_media", 0.5], ["biceps_braquial", 0.5], ["braquial", 0.5], ["braquiorradial", 0.25], ["antebrazo", 0.5]] },
  horizontal_pull: { primary: ["espalda_media"], secondary: [["dorsal_ancho", 0.5], ["deltoide_posterior", 0.5], ["biceps_braquial", 0.5], ["braquial", 0.5], ["braquiorradial", 0.25], ["antebrazo", 0.5]] },
  shoulder_extension: { primary: ["dorsal_ancho"], secondary: [["triceps_cabeza_larga", 0.5]] },
  back_extension: { primary: ["lumbares"], secondary: [["gluteo_mayor", 0.5], ["isquios_extension_cadera", 0.5]] },
  vertical_push: { primary: ["deltoide_anterior"], secondary: [["deltoide_lateral", 0.5], ["triceps_lateral_medial", 0.5], ["trapecio_superior", 0.5]] },
  lateral_raise: { primary: ["deltoide_lateral"], secondary: [["trapecio_superior", 0.25]] },
  rear_delt: { primary: ["deltoide_posterior"], secondary: [["espalda_media", 0.5]] },
  front_raise: { primary: ["deltoide_anterior"], secondary: [] },
  shrug: { primary: ["trapecio_superior"], secondary: [["antebrazo", 0.5]] },
  elbow_flexion_neutral: { primary: ["biceps_braquial", "braquial"], secondary: [["braquiorradial", 0.5], ["antebrazo", 0.25]] },
  elbow_flexion_stretched: { primary: ["biceps_braquial"], secondary: [["braquial", 0.5], ["braquiorradial", 0.5], ["antebrazo", 0.25]] },
  // elbowFlexors2026: el predicador favoreció braquial y braquiorradial (el bíceps también creció).
  elbow_flexion_preacher: { primary: ["braquial", "braquiorradial"], secondary: [["biceps_braquial", 0.5], ["antebrazo", 0.25]] },
  elbow_flexion_brachialis: { primary: ["braquial", "braquiorradial"], secondary: [["biceps_braquial", 0.5], ["antebrazo", 0.5]] },
  elbow_extension_neutral: { primary: ["triceps_lateral_medial"], secondary: [["triceps_cabeza_larga", 0.5]] },
  // tricepsOverhead2023: sobre la cabeza creció más la cabeza larga y también las otras cabezas.
  elbow_extension_overhead: { primary: ["triceps_cabeza_larga", "triceps_lateral_medial"], secondary: [] },
  triceps_push: { primary: ["triceps_lateral_medial"], secondary: [["pectoral_esternocostal", 0.5], ["deltoide_anterior", 0.5]] },
  knee_dominant_bilateral: { primary: ["cuadriceps_vastos"], secondary: [["gluteo_mayor", 0.5], ["aductores", 0.5], ["recto_femoral", 0.25]] },
  knee_dominant_unilateral: { primary: ["cuadriceps_vastos"], secondary: [["gluteo_mayor", 0.5], ["aductores", 0.5], ["gluteo_medio_menor", 0.25], ["recto_femoral", 0.25]] },
  // quadSquatLE2026: la extensión de rodilla creció más el recto femoral y también el vasto lateral.
  knee_extension: { primary: ["recto_femoral", "cuadriceps_vastos"], secondary: [] },
  hip_adduction: { primary: ["aductores"], secondary: [] },
  knee_flexion_seated: { primary: ["isquios_flexion_rodilla"], secondary: [] },
  knee_flexion_prone: { primary: ["isquios_flexion_rodilla"], secondary: [] },
  hip_hinge: { primary: ["isquios_extension_cadera"], secondary: [["gluteo_mayor", 0.5], ["aductores", 0.5], ["lumbares", 0.5], ["antebrazo", 0.5], ["trapecio_superior", 0.25]] },
  hip_extension_bridge: { primary: ["gluteo_mayor"], secondary: [["isquios_extension_cadera", 0.25]] },
  // gluteRegional2026: la extensión de cadera creció sobre todo el glúteo mayor; la abducción, glúteo medio/menor y la parte proximal del mayor.
  hip_extension_iso: { primary: ["gluteo_mayor"], secondary: [["isquios_extension_cadera", 0.25]] },
  hip_abduction: { primary: ["gluteo_medio_menor"], secondary: [["gluteo_mayor", 0.5]] },
  calf_straight_knee: { primary: ["gastrocnemio"], secondary: [["soleo", 0.5]] },
  calf_bent_knee: { primary: ["soleo"], secondary: [] },
  core_flexion: { primary: ["abdomen_flexion"], secondary: [] },
  core_anti_extension: { primary: ["abdomen_antiextension"], secondary: [["abdomen_flexion", 0.25]] },
  core_anti_rotation: { primary: ["oblicuos_antirrotacion"], secondary: [["abdomen_antiextension", 0.25]] }
};

/** Patrones equivalentes para detectar redundancia (mismo estímulo con otro nombre). */
const PATTERN_FAMILY_V2 = {
  knee_flexion_seated: "knee_flexion",
  knee_flexion_prone: "knee_flexion",
  hip_extension_bridge: "hip_extension_glute",
  hip_extension_iso: "hip_extension_glute"
};

function patternFamilyV2(pattern) {
  return PATTERN_FAMILY_V2[pattern] || pattern || "general";
}

function exerciseRegionsV2(e) {
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const pattern = meta?.pattern || e.pattern || "general";
  const map = PATTERN_REGIONS_V2[pattern];
  if (map) return { primary: map.primary.slice(), secondary: map.secondary.map(([r, f]) => [r, f]) };
  const portion = normalizePortionV2(meta?.portion || e.portion);
  return { primary: ANATOMY_REGIONS_V2[portion] ? [portion] : [], secondary: [] };
}

/** Series por región a la semana: directas (región principal) e indirectas (fracción estimada). */
function calculateRegionCoverageV2(plan) {
  const out = {};
  Object.keys(ANATOMY_REGIONS_V2).forEach(r => { out[r] = { direct: 0, indirect: 0, effective: 0, exercises: [], days: [] }; });
  (plan || []).forEach((day, dIdx) => (day.exercises || []).forEach(e => {
    const sets = Math.max(0, Number(e.sets) || 0);
    if (!sets) return;
    const { primary, secondary } = exerciseRegionsV2(e);
    primary.forEach(r => {
      if (!out[r]) return;
      out[r].direct += sets;
      if (!out[r].exercises.includes(e.name)) out[r].exercises.push(e.name);
      if (!out[r].days.includes(dIdx)) out[r].days.push(dIdx);
    });
    secondary.forEach(([r, f]) => { if (out[r]) out[r].indirect += sets * f; });
  }));
  Object.values(out).forEach(v => { v.indirect = Math.round(v.indirect * 100) / 100; v.effective = v.direct + v.indirect; });
  return out;
}

function regionsOfGroupV2(group) {
  return Object.entries(ANATOMY_REGIONS_V2).filter(([, r]) => r.group === group).map(([k]) => k);
}

const REGION_TIER_WEIGHT_V2 = { A: 3, B: 2, C: 0 };

/** Mínimo de cobertura semanal por región (no es una dosis óptima: es "que no quede fuera"). */
function regionMinimumV2(region, isDeload) {
  const tier = ANATOMY_REGIONS_V2[region]?.tier;
  if (tier === "C") return 1;
  return isDeload ? 1 : 2;
}

/**
 * Informe de cumplimiento por grupo y región. Explica el volumen objetivo, cuánto es directo e indirecto,
 * qué ejercicios lo aportan, con qué evidencia y certeza, y qué falta (y por qué).
 */
function buildCoverageReportV2(plan, options = {}) {
  const goal = options.goal || "Ganar masa muscular";
  const level = options.level || "Intermedio";
  const weekIndex = Number(options.weekIndex || 0);
  const focus = options.focus || "general";
  const profile = options.profile || {};
  const phase = periodizationForWeekV2(goal, weekIndex);
  const isDeload = phase.volumeFactor < 0.8 || weekIndex === 5;
  const eff = calculateEffectiveWeeklySetsV2(plan);
  const regions = calculateRegionCoverageV2(plan);
  const groups = ["Pecho", "Espalda", "Hombro", "Bíceps", "Tríceps", "Pierna anterior", "Pierna posterior/glúteo", "Gemelos", "Abdomen"];
  const timeLimited = profile.time === "30 min" || (plan || []).length <= 2;
  const report = { weekIndex, isDeload, goal, level, groups: [], uncovered: [], warnings: [], timeLimited };
  groups.forEach(group => {
    const band = volumeBandForGoalV2(goal, group);
    if (!band[1]) return;
    let target = nonlinearVolumeTargetV2(band, level, phase.volumeFactor);
    if (matchesFocusGroupV2(group, focus)) target = Math.min(band[1], target + 2);
    if (group === "Abdomen") target = band[0];
    if (isDeload) target = Math.max(2, Math.round(target * 0.6));
    const direct = eff.direct[group] || 0;
    const effective = Math.round((eff.effective[group] || 0) * 10) / 10;
    const ceiling = isDeload ? Math.ceil(target * 1.25) : band[1] + (matchesFocusGroupV2(group, focus) ? 2 : 0);
    // corto: bajo el mínimo de la banda; cerca del objetivo: dentro de la banda pero bajo el objetivo del nivel.
    // En descarga el objetivo es aproximado (bajar ~40-60 %, deload2024): se acepta 1 serie menos.
    const floor = isDeload ? Math.max(2, target - 1) : Math.min(band[0], target);
    let status = effective < floor - 0.5 ? "corto" : effective < target - 0.5 ? "cerca del objetivo" : effective > ceiling + 0.5 ? "alto" : "en rango";
    if (status === "alto") {
      // Si cada ejercicio directo ya está en su mínimo, el exceso viene de cubrir todas las regiones del músculo
      // (más el trabajo indirecto de los multiarticulares): no es volumen que se pueda recortar sin dejar una región fuera.
      const own = (plan || []).flatMap(d => (d.exercises || []).filter(e => e.group === group));
      const smallGroup = ["Bíceps", "Tríceps", "Gemelos"].includes(group);
      const minDirect = smallGroup && profile.time !== "30 min" ? Math.min(target, isDeload ? 2 : Math.max(3, Math.round(band[0] / 2))) : 0;
      const atMinimum = own.every(e => (Number(e.sets) || 0) <= minSetsForExerciseV2(e, isDeload)) || direct <= minDirect;
      if (!own.length) status = "sobre rango por trabajo indirecto";
      else if (atMinimum) status = "sobre rango por regiones";
    }
    const regionRows = regionsOfGroupV2(group).map(key => {
      const info = ANATOMY_REGIONS_V2[key];
      const c = regions[key];
      const min = regionMinimumV2(key, isDeload);
      const st = c.direct >= min ? "directa" : c.effective >= min ? "indirecta" : c.effective > 0 ? "baja" : "sin cobertura";
      const row = { key, label: info.label, tier: info.tier, certeza: info.certeza, evidencia: info.evidencia, direct: c.direct, indirect: c.indirect, effective: Math.round(c.effective * 10) / 10, exercises: c.exercises, status: st };
      const needsDirect = info.tier === "A" && direct > 0;
      const needsAny = info.tier !== "C" && (direct > 0 || group === "Abdomen");
      if ((needsDirect && st !== "directa") || (needsAny && (st === "baja" || st === "sin cobertura"))) {
        report.uncovered.push({ group, region: key, label: info.label, tier: info.tier, status: st, reason: timeLimited ? "tiempo" : "espacio" });
      }
      return row;
    });
    if (status === "cerca del objetivo") report.warnings.push({ type: "volumen-cerca", group, text: `${group}: ${effective} de ${target} series efectivas (dentro del rango ${band[0]}-${band[1]}); ${timeLimited ? "el tiempo no alcanzó para el objetivo completo" : "el espacio se usó para cubrir otras regiones"}.` });
    if (status === "corto") report.warnings.push({ type: "volumen", group, text: `${group}: ${effective} de ${target} series efectivas; ${timeLimited ? "el tiempo disponible no alcanza para completarlo" : "no cupo en las sesiones"}.` });
    if (status === "alto") report.warnings.push({ type: "volumen-alto", group, text: `${group}: ${effective} series efectivas, sobre el rango (${band[0]}-${ceiling}); buena parte llega de forma indirecta.` });
    if (status === "sobre rango por trabajo indirecto") report.warnings.push({ type: "volumen-indirecto", group, text: `${group}: ${effective} series efectivas sin ejercicio directo; todo llega de los multiarticulares (no hay nada que recortar).` });
    if (status === "sobre rango por regiones") report.warnings.push({ type: "volumen-regional", group, text: `${group}: ${effective} series efectivas (rango ${band[0]}-${ceiling}). Cada ejercicio ya está en su mínimo; el extra viene de cubrir todas sus regiones y del trabajo indirecto.` });
    report.groups.push({ group, band, target, ceiling, direct, indirect: Math.round((effective - direct) * 10) / 10, effective, status, regions: regionRows });
  });
  (plan || []).forEach((day, dIdx) => {
    groups.forEach(group => {
      const frac = dayGroupFractionalSetsV2(day, group);
      if (frac > PER_SESSION_MUSCLE_CAP_V2 + 0.5) report.warnings.push({ type: "sesion", group, day: dIdx, text: `${day.title}: ${Math.round(frac * 10) / 10} series de ${group} en una sesión (sobre ~${PER_SESSION_MUSCLE_CAP_V2}); no había otro día compatible.` });
    });
    (day.exercises || []).forEach(e => {
      if (e.capRelaxed) report.warnings.push({ type: "series", group: e.group, day: dIdx, text: `${day.title}: ${e.name} con ${e.sets} series porque no quedaba espacio para otra variante.` });
    });
  });
  return report;
}

function distributeWeeklySetsV2(plan, goal, level = "Intermedio", readinessFactor = 1, context = {}) {
  const profile = context.profile || {};
  const focus = context.focus || "general";
  const weekIndex = Number(context.weekIndex || 0);
  const daysCount = Math.max(1, (plan || []).length);
  const isDeload = Number(readinessFactor) < 0.8 || weekIndex === 5;
  const maxBaseEx = maxExercisesForTimeV2(profile.time);
  // Con 2-3 series por ejercicio caben más variantes en el mismo tiempo de sesión.
  const maxExpandedEx = Math.max(maxBaseEx, Math.floor(maxSessionSetsForTimeV2(profile.time) / 2.75));
  const maxSessionSets = maxSessionSetsForTimeV2(profile.time);
  const timeLimited = profile.time === "30 min";
  // Mínimo de ejercicios por sesión al retirar redundancias (en casa se mantienen 4 para que la sesión sea completa).
  const minDayExercises = profile.place === "Casa" ? 4 : 3;
  // Superar el rango habitual (+1 serie) es el último recurso: nunca en principiantes, descarga ni sesiones de 30 min.
  const allowCapRelax = !isDeload && !timeLimited && level !== "Principiante";
  // Hacer espacio para una región sin estímulo solo cuando el tiempo de la semana lo permite.
  const allowTrimV2 = !timeLimited && daysCount >= 3;
  const painZone = String(profile?.painZone || "Ninguna");
  const shouldSubstitutePain = painZone !== "Ninguna" && Number(profile?.painLevel || 0) >= 4;
  const capOf = e => maxSetsForExerciseV2(e, goal, level, daysCount, isDeload);
  const minOf = e => minSetsForExerciseV2(e, isDeload);
  const regionMin = r => regionMinimumV2(r, isDeload);

  const usedWeekNames = new Set();
  plan.forEach(day => (day.exercises || []).forEach(e => usedWeekNames.add(e.group + "::" + e.name)));

  // Etiquetas de región actualizadas (respaldo antiguo o biblioteca nueva)
  plan.forEach(day => (day.exercises || []).forEach(e => {
    const meta = resolveLibraryExerciseV2(e.group, e.name);
    if (meta) { e.pattern = meta.pattern; e.portion = meta.portion; }
    else e.portion = normalizePortionV2(e.portion);
  }));

  // Paso 0: series dentro del rango preferente del ejercicio
  plan.forEach(day => (day.exercises || []).forEach(e => {
    e.sets = Math.max(minOf(e), Math.min(capOf(e), Number(e.sets) || 3));
    delete e.capRelaxed;
  }));

  const SMALL_GROUPS_V2 = new Set(["Bíceps", "Tríceps", "Gemelos"]);
  const targetFor = group => {
    const band = volumeBandForGoalV2(goal, group);
    if (!band[1]) return null;
    let target = nonlinearVolumeTargetV2(band, level, readinessFactor);
    if (matchesFocusGroupV2(group, focus)) target = Math.min(band[1], target + 2);
    // Abdomen: recibe mucho trabajo indirecto de los multiarticulares; basta el extremo bajo de la banda.
    if (group === "Abdomen") target = band[0];
    if (isDeload) target = Math.max(2, Math.round(target * 0.6));
    // Con poco tiempo (30 min) se priorizan multiarticulares: el trabajo indirecto cubre los brazos (timeEfficient2021, singleMultiJoint2017).
    const minDirect = SMALL_GROUPS_V2.has(group) && !timeLimited ? Math.min(target, isDeload ? 2 : Math.max(3, Math.round(band[0] / 2))) : 0;
    // Techo: banda superior (+2 si es el énfasis). Se mide en series EFECTIVAS (directas + indirectas).
    const ceiling = isDeload ? Math.ceil(target * 1.25) : band[1] + (matchesFocusGroupV2(group, focus) ? 2 : 0);
    return { band, target, minDirect, ceiling };
  };
  const groupEntries = group => {
    const list = [];
    plan.forEach((day, dIdx) => (day.exercises || []).forEach(ex => { if (ex.group === group) list.push({ ex, day, dIdx }); }));
    return list;
  };
  const allGroups = () => {
    const gs = new Set();
    plan.forEach(day => (day.exercises || []).forEach(e => gs.add(e.group)));
    ["Pecho", "Espalda", "Pierna anterior", "Pierna posterior/glúteo", "Hombro", "Bíceps", "Tríceps", "Gemelos"].forEach(g => {
      if (plan.some(day => isGroupCompatibleWithSessionV2(g, day.title))) gs.add(g);
    });
    return [...gs].filter(g => targetFor(g));
  };
  /** Una región principal del ejercicio que quedaría sin su mínimo si el ejercicio se retira o baja. */
  const coversRegionAlone = (ex, setsAfter = 0) => {
    const cov = calculateRegionCoverageV2(plan);
    const { primary } = exerciseRegionsV2(ex);
    const sets = Number(ex.sets) || 0;
    return primary.some(r => {
      const tier = ANATOMY_REGIONS_V2[r]?.tier;
      if (!tier || tier === "C") return false;
      const directAfter = cov[r].direct - sets + setsAfter;
      return cov[r].direct >= regionMin(r) && directAfter < regionMin(r);
    });
  };
  const dayRoomFor = (day, group, addSets) =>
    dayTotalSetsV2(day) + addSets <= maxSessionSets &&
    dayGroupFractionalSetsV2(day, group) + addSets <= PER_SESSION_MUSCLE_CAP_V2;
  const newExerciseFrom = (candidate, day) => {
    const ex = makeExerciseFromLibraryV2(candidate, { goal, level, weekIndex });
    hydrateExerciseV2(ex, { goal, level, weekIndex });
    ex.sets = MIN_SETS_PER_EXERCISE_V2;
    ex.loadLevel = periodizationForWeekV2(goal, weekIndex).loadLevel;
    ex.weekIndex = weekIndex;
    ex.planGoal = goal;
    ex.planLevel = level;
    ex.variantBlock = 1;
    ex.sourceVariant = day.exercises?.[0]?.sourceVariant || day.title;
    ex.expandedComplementary = true;
    ex.restrictionNote = exerciseRestrictionNoteV2(ex, profile);
    return ex;
  };
  /** Candidatos del grupo que cubren una región, compatibles con el perfil y sin repetir estímulo en ese día. */
  const candidatesFor = (group, day, wantRegion = null) => {
    const usedDayNames = new Set((day.exercises || []).map(x => x.group + "::" + x.name));
    const usedDayFam = new Set((day.exercises || []).map(x => x.group + "::" + patternFamilyV2(x.pattern)));
    return (EXERCISE_LIBRARY_V2[group] || []).filter(c => {
      if (usedDayNames.has(c.group + "::" + c.name)) return false;
      if (usedDayFam.has(c.group + "::" + patternFamilyV2(c.pattern))) return false;
      if (!isExerciseCompatibleV2(c, profile)) return false;
      if (shouldSubstitutePain && exerciseRestrictionNoteV2(c, profile)) return false;
      if (c.mechanics === "cardio" || c.pattern === "general") return false;
      if (wantRegion && !exerciseRegionsV2(c).primary.includes(wantRegion)) return false;
      return true;
    }).sort((a, b) => {
      // Preferir lo no usado en la semana (variedad planificada) y, en igualdad, el orden de la biblioteca.
      const ua = usedWeekNames.has(a.group + "::" + a.name) ? 1 : 0, ub = usedWeekNames.has(b.group + "::" + b.name) ? 1 : 0;
      return ua - ub;
    });
  };

  // Paso 1: consolidar redundancias. Dos ejercicios del mismo grupo con el mismo patrón (o familia de patrón)
  // repiten el estímulo: se conserva uno y se le pasan las series (variation2022: la variación aleatoria o
  // redundante no suma). El volumen que no quepa lo vuelve a completar el Paso 4 con una región distinta.
  allGroups().forEach(group => {
    let guard = 0;
    while (guard++ < 20) {
      const entries = groupEntries(group);
      const byFam = {};
      entries.forEach(it => { const f = patternFamilyV2(it.ex.pattern); (byFam[f] = byFam[f] || []).push(it); });
      const dupFam = Object.values(byFam).find(list => list.length > 1);
      if (!dupFam) break;
      // Retirar el de menos series en el día con más ejercicios; nunca dejar un día con menos de 3 ejercicios (4 en casa).
      const removable = dupFam
        .filter(it => (it.day.exercises || []).length > minDayExercises)
        .sort((a, b) => (Number(a.ex.sets) || 0) - (Number(b.ex.sets) || 0) || (b.day.exercises.length - a.day.exercises.length));
      if (!removable.length) {
        // Sin poder retirar: intentar cambiar el duplicado por una región sin cubrir del mismo grupo.
        const cov = calculateRegionCoverageV2(plan);
        const missing = regionsOfGroupV2(group)
          .filter(r => ANATOMY_REGIONS_V2[r].tier !== "C" && cov[r].direct < regionMin(r))
          .sort((a, b) => REGION_TIER_WEIGHT_V2[ANATOMY_REGIONS_V2[b].tier] - REGION_TIER_WEIGHT_V2[ANATOMY_REGIONS_V2[a].tier]);
        let swapped = false;
        for (const it of dupFam.slice(1)) {
          for (const r of missing) {
            const cand = candidatesFor(group, it.day, r)[0];
            if (!cand) continue;
            const ex = newExerciseFrom(cand, it.day);
            ex.sets = Math.max(minOf(ex), Math.min(capOf(ex), Number(it.ex.sets) || 2));
            it.day.exercises[it.day.exercises.indexOf(it.ex)] = ex;
            usedWeekNames.add(ex.group + "::" + ex.name);
            swapped = true;
            break;
          }
          if (swapped) break;
        }
        if (!swapped) break;
        continue;
      }
      const drop = removable[0];
      const keepers = dupFam.filter(it => it !== drop);
      let toMove = Number(drop.ex.sets) || 0;
      drop.day.exercises.splice(drop.day.exercises.indexOf(drop.ex), 1);
      keepers.sort((a, b) => (Number(a.ex.sets) || 0) - (Number(b.ex.sets) || 0));
      for (const k of keepers) {
        while (toMove > 0 && (Number(k.ex.sets) || 0) < capOf(k.ex) && dayRoomFor(k.day, group, 1)) { k.ex.sets += 1; toMove -= 1; }
      }
    }
  });

  // Paso 2: techo de volumen EFECTIVO. Si el trabajo indirecto ya llena el grupo (p. ej. hombro con muchos
  // presses y remos), se bajan series directas sin dejar ninguna región principal bajo su mínimo.
  const enforceEffectiveCeiling = () => { allGroups().forEach(group => {
    const t = targetFor(group);
    let guard = 0;
    while (guard++ < 40) {
      const eff = calculateEffectiveWeeklySetsV2(plan);
      const effective = eff.effective[group] || 0;
      if (effective <= t.ceiling) break;
      const entries = groupEntries(group)
        .filter(it => (Number(it.ex.sets) || 0) > minOf(it.ex))
        .filter(it => (eff.direct[group] || 0) - 1 >= t.minDirect)
        .filter(it => !coversRegionAlone(it.ex, (Number(it.ex.sets) || 0) - 1))
        .sort((a, b) => (Number(b.ex.sets) || 0) - (Number(a.ex.sets) || 0) || ((a.ex.mechanics === "multiarticular" ? 1 : 0) - (b.ex.mechanics === "multiarticular" ? 1 : 0)));
      if (entries.length) { entries[0].ex.sets -= 1; continue; }
      // Todo en el mínimo: retirar un ejercicio cuya región ya está cubierta por otro (si el día lo permite).
      const removable = groupEntries(group)
        .filter(it => (it.day.exercises || []).length > minDayExercises)
        .filter(it => effective - (Number(it.ex.sets) || 0) >= t.target)
        .filter(it => (eff.direct[group] || 0) - (Number(it.ex.sets) || 0) >= t.minDirect)
        .filter(it => !coversRegionAlone(it.ex, 0));
      if (!removable.length) break;
      const r = removable[0];
      r.day.exercises.splice(r.day.exercises.indexOf(r.ex), 1);
    }
  }); };
  enforceEffectiveCeiling();

  // Paso 3: cobertura regional. Cada región con evidencia (A: hipertrofia regional medida; B: biomecánica,
  // EMG o consenso) de un grupo entrenado debe recibir su mínimo. Se agrega una variante que la cubra o se
  // cambia un ejercicio cuya región ya esté cubierta. Con 30 min solo se buscan las regiones A.
  const coverRegion = (group, region) => {
    const tier = ANATOMY_REGIONS_V2[region].tier;
    const days = plan.filter(day => isGroupCompatibleWithSessionV2(group, day.title))
      .sort((a, b) => (a.exercises || []).length - (b.exercises || []).length || dayTotalSetsV2(a) - dayTotalSetsV2(b));
    // a) agregar en un día con espacio
    for (const day of days) {
      if ((day.exercises || []).length >= maxExpandedEx || !dayRoomFor(day, group, MIN_SETS_PER_EXERCISE_V2)) continue;
      const cand = candidatesFor(group, day, region)[0];
      if (!cand) continue;
      const ex = newExerciseFrom(cand, day);
      ex.sets = Math.max(minOf(ex), Math.min(capOf(ex), regionMin(region)));
      ex.coverageAdded = region;
      day.exercises.push(ex);
      usedWeekNames.add(ex.group + "::" + ex.name);
      return true;
    }
    // b) cambiar un ejercicio del mismo grupo cuya región principal ya está cubierta por otro
    for (const day of days) {
      const own = (day.exercises || []).filter(e => e.group === group && !coversRegionAlone(e, 0));
      for (const victim of own) {
        const cand = candidatesFor(group, day, region)[0];
        if (!cand) continue;
        const ex = newExerciseFrom(cand, day);
        ex.sets = Math.max(minOf(ex), Math.min(capOf(ex), Number(victim.sets) || 2));
        ex.coverageAdded = region;
        day.exercises[day.exercises.indexOf(victim)] = ex;
        usedWeekNames.add(ex.group + "::" + ex.name);
        return true;
      }
    }
    // c) con un día lleno, cambiar un ejercicio de OTRO grupo que esté sobre su objetivo y no cubra solo una región
    if (tier === "A") {
      const eff = calculateEffectiveWeeklySetsV2(plan);
      for (const day of days) {
        const victims = (day.exercises || []).filter(e => {
          if (e.group === group || e.mechanics === "cardio") return false;
          const t = targetFor(e.group);
          if (!t) return false;
          return (eff.effective[e.group] || 0) - (Number(e.sets) || 0) >= t.target && !coversRegionAlone(e, 0);
        });
        for (const victim of victims) {
          const cand = candidatesFor(group, day, region)[0];
          if (!cand) continue;
          const ex = newExerciseFrom(cand, day);
          ex.sets = Math.max(minOf(ex), Math.min(capOf(ex), Number(victim.sets) || 2));
          ex.coverageAdded = region;
          day.exercises[day.exercises.indexOf(victim)] = ex;
          usedWeekNames.add(ex.group + "::" + ex.name);
          return true;
        }
      }
    }
    // d) músculo sin ningún trabajo directo (o región A sin cubrir) y el día no tiene espacio: se baja 1 serie a
    //    grupos que siguen sobre el mínimo de su banda, para que ningún músculo quede fuera (ACSM 2026: todos los
    //    grandes grupos; variation2022 / regionalVar2021: variar regiones). Si no se logra, se revierte.
    const groupHasDirect = groupEntries(group).length > 0;
    if (allowTrimV2 && (tier === "A" || !groupHasDirect)) {
      for (const day of days) {
        if ((day.exercises || []).length >= maxExpandedEx) continue;
        if (dayGroupFractionalSetsV2(day, group) + MIN_SETS_PER_EXERCISE_V2 > PER_SESSION_MUSCLE_CAP_V2) continue;
        const cand = candidatesFor(group, day, region)[0];
        if (!cand) continue;
        const snapshot = (day.exercises || []).map(e => [e, e.sets]);
        let guard = 0;
        while (!dayRoomFor(day, group, MIN_SETS_PER_EXERCISE_V2) && guard++ < 12) {
          const eff = calculateEffectiveWeeklySetsV2(plan);
          const donors = (day.exercises || []).filter(e => {
            if (e.group === group || e.mechanics === "cardio") return false;
            const t = targetFor(e.group);
            if (!t) return false;
            const floor = Math.min(t.band[0], t.target);
            return (Number(e.sets) || 0) > minOf(e) &&
              (eff.effective[e.group] || 0) - 1 >= floor &&
              (eff.direct[e.group] || 0) - 1 >= t.minDirect &&
              !coversRegionAlone(e, (Number(e.sets) || 0) - 1);
          }).sort((a, b) => {
            const ra = (eff.effective[a.group] || 0) / Math.max(1, targetFor(a.group).target);
            const rb = (eff.effective[b.group] || 0) / Math.max(1, targetFor(b.group).target);
            return rb - ra || (Number(b.sets) || 0) - (Number(a.sets) || 0);
          });
          if (!donors.length) break;
          donors[0].sets -= 1;
          donors[0].trimmedForCoverage = true;
        }
        if (!dayRoomFor(day, group, MIN_SETS_PER_EXERCISE_V2)) {
          snapshot.forEach(([e, sets]) => { e.sets = sets; delete e.trimmedForCoverage; });
          continue;
        }
        const ex = newExerciseFrom(cand, day);
        ex.sets = Math.max(minOf(ex), Math.min(capOf(ex), regionMin(region)));
        ex.coverageAdded = region;
        day.exercises.push(ex);
        usedWeekNames.add(ex.group + "::" + ex.name);
        return true;
      }
    }
    return false;
  };
  {
    const groupsTrained = allGroups().filter(g => groupEntries(g).length > 0 || g === "Abdomen");
    if (!groupsTrained.includes("Abdomen") && plan.some(day => isGroupCompatibleWithSessionV2("Abdomen", day.title))) groupsTrained.push("Abdomen");
    const tiers = timeLimited ? ["A"] : ["A", "B"];
    for (const tier of tiers) {
      for (const group of groupsTrained) {
        for (const region of regionsOfGroupV2(group)) {
          if (ANATOMY_REGIONS_V2[region].tier !== tier) continue;
          // Abdomen sin ejercicios: se agrega solo si hay tiempo (3+ días y más de 30 min).
          if (group === "Abdomen" && !groupEntries(group).length && (timeLimited || daysCount < 3)) continue;
          const cov = calculateRegionCoverageV2(plan)[region];
          const enough = tier === "A" ? cov.direct >= regionMin(region) : cov.effective >= regionMin(region);
          if (enough) continue;
          if (tier === "B" && group === "Abdomen" && daysCount < 3 && groupEntries(group).length >= 2) continue;
          coverRegion(group, region);
        }
      }
    }
  }

  // Paso 4: completar el volumen semanal objetivo de cada grupo.
  // Orden de decisión (la semana y el volumen mandan, no un número fijo):
  //   a1) subir a 3 series el ejercicio de la región menos cubierta;
  //   b1) agregar una variante que cubra una región del grupo con menos estímulo;
  //   a2) subir series hasta el techo preferente (4 multiarticulares, 3 aislamiento/core y principiantes);
  //   b2) agregar cualquier variante compatible (en otro día);
  //   c)  pasar series desde grupos sobrados;
  //   d)  último recurso: 1 serie sobre el techo preferente, solo si no cabe otra variante (se informa).
  const blocked = new Set();
  let guardFill = 0;
  while (guardFill++ < 240) {
    const eff = calculateEffectiveWeeklySetsV2(plan);
    let pick = null;
    for (const group of allGroups()) {
      if (blocked.has(group)) continue;
      const t = targetFor(group);
      const effective = eff.effective[group] || 0;
      const direct = eff.direct[group] || 0;
      if (effective >= t.ceiling) continue;
      let deficit = Math.max(t.target - effective, t.minDirect - direct);
      if (group === "Hombro" && direct >= 6) {
        // deltoidEmg2020: los presses y remos ya estimulan el deltoides; con 6 series directas basta la parte faltante.
        deficit = Math.min(deficit, Math.max(0, t.target - effective));
      }
      if (deficit < 1) continue;
      const rel = deficit / Math.max(1, t.target) + (matchesFocusGroupV2(group, focus) ? 0.25 : 0);
      if (!pick || rel > pick.rel) pick = { group, rel };
    }
    if (!pick) break;
    const group = pick.group;
    const entries = groupEntries(group);
    const regionCov = calculateRegionCoverageV2(plan);
    const exRegionScore = ex => {
      const { primary } = exerciseRegionsV2(ex);
      return primary.length ? Math.min(...primary.map(r => regionCov[r]?.effective ?? 0)) : 99;
    };
    // Kinoshita 2023 (calves): la rodilla flexionada nunca supera a la extendida.
    const calfTotal = pat => entries.filter(it => it.ex.pattern === pat).reduce((t, it) => t + (Number(it.ex.sets) || 0), 0);
    const bentAllowed = add => group !== "Gemelos" || calfTotal("calf_bent_knee") + add <= calfTotal("calf_straight_knee");
    const growTo = (limitFn, relaxed = false) => {
      const growable = entries
        .filter(it => (Number(it.ex.sets) || 0) < limitFn(it.ex))
        .filter(it => dayTotalSetsV2(it.day) < maxSessionSets)
        .filter(it => dayGroupFractionalSetsV2(it.day, group) + 1 <= PER_SESSION_MUSCLE_CAP_V2)
        .filter(it => it.ex.pattern !== "calf_bent_knee" || bentAllowed(1))
        .sort((x, y) => {
          const d = (Number(x.ex.sets) || 0) - (Number(y.ex.sets) || 0);
          if (d) return d;
          const r = exRegionScore(x.ex) - exRegionScore(y.ex);
          if (r) return r;
          const xm = x.ex.mechanics === "multiarticular" ? 0 : 1, ym = y.ex.mechanics === "multiarticular" ? 0 : 1;
          if (xm !== ym) return xm - ym;
          return dayTotalSetsV2(x.day) - dayTotalSetsV2(y.day);
        });
      if (!growable.length) return false;
      growable[0].ex.sets += 1;
      if (relaxed) {
        growable[0].ex.capRelaxed = true;
      }
      return true;
    };
    const addVariant = onlyUnderServed => {
      const groupRegions = regionsOfGroupV2(group).filter(r => ANATOMY_REGIONS_V2[r].tier !== "C");
      const median = groupRegions.length
        ? groupRegions.map(r => regionCov[r].effective).sort((a, b) => a - b)[Math.floor(groupRegions.length / 2)]
        : 0;
      const days = plan
        .filter(day => isGroupCompatibleWithSessionV2(group, day.title))
        .filter(day => (day.exercises || []).length < maxExpandedEx && dayRoomFor(day, group, MIN_SETS_PER_EXERCISE_V2))
        .sort((x, y) => {
          const xc = (x.exercises || []).filter(e => e.group === group).length;
          const yc = (y.exercises || []).filter(e => e.group === group).length;
          return xc - yc || dayTotalSetsV2(x) - dayTotalSetsV2(y);
        });
      const weekFam = new Set(entries.map(it => patternFamilyV2(it.ex.pattern)));
      for (const day of days) {
        const scored = candidatesFor(group, day)
          .filter(c => c.pattern !== "calf_bent_knee" || bentAllowed(MIN_SETS_PER_EXERCISE_V2))
          .map(c => {
            const { primary } = exerciseRegionsV2(c);
            const need = primary.reduce((s, r) => {
              const info = ANATOMY_REGIONS_V2[r];
              if (!info || info.tier === "C") return s;
              return s + REGION_TIER_WEIGHT_V2[info.tier] / (1 + (regionCov[r]?.effective || 0));
            }, 0);
            const under = primary.some(r => ANATOMY_REGIONS_V2[r] && ANATOMY_REGIONS_V2[r].tier !== "C" && (regionCov[r]?.effective || 0) <= median);
            const repeat = weekFam.has(patternFamilyV2(c.pattern)) ? 1 : 0;
            return { c, need: need - repeat * 0.5, under, repeat };
          })
          // Regiones C (lumbares, trapecio, antebrazo) se cubren de forma indirecta: no se usan para sumar volumen.
          .filter(x => exerciseRegionsV2(x.c).primary.some(r => ANATOMY_REGIONS_V2[r] && ANATOMY_REGIONS_V2[r].tier !== "C"))
          .filter(x => !onlyUnderServed || (x.under && !x.repeat))
          .sort((a, b) => b.need - a.need);
        if (!scored.length) continue;
        const ex = newExerciseFrom(scored[0].c, day);
        day.exercises.push(ex);
        usedWeekNames.add(ex.group + "::" + ex.name);
        return true;
      }
      return false;
    };
    if (growTo(() => COMFORT_SETS_PER_EXERCISE_V2)) continue;
    if (addVariant(true)) continue;
    if (growTo(e => capOf(e))) continue;
    if (addVariant(false)) continue;

    // c) sin espacio en la sesión: tomar series de un grupo que ya está sobre su objetivo
    //    (o retirar una variante sobrante) en un día compatible; la siguiente vuelta usa ese espacio.
    let moved = false;
    for (const day of plan.filter(day => isGroupCompatibleWithSessionV2(group, day.title) && dayGroupFractionalSetsV2(day, group) + 1 <= PER_SESSION_MUSCLE_CAP_V2)) {
      const ownGrowable = (day.exercises || []).some(ex => ex.group === group && (Number(ex.sets) || 0) < capOf(ex));
      const needSlot = !ownGrowable && (day.exercises || []).length >= maxExpandedEx;
      const donors = (day.exercises || [])
        .filter(ex => ex.group !== group)
        .map(ex => {
          const t = targetFor(ex.group);
          if (!t) return null;
          const sets = Number(ex.sets) || 0;
          const surplus = (eff.effective[ex.group] || 0) - t.target;
          const removeWhole = needSlot || sets <= minOf(ex);
          const loss = removeWhole ? sets : 1;
          if (surplus < loss || (eff.direct[ex.group] || 0) - loss < t.minDirect) return null;
          if (coversRegionAlone(ex, removeWhole ? 0 : sets - 1)) return null;
          return { ex, surplus, removeWhole };
        })
        .filter(Boolean)
        .sort((x, y) => y.surplus - x.surplus);
      if (!donors.length) continue;
      const d = donors[0];
      if (d.removeWhole) day.exercises.splice(day.exercises.indexOf(d.ex), 1);
      else d.ex.sets -= 1;
      moved = true;
      break;
    }
    if (moved) continue;
    // d) último recurso (sesiones cortas o pocos días): 1 serie más que el techo preferente, informado.
    if (allowCapRelax && growTo(e => capOf(e) + 1, true)) continue;
    blocked.add(group);
  }

  // El relleno pudo sumar trabajo indirecto (p. ej. presses → tríceps): se vuelve a aplicar el techo efectivo.
  enforceEffectiveCeiling();

  // Paso 5: notas de dosis y reglas finas por grupo
  const finalGroups = {};
  plan.forEach((day, dIdx) => (day.exercises || []).forEach(e => { (finalGroups[e.group] = finalGroups[e.group] || []).push({ ex: e, day, dIdx }); }));
  Object.entries(finalGroups).forEach(([group, entries]) => {
    const band = volumeBandForGoalV2(goal, group);
    if (!band[1]) return;

    // Regla Kinoshita 2023: en Gemelos, rodilla extendida nunca debe tener menos series que rodilla flexionada
    if (group === "Gemelos") {
      const straight = entries.filter(x => x.ex.pattern === "calf_straight_knee");
      const bent = entries.filter(x => x.ex.pattern === "calf_bent_knee");
      const total = list => list.reduce((s, x) => s + (Number(x.ex.sets) || 0), 0);
      let guard = 0;
      while (straight.length && bent.length && total(bent) > total(straight) && guard++ < 10) {
        const b = bent.sort((x, y) => (Number(y.ex.sets) || 0) - (Number(x.ex.sets) || 0))[0];
        if ((Number(b.ex.sets) || 0) <= minOf(b.ex)) break;
        b.ex.sets -= 1;
      }
    }

    const finalTotal = entries.reduce((s, item) => s + (Number(item.ex.sets) || 0), 0);
    const ratio = finalTotal / band[1];
    const mg = marginalGainForSetV2(finalTotal, band[1]);
    const doseNote = isDeload
      ? `Semana de descarga (${finalTotal} series directas; fatiga reducida).`
      : finalTotal <= band[0]
        ? `Zona base eficiente (${finalTotal}/${band[1]} series · retorno marginal ${Math.round(mg * 100)}%).`
        : ratio < 0.85
          ? `Zona eficiente de la curva dosis-respuesta (${finalTotal}/${band[1]} series · retorno marginal ${Math.round(mg * 100)}%).`
          : `Cerca de meseta operativa (${finalTotal}/${band[1]} series · rendimientos decrecientes, priorizar calidad).`;
    entries.forEach(({ ex }) => { ex.marginalDoseNote = doseNote; });
  });

  // Paso 6a: tope por sesión (perSession2026). Si un músculo pasa de ~11 series fraccionales en un día, se bajan
  // series directas de ese día (sin romper el mínimo de cada región). Mover a otro día ya se intentó al repartir.
  plan.forEach(day => {
    ["Pecho", "Espalda", "Hombro", "Bíceps", "Tríceps", "Pierna anterior", "Pierna posterior/glúteo", "Gemelos"].forEach(group => {
      let guard = 0;
      while (dayGroupFractionalSetsV2(day, group) > PER_SESSION_MUSCLE_CAP_V2 && guard++ < 12) {
        const own = (day.exercises || [])
          .filter(e => e.group === group && (Number(e.sets) || 0) > minOf(e) && !coversRegionAlone(e, (Number(e.sets) || 0) - 1))
          .sort((a, b) => (Number(b.sets) || 0) - (Number(a.sets) || 0));
        if (!own.length) break;
        own[0].sets -= 1;
      }
    });
  });

  // Paso 6: red de seguridad de topes por ejercicio (el último recurso permite +1 y queda marcado)
  plan.forEach(day => (day.exercises || []).forEach(e => {
    const cap = capOf(e) + (e.capRelaxed ? 1 : 0);
    if (Number(e.sets) > cap) e.sets = cap;
    if (e.capRelaxed && Number(e.sets) <= capOf(e)) delete e.capRelaxed;
    if (e.capRelaxed) e.capRelaxedNote = "Una serie sobre el rango habitual: con el tiempo disponible no cabía otra variante para completar el volumen semanal.";
  }));

  return plan;
}

function applyConditionalVolumeProgressionV2(plan, goal, weekIndex, previousWeekIndex, context = {}) {
  const phase = periodizationForWeekV2(goal, weekIndex);
  if (!phase.volumeProgression || previousWeekIndex < 0) return plan;
  const level = context.level || "Intermedio";
  const daysCount = Math.max(1, (plan || []).length);
  const perfFn = typeof context.performanceSignalFn === "function" ? context.performanceSignalFn : null;
  if (!perfFn) return plan;

  const added = {};
  const direct = {};
  plan.forEach(day => (day.exercises || []).forEach(e => {
    direct[e.group] = (direct[e.group] || 0) + (Number(e.sets) || 0);
  }));

  plan.forEach(day => (day.exercises || []).forEach(e => {
    const signal = perfFn(e, previousWeekIndex);
    e.progression = signal;
    const band = volumeBandForGoalV2(goal, e.group);
    const cap = maxSetsForExerciseV2(e, goal, level, daysCount, false);
    if (signal?.signal !== "Rendimiento utilizable" || !band[1] || (added[e.group] || 0) >= 1) return;
    if ((direct[e.group] || 0) < band[1] && (Number(e.sets) || 1) < cap) {
      e.sets = Math.min(cap, (Number(e.sets) || 1) + 1);
      direct[e.group] = (direct[e.group] || 0) + 1;
      added[e.group] = 1;
      e.volumeProgression = "Se añade 1 serie en una transición de dos semanas cuando el rendimiento y el RIR previo lo permiten, respetando el tope semanal y por ejercicio.";
    }
  }));

  return plan;
}

/* ----------------------------------------------------------------------------
 * 10. ORDEN BIOMECÁNICO BASADO EN METADATOS (applyExerciseOrderV2)
 * ---------------------------------------------------------------------------- */

function exerciseOrderScoreV2(e, focus = "general") {
  const meta = resolveLibraryExerciseV2(e.group, e.name);
  const mech = e.mechanics || meta?.mechanics || "multiarticular";
  const pattern = e.pattern || meta?.pattern || "general";
  const isPriorityGroup = matchesFocusGroupV2(e.group, focus);

  const base = mech === "multiarticular" ? 10
    : mech === "monoarticular" ? 20
      : mech === "core" ? 30
        : 40;

  let sub = 0;
  if (mech === "multiarticular") {
    if (["knee_dominant_bilateral", "hip_hinge", "horizontal_push", "vertical_pull"].includes(pattern)) sub = 0;
    else if (["incline_push", "horizontal_pull", "vertical_push", "hip_extension_bridge"].includes(pattern)) sub = 1;
    else sub = 2;
  } else if (mech === "monoarticular") {
    if (e.group === "Gemelos") sub = 5;
    else if (["Bíceps", "Tríceps"].includes(e.group)) sub = 3;
    else sub = 1;
  }

  return base + sub - (isPriorityGroup ? 2 : 0);
}

function applyExerciseOrderV2(plan, goal = "Ganar masa muscular", focus = "general") {
  const isStrength = goal === "Ganar fuerza general";
  const rationale = isStrength
    ? "En fuerza se priorizan movimientos multiarticulares al inicio de la sesión (order2021)."
    : "Orden práctico multiarticular → monoarticular → gemelos/core para gestión de fatiga y técnica (order2021 no asume superioridad de orden para hipertrofia a volumen igualado).";

  (plan || []).forEach(day => {
    (day.exercises || []).sort((a, b) => exerciseOrderScoreV2(a, focus) - exerciseOrderScoreV2(b, focus));
    (day.exercises || []).forEach(e => { e.orderRationale = rationale; });
  });
  return plan;
}

/* ----------------------------------------------------------------------------
 * 11. ORQUESTADOR COMPLETO (trainingEngineV2)
 * ---------------------------------------------------------------------------- */

function trainingEngineV2(days, level, goal, focus = "general", profile = {}, weekIndex = 0, distribution = null) {
  const nDays = Math.max(1, Math.min(6, Number(days) || 3));
  const phase = periodizationForWeekV2(goal, weekIndex);
  const distMeta = getDistributionV2(nDays, distribution);
  const split = splitForV2(nDays, focus, goal, distMeta.value);
  const usedWeekNames = new Set();
  const usedWeekPortions = new Set();

  let plan = split.map((type, dayIndex) => ({
    title: type,
    summary: summaryForSplitV2(type),
    exercises: exercisesForV2(type, level, focus, {
      goal,
      level,
      weekIndex,
      dayIndex,
      profile,
      allSessionTypes: split,
      usedWeekNames,
      usedWeekPortions
    })
  }));

  plan = distributeWeeklySetsV2(
    plan,
    goal,
    level,
    phase.volumeFactor,
    { profile, focus, weekIndex }
  );

  plan = applyConditionalVolumeProgressionV2(plan, goal, weekIndex, weekIndex - 1, { level });
  plan = applyExerciseOrderV2(plan, goal, focus);

  const effective = calculateEffectiveWeeklySetsV2(plan);

  plan.forEach(day => {
    (day.exercises || []).forEach(e => {
      e.weekRole = phase.phase;
      e.phase = phase.phase;
      e.weekIndex = weekIndex;
      e.planGoal = goal;
      e.planLevel = level;
      e.periodizationNote = phase.phase;
      e.effectiveWeeklyDose = Number((effective.effective[e.group] || 0).toFixed(1));
      const bioTrace = buildBiomechTraceEntriesV2(e, goal);
      e.evidenceTrace = Array.isArray(e.evidenceTrace) ? [...e.evidenceTrace, ...bioTrace] : bioTrace;
      e.evidenceRefs = Array.from(new Set(e.evidenceTrace.flatMap(t => t.fuentes || [])));
    });
  });

  return plan;
}

/* ----------------------------------------------------------------------------
 * EXPORTACIÓN DUAL (NAVEGADOR CLÁSICO + NODE.JS)
 * ---------------------------------------------------------------------------- */

/* ----------------------------------------------------------------------------
 * PROGRESIÓN POR RENDIMIENTO: 1RM (Epley), DOBLE PROGRESIÓN Y ESTANCAMIENTO
 * 1RM estimado = peso + peso × reps × 0,03.
 * Primero se suman repeticiones dentro del rango; al llegar al tope en todas las
 * series con el RIR objetivo se sube la carga mínima disponible y se vuelve al
 * inicio del rango. Solo se suman series a un grupo estancado (volumeJump2026,
 * individualVolume2022, setProgression2025).
 * ---------------------------------------------------------------------------- */
const EPLEY_FACTOR_V2 = 0.03;

function numV2(x) {
  if (x === null || x === undefined) return NaN;
  const s = String(x).trim().replace(",", ".");
  if (!s) return NaN;
  return Number(s);
}

function epley1RMV2(weight, reps) {
  const w = numV2(weight), r = numV2(reps);
  if (!Number.isFinite(w) || w <= 0 || !Number.isFinite(r) || r <= 0 || r > 30) return null;
  return w + w * r * EPLEY_FACTOR_V2;
}

function fmtNumV2(n) {
  return String(Math.round(Number(n) * 100) / 100).replace(".", ",");
}

function roundToStepV2(x, step) {
  if (!step) return Math.round(x * 10) / 10;
  return Math.round(Math.round(x / step) * step * 100) / 100;
}

function percentTableV2(oneRm) {
  const rm = numV2(oneRm);
  if (!Number.isFinite(rm) || rm <= 0) return [];
  return [95, 90, 85, 80, 75, 70].map(pct => {
    const load = rm * pct / 100;
    // reps aproximadas despejando Epley: reps = (1RM/peso − 1) / 0,03
    const reps = pct >= 100 ? 1 : Math.max(1, Math.round((rm / load - 1) / EPLEY_FACTOR_V2));
    return { pct, kg: Math.round(load * 2) / 2, reps };
  });
}

function parseRangeV2(text, fallback) {
  const nums = String(text ?? "").replace(/,/g, ".").match(/\d+(?:\.\d+)?/g);
  if (!nums || !nums.length) return fallback ? fallback.slice() : null;
  const a = Number(nums[0]), b = Number(nums[1] ?? nums[0]);
  return [Math.min(a, b), Math.max(a, b)];
}

function loadStepForExerciseV2(ex) {
  const t = `${ex?.equipment || ""} ${ex?.name || ""}`.toLowerCase();
  if (/peso corporal|sin equipo|banda|plancha|dominada(?! asistida)|fondos|flexiones|crunch|elevaci[oó]n de piernas|rueda abdominal|dead bug|bird dog|pallof/.test(t) && !/lastre|m[aá]quina|polea|mancuerna|barra/.test(t)) return 0;
  if (/mancuerna|kettlebell|pesa rusa/.test(t)) return 2;
  if (/barra|smith|ez|hexagonal/.test(t)) return 2.5;
  if (/polea|cable|m[aá]quina|prensa|hack|pec deck|contractora/.test(t)) return 2.5;
  return 2.5;
}

function workSetsV2(sets) {
  return (sets || []).map(s => ({
    weight: numV2(s?.weight), reps: numV2(s?.reps ?? s?.repsDone), rir: numV2(s?.rir), done: s?.done !== false
  })).filter(s => s.done && Number.isFinite(s.reps) && s.reps > 0);
}

/**
 * history: exposiciones del ejercicio, la más reciente primero: [{date, sets:[{weight,reps,rir,done}]}]
 * ex: {name, equipment, reps:"8-12", targetRir:"1-3", sets}
 * opts: {deload:boolean}
 */
function suggestNextDoseV2(history, ex, opts = {}) {
  const range = parseRangeV2(ex?.reps, [8, 12]);
  const rirT = parseRangeV2(ex?.targetRir, [1, 3]);
  const sets = Math.max(1, Number(ex?.sets) || 3);
  const step = loadStepForExerciseV2(ex);
  const base = { sets, repsRange: range, rir: rirT, step };
  const last = (history || []).find(h => workSetsV2(h.sets).length);
  if (!last) return { ...base, status: "pendiente", weight: null, reps: range[0], reason: "Registra peso, repeticiones y RIR de este ejercicio para calcular la próxima carga." };
  const work = workSetsV2(last.sets);
  const loaded = work.filter(s => Number.isFinite(s.weight) && s.weight > 0);
  const top = loaded.length ? Math.max(...loaded.map(s => s.weight)) : 0;
  const atTop = loaded.length ? loaded.filter(s => s.weight === top) : work;
  const rirs = atTop.map(s => s.rir).filter(Number.isFinite);
  const avgRir = rirs.length ? rirs.reduce((a, b) => a + b, 0) / rirs.length : null;
  const minReps = Math.min(...atTop.map(s => s.reps));
  const best1RM = loaded.reduce((m, s) => Math.max(m, epley1RMV2(s.weight, s.reps) || 0), 0) || null;
  const out = { ...base, lastDate: last.date || "", lastWeight: top || null, lastReps: atTop.map(s => s.reps), avgRir, e1rm: best1RM };
  if (opts.deload) {
    const w = top ? roundToStepV2(top * 0.9, step) : null;
    return { ...out, status: "descarga", weight: w, reps: range[0], reason: "Semana de descarga: baja ~10% la carga y deja más repeticiones en reserva." };
  }
  const tooHard = avgRir !== null && avgRir < rirT[0] - 0.5;
  const allTop = atTop.every(s => s.reps >= range[1]);
  if (minReps < range[0] - 1 && atTop.filter(s => s.reps < range[0]).length >= Math.ceil(atTop.length / 2)) {
    const w = top ? roundToStepV2(Math.max(step || 0, top * 0.95), step) : null;
    return { ...out, status: "bajar", weight: w, reps: range[0], reason: `Quedaste bajo el rango (${atTop.map(s => s.reps).join(", ")} reps): baja ~5% y vuelve a ${range[0]}–${range[1]}.` };
  }
  if (tooHard) {
    return { ...out, status: "mantener", weight: top || null, reps: Math.min(range[1], Math.max(range[0], minReps)), reason: `RIR ${fmtNumV2(Math.round(avgRir * 10) / 10)} bajo el objetivo (${rirT[0]}–${rirT[1]}): mantén la carga y busca el RIR objetivo antes de subir.` };
  }
  if (allTop) {
    if (!top || !step) {
      return { ...out, status: "subir_dificultad", weight: top || null, reps: range[1], reason: "Llegaste al tope del rango: suma lastre, una pausa o una variante más difícil." };
    }
    let next = roundToStepV2(top + Math.max(step, top * 0.025), step);
    if (next <= top) next = Math.round((top + step) * 100) / 100;
    const inc = Math.round((next - top) * 100) / 100;
    return { ...out, status: "subir_carga", weight: next, reps: range[0], reason: `Hiciste ${range[1]}+ reps en todas las series${avgRir !== null ? " con el RIR objetivo" : ""}: sube ${fmtNumV2(inc)} kg y vuelve a ${range[0]} reps.` };
  }
  const target = Math.min(range[1], Math.max(range[0], minReps + 1));
  return { ...out, status: "sumar_reps", weight: top || null, reps: target, reason: `Mantén ${top ? fmtNumV2(top) + " kg" : "la carga"} y suma 1–2 reps hasta llegar a ${range[1]} en todas las series.` };
}

/**
 * exposures: por ejercicio del grupo, lista de exposiciones (más reciente primero).
 * Estancado = al menos un ejercicio con 2 exposiciones, ninguno mejora (1RM > +1% o más reps
 * con la misma carga) y el RIR registrado está en el objetivo (±1).
 */
function groupProgressStatusV2(exposuresByExercise, targetRir) {
  const rirT = parseRangeV2(targetRir, [1, 3]);
  let evaluable = 0, improved = 0, rirOk = true, missingRir = false;
  for (const list of exposuresByExercise || []) {
    const valid = (list || []).map(h => workSetsV2(h.sets)).filter(w => w.length);
    if (valid.length < 2) continue;
    const [a, b] = valid;
    const rirsA = a.map(s => s.rir).filter(Number.isFinite);
    if (!rirsA.length) { missingRir = true; continue; }
    evaluable++;
    const best = w => w.reduce((m, s) => Math.max(m, epley1RMV2(s.weight, s.reps) || 0), 0);
    const reps = w => w.reduce((m, s) => m + s.reps, 0);
    const topW = w => Math.max(0, ...w.map(s => Number.isFinite(s.weight) ? s.weight : 0));
    const ea = best(a), eb = best(b);
    if ((ea && eb && ea > eb * 1.01) || (topW(a) === topW(b) && reps(a) > reps(b)) || topW(a) > topW(b)) improved++;
    const avg = rirsA.reduce((x, y) => x + y, 0) / rirsA.length;
    if (avg < rirT[0] - 1 || avg > rirT[1] + 1) rirOk = false;
  }
  if (!evaluable) return { status: "pendiente", reason: missingRir ? "Falta registrar RIR en las series." : "Se necesitan al menos 2 sesiones registradas de un ejercicio del grupo." };
  if (improved) return { status: "progresa", reason: "Subió la carga, las repeticiones o el 1RM estimado: se mantiene el volumen." };
  if (!rirOk) return { status: "revisar_esfuerzo", reason: "Sin mejora, pero el RIR registrado está fuera del objetivo: primero ajusta el esfuerzo." };
  return { status: "estancado", reason: "Sin mejora en 2 sesiones con el RIR objetivo: se puede sumar 1 serie." };
}

const PrimeBiomechanicsV2 = {
  EPLEY_FACTOR_V2,
  epley1RMV2,
  percentTableV2,
  parseRangeV2,
  loadStepForExerciseV2,
  suggestNextDoseV2,
  groupProgressStatusV2,
  PER_SESSION_MUSCLE_CAP_V2,
  MIN_SETS_PER_EXERCISE_V2,
  COMFORT_SETS_PER_EXERCISE_V2,
  ANATOMY_REGIONS_V2,
  LEGACY_PORTION_MAP_V2,
  PATTERN_REGIONS_V2,
  PATTERN_FAMILY_V2,
  normalizePortionV2,
  patternFamilyV2,
  exerciseRegionsV2,
  calculateRegionCoverageV2,
  regionsOfGroupV2,
  regionMinimumV2,
  buildCoverageReportV2,
  minSetsForExerciseV2,
  dayGroupFractionalSetsV2,
  BIOMECH_ENGINE_VERSION,
  BIOMECH_EVIDENCE_VERSION,
  INDIRECT_SET_FACTOR,
  MUSCLES_V2,
  NEW_EVIDENCE_ENTRIES,
  NEW_EVIDENCE_KEYS,
  NEW_EVIDENCE_IMPACT,
  mergeEvidenceV2,
  lib,
  EXERCISE_ALIASES,
  EXERCISE_LIBRARY_V2,
  resolveLibraryExerciseV2,
  makeExerciseFromLibraryV2,
  hydrateExerciseV2,
  exerciseSecondaryGroupsV2,
  calculateEffectiveWeeklySetsV2,
  goalRuleV2,
  periodizationForWeekV2,
  volumeBandForGoalV2,
  marginalGainForSetV2,
  nonlinearVolumeTargetV2,
  prescriptionSetsV2,
  buildBiomechTraceEntriesV2,
  isExerciseCompatibleV2,
  exerciseRestrictionNoteV2,
  findCompatibleSubstituteV2,
  DISTRIBUTION_POLICIES_V2,
  distributionOptionsForDaysV2,
  getDistributionV2,
  splitForV2,
  summaryForSplitV2,
  PICK_VARIANTS_V2,
  FAMILY_VARIANTS_V2,
  familyOfTypeV2,
  sourceVariantForV2,
  rotateWithinPatternV2,
  focusGroupsForV2,
  matchesFocusGroupV2,
  isFocusCompatibleWithSessionV2,
  exercisesForV2,
  maxSetsForExerciseV2,
  distributeWeeklySetsV2,
  applyConditionalVolumeProgressionV2,
  exerciseOrderScoreV2,
  applyExerciseOrderV2,
  trainingEngineV2
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = PrimeBiomechanicsV2;
}
if (typeof globalThis !== "undefined") {
  globalThis.PrimeBiomechanicsV2 = PrimeBiomechanicsV2;
}
})();
