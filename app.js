const STORAGE_KEY = "prime_os_publico_v2_0";
let APP_READY=false;

const MUSCLES = ["Pierna anterior","Pierna posterior/glúteo","Gemelos","Pecho","Espalda","Hombro","Bíceps","Tríceps","Abdomen","Cardio/recuperación","General"];
const APP_VERSION="3.0.0";
const EVIDENCE_VERSION="2026-09-28";
const EVIDENCE_REGISTRY=[
{source:"ACSM",type:"Position Stand / overview of reviews",year:2026,title:"Resistance Training Prescription for Muscle Function, Hypertrophy, and Physical Performance in Healthy Adults: An Overview of Reviews",id:"PMID 41843416 · DOI 10.1249/MSS.0000000000003897",url:"https://pubmed.ncbi.nlm.nih.gov/41843416/",sourceUrl:"https://acsm.org/resistance-training-guidelines-update-2026/",use:"Marco principal para traducir la síntesis de evidencia sobre entrenamiento de fuerza en adultos sanos a reglas transparentes."},
{source:"PubMed / Sports Medicine",type:"Meta-regresión 2026",year:2026,title:"The Resistance Training Dose Response: Meta-Regressions Exploring the Effects of Weekly Volume and Frequency on Muscle Hypertrophy and Strength Gains",id:"PMID 41343037 · DOI 10.1007/s40279-025-02344-w",url:"https://pubmed.ncbi.nlm.nih.gov/41343037/",use:"Volumen semanal, frecuencia y rendimientos decrecientes; las series indirectas se modelan como fracción configurable y no como ley universal."},
{source:"BJSM / PubMed",type:"Systematic review + Bayesian network meta-analysis",year:2023,title:"Resistance training prescription for muscle strength and hypertrophy in healthy adults",id:"PMID 37414459 · DOI 10.1136/bjsports-2023-106807",url:"https://pubmed.ncbi.nlm.nih.gov/37414459/",sourceUrl:"https://bjsm.bmj.com/content/57/18/1211",use:"Sustenta que distintas prescripciones pueden funcionar; cargas altas destacan para fuerza y múltiples series aparecen entre las prescripciones destacadas para hipertrofia."},
{source:"PubMed / Sports Medicine",type:"Meta-regresiones",year:2024,title:"Exploring the Dose-Response Relationship Between Estimated Resistance Training Proximity to Failure, Strength Gain, and Muscle Hypertrophy",id:"PMID 38970765 · DOI 10.1007/s40279-024-02069-2",url:"https://pubmed.ncbi.nlm.nih.gov/38970765/",use:"RIR como variable central; la relación con fuerza fue débil en los mejores modelos, mientras que acercarse al fallo se relacionó con mayor hipertrofia."},
{source:"PubMed / Sports Medicine",type:"Systematic review + meta-analysis",year:2023,title:"Influence of Resistance Training Proximity-to-Failure on Skeletal Muscle Hypertrophy",id:"PMID 36334240 · DOI 10.1007/s40279-022-01784-y",url:"https://pubmed.ncbi.nlm.nih.gov/36334240/",use:"Refuerza el uso de proximidad al fallo/RIR sin convertir el fallo muscular en requisito obligatorio."},
{source:"PubMed / J Sport Health Sci",type:"Systematic review + meta-analysis",year:2022,title:"Effects of resistance training performed to repetition failure or non-failure on muscular strength and hypertrophy",id:"PMID 33497853 · DOI 10.1016/j.jshs.2021.01.007",url:"https://pubmed.ncbi.nlm.nih.gov/33497853/",use:"No muestra una superioridad clara del fallo frente al no-fallo para fuerza o hipertrofia; Prime OS mantiene RIR."},
{source:"PubMed / Front Sports Act Living",type:"Systematic review + Bayesian meta-analysis",year:2024,title:"Give it a rest: a systematic review with Bayesian meta-analysis on the effect of inter-set rest interval duration on muscle hypertrophy",id:"PMID 39205815 · DOI 10.3389/fspor.2024.1429789",url:"https://pubmed.ncbi.nlm.nih.gov/39205815/",use:"El descanso se representa como objetivo adaptable y dependiente del contexto, no como una cifra universal."},
{source:"PubMed / Sports Medicine",type:"Systematic review + meta-analysis",year:2022,title:"Effects of Periodization on Strength and Muscle Hypertrophy in Volume-Equated Resistance Training Programs",id:"PMID 35044672 · DOI 10.1007/s40279-021-01636-1",url:"https://pubmed.ncbi.nlm.nih.gov/35044672/",use:"Periodización explícita puede aportar ventaja en 1RM cuando el volumen está equiparado; no se usa como afirmación de superioridad universal para hipertrofia."},
{source:"PubMed / J Strength Cond Res",type:"Systematic review + meta-analysis",year:2024,title:"Efficacy of Split Versus Full-Body Resistance Training on Strength and Muscle Growth",id:"PMID 38595233 · DOI 10.1519/JSC.0000000000004774",url:"https://pubmed.ncbi.nlm.nih.gov/38595233/",use:"Permite seleccionar Full Body o Split según volumen, frecuencia, tiempo, objetivo y preferencias cuando la dosis total es apropiada."},
{source:"PubMed / J Sports Sci",type:"Systematic review + meta-analysis",year:2021,title:"Influence of resistance training load on measures of skeletal muscle hypertrophy and improvements in maximal strength",id:"PMID 33874848 · DOI 10.1080/02640414.2021.1898094",url:"https://pubmed.ncbi.nlm.nih.gov/33874848/",use:"Las cargas altas favorecen especialmente fuerza máxima; hipertrofia puede lograrse con un espectro amplio de cargas."},
{source:"PubMed / Eur J Sport Sci",type:"Systematic review + meta-analysis",year:2021,title:"What influence does resistance exercise order have on muscular strength gains and muscle hypertrophy?",id:"PMID 32077380 · DOI 10.1080/17461391.2020.1733672",url:"https://pubmed.ncbi.nlm.nih.gov/32077380/",use:"En fuerza, los ejercicios colocados antes tienden a beneficiarse; por eso los movimientos prioritarios se colocan primero cuando el objetivo es fuerza."},
{source:"PubMed / Sports Medicine",type:"Umbrella review of meta-analyses",year:2026,title:"Maximizing Adaptations in Concurrent Training: An Umbrella Review of Meta-analyses",id:"PMID 41762427 · DOI 10.1007/s40279-026-02401-y",url:"https://pubmed.ncbi.nlm.nih.gov/41762427/",use:"El cardio se considera de forma contextual junto con modalidad, volumen, intensidad, frecuencia y proximidad entre sesiones."},
{source:"PubMed / ACSM",type:"Preparticipation screening guidance",year:2015,title:"Updating ACSM's Recommendations for Exercise Preparticipation Health Screening",id:"PMID 26473759",url:"https://pubmed.ncbi.nlm.nih.gov/26473759/",use:"Base para mantener el screening como orientación sobre actividad actual, síntomas, enfermedad conocida e intensidad prevista; no constituye autorización médica."}
,{source:"PubMed / Sports Medicine",type:"Systematic review + meta-analysis",year:2024,title:"Dose-Response Modelling of Resistance Exercise Across Outcome Domains in Strength and Conditioning: A Meta-analysis",id:"PMCID PMC11239729 · DOI 10.1007/s40279-024-02006-3",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11239729/",use:"Modelado de dosis para frecuencia, volumen e intensidad; se usa para reglas no lineales y para evitar saltos rígidos."}
,{source:"PubMed / Sports Medicine - Open",type:"Systematic review + meta-analysis",year:2022,title:"The Effect of Load and Volume Autoregulation on Muscular Strength and Hypertrophy: A Systematic Review and Meta-Analysis",id:"PMID 35038063",url:"https://pubmed.ncbi.nlm.nih.gov/35038063/",use:"Sustenta la autorregulación de carga y volumen y el ajuste según rendimiento en lugar de porcentajes fijos universales."}
,{source:"PubMed / J Appl Physiol",type:"Randomized trial",year:2025,title:"Training volume increases or maintenance based on previous volume: the effects on muscular adaptations in trained males",id:"PMID 39665246",url:"https://pubmed.ncbi.nlm.nih.gov/39665246/",use:"Aporta evidencia experimental para progresar series respecto al volumen previo sin asumir aumentos obligatorios."}
,{source:"PubMed / J Sports Sci",type:"Randomized trial",year:2025,title:"Does increasing the resistance-training volume lead to greater gains? The effects of weekly set progressions on muscular adaptations in females",id:"PMID 39869076",url:"https://pubmed.ncbi.nlm.nih.gov/39869076/",use:"Aporta evidencia experimental sobre progresión de series cada dos semanas frente a mantener volumen."}
,{source:"PubMed / Sports Medicine",type:"Systematic review + meta-analysis",year:2026,title:"The Influence of Individual Resistance Training Variables on Muscle Strength: A Systematic Review and Meta-analysis",id:"PMCID PMC13457492",url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC13457492/",use:"Comprueba relaciones no lineales y posibles mesetas de volumen/intensidad para fuerza; no se convierte en límites fisiológicos universales."},
{source:"PubMed / Sports Medicine",type:"Systematic review + meta-regresión",year:2026,title:"Is There Too Much of a Good Thing? Meta-regressions of the Effect of Per-Session Volume on Hypertrophy and Strength: A Systematic Review",id:"PMID 43155272 · DOI 10.1007/s40279-026-02590-6",url:"https://pubmed.ncbi.nlm.nih.gov/43155272/",use:"Muestra rendimientos decrecientes del volumen por sesión (punto sin superioridad detectable ~11 series fraccionales/sesión para hipertrofia y ~2 series directas/sesión para fuerza; los autores piden interpretarlo con cautela). Prime OS lo traduce, como decisión de diseño propia, en repartir el volumen de cada músculo en 2-4 series por ejercicio y ejercicios complementarios."},
{source:"PubMed / J Hum Kinet",type:"Systematic review + meta-analysis",year:2022,title:"A Systematic Review of the Effects of Different Resistance Training Volumes on Muscle Hypertrophy",id:"PMID 35291645 · PMCID PMC8884877 · DOI 10.2478/hukin-2022-0017",url:"https://pubmed.ncbi.nlm.nih.gov/35291645/",use:"En hombres jóvenes entrenados no hubo diferencias entre 12-20 y >20 series semanales en cuádriceps ni bíceps (sí a favor de más volumen en tríceps); respalda bandas moderadas y recortar excesos automáticos en rutinas de 5-6 días."},
{source:"PubMed / J Strength Cond Res",type:"Systematic review",year:2022,title:"Does Varying Resistance Exercises Promote Superior Muscle Hypertrophy and Strength Gains? A Systematic Review",id:"PMID 35438660 · DOI 10.1519/JSC.0000000000004258",url:"https://pubmed.ncbi.nlm.nih.gov/35438660/",use:"Cierta variación sistemática de ejercicios favorece la hipertrofia regional y la fuerza dinámica; la variación excesiva o aleatoria y los ejercicios redundantes pueden perjudicar las adaptaciones."},
{source:"PubMed / Int J Sports Med",type:"Randomized controlled trial",year:2021,title:"Does Performing Different Resistance Exercises for the Same Muscle Group Induce Non-Homogeneous Hypertrophy?",id:"PMID 33440446 · DOI 10.1055/a-1308-3674",url:"https://pubmed.ncbi.nlm.nih.gov/33440446/",use:"Variar ejercicios complementarios por grupo muscular produjo crecimiento significativo en todas las regiones medidas del muslo y los brazos, frente a zonas sin crecimiento al repetir siempre el mismo ejercicio."},
{source:"PubMed / J Sports Sci",type:"Randomized controlled trial",year:2021,title:"The role of exercise selection in regional Muscle Hypertrophy: A randomized controlled trial",id:"PMID 34743671 · DOI 10.1080/02640414.2021.1929736",url:"https://pubmed.ncbi.nlm.nih.gov/34743671/",use:"La extensión de piernas generó hipertrofia significativa en las 3 regiones del recto femoral (biarticular), mientras la sentadilla en Smith enfatizó el vasto lateral; justifica incluir extensión de rodilla semanalmente."},
{source:"PubMed / Eur J Appl Physiol",type:"Randomized controlled trial (MRI)",year:2019,title:"Effects of squat training with different depths on lower limb muscle volumes",id:"PMID 31230110 · DOI 10.1007/s00421-019-04181-y",url:"https://pubmed.ncbi.nlm.nih.gov/31230110/",use:"La sentadilla profunda superó a media sentadilla en aductores (+6.2% vs +2.7%) y glúteo mayor (+6.7% vs +2.2%), pero ninguna profundidad aumentó significativamente el recto femoral ni los isquiosurales."},
{source:"PubMed / Med Sci Sports Exerc",type:"Randomized controlled trial (MRI)",year:2021,title:"Greater Hamstrings Muscle Hypertrophy but Similar Damage Protection after Training at Long versus Short Muscle Lengths",id:"PMID 33009197 · PMCID PMC7969179 · DOI 10.1249/MSS.0000000000002523",url:"https://pubmed.ncbi.nlm.nih.gov/33009197/",use:"El curl femoral sentado (isquios biarticulares estirados por flexión de cadera) produjo mayor hipertrofia total (~14% vs ~9%) que el curl acostado; se prioriza sentado y se complementa con bisagra de cadera."},
{source:"PubMed / Eur J Sport Sci",type:"Randomized controlled trial (MRI)",year:2023,title:"Triceps brachii hypertrophy is substantially greater after elbow extension training performed in the overhead versus neutral arm position",id:"PMID 35819335 · DOI 10.1080/17461391.2022.2100279",url:"https://pubmed.ncbi.nlm.nih.gov/35819335/",use:"La extensión de tríceps sobre cabeza superó a brazo neutro en cabeza larga (+28.5% vs +19.6%) y tríceps total (+19.9% vs +13.9%); se incorpora sistemáticamente salvo restricción de hombro."},
{source:"PubMed / Front Physiol",type:"Randomized controlled trial (MRI)",year:2023,title:"Triceps surae muscle hypertrophy is greater after standing versus seated calf-raise training",id:"PMID 38156065 · DOI 10.3389/fphys.2023.1272106",url:"https://pubmed.ncbi.nlm.nih.gov/38156065/",use:"Gemelos con rodilla extendida superó ampliamente a sentado en gastrocnemio lateral (+12.4% vs +1.7%) y medial (+9.2% vs +0.6%) con sóleo similar; se prioriza rodilla extendida como base semanal."},
{source:"PubMed / Int J Exerc Sci",type:"Randomized controlled trial",year:2020,title:"Effects of Horizontal and Incline Bench Press on Neuromuscular Adaptations in Untrained Young Men",id:"PMID 32922646 · PMCID PMC7449336 · DOI 10.70252/FDNB1158",url:"https://pubmed.ncbi.nlm.nih.gov/32922646/",use:"En hombres no entrenados, la fuerza mejoró igual con press plano, inclinado o ambos; el inclinado aumentó más el grosor en la zona superior del pectoral (2.º espacio intercostal). Sustenta mantener empuje inclinado junto al plano."},
{source:"PubMed / Front Physiol",type:"Randomized controlled trial (MRI)",year:2023,title:"Hip thrust and back squat training elicit similar gluteus muscle hypertrophy and transfer similarly to the deadlift",id:"PMID 37877099 · PMCID PMC10593473 · DOI 10.3389/fphys.2023.1279170",url:"https://pubmed.ncbi.nlm.nih.gov/37877099/",use:"Hip thrust y sentadilla lograron hipertrofia de glúteo similar; la sentadilla hipertrofió más cuádriceps y aductores, y el glúteo medio/menor creció poco con ambos. Apoya sumar trabajo específico de abductores."},
{source:"PubMed / J Hum Kinet",type:"Estudio EMG de porciones del deltoides",year:2020,title:"Different Shoulder Exercises Affect the Activation of Deltoid Portions in Resistance-Trained Individuals",id:"PMID 33312291 · DOI 10.2478/hukin-2020-0033",url:"https://pubmed.ncbi.nlm.nih.gov/33312291/",use:"Estudio de activación (EMG): el press de hombro activa más el deltoide anterior y las elevaciones laterales el medio, mientras press banca y aperturas activan poco el medio y el posterior. Guía cubrir el deltoide lateral y posterior con trabajo directo."},
{source:"PubMed / J Strength Cond Res",type:"Ensayo aleatorizado intra-sujeto",year:2022,title:"Muscle Hypertrophy Response Is Affected by Previous Resistance Training Volume in Trained Individuals",id:"PMID 32108724 · DOI 10.1519/JSC.0000000000003558",url:"https://pubmed.ncbi.nlm.nih.gov/32108724/",use:"Individualizar el volumen (1,2× las series habituales) dio más hipertrofia del vasto lateral que 22 series estándar: el motor parte de bandas y ajusta según el registro real."},
{source:"PubMed / J Appl Physiol",type:"Ensayo aleatorizado intra-sujeto",year:2026,title:"Large increases in resistance training volume do not impair muscle hypertrophy or anabolic-catabolic molecular signaling in trained individuals",id:"PMID 42461790 · DOI 10.1152/japplphysiol.00284.2026",url:"https://pubmed.ncbi.nlm.nih.gov/42461790/",use:"Subir el volumen +120% no dio más hipertrofia que +20%: el motor progresa con reps y carga y solo suma 1–2 series al músculo estancado."},
{source:"PubMed / IJERPH",type:"Estudio EMG transversal",year:2020,title:"An Electromyographic Analysis of Lateral Raise Variations and Frontal Raise in Competitive Bodybuilders",id:"PMID 32824894 · DOI 10.3390/ijerph17176015",url:"https://pubmed.ncbi.nlm.nih.gov/32824894/",use:"Activación (EMG, no hipertrofia medida): la elevación lateral con rotación neutra es el estímulo más directo del deltoide medio; la frontal activa sobre todo anterior y pectoral."},
{source:"PubMed / Front Physiol",type:"Systematic review + meta-analysis",year:2025,title:"The impact of resistance training on gluteus maximus hypertrophy: a systematic review and meta-analysis",id:"PMID 40276368 · DOI 10.3389/fphys.2025.1542334",url:"https://pubmed.ncbi.nlm.nih.gov/40276368/",use:"Ejercicios de extensión de cadera, solos o combinados, hipertrofian el glúteo mayor (SMD 0,71): el motor combina sentadilla/prensa con hip thrust o patada según material."},
{source:"PubMed / Int J Sports Physiol Perform",type:"Randomized controlled trial",year:2019,title:"Dose-Response Relationship of Weekly Resistance-Training Volume and Frequency on Muscular Adaptations in Trained Men",id:"PMID 30160627 · DOI 10.1123/ijspp.2018-0427",url:"https://pubmed.ncbi.nlm.nih.gov/30160627/",use:"Bíceps: 9, 18 o 27 series semanales hicieron crecer el músculo sin diferencias significativas; 9 series en una sesión bastaron."},
{source:"PubMed / J Strength Cond Res",type:"Randomized trial",year:2022,title:"Progressive Resistance Training Volume: Effects on Muscle Thickness, Mass, and Strength Adaptations in Resistance-Trained Individuals",id:"PMID 32058362 · DOI 10.1519/JSC.0000000000003524",url:"https://pubmed.ncbi.nlm.nih.gov/32058362/",use:"Pierna en personas muy entrenadas: 12, 18 o 24 series semanales dieron crecimiento similar; 18 tendió a dar más fuerza que 24."},
{source:"PubMed / J Strength Cond Res",type:"Randomized controlled trial",year:2022,title:"High Resistance-Training Volume Enhances Muscle Thickness in Resistance-Trained Men",id:"PMID 31868813 · DOI 10.1519/JSC.0000000000003413",url:"https://pubmed.ncbi.nlm.nih.gov/31868813/",use:"Con 32 series semanales hubo algo más de grosor y fuerza de pierna que con 16, con muestras muy pequeñas (9 por grupo)."},
{source:"PubMed / Med Sci Sports Exerc",type:"Randomized trial",year:2024,title:"Effects of Different Weekly Set Progressions on Muscular Adaptations in Trained Males: Is There a Dose-Response Effect?",id:"PMID 37796222 · DOI 10.1249/MSS.0000000000003317",url:"https://pubmed.ncbi.nlm.nih.gov/37796222/",use:"Sumar +4 o +6 series cada 2 semanas dio más 1RM que mantener el volumen; la hipertrofia no difirió entre grupos."},
{source:"PubMed / J Strength Cond Res",type:"Within-subject trial",year:2026,title:"How Often Should Volume Increase? Effects of Different Volume-Progression Frequencies on Strength and Hypertrophy Adaptations in Women",id:"PMID 43044063 · DOI 10.1519/JSC.0000000000005747",url:"https://pubmed.ncbi.nlm.nih.gov/43044063/",use:"Sumar 2 series cada 2 o cada 4 semanas dio la misma fuerza y el mismo crecimiento del cuádriceps en mujeres entrenadas."},
{source:"PubMed / Int J Sports Med",type:"Randomized controlled trial",year:2024,title:"Bigger Calves from Doing Higher Resistance Training Volume?",id:"PMID 38684187 · DOI 10.1055/a-2316-7885",url:"https://pubmed.ncbi.nlm.nih.gov/38684187/",use:"Gemelos: 12 series semanales hicieron crecer más el tríceps sural que 6 en mujeres no entrenadas; 9 no difirió de ninguna."},
{source:"PubMed / J Funct Morphol Kinesiol",type:"Narrative review",year:2026,title:"Resistance Training for Hypertrophy in Trained Populations: A Narrative Review and Fatigue-Management Framework (2020-2026)",id:"PMID 43081354 · DOI 10.3390/jfmk11040454",url:"https://pubmed.ncbi.nlm.nih.gov/43081354/",use:"Marco orientativo: 12–20 series semanales por grupo como punto de partida, RIR 1–3 sin fallo obligatorio, tensión en estiramiento y ajuste del volumen según fatiga."},
{source:"PubMed / J Sports Sci",type:"Systematic review + meta-analysis",year:2017,title:"Dose-response relationship between weekly resistance training volume and increases in muscle mass: A systematic review and meta-analysis",id:"PMID 27433992 · DOI 10.1080/02640414.2016.1210197",url:"https://pubmed.ncbi.nlm.nih.gov/27433992/",use:"Cada serie semanal adicional se asoció a más crecimiento muscular (relación dosis-respuesta graduada): por eso el motor completa el volumen semanal objetivo en vez de recortarlo."},
{source:"PubMed / J Sports Sci",type:"Systematic review + meta-analysis",year:2019,title:"How many times per week should a muscle be trained to maximize muscle hypertrophy? A systematic review and meta-analysis of studies examining the effects of resistance training frequency",id:"PMID 30558493 · DOI 10.1080/02640414.2018.1555906",url:"https://pubmed.ncbi.nlm.nih.gov/30558493/",use:"Con el mismo volumen semanal, la frecuencia no cambió de forma relevante la hipertrofia: el motor puede repartir las series de un músculo en varios días y variantes sin perder estímulo."},
{source:"PubMed / J Strength Cond Res",type:"Randomized controlled trial (MRI)",year:2014,title:"Changes in exercises are more effective than in loading schemes to improve muscle strength",id:"PMID 24832974 · DOI 10.1519/JSC.0000000000000539",url:"https://pubmed.ncbi.nlm.nih.gov/24832974/",use:"Variar los ejercicios del cuádriceps logró hipertrofia en todas sus cabezas, mientras un único ejercicio no hizo crecer el vasto medial ni el recto femoral; el crecimiento total fue similar."},
{source:"PubMed / Res Q Exerc Sport",type:"Randomized controlled trial",year:2025,title:"Muscle Hypertrophy and Strength Adaptations to Systematically Varying Resistance Exercises",id:"PMID 39388663 · DOI 10.1080/02701367.2024.2409961",url:"https://pubmed.ncbi.nlm.nih.gov/39388663/",use:"Con 2 series por ejercicio, rotar ejercicios entre sesiones dio hipertrofia y fuerza similares a repetir siempre los mismos: la variedad planificada no cuesta resultados."},
{source:"PubMed / J Strength Cond Res",type:"Meta-regresión",year:2009,title:"Single versus multiple sets of resistance exercise: a meta-regression",id:"PMID 19661829 · DOI 10.1519/JSC.0b013e3181b370be",url:"https://pubmed.ncbi.nlm.nih.gov/19661829/",use:"2-3 series por ejercicio dieron 46% más fuerza que 1 serie; 4-6 series no fueron distintas de 2-3. Base del techo flexible por ejercicio."},
{source:"PubMed / J Strength Cond Res",type:"Meta-análisis",year:2010,title:"Single vs. multiple sets of resistance exercise for muscle hypertrophy: a meta-analysis",id:"PMID 20300012 · DOI 10.1519/JSC.0b013e3181d4d436",url:"https://pubmed.ncbi.nlm.nih.gov/20300012/",use:"Varias series dieron ~40% más hipertrofia que 1; tendencia creciente (1 < 2-3 < 4-6 series) sin diferencia significativa entre 2-3 y 4-6."},
{source:"PubMed / Sports Med",type:"Meta-análisis",year:2017,title:"The Effect of Weekly Set Volume on Strength Gain: A Meta-Analysis",id:"PMID 28755103 · DOI 10.1007/s40279-017-0762-7",url:"https://pubmed.ncbi.nlm.nih.gov/28755103/",use:"Relación dosis-respuesta entre series semanales y fuerza: volumen semanal medio o alto supera al bajo, en multiarticulares y aislamiento."},
{source:"PubMed / Sports Med",type:"Revisión narrativa",year:2021,title:"No Time to Lift? Designing Time-Efficient Training Programs for Strength and Hypertrophy: A Narrative Review",id:"PMID 34125411 · DOI 10.1007/s40279-021-01490-1",url:"https://pubmed.ncbi.nlm.nih.gov/34125411/",use:"Con poco tiempo: priorizar multiarticulares (empuje, tracción y pierna), mínimo 4 series semanales por músculo; el volumen semanal pesa más que la frecuencia."},
{source:"PubMed / PeerJ",type:"Ensayo controlado aleatorizado",year:2024,title:"Gaining more from doing less? The effects of a one-week deload period during supervised resistance training on muscular adaptations",id:"PMID 38274324 · DOI 10.7717/peerj.16777",url:"https://pubmed.ncbi.nlm.nih.gov/38274324/",use:"Parar por completo una semana a mitad del programa no cambió la hipertrofia pero empeoró la fuerza: la descarga reduce volumen sin dejar de entrenar."},
{source:"PubMed / Med Sci Sports Exerc",type:"Ensayo controlado aleatorizado",year:2011,title:"Exercise dosing to retain resistance training adaptations in young and older adults",id:"PMID 21131862 · DOI 10.1249/MSS.0b013e318207c15d",url:"https://pubmed.ncbi.nlm.nih.gov/21131862/",use:"Un tercio (y hasta un noveno) de la dosis mantuvo la hipertrofia en jóvenes, pero no en mayores de 60: base de la descarga y del mantenimiento."},
{source:"PubMed / Sports Med",type:"Revisión",year:2017,title:"A Review of the Acute Effects and Long-Term Adaptations of Single- and Multi-Joint Exercises during Resistance Training",id:"PMID 27677913 · DOI 10.1007/s40279-016-0627-5",url:"https://pubmed.ncbi.nlm.nih.gov/27677913/",use:"En brazos, sumar monoarticulares a un programa de multiarticulares no dio más tamaño ni fuerza a largo plazo; útiles para lumbares o desequilibrios."},
{source:"PubMed / J Strength Cond Res",type:"Ensayo intra-sujeto",year:2025,title:"Pectoralis Clavicular and Sternocostal Thicknesses Increase Similarly in Response to One and Three Sets of Pec Deck Resistance Training in Untrained Young Men",id:"PMID 40266636 · DOI 10.1519/JSC.0000000000005045",url:"https://pubmed.ncbi.nlm.nih.gov/40266636/",use:"Las aperturas (pec deck) hicieron crecer por igual la porción clavicular y la esternocostal del pectoral; 1 y 3 series dieron resultados similares en principiantes."},
{source:"PubMed / J Strength Cond Res",type:"Ensayo controlado aleatorizado",year:2026,title:"Comparison of Muscle Hypertrophy and Strength Adaptations Induced by Back Squat and Leg Extension Resistance Exercises",id:"PMID 41379528 · DOI 10.1519/JSC.0000000000005338",url:"https://pubmed.ncbi.nlm.nih.gov/41379528/",use:"En 63 mujeres: la extensión de piernas hizo crecer más el recto femoral y la sentadilla, más el vasto lateral distal. Base para combinar ambos patrones."},
{source:"PubMed / J Strength Cond Res",type:"Ensayo intra-sujeto (resonancia)",year:2026,title:"Regional Hypertrophy of the Gluteal Muscles Is Task-Specific: Differential Responses to 10 Weeks of Hip Extension Versus Hip Abduction Training",id:"PMID 42842490 · DOI 10.1519/JSC.0000000000005701",url:"https://pubmed.ncbi.nlm.nih.gov/42842490/",use:"La extensión de cadera creció más el glúteo mayor (sobre todo distal) y no el medio/menor; la abducción creció el glúteo mayor proximal y algo el medio/menor."},
{source:"PubMed / J Sports Sci",type:"Ensayo intra-sujeto (resonancia)",year:2026,title:"Exercise-specific preferential hypertrophy of individual elbow flexor muscles after incline versus preacher dumbbell curl training",id:"PMID 42829982 · DOI 10.1080/02640414.2026.2741751",url:"https://pubmed.ncbi.nlm.nih.gov/42829982/",use:"El curl inclinado favoreció al bíceps braquial y el predicador al braquial y braquiorradial; el total de flexores del codo fue similar."},
];
const EVIDENCE_DATABASES=[
{name:"PubMed / MEDLINE",url:"https://pubmed.ncbi.nlm.nih.gov/",role:"Búsqueda principal de literatura biomédica, ensayos, revisiones y meta-análisis."},
{name:"Cochrane Library",url:"https://www.cochranelibrary.com/",role:"Confirmación y contraste de revisiones sistemáticas cuando existe evidencia Cochrane pertinente."},
{name:"SPORTDiscus",url:"https://about.ebsco.com/products/research-databases/sportdiscus",role:"Ampliación específica de literatura de ciencias del deporte y medicina deportiva."},
{name:"PEDro",url:"https://pedro.org.au/",role:"Comprobación de ensayos/revisiones relevantes en fisioterapia y evaluación de calidad metodológica."},
{name:"Scopus",url:"https://www.scopus.com/",role:"Rastreo de literatura, citas y trabajos relacionados."},
{name:"Web of Science",url:"https://www.webofscience.com/",role:"Rastreo de literatura y redes de citación con indexación editorial."},
{name:"ACSM",url:"https://acsm.org/",role:"Position stands y guías profesionales para traducir evidencia a práctica."},
{name:"NSCA",url:"https://www.nsca.com/about-us/position-statements/",role:"Position statements de fuerza y acondicionamiento."},
{name:"BJSM",url:"https://bjsm.bmj.com/",role:"Medicina deportiva y síntesis de evidencia."},
{name:"JOSPT",url:"https://www.jospt.org/",role:"Evidencia aplicada a ejercicio, movimiento, dolor y rehabilitación cuando corresponde."},
{name:"Google Scholar",url:"https://scholar.google.com/",role:"Descubrimiento y rastreo de citas; todo estudio localizado allí debe verificarse en la fuente editorial o base primaria antes de entrar al registro."},
{name:"PMC (PubMed Central)",url:"https://pmc.ncbi.nlm.nih.gov/",role:"Texto completo gratuito cuando el artículo biomédico está depositado en PMC."}
];
const EVIDENCE_KEYS={
 acsm2026:"PMID 41843416",dose2026:"PMID 41343037",bjsm2023:"PMID 37414459",rir2024:"PMID 38970765",
 failure2023:"PMID 36334240",failure2022:"PMID 33497853",rest2024:"PMID 39205815",periodization2022:"PMID 35044672",
 fullbody2024:"PMID 38595233",load2021:"PMID 33874848",order2021:"PMID 32077380",concurrent2026:"PMID 41762427",screening2015:"PMID 26473759",volumeModel2024:"PMCID PMC11239729",autoregulation2022:"PMID 35038063",setProgression2025:"PMID 39869076",individualDose2026:"PMCID PMC13457492",volumeProgression2025:"PMID 39665246",
 perSession2026:"PMID 43155272",volumeReview2022:"PMID 35291645",variation2022:"PMID 35438660",regionalVar2021:"PMID 33440446",rectusFemoris2021:"PMID 34743671",squatDepth2019:"PMID 31230110",hamstringsLength2021:"PMID 33009197",tricepsOverhead2023:"PMID 35819335",calvesLength2023:"PMID 38156065",inclineBench2020:"PMID 32922646",gluteHipThrust2023:"PMID 37877099",deltoidEmg2020:"PMID 33312291",individualVolume2022:"PMID 32108724",volumeJump2026:"PMID 42461790",deltoidRaise2020:"PMID 32824894",gluteMeta2025:"PMID 40276368",fatigueFramework2026:"PMID 43081354",bicepsDose2019:"PMID 30160627",quadDose2022:"PMID 32058362",highVolume2022:"PMID 31868813",setProgression2024:"PMID 37796222",progressionFreq2026:"PMID 43044063",calfDose2024:"PMID 38684187",
 weeklyDose2017:"PMID 27433992",frequency2019:"PMID 30558493",exerciseVariation2014:"PMID 24832974",variedExercises2025:"PMID 39388663",
 setsStrength2009:"PMID 19661829",setsHypertrophy2010:"PMID 20300012",weeklySets2017:"PMID 28755103",timeEfficient2021:"PMID 34125411",deload2024:"PMID 38274324",maintenance2011:"PMID 21131862",singleMultiJoint2017:"PMID 27677913",
 pecDeck2025:"PMID 40266636",quadSquatLE2026:"PMID 41379528",gluteRegional2026:"PMID 42842490",elbowFlexors2026:"PMID 42829982"
};
const EVIDENCE_IMPACT={
 marcoGeneral:{fuentes:["acsm2026","bjsm2023"],porQue:"Marco general de prescripción de fuerza en adultos sanos y validez de múltiples configuraciones."},
 repRange:{fuentes:["load2021","acsm2026"],porQue:"Cargas altas favorecen fuerza máxima; hipertrofia responde a un espectro amplio de repeticiones."},
 targetRir:{fuentes:["rir2024","failure2023","failure2022", "fatigueFramework2026"],porQue:"Proximidad al fallo controlada mediante RIR sin exigir fallo muscular obligatorio."},
 rest:{fuentes:["rest2024"],porQue:"Descanso entre series como objetivo adaptable al contexto y al nivel de carga."},
 volumeDose:{fuentes:["dose2026","volumeModel2024","individualDose2026","weeklyDose2017","weeklySets2017","volumeReview2022", "individualVolume2022", "fatigueFramework2026", "bicepsDose2019", "quadDose2022", "highVolume2022", "calfDose2024"],porQue:"Dosis semanal modelada con rendimientos decrecientes y ajuste no lineal según nivel."},
 distribucion:{fuentes:["fullbody2024","frequency2019","bjsm2023"],porQue:"Full Body o Split según días y preferencias manteniendo una dosis semanal equivalente."},
 orden:{fuentes:["order2021"],porQue:"Ejercicios prioritarios al inicio de la sesión cuando el objetivo es fuerza."},
 faseSemanal:{fuentes:["periodization2022"],porQue:"Estructura progresiva de 6 semanas para modular carga, RIR y fatiga."},
 progresionSeries:{fuentes:["setProgression2025","volumeProgression2025","autoregulation2022", "volumeJump2026", "individualVolume2022", "setProgression2024", "progressionFreq2026"],porQue:"Progresión primero con repeticiones y carga (doble progresión). Las semanas 3 y 5 son puntos de revisión: solo se suma +1 serie al grupo que se estancó con el RIR objetivo; si faltan registros queda pendiente."},
 descargaFatiga:{fuentes:["autoregulation2022","periodization2022","failure2022","deload2024","maintenance2011"],porQue:"Reducción de dosis (×0.65) y RIR conservador en Semana 6 para disipar fatiga sin fallo."},
 cardioConcurrente:{fuentes:["concurrent2026"],porQue:"Cardio de bajo impacto con modalidad, volumen semanal y separación respecto a fuerza."},
 cribado:{fuentes:["screening2015"],porQue:"Cribado orientativo de salud y síntomas previos; no constituye autorización médica."},
 variedadRegional:{fuentes:["variation2022", "regionalVar2021", "exerciseVariation2014", "variedExercises2025", "inclineBench2020", "deltoidEmg2020", "deltoidRaise2020"],porQue:"Combinar patrones y porciones complementarias por grupo muscular favorece la cobertura regional sin variación aleatoria ni redundancia; en fuerza prima la especificidad."},
 longitudMuscularBiarticular:{fuentes:["rectusFemoris2021", "hamstringsLength2021", "tricepsOverhead2023", "calvesLength2023"],porQue:"Los músculos biarticulares (recto femoral, isquiosurales, cabeza larga del tríceps y gastrocnemio) se benefician de ángulos y longitudes específicas que los compuestos solos no cubren por completo."},
 volumenPorSesion:{fuentes:["perSession2026", "weeklyDose2017", "weeklySets2017", "setsStrength2009", "setsHypertrophy2010", "frequency2019", "variedExercises2025", "exerciseVariation2014", "timeEfficient2021", "singleMultiJoint2017", "deload2024", "maintenance2011", "volumeReview2022", "dose2026"],porQue:"Conclusión de la evidencia: no hay un número fijo de series por ejercicio ni de ejercicios por músculo. Manda el volumen semanal de cada músculo (weeklyDose2017, weeklySets2017, dose2026), que sale del objetivo, el nivel y la semana del bloque; repartirlo en más o menos días rinde parecido (frequency2019). Por ejercicio, 2-3 series dan la mayor parte del beneficio y 4-6 no difieren de 2-3 (setsStrength2009, setsHypertrophy2010), y en una misma sesión cada serie extra rinde menos (perSession2026: ~11 series fraccionales por músculo). Por eso el motor sube primero cada ejercicio a 3 series, luego suma una variante que aporte un patrón o porción nueva (exerciseVariation2014, variedExercises2025) y solo si aún falta volumen llega a 4 series en multiarticulares (3 en aislamiento y en principiantes). Con poco tiempo prioriza multiarticulares con más series (timeEfficient2021, singleMultiJoint2017) y en la descarga reduce volumen sin dejar de entrenar (deload2024, maintenance2011)."},
 coberturaRegional:{fuentes:["inclineBench2020","pecDeck2025","quadSquatLE2026","rectusFemoris2021","gluteRegional2026","gluteHipThrust2023","hamstringsLength2021","elbowFlexors2026","tricepsOverhead2023","calvesLength2023","deltoidEmg2020","squatDepth2019","variation2022","singleMultiJoint2017","acsm2026", "gluteMeta2025", "deltoidRaise2020"],porQue:"Cada región muscular con evidencia se cubre sin redundancia: pectoral clavicular y esternocostal (inclineBench2020, pecDeck2025), vastos y recto femoral (quadSquatLE2026, rectusFemoris2021), glúteo mayor y medio (gluteRegional2026, gluteHipThrust2023), isquios por flexión de rodilla (hamstringsLength2021), bíceps, braquial y braquiorradial (elbowFlexors2026), cabeza larga del tríceps (tricepsOverhead2023) y gastrocnemio (calvesLength2023). Las regiones con solo biomecánica o EMG se cubren con menor exigencia, y no se inventan dosis por porción."},
 coberturaArticular:{fuentes:["squatDepth2019", "gluteHipThrust2023", "deltoidEmg2020", "deltoidRaise2020", "gluteMeta2025"],porQue:"Asegura equilibrio articular y cobertura de abductores (glúteo medio), aductores y las tres cabezas del deltoides, corrigiendo sinergistas reales."}
};
function evidenceRefsFromImpact(paramKeys){
 const keys=Array.isArray(paramKeys)?paramKeys:[paramKeys];
 const out=[];
 keys.forEach(k=>{
  if(EVIDENCE_IMPACT[k])out.push(...EVIDENCE_IMPACT[k].fuentes);
  else if(EVIDENCE_KEYS[k])out.push(k);
 });
 return Array.from(new Set(out));
}
const TRAINING_RULES={
 "Ganar fuerza general":{repRange:[4,8],targetRir:"2",rest:"2-4 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","orden"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","orden"])},
 "Ganar masa muscular":{repRange:[6,15],targetRir:"1-3",rest:"1.5-3 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion"])},
 "Recomposición corporal":{repRange:[6,15],targetRir:"2-3",rest:"1.5-3 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cardioConcurrente"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cardioConcurrente"])},
 "Bajar grasa":{repRange:[6,15],targetRir:"2-3",rest:"1.5-3 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cardioConcurrente"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cardioConcurrente"])},
 "Salud general":{repRange:[8,15],targetRir:"3",rest:"1-3 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion"])},
 "Volver a entrenar":{repRange:[8,15],targetRir:"3-4",rest:"1-3 min",impactParams:["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cribado"],evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","repRange","targetRir","rest","volumeDose","distribucion","cribado"])}
};

function goalRule(goal){return TRAINING_RULES[goal]||TRAINING_RULES["Salud general"];}
function rangeText(a,b){return a===b?String(a):a+"-"+b;}
function evidenceRefText(refs){
  return Array.from(new Set((Array.isArray(refs)?refs:[]).map(ref=>EVIDENCE_KEYS[ref]||ref).filter(Boolean))).join(", ");
}
function periodizationForWeek(goal,weekIndex){
  const g=goalRule(goal),i=Math.max(0,Math.min(5,Number(weekIndex)||0));
  const phases=[
    {
      phase:"Semana 1 · Base",loadLevel:"Moderado",rir:g.targetRir,volumeFactor:1,repRange:[g.repRange[0],g.repRange[1]],
      impactParams:["marcoGeneral","faseSemanal"],
      evidenceRefs:evidenceRefsFromImpact(["marcoGeneral","faseSemanal"])
    },
    {
      phase:"Semana 2 · Progresión",loadLevel:"Moderado",rir:"2-3",volumeFactor:1,repRange:[g.repRange[0],g.repRange[1]],
      impactParams:["faseSemanal","autoregulation2022","rir2024"],
      evidenceRefs:evidenceRefsFromImpact(["faseSemanal","autoregulation2022","rir2024"])
    },
    {
      phase:"Semana 3 · Progresión de dosis",loadLevel:"Moderado",rir:["Ganar fuerza general","Ganar masa muscular"].includes(goal)?"1-2":"2",volumeFactor:1.05,volumeProgression:true,repRange:["Ganar fuerza general"===goal?4:6,"Ganar fuerza general"===goal?6:12],
      impactParams:["volumeDose","progresionSeries"],
      evidenceRefs:evidenceRefsFromImpact(["dose2026","volumeModel2024","progresionSeries"])
    },
    {
      phase:"Semana 4 · Intensificación",loadLevel:goal==="Ganar fuerza general"?"Alto":"Moderado",rir:["Ganar fuerza general","Ganar masa muscular"].includes(goal)?"1-2":g.targetRir,volumeFactor:1.05,repRange:["Ganar fuerza general"===goal?3:6,"Ganar fuerza general"===goal?6:10],
      impactParams:["repRange","targetRir","faseSemanal","individualDose2026"],
      evidenceRefs:evidenceRefsFromImpact(["load2021","rir2024","faseSemanal","individualDose2026"])
    },
    {
      phase:"Semana 5 · Consolidación",loadLevel:"Moderado",rir:["Ganar fuerza general","Ganar masa muscular"].includes(goal)?"1-2":g.targetRir,volumeFactor:1,volumeProgression:true,repRange:["Ganar fuerza general"===goal?4:6,"Ganar fuerza general"===goal?7:12],
      impactParams:["progresionSeries","volumeDose"],
      evidenceRefs:evidenceRefsFromImpact(["progresionSeries","dose2026"])
    },
    {
      phase:"Semana 6 · Reducción de fatiga",loadLevel:"Moderado",rir:"3-4",volumeFactor:0.65,repRange:[Math.max(6,g.repRange[0]),Math.min(15,g.repRange[1]+2)],
      impactParams:["descargaFatiga","faseSemanal"],
      evidenceRefs:evidenceRefsFromImpact(["descargaFatiga","faseSemanal"])
    }
  ];
  return {...phases[i],weekIndex:i};
}
function buildExerciseEvidenceTrace(e,goal,phase,extra={}){
  const trace=[];
  if((e.group||"")==="Cardio/recuperación"){
    trace.push({param:"cardioConcurrente",value:`${e.reps||e.baseReps||"20-35 min"} · ${e.rest||"Suave/moderado"}`,fuentes:EVIDENCE_IMPACT.cardioConcurrente.fuentes,porQue:EVIDENCE_IMPACT.cardioConcurrente.porQue});
    return trace;
  }
  trace.push({param:"repRange",value:e.reps||rangeText(phase.repRange[0],phase.repRange[1]),fuentes:EVIDENCE_IMPACT.repRange.fuentes,porQue:EVIDENCE_IMPACT.repRange.porQue});
  trace.push({param:"targetRir",value:`RIR ${e.targetRir||phase.rir}`,fuentes:EVIDENCE_IMPACT.targetRir.fuentes,porQue:EVIDENCE_IMPACT.targetRir.porQue});
  trace.push({param:"rest",value:e.rest||goalRule(goal).rest,fuentes:EVIDENCE_IMPACT.rest.fuentes,porQue:EVIDENCE_IMPACT.rest.porQue});
  trace.push({param:"volumeDose",value:`${e.sets||3} series${e.marginalDoseNote?" · "+e.marginalDoseNote:""}`,fuentes:EVIDENCE_IMPACT.volumeDose.fuentes,porQue:EVIDENCE_IMPACT.volumeDose.porQue});
  trace.push({param:"distribucion",value:extra.distributionLabel||"Distribución semanal",fuentes:EVIDENCE_IMPACT.distribucion.fuentes,porQue:EVIDENCE_IMPACT.distribucion.porQue});
  const isDeload=phase.weekIndex===5;
  trace.push({
    param:isDeload?"descargaFatiga":"faseSemanal",
    value:phase.phase,
    fuentes:phase.evidenceRefs,
    porQue:isDeload?EVIDENCE_IMPACT.descargaFatiga.porQue:EVIDENCE_IMPACT.faseSemanal.porQue
  });
  if(goal==="Ganar fuerza general"){
    trace.push({param:"orden",value:"Compuestos prioritarios primero",fuentes:EVIDENCE_IMPACT.orden.fuentes,porQue:EVIDENCE_IMPACT.orden.porQue});
  }
  if(phase.volumeProgression){
    trace.push({param:"progresionSeries",value:e.volumeProgression?"+1 serie por estancamiento del grupo":"Doble progresión: reps y carga primero; series solo si hay estancamiento",fuentes:EVIDENCE_IMPACT.progresionSeries.fuentes,porQue:EVIDENCE_IMPACT.progresionSeries.porQue});
  }
  if(goal==="Volver a entrenar"||e.restrictionNote||["Amarillo","Rojo"].includes(extra.risk)){
    trace.push({param:"cribado",value:e.restrictionNote||"Orientación de retorno seguro",fuentes:EVIDENCE_IMPACT.cribado.fuentes,porQue:EVIDENCE_IMPACT.cribado.porQue});
  }
  return trace;
}
function evidencePrescription(e,goal,level,loadLevel,weekIndex){
  const rule=goalRule(goal),phase=periodizationForWeek(goal,weekIndex);
  if((e.group||"")==="Cardio/recuperación"){
    const trace=buildExerciseEvidenceTrace(e,goal,phase);
    return{
      suggestedReps:e.baseReps||e.reps||"20-35 min",
      suggestedRest:"Suave/moderado",
      targetRir:"Percepción de esfuerzo cómoda",
      rationale:"El cardio se contextualiza junto con modalidad, volumen, intensidad, frecuencia y proximidad con fuerza.",
      evidenceTrace:trace,
      evidenceRefs:Array.from(new Set(trace.flatMap(t=>t.fuentes))),
      phase:phase.phase
    };
  }
  let low=phase.repRange[0],high=phase.repRange[1];
  if(loadLevel==="Bajo"){low=Math.min(high,low+2);high+=2;}
  if(loadLevel==="Alto"){low=Math.max(3,low-1);}
  const suggestedReps=rangeText(low,high);
  const suggestedRest=(loadLevel==="Alto"||goal==="Ganar fuerza general")?(goal==="Ganar fuerza general"?"2.5-4 min":"2-3 min"):rule.rest;
  const trace=buildExerciseEvidenceTrace({...e,reps:suggestedReps,rest:suggestedRest,targetRir:phase.rir},goal,phase);
  return{
    suggestedReps,
    suggestedRest,
    targetRir:phase.rir,
    rationale:goal==="Ganar fuerza general"?"Fuerza: prioridad a carga, orden de movimientos y RIR, sin requerir fallo.":goal==="Ganar masa muscular"?"Hipertrofia: volumen semanal distribuido, múltiples series, rango amplio de cargas y proximidad al fallo controlada.":"Prescripción adaptable al objetivo y al rendimiento real; no es un mínimo o máximo fisiológico universal.",
    evidenceTrace:trace,
    evidenceRefs:Array.from(new Set(trace.flatMap(t=>t.fuentes))),
    phase:phase.phase
  };
}
function concurrentCardioPlan(goal,weekdaySchedule,level,profile={}){
  if(!["Bajar grasa","Recomposición corporal"].includes(goal))return null;
  const lvl=["Principiante","Intermedio","Avanzado"].includes(level)?level:"Intermedio";
  const place=profile?.place||"Gimnasio";
  const painZone=String(profile?.painZone||"Ninguna");
  const lowerJointPain=(painZone==="Rodilla"||painZone==="Tobillo")&&Number(profile?.painLevel||0)>0;
  let modality;
  if(place==="Casa"){
    modality=lowerJointPain
      ?"Bicicleta estática suave (si disponible) o caminata en plano de bajo impacto"
      :"Caminata al aire libre a paso vivo (o bicicleta si disponible)";
  }else{
    modality=lowerJointPain
      ?"Bicicleta estática o elíptica (priorizando bajo impacto articular)"
      :"Bicicleta estática, elíptica o caminata inclinada en cinta";
  }
  const volumeTable={
    "Bajar grasa":{
      Principiante:{sessionsPerWeek:2,durationMin:"20-25 min",intensity:"Zona moderada conversable (RPE 4-5/10)"},
      Intermedio:{sessionsPerWeek:3,durationMin:"25-30 min",intensity:"Zona moderada conversable (RPE 5-6/10)"},
      Avanzado:{sessionsPerWeek:3,durationMin:"30-35 min",intensity:"Zona moderada sostenible (RPE 5-6/10)"}
    },
    "Recomposición corporal":{
      Principiante:{sessionsPerWeek:2,durationMin:"20 min",intensity:"Zona suave-moderada conversable (RPE 4-5/10)"},
      Intermedio:{sessionsPerWeek:2,durationMin:"25-30 min",intensity:"Zona moderada conversable (RPE 5/10)"},
      Avanzado:{sessionsPerWeek:3,durationMin:"25-30 min",intensity:"Zona moderada conversable (RPE 5-6/10)"}
    }
  };
  const cfg=volumeTable[goal][lvl];
  const strengthSet=new Set((Array.isArray(weekdaySchedule)?weekdaySchedule:[]).map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7));
  const freeIndices=[0,1,2,3,4,5,6].filter(i=>!strengthSet.has(i));
  let recommendedIndices=[];
  let separationRule="";
  if(freeIndices.length>=cfg.sessionsPerWeek){
    const step=freeIndices.length/cfg.sessionsPerWeek;
    for(let k=0;k<cfg.sessionsPerWeek;k++)recommendedIndices.push(freeIndices[Math.min(freeIndices.length-1,Math.floor(k*step))]);
    recommendedIndices=Array.from(new Set(recommendedIndices)).sort((a,b)=>a-b);
    separationRule="Colocar en días libres de fuerza para minimizar interferencia de fatiga.";
  }else if(freeIndices.length>0){
    recommendedIndices=[...freeIndices];
    const freeLabels=freeIndices.map(i=>WEEKDAYS_ES[i]).join(", ");
    separationRule=`Prioriza los días libres (${freeLabels}). Para sesiones adicionales en día de fuerza, separa ≥6 h o colócalas tras sesiones de torso y lejos de pierna.`;
  }else{
    separationRule="Separa el cardio ≥6 h de la fuerza o colócalo tras sesiones de torso y lejos del trabajo de pierna.";
  }
  return{
    active:true,
    goal,
    level:lvl,
    place,
    modality,
    sessionsPerWeek:cfg.sessionsPerWeek,
    durationMin:cfg.durationMin,
    intensity:cfg.intensity,
    freeDays:freeIndices.map(i=>WEEKDAYS_ES[i]),
    recommendedDays:recommendedIndices.map(i=>WEEKDAYS_ES[i]),
    separationRule,
    evidenceRefs:evidenceRefsFromImpact(["cardioConcurrente"]),
    rationale:"Cardio concurrente de bajo impacto con volumen moderado y separación temporal para reducir interferencia con la fuerza."
  };
}
function prescriptionSets(e,goal,level,weekIndex){
  const base=Math.max(1,Number(e.sets)||3),phase=periodizationForWeek(goal,weekIndex);
  let sets=base;
  if(level==="Principiante")sets=Math.min(sets,3);
  if(goal==="Salud general"||goal==="Volver a entrenar")sets=Math.min(sets,3);
  return Math.max(1,Math.round(sets*phase.volumeFactor));
}
const INDIRECT_SET_FACTOR=0.5;
function volumeBandForGoal(goal,group){
  const major=new Set(["Pierna anterior","Pierna posterior/glúteo","Pecho","Espalda","Hombro"]);
  const small=new Set(["Bíceps","Tríceps","Gemelos","Abdomen"]);
  if(group==="Cardio/recuperación"||group==="General")return [0,0];
  // Operational starting bands used by the engine to distribute weekly dose.
  // They are not physiological minimum/maximums and are not copied as exact
  // prescriptions from a single paper; the scientific constraint is the
  // dose-response + diminishing-returns model.
  const bands={
    "Ganar fuerza general":{major:[8,12],small:[6,8]},
    "Ganar masa muscular":{major:[10,14],small:[6,10]},
    "Recomposición corporal":{major:[8,12],small:[6,8]},
    "Bajar grasa":{major:[8,12],small:[6,8]},
    "Salud general":{major:[6,10],small:[4,6]},
    "Volver a entrenar":{major:[6,8],small:[3,6]}
  };
  const p=bands[goal]||bands["Salud general"];
  return major.has(group)?p.major:small.has(group)?p.small:[0,0];
}
function marginalGainForSet(setNumber,bandMax){
  const s=Math.max(1,Number(setNumber)||1);
  const cap=Math.max(1,Number(bandMax)||12);
  const raw=Math.exp(-0.14*s);
  return Number((s>cap?raw*0.5:raw).toFixed(4));
}
function nonlinearVolumeTarget(band,level="Intermedio",readinessFactor=1){
  if(!Array.isArray(band)||!band[1])return 0;
  const [low,high]=band;
  const span=Math.max(0,high-low);
  if(span===0)return low;
  const levelPos=level==="Principiante"?0.25:level==="Avanzado"?0.80:0.55;
  const readiness=Math.max(0.75,Math.min(1.15,Number(readinessFactor)||1));
  const rawPos=Math.max(0,Math.min(1,levelPos*readiness));
  const marginalAtPos=marginalGainForSet(low+rawPos*span,high);
  const marginalAtLow=marginalGainForSet(low,high);
  const efficiencyRatio=marginalAtLow>0?Math.min(1,marginalAtPos/marginalAtLow):1;
  const dampedPos=rawPos*(0.88+0.12*efficiencyRatio);
  return Math.max(low,Math.min(high,Math.round(low+span*dampedPos)));
}
function exerciseSecondaryGroups(e){
  if(BIOMECH)return BIOMECH.exerciseSecondaryGroupsV2(e);
  const n=String(e.name||"").toLowerCase(),out=[];
  if(["press banca","press inclinado","press de pecho","fondos","press cerrado"].some(x=>n.includes(x)))out.push(["Tríceps",INDIRECT_SET_FACTOR]);
  if(["jalón","dominadas","remo","pullover"].some(x=>n.includes(x)))out.push(["Bíceps",INDIRECT_SET_FACTOR]);
  if(["peso muerto","curl femoral","hip thrust","patada de glúteo"].some(x=>n.includes(x)))out.push(["Pierna anterior",INDIRECT_SET_FACTOR]);
  if(["prensa","sentadilla","zancadas","búlgara","hack squat","subida al cajón"].some(x=>n.includes(x)))out.push(["Pierna posterior/glúteo",INDIRECT_SET_FACTOR]);
  return out;
}
function calculateEffectiveWeeklySets(plan){
  const direct={},effective={};
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{
    const sets=Math.max(0,Number(e.sets)||0);
    direct[e.group]=(direct[e.group]||0)+sets;
    effective[e.group]=(effective[e.group]||0)+sets;
    exerciseSecondaryGroups(e).forEach(([group,f])=>effective[group]=(effective[group]||0)+sets*f);
  }));
  return{direct,effective};
}
function distributeWeeklySets(plan,goal,level="Intermedio",readinessFactor=1){
  const grouped={};
  plan.forEach(day=>(day.exercises||[]).forEach(e=>(grouped[e.group]||(grouped[e.group]=[])).push(e)));
  Object.entries(grouped).forEach(([group,items])=>{
    const band=volumeBandForGoal(goal,group);if(!band[1])return;
    const isDeload=Number(readinessFactor)<0.8;
    const target=nonlinearVolumeTarget(band,level,readinessFactor);
    const current=items.reduce((s,e)=>s+(Number(e.sets)||0),0);
    if(!isDeload&&current<target){
      let remaining=target-current;
      items.forEach((e,i)=>{
        if(remaining<=0)return;
        const cur=Number(e.sets)||1;
        const room=Math.max(0,5-cur);
        const add=Math.min(room,Math.ceil(remaining/(items.length-i)));
        e.sets=Math.min(5,cur+add);
        remaining-=add;
      });
    }
    const finalTotal=items.reduce((s,e)=>s+(Number(e.sets)||0),0);
    const ratio=finalTotal/band[1];
    const mg=marginalGainForSet(finalTotal,band[1]);
    const doseNote=isDeload
      ?`Semana de descarga (${finalTotal} series directas; fatiga reducida).`
      :finalTotal<=band[0]
        ?`Zona base eficiente (${finalTotal}/${band[1]} series · retorno marginal ${Math.round(mg*100)}%).`
        :ratio<0.85
          ?`Zona eficiente de la curva dosis-respuesta (${finalTotal}/${band[1]} series · retorno marginal ${Math.round(mg*100)}%).`
          :`Cerca de meseta operativa (${finalTotal}/${band[1]} series · rendimientos decrecientes, priorizar calidad).`;
    items.forEach(e=>{e.marginalDoseNote=doseNote;});
  });
  return plan;
}
function isExerciseCompatible(e,profile){
 const place=profile?.place||"Gimnasio",avoidText=String(profile?.avoid||"").toLowerCase(),name=String(e.name||"").toLowerCase(),equipment=String(e.equipment||"").toLowerCase();
 const gymOnly=["máquina","polea","smith","hack squat","peck deck","cinta","bicicleta","elíptica"];
 if(place==="Casa"&&gymOnly.some(x=>equipment.includes(x)))return false;
 const tokens=avoidText.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
 if(tokens.some(token=>token.length>=3&&(name.includes(token)||token.includes(name))))return false;
 return true;
}
function exerciseRestrictionNote(e,profile){
 const zone=String(profile?.painZone||"Ninguna");if(zone==="Ninguna"||Number(profile?.painLevel||0)<=0)return "";
 const n=String(e.name||"").toLowerCase();
 if(zone==="Hombro"&&["press","aperturas","fondos","elevación frontal"].some(x=>n.includes(x)))return"Revisar por molestia declarada de hombro y ajustar si aparece dolor.";
 if(zone==="Rodilla"&&["sentadilla","zancadas","búlgara","prensa","subida al cajón"].some(x=>n.includes(x)))return"Revisar por molestia declarada de rodilla y ajustar rango/carga según tolerancia.";
 if(zone==="Columna lumbar"&&["peso muerto","remo con mancuerna","rack pull"].some(x=>n.includes(x)))return"Revisar por molestia declarada lumbar y ajustar según tolerancia.";
 return "";
}


const EXERCISE_LIBRARY = {
  "Pierna anterior": [
    lib("Prensa","Pierna anterior","Máquina de prensa",4,"8-12","90-120 s","Trabajar cuádriceps y pierna con estabilidad.","Siéntate firme, pies al ancho de hombros, baja controlado y empuja sin bloquear agresivamente las rodillas.","Muy buena opción general para piernas. Ajusta profundidad según comodidad de rodilla y cadera."),
    lib("Extensión de piernas","Pierna anterior","Máquina de extensión",3,"12-15","60-90 s","Aislar cuádriceps.","Extiende las rodillas controlando el movimiento. Pausa breve arriba y baja lento.","No uses rebotes. Si molesta la rodilla, baja carga o acorta rango."),
    lib("Sentadilla goblet","Pierna anterior","Mancuerna o kettlebell",3,"10-12","90 s","Aprender sentadilla con carga simple.","Sostén el peso frente al pecho, baja con control y mantén el torso firme.","Ideal para principiantes. Mantén talones apoyados."),
    lib("Sentadilla en máquina Smith","Pierna anterior","Máquina Smith",3,"8-12","90-120 s","Sentadilla guiada y estable.","Ubícate cómodo bajo la barra, baja controlado y sube sin perder postura.","Útil si la sentadilla libre se siente difícil."),
    lib("Zancadas","Pierna anterior","Peso corporal o mancuernas",3,"8-12 por pierna","90 s","Trabajar piernas y estabilidad.","Da un paso firme, baja controlado y empuja con la pierna delantera.","Empieza sin peso si pierdes equilibrio."),
    lib("Sentadilla búlgara","Pierna anterior","Banco + mancuernas",3,"8-10 por pierna","90-120 s","Trabajo unilateral intenso de pierna.","Apoya el pie trasero en banco, baja controlado y empuja con la pierna delantera.","Ejercicio demandante: empieza liviano."),
    lib("Búlgaras","Pierna anterior","Banco + mancuernas",3,"8-10 por pierna","90-120 s","Trabajo unilateral intenso de pierna.","Apoya el pie trasero en banco, baja controlado y empuja con la pierna delantera.","Ejercicio demandante: empieza liviano."),
    lib("Sentadilla con peso corporal","Pierna anterior","Peso corporal",3,"10-15","60-90 s","Aprender patrón básico de sentadilla.","Baja manteniendo el torso firme y rodillas alineadas con los pies.","Buena opción inicial o de calentamiento."),
    lib("Sentadilla libre","Pierna anterior","Barra libre",3,"6-10","120 s","Trabajar pierna completa y fuerza general.","Barra estable, pies firmes, baja controlado y sube manteniendo torso firme.","Usa solo si dominas técnica. Si no, elige goblet, prensa o Smith."),
    lib("Sentadilla frontal","Pierna anterior","Barra libre o mancuernas",3,"6-10","120 s","Dar énfasis a cuádriceps con torso más vertical.","Sostén la carga al frente, mantén codos altos y baja controlado.","Exige movilidad y postura; empieza liviano."),
    lib("Hack squat","Pierna anterior","Máquina hack",3,"8-12","90-120 s","Trabajar cuádriceps con guía estable.","Apoya espalda en la máquina, baja controlado y empuja sin bloquear fuerte.","Buena alternativa a sentadilla libre."),
    lib("Subida al cajón","Pierna anterior","Cajón o banco bajo",3,"8-12 por pierna","90 s","Pierna, estabilidad y coordinación.","Sube empujando con la pierna apoyada en el cajón y baja controlado.","Usa una altura segura y estable.")
  ],
  "Pierna posterior/glúteo": [
    lib("Hip thrust","Pierna posterior/glúteo","Banco + barra o máquina",4,"8-12","90-120 s","Trabajar principalmente glúteos.","Apoya la espalda en banco, empuja con glúteos y pausa arriba sin arquear la espalda.","Pausa arriba 1 segundo. Si sientes lumbar, baja carga."),
    lib("Curl femoral sentado","Pierna posterior/glúteo","Máquina de curl femoral",3,"10-15","60-90 s","Trabajar isquios con estabilidad.","Flexiona las rodillas y vuelve lento, sin despegar el cuerpo del respaldo.","Controla la bajada para mejor estímulo."),
    lib("Curl femoral acostado","Pierna posterior/glúteo","Máquina de curl femoral acostado",3,"10-15","60-90 s","Trabajar isquios.","Flexiona las piernas sin levantar la cadera y baja lento.","No uses impulso."),
    lib("Peso muerto rumano","Pierna posterior/glúteo","Barra o mancuernas",3,"8-10","120 s","Trabajar glúteos e isquios.","Lleva la cadera atrás, rodillas levemente flexionadas y espalda firme. Sube apretando glúteos.","No necesitas bajar al suelo; baja hasta donde controles."),
    lib("Peso muerto convencional","Pierna posterior/glúteo","Barra",3,"5-8","120-180 s","Trabajar fuerza general de cadena posterior.","Barra cerca del cuerpo, espalda firme, empuja el suelo y sube controlado.","Ejercicio técnico. No usar pesado si hay dolor lumbar o mala técnica."),
    lib("Peso muerto sumo","Pierna posterior/glúteo","Barra",3,"5-8","120-180 s","Variante de peso muerto con postura amplia.","Pies más abiertos, manos dentro de piernas, torso firme y empuje con piernas.","Puede ser más cómodo para algunas caderas, pero requiere técnica."),
    lib("Peso muerto con mancuernas","Pierna posterior/glúteo","Mancuernas",3,"8-12","90-120 s","Aprender bisagra de cadera con carga simple.","Mancuernas a los lados, cadera atrás y espalda firme.","Más amigable que la barra para principiantes."),
    lib("Rack pull / peso muerto parcial","Pierna posterior/glúteo","Barra en rack",3,"5-8","120-180 s","Trabajar parte alta del peso muerto con menor recorrido.","Barra elevada, espalda firme y extensión controlada.","Usar solo si se entiende la técnica."),
    lib("Puente de glúteo","Pierna posterior/glúteo","Peso corporal, barra o mancuerna",3,"12-15","60-90 s","Activar y fortalecer glúteos.","Acostado boca arriba, empuja la cadera hacia arriba apretando glúteos.","Buena opción principiante."),
    lib("Prensa pies altos","Pierna posterior/glúteo","Máquina de prensa",3,"10-12","90 s","Dar más énfasis a glúteos/isquios en prensa.","Coloca los pies un poco más altos en la plataforma y empuja controlado.","No bajes tanto si la pelvis se despega."),
    lib("Patada de glúteo","Pierna posterior/glúteo","Máquina o polea",3,"12-15","60 s","Aislar glúteo.","Empuja la pierna hacia atrás sin mover la zona lumbar.","Controla el movimiento, no balancees."),
    lib("Abducción de cadera","Pierna posterior/glúteo","Máquina de abductores",3,"12-20","60 s","Trabajar glúteo medio.","Abre las piernas controlado y vuelve lento.","Evita rebotes.")
  ],
  "Pecho": [
    lib("Press de pecho en máquina","Pecho","Máquina de pecho",4,"8-12","90 s","Trabajar pecho con movimiento guiado y estable.","Ajusta el asiento, apoya la espalda y empuja al frente sin despegar hombros.","Si molesta el hombro, baja carga o cambia a una máquina más cómoda."),
    lib("Press banca","Pecho","Barra o mancuernas",3,"6-10","120 s","Trabajar pecho y fuerza general.","Acostado en banco, baja controlado al pecho y empuja manteniendo hombros estables.","Usa técnica y rango cómodo."),
    lib("Press inclinado con mancuernas","Pecho","Banco inclinado + mancuernas",3,"8-12","90 s","Dar énfasis al pecho superior.","Banco levemente inclinado, baja mancuernas controlado y empuja sin dolor.","Si molesta el hombro, baja inclinación o carga."),
    lib("Flexiones","Pecho","Peso corporal",3,"8-15","60-90 s","Trabajar pecho y control corporal.","Cuerpo recto, baja controlado y empuja. Puedes apoyar rodillas.","Ajusta dificultad según nivel."),
    lib("Aperturas en máquina","Pecho","Máquina contractor / peck deck",3,"12-15","60-90 s","Aislar pecho.","Junta los brazos al frente sin perder control. Evita estirar demasiado el hombro.","No uses rebotes."),
    lib("Aperturas en polea","Pecho","Poleas",3,"12-15","60-90 s","Trabajar pecho con tensión continua.","Con codos semiflexionados, junta las manos al frente controlando el movimiento.","Mantén hombros estables."),
    lib("Press inclinado en máquina","Pecho","Máquina inclinada",3,"8-12","90 s","Pecho superior con movimiento guiado.","Ajusta asiento, empuja en diagonal y controla la bajada.","Alternativa segura al press inclinado libre."),
    lib("Press con mancuernas plano","Pecho","Banco + mancuernas",3,"8-12","90 s","Pecho y estabilidad.","Baja mancuernas controlado y empuja sin chocar arriba.","Controla hombro y muñeca.")
  ],
  "Espalda": [
    lib("Jalón al pecho","Espalda","Polea alta",4,"8-12","90 s","Trabajar dorsales y espalda.","Tira la barra hacia la parte alta del pecho, baja hombros y evita balancearte.","No lleves la barra detrás de la nuca."),
    lib("Remo sentado","Espalda","Polea baja",3,"10-12","90 s","Trabajar espalda media.","Tira el agarre hacia el abdomen y junta escápulas sin echarte hacia atrás.","Mantén torso estable."),
    lib("Remo en máquina","Espalda","Máquina de remo",3,"8-12","90 s","Espalda con estabilidad.","Apoya el pecho si la máquina lo permite y tira con codos hacia atrás.","Ideal si cuesta la técnica libre."),
    lib("Remo con mancuerna","Espalda","Mancuerna + banco",3,"10 por lado","90 s","Trabajar espalda unilateral.","Apoya una mano en banco y tira la mancuerna hacia la cadera.","Evita rotar el tronco."),
    lib("Dominadas asistidas","Espalda","Máquina asistida o banda",3,"6-10","120 s","Progresar hacia dominadas.","Sube controlado llevando el pecho hacia la barra y baja sin caer.","Usa asistencia suficiente para técnica limpia."),
    lib("Pullover en polea","Espalda","Polea alta",3,"12-15","60-90 s","Enfatizar dorsales.","Con brazos casi estirados, lleva la barra hacia los muslos.","No lo conviertas en tríceps."),
    lib("Face pull","Espalda","Polea + cuerda",3,"12-15","60 s","Espalda alta y hombro posterior.","Tira la cuerda hacia la cara con codos altos y control.","Útil para postura y hombros."),
    lib("Remo pecho apoyado","Espalda","Máquina o banco inclinado",3,"8-12","90 s","Trabajar espalda sin cargar lumbar.","Apoya el pecho y tira los codos hacia atrás.","Buena opción segura.")
  ],
  "Hombro": [
    lib("Press de hombro en máquina","Hombro","Máquina de hombro",3,"8-12","90 s","Trabajar hombros con guía.","Ajusta asiento, empuja sobre la cabeza y baja controlado.","No arquees la espalda."),
    lib("Press hombro con mancuernas","Hombro","Mancuernas",3,"8-12","90 s","Hombro y fuerza general.","Empuja las mancuernas sobre la cabeza con control.","Usa respaldo si pierdes postura."),
    lib("Elevaciones laterales","Hombro","Mancuernas o polea",3,"12-15","60 s","Trabajar deltoide lateral.","Sube los brazos hacia los lados hasta cerca de altura hombro.","Sin impulso ni balanceo."),
    lib("Pájaros / posterior de hombro","Hombro","Mancuernas o máquina",3,"12-15","60 s","Trabajar hombro posterior.","Inclina el torso o usa máquina y abre los brazos con control.","No uses demasiado peso."),
    lib("Face pull","Hombro","Polea + cuerda",3,"12-15","60 s","Hombro posterior y escápulas.","Tira hacia la cara con codos altos y control.","Excelente accesorio preventivo."),
    lib("Elevación frontal","Hombro","Mancuernas o disco",2,"10-15","60 s","Trabajar hombro anterior.","Eleva el peso al frente hasta altura hombro.","No abusar si ya haces mucho press."),
    lib("Máquina de hombro lateral","Hombro","Máquina de elevación lateral",3,"12-15","60 s","Deltoide lateral guiado.","Ajusta asiento y sube controlado.","Fácil de usar."),
    lib("Encogimientos","Hombro","Mancuernas o barra",3,"10-15","60-90 s","Trabajar trapecio.","Sube hombros hacia arriba y baja lento.","Opcional, no prioridad para todos.")
  ],
  "Bíceps": [
    lib("Curl bíceps con mancuernas","Bíceps","Mancuernas",3,"10-15","60 s","Trabajar bíceps.","Sube las mancuernas sin balancear el cuerpo y baja lento.","Codos relativamente quietos."),
    lib("Curl bíceps en polea","Bíceps","Polea baja",3,"10-15","60 s","Bíceps con tensión constante.","Toma la barra o cuerda y flexiona los codos controlado.","Muy buena opción para control."),
    lib("Curl martillo","Bíceps","Mancuernas",3,"10-12","60 s","Trabajar bíceps/braquial.","Palmas enfrentadas, sube y baja controlado.","No balancees."),
    lib("Curl predicador","Bíceps","Banco predicador o máquina",3,"10-12","60-90 s","Bíceps con apoyo.","Apoya brazos y flexiona sin despegar codos.","No hiperextiendas abajo."),
    lib("Curl barra Z","Bíceps","Barra Z",3,"8-12","60-90 s","Bíceps con barra cómoda.","Flexiona los codos manteniendo postura firme.","Útil si la barra recta molesta muñecas."),
    lib("Curl inclinado","Bíceps","Banco inclinado + mancuernas",2,"10-12","60 s","Bíceps en posición estirada.","Apoya espalda en banco inclinado y sube controlado.","Solo si no molesta hombro/codo.")
  ],
  "Tríceps": [
    lib("Tríceps en polea","Tríceps","Polea alta",3,"10-15","60 s","Trabajar tríceps simple y seguro.","Codos pegados al cuerpo, extiende hacia abajo y vuelve lento.","No balancees el torso."),
    lib("Extensión de tríceps con cuerda","Tríceps","Polea + cuerda",3,"10-15","60 s","Tríceps con buena libertad de muñeca.","Extiende hacia abajo y abre levemente la cuerda al final.","Controla la vuelta."),
    lib("Extensión sobre cabeza","Tríceps","Mancuerna o polea",3,"10-15","60 s","Trabajar cabeza larga del tríceps.","Lleva el peso detrás de la cabeza y extiende los codos.","Evita si molesta hombro."),
    lib("Fondos asistidos","Tríceps","Máquina asistida",3,"8-12","90 s","Tríceps y empuje.","Baja hasta rango cómodo y empuja sin dolor.","No bajes profundo si molesta hombro."),
    lib("Press cerrado en máquina","Tríceps","Máquina de press",3,"8-12","90 s","Empuje con énfasis en tríceps.","Usa agarre más cerrado y empuja controlado.","Alternativa estable."),
    lib("Patada de tríceps","Tríceps","Mancuerna o polea",2,"12-15","60 s","Accesorio liviano de tríceps.","Inclina torso, codo fijo y extiende atrás.","Mejor con cargas moderadas.")
  ],
  "Abdomen": [
    lib("Plancha","Abdomen","Colchoneta",3,"20-45 s","60 s","Mejorar estabilidad del core.","Codos bajo hombros, abdomen firme y cuerpo recto.","No hundas la cadera."),
    lib("Crunch","Abdomen","Colchoneta",3,"12-20","60 s","Trabajar abdomen simple.","Flexiona el abdomen sin tirar del cuello.","Controlado, sin impulso."),
    lib("Abdominal en máquina","Abdomen","Máquina abdominal",3,"12-15","60 s","Abdomen con movimiento guiado.","Ajusta la máquina y flexiona el tronco controlado.","No tires solo con brazos."),
    lib("Elevación de piernas","Abdomen","Banco o paralelas",3,"10-15","60 s","Trabajar abdomen y control pélvico.","Eleva rodillas o piernas sin balancearte.","Empieza con rodillas flexionadas."),
    lib("Dead bug","Abdomen","Colchoneta",3,"8-12 por lado","60 s","Control lumbar y coordinación.","Espalda baja estable mientras mueves brazo y pierna contraria.","Lento y controlado."),
    lib("Pallof press","Abdomen","Polea o banda",3,"10-12 por lado","60 s","Resistir rotación del tronco.","Empuja al frente sin dejar que el cuerpo rote.","Muy bueno y seguro."),
    lib("Crunch en polea","Abdomen","Polea alta",3,"10-15","60 s","Abdomen con carga.","Arrodillado, flexiona el abdomen llevando codos hacia abajo.","No tires solo con brazos."),
    lib("Russian twist suave","Abdomen","Peso corporal o disco liviano",2,"12-20","60 s","Rotación controlada.","Gira el tronco suavemente de lado a lado.","Evita si molesta lumbar.")
  ],
  "Cardio/recuperación": [
    lib("Caminata inclinada","Cardio/recuperación","Cinta",1,"20-35 min","Suave","Mejorar salud cardiovascular.","Camina a ritmo conversable con inclinación moderada.","Debe sentirse sostenible."),
    lib("Bicicleta estática","Cardio/recuperación","Bicicleta",1,"20-35 min","Suave/moderado","Cardio de bajo impacto.","Pedalea a ritmo constante.","Buena si molestan rodillas o tobillos."),
    lib("Elíptica","Cardio/recuperación","Elíptica",1,"20-35 min","Suave/moderado","Cardio general de bajo impacto.","Mantén postura estable y ritmo cómodo.","No hace falta ir al máximo."),
    lib("Caminata al aire libre","Cardio/recuperación","Sin equipo",1,"20-45 min","Suave","Salud general y adherencia.","Camina a paso cómodo.","Excelente para principiantes."),
    lib("Movilidad general","Cardio/recuperación","Colchoneta",1,"8-12 min","Suave","Recuperación y movilidad.","Realiza movimientos suaves de cadera, hombros y columna.","No fuerces rangos."),
    lib("Respiración + movilidad","Cardio/recuperación","Colchoneta",1,"5-10 min","Suave","Bajar estrés y recuperar.","Respira profundo y combina movilidad suave.","Ideal para día rojo o descarga.")
  ],
  "Gemelos": [
    lib("Gemelos de pie","Gemelos","Máquina de gemelos o escalón",4,"10-15","60-90 s","Trabajar principalmente gastrocnemio.","Sube los talones, pausa arriba y baja lento buscando rango completo.","Mantén rodillas extendidas y evita rebotes."),
    lib("Gemelos sentado","Gemelos","Máquina de gemelos sentado",4,"12-20","60-90 s","Trabajar sóleo y resistencia local de pantorrilla.","Siéntate firme, empuja con la punta de los pies y baja controlado.","Ideal para complementar gemelos de pie."),
    lib("Gemelos en prensa","Gemelos","Máquina de prensa",3,"12-20","60-90 s","Trabajar gemelos usando la prensa.","Coloca la punta de los pies en la plataforma y mueve solo el tobillo.","No bloquees ni rebotes."),
    lib("Gemelos unilateral","Gemelos","Escalón o mancuerna",3,"10-15 por pierna","60 s","Equilibrar fuerza entre piernas.","Realiza el movimiento con una pierna, sube y baja lento.","Usa apoyo si pierdes estabilidad."),
    lib("Gemelos en Smith","Gemelos","Máquina Smith + plataforma",3,"10-15","60-90 s","Cargar gemelos de forma estable.","Barra sobre trapecios, puntas en plataforma y eleva talones.","Usa carga moderada y rango completo.")
  ],
  "General": [
    lib("Ejercicio personalizado","General","Equipo a definir",3,"10-12","90 s","Agregar un ejercicio no listado.","Describe el ejercicio, selecciona grupo muscular y registra la ejecución.","Úsalo cuando Martin entregue una indicación específica.")
  ]
};

function lib(name, group, equipment, sets, reps, rest, objective, how, recommendation){
  return {name, group, equipment, sets, reps, rest, baseReps: reps, baseRest: rest, loadLevel: "Moderado", objective, how, recommendation, note: recommendation};
}

// Motor biomecánico (motor-biomecanico.js): selección por patrón/porción, tope de series por ejercicio y sustitución real en Casa.
const BIOMECH=(typeof globalThis!=="undefined"&&globalThis.PrimeBiomechanicsV2)||null;
(function mergeBiomechLibrary(){
  if(!BIOMECH||!BIOMECH.EXERCISE_LIBRARY_V2)return;
  Object.entries(BIOMECH.EXERCISE_LIBRARY_V2).forEach(([group,items])=>{
    if(!EXERCISE_LIBRARY[group])EXERCISE_LIBRARY[group]=[];
    const list=EXERCISE_LIBRARY[group];
    (items||[]).forEach(item=>{
      const i=list.findIndex(x=>x.name===item.name);
      if(i>=0)list[i]={...list[i],pattern:item.pattern,mechanics:item.mechanics,biarticular:item.biarticular,portion:item.portion,homeCompatible:item.homeCompatible,secondaryGroups:item.secondaryGroups};
      else list.push({...item});
    });
  });
})();

function applyLoadToExercise(e,level,context={}){
 e.loadLevel=level||e.loadLevel||"Moderado";
 const goal=context.goal||state?.planMeta?.goal||"Salud general";
 const p=evidencePrescription(e,goal,context.level||state?.planMeta?.level||"Intermedio",e.loadLevel,Number(context.weekIndex??0));
 e.suggestedReps=p.suggestedReps;e.suggestedRest=p.suggestedRest;e.targetRir=p.targetRir;e.trainingRationale=p.rationale;
 e.evidenceTrace=p.evidenceTrace||[];
 e.evidenceRefs=p.evidenceRefs||goalRule(goal).evidenceRefs;
 e.periodizationNote=p.periodizationNote||p.phase||"";
 e.loadGuide=e.loadLevel==="Alto"?"Carga desafiante: prioriza técnica y usa el RIR objetivo.":"Carga liviana/moderada: punto de partida adaptable al objetivo y al contexto.";
 if(!e.userOverrideReps)e.reps=e.suggestedReps||e.baseReps||e.reps;
 if(!e.userOverrideRest)e.rest=e.suggestedRest||e.baseRest||e.rest;
 return e;
}

let FALLBACK_ID_SEQ=0;
function makeExerciseFromLibrary(item){
  const e = {
    id: globalThis.crypto&&typeof globalThis.crypto.randomUUID==="function" ? globalThis.crypto.randomUUID() : `ex_${Date.now()}_${++FALLBACK_ID_SEQ}`,
    name:item.name,
    group:item.group,
    equipment:item.equipment,
    sets:item.sets,
    reps:item.reps,
    rest:item.rest,
    baseReps:item.baseReps || item.reps,
    baseRest:item.baseRest || item.rest,
    loadLevel:item.loadLevel || "Moderado",
    objective:item.objective,
    how:item.how,
    recommendation:item.recommendation,
    note:item.recommendation
  };
  return applyLoadToExercise(e, e.loadLevel);
}
function defaultExercise(group="Pecho"){
  return makeExerciseFromLibrary(EXERCISE_LIBRARY[group]?.[0] || EXERCISE_LIBRARY.General[0]);
}

const WEEKDAYS_ES=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
const DEFAULT_WEEKDAY_SCHEDULES={
  1:[0],
  2:[0,3],
  3:[0,2,4],
  4:[0,1,3,4],
  5:[0,1,2,4,5],
  6:[0,1,2,3,4,5]
};
function defaultWeekdaySchedule(days){
  const n=Math.max(1,Math.min(6,Number(days)||3));
  return [...(DEFAULT_WEEKDAY_SCHEDULES[n]||DEFAULT_WEEKDAY_SCHEDULES[3])];
}
function normalizeWeekdaySchedule(schedule,days){
  const n=Math.max(1,Math.min(6,Number(days)||3));
  const source=Array.isArray(schedule)?schedule:defaultWeekdaySchedule(n);
  const clean=Array.from(new Set(source.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7)));
  return clean.slice(0,n).sort((a,b)=>a-b);
}
function scheduleForPlan(meta,profile={}){
  const days=Number(meta?.days||profile?.days||3);
  return normalizeWeekdaySchedule(meta?.weekdaySchedule||profile?.weekdaySchedule,days);
}
const defaultState = () => ({schemaVersion:2,
  profile:{name:"",age:"",height:"",weight:"",email:"",phone:"",goal:"Salud general",level:"Principiante",days:"3",time:"45-60 min",place:"Gimnasio",focus:"general",distribution:"full-body-3",weekdaySchedule:defaultWeekdaySchedule(3),health:[],alarms:[],painLevel:0,painZone:"Ninguna",avoid:"",medicalHistory:"",injuryHistory:"",notes:"",risk:"Sin evaluar"},
  weeks:["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6"],
  selectedWeek:"Semana 1",
  selectedDay:"Lunes",
  planMeta:{days:3,level:"Intermedio",goal:"Ganar masa muscular",focus:"general",distribution:"full-body-3",distributionLabel:"Full Body ×3",weekdaySchedule:defaultWeekdaySchedule(3),generated:false},
  routine:{},
  sessions:[],
  sessionDrafts:{},
  ui:{theme:"azul",evidenceVersion:EVIDENCE_VERSION,register:{week:"Semana 1",weekday:0,performedDate:"",modality:"3 días",sessionKey:"Lunes",editingSessionId:null},generator:{weekdaySchedule:defaultWeekdaySchedule(3)}}
});

let state = loadState();
APP_READY=true;

function $(s){return document.querySelector(s);}
function $$(s){return Array.from(document.querySelectorAll(s));}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}
function migrateLegacyWeekdays(s){
  const days=Math.max(1,Math.min(6,Number(s.planMeta?.days||s.profile?.days||3)));
  const schedule=normalizeWeekdaySchedule(s.planMeta?.weekdaySchedule||s.profile?.weekdaySchedule,days);
  Object.values(s.routine||{}).forEach(week=>{
    const replacements=[];
    Object.keys(week||{}).forEach(key=>{
      const match=String(key).match(/^Día\s+(\d+)$/i);
      if(!match)return;
      const idx=Number(match[1])-1;
      const weekday=WEEKDAYS_ES[schedule[idx]??idx];
      if(weekday)replacements.push([key,weekday]);
    });
    replacements.forEach(([oldKey,newKey])=>{
      if(week[newKey]===undefined)week[newKey]=week[oldKey];
      delete week[oldKey];
    });
  });
  const migrateDayKey=key=>{
    const m=String(key||"").match(/^Día\s+(\d+)$/i);
    if(!m)return key;
    const idx=Number(m[1])-1;
    return WEEKDAYS_ES[schedule[idx]??idx]||key;
  };
  s.selectedDay=migrateDayKey(s.selectedDay);
  if(s.ui?.register)s.ui.register.sessionKey=migrateDayKey(s.ui.register.sessionKey);
  (s.sessions||[]).forEach(session=>{
    session.plannedDay=migrateDayKey(session.plannedDay||session.day||"");
    session.day=session.plannedDay||session.day;
    session.sessionKey=migrateDayKey(session.sessionKey||session.plannedDay||"");
  });
  s.planMeta=s.planMeta||{};
  s.planMeta.weekdaySchedule=schedule;
  s.profile=s.profile||{};
  s.profile.weekdaySchedule=schedule;
  return s;
}
function normalizeStateShape(s){
  const base=defaultState();
  s=s&&typeof s==="object"?s:{};
  s.profile={...base.profile,...(s.profile&&typeof s.profile==="object"?s.profile:{})};
  s.planMeta={...base.planMeta,...(s.planMeta&&typeof s.planMeta==="object"?s.planMeta:{})};
  s.weeks=Array.isArray(s.weeks)&&s.weeks.length?s.weeks:base.weeks.slice();
  s.routine=s.routine&&typeof s.routine==="object"?s.routine:{};
  s.sessions=Array.isArray(s.sessions)?s.sessions:[];
  s.sessionDrafts=s.sessionDrafts&&typeof s.sessionDrafts==="object"?s.sessionDrafts:{};
  s.ui={...base.ui,...(s.ui&&typeof s.ui==="object"?s.ui:{})};
  s.ui.register={...base.ui.register,...(s.ui.register&&typeof s.ui.register==="object"?s.ui.register:{})};
  s.ui.generator={...((base.ui&&base.ui.generator)||{}),...(s.ui.generator&&typeof s.ui.generator==="object"?s.ui.generator:{})};
  migrateLegacyWeekdays(s);
  const hasRoutine=Object.values(s.routine||{}).some(week=>Object.values(week||{}).some(day=>(day?.exercises||[]).length>0));
  if(hasRoutine)s.planMeta.generated=true;
  const routineDays=Object.values(s.routine||{}).reduce((max,week)=>Math.max(max,Object.keys(week||{}).filter(k=>WEEKDAYS_ES.includes(k)).length),0);
  if(routineDays>0)s.planMeta.days=Math.max(1,Math.min(6,Number(s.planMeta.days)||routineDays));
  s.planMeta.weekdaySchedule=normalizeWeekdaySchedule(s.planMeta.weekdaySchedule||s.profile.weekdaySchedule,s.planMeta.days||s.profile.days||3);
  s.profile.weekdaySchedule=s.planMeta.weekdaySchedule;
  s.ui.generator.weekdaySchedule=Array.isArray(s.ui.generator.weekdaySchedule)
    ?Array.from(new Set(s.ui.generator.weekdaySchedule.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7))).sort((a,b)=>a-b)
    :s.planMeta.weekdaySchedule;
  s.selectedWeek=s.weeks.includes(s.selectedWeek)?s.selectedWeek:s.weeks[0];
  const availableDays=Object.keys(s.routine?.[s.selectedWeek]||{}).filter(k=>WEEKDAYS_ES.includes(k));
  if(!WEEKDAYS_ES.includes(s.selectedDay)){
    const schedule=scheduleForPlan(s.planMeta,s.profile);
    s.selectedDay=availableDays[0]||WEEKDAYS_ES[schedule[0]]||WEEKDAYS_ES[0];
  }
  return s;
}
function loadState(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(raw)return normalizeStateShape(deepMerge(defaultState(),JSON.parse(raw)));
    const old=localStorage.getItem("prime_os_publico_v1_4") || localStorage.getItem("prime_os_publico_v1_3") || localStorage.getItem("prime_os_publico_v1_2") || localStorage.getItem("prime_os_publico_v1_1") || localStorage.getItem("prime_os_publico_v1");
    if(old)return normalizeStateShape(normalizeImportedState(deepMerge(defaultState(),JSON.parse(old))));
  }catch(e){console.warn("Prime OS: se restauró un estado local seguro después de un dato inválido.",e);}
  return normalizeStateShape(defaultState());
}
function normalizeImportedState(s){
  Object.entries(s.routine||{}).forEach(([weekName,week],wi)=>{
    const weekIdx=Math.max(0,Number(String(weekName).match(/\d+/)?.[0]||(wi+1))-1);
    Object.values(week||{}).forEach(day=>(day.exercises||[]).forEach(e=>hydrateExercise(e,{goal:s.planMeta?.goal,level:s.planMeta?.level,weekIndex:weekIdx})));
  });
  return s;
}
function hydrateExercise(e,context={}){
 const found=(EXERCISE_LIBRARY[e.group]||[]).find(x=>x.name===e.name);
 if(found){e.equipment=e.equipment||found.equipment;e.objective=e.objective||found.objective;e.how=e.how||found.how;e.recommendation=e.recommendation||found.recommendation;e.note=e.note||found.recommendation;e.baseReps=e.baseReps||found.baseReps||found.reps;e.baseRest=e.baseRest||found.baseRest||found.rest;}
 else{e.equipment=e.equipment||"Equipo a definir";e.objective=e.objective||"Ejercicio personalizado.";e.how=e.how||"Describe cómo se ejecuta este ejercicio.";e.recommendation=e.recommendation||e.note||"Edita la recomendación.";e.note=e.note||e.recommendation;e.baseReps=e.baseReps||e.reps||"10-12";e.baseRest=e.baseRest||e.rest||"90 s";}
 e.loadLevel=e.loadLevel||"Moderado";
 const current=APP_READY?state:null;
 const goal=context.goal||e.planGoal||(current?.planMeta?.goal)||"Salud general";
 const level=context.level||e.planLevel||(current?.planMeta?.level)||"Intermedio";
 const weekIndex=context.weekIndex??e.weekIndex??0;
 applyLoadToExercise(e,e.loadLevel,{goal,level,weekIndex});
 return e;
}

function deepMerge(base,extra){const out={...base,...extra};out.profile={...base.profile,...(extra.profile||{})};out.planMeta={...base.planMeta,...(extra.planMeta||{})};out.ui={...base.ui,...(extra.ui||{})};return out;}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}

const THEME_PRESETS={
  azul:{color:"#2f81f7",main:"assets/backgrounds/theme-main-1.png",launch:"assets/backgrounds/theme-main-2.png"},
  verde:{color:"#238636",main:"assets/backgrounds/theme-main-3.png",launch:"assets/backgrounds/theme-main-1.png"},
  turquesa:{color:"#12b8c6",main:"assets/backgrounds/theme-main-4.png",launch:"assets/backgrounds/theme-main-2.png"},
  negro:{color:"#58606a",main:"assets/backgrounds/theme-main-2.png",launch:"assets/backgrounds/theme-main-3.png"},
  blanco:{color:"#e5e7eb",main:"assets/backgrounds/theme-main-4.png",launch:"assets/backgrounds/theme-main-1.png"}
};
function applyTheme(themeName){
  const name = THEME_PRESETS[themeName] ? themeName : "azul";
  state.ui = state.ui || {};
  state.ui.theme = name;
  const preset = THEME_PRESETS[name];
  document.body.setAttribute("data-theme", name);
  document.documentElement.style.setProperty("--bg-image-main", `url('${preset.main}')`);
  document.documentElement.style.setProperty("--bg-image-launch", `url('${preset.launch}')`);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', preset.color);
  document.querySelectorAll('#themeButtons .theme-chip').forEach(btn=>btn.classList.toggle('active', btn.dataset.theme===name));
}



const DISTRIBUTION_POLICIES={
  1:[{value:"full-body-1",label:"Full Body",sessions:["Full Body A"],basis:"Una sesión global."}],
  2:[
    {value:"full-body-2",label:"Full Body A + Full Body B",sessions:["Full Body A","Full Body B"],basis:"Dos exposiciones globales; variantes A/B."},
    {value:"upper-lower",label:"Torso + Pierna",sessions:["Upper Focus","Lower Focus"],basis:"Una sesión focal de torso y otra de pierna."},
    {value:"lower-upper",label:"Pierna + Torso",sessions:["Lower Focus","Upper Focus"],basis:"Misma combinación con el orden invertido."},
    {value:"upper-upper",label:"Torso + Torso",sessions:["Upper Focus","Upper Focus"],basis:"Repetición permitida; la variante interna cambia de forma determinista entre semanas."},
    {value:"lower-lower",label:"Pierna + Pierna",sessions:["Lower Focus","Lower Focus"],basis:"Repetición permitida; la variante interna cambia de forma determinista entre semanas."}
  ],
  3:[
    {value:"upper-lower-full",label:"Upper + Lower + Full Body",sessions:["Upper A","Lower A","Full Body C"],basis:"El Full Body aporta una segunda exposición semanal a las grandes regiones."},
    {value:"full-body-3",label:"Full Body ×3",sessions:["Full Body A","Full Body B","Full Body C"],basis:"Tres exposiciones globales para distribuir la dosis semanal."}
  ],
  4:[
    {value:"upper-lower-4",label:"Upper A + Lower A + Upper B + Lower B",sessions:["Upper A","Lower A","Upper B","Lower B"],basis:"Estructura Upper/Lower ×2 alternada para mejor recuperación entre sesiones."},
    {value:"full-body-4",label:"Full Body ×4",sessions:["Full Body A","Full Body B","Full Body C","Full Body A"],basis:"Cuatro exposiciones globales con rotación A/B/C para repartir la dosis semanal."}
  ],
  5:[
    {value:"upper-lower-2-full",label:"Upper A + Lower A + Upper B + Lower B + Full Body",sessions:["Upper A","Lower A","Upper B","Lower B","Full Body C"],basis:"Estructura Upper/Lower alternada más una quinta sesión global."},
    {value:"upper-lower-3-2",label:"Upper/Lower/Upper/Lower/Upper",sessions:["Upper A","Lower A","Upper B","Lower B","Upper C"],basis:"Cinco sesiones alternadas con énfasis adicional en torso (3 Upper + 2 Lower)."}
  ],
  6:[
    {value:"upper-lower-3",label:"Upper A + Lower A + Upper B + Lower B + Upper C + Lower C",sessions:["Upper A","Lower A","Upper B","Lower B","Upper C","Lower C"],basis:"Tres exposiciones Upper y tres Lower alternadas; orden determinista."}
  ]
};
function distributionOptionsForDays(days){return DISTRIBUTION_POLICIES[Number(days)]||DISTRIBUTION_POLICIES[4];}
function defaultDistributionForDays(days){return distributionOptionsForDays(days)[0].value;}
function getDistribution(days,value){const opts=distributionOptionsForDays(days);return opts.find(x=>x.value===value)||opts[0];}
function distributionLabel(days,value){return getDistribution(days,value).label;}
function splitFor(days,focus="general",goal="Ganar masa muscular",distribution=null){return getDistribution(days,distribution).sessions.slice(0,Number(days));}

function summaryForSplit(name){
  return {
    "Full Body A":"Cuerpo completo con cobertura global.",
    "Full Body B":"Cuerpo completo con variante de ejercicios.",
    "Full Body C":"Cuerpo completo con tercera variante.",
    "Upper Focus":"Torso: pecho, espalda, hombros y brazos.",
    "Lower Focus":"Pierna: cuádriceps, posterior/glúteo, gemelos y core.",
    "Upper A":"Torso A.",
    "Upper B":"Torso B.",
    "Upper C":"Torso C.",
    "Lower A":"Pierna A.",
    "Lower B":"Pierna B.",
    "Lower C":"Pierna C."
  }[name]||"Rutina base general.";
}
const PICK_VARIANTS={
  "Full Body A":[["Pierna anterior","Prensa"],["Pecho","Press de pecho en máquina"],["Espalda","Jalón al pecho"],["Pierna posterior/glúteo","Curl femoral sentado"],["Hombro","Elevaciones laterales"],["Abdomen","Plancha"]],
  "Full Body B":[["Pierna anterior","Sentadilla goblet"],["Pecho","Press banca"],["Espalda","Remo sentado"],["Pierna posterior/glúteo","Peso muerto rumano"],["Hombro","Pájaros / posterior de hombro"],["Abdomen","Pallof press"]],
  "Full Body C":[["Pierna anterior","Zancadas"],["Pecho","Press inclinado con mancuernas"],["Espalda","Remo en máquina"],["Pierna posterior/glúteo","Hip thrust"],["Hombro","Elevaciones laterales"],["Abdomen","Crunch"]],
  "Upper A":[["Pecho","Press banca"],["Espalda","Jalón al pecho"],["Hombro","Press hombro con mancuernas"],["Espalda","Remo sentado"],["Bíceps","Curl bíceps con mancuernas"],["Tríceps","Tríceps en polea"]],
  "Upper B":[["Pecho","Press inclinado en máquina"],["Espalda","Remo en máquina"],["Hombro","Elevaciones laterales"],["Espalda","Dominadas asistidas"],["Bíceps","Curl martillo"],["Tríceps","Extensión de tríceps con cuerda"],["Hombro","Pájaros / posterior de hombro"]],
  "Upper C":[["Pecho","Press con mancuernas plano"],["Espalda","Pullover en polea"],["Hombro","Press de hombro en máquina"],["Espalda","Remo pecho apoyado"],["Bíceps","Curl predicador"],["Tríceps","Press cerrado en máquina"],["Hombro","Face pull"]],
  "Lower A":[["Pierna anterior","Prensa"],["Pierna posterior/glúteo","Peso muerto rumano"],["Pierna anterior","Extensión de piernas"],["Pierna posterior/glúteo","Curl femoral sentado"],["Gemelos","Gemelos de pie"],["Abdomen","Crunch"]],
  "Lower B":[["Pierna anterior","Sentadilla goblet"],["Pierna posterior/glúteo","Hip thrust"],["Pierna posterior/glúteo","Curl femoral sentado"],["Pierna anterior","Zancadas"],["Gemelos","Gemelos sentado"],["Abdomen","Dead bug"]],
  "Lower C":[["Pierna anterior","Hack squat"],["Pierna posterior/glúteo","Peso muerto con mancuernas"],["Pierna anterior","Subida al cajón"],["Pierna posterior/glúteo","Patada de glúteo"],["Gemelos","Gemelos en Smith"],["Abdomen","Elevación de piernas"]]
};
const FAMILY_VARIANTS={"Full Body":["Full Body A","Full Body B","Full Body C"],"Upper":["Upper A","Upper B","Upper C"],"Lower":["Lower A","Lower B","Lower C"]};
function familyOfType(type){return String(type).replace(/\s+[ABC]$/,"").replace(" Focus","");}
function sourceVariantFor(type,weekIndex){
  const family=familyOfType(type),vars=FAMILY_VARIANTS[family];
  if(!vars)return type;
  const letter=String(type).match(/[ABC]$/)?.[0],offset=letter==="B"?1:letter==="C"?2:0;
  const block=Math.floor(Math.max(0,Number(weekIndex)||0)/2);
  return vars[(block+offset)%vars.length];
}
function exercisesFor(type,level,focus,context={}){
  const profile=context.profile||state.profile||{},weekIndex=Number(context.weekIndex||0);
  const sourceType=sourceVariantFor(type,weekIndex);
  const picks=PICK_VARIANTS[sourceType]||[["General","Ejercicio personalizado"]];
  const baseItems=[];
  for(const [g,n] of picks){
    const item=(EXERCISE_LIBRARY[g]||[]).find(e=>e.name===n)||EXERCISE_LIBRARY[g]?.[0];
    if(item){
      const ex=makeExerciseFromLibrary(item);
      if(isExerciseCompatible(ex,profile))baseItems.push(ex);
    }
  }
  const priorityItems=[];
  const focusAdds={
    abs:[["Abdomen","Pallof press"]],
    pecho:[["Pecho",EXERCISE_LIBRARY.Pecho?.[0]?.name]],
    espalda:[["Espalda",EXERCISE_LIBRARY.Espalda?.[0]?.name]],
    "pierna-anterior":[["Pierna anterior",EXERCISE_LIBRARY["Pierna anterior"]?.[0]?.name]],
    "pierna-posterior":[["Pierna posterior/glúteo",EXERCISE_LIBRARY["Pierna posterior/glúteo"]?.[0]?.name]],
    "pierna-completa":[
      ["Pierna anterior",EXERCISE_LIBRARY["Pierna anterior"]?.[0]?.name],
      ["Pierna posterior/glúteo",EXERCISE_LIBRARY["Pierna posterior/glúteo"]?.[0]?.name]
    ],
    brazos:[
      ["Bíceps",EXERCISE_LIBRARY.Bíceps?.[0]?.name],
      ["Tríceps",EXERCISE_LIBRARY.Tríceps?.[0]?.name]
    ]
  };
  if(focusAdds[focus]){
    focusAdds[focus].forEach(([g,n])=>{
      const item=(EXERCISE_LIBRARY[g]||[]).find(x=>x.name===n)||EXERCISE_LIBRARY[g]?.[0];
      if(item){
        const ex=makeExerciseFromLibrary(item);
        if(isExerciseCompatible(ex,profile))priorityItems.push(ex);
      }
    });
  }
  const items=[...priorityItems,...baseItems];
  const painZone=String(profile?.painZone||"Ninguna");
  const shouldSubstitute=painZone!=="Ninguna"&&Number(profile?.painLevel||0)>=4;
  const adjusted=[];
  const usedNames=new Set();
  for(const ex of items){
    if(usedNames.has(ex.group+"::"+ex.name))continue;
    let chosen=ex;
    if(shouldSubstitute&&exerciseRestrictionNote(ex,profile)){
      const origName=ex.name;
      const candidate=(EXERCISE_LIBRARY[ex.group]||[]).find(alt=>{
        if(alt.name===origName||usedNames.has(alt.group+"::"+alt.name))return false;
        return isExerciseCompatible(alt,profile)&&!exerciseRestrictionNote(alt,profile);
      });
      if(candidate){
        chosen=makeExerciseFromLibrary(candidate);
        chosen.substitutedFrom=origName;
        chosen.restrictionNote=`Sustituido desde "${origName}" por molestia en ${painZone} (${profile.painLevel}/10).`;
      }
    }
    usedNames.add(chosen.group+"::"+chosen.name);
    adjusted.push(chosen);
  }
  const maxByTime={"30 min":4,"45-60 min":6,"60-75 min":7,"75-90 min":8},maxExercises=maxByTime[profile.time]||8;
  const unique=adjusted.slice(0,maxExercises);
  return unique.map(e=>{
    const currentGoal=context.goal||state.planMeta.goal||"Salud general";
    hydrateExercise(e,{goal:currentGoal,level,weekIndex});
    e.sets=prescriptionSets(e,currentGoal,level,weekIndex);
    e.loadLevel=periodizationForWeek(currentGoal,weekIndex).loadLevel;
    applyLoadToExercise(e,e.loadLevel,{goal:currentGoal,level,weekIndex});
    e.weekIndex=weekIndex;
    e.planGoal=currentGoal;
    e.planLevel=level;
    e.variantBlock=1;
    e.sourceVariant=sourceType;
    e.restrictionNote=e.restrictionNote||exerciseRestrictionNote(e,profile);
    if(level==="Principiante")e.recommendation=(e.recommendation||"")+" Parte con esfuerzo conservador y prioriza técnica.";
    return e;
  });
}

function performanceSignal(exercise,previousWeekIndex){
  if(previousWeekIndex<0)return{signal:"Sin datos previos",action:"Establece línea base y registra RIR.",confidence:"baja"};
  const previous=sessionsOfCurrentBlock().filter(s=>Number(String(s.week||"").replace(/\D/g,""))===previousWeekIndex+1);
  const same=previous.flatMap(s=>s.exercises||[]).filter(e=>e.name===exercise.name&&e.group===exercise.group);
  const sets=same.flatMap(e=>e.sets||[]).filter(x=>x.done&&Number(x.reps)>0);
  if(!sets.length)return{signal:"Sin datos previos",action:"Registra peso, repeticiones y RIR para ajustar la próxima semana.",confidence:"baja"};
  const rirs=sets.map(x=>Number(x.rir)).filter(Number.isFinite);
  const reps=sets.map(x=>Number(x.reps)).filter(Number.isFinite);
  if(!rirs.length)return{signal:"Datos insuficientes",action:"Registra RIR además de peso y repeticiones antes de aumentar la dosis.",confidence:"baja"};
  const avgRir=rirs.reduce((a,b)=>a+b,0)/rirs.length;
  const avgReps=reps.length?reps.reduce((a,b)=>a+b,0)/reps.length:null;
  if(avgRir<1)return{signal:"Esfuerzo demasiado alto",action:"No progresar carga ni volumen; recuperar y volver al RIR objetivo.",confidence:"media"};
  if(avgRir>3.5)return{signal:"Esfuerzo demasiado bajo",action:"Considera aumentar progresivamente la carga disponible manteniendo técnica y RIR objetivo.",confidence:"media"};
  return{signal:"Rendimiento utilizable",action:avgReps!==null?"Mantén la técnica y progresa dentro del rango antes de introducir otra variante.":"Mantén la carga y registra RIR.",confidence:"media"};
}
function applyConditionalVolumeProgression(plan,goal,weekIndex,previousWeekIndex){
  const phase=periodizationForWeek(goal,weekIndex);
  if(!phase.volumeProgression||previousWeekIndex<0)return plan;
  const added={};
  const direct={};
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{direct[e.group]=(direct[e.group]||0)+(Number(e.sets)||0);}));
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{
    const signal=performanceSignal(e,previousWeekIndex);
    e.progression=signal;
    const band=volumeBandForGoal(goal,e.group);
    if(signal.signal!=="Rendimiento utilizable"||!band[1]||(added[e.group]||0)>=1)return;
    if((direct[e.group]||0)<band[1]){
      e.sets=(Number(e.sets)||1)+1;
      added[e.group]=1;
      e.volumeProgression="Se añade 1 serie en una transición de dos semanas sólo cuando el rendimiento y el RIR previo lo permiten y el grupo sigue bajo el techo operativo.";
    }
  }));
  return plan;
}
function exerciseOrderScore(e){
  const n=String(e.name||"").toLowerCase();
  const isolation=["extensión","curl","elevación","aperturas","patada","abducción","crunch","plancha","dead bug","pallof"].some(x=>n.includes(x));
  const compound=["sentadilla","prensa","peso muerto","hip thrust","press","remo","jalón","dominadas","fondos"].some(x=>n.includes(x));
  return isolation?3:compound?1:2;
}
function applyExerciseOrder(plan,goal){
  // The order effect is relevant to strength; hypertrophy does not receive an assumed order advantage.
  if(goal!=="Ganar fuerza general")return plan;
  plan.forEach(day=>day.exercises.sort((a,b)=>exerciseOrderScore(a)-exerciseOrderScore(b)));
  return plan;
}
function trainingEngine(days,level,goal,focus,profile,weekIndex,distribution){
  const phase=periodizationForWeek(goal,weekIndex),split=splitFor(days,focus,goal,distribution);
  const distMeta=getDistribution(days,distribution);
  let plan;
  if(BIOMECH){
    const usedWeekNames=new Set(),usedWeekPortions=new Set();
    plan=split.map((type,dayIndex)=>({title:type,exercises:BIOMECH.exercisesForV2(type,level,focus,{goal,level,weekIndex,dayIndex,profile:profile||{},allSessionTypes:split,usedWeekNames,usedWeekPortions})}));
    plan=BIOMECH.distributeWeeklySetsV2(plan,goal,level,phase.volumeFactor,{profile:profile||{},focus,weekIndex});
    plan=applyConditionalVolumeProgression(plan,goal,weekIndex,weekIndex-1);
    const isDeload=phase.volumeFactor<0.8;
    plan.forEach(day=>(day.exercises||[]).forEach(e=>{const cap=BIOMECH.maxSetsForExerciseV2(e,goal,level,split.length,isDeload);if(cap&&Number(e.sets)>cap)e.sets=cap;}));
    plan=BIOMECH.applyExerciseOrderV2(plan,goal,focus);
  }else{
    plan=split.map(type=>({title:type,exercises:exercisesFor(type,level,focus,{goal,level,weekIndex,profile})}));
    plan=distributeWeeklySets(plan,goal,level,phase.volumeFactor<1?phase.volumeFactor:1);
    plan=applyConditionalVolumeProgression(plan,goal,weekIndex,weekIndex-1);
    plan=applyExerciseOrder(plan,goal);
  }
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{
    e.weekRole=phase.phase;e.phase=phase.phase;e.weekIndex=weekIndex;e.planGoal=goal;e.planLevel=level;
    e.periodizationNote=phase.phase;
    if(!e.progression)e.progression=performanceSignal(e,weekIndex-1);
    applyLoadToExercise(e,e.loadLevel,{goal,level,weekIndex});
    e.loadGuide=e.progression.confidence==="baja"
      ?"Usa el RIR objetivo y registra la ejecución; la siguiente progresión depende de tus datos."
      :e.progression.action;
    e.evidenceTrace=buildExerciseEvidenceTrace(e,goal,phase,{distributionLabel:distMeta.label,risk:profile?.risk});
    if(BIOMECH)e.evidenceTrace=e.evidenceTrace.concat(BIOMECH.buildBiomechTraceEntriesV2(e,goal).filter(t=>t.param!=="orden"));
    e.evidenceRefs=Array.from(new Set(e.evidenceTrace.flatMap(t=>t.fuentes)));
  }));
  const effective=calculateEffectiveWeeklySets(plan);
  plan.forEach(day=>(day.exercises||[]).forEach(e=>e.effectiveWeeklyDose=Number((effective.effective[e.group]||0).toFixed(1))));
  return plan;
}
function generateRoutine(days,level,goal,focus,distribution,weekdaySchedule,opts={}){
  state=normalizeStateShape(state);
  const n=Math.max(1,Math.min(6,Number(days)||3)),selected=getDistribution(n,distribution);
  const rawSchedule=Array.isArray(weekdaySchedule)?weekdaySchedule:state.ui?.generator?.weekdaySchedule||state.planMeta?.weekdaySchedule;
  const normalizedSchedule=normalizeWeekdaySchedule(rawSchedule,n);
  if(Array.isArray(rawSchedule)&&rawSchedule.length!==n)throw new Error(`INVALID_WEEKDAY_COUNT:${rawSchedule.length}/${n}`);
  const schedule=normalizedSchedule.length===n?normalizedSchedule:defaultWeekdaySchedule(n);
  if(!opts.silent&&state.sessions.length&&!confirm("Ya existen sesiones registradas. La regeneración cambiará la planificación actual, pero conservará el historial. ¿Continuar?"))return false;
  const profile={...state.profile,days:String(n),level,goal,focus,distribution:selected.value,weekdaySchedule:schedule};
  const concurrentCardio=concurrentCardioPlan(goal,schedule,level,profile);
  const nextPlanMeta={
    days:n,level,goal,focus,distribution:selected.value,distributionLabel:selected.label,weekdaySchedule:schedule,generated:true,
    concurrentCardio,
    engine:"Evidence Training Engine 2026",evidenceVersion:EVIDENCE_VERSION,programLengthWeeks:6,
    engineVersion:ROUTINE_ENGINE_VERSION,
    blockId:opts.blockId||("b"+Date.now().toString(36)),
    generatedAt:opts.generatedAt||new Date().toISOString(),
    adoptLegacySessions:Boolean(opts.adoptLegacySessions),
    progressionApplied:opts.progressionApplied||{},
    evidenceModel:{
      directSetFactor:1,indirectSetFactor:INDIRECT_SET_FACTOR,
      autoregulation:"RIR + rendimiento registrado",volumeProgression:"Primero reps y carga (doble progresión). En las semanas 3 y 5 se revisa cada grupo: +1 serie solo si no mejoró en 2 sesiones con el RIR objetivo; si faltan registros queda pendiente.",
      periodization:"6 semanas: Base → Progresión → Progresión de dosis → Intensificación → Consolidación → Reducción de fatiga",
      structure:"Combinaciones acotadas por días; no se mezclan macroestructuras arbitrariamente.",variantCadence:"Los ejercicios se mantienen las 6 semanas del bloque para poder progresar las cargas; la variedad está entre los días de la semana y la dosis/esfuerzo cambian cada semana.",
      note:"La literatura respalda variables y principios; la secuencia exacta de seis semanas es una implementación transparente y no una prescripción universal de un solo estudio."
    }
  };
  const generatedWeeks=["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6"];
  let generatedRoutine;
  const previousPlanMeta=state.planMeta;
  try{
    state.planMeta=nextPlanMeta;
    generatedRoutine=buildGeneratedRoutine(n,level,goal,focus,selected.value,profile,generatedWeeks);
    state.planMeta=previousPlanMeta;
  }catch(err){
    state.planMeta=previousPlanMeta;
    console.error("Prime OS: ENGINE_GENERATION_ERROR",err);
    alert("Prime OS no pudo completar el motor de generación. El estado anterior se conservó. Detalle: "+(err?.message||"error desconocido"));
    return false;
  }
  if(!validateGeneratedRoutineObject(generatedRoutine,n,generatedWeeks)){
    console.error("Prime OS: generatedRoutine failed structural validation",{days:n,goal,level,focus,distribution:selected.value});
    alert("El generador no pudo completar una rutina válida de 6 semanas. No se guardaron cambios incompletos.");
    return false;
  }
  state.profile=profile;
  nextPlanMeta.routineFingerprint=routineFingerprint(generatedRoutine);
  state.planMeta=nextPlanMeta;
  state.weeks=generatedWeeks;
  state.routine=generatedRoutine;
  if(opts.keepSelection){
    state.selectedWeek=opts.keepSelection.week;state.selectedDay=opts.keepSelection.day;
    if(!generatedRoutine[state.selectedWeek])state.selectedWeek="Semana 1";
    if(!generatedRoutine[state.selectedWeek]?.[state.selectedDay])state.selectedDay=WEEKDAYS_ES[schedule[0]]||"Lunes";
    saveState();return true;
  }
  state.ui=state.ui||{};
  state.ui.register=state.ui.register||{};
  state.ui.register.editingSessionId=null;
  state.selectedWeek="Semana 1";
  state.selectedDay=WEEKDAYS_ES[schedule[0]]||"Lunes";
  state.ui.generator=state.ui.generator||{};
  state.ui.generator.distribution=selected.value;
  state.ui.generator.weekdaySchedule=schedule;
  state.ui.register.week="Semana 1";
  state.ui.register.sessionKey=state.selectedDay;
  state.ui.register.performedDate=state.ui.register.performedDate||localDateISO();
  state.ui.register.modality=modalityForDays(n);
  state.ui.register.weekday=schedule[0]??0;
  saveState();return true;
}
// ---------------------------------------------------------------------------
// Versión del motor, bloque de entrenamiento y migración de rutinas guardadas
// ---------------------------------------------------------------------------
const ROUTINE_ENGINE_VERSION=(BIOMECH&&BIOMECH.BIOMECH_ENGINE_VERSION)||"4.0.0";
function routineFingerprint(routine){
  // Huella de la parte editable (nombres, grupos y series) para saber si el usuario cambió la rutina a mano.
  const parts=[];
  Object.keys(routine||{}).sort().forEach(w=>Object.keys(routine[w]||{}).sort().forEach(d=>(routine[w][d]?.exercises||[]).forEach(e=>parts.push(w+"|"+d+"|"+e.group+"|"+e.name+"|"+e.sets))));
  let h=0;const str=parts.join(";");
  for(let i=0;i<str.length;i++){h=((h<<5)-h+str.charCodeAt(i))|0;}
  return parts.length+":"+(h>>>0).toString(36);
}
/** Sesiones del bloque actual: las que llevan su blockId o, en rutinas migradas, las antiguas sin bloque. */
function sessionsOfCurrentBlock(){
  const meta=state.planMeta||{},all=state.sessions||[];
  if(!meta.blockId)return all;
  return all.filter(s=>s.blockId?s.blockId===meta.blockId:Boolean(meta.adoptLegacySessions));
}
function slimRoutineForBackup(routine){
  // Copia sin trazas de evidencia (se recalculan al restaurar) para no llenar el almacenamiento local.
  const copy=JSON.parse(JSON.stringify(routine||{}));
  Object.values(copy).forEach(week=>Object.values(week||{}).forEach(day=>(day?.exercises||[]).forEach(e=>{delete e.evidenceTrace;delete e.evidenceRefs;})));
  return copy;
}
function migrateRoutineEngineIfNeeded(){
  const meta=state.planMeta||{};
  // Sólo rutinas creadas por el motor (las importadas desde Excel no se tocan).
  if(!BIOMECH||!meta.generated||!meta.engine||meta.engineVersionPinned)return false;
  if(meta.engineVersion===ROUTINE_ENGINE_VERSION)return false;
  const days=Math.max(1,Math.min(6,Number(meta.days||state.profile?.days||3)));
  const backup={at:new Date().toISOString(),fromVersion:meta.engineVersion||"anterior",planMeta:JSON.parse(JSON.stringify(meta)),weeks:(state.weeks||[]).slice(),routine:slimRoutineForBackup(state.routine)};
  const keep={week:state.selectedWeek,day:state.selectedDay};
  const hadManualEdits=meta.routineFingerprint?meta.routineFingerprint!==routineFingerprint(state.routine):null;
  let ok=false;
  try{
    ok=generateRoutine(days,meta.level||"Intermedio",meta.goal||"Salud general",meta.focus||"general",meta.distribution||defaultDistributionForDays(days),meta.weekdaySchedule,
      {silent:true,keepSelection:keep,blockId:meta.blockId,generatedAt:meta.generatedAt,adoptLegacySessions:!meta.blockId||meta.adoptLegacySessions,progressionApplied:meta.progressionApplied});
  }catch(err){console.warn("Prime OS: no se pudo actualizar la rutina al motor nuevo.",err);ok=false;}
  if(!ok)return false;
  state.routineBackup=backup;
  state.ui=state.ui||{};
  state.ui.routineMigration={from:backup.fromVersion,to:ROUTINE_ENGINE_VERSION,at:backup.at,dismissed:false,hadManualEdits};
  try{saveState();}catch(err){
    // Sin espacio para el respaldo: se conserva la rutina nueva y se avisa sin respaldo.
    delete state.routineBackup;state.ui.routineMigration.noBackup=true;
    try{saveState();}catch(_e){}
  }
  return true;
}
function restoreRoutineBackup(){
  const b=state.routineBackup;
  if(!b||!b.routine)return false;
  state.routine=b.routine;
  state.weeks=b.weeks&&b.weeks.length?b.weeks:state.weeks;
  state.planMeta={...b.planMeta,engineVersionPinned:true};
  delete state.routineBackup;
  if(state.ui?.routineMigration)state.ui.routineMigration={...state.ui.routineMigration,restored:true,dismissed:true};
  normalizeImportedState(state);
  saveState();
  return true;
}
function routineMigrationBanner(){
  const m=state.ui?.routineMigration;
  if(!m||m.dismissed)return "";
  const canRestore=Boolean(state.routineBackup?.routine);
  return `<div class="decision green routine-migration"><strong>Tu rutina se actualizó al motor nuevo (${escapeHtml(m.to)}).</strong><br><span class="small-muted">Se mantuvieron tus días, objetivo, nivel y enfoque. Ahora cada músculo cubre sus regiones (por ejemplo pecho superior e inferior, cabeza larga del tríceps, glúteo medio) sin repetir el mismo ejercicio el mismo día. Tu historial de sesiones no cambió.${m.hadManualEdits===false?"":canRestore?" Si habías editado ejercicios a mano, puedes recuperar la versión anterior.":""}${canRestore?"":" No había espacio para guardar la versión anterior."}</span><div class="actions-row"><button type="button" class="primary" id="migrationOkBtn">Entendido</button>${canRestore?`<button type="button" class="ghost" id="migrationRestoreBtn">Restaurar rutina anterior</button>`:""}</div></div>`;
}
function attachMigrationBanner(box){
  box.querySelector("#migrationOkBtn")?.addEventListener("click",()=>{state.ui.routineMigration.dismissed=true;saveState();renderAll();});
  box.querySelector("#migrationRestoreBtn")?.addEventListener("click",()=>{
    if(!confirm("¿Volver a la rutina anterior? Perderás la cobertura por regiones del motor nuevo (puedes volver a generarla cuando quieras desde Crear rutina)."))return;
    restoreRoutineBackup();renderAll();
  });
}

// ---------------------------------------------------------------------------
// Progresión condicional de volumen en vivo (semanas 3 y 5)
// Las 6 semanas se generan juntas, así que al generarlas aún no hay registros de la semana previa.
// En la semana 3 o 5 se revisa cada grupo con los registros de ESTE bloque: si progresa se mantiene
// el volumen; solo un grupo estancado con RIR en objetivo recibe +1 serie (volumeJump2026,
// individualVolume2022, setProgression2025). Sin datos suficientes queda "pendiente".
// ---------------------------------------------------------------------------
function weekNum(w){return Number(String(w||"").match(/\d+/)?.[0]||0);}
function sessionSortKey(s){return String(s.performedDate||s.date||"")+"|"+String(Number(s.id)||0).padStart(15,"0");}
// Exposiciones de un ejercicio en el bloque actual (la más reciente primero).
function exerciseExposures(name,opts={}){
  const target=String(name||"").trim().toLowerCase();if(!target)return[];
  const beforeWeek=opts.beforeWeek?weekNum(opts.beforeWeek):0;
  return sessionsOfCurrentBlock().filter(s=>!beforeWeek||weekNum(s.week)<beforeWeek).slice().sort((a,b)=>sessionSortKey(b).localeCompare(sessionSortKey(a)))
    .flatMap(s=>(s.exercises||[]).filter(e=>String(e.name||"").trim().toLowerCase()===target).map(e=>({date:s.performedDate||s.date||"",week:s.week,sessionId:s.id,sets:e.sets||[],group:e.group})))
    .filter(x=>x.sets.some(st=>st&&st.done!==false&&Number(String(st.reps??"").replace(",","."))>0));
}
function nextDoseFor(ex,weekName){
  if(!BIOMECH?.suggestNextDoseV2)return null;
  const wk=weekName||state.selectedWeek,meta=state.planMeta||{};
  const phase=periodizationForWeek(meta.goal||"Salud general",Math.max(0,weekNum(wk)-1));
  return BIOMECH.suggestNextDoseV2(exerciseExposures(ex.name),{...ex,targetRir:ex.targetRir||phase.rir},{deload:phase.volumeFactor<0.8});
}
function applyLiveVolumeProgression(weekName){
  const meta=state.planMeta||{};
  if(!meta.generated)return false;
  const weekIndex=Math.max(0,weekNum(weekName)-1);
  const goal=meta.goal||"Salud general",phase=periodizationForWeek(goal,weekIndex);
  if(!phase.volumeProgression||weekIndex<1)return false;
  meta.progressionApplied=meta.progressionApplied||{};
  const rec=meta.progressionApplied[weekName];
  if(rec&&rec.status!=="pendiente")return false;               // evaluada (los registros antiguos sin estado cuentan como cerrados)
  const block=sessionsOfCurrentBlock();
  if(!block.some(s=>weekNum(s.week)<=weekIndex&&weekNum(s.week)>=1))return false; // aún no hay datos del bloque
  if(block.some(s=>s.week===weekName))return false;            // la semana ya empezó: no se cambia lo planificado
  const week=state.routine?.[weekName];if(!week)return false;
  const days=Object.entries(week).filter(([k,d])=>WEEKDAYS_ES.includes(k)&&!d?.isRestDay&&(d?.exercises||[]).length);
  const plan=days.map(([,d])=>d);
  const direct={},byGroup={};
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{direct[e.group]=(direct[e.group]||0)+(Number(e.sets)||0);(byGroup[e.group]=byGroup[e.group]||[]).push({e,day});}));
  const statusByGroup={},changes=[],pending=[],isDeload=phase.volumeFactor<0.8;
  Object.entries(byGroup).forEach(([group,items])=>{
    // Ejercicios del grupo ya registrados en el bloque (los nombres pueden rotar entre semanas).
    const logged=sessionsOfCurrentBlock().filter(x=>weekNum(x.week)<=weekIndex).flatMap(x=>(x.exercises||[]).filter(e=>e.group===group).map(e=>e.name));
    const names=[...new Set([...items.map(x=>x.e.name),...logged])];
    const st=BIOMECH?.groupProgressStatusV2?BIOMECH.groupProgressStatusV2(names.map(n=>exerciseExposures(n,{beforeWeek:weekName})),items[0].e.targetRir||phase.rir):{status:"pendiente",reason:""};
    statusByGroup[group]=st;
    if(st.status==="pendiente")pending.push(group);
  });
  plan.forEach(day=>(day.exercises||[]).forEach(e=>{
    const dose=nextDoseFor(e,weekName);
    if(dose){e.nextDose=dose;e.loadGuide=dose.reason;}
    e.progression={signal:statusByGroup[e.group]?.status||"pendiente",action:statusByGroup[e.group]?.reason||"",confidence:"media"};
  }));
  const prevGroups=Array.isArray(rec?.groups)?rec.groups:[];
  Object.entries(byGroup).forEach(([group,items])=>{
    if(statusByGroup[group]?.status!=="estancado"||prevGroups.includes(group))return;
    const band=volumeBandForGoal(goal,group);
    if(!band[1]||(direct[group]||0)>=band[1])return;
    for(const {e,day} of items){
      const cap=BIOMECH?BIOMECH.maxSetsForExerciseV2(e,goal,meta.level||"Intermedio",plan.length,isDeload):4;
      if((Number(e.sets)||0)>=cap)continue;
      if(BIOMECH&&BIOMECH.dayGroupFractionalSetsV2(day,group)+1>BIOMECH.PER_SESSION_MUSCLE_CAP_V2)continue;
      e.sets=(Number(e.sets)||1)+1;direct[group]+=1;
      e.volumeProgression="Se añadió 1 serie: el grupo no mejoró en 2 sesiones con el RIR objetivo y sigue bajo su techo semanal.";
      changes.push(group);break;
    }
  });
  // Mientras falten datos de algún grupo queda "pendiente" y se reevalúa hasta que empiece la semana.
  const allGroups=[...prevGroups,...changes];
  meta.progressionApplied[weekName]={at:new Date().toISOString(),groups:allGroups,pending,
    status:pending.length?"pendiente":(allGroups.length?"aplicado":"evaluado sin cambios"),
    resumen:Object.fromEntries(Object.entries(statusByGroup).map(([g,v])=>[g,v.status]))};
  state.planMeta=meta;
  saveState();
  return changes.length>0;
}

// ---------------------------------------------------------------------------
// Informe de cumplimiento por músculo y región (semana seleccionada)
// ---------------------------------------------------------------------------
function weekPlanForReport(weekName){
  const week=state.routine?.[weekName]||{};
  return Object.entries(week).filter(([k,d])=>WEEKDAYS_ES.includes(k)&&!d?.isRestDay&&(d?.exercises||[]).length).map(([k,d])=>({title:d.title||k,exercises:d.exercises||[]}));
}
function coverageReportForWeek(weekName){
  if(!BIOMECH||typeof BIOMECH.buildCoverageReportV2!=="function")return null;
  const plan=weekPlanForReport(weekName);if(!plan.length)return null;
  const weekIndex=Math.max(0,Number(String(weekName||"").match(/\d+/)?.[0]||1)-1);
  const meta=state.planMeta||{};
  return BIOMECH.buildCoverageReportV2(plan,{goal:meta.goal||"Salud general",level:meta.level||"Intermedio",weekIndex,focus:meta.focus||"general",profile:state.profile||{}});
}
const COVERAGE_STATUS_LABEL={"en rango":"En rango","cerca del objetivo":"Cerca del objetivo","corto":"Bajo el rango","alto":"Sobre el rango","sobre rango por regiones":"Algo alto por cubrir regiones","sobre rango por trabajo indirecto":"Alto solo por trabajo indirecto"};
const REGION_STATUS_LABEL={"directa":"Directa","indirecta":"Indirecta","baja":"Baja","sin cobertura":"Sin estímulo"};
const TIER_LABEL={A:"Hipertrofia regional medida",B:"Biomecánica / EMG",C:"Indirecta suficiente"};
function coverageReportHtml(weekName){
  const rep=coverageReportForWeek(weekName);
  if(!rep)return "";
  const fmt=n=>Number(n||0).toLocaleString("es-CL",{maximumFractionDigits:1});
  const inBand=rep.groups.filter(g=>g.status!=="corto"&&g.status!=="alto").length;
  const onTarget=rep.groups.filter(g=>g.status==="en rango"||g.status.startsWith("sobre rango por")).length;
  const missing=rep.uncovered.length;
  const summary=`${inBand} de ${rep.groups.length} músculos dentro de su rango (${onTarget} en el objetivo) · ${missing?`${missing} región${missing===1?"":"es"} sin cubrir del todo`:"todas las regiones con estímulo"}${rep.isDeload?" · semana de descarga":""}`;
  const rows=rep.groups.map(g=>{
    const regions=g.regions.map(r=>`<li><strong>${escapeHtml(r.label)}</strong> · ${escapeHtml(REGION_STATUS_LABEL[r.status]||r.status)} (${fmt(r.direct)} directas${r.indirect?` + ${fmt(r.indirect)} indirectas`:""})${r.exercises.length?` · ${escapeHtml(r.exercises.join(", "))}`:""}<br><span class="small-muted">${escapeHtml(TIER_LABEL[r.tier]||"")}: ${escapeHtml(r.certeza||"")}</span></li>`).join("");
    return `<details class="preview-evidence-details coverage-group" data-status="${escapeHtml(g.status)}"><summary>${escapeHtml(g.group)} · ${fmt(g.effective)} series efectivas (objetivo ${g.target}, rango ${g.band[0]}-${g.ceiling}) · ${escapeHtml(COVERAGE_STATUS_LABEL[g.status]||g.status)}</summary><div class="preview-evidence-body"><p class="small-muted">${fmt(g.direct)} directas + ${fmt(g.indirect)} indirectas (los multiarticulares cuentan 0,5 para los músculos que asisten).</p><ul class="evidence-trace-list">${regions}</ul></div></details>`;
  }).join("");
  const warnings=rep.warnings.length?`<ul class="evidence-trace-list">${rep.warnings.map(w=>`<li>${escapeHtml(String(w.text).replace(/(\d)\.(\d)/g,"$1,$2"))}</li>`).join("")}</ul>`:"";
  const timeNote=rep.timeLimited&&(rep.uncovered.length||rep.groups.some(g=>g.status==="corto"))?`<p class="small-muted"><strong>El tiempo disponible no alcanza para todo.</strong> Con más minutos por sesión o más días, el motor completa las regiones y el volumen que faltan.</p>`:"";
  return `<details class="preview-evidence-details coverage-report" id="coverageReport"><summary>Cumplimiento de ${escapeHtml(weekName)}: ${escapeHtml(summary)}</summary><div class="preview-evidence-body"><p class="small-muted">Cada músculo se revisa por regiones con evidencia: hipertrofia regional medida (p. ej. extensión de piernas para el recto femoral, abducción para el glúteo medio), biomecánica o EMG. No se inventan dosis por porción: el volumen se fija por músculo y se reparte entre variantes distintas.</p>${timeNote}${warnings}${rows}</div></details>`;
}

function syncRegisterToPlanner(){
  const r=ensureRegistrationState();
  if(r.editingSessionId)return r;
  const week=state.selectedWeek,day=state.selectedDay;
  const plannedWeek=state.routine?.[week];
  if(plannedWeek && plannedWeek[day]){
    r.week=week;
    r.sessionKey=day;
    r.modality=modalityForDays(state.planMeta?.days||state.profile?.days||3);
  }else{
    // Never point Registrar at a stale/nonexistent session after regenerating the plan.
    const firstWeek=state.weeks.find(w=>Object.keys(state.routine?.[w]||{}).length) || state.weeks[0] || "Semana 1";
    const firstDay=Object.keys(state.routine?.[firstWeek]||{}).find(d=>WEEKDAYS_ES.includes(d)) || Object.keys(state.routine?.[firstWeek]||{})[0] || "Lunes";
    r.week=firstWeek;
    r.sessionKey=firstDay;
    r.modality=modalityForDays(state.planMeta?.days||state.profile?.days||3);
  }
  saveState();
  return r;
}
function validateGeneratedRoutineObject(routine,days,weeks){
  const n=Number(days)||0,list=Array.isArray(weeks)?weeks:[];
  if(!n||list.length!==6||!routine)return false;
  return list.every(w=>{
    const week=routine[w]||{},keys=Object.keys(week);
    return keys.length===n && keys.every(k=>{
      if(!WEEKDAYS_ES.includes(k))return false;
      const exercises=week[k]?.exercises||[];
      return exercises.length>0 && exercises.every(e=>{
        const sets=Number(e.sets),reps=String(e.reps||"").trim(),rir=String(e.targetRir||"").trim(),rest=String(e.rest||"").trim();
        const refs=Array.isArray(e.evidenceRefs)?e.evidenceRefs:[];
        const evidenceOk=refs.length>0&&refs.every(ref=>Boolean(EVIDENCE_KEYS[ref]));
        return Number.isFinite(sets)&&sets>=1&&reps&&rir&&rest&&evidenceOk;
      });
    });
  });
}
function safeFallbackExercise(goal,level,weekIndex,profile){
  const candidates=[
    ...(EXERCISE_LIBRARY.General||[]),
    ...(EXERCISE_LIBRARY["Pierna anterior"]||[]),
    ...(EXERCISE_LIBRARY.Pecho||[]),
    ...(EXERCISE_LIBRARY.Espalda||[])
  ];
  const item=candidates.find(x=>isExerciseCompatible(makeExerciseFromLibrary(x),profile))||candidates[0];
  if(!item)return null;
  const ex=makeExerciseFromLibrary(item);
  hydrateExercise(ex,{goal,level,weekIndex});
  ex.sets=prescriptionSets(ex,goal,level,weekIndex);
  ex.loadLevel=periodizationForWeek(goal,weekIndex).loadLevel;
  applyLoadToExercise(ex,ex.loadLevel,{goal,level,weekIndex});
  ex.weekIndex=weekIndex;ex.planGoal=goal;ex.planLevel=level;
  return ex;
}
function buildGeneratedRoutine(days,level,goal,focus,distribution,profile,weeks){
  const n=Math.max(1,Math.min(6,Number(days)||3)),selected=getDistribution(n,distribution);
  const list=Array.isArray(weeks)&&weeks.length===6?weeks:["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6"];
  const schedule=normalizeWeekdaySchedule(profile?.weekdaySchedule||state.planMeta?.weekdaySchedule,n);
  if(schedule.length!==n)throw new Error(`INVALID_WEEKDAY_COUNT:${schedule.length}/${n}`);
  const routine={};
  list.forEach((week,weekIndex)=>{
    const plan=trainingEngine(n,level,goal,focus,{...profile,weekdaySchedule:schedule},weekIndex,selected.value);
    if(!Array.isArray(plan)||plan.length!==n)throw new Error(`ENGINE_DAY_COUNT:${week}:${plan?.length||0}/${n}`);
    routine[week]={};
    plan.forEach((day,idx)=>{
      const exercises=Array.isArray(day.exercises)?day.exercises.filter(Boolean):[];
      if(!exercises.length){
        const fallback=safeFallbackExercise(goal,level,weekIndex,profile);
        if(fallback)exercises.push(fallback);
      }
      const weekday=WEEKDAYS_ES[schedule[idx]];
      if(!weekday)throw new Error(`ENGINE_WEEKDAY_ASSIGNMENT:${week}:${idx+1}`);
      routine[week][weekday]={
        title:day.title||`Sesión ${idx+1}`,
        exercises,
        phase:periodizationForWeek(goal,weekIndex).phase,
        weekIndex,
        weekdayIndex:schedule[idx]
      };
    });
  });
  return routine;
}
function ensurePlannerSelection(){
  const validWeeks=(state.weeks||[]).filter(w=>Object.keys(state.routine?.[w]||{}).length);
  if(!validWeeks.length)return false;
  if(!validWeeks.includes(state.selectedWeek))state.selectedWeek=validWeeks[0];
  if(!WEEKDAYS_ES.includes(state.selectedDay)){
    const schedule=scheduleForPlan(state.planMeta,state.profile);
    state.selectedDay=WEEKDAYS_ES[schedule[0]]||WEEKDAYS_ES[0];
  }
  return true;
}
function ensureGeneratedRoutineIntegrity(){
  if(!state.planMeta?.generated)return ensurePlannerSelection();
  const days=Math.max(1,Math.min(6,Number(state.planMeta?.days||state.profile?.days||0)));
  if(validateGeneratedRoutineObject(state.routine,days,state.weeks)){
    ensurePlannerSelection();
    return true;
  }
  const profile={...state.profile,days:String(days),level:state.planMeta.level||state.profile?.level||"Intermedio",goal:state.planMeta.goal||state.profile?.goal||"Salud general",focus:state.planMeta.focus||state.profile?.focus||"general",distribution:state.planMeta.distribution||defaultDistributionForDays(days)};
  try{
    const repaired=buildGeneratedRoutine(days,profile.level,profile.goal,profile.focus,profile.distribution,profile,["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6"]);
    const repairedWeeks=["Semana 1","Semana 2","Semana 3","Semana 4","Semana 5","Semana 6"];
    if(!validateGeneratedRoutineObject(repaired,days,repairedWeeks))return false;
    state.weeks=repairedWeeks;
    state.routine=repaired;
    ensurePlannerSelection();
    saveState();
    console.warn("Prime OS: se reparó una planificación generada incompleta desde el motor determinista.");
    return true;
  }catch(err){
    console.error("Prime OS: REPAIR_GENERATED_ROUTINE_ERROR",err);
    return false;
  }
}
function reconcileGeneratedPlan(){
  return ensureGeneratedRoutineIntegrity();
}
function go(view){
  try{ collectRegisterDraft(); updateManualFields($("#routineList"), "routine"); }catch(e){}
  if(view==="registrar")syncRegisterToPlanner();
  $$(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));
  const top= document.querySelector(".top-actions");
  const showPlannerSelectors=["rutina"].includes(view);
  top?.classList.toggle("planner-context",showPlannerSelectors);
  $("#weekSelect")?.classList.toggle("context-hidden",!showPlannerSelectors);
  $("#daySelect")?.classList.toggle("context-hidden",!showPlannerSelectors);
  $("#addWeekBtn")?.classList.toggle("context-hidden",!(showPlannerSelectors&&!state.planMeta?.generated));
  const titles={inicio:["Inicio","Plataforma pública de entrenamiento inteligente."],formulario:["Formulario inicial","Anamnesis básica para orientar tu rutina."],crear:["Crear rutina","Generador de rutina base según días, objetivo y énfasis."],rutina:["Mi rutina","Revisa y edita tu planificación semanal."],registrar:["Registrar","Anota tu entrenamiento real."],progreso:["Progreso","Series por grupo, rendimiento por ejercicio y tu próxima carga."],importar:["Importar rutina","Importa rutinas personalizadas preparadas por Martin o una planificación externa."],personalizado:["Personalizado","Solicita una rutina adaptada a ti."],evidencia:["Evidencia","Explora las 56 fuentes científicas que sustentan Prime OS."],ajustes:["Ajustes","Gestión local de la app."]};
  $("#pageTitle").textContent=titles[view]?.[0]||"Prime OS"; $("#pageSubtitle").textContent=titles[view]?.[1]||""; $("#sidebar")?.classList.remove("open"); document.body.classList.remove("mobile-menu-open"); renderAll();
}
function bindLaunch(){const l=$("#launchScreen"),b=$("#launchBtn"); if(sessionStorage.getItem("prime_os_public_launch_seen")==="1")l?.classList.add("hidden");else document.body.classList.add("launch-active"); b?.addEventListener("click",()=>{sessionStorage.setItem("prime_os_public_launch_seen","1");l.classList.add("hidden");document.body.classList.remove("launch-active");});}
function bindNav(){
  $$(".nav-btn").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.view)));
  $$("[data-go]").forEach(btn=>btn.addEventListener("click",()=>go(btn.dataset.go)));
  $("#menuBtn")?.addEventListener("click",()=>{const s=$("#sidebar");s.classList.toggle("open");document.body.classList.toggle("mobile-menu-open",s.classList.contains("open"));});
  document.addEventListener("click",e=>{const s=$("#sidebar"),m=$("#menuBtn"); if(!s||!m||window.innerWidth>980||!s.classList.contains("open"))return; if(!s.contains(e.target)&&!m.contains(e.target)){s.classList.remove("open");document.body.classList.remove("mobile-menu-open");}});
}
function getSelectedChecks(id){return Array.from(document.querySelectorAll(`#${id} input:checked`)).map(x=>x.value);}
function setChecks(id,arr){document.querySelectorAll(`#${id} input`).forEach(input=>input.checked=(arr||[]).includes(input.value));}
function collectProfile(){state.profile={...state.profile,name:$("#clientName").value.trim(),age:$("#clientAge").value,height:$("#clientHeight").value.trim(),weight:$("#clientWeight").value.trim(),email:$("#clientEmail").value.trim(),phone:$("#clientPhone").value.trim(),goal:$("#clientGoal").value,level:$("#clientLevel").value,days:$("#clientDays").value,time:$("#clientTime").value,place:$("#clientPlace").value,focus:$("#clientFocus").value,health:getSelectedChecks("healthChecks"),alarms:getSelectedChecks("alarmChecks"),painLevel:Number($("#painLevel").value||0),painZone:$("#painZone").value,avoid:$("#avoidExercises").value.trim(),medicalHistory:$("#medicalHistory")?.value.trim()||"",injuryHistory:$("#injuryHistory")?.value.trim()||"",notes:$("#clientNotes").value.trim(),risk:"Sin evaluar"}; state.profile.risk=evaluateRisk(state.profile).level; saveState();}
function fillProfile(){const p=state.profile; $("#clientName").value=p.name||"";$("#clientAge").value=p.age||"";$("#clientHeight").value=p.height||"";$("#clientWeight").value=p.weight||"";$("#clientEmail").value=p.email||"";$("#clientPhone").value=p.phone||"";$("#clientGoal").value=p.goal||"Salud general";$("#clientLevel").value=p.level||"Principiante";$("#clientDays").value=p.days||"3";$("#clientTime").value=p.time||"45-60 min";$("#clientPlace").value=p.place||"Gimnasio";$("#clientFocus").value=p.focus||"general";setChecks("healthChecks",p.health||[]);setChecks("alarmChecks",p.alarms||[]);$("#painLevel").value=p.painLevel||0;$("#painZone").value=p.painZone||"Ninguna";$("#avoidExercises").value=p.avoid||"";if($("#medicalHistory"))$("#medicalHistory").value=p.medicalHistory||"";if($("#injuryHistory"))$("#injuryHistory").value=p.injuryHistory||"";$("#clientNotes").value=p.notes||"";renderScreening();}
function validateProfile(){collectProfile();const p=state.profile,errors=[]; if(!p.name)errors.push("Nombre"); if(!p.age)errors.push("Edad"); if(!p.weight)errors.push("Peso actual"); if(!p.goal)errors.push("Objetivo principal"); if(!p.level)errors.push("Nivel"); if(!p.days)errors.push("Días disponibles"); if(!p.health?.length)errors.push("Salud y antecedentes"); if(!p.alarms?.length)errors.push("Síntomas de alarma"); return errors;}
function evaluateRisk(p){
 const alarms=(p.alarms||[]).filter(x=>x!=="Ninguno"),serious=(p.health||[]).filter(x=>["Enfermedad cardiovascular","Enfermedad renal","Diabetes","Hipertensión","Embarazo/postparto"].includes(x));
 if(alarms.length||Number(p.painLevel)>=7)return{level:"Rojo",className:"red",msg:"Screening orientativo: se recomienda evaluación profesional antes de entrenamiento intenso. Prime OS no constituye autorización médica."};
 if(serious.length||Number(p.painLevel)>=4)return{level:"Amarillo",className:"yellow",msg:"Screening orientativo: reduce intensidad, prioriza técnica y considera evaluación profesional según tu condición. Prime OS no sustituye una evaluación clínica."};
 return{level:"Verde",className:"green",msg:"Screening orientativo: no se identifican señales de alarma en los datos declarados. Esto no constituye autorización médica."};
}

function renderScreening(){const r=evaluateRisk(state.profile),box=$("#screeningResult"); if(!box)return; box.className="decision "+r.className; box.innerHTML=`<strong>Resultado orientativo: ${r.level}</strong><br>${r.msg}`;}
function showValidation(errors){const box=$("#screeningResult"); box.className="decision red form-error"; box.innerHTML=`<strong>Faltan datos obligatorios:</strong><ul class="form-error-list">${errors.map(e=>`<li>${e}</li>`).join("")}</ul>`;}
function renderDistributionOptions(){
 const days=Number($("#generatorDays")?.value||3),sel=$("#generatorDistribution"),current=state.planMeta?.distribution||defaultDistributionForDays(days);
 if(!sel)return;
 const opts=distributionOptionsForDays(days);
 sel.innerHTML=opts.map(o=>`<option value="${escapeHtml(o.value)}" ${o.value===current?"selected":""}>${escapeHtml(o.label)}</option>`).join("");
 if(!opts.some(o=>o.value===current))sel.value=opts[0].value;
}
function renderGeneratorWeekdayOptions(){
 const days=Number($("#generatorDays")?.value||3);
 const box=$("#generatorWeekdayChoices");if(!box)return;
 const hasStored=Array.isArray(state.ui?.generator?.weekdaySchedule);
 const schedule=hasStored
   ?Array.from(new Set(state.ui.generator.weekdaySchedule.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7))).sort((a,b)=>a-b)
   :defaultWeekdaySchedule(days);
 box.innerHTML=WEEKDAYS_ES.map((name,i)=>`<label class="weekday-choice ${schedule.includes(i)?"selected":""}"><input type="checkbox" data-generator-weekday="${i}" ${schedule.includes(i)?"checked":""}><span>${name}</span></label>`).join("");
}
function renderSplitPreview(){
 const days=Number($("#generatorDays")?.value||3),focus=$("#generatorFocus")?.value||"general",goal=$("#generatorGoal")?.value||"Ganar masa muscular",distribution=$("#generatorDistribution")?.value||defaultDistributionForDays(days),opt=getDistribution(days,distribution),box=$("#splitPreview");
 if(!box)return;
 const hasStored=Array.isArray(state.ui?.generator?.weekdaySchedule);
 const schedule=hasStored
   ?Array.from(new Set(state.ui.generator.weekdaySchedule.map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<7))).sort((a,b)=>a-b)
   :defaultWeekdaySchedule(days);
 const profile={...state.profile,days:String(days),level:$("#generatorLevel")?.value||state.profile.level||"Intermedio",goal,focus,distribution:opt.value,weekdaySchedule:schedule};
 let preview=[];
 const complete=schedule.length===days;
 if(complete){
   try{preview=trainingEngine(days,profile.level,goal,focus,profile,0,opt.value)||[];}
   catch(err){console.error("Prime OS: preview engine error",err);}
 }
 const cardioPlan=complete?concurrentCardioPlan(goal,schedule,profile.level,profile):null;
 const allUniqueRefs=Array.from(new Set([
   ...preview.flatMap(day=>(day.exercises||[]).flatMap(e=>Array.isArray(e.evidenceRefs)?e.evidenceRefs:[])),
   ...(cardioPlan?.evidenceRefs||[])
 ]));
 const top=`<div class="decision ${complete?"green":"yellow"}"><strong>Propuesta de Semana 1</strong><br><span class="small-muted">${escapeHtml(opt.label)} · ${escapeHtml(opt.basis)}</span><br><span class="small-muted">${complete?"Días elegidos: "+schedule.map(i=>WEEKDAYS_ES[i]).join(" · "):"Marca en la lista los días en que vas a entrenar (de 1 a 6)."}</span><br><span class="small-muted">La vista previa usa el mismo motor que materializa las 6 semanas y muestra la prescripción de la primera semana.</span></div>`;
 const body=complete?preview.map((day,i)=>{
   const weekday=WEEKDAYS_ES[schedule[i]]||`Sesión ${i+1}`;
   const exercises=(day.exercises||[]).map(e=>`<div class="preview-exercise"><strong>${escapeHtml(e.name)}</strong><span>${e.sets} series · ${escapeHtml(e.reps)} reps · RIR ${escapeHtml(e.targetRir||"—")} · descanso ${escapeHtml(e.rest)}</span>${e.restrictionNote?`<small class="preview-restriction">${escapeHtml(e.restrictionNote)}</small>`:""}</div>`).join("");
   return `<div class="split-day"><h4>${escapeHtml(weekday)} · ${escapeHtml(day.title||`Sesión ${i+1}`)}</h4><p>${summaryForSplit(day.title||"")}</p>${exercises||`<div class="warning"><strong>Sin ejercicios compatibles en la vista previa.</strong></div>`}</div>`;
 }).join(""):`<div class="decision"><strong>Marca al menos un día de entrenamiento para ver tu propuesta.</strong></div>`;
 const cardioBlock=cardioPlan?`<div class="preview-cardio-card"><h4>Cardio concurrente sugerido (${escapeHtml(cardioPlan.goal)})</h4><div class="preview-cardio-grid"><div><strong>Modalidad</strong><span>${escapeHtml(cardioPlan.modality)}</span></div><div><strong>Volumen</strong><span>${cardioPlan.sessionsPerWeek} sesiones/sem · ${escapeHtml(cardioPlan.durationMin)}</span></div><div><strong>Intensidad</strong><span>${escapeHtml(cardioPlan.intensity)}</span></div><div><strong>Días recomendados</strong><span>${cardioPlan.recommendedDays.length?escapeHtml(cardioPlan.recommendedDays.join(" · ")):"Separado ≥6 h de fuerza"}</span></div></div><p class="small-muted">${escapeHtml(cardioPlan.separationRule)}</p><div class="preview-cardio-chips">${window.PrimeEvidenceUI?window.PrimeEvidenceUI.renderChips(cardioPlan.evidenceRefs):escapeHtml(evidenceRefText(cardioPlan.evidenceRefs))}</div></div>`:"";
 const evidenceFooter=(complete&&allUniqueRefs.length)?`<details class="preview-evidence-details"><summary>Evidencia aplicada en esta rutina (${allUniqueRefs.length} fuentes) — pulsar para ver fichas</summary><div class="preview-evidence-body">${window.PrimeEvidenceUI ? window.PrimeEvidenceUI.renderChips(allUniqueRefs) : escapeHtml(allUniqueRefs.map(k=>EVIDENCE_KEYS[k]||k).join(", "))}</div></details>`:"";
 box.innerHTML=top+body+cardioBlock+evidenceFooter+`<div class="decision"><strong>Bloque de 6 semanas:</strong> Semana 1 Base · Semana 2 Progresión · Semana 3 Progresión de dosis · Semana 4 Intensificación · Semana 5 Consolidación · Semana 6 Reducción de fatiga.</div>`;
}
function renderSelectors(){
  ensureGeneratedRoutineIntegrity();
  const weekSelect=$("#weekSelect");
  if(weekSelect)weekSelect.innerHTML=state.weeks.map(w=>`<option value="${escapeHtml(w)}" ${w===state.selectedWeek?"selected":""}>${escapeHtml(w)}</option>`).join("");
  const planned=new Set(Object.keys(state.routine?.[state.selectedWeek]||{}).filter(k=>WEEKDAYS_ES.includes(k)));
  const daySelect=$("#daySelect");
  if(daySelect)daySelect.innerHTML=WEEKDAYS_ES.map(name=>`<option value="${escapeHtml(name)}" ${name===state.selectedDay?"selected":""}>${escapeHtml(name)}${planned.has(name)?" · Entrenamiento":" · Descanso"}</option>`).join("");
}
function currentDayObj(){
  const planned=state.routine[state.selectedWeek]?.[state.selectedDay];
  if(planned)return planned;
  return {title:"Descanso / sin entrenamiento programado",exercises:[],isRestDay:true,weekday:state.selectedDay};
}
function ensureCurrentDay(){if(!state.routine[state.selectedWeek])state.routine[state.selectedWeek]={}; if(!state.routine[state.selectedWeek][state.selectedDay])state.routine[state.selectedWeek][state.selectedDay]={title:"Día personalizado",exercises:[]}; return state.routine[state.selectedWeek][state.selectedDay];}
function renderEvidenceSettings(){
 const box=$("#evidenceList");
 if(box)box.innerHTML=EVIDENCE_REGISTRY.map((item,i)=>`<div class="evidence-item"><div class="evidence-head"><strong>${i+1}. ${escapeHtml(item.source)}</strong><span class="evidence-type">${escapeHtml(item.type)} · ${item.year}</span></div><h4>${escapeHtml(item.title)}</h4><p class="small-muted">${escapeHtml(item.id)}</p><p>${escapeHtml(item.use)}</p><div class="evidence-links"><a href="${item.url}" target="_blank" rel="noopener">PubMed / referencia</a>${item.sourceUrl?`<a href="${item.sourceUrl}" target="_blank" rel="noopener">Fuente institucional</a>`:""}</div></div>`).join("");
 const db=$("#evidenceDatabaseList");
 if(db)db.innerHTML=EVIDENCE_DATABASES.map(item=>`<div class="database-item"><a href="${item.url}" target="_blank" rel="noopener"><strong>${escapeHtml(item.name)}</strong></a><span>${escapeHtml(item.role)}</span></div>`).join("");
 const meta=$("#evidenceVersion");if(meta)meta.textContent="Registro de evidencia actualizado: "+EVIDENCE_VERSION;
}
function renderHome(){ const hasRoutine=Object.values(state.routine||{}).some(week=>Object.values(week||{}).some(day=>(day?.exercises||[]).length>0)); const imported=!state.planMeta.generated&&hasRoutine; const days=Number(state.planMeta?.days||state.profile?.days||0); $("#homePlanTitle").textContent=state.planMeta.generated?`${state.planMeta.goal} · ${state.planMeta.days} días`:imported?`Rutina cargada · ${days||"—"} días`:"Sin rutina generada"; $("#homeDays").textContent=(state.planMeta.generated||imported)?(days||"—"):"—"; $("#homeLevel").textContent=state.planMeta.generated?state.planMeta.level:imported?"Cargada":"—"; $("#homeGoal").textContent=state.planMeta.generated?state.planMeta.goal:imported?"Rutina importada":"—"; $("#homeRisk").textContent=state.profile.risk||"Sin evaluar";}
function exerciseOptions(group, selected){return (EXERCISE_LIBRARY[group]||EXERCISE_LIBRARY.General).map(e=>`<option value="${escapeHtml(e.name)}" ${e.name===selected?"selected":""}>${escapeHtml(e.name)}</option>`).join("");}
function rgNum(v){const m=String(v??"").replace(",",".").match(/\d+(?:\.\d+)?/);return m?Number(m[0]):NaN;}
function rgFirstNum(v){const n=rgNum(v);return Number.isFinite(n)?String(n):"";}
function rgRestSeconds(rest){
  const t=String(rest||"").toLowerCase().replace(",",".");
  const nums=(t.match(/\d+(?:\.\d+)?/g)||[]).map(Number);if(!nums.length)return 90;
  const avg=nums.length>1?(nums[0]+nums[1])/2:nums[0];
  return /min/.test(t)?avg*60:avg;
}
function rgMonogram(group){
  const g=String(group||"General").normalize("NFD").replace(/[̀-ͯ]/g,"");
  const parts=g.split(/[\s/]+/).filter(Boolean);
  return (parts.length>1?parts[0][0]+parts[1][0]:g.slice(0,2)).toUpperCase();
}
function rgLastPerformance(name,excludeId){
  const target=String(name||"").trim().toLowerCase();if(!target)return null;
  const list=(state.sessions||[]).filter(s=>s&&s.id!==excludeId).slice().sort((a,b)=>String(b.performedDate||"").localeCompare(String(a.performedDate||""))||(Number(b.id)||0)-(Number(a.id)||0));
  for(const s of list){
    const ex=(s.exercises||[]).find(x=>String(x.name||"").trim().toLowerCase()===target);
    if(!ex)continue;
    const sets=(ex.sets||[]).filter(x=>x&&(String(x.weight||"").trim()||String(x.reps||"").trim()));
    if(!sets.length)continue;
    return {date:s.performedDate||"",sets};
  }
  return null;
}
function rgLastText(last){
  if(!last)return "";
  const best=last.sets.reduce((a,b)=>(rgNum(b.weight)||0)>(rgNum(a.weight)||0)?b:a,last.sets[0]);
  const w=String(best.weight||"").trim(),r=String(best.reps||"").trim();
  return `${w?w+" kg":"—"}${r?" × "+r:""}`;
}
function registerCard(e,idx,opts={}){
  const source=opts.source||"routine",key=opts.key||"",open=!!opts.open,last=opts.last||null;
  const savedCount=Number(opts.savedCount)||0;
  const setsCount=Math.max(1,savedCount||Number(e.sets)||1);
  const phaseLabel=e.periodizationNote||e.phase||"";
  const rir=e.targetRir||"—";
  const restLabel=e.rest||"—";
  const wPh=i=>{const s=last?.sets?.[i]||last?.sets?.[last.sets.length-1];const w=String(s?.weight||"").trim();return w?w:"kg";};
  const line=s=>`<div class="set-line" data-set-index="${s}">
        <span class="reg-set-label"><strong class="reg-set-num">${s+1}</strong><small>Serie ${s+1} · ${escapeHtml(e.reps)} · RIR ${escapeHtml(rir)}</small></span>
        <input data-set="${s}" data-field="weight" inputmode="decimal" enterkeyhint="next" placeholder="${escapeHtml(wPh(s))}" aria-label="Peso en kg, serie ${s+1}">
        <input data-set="${s}" data-field="repsDone" inputmode="numeric" enterkeyhint="next" placeholder="${escapeHtml(e.reps)}" aria-label="Repeticiones, serie ${s+1}">
        <input data-set="${s}" data-field="rir" inputmode="numeric" enterkeyhint="done" placeholder="${escapeHtml(rir)}" aria-label="RIR, serie ${s+1}">
        <input class="rg-pain" data-set="${s}" data-field="pain" inputmode="numeric" placeholder="0-10" aria-label="Dolor 0 a 10, serie ${s+1}">
        <label class="reg-done-check" title="Marcar serie hecha"><input data-set="${s}" data-field="done" type="checkbox" aria-label="Serie ${s+1} hecha"><span>✓</span></label>
        <button type="button" class="ghost set-remove" data-set-index="${s}" title="Quitar serie" aria-label="Quitar serie ${s+1}">×</button>
      </div>`;
  return `<div class="exercise-row rg-ex${source==="extra"?" extra-session":""}${open?" is-open":""}" data-mode="register" data-index="${idx}" data-source="${source}"${source==="routine"?` data-key="${escapeHtml(key)}"`:""} data-group="${escapeHtml(e.group)}">
    <div class="rg-ex-summary" role="button" tabindex="0" aria-expanded="${open}">
      <span class="rg-ex-badge" aria-hidden="true">${escapeHtml(rgMonogram(e.group))}</span>
      <span class="rg-ex-name">
        <h4>${idx+1}. ${escapeHtml(e.name)}</h4>
        <small class="rg-ex-sub">${source==="extra"?'<span class="draft-badge">Extra</span> ':""}${escapeHtml(e.group)}${e.equipment?" · "+escapeHtml(e.equipment):""}</small>
        <small class="rg-ex-rx">${source==="extra"?'<span class="draft-badge">Extra</span> ':""}${escapeHtml(e.reps)} reps · RIR ${escapeHtml(rir)} · ${escapeHtml(e.group)}</small>
      </span>
      <span class="rg-col rg-col-series"><b class="rg-done-count">0/${setsCount}</b><small>Series</small></span>
      <span class="rg-col rg-col-reps"><b>${escapeHtml(e.reps)}</b><small>Reps</small></span>
      <span class="rg-col rg-col-rir"><b>${escapeHtml(rir)}</b><small>RIR</small></span>
      <span class="rg-play" aria-hidden="true">▶</span>
    </div>
    <div class="rg-ex-body">
      <div class="rg-target">
        <span><b>${Number(e.sets)||setsCount}×${escapeHtml(e.reps)}</b> recomendado</span>
        <span>RIR <b>${escapeHtml(rir)}</b></span>
        <span>Descanso <b>${escapeHtml(restLabel)}</b></span>
        ${phaseLabel?`<span>${escapeHtml(phaseLabel)}</span>`:""}
      </div>
      <div class="rg-last">
        <span class="rg-last-text">${last?`Última vez${last.date?" ("+escapeHtml(last.date)+")":""}: <b>${escapeHtml(rgLastText(last))}</b>`:"Primera vez con este ejercicio: elige un peso con el que llegues al RIR objetivo."}</span>
        <span class="rg-last-actions">
          ${last?`<button type="button" class="ghost rg-fill" data-fill="last">↺ Repetir última vez</button>`:""}
          <button type="button" class="ghost rg-fill" data-fill="rec">Usar recomendado</button>
        </span>
      </div>
      <div class="reg-sets-wrap">
        <div class="reg-sets-head" aria-hidden="true">
          <span>#</span><span>Kg</span><span>Reps</span><span>RIR</span><span class="rg-pain">Dolor</span><span>✓</span><span></span>
        </div>
        <div class="register-sets">${Array.from({length:setsCount},(_,s)=>line(s)).join("")}</div>
      </div>
      <div class="rg-tools">
        <button type="button" class="ghost set-add">+ Serie</button>
        <button type="button" class="ghost rg-pain-toggle" aria-pressed="false">Registrar dolor</button>
        <button type="button" class="ghost reg-rec-toggle" aria-expanded="false">Cómo hacerlo</button>
        <button type="button" class="ghost reg-edit-toggle" aria-expanded="false">Cambiar / editar</button>
      </div>
      <div class="reg-rec-panel">
        <div class="reg-rec-item"><strong>Cómo hacerlo</strong><span>${escapeHtml(e.how)}</span></div>
        <div class="reg-rec-item"><strong>Recomendación</strong><span>${escapeHtml(e.recommendation)}</span></div>
        <div class="reg-rec-item"><strong>Guía de intensidad</strong><span>${escapeHtml(e.loadGuide||"Punto de partida adaptable al objetivo y RIR.")}</span></div>
        ${e.objective?`<div class="reg-rec-item"><strong>Objetivo</strong><span>${escapeHtml(e.objective)}</span></div>`:""}
        ${e.restrictionNote?`<div class="reg-rec-item reg-rec-warn"><strong>Revisión por restricciones</strong><span>${escapeHtml(e.restrictionNote)}</span></div>`:""}
      </div>
      <div class="reg-edit-panel">
        <div class="library-grid three">
          <label>Grupo muscular
            <select data-lib-field="group">${MUSCLES.map(m=>`<option ${m===e.group?"selected":""}>${m}</option>`).join("")}</select>
          </label>
          <label>Ejercicio
            <select data-lib-field="name">${exerciseOptions(e.group,e.name)}</select>
          </label>
          <label>Intensidad / peso
            <select data-lib-field="loadLevel">
              <option ${e.loadLevel==="Bajo"?"selected":""}>Bajo</option>
              <option ${e.loadLevel==="Moderado"?"selected":""}>Moderado</option>
              <option ${e.loadLevel==="Alto"?"selected":""}>Alto</option>
            </select>
          </label>
        </div>
        <button class="ghost manual-toggle" type="button">Editar detalles manualmente</button>
        <div class="manual-fields">
          <div class="field-labels"><span>Ejercicio</span><span>Grupo</span><span>Series</span><span>Reps</span><span>Descanso</span></div>
          <div class="exercise-edit">
            <input data-field="name" value="${escapeHtml(e.name)}" placeholder="Ejercicio">
            <select data-field="group">${MUSCLES.map(m=>`<option ${m===e.group?"selected":""}>${m}</option>`).join("")}</select>
            <input data-field="sets" type="number" min="1" value="${e.sets}">
            <input data-field="reps" value="${escapeHtml(e.reps)}" placeholder="Reps">
            <input data-field="rest" value="${escapeHtml(e.rest)}" placeholder="Descanso">
          </div>
          <textarea data-field="equipment" placeholder="Aparato recomendado">${escapeHtml(e.equipment)}</textarea>
          <textarea data-field="objective" placeholder="Objetivo">${escapeHtml(e.objective)}</textarea>
          <textarea data-field="how" placeholder="Cómo hacerlo">${escapeHtml(e.how)}</textarea>
          <textarea data-field="recommendation" placeholder="Recomendación">${escapeHtml(e.recommendation)}</textarea>
          <textarea data-field="note" placeholder="Nota extra">${escapeHtml(e.note||"")}</textarea>
        </div>
      </div>
      <div class="reg-footer">
        <textarea data-field="sessionNotes" class="reg-notes" rows="2" placeholder="Notas del ejercicio (técnica, sensaciones, máquina usada…)"></textarea>
        <div class="reg-footer-actions">
          <button type="button" class="danger remove-register-exercise">Quitar ejercicio</button>
        </div>
      </div>
    </div>
  </div>`;
}
function rtCue(t){const s=String(t||"").trim();const m=s.match(/^.{20,140}?[.;](\s|$)/);return m?m[0].trim():(s.length>140?s.slice(0,137).trim()+"…":s);}
function rtRestSeconds(rest){const t=String(rest||"").toLowerCase();const n=(t.match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>Number(x.replace(",",".")));if(!n.length)return 90;const avg=n.reduce((a,b)=>a+b,0)/n.length;return /min/.test(t)?avg*60:avg;}
function rtDayStats(ex){const sets=ex.reduce((a,e)=>a+(Number(e.sets)||0),0);const sec=ex.reduce((a,e)=>a+(Number(e.sets)||0)*(40+rtRestSeconds(e.rest)),0)+480;return {sets,min:Math.round(sec/60/5)*5};}
function rtEvidenceHtml(ex){
  const keys=[...new Set(ex.flatMap(e=>Array.isArray(e.evidenceRefs)?e.evidenceRefs:[]))];
  if(!keys.length)return "";
  const notes=[...new Set(ex.map(e=>e.marginalDoseNote).filter(Boolean))];
  const why=[...new Set(ex.map(e=>e.trainingRationale).filter(Boolean))];
  const traces=ex.filter(e=>Array.isArray(e.evidenceTrace)&&e.evidenceTrace.length).map(e=>`<details class="evidence-trace-details"><summary>${escapeHtml(e.name)}</summary><ul class="evidence-trace-list">${e.evidenceTrace.map(t=>`<li><strong>${escapeHtml(t.param)}</strong> (${escapeHtml(t.value)}) — ${escapeHtml(evidenceRefText(t.fuentes))}: <span class="small-muted">${escapeHtml(t.porQue)}</span></li>`).join("")}</ul></details>`).join("");
  return `<details class="rt-why" id="rtWhy"><summary><span>Por qué esta rutina</span><span class="rt-count">${keys.length} fuentes</span></summary><div class="rt-why-body">
    ${why.slice(0,3).map(w=>`<p>${escapeHtml(w)}</p>`).join("")}
    ${notes.length?`<p class="small-muted"><strong>Curva de dosis:</strong> ${notes.map(escapeHtml).join(" ")}</p>`:""}
    <div class="rt-chips">${window.PrimeEvidenceUI?window.PrimeEvidenceUI.renderChips(keys):escapeHtml(evidenceRefText(keys))}</div>
    ${traces?`<p class="rt-trace-title">Trazabilidad por ejercicio</p>${traces}`:""}
  </div></details>`;
}
function rtRest(v){const t=String(v||"").trim();if(!t)return {v:"—",u:"descanso"};const m=t.match(/^([\d.,\s\-–]+)\s*(min|s|seg)/i);if(!m)return {v:t,u:"descanso"};return {v:m[1].trim().replace(/\./g,",").replace(/\s*-\s*/,"–"),u:/min/i.test(m[2])?"min":"seg"};}
function rtShort(v){return String(v||"—").replace(/\s*min\b/," min").replace(/(\d)\.(\d)/g,"$1,$2");}
function libraryCard(e,idx,mode="routine"){
  hydrateExercise(e);
  if(mode==="register") return registerCard(e,idx);
  const refs=Array.isArray(e.evidenceRefs)?e.evidenceRefs:[];
  let next=null;try{next=nextDoseFor(e,state.selectedWeek);}catch(err){}
  const nextTxt=next&&next.status!=="pendiente"&&next.weight?`${String(next.weight).replace(".",",")} kg × ${next.status==="sumar_reps"?`${next.reps}–${next.repsRange[1]}`:`${next.repsRange[0]}–${next.repsRange[1]}`}`:"";
  const sub=[e.group,e.equipment].filter(Boolean).map(escapeHtml).join(" · ");
  return `<div class="exercise-row rt-card" data-index="${idx}" style="--i:${idx}">
    <div class="rt-top"><span class="rt-num" aria-hidden="true">${idx+1}</span><div class="rt-title"><h4>${escapeHtml(e.name)}</h4><span class="rt-sub">${sub}</span></div></div>
    <div class="rt-dose" role="list">
      <div role="listitem"><b>${escapeHtml(String(e.sets))}</b><small>series</small></div>
      <div role="listitem"><b>${escapeHtml(e.reps)}</b><small>reps</small></div>
      <div role="listitem"><b>${escapeHtml(e.targetRir||"—")}</b><small>RIR</small></div>
      ${(()=>{const r=rtRest(e.rest);return `<div role="listitem"><b>${escapeHtml(r.v)}</b><small>${escapeHtml(r.u)}</small></div>`;})()}
    </div>
    ${nextTxt?`<div class="rt-next"><span>Próxima vez</span><strong>${escapeHtml(nextTxt)}</strong><small>${escapeHtml(next.reason)}</small></div>`:""}
    ${e.volumeProgression?`<div class="rt-flag">＋1 serie · ${escapeHtml(e.volumeProgression)}</div>`:""}
    ${e.restrictionNote?`<div class="rt-flag rt-warn">${escapeHtml(e.restrictionNote)}</div>`:""}
    ${e.how?`<p class="rt-cue">${escapeHtml(rtCue(e.how))}</p>`:""}
    <details class="rt-more"><summary>Detalles y técnica</summary>
      <div class="rt-more-body">
        ${e.how?`<p><strong>Técnica:</strong> ${escapeHtml(e.how)}</p>`:""}
        ${e.recommendation?`<p><strong>Consejo:</strong> ${escapeHtml(e.recommendation)}</p>`:""}
        ${e.objective?`<p><strong>Objetivo:</strong> ${escapeHtml(e.objective)}</p>`:""}
        <p><strong>Carga:</strong> ${escapeHtml(e.loadGuide||"Punto de partida adaptable al objetivo y RIR.")}</p>
        ${e.note?`<p><strong>Nota:</strong> ${escapeHtml(e.note)}</p>`:""}
      </div>
    </details>
    <details class="rt-edit" data-rt-edit="${idx}" ${state.ui?.rtEditOpen===idx?"open":""}><summary>Editar</summary>
    <div class="library-card">
      <div class="library-grid three">
        <label>Grupo muscular
          <select data-lib-field="group">${MUSCLES.map(m=>`<option ${m===e.group?"selected":""}>${m}</option>`).join("")}</select>
        </label>
        <label>Ejercicio
          <select data-lib-field="name">${exerciseOptions(e.group,e.name)}</select>
        </label>
        <label>Intensidad / peso
          <select data-lib-field="loadLevel">
            <option ${e.loadLevel==="Bajo"?"selected":""}>Bajo</option>
            <option ${e.loadLevel==="Moderado"?"selected":""}>Moderado</option>
            <option ${e.loadLevel==="Alto"?"selected":""}>Alto</option>
          </select>
        </label>
      </div>
      <button class="ghost manual-toggle" type="button">Editar series, reps y textos</button>
      <div class="manual-fields">
        <div class="field-labels"><span>Ejercicio</span><span>Grupo</span><span>Series</span><span>Reps</span><span>Descanso</span></div>
        <div class="exercise-edit">
          <input data-field="name" value="${escapeHtml(e.name)}" placeholder="Ejercicio">
          <select data-field="group">${MUSCLES.map(m=>`<option ${m===e.group?"selected":""}>${m}</option>`).join("")}</select>
          <input data-field="sets" type="number" min="1" value="${e.sets}">
          <input data-field="reps" value="${escapeHtml(e.reps)}" placeholder="Reps">
          <input data-field="rest" value="${escapeHtml(e.rest)}" placeholder="Descanso">
        </div>
        <textarea data-field="equipment" placeholder="Aparato recomendado">${escapeHtml(e.equipment)}</textarea>
        <textarea data-field="objective" placeholder="Objetivo">${escapeHtml(e.objective)}</textarea>
        <textarea data-field="how" placeholder="Cómo hacerlo">${escapeHtml(e.how)}</textarea>
        <textarea data-field="recommendation" placeholder="Recomendación">${escapeHtml(e.recommendation)}</textarea>
        <textarea data-field="note" placeholder="Nota extra">${escapeHtml(e.note||"")}</textarea>
      </div>
      <div class="actions-row"><button class="danger remove-exercise">Quitar ejercicio</button></div>
    </div>
    </details>
  </div>`;
}
function attachLibraryEvents(container, mode="routine"){
  function setExerciseForRow(row, newExercise){
    const idx=Number(row.dataset.index);
    if(mode==="register"){
      const draft=getDraft();
      const source=row.dataset.source || "routine";
      if(source==="extra"){
        if(!draft.extra[idx]) draft.extra[idx]={exercise:newExercise,sets:[],notes:""};
        draft.extra[idx].exercise=newExercise;
      }else{
        const key=row.dataset.key;
        if(!draft.routine[key]) draft.routine[key]={exercise:newExercise,sets:[],notes:""};
        draft.routine[key].exercise=newExercise;
        draft.routine[key].removed=false;
      }
    }else{
      const day=ensureCurrentDay();
      day.exercises[idx]=newExercise;
    }
    saveState();
    renderAll();
  }

  container.querySelectorAll("[data-lib-field='group']").forEach(sel=>sel.addEventListener("change",()=>{
    const row=sel.closest(".exercise-row"), group=sel.value;
    setExerciseForRow(row, defaultExercise(group));
  }));

  container.querySelectorAll("[data-lib-field='name']").forEach(sel=>sel.addEventListener("change",()=>{
    const row=sel.closest(".exercise-row"), group=row.querySelector("[data-lib-field='group']").value;
    const item=(EXERCISE_LIBRARY[group]||[]).find(e=>e.name===sel.value) || EXERCISE_LIBRARY[group]?.[0] || EXERCISE_LIBRARY.General[0];
    const level=row.querySelector("[data-lib-field='loadLevel']")?.value || "Moderado";
    setExerciseForRow(row, applyLoadToExercise(makeExerciseFromLibrary(item), level));
  }));

  container.querySelectorAll("[data-lib-field='loadLevel']").forEach(sel=>sel.addEventListener("change",()=>{
    const row=sel.closest(".exercise-row"), idx=Number(row.dataset.index);
    if(mode==="register"){
      const draft=getDraft();
      const source=row.dataset.source || "routine";
      let ex;
      if(source==="extra"){
        ex=draft.extra[idx]?.exercise || defaultExercise("Pecho");
        if(!draft.extra[idx]) draft.extra[idx]={exercise:ex,sets:[],notes:""};
        draft.extra[idx].exercise=applyLoadToExercise(ex, sel.value);
      }else{
        const key=row.dataset.key;
        const base=getRegisterPlan().obj.exercises[idx];
        ex=draft.routine[key]?.exercise || JSON.parse(JSON.stringify(base));
        if(!draft.routine[key]) draft.routine[key]={exercise:ex,sets:[],notes:""};
        draft.routine[key].exercise=applyLoadToExercise(ex, sel.value);
      }
    }else{
      const day=ensureCurrentDay();
      if(day.exercises[idx]) applyLoadToExercise(day.exercises[idx], sel.value);
    }
    saveState();
    renderAll();
  }));

  container.querySelectorAll(".manual-toggle").forEach(btn=>btn.addEventListener("click",()=>btn.nextElementSibling.classList.toggle("open")));
  if(mode==="register"){
    const renumberSetLines=(row)=>{
      row.querySelectorAll(".set-line").forEach((line,i)=>{
        line.dataset.setIndex=String(i);
        line.querySelectorAll("[data-set]").forEach(el=>el.dataset.set=String(i));
        const num=line.querySelector(".reg-set-num");
        if(num){
          num.textContent=num.closest(".rg-ex")?String(i+1):`Serie ${i+1}`;
        }else{
          const label=line.querySelector("span");
          if(label){
            const textNode=Array.from(label.childNodes).find(n=>n.nodeType===Node.TEXT_NODE);
            if(textNode) textNode.nodeValue=`Serie ${i+1}`;
            else label.insertBefore(document.createTextNode(`Serie ${i+1}`),label.firstChild);
          }
        }
        const rm=line.querySelector(".set-remove");
        if(rm) rm.dataset.setIndex=String(i);
        if(line.closest(".rg-ex")){
          const sm=line.querySelector(".reg-set-label small");
          if(sm) sm.textContent=sm.textContent.replace(/^Serie \d+/,`Serie ${i+1}`);
          line.querySelectorAll("[aria-label]").forEach(el=>el.setAttribute("aria-label",el.getAttribute("aria-label").replace(/\d+$/,String(i+1))));
        }
      });
    };

    container.querySelectorAll(".reg-rec-toggle").forEach(btn=>btn.addEventListener("click",()=>{
      const panel=btn.closest(".exercise-row")?.querySelector(".reg-rec-panel");
      if(!panel) return;
      const open=panel.classList.toggle("open");
      btn.classList.toggle("active",open);
      btn.setAttribute("aria-expanded",String(open));
    }));

    container.querySelectorAll(".reg-edit-toggle").forEach(btn=>btn.addEventListener("click",()=>{
      const panel=btn.closest(".exercise-row")?.querySelector(".reg-edit-panel");
      if(!panel) return;
      const open=panel.classList.toggle("open");
      btn.classList.toggle("active",open);
      btn.setAttribute("aria-expanded",String(open));
    }));

    container.querySelectorAll(".set-add").forEach(btn=>btn.addEventListener("click",()=>{
      const row=btn.closest(".exercise-row");if(!row)return;
      const setsBox=row.querySelector(".register-sets");
      const lines=row.querySelectorAll(".set-line"),template=lines[lines.length-1];
      if(!setsBox||!template)return;
      const clone=template.cloneNode(true);
      clone.classList.remove("is-done");
      clone.querySelectorAll("input").forEach(el=>{if(el.type==="checkbox")el.checked=false;else el.value="";});
      setsBox.appendChild(clone);
      renumberSetLines(row);
      collectRegisterDraft();
    }));

    container.querySelectorAll(".register-sets").forEach(setsBox=>{
      setsBox.addEventListener("click",(ev)=>{
        const btn=ev.target.closest(".set-remove");
        if(!btn||!setsBox.contains(btn))return;
        const row=setsBox.closest(".exercise-row");if(!row)return;
        const lines=row.querySelectorAll(".set-line");
        if(lines.length<=1){alert("Cada ejercicio debe conservar al menos una serie.");return;}
        btn.closest(".set-line")?.remove();
        renumberSetLines(row);
        collectRegisterDraft();
      });
      setsBox.addEventListener("change",(ev)=>{
        const target=ev.target;
        if(target?.matches?.('[data-field="done"]')){
          target.closest(".set-line")?.classList.toggle("is-done",!!target.checked);
        }
        collectRegisterDraft();
      });
      setsBox.addEventListener("input",(ev)=>{
        if(ev.target?.matches?.("[data-field]")) collectRegisterDraft();
      });
    });
  }
  container.querySelectorAll("[data-field]").forEach(el=>{
    if(mode==="register"&&el.closest(".register-sets"))return;
    el.addEventListener("input",()=>updateManualFields(container, mode));
    el.addEventListener("change",()=>updateManualFields(container, mode));
  });
}
function updateManualFields(container, mode="routine"){
  if(mode==="register"){
    collectRegisterDraft();
    return;
  }
  const day=ensureCurrentDay();
  container.querySelectorAll(".exercise-row").forEach(row=>{
    const idx=Number(row.dataset.index); if(!day.exercises[idx]) return;
    row.querySelectorAll(".manual-fields [data-field]").forEach(el=>{
      const f=el.dataset.field;
      day.exercises[idx][f]=f==="sets"?Number(el.value||1):el.value;if(f==="reps")day.exercises[idx].userOverrideReps=true;if(f==="rest")day.exercises[idx].userOverrideRest=true;
      if(f==="recommendation") day.exercises[idx].note=el.value;
    });
  });
  saveState();
}
function routineExerciseAdder(){
  const group=state.ui?.routineAdderGroup||"Pecho";
  const selectedName=state.ui?.routineAdderExercise||EXERCISE_LIBRARY[group]?.[0]?.name||"";
  return `<div class="routine-add-panel">
    <div><strong>Añadir ejercicio a la rutina maestra</strong><span>Selecciona músculo y ejercicio. La prescripción se calcula según objetivo, semana y fase actual.</span></div>
    <div class="routine-add-grid">
      <label>Músculo<select id="routineAddGroup">${MUSCLES.map(m=>`<option ${m===group?"selected":""}>${escapeHtml(m)}</option>`).join("")}</select></label>
      <label>Ejercicio<select id="routineAddExercise">${exerciseOptions(group,selectedName)}</select></label>
      <button type="button" class="ghost" id="routineAddConfirm">+ Añadir a rutina</button>
    </div>
  </div>`;
}
function attachRoutineExerciseAdder(box){
  const group=box.querySelector("#routineAddGroup"),name=box.querySelector("#routineAddExercise"),btn=box.querySelector("#routineAddConfirm");
  group?.addEventListener("change",()=>{
    state.ui=state.ui||{};state.ui.routineAdderGroup=group.value;
    state.ui.routineAdderExercise=EXERCISE_LIBRARY[group.value]?.[0]?.name||"";
    if(name)name.innerHTML=exerciseOptions(group.value,state.ui.routineAdderExercise);
    saveState();
  });
  btn?.addEventListener("click",()=>{
    const g=group?.value||"Pecho",n=name?.value||EXERCISE_LIBRARY[g]?.[0]?.name;
    const item=(EXERCISE_LIBRARY[g]||[]).find(e=>e.name===n)||EXERCISE_LIBRARY[g]?.[0];
    if(!item)return;
    const day=ensureCurrentDay(),weekIndex=Number(day.weekIndex??0),goal=state.planMeta?.goal||"Salud general",level=state.planMeta?.level||"Intermedio";
    const ex=makeExerciseFromLibrary(item);
    hydrateExercise(ex,{goal,level,weekIndex});
    ex.sets=prescriptionSets(ex,goal,level,weekIndex);
    ex.loadLevel=periodizationForWeek(goal,weekIndex).loadLevel;
    applyLoadToExercise(ex,ex.loadLevel,{goal,level,weekIndex});
    day.exercises.push(ex);
    state.ui=state.ui||{};state.ui.routineAdderGroup=g;state.ui.routineAdderExercise=n;
    saveState();renderAll();
  });
}
function renderRoutine(){
  ensureGeneratedRoutineIntegrity();
  ensurePlannerSelection();
  applyLiveVolumeProgression(state.selectedWeek);
  const day=currentDayObj(), box=$("#routineList"); if(!box)return;
  const hasAnyRoutine=Object.values(state.routine||{}).some(week=>Object.values(week||{}).some(item=>(item?.exercises||[]).length>0));
  if(!hasAnyRoutine){
    box.innerHTML=`<div class="decision yellow routine-empty-state"><strong>Aún no hay una rutina cargada.</strong><br><span class="small-muted">Completa el formulario o entra en Crear rutina base para materializar la propuesta de 6 semanas con la prescripción del motor.</span><div class="actions-row"><button type="button" class="primary" id="goCreateRoutineBtn">Crear rutina base</button></div></div>`;
    box.querySelector("#goCreateRoutineBtn")?.addEventListener("click",()=>go("crear"));
    return;
  }
  const rows=(day.exercises||[]).map((e,idx)=>libraryCard(e,idx,"routine")).join("");
  const cardioMeta=state.planMeta?.concurrentCardio;
  const cardioToday=cardioMeta?.active&&Array.isArray(cardioMeta.recommendedDays)&&cardioMeta.recommendedDays.includes(state.selectedDay);
  const cardioBanner=cardioMeta?.active?`<div class="preview-cardio-card ${cardioToday?"is-today":""}"><h4>${cardioToday?"Cardio concurrente recomendado hoy":"Cardio concurrente del plan"} (${escapeHtml(cardioMeta.goal)})</h4><p class="small-muted"><strong>${escapeHtml(cardioMeta.modality)}</strong> · ${cardioMeta.sessionsPerWeek} sesiones/sem de ${escapeHtml(cardioMeta.durationMin)} · ${escapeHtml(cardioMeta.intensity)}. Días sugeridos: ${cardioMeta.recommendedDays.length?escapeHtml(cardioMeta.recommendedDays.join(" · ")):"separado ≥6 h de fuerza"}. ${escapeHtml(cardioMeta.separationRule)}</p></div>`:"";
  const exs=day.exercises||[];const st=rtDayStats(exs);
  const header=`<div class="rt-head"><span class="rt-kicker">${escapeHtml(state.selectedWeek)} · ${escapeHtml(state.selectedDay)}</span><h3>${escapeHtml(day.title||"Sesión")}</h3>${day.isRestDay?"":`<div class="rt-stats"><span><b>${exs.length}</b> ejercicios</span><span><b>${st.sets}</b> series</span><span>≈ <b>${st.min}</b> min</span></div>`}</div>`;
  const body=day.isRestDay
    ? `${cardioBanner}<div class="decision"><strong>${escapeHtml(state.selectedDay)} es un día de descanso en esta planificación.</strong><br><span class="small-muted">La sesión está disponible en el día marcado como Entrenamiento.</span></div>`
    : `${cardioBanner}<div class="rt-list">${rows||`<div class="warning card"><strong>Este día no tiene ejercicios.</strong><span>La rutina generada se puede reparar desde el motor.</span></div>`}</div><details class="rt-add" ${state.ui?.rtAddOpen?"open":""}><summary>＋ Añadir ejercicio</summary>${routineExerciseAdder()}</details>${rtEvidenceHtml(exs)}${coverageReportHtml(state.selectedWeek)}`;
  box.innerHTML=routineMigrationBanner()+header+body;
  box.querySelectorAll("details.rt-edit").forEach(d=>d.addEventListener("toggle",()=>{state.ui=state.ui||{};if(d.open)state.ui.rtEditOpen=Number(d.dataset.rtEdit);else if(state.ui.rtEditOpen===Number(d.dataset.rtEdit))state.ui.rtEditOpen=null;}));
  box.querySelector("details.rt-add")?.addEventListener("toggle",e=>{state.ui=state.ui||{};state.ui.rtAddOpen=e.target.open;});
  attachMigrationBanner(box);
  if(!day.isRestDay){
    attachRoutineExerciseAdder(box);
    attachLibraryEvents(box,"routine");
    box.querySelectorAll(".remove-exercise").forEach(btn=>btn.addEventListener("click",()=>{
      const idx=Number(btn.closest(".exercise-row").dataset.index);
      const current=ensureCurrentDay();current.exercises.splice(idx,1);saveState();renderAll();
    }));
  }
}


function localDateISO(){const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());}

function weekdayIndex(dateISO){
  const d=new Date(String(dateISO||"")+"T12:00:00");
  if(Number.isNaN(d.getTime()))return -1;
  return (d.getDay()+6)%7;
}
function weekdayLabel(dateISO){const i=weekdayIndex(dateISO);return i>=0?WEEKDAYS_ES[i]:"";}
function dateForWeekday(target,currentISO){
  const base=new Date(String(currentISO||localDateISO())+"T12:00:00"),current=weekdayIndex(currentISO||localDateISO());
  if(current<0)return localDateISO();
  const t=Math.max(0,Math.min(6,Number(target)||0)),delta=(t-current+7)%7;
  base.setDate(base.getDate()+delta);
  const p=n=>String(n).padStart(2,"0");
  return base.getFullYear()+"-"+p(base.getMonth()+1)+"-"+p(base.getDate());
}
function modalityForDays(days){const n=Math.max(1,Math.min(6,Number(days)||3));return n===1?"1 día":`${n} días`;}
function ensureRegistrationState(){
  state=normalizeStateShape(state);
  state.ui=state.ui||{};state.ui.register=state.ui.register||{};
  const r=state.ui.register,planDays=Number(state.planMeta?.days||state.profile?.days||3);
  r.week=state.weeks.includes(r.week)?r.week:(state.selectedWeek||state.weeks[0]||"Semana 1");
  if(!r.performedDate)r.performedDate=localDateISO();
  r.weekday=weekdayIndex(r.performedDate)>=0?weekdayIndex(r.performedDate):0;
  r.modality=modalityForDays(planDays);
  const days=Object.keys(state.routine[r.week]||{});
  r.sessionKey=days.includes(r.sessionKey)?r.sessionKey:(days.find(d=>WEEKDAYS_ES.includes(d))||days[0]||"Lunes");
  return r;
}
function getRegisterPlan(){
  const r=ensureRegistrationState();
  const obj=state.routine[r.week]?.[r.sessionKey]||{title:"Sin rutina",exercises:[]};
  return {config:r,obj};
}
function setRegisterSelection(field,value){
  const r=ensureRegistrationState();r[field]=value;
  if(field==="week"){
    const days=Object.keys(state.routine[value]||{});
    if(!days.includes(r.sessionKey))r.sessionKey=days.find(d=>WEEKDAYS_ES.includes(d))||days[0]||"Lunes";
  }
  if(field==="sessionKey"){
    const days=Object.keys(state.routine[r.week]||{});
    if(!days.includes(r.sessionKey))r.sessionKey=days.find(d=>WEEKDAYS_ES.includes(d))||days[0]||"Lunes";
  }
  saveState();renderAll();
}
function populateRegisterControls(){
  const r=ensureRegistrationState(),planDays=Number(state.planMeta?.days||state.profile?.days||3),dist=distributionLabel(planDays,state.planMeta?.distribution);
  const week=$("#registerWeek"),date=$("#registerPerformedDate"),weekday=$("#registerWeekday"),mod=$("#registerModality"),ses=$("#registerSession"),status=$("#registerContextStatus");
  if(week)week.innerHTML=state.weeks.map(w=>`<option value="${escapeHtml(w)}" ${w===r.week?"selected":""}>${escapeHtml(w)}</option>`).join("");
  if(date)date.value=r.performedDate||localDateISO();
  if(weekday)weekday.innerHTML=WEEKDAYS_ES.map((name,i)=>`<option value="${i}" ${i===r.weekday?"selected":""}>${name}</option>`).join("");
  if(mod)mod.innerHTML=`<option value="${escapeHtml(modalityForDays(planDays))}" selected>${escapeHtml(modalityForDays(planDays))}</option>`;
  if(ses){
    const days=Object.entries(state.routine[r.week]||{}).filter(([key])=>WEEKDAYS_ES.includes(key));
    ses.innerHTML=days.length?days.map(([key,obj])=>`<option value="${escapeHtml(key)}" ${key===r.sessionKey?"selected":""}>${escapeHtml(obj.title||"Sesión")} · ${escapeHtml(key)}</option>`).join(""):`<option value="">Sin sesión planificada</option>`;
  }
  if(status){
    status.innerHTML=`<strong>${escapeHtml(weekdayLabel(r.performedDate)||"Día")}</strong> · realizado el ${escapeHtml(r.performedDate)} · planificación: ${escapeHtml(r.sessionKey)} · distribución: ${escapeHtml(dist)}`;
  }
}

function draftKey(){
  const r=ensureRegistrationState();
  const key=`${r.week}__${r.performedDate}__${r.sessionKey}`;
  const legacy=`${r.week}__${r.sessionKey}`;
  if(state.sessionDrafts?.[legacy]&&!state.sessionDrafts?.[key])state.sessionDrafts[key]=JSON.parse(JSON.stringify(state.sessionDrafts[legacy]));
  return key;
}
function getDraft(){
  const key=draftKey();if(!state.sessionDrafts)state.sessionDrafts={};
  if(!state.sessionDrafts[key])state.sessionDrafts[key]={routine:{},extra:[]};
  return state.sessionDrafts[key];
}

function routineExerciseKey(e, idx){
  return e.id || `${idx}_${e.name}_${e.group}`;
}
function collectRegisterDraft(){
  const draft=getDraft();

  $$("#registerList .exercise-row").forEach(row=>{
    const idx=Number(row.dataset.index);
    const source=row.dataset.source || "routine";
    const sourceKey=row.dataset.key || "";
    const readExerciseFromRow = () => {
      const group=row.querySelector("[data-lib-field='group']")?.value || row.querySelector("[data-field='group']")?.value || "General";
      const name=row.querySelector("[data-lib-field='name']")?.value || row.querySelector("[data-field='name']")?.value || "Ejercicio";
      const level=row.querySelector("[data-lib-field='loadLevel']")?.value || "Moderado";
      const item=(EXERCISE_LIBRARY[group]||[]).find(x=>x.name===name) || {name,group,equipment:"Equipo a definir",sets:3,reps:"10-12",rest:"90 s",objective:"Ejercicio personalizado.",how:"Describe cómo se ejecuta.",recommendation:"Edita la recomendación."};
      let ex=makeExerciseFromLibrary(item);
      const manualSets=row.querySelector("[data-field='sets']")?.value;
      const manualReps=row.querySelector("[data-field='reps']")?.value;
      const manualRest=row.querySelector("[data-field='rest']")?.value;
      if(manualSets)ex.sets=Number(manualSets||ex.sets);
      if(manualReps){ex.reps=manualReps;ex.userOverrideReps=true;}
      if(manualRest){ex.rest=manualRest;ex.userOverrideRest=true;}
      const plannedExercise=source==="routine"?getRegisterPlan().obj.exercises[idx]:null;
      applyLoadToExercise(ex,level,{goal:state.planMeta?.goal||ex.planGoal,level:state.planMeta?.level||ex.planLevel,weekIndex:plannedExercise?.weekIndex??ex.weekIndex??0});
      return ex;
    };

    const sets=[];
    row.querySelectorAll(".set-line").forEach(line=>{
      const get=f=>line.querySelector(`[data-field="${f}"]`);
      sets.push({
        weight:get("weight")?.value || "",
        reps:get("repsDone")?.value || "",
        rir:get("rir")?.value || "",
        pain:get("pain")?.value || "",
        done:get("done")?.checked || false
      });
    });

    const payload={
      exercise: readExerciseFromRow(),
      sets,
      notes: row.querySelector('[data-field="sessionNotes"]')?.value || ""
    };

    if(source==="extra"){
      draft.extra[idx]=payload;
    }else{
      draft.routine[sourceKey]=payload;
    }
  });
  saveState();
}
function getDraftForExercise(e, idx){
  const draft=getDraft();
  const key=routineExerciseKey(e, idx);
  return draft.routine[key] || null;
}
function applyDraftToSetLine(setLine, data){
  if(!data) return;
  const set = data;
  const setVal=(f,v)=>{
    const el=setLine.querySelector(`[data-field="${f}"]`);
    if(!el) return;
    if(el.type==="checkbox") el.checked=!!v;
    else el.value=v ?? "";
  };
  setVal("weight", set.weight);
  setVal("repsDone", set.reps);
  setVal("rir", set.rir);
  setVal("pain", set.pain);
  setVal("done", set.done);
  setLine.classList.toggle("is-done", !!set.done);
}
function updateRegisterDraftButtonText(){
  const btn=$("#updateSessionDraftBtn");
  if(!btn) return;
  btn.textContent="Actualizar cambios";
}

function registerExerciseAdder(){
  const group=state.ui?.registerAdderGroup||"Pecho";
  const selectedName=state.ui?.registerAdderExercise||EXERCISE_LIBRARY[group]?.[0]?.name||"";
  return `<div class="register-add-panel">
    <div class="register-add-head"><strong>Añadir ejercicio a esta sesión</strong><span>Se agrega solo al registro de esta sesión y no modifica la rutina maestra. Su prescripción de series, reps, RIR y descanso usa el mismo objetivo y fase.</span></div>
    <div class="register-add-grid">
      <label>Músculo<select id="registerAddGroup">${MUSCLES.map(m=>`<option ${m===group?"selected":""}>${escapeHtml(m)}</option>`).join("")}</select></label>
      <label>Ejercicio<select id="registerAddExercise">${exerciseOptions(group,selectedName)}</select></label>
      <button type="button" class="ghost" id="registerAddConfirm">+ Añadir ejercicio</button>
    </div>
  </div>`;
}
function attachRegisterExerciseAdder(box){
  const group=box.querySelector("#registerAddGroup"),name=box.querySelector("#registerAddExercise"),btn=box.querySelector("#registerAddConfirm");
  group?.addEventListener("change",()=>{
    state.ui=state.ui||{};
    state.ui.registerAdderGroup=group.value;
    state.ui.registerAdderExercise=EXERCISE_LIBRARY[group.value]?.[0]?.name||"";
    if(name)name.innerHTML=exerciseOptions(group.value,state.ui.registerAdderExercise);
    saveState();
  });
  name?.addEventListener("change",()=>{
    state.ui=state.ui||{};
    state.ui.registerAdderExercise=name.value;
    saveState();
  });
  btn?.addEventListener("click",()=>{
    const r=ensureRegistrationState();
    const weekIndex=Math.max(0,Number(String(r.week||"Semana 1").match(/\d+/)?.[0]||1)-1);
    const goal=state.planMeta?.goal||"Salud general",level=state.planMeta?.level||"Intermedio";
    const g=group?.value||"Pecho",n=name?.value||"";
    const item=(EXERCISE_LIBRARY[g]||[]).find(e=>e.name===n)||EXERCISE_LIBRARY[g]?.[0];
    if(!item)return;
    const ex=makeExerciseFromLibrary(item);
    hydrateExercise(ex,{goal,level,weekIndex});
    ex.sets=prescriptionSets(ex,goal,level,weekIndex);
    ex.loadLevel=periodizationForWeek(goal,weekIndex).loadLevel;
    applyLoadToExercise(ex,ex.loadLevel,{goal,level,weekIndex});
    const draft=getDraft();
    draft.extra=draft.extra||[];
    draft.extra.unshift({exercise:ex,sets:[],notes:""});
    saveState();
    renderAll();
  });
}
function rgDayTabs(r){
  const days=Object.entries(state.routine[r.week]||{}).filter(([key,obj])=>WEEKDAYS_ES.includes(key)&&!obj?.isRestDay&&(obj?.exercises||[]).length);
  if(!days.length)return "";
  return `<div class="rg-tabs" role="tablist" aria-label="Sesiones de ${escapeHtml(r.week)}">${days.map(([key,obj],i)=>`<button type="button" role="tab" class="rg-tab${key===r.sessionKey?" active":""}" aria-selected="${key===r.sessionKey}" data-session-key="${escapeHtml(key)}"><small>Día ${i+1} · ${escapeHtml(key)}</small><span>${escapeHtml(obj.title||"Sesión")}</span></button>`).join("")}</div>`;
}
function rgHero(r,day){
  const meta=state.planMeta||{};
  const chips=[
    meta.goal?["Objetivo",meta.goal]:null,
    meta.level?["Nivel",meta.level]:null,
    ["Semana",String(r.week||"").replace(/^Semana\s*/i,"")],
    ["Fecha",`${weekdayLabel(r.performedDate)||""} ${r.performedDate||""}`.trim()],
    meta.days?["Frecuencia",`${meta.days} días/sem`]:null
  ].filter(Boolean);
  return `<div class="rg-hero">
    <h3 class="rg-title">${escapeHtml(day.title||"Sesión")} <span>· ${escapeHtml(r.sessionKey||"")}</span></h3>
    <div class="rg-chips">${chips.map(([k,v])=>`<span class="rg-chip">${escapeHtml(k)}: <b>${escapeHtml(v)}</b></span>`).join("")}</div>
  </div>${rgDayTabs(r)}`;
}
function rgSummaryHtml(){
  return `<aside class="rg-summary" aria-label="Resumen de la sesión">
    <details class="rg-summary-box"${(window.matchMedia&&window.matchMedia("(max-width:1100px)").matches)?"":" open"}>
      <summary><h4>Resumen de la sesión</h4><span class="rg-sum-progress"></span><span class="rg-sum-bar"><span></span></span></summary>
      <div class="rg-sum-item"><i aria-hidden="true">◎</i><div><b class="rg-sum-sets"></b><small class="rg-sum-groups"></small><small class="rg-sum-note">Hoy por grupo y (series hechas en la semana / objetivo semanal de ese grupo). Cada músculo tiene su propio objetivo.</small></div></div>
      <div class="rg-sum-item"><i aria-hidden="true">↗</i><div><b>Progresión</b><small>Si completas el rango de reps con el RIR objetivo en todas las series, sube +2,5-5% de carga o +1-2 reps la próxima vez.</small></div></div>
      <div class="rg-sum-item"><i aria-hidden="true">⏱</i><div><b class="rg-sum-rest"></b><small>Descanso entre series</small></div></div>
      <div class="rg-sum-item"><i aria-hidden="true">◷</i><div><b class="rg-sum-time"></b><small>Duración estimada (incluye ~8 min de calentamiento)</small></div></div>
    </details>
  </aside>`;
}
function refreshRegisterProgress(){
  const list=$("#registerList");if(!list)return;
  let total=0,done=0,secs=0;const groups={},rests=[];
  list.querySelectorAll(".exercise-row").forEach(row=>{
    const lines=row.querySelectorAll(".set-line"),n=lines.length,d=row.querySelectorAll('.set-line [data-field="done"]:checked').length;
    total+=n;done+=d;
    const g=row.dataset.group||"General";groups[g]=(groups[g]||0)+n;
    const rest=rgRestSeconds(row.dataset.rest);rests.push(rest);secs+=n*(40+rest);
    const c=row.querySelector(".rg-done-count");if(c)c.textContent=`${d}/${n}`;
    row.classList.toggle("is-complete",n>0&&d===n);
  });
  const box=list.querySelector(".rg-summary");if(!box)return;
  const pct=total?Math.round(done/total*100):0;
  box.querySelector(".rg-sum-progress").textContent=`${done}/${total} series`;
  box.querySelector(".rg-sum-bar span").style.width=pct+"%";
  box.querySelector(".rg-sum-sets").textContent=`${total} series para hoy`;
  // Contexto semanal: cada grupo tiene su propio objetivo semanal; las series de hoy no se suman entre grupos.
  let wk=null;try{wk=weekGroupStats(getRegisterPlan().config.week,{excludeId:state.ui?.register?.editingSessionId});}catch(e){}
  const doneToday={};list.querySelectorAll(".exercise-row").forEach(row=>{const g=row.dataset.group||"General";doneToday[g]=(doneToday[g]||0)+row.querySelectorAll('.set-line [data-field="done"]:checked').length;});
  box.querySelector(".rg-sum-groups").textContent=Object.entries(groups).map(([g,n])=>{const t=wk?.target[g]||0;return t?`${g} ${n} (semana ${(wk.done[g]||0)+(doneToday[g]||0)}/${t})`:`${g} ${n}`;}).join(" · ")||"—";
  const fmt=s=>s>=60?`${Math.round(s/6)/10} min`.replace(".",","):`${Math.round(s)} s`;
  box.querySelector(".rg-sum-rest").textContent=rests.length?(Math.min(...rests)===Math.max(...rests)?fmt(rests[0]):`${fmt(Math.min(...rests))} – ${fmt(Math.max(...rests))}`):"—";
  const min=Math.round(secs/60)+8;
  box.querySelector(".rg-sum-time").textContent=total?`≈ ${Math.max(10,min-5)}–${min+5} min`:"—";
}
function rgFillSets(row,mode,onlyLine){
  const last=row._rgLast||null,lines=Array.from(row.querySelectorAll(".set-line"));
  const targets=onlyLine?[onlyLine]:lines;
  targets.forEach(line=>{
    const i=lines.indexOf(line),prev=i>0?lines[i-1]:null;
    const lastSet=last?.sets?.[i]||last?.sets?.[last?.sets?.length-1];
    const set=(f,v)=>{const el=line.querySelector(`[data-field="${f}"]`);if(el&&!String(el.value).trim()&&v!==undefined&&v!==null&&String(v).trim()!=="")el.value=String(v).trim();};
    const pv=f=>prev?.querySelector(`[data-field="${f}"]`)?.value;
    const ph=f=>rgFirstNum(line.querySelector(`[data-field="${f}"]`)?.placeholder);
    if(mode==="last"&&lastSet){set("weight",lastSet.weight);set("repsDone",lastSet.reps);set("rir",lastSet.rir);return;}
    if(mode==="done"){set("weight",pv("weight")||lastSet?.weight);set("repsDone",pv("repsDone")||ph("repsDone"));set("rir",pv("rir")||ph("rir"));return;}
    set("weight",lastSet?.weight);set("repsDone",ph("repsDone"));set("rir",ph("rir"));
  });
}
function renderRegister(){
  ensureGeneratedRoutineIntegrity();
  const plan=getRegisterPlan(),day=plan.obj,r=plan.config,box=$("#registerList");if(!box)return;
  populateRegisterControls();
  const draft=getDraft();
  const hero=$("#registerHero");
  if(hero){
    hero.innerHTML=rgHero(r,day);
    hero.querySelectorAll(".rg-tab").forEach(tab=>tab.addEventListener("click",()=>{
      if(tab.dataset.sessionKey===r.sessionKey)return;
      collectRegisterDraft();setRegisterSelection("sessionKey",tab.dataset.sessionKey);
    }));
  }
  const items=[];
  (day.exercises||[]).forEach((e,idx)=>{
    hydrateExercise(e);
    const key=routineExerciseKey(e,idx),d=draft.routine[key];
    if(d?.removed)return;
    items.push({e:d?.exercise?d.exercise:e,idx,source:"routine",key,saved:d||null});
  });
  (draft.extra||[]).forEach((item,idx)=>{const e=item.exercise||defaultExercise("Pecho");hydrateExercise(e);items.push({e,idx,source:"extra",key:"",saved:item||null});});
  const uiKey=it=>it.source==="extra"?`extra:${it.idx}`:`routine:${it.key}`;
  let openKey=r.openKey;
  if(!items.some(it=>uiKey(it)===openKey)){
    const firstPending=items.find(it=>{const s=it.saved?.sets||[];const n=Math.max(1,s.length||Number(it.e.sets)||1);return s.filter(x=>x?.done).length<n;});
    openKey=firstPending?uiKey(firstPending):(items[0]?uiKey(items[0]):"");
  }
  const lasts=new Map();
  const rows=items.map((it,pos)=>{
    const last=rgLastPerformance(it.e.name,r.editingSessionId);lasts.set(uiKey(it),last);
    return registerCard(it.e,it.idx,{source:it.source,key:it.key,open:uiKey(it)===openKey,last,savedCount:(it.saved?.sets||[]).length}).replace(`<h4>${it.idx+1}. `,`<h4>${pos+1}. `);
  }).join("");
  const adder=`<details class="rg-adder"${items.length?"":" open"}><summary>+ Añadir ejercicio a esta sesión</summary>${registerExerciseAdder()}</details>`;
  const empty=items.length?"":'<div class="warning card"><strong>Sin rutina para este entrenamiento.</strong> Puedes añadir un ejercicio manual o revisar la planificación seleccionada.</div>';
  box.innerHTML=`<div class="rg-layout"><div class="rg-main"><div class="rg-table-head" aria-hidden="true"><span>Ejercicio</span><span>Series</span><span>Reps</span><span>RIR</span><span></span></div>${empty}${rows}${adder}</div>${items.length?rgSummaryHtml():""}</div>`;
  $$("#registerList .exercise-row").forEach(row=>{
    const source=row.dataset.source||"routine",idx=Number(row.dataset.index),saved=source==="extra"?(draft.extra?.[idx]||null):(draft.routine?.[row.dataset.key]||null);
    const it=items.find(x=>x.source===source&&(source==="extra"?x.idx===idx:x.key===row.dataset.key));
    row.dataset.rest=it?.e?.rest||"";
    row._rgLast=lasts.get(source==="extra"?`extra:${idx}`:`routine:${row.dataset.key}`)||null;
    if(saved?.sets)row.querySelectorAll(".set-line").forEach((line,i)=>applyDraftToSetLine(line,saved.sets[i]));
    row.querySelectorAll(".set-line").forEach(line=>{
      const doneBox=line.querySelector('[data-field="done"]');
      line.classList.toggle("is-done",!!doneBox?.checked);
    });
    if((saved?.sets||[]).some(s=>String(s?.pain??"").trim()!=="")){row.classList.add("show-pain");row.querySelector(".rg-pain-toggle")?.setAttribute("aria-pressed","true");}
    if(saved?.notes&&row.querySelector('[data-field="sessionNotes"]'))row.querySelector('[data-field="sessionNotes"]').value=saved.notes;
  });
  attachRegisterExerciseAdder(box);
  attachLibraryEvents(box,"register");
  box.querySelectorAll("input,select,textarea").forEach(el=>{el.addEventListener("input",collectRegisterDraft);el.addEventListener("change",collectRegisterDraft);});
  box.querySelectorAll(".remove-register-exercise").forEach(btn=>btn.addEventListener("click",()=>{
    collectRegisterDraft();const row=btn.closest(".exercise-row"),source=row.dataset.source||"routine",idx=Number(row.dataset.index),draft=getDraft();
    if(source==="extra")draft.extra.splice(idx,1);else{const key=row.dataset.key;if(!draft.routine[key])draft.routine[key]={exercise:day.exercises[idx],sets:[],notes:""};draft.routine[key].removed=true;draft.routine[key].sets=[];}
    saveState();renderAll();
  }));
  const toggleRow=row=>{
    const open=!row.classList.contains("is-open");
    row.classList.toggle("is-open",open);
    row.querySelector(".rg-ex-summary")?.setAttribute("aria-expanded",String(open));
    const reg=ensureRegistrationState();reg.openKey=open?(row.dataset.source==="extra"?`extra:${row.dataset.index}`:`routine:${row.dataset.key}`):"";
    saveState();
  };
  box.querySelectorAll(".rg-ex-summary").forEach(sum=>{
    sum.addEventListener("click",()=>toggleRow(sum.closest(".exercise-row")));
    sum.addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();toggleRow(sum.closest(".exercise-row"));}});
  });
  box.querySelectorAll(".rg-pain-toggle").forEach(btn=>btn.addEventListener("click",()=>{
    const row=btn.closest(".exercise-row");const on=row.classList.toggle("show-pain");btn.setAttribute("aria-pressed",String(on));
  }));
  box.querySelectorAll(".rg-fill").forEach(btn=>btn.addEventListener("click",()=>{
    const row=btn.closest(".exercise-row");rgFillSets(row,btn.dataset.fill);collectRegisterDraft();
  }));
  if(!box.dataset.rgBound){box.dataset.rgBound="1";
  box.addEventListener("change",ev=>{
    const t=ev.target;
    if(t?.matches?.('.set-line [data-field="done"]')&&t.checked){
      const line=t.closest(".set-line");rgFillSets(t.closest(".exercise-row"),"done",line);collectRegisterDraft();
    }
    refreshRegisterProgress();
  });
  box.addEventListener("click",ev=>{if(ev.target.closest(".set-add,.set-remove"))refreshRegisterProgress();});
  }
  refreshRegisterProgress();
}


function buildExerciseSnapshot(ex){return JSON.parse(JSON.stringify({name:ex.name,group:ex.group,equipment:ex.equipment,objective:ex.objective,how:ex.how,recommendation:ex.recommendation,note:ex.note,sets:ex.sets,reps:ex.reps,rest:ex.rest,loadLevel:ex.loadLevel,targetRir:ex.targetRir,suggestedReps:ex.suggestedReps,suggestedRest:ex.suggestedRest}));}
function saveSession(){
  collectRegisterDraft();
  const plan=getRegisterPlan(),day=plan.obj,r=plan.config,draft=getDraft(),exercises=[];
  (day.exercises||[]).forEach((base,idx)=>{
    const key=routineExerciseKey(base,idx),saved=draft.routine[key];if(saved?.removed)return;
    const ex=saved?.exercise||base,sets=(saved?.sets||[]).map(s=>({...s}));
    exercises.push({name:ex.name,group:ex.group,target:`${ex.sets} x ${ex.reps}`,notes:saved?.notes||"",sets,exerciseSnapshot:buildExerciseSnapshot(ex)});
  });
  (draft.extra||[]).forEach(item=>{const ex=item.exercise||defaultExercise("Pecho");exercises.push({name:ex.name,group:ex.group,target:`Extra sesión · ${ex.sets} x ${ex.reps}`,notes:item.notes||"",sets:(item.sets||[]).map(s=>({...s})),extra:true,exerciseSnapshot:buildExerciseSnapshot(ex)});});

  const duplicateIndex=state.sessions.findIndex(s=>s.week===r.week&&s.performedDate===r.performedDate&&(s.sessionKey||s.day)===r.sessionKey);
  const editingIndex=r.editingSessionId?state.sessions.findIndex(s=>s.id===r.editingSessionId):-1;
  if(duplicateIndex>=0&&editingIndex<0){
    const existing=state.sessions[duplicateIndex];
    const answer=confirm(`Ya existe un registro para ${r.week} (${r.sessionKey}) el ${r.performedDate}. ¿Abrir ese registro para editarlo?`);
    if(answer){openSessionForEdit(existing.id);}
    return;
  }
  const useIndex=editingIndex>=0?editingIndex:duplicateIndex;
  const id=useIndex>=0?state.sessions[useIndex].id:Date.now();
  const sessionPayload={
    id,draftKey:draftKey(),date:new Date().toLocaleString("es-CL"),performedDate:r.performedDate,performedDay:weekdayLabel(r.performedDate),
    week:r.week,weekId:r.week,day:r.sessionKey,plannedDay:r.sessionKey,title:day.title,modality:r.modality,sessionKey:r.sessionKey,exercises,
    blockId:(useIndex>=0&&state.sessions[useIndex].blockId)||state.planMeta?.blockId||null
  };
  if(useIndex>=0)state.sessions[useIndex]=sessionPayload;else state.sessions.unshift(sessionPayload);
  state.ui.register.editingSessionId=null;
  saveState();alert(useIndex>=0?"Sesión actualizada.":"Sesión guardada.");renderAll();
}
function loadSessionDraft(session){
  const plan=state.routine[session.week]?.[session.sessionKey||session.day]||{exercises:[]};
  const draft={routine:{},extra:[]};
  (session.exercises||[]).forEach(item=>{
    const ex=item.exerciseSnapshot||{name:item.name,group:item.group,sets:Math.max(1,item.sets?.length||3),reps:"10-12",rest:"90 s",loadLevel:"Moderado",targetRir:"—"};
    const idx=(plan.exercises||[]).findIndex(e=>e.name===item.name&&e.group===item.group);
    const payload={exercise:ex,sets:(item.sets||[]).map(s=>({...s})),notes:item.notes||""};
    if(item.extra||idx<0)draft.extra.push(payload);else draft.routine[routineExerciseKey(plan.exercises[idx],idx)]=payload;
  });
  state.sessionDrafts[draftKey()]=draft;
}
function openSessionForEdit(id){
  const session=state.sessions.find(s=>s.id===id);if(!session)return;
  const r=ensureRegistrationState();r.week=session.week;r.performedDate=session.performedDate||localDateISO();r.modality=session.modality||modalityForDays(state.planMeta?.days||3);r.sessionKey=session.sessionKey||session.day;r.editingSessionId=session.id;
  loadSessionDraft(session);saveState();go("registrar");renderAll();
}
function exportSessionExcel(session){
  const wb=XLSX.utils.book_new(),rows=[];
  (session.exercises||[]).forEach(e=>(e.sets||[]).forEach((s,i)=>rows.push({SesionID:session.id,Fecha:session.date,FechaRealizada:session.performedDate,DiaRealizado:session.performedDay,Semana:session.week,DiaPlanificado:session.plannedDay,Modalidad:session.modality,Sesion:session.title,Ejercicio:e.name,Grupo:e.group,Serie:i+1,Peso:s.weight,Reps:s.reps,RIR:s.rir,Dolor:s.pain,Hecha:s.done?"Sí":"No",Observaciones:e.notes||""})));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),"Sesion");XLSX.writeFile(wb,`Prime_OS_${session.week}_${session.performedDate||"registro"}.xlsx`);
}
function exportSessionWord(session){
  const rows=(session.exercises||[]).map(e=>`<h3>${escapeHtml(e.name)}</h3><p>${escapeHtml(e.group)} · ${escapeHtml(e.target||"")}</p><table><tr><th>Serie</th><th>Peso</th><th>Reps</th><th>RIR</th><th>Dolor</th><th>Hecha</th></tr>${(e.sets||[]).map((s,i)=>`<tr><td>${i+1}</td><td>${escapeHtml(s.weight)}</td><td>${escapeHtml(s.reps)}</td><td>${escapeHtml(s.rir)}</td><td>${escapeHtml(s.pain)}</td><td>${s.done?"Sí":"No"}</td></tr>`).join("")}</table><p>${escapeHtml(e.notes||"")}</p>`).join("");
  const html=`<!doctype html><html><head><meta charset="utf-8"><title>Prime OS · Sesión</title><style>body{font-family:Arial;color:#111;line-height:1.4}table{border-collapse:collapse;width:100%;margin:8px 0 18px}th,td{border:1px solid #ccc;padding:6px;text-align:left}</style></head><body><h1>Prime OS · Sesión</h1><p><strong>Semana:</strong> ${escapeHtml(session.week)} · <strong>Día realizado:</strong> ${escapeHtml(session.performedDate||session.date)} · <strong>Sesión:</strong> ${escapeHtml(session.title)}</p>${rows}</body></html>`;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff",html],{type:"application/msword"}));a.download=`Prime_OS_${session.week}_${session.performedDate||"sesion"}.doc`;a.click();URL.revokeObjectURL(a.href);
}
function exportWeekExcel(week){
  const sessions=state.sessions.filter(s=>s.week===week),rows=[];sessions.forEach(session=>(session.exercises||[]).forEach(e=>(e.sets||[]).forEach((s,i)=>rows.push({SesionID:session.id,Fecha:session.date,FechaRealizada:session.performedDate,DiaRealizado:session.performedDay,Semana:session.week,DiaPlanificado:session.plannedDay,Modalidad:session.modality,Sesion:session.title,Ejercicio:e.name,Grupo:e.group,Serie:i+1,Peso:s.weight,Reps:s.reps,RIR:s.rir,Dolor:s.pain,Hecha:s.done?"Sí":"No",Observaciones:e.notes||""}))));
  const wb=XLSX.utils.book_new();
  const planRows=[];Object.entries(state.routine[week]||{}).forEach(([day,obj])=>(obj.exercises||[]).forEach(e=>planRows.push({Semana:week,Día:day,Sesión:obj.title,Ejercicio:e.name,Grupo:e.group,Series:e.sets,Reps:e.reps,Descanso:e.rest,RIR_objetivo:e.targetRir||""})));
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet([{Semana:week,Sesiones:sessions.length,VolumenCarga:volumeSummary(week).loadVolume}]),"Resumen");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(planRows),"Planificacion");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows),"Sesiones");
  XLSX.writeFile(wb,`Prime_OS_${week}_semanal.xlsx`);
}
function exportWeekWord(week){
  const sessions=state.sessions.filter(s=>s.week===week),v=volumeSummary(week);
  const body=sessions.map(s=>`<h2>${escapeHtml(s.performedDate||s.date)} · ${escapeHtml(s.title)}</h2><p>${escapeHtml(s.modality||"")} · ${escapeHtml(s.performedDay||"")}</p><ul>${(s.exercises||[]).map(e=>`<li><strong>${escapeHtml(e.name)}</strong> — ${escapeHtml(e.target||"")} — ${(e.sets||[]).filter(x=>x.done).length} series realizadas</li>`).join("")}</ul>`).join("");
  const html=`<!doctype html><html><head><meta charset="utf-8"><title>Prime OS · ${escapeHtml(week)}</title></head><body><h1>Prime OS · ${escapeHtml(week)}</h1><p>Sesiones: ${sessions.length} · Volumen de carga registrado: ${Math.round(v.loadVolume)}</p>${body||"<p>No hay sesiones registradas.</p>"}</body></html>`;
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff",html],{type:"application/msword"}));a.download=`Prime_OS_${week}_semanal.doc`;a.click();URL.revokeObjectURL(a.href);
}

function weekGroupStats(week,opts={}){
  const target={},done={};const wd=state.routine?.[week]||{};
  Object.entries(wd).forEach(([k,day])=>{if(!WEEKDAYS_ES.includes(k)||day?.isRestDay)return;(day?.exercises||[]).forEach(e=>{target[e.group]=(target[e.group]||0)+(Number(e.sets)||0);});});
  sessionsOfCurrentBlock().filter(x=>x.week===week&&x.id!==opts.excludeId&&(!opts.day||x.day===opts.day)).forEach(x=>(x.exercises||[]).forEach(e=>{done[e.group]=(done[e.group]||0)+(e.sets||[]).filter(st=>st&&st.done).length;}));
  return {target,done};
}
function targetSeries(scope){
  const targets={}; MUSCLES.forEach(m=>targets[m]=0);
  const weekData=state.routine[state.selectedWeek]||{};
  const days = scope==="day" ? {[state.selectedDay]: weekData[state.selectedDay]} : weekData;
  Object.values(days||{}).forEach(day=>{
    (day?.exercises||[]).forEach(e=>{
      hydrateExercise(e);
      targets[e.group]=(targets[e.group]||0)+Number(e.sets||0);
    });
  });
  return targets;
}
function doneSeries(scope){
  const totals={}; MUSCLES.forEach(m=>totals[m]=0);
  sessionsOfCurrentBlock()
    .filter(s=>s.week===state.selectedWeek && (scope==="week" || s.day===state.selectedDay))
    .forEach(session=>session.exercises.forEach(ex=>{
      totals[ex.group]=(totals[ex.group]||0)+ex.sets.filter(s=>s.done).length;
    }));
  return totals;
}
function progressClass(pct){
  if(pct < 40) return "red";
  if(pct < 80) return "yellow";
  return "green";
}

function estimate1RM(weight,reps){if(BIOMECH?.epley1RMV2)return BIOMECH.epley1RMV2(weight,reps);const w=Number(String(weight??"").replace(",",".")),r=Number(String(reps??"").replace(",","."));if(!Number.isFinite(w)||w<=0||!Number.isFinite(r)||r<=0||r>30)return null;return w+w*r*0.03;}
function performanceSummary(scope,week){
  const sessions=state.sessions.filter(s=>(scope==="week"?s.week===week:true));
  const map={};
  sessions.forEach(s=>(s.exercises||[]).forEach(e=>(e.sets||[]).forEach(set=>{
    if(!set.done)return;const w=Number(set.weight),r=Number(set.reps);if(!Number.isFinite(w)||!Number.isFinite(r)||w<=0||r<=0)return;
    const key=e.name;if(!map[key])map[key]={name:key,maxLoad:0,maxReps:0,bestE1RM:0,volume:0};
    map[key].maxLoad=Math.max(map[key].maxLoad,w);map[key].maxReps=Math.max(map[key].maxReps,r);map[key].bestE1RM=Math.max(map[key].bestE1RM,estimate1RM(w,r)||0);map[key].volume+=w*r;
  })));
  return Object.values(map).sort((a,b)=>b.bestE1RM-a.bestE1RM);
}
function volumeSummary(week){
  const direct={};MUSCLES.forEach(m=>direct[m]=0);let loadVolume=0;
  state.sessions.filter(s=>s.week===week).forEach(s=>(s.exercises||[]).forEach(e=>(e.sets||[]).forEach(set=>{
    if(!set.done)return;direct[e.group]=(direct[e.group]||0)+1;const w=Number(set.weight),r=Number(set.reps);if(Number.isFinite(w)&&Number.isFinite(r)&&w>0&&r>0)loadVolume+=w*r;
  })));
  return {directSets:direct,loadVolume};
}
// ---------------------------------------------------------------------------
// Progreso: cumplimiento por grupo (semana/día), rendimiento por ejercicio,
// sugerencia de próxima carga (doble progresión), adherencia y calculadora 1RM.
// ---------------------------------------------------------------------------
function pgUi(){state.ui=state.ui||{};state.ui.progress=state.ui.progress||{};return state.ui.progress;}
function pgFmt(n,d=1){if(n===null||n===undefined||!Number.isFinite(Number(n)))return "—";const f=Math.pow(10,d);return String(Math.round(Number(n)*f)/f).replace(".",",");}
function pgNum(x){const v=Number(String(x??"").trim().replace(",","."));return Number.isFinite(v)?v:NaN;}
function pgShortDate(d){const m=String(d||"").match(/^(\d{4})-(\d{2})-(\d{2})/);return m?`${m[3]}/${m[2]}`:String(d||"");}
function pgTrainingDays(week){const wd=state.routine?.[week]||{};return WEEKDAYS_ES.filter(d=>wd[d]&&!wd[d].isRestDay&&(wd[d].exercises||[]).length);}
function pgDeloadIndex(){const n=state.weeks.length;if(!state.planMeta?.generated)return -1;const goal=state.planMeta.goal||"Salud general";for(let i=0;i<n;i++){try{if(periodizationForWeek(goal,i).volumeFactor<0.8)return i;}catch(e){}}return -1;}
function pgCompletion(scope,week,day){
  const st=weekGroupStats(week,scope==="day"?{day}:{});
  let target=st.target;
  if(scope==="day"){target={};(state.routine?.[week]?.[day]?.exercises||[]).forEach(e=>{target[e.group]=(target[e.group]||0)+(Number(e.sets)||0);});}
  const goal=state.planMeta?.goal||state.profile?.goal||"Salud general";
  const groups=MUSCLES.filter(g=>(target[g]||0)>0||(st.done[g]||0)>0).map(g=>{let band=[0,0];try{band=volumeBandForGoal(goal,g)||[0,0];}catch(e){}return {g,done:st.done[g]||0,target:target[g]||0,min:scope==="week"?band[0]||0:0};});
  const T=groups.reduce((a,x)=>a+x.target,0),D=groups.reduce((a,x)=>a+Math.min(x.done,x.target||x.done),0);
  const planned=scope==="day"?1:pgTrainingDays(week).length;
  const sessions=sessionsOfCurrentBlock().filter(s=>s.week===week&&(scope!=="day"||s.day===day)).length;
  return {groups,pct:T?Math.min(100,Math.round(D/T*100)):0,doneSets:groups.reduce((a,x)=>a+x.done,0),targetSets:T,sessions,planned};
}
function pgExerciseNames(){
  const seen=new Map();
  state.weeks.forEach(w=>Object.entries(state.routine?.[w]||{}).forEach(([k,d])=>{if(!WEEKDAYS_ES.includes(k))return;(d?.exercises||[]).forEach(e=>{if(e?.name&&!seen.has(e.name))seen.set(e.name,{name:e.name,group:e.group,logged:0});});}));
  sessionsOfCurrentBlock().forEach(s=>(s.exercises||[]).forEach(e=>{if(!e?.name)return;const x=seen.get(e.name)||{name:e.name,group:e.group,logged:0};x.logged+=(e.sets||[]).filter(st=>st&&st.done&&pgNum(st.weight)>0&&pgNum(st.reps)>0).length;seen.set(e.name,x);}));
  return [...seen.values()];
}
function pgRoutineExercise(name){
  const order=[state.selectedWeek,...state.weeks];
  for(const w of order){for(const [k,d] of Object.entries(state.routine?.[w]||{})){if(!WEEKDAYS_ES.includes(k))continue;const e=(d?.exercises||[]).find(x=>x.name===name);if(e)return e;}}
  return null;
}
function pgExerciseSeries(name){
  const weeks=state.weeks.map(w=>({week:w,e1rm:null,max:null,maxReps:null,vol:0,date:"",sets:0}));
  const idx=Object.fromEntries(state.weeks.map((w,i)=>[w,i]));
  sessionsOfCurrentBlock().forEach(s=>{const i=idx[s.week];if(i===undefined)return;(s.exercises||[]).filter(e=>e.name===name).forEach(e=>(e.sets||[]).forEach(st=>{
    if(!st||!st.done)return;const w=pgNum(st.weight),r=pgNum(st.reps);if(!(r>0))return;const x=weeks[i];x.sets++;
    if(w>0){const e1=estimate1RM(w,r)||0;if(x.e1rm===null||e1>x.e1rm)x.e1rm=e1;if(x.max===null||w>x.max||(w===x.max&&r>x.maxReps)){x.max=w;x.maxReps=r;x.date=s.performedDate||"";}x.vol+=w*r;}
  }));});
  let best=0;weeks.forEach(x=>{x.pr=false;if(x.e1rm!==null){if(x.e1rm>best+0.01&&best>0)x.pr=true;best=Math.max(best,x.e1rm);}});
  return weeks;
}
function pgChartSVG(series,metric,deloadIdx,W=320){
  const H=W>560?230:170,L=34,R=10,T=16,B=26,n=series.length||1;
  const val=x=>metric==="max"?x.max:metric==="vol"?(x.vol||null):x.e1rm;
  const vals=series.map(val);const have=vals.filter(v=>v!==null&&v!==undefined);
  const xAt=i=>n===1?(L+W-R)/2:L+(W-L-R)*i/(n-1);
  let svg="";
  if(deloadIdx>=0&&deloadIdx<n){const x0=xAt(deloadIdx)-(n>1?(W-L-R)/(n-1)/2:20),x1=xAt(deloadIdx)+(n>1?(W-L-R)/(n-1)/2:20);svg+=`<rect class="pg-deload" x="${Math.max(L-6,x0)}" y="${T-6}" width="${Math.min(W-R+6,x1)-Math.max(L-6,x0)}" height="${H-B-T+6}" rx="8"></rect><text class="pg-axis pg-deload-lbl" x="${Math.min(xAt(deloadIdx),W-R-24)}" y="${T+4}">descarga</text>`;}
  const step=n>8?Math.ceil(n/8):1;
  series.forEach((x,i)=>{if(i%step===0||i===n-1)svg+=`<text class="pg-axis" x="${xAt(i)}" y="${H-8}">S${weekNum(x.week)||i+1}</text>`;});
  if(!have.length){return svg+`<text class="pg-empty" x="${W/2}" y="${H/2}">Registra peso y reps para ver tu evolución</text>`;}
  let lo=Math.min(...have),hi=Math.max(...have);if(hi===lo){lo=lo*0.9;hi=hi*1.1||1;}const pad=(hi-lo)*0.12;lo=Math.max(0,lo-pad);hi=hi+pad;
  const yAt=v=>T+(H-B-T)*(1-(v-lo)/(hi-lo));
  [lo+(hi-lo)*0.25,lo+(hi-lo)*0.75].forEach(g=>{svg+=`<line class="pg-grid" x1="${L}" x2="${W-R}" y1="${yAt(g)}" y2="${yAt(g)}"></line>`;});
  svg+=`<text class="pg-axis pg-axis-y" x="${L-6}" y="${yAt(hi-pad)+4}">${pgFmt(hi-pad,0)}</text><text class="pg-axis pg-axis-y" x="${L-6}" y="${yAt(lo+pad)+4}">${pgFmt(lo+pad,0)}</text>`;
  const pts=vals.map((v,i)=>v===null||v===undefined?null:[xAt(i),yAt(v)]);
  // segmentos continuos (las semanas sin datos dejan un hueco)
  let seg=[],segs=[];pts.forEach(p=>{if(p)seg.push(p);else{if(seg.length)segs.push(seg);seg=[];}});if(seg.length)segs.push(seg);
  segs.forEach(sg=>{if(sg.length>1){const d=sg.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");svg+=`<path class="pg-area" d="${d} L${sg[sg.length-1][0].toFixed(1)} ${H-B} L${sg[0][0].toFixed(1)} ${H-B} Z"></path><path class="pg-line" pathLength="1" d="${d}"></path>`;}});
  pts.forEach((p,i)=>{if(!p)return;const x=series[i];svg+=`<g class="pg-pt${x.pr?" is-pr":""}" style="--i:${i}"><circle class="pg-dot" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${x.pr?5.5:4.5}"></circle>${x.pr?`<text class="pg-pr-lbl" x="${p[0].toFixed(1)}" y="${(p[1]-11).toFixed(1)}">PR</text>`:""}</g>`;});
  series.forEach((x,i)=>{const cw=n>1?(W-L-R)/(n-1):60;svg+=`<rect class="pg-hit" data-i="${i}" x="${xAt(i)-cw/2}" y="0" width="${cw}" height="${H}" tabindex="0" aria-label="Semana ${weekNum(x.week)||i+1}"></rect>`;});
  return svg;
}
function pgTipText(x,metric){
  if(!x)return "";
  if(x.e1rm===null&&x.max===null)return `<strong>${escapeHtml(x.week)}</strong> · sin registros con peso`;
  return `<strong>${escapeHtml(x.week)}</strong>${x.pr?' <span class="pg-badge">PR</span>':""} · 1RM est. ${pgFmt(x.e1rm)} kg · Máx ${pgFmt(x.max)} kg × ${x.maxReps} · Vol ${pgFmt(x.vol,0)} kg${x.date?` · ${escapeHtml(pgShortDate(x.date))}`:""}`;
}
function pgNextHtml(name){
  const ex=pgRoutineExercise(name);
  if(!ex)return `<div class="pg-next-body"><span class="pg-next-k">Próxima vez</span><p class="small-muted">Este ejercicio no está en tu rutina actual.</p></div>`;
  const d=nextDoseFor(ex,state.selectedWeek);
  if(!d)return "";
  const icon={subir_carga:"▲",sumar_reps:"＋",mantener:"＝",bajar:"▼",descarga:"↓",subir_dificultad:"▲",pendiente:"…"}[d.status]||"•";
  const big=d.status==="pendiente"?"Sin datos aún":d.weight?`${pgFmt(d.weight,2)} kg × ${d.status==="sumar_reps"?`${d.reps}–${d.repsRange[1]}`:d.status==="subir_carga"||d.status==="bajar"||d.status==="descarga"?`${d.repsRange[0]}–${d.repsRange[1]}`:d.reps}`:`${d.reps}–${d.repsRange[1]} reps`;
  return `<div class="pg-next-icon pg-st-${d.status}" aria-hidden="true">${icon}</div><div class="pg-next-body"><span class="pg-next-k">Próxima vez</span><strong class="pg-next-big">${escapeHtml(big)}</strong><span class="pg-next-meta">${d.sets} series · RIR ${escapeHtml(String(ex.targetRir||d.rir.join("–")))}${d.lastWeight?` · última: ${pgFmt(d.lastWeight,2)} kg × ${d.lastReps.join("/")}`:""}</span><p>${escapeHtml(d.reason)}</p></div>`;
}
function pgCalendarHtml(){
  const dayAbbr=["L","M","X","J","V","S","D"];const block=sessionsOfCurrentBlock();
  let planned=0,doneCount=0;
  const lastWeek=Math.max(weekNum(state.selectedWeek),...block.map(s=>weekNum(s.week)),1);
  const rows=state.weeks.map(w=>{
    const tdays=pgTrainingDays(w);if(weekNum(w)<=lastWeek)planned+=tdays.length;
    const logged=new Set(block.filter(s=>s.week===w).map(s=>s.day));
    const cells=WEEKDAYS_ES.map((d,i)=>{const p=tdays.includes(d),l=logged.has(d);if(p&&l)doneCount++;return `<i class="${l?"is-done":p?"is-plan":""}" title="${escapeHtml(w)} · ${d}${l?" · registrado":p?" · planificado":""}"></i>`;}).join("");
    return `<div class="pg-cal-row${w===state.selectedWeek?" is-current":""}"><span>S${weekNum(w)}</span>${cells}</div>`;
  }).join("");
  const pct=planned?Math.round(doneCount/planned*100):0;
  return `<div class="pg-cal-row pg-cal-head"><span></span>${dayAbbr.map(d=>`<b>${d}</b>`).join("")}</div>${rows}<div class="pg-cal-foot"><span><i class="is-done"></i>registrado</span><span><i class="is-plan"></i>planificado</span><strong>${doneCount} de ${planned} sesiones hasta S${lastWeek} · ${pct}%</strong></div>`;
}
function pgRirHtml(){
  const goal=state.planMeta?.goal||"Salud general";
  const rows=state.weeks.map((w,i)=>{
    const rirs=[];sessionsOfCurrentBlock().filter(s=>s.week===w).forEach(s=>(s.exercises||[]).forEach(e=>(e.sets||[]).forEach(st=>{if(st&&st.done){const r=pgNum(st.rir);if(Number.isFinite(r))rirs.push(r);}})));
    let target="";try{target=periodizationForWeek(goal,i).rir;}catch(e){}
    const avg=rirs.length?rirs.reduce((a,b)=>a+b,0)/rirs.length:null;
    const tr=BIOMECH?.parseRangeV2?BIOMECH.parseRangeV2(target,null):null;
    const cls=avg===null||!tr?"":avg<tr[0]-0.5?"is-hard":avg>tr[1]+0.5?"is-easy":"is-ok";
    return {w,avg,target,cls,n:rirs.length};
  });
  const any=rows.some(r=>r.avg!==null);
  if(!any)return `<p class="small-muted">Registra el RIR (repeticiones en reserva) de cada serie para ver si tu esfuerzo está en el objetivo.</p>`;
  return `<div class="pg-rir-list">${rows.map((r,i)=>`<div class="pg-rir-row ${r.cls}" style="--i:${i}"><span>S${weekNum(r.w)}</span><div class="pg-rir-track"><i style="--p:${r.avg===null?0:Math.min(1,r.avg/5)}"></i></div><b>${r.avg===null?"—":pgFmt(r.avg)}</b><small>obj. ${escapeHtml(String(r.target||"—"))}</small></div>`).join("")}</div><p class="small-muted pg-rir-note">RIR medio registrado frente al objetivo de cada semana. Más bajo = más cerca del fallo.</p>`;
}
function pgCalc(){
  const out=$("#calcOut"),tbl=$("#calcTable");if(!out||!tbl)return;
  const w=pgNum($("#calcWeight")?.value),r=pgNum($("#calcReps")?.value);
  const rm=estimate1RM(w,r);
  if(!rm){out.innerHTML=`<span class="pg-calc-k">1RM estimado</span><strong class="pg-calc-big">— kg</strong><small>Ingresa peso y repeticiones (1–30).</small>`;tbl.innerHTML="";return;}
  out.innerHTML=`<span class="pg-calc-k">1RM estimado</span><strong class="pg-calc-big">${pgFmt(rm)} kg</strong><small>${pgFmt(w,2)} + ${pgFmt(w,2)} × ${r} × 0,03${r>12?" · con más de 12 reps la estimación pierde precisión":""}</small>`;
  const rows=BIOMECH?.percentTableV2?BIOMECH.percentTableV2(rm):[];
  tbl.innerHTML=rows.map((x,i)=>`<div class="pg-pct" style="--i:${i}"><b>${x.pct}%</b><span>${pgFmt(x.kg)} kg</span><small>~${x.reps} rep${x.reps===1?"":"s"}</small></div>`).join("");
}
function pgAnimate(root){
  if(!root)return;root.classList.remove("is-in");
  requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add("is-in")));
}
function renderProgress(){
  const view=$("#view-progreso");if(!view||!view.classList.contains("active"))return;
  const ui=pgUi(),scopeSel=$("#progressScope");
  const scope=ui.scope==="day"?"day":"week";if(scopeSel)scopeSel.value=scope;
  const week=state.weeks.includes(state.selectedWeek)?state.selectedWeek:state.weeks[0];
  const days=pgTrainingDays(week);let day=state.selectedDay;if(scope==="day"&&!days.includes(day)&&days.length)day=days[0];
  // selector semana / día
  $$("#pgScopeSeg button").forEach(b=>b.classList.toggle("active",b.dataset.scope===scope));
  $("#pgScopeSeg")?.style.setProperty("--k",scope==="day"?1:0);
  const deload=pgDeloadIndex();
  const wb=$("#pgWeeks");if(wb)wb.innerHTML=state.weeks.map((w,i)=>`<button type="button" role="tab" data-week="${escapeHtml(w)}" class="${w===week?"active":""}${i===deload?" is-deload":""}" aria-selected="${w===week}">S${weekNum(w)||i+1}${i===deload?"<small>descarga</small>":""}</button>`).join("");
  const db=$("#pgDays");if(db){db.hidden=scope!=="day";db.innerHTML=days.map(d=>`<button type="button" role="tab" data-day="${d}" class="${d===day?"active":""}" aria-selected="${d===day}">${d.slice(0,3)}<small>${escapeHtml(state.routine?.[week]?.[d]?.title||"")}</small></button>`).join("")||`<span class="small-muted">Sin días de entrenamiento en esta semana.</span>`;}
  const title=$("#pgOverviewTitle");if(title)title.textContent=scope==="day"?`${day} · ${week}`:week;
  // anillo, indicadores y barras
  const c=pgCompletion(scope,week,day);
  const ring=$("#pgRing .pg-ring-val");if(ring)requestAnimationFrame(()=>ring.style.setProperty("--p",c.pct));
  const rp=$("#pgRingPct");if(rp)rp.textContent=c.pct+"%";
  const k=$("#pgKpis");if(k)k.innerHTML=`<div class="pg-kpi"><b>${c.doneSets}<small> / ${c.targetSets}</small></b><span>series ${scope==="day"?"del día":"de la semana"}</span></div><div class="pg-kpi"><b>${c.sessions}<small> / ${c.planned}</small></b><span>${scope==="day"?"sesión registrada":"sesiones"}</span></div>`;
  const box=$("#progressBars");
  if(box){
    box.innerHTML=c.groups.length?c.groups.map((x,i)=>{const max=Math.max(x.target,x.done,1),p=Math.min(1,x.done/max),tp=x.target/max,mp=x.min&&x.min<=max?x.min/max:0,pct=x.target?x.done/x.target:0,cls=pct>=1?"is-full":pct>=0.5?"is-mid":"is-low";
      return `<div class="pg-bar ${cls}" style="--i:${i}"><span class="pg-bar-name">${escapeHtml(x.g)}</span><div class="pg-bar-track" style="--t:${tp}"><i class="pg-bar-goal"></i><i class="pg-bar-fill" style="--p:${p}"></i>${mp?`<i class="pg-bar-min" style="--m:${mp}" title="Mínimo del rango semanal: ${x.min}"></i>`:""}</div><span class="pg-bar-val"><b>${x.done}</b>/${x.target}</span></div>`;}).join("")
      :`<p class="small-muted">No hay objetivos para esta vista. Genera una rutina o añade ejercicios en Mi rutina.</p>`;
  }
  // ejercicio
  const names=pgExerciseNames(),exSel=$("#pgExercise");
  if(!names.some(x=>x.name===ui.exercise)){
    // por defecto: primer ejercicio de la semana con registros (orden de la rutina), si no el más registrado
    const logged=new Set(names.filter(x=>x.logged).map(x=>x.name));
    const firstDay=pgTrainingDays(week).flatMap(d=>(state.routine?.[week]?.[d]?.exercises||[]).map(e=>e.name)).find(n=>logged.has(n));
    const withData=names.slice().sort((a,b)=>b.logged-a.logged)[0];
    ui.exercise=firstDay||(withData?.logged?withData.name:(state.routine?.[week]?.[day]?.exercises?.[0]?.name||names[0]?.name||""));
  }
  if(exSel){
    const groups={};names.forEach(x=>(groups[x.group||"General"]=groups[x.group||"General"]||[]).push(x));
    exSel.innerHTML=names.length?Object.entries(groups).map(([g,list])=>`<optgroup label="${escapeHtml(g)}">${list.map(x=>`<option value="${escapeHtml(x.name)}" ${x.name===ui.exercise?"selected":""}>${escapeHtml(x.name)}${x.logged?"":" · sin datos"}</option>`).join("")}</optgroup>`).join(""):`<option value="">Sin ejercicios</option>`;
  }
  const metric=["e1rm","max","vol"].includes(ui.metric)?ui.metric:"e1rm";
  $$("#pgMetric button").forEach(b=>b.classList.toggle("active",b.dataset.metric===metric));
  $("#pgMetric")?.style.setProperty("--k",["e1rm","max","vol"].indexOf(metric));
  const series=ui.exercise?pgExerciseSeries(ui.exercise):[];
  const wi=Math.max(0,state.weeks.indexOf(week)),cur=series[wi]||{},prev=series.slice(0,wi).reverse().find(x=>x.e1rm!==null);
  const bestW=series.reduce((b,x)=>x.max!==null&&(!b||x.max>b.max||(x.max===b.max&&x.maxReps>b.maxReps))?x:b,null);
  const bestE=series.reduce((b,x)=>x.e1rm!==null&&(!b||x.e1rm>b.e1rm)?x:b,null);
  const delta=cur.e1rm!==null&&cur.e1rm!==undefined&&prev?((cur.e1rm-prev.e1rm)/prev.e1rm*100):null;
  const st=$("#pgStats");if(st)st.innerHTML=`
    <div class="pg-stat" style="--i:0"><span>Mejor peso</span><b>${bestW?pgFmt(bestW.max,2)+" kg":"—"}</b><small>${bestW?`× ${bestW.maxReps} reps${bestW.date?" · "+escapeHtml(pgShortDate(bestW.date)):""}`:"sin registros"}</small></div>
    <div class="pg-stat" style="--i:1"><span>1RM estimado</span><b>${bestE?pgFmt(bestE.e1rm)+" kg":"—"}</b><small>${bestE?"mejor del bloque":"peso + peso × reps × 0,03"}</small></div>
    <div class="pg-stat" style="--i:2"><span>Volumen ${escapeHtml("S"+(weekNum(week)||wi+1))}</span><b>${cur.vol?pgFmt(cur.vol,0)+" kg":"—"}</b><small>peso × reps</small></div>
    <div class="pg-stat ${delta===null?"":delta>=0?"is-up":"is-down"}" style="--i:3"><span>vs semana previa</span><b>${delta===null?"—":(delta>=0?"+":"")+pgFmt(delta)+"%"}</b><small>en 1RM estimado</small></div>`;
  const svg=$("#pgChart");if(svg){const W=Math.round(Math.max(300,Math.min(1000,svg.parentElement?.clientWidth||320)));svg.setAttribute("viewBox",`0 0 ${W} ${W>560?230:170}`);svg.innerHTML=pgChartSVG(series,metric,deload,W);}
  const tip=$("#pgTip");if(tip){const last=series.map((x,i)=>[x,i]).filter(([x])=>x.e1rm!==null).pop();tip.innerHTML=last?pgTipText(last[0],metric):"";}
  const nx=$("#pgNext");if(nx)nx.innerHTML=ui.exercise?pgNextHtml(ui.exercise):"";
  // adherencia, RIR y calculadora
  const cal=$("#pgCalendar");if(cal)cal.innerHTML=pgCalendarHtml();
  const rir=$("#pgRir");if(rir)rir.innerHTML=pgRirHtml();
  pgCalc();
  // historial (sin cambios funcionales)
  const hist=$("#historyList");
  if(hist){
    const histAll=ui.historyAll,histList=histAll?state.sessions:state.sessions.slice(0,6);
    hist.innerHTML=state.sessions.length?histList.map(s=>`<div class="history-card"><div><strong>${escapeHtml(s.performedDate||s.date)} · ${escapeHtml(s.week)} · ${escapeHtml(s.title)}</strong><span class="small-muted">${escapeHtml(s.performedDay||"")} · ${s.exercises.length} ejercicios · ${escapeHtml(s.modality||"")}</span></div><div class="history-actions"><button class="ghost" data-history-edit="${s.id}">Editar</button><button class="ghost" data-history-xlsx="${s.id}">Excel</button><button class="ghost" data-history-word="${s.id}">Word</button></div></div>`).join("")+(state.sessions.length>6?`<button type="button" class="ghost pg-more" data-history-more>${histAll?"Ver menos":`Ver todas (${state.sessions.length})`}</button>`:""):"<p class='small-muted'>Aún no hay sesiones guardadas.</p>";
    hist.querySelector("[data-history-more]")?.addEventListener("click",()=>{ui.historyAll=!ui.historyAll;saveState();renderProgress();});
    hist.querySelectorAll("[data-history-edit]").forEach(b=>b.addEventListener("click",()=>openSessionForEdit(Number(b.dataset.historyEdit))));
    hist.querySelectorAll("[data-history-xlsx]").forEach(b=>b.addEventListener("click",()=>{const s=state.sessions.find(x=>x.id===Number(b.dataset.historyXlsx));if(s)exportSessionExcel(s);}));
    hist.querySelectorAll("[data-history-word]").forEach(b=>b.addEventListener("click",()=>{const s=state.sessions.find(x=>x.id===Number(b.dataset.historyWord));if(s)exportSessionWord(s);}));
  }
  const weekSel=$("#historyWeek");
  if(weekSel){weekSel.innerHTML=state.weeks.map(w=>`<option ${w===state.selectedWeek?"selected":""}>${escapeHtml(w)}</option>`).join("");}
  if(view.classList.contains("active"))pgAnimate(view);
}
function bindProgress(){
  const view=$("#view-progreso");if(!view||view.dataset.pgBound)return;view.dataset.pgBound="1";
  view.addEventListener("click",ev=>{
    const sc=ev.target.closest("#pgScopeSeg button");if(sc){pgUi().scope=sc.dataset.scope;saveState();renderProgress();return;}
    const wk=ev.target.closest("#pgWeeks button");if(wk){state.selectedWeek=wk.dataset.week;saveState();renderSelectors();renderProgress();return;}
    const dy=ev.target.closest("#pgDays button");if(dy){state.selectedDay=dy.dataset.day;saveState();renderSelectors();renderProgress();return;}
    const mt=ev.target.closest("#pgMetric button");if(mt){pgUi().metric=mt.dataset.metric;saveState();renderProgress();return;}
  });
  $("#pgExercise")?.addEventListener("change",e=>{pgUi().exercise=e.target.value;saveState();renderProgress();});
  const showTip=el=>{const i=Number(el?.dataset?.i);if(!Number.isFinite(i))return;const s=pgExerciseSeries(pgUi().exercise);const tip=$("#pgTip");if(tip)tip.innerHTML=pgTipText(s[i],pgUi().metric);$$("#pgChart .pg-hit").forEach(h=>h.classList.toggle("is-active",h===el));};
  const svg=$("#pgChart");
  svg?.addEventListener("click",e=>showTip(e.target.closest(".pg-hit")));
  svg?.addEventListener("mouseover",e=>{const h=e.target.closest(".pg-hit");if(h)showTip(h);});
  svg?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){const h=e.target.closest(".pg-hit");if(h){e.preventDefault();showTip(h);}}});
  ["#calcWeight","#calcReps"].forEach(id=>$(id)?.addEventListener("input",pgCalc));
  let rz=0,lastW=window.innerWidth;window.addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(Math.abs(window.innerWidth-lastW)<40)return;lastW=window.innerWidth;if($("#view-progreso")?.classList.contains("active"))renderProgress();},250);});
}
function addWeek(){
 if(state.planMeta?.programLengthWeeks===6||state.weeks.length>=6){alert("El bloque actual está definido en 6 semanas. Genera un nuevo bloque cuando quieras reiniciar la progresión.");return;}
 const last=state.weeks[state.weeks.length-1],nextNum=Number((last.match(/\d+/)||[state.weeks.length])[0])+1,next="Semana "+nextNum;
 const n=Number(state.planMeta?.days||state.profile?.days||3),level=state.planMeta?.level||state.profile?.level||"Intermedio",goal=state.planMeta?.goal||state.profile?.goal||"Salud general",focus=state.planMeta?.focus||state.profile?.focus||"general",dist=state.planMeta?.distribution||defaultDistributionForDays(n);
 const schedule=scheduleForPlan(state.planMeta,state.profile);
 const profile={...state.profile,days:String(n),level,goal,focus,distribution:dist,weekdaySchedule:schedule};
 const plan=trainingEngine(n,level,goal,focus,profile,state.weeks.length,dist);
 state.routine[next]={};
 plan.forEach((day,idx)=>{
   const weekday=WEEKDAYS_ES[schedule[idx]??idx];
   if(!weekday)return;
   state.routine[next][weekday]={title:day.title,exercises:day.exercises,weekIndex:state.weeks.length,weekdayIndex:schedule[idx]};
 });
 state.weeks.push(next);
 state.selectedWeek=next;
 state.selectedDay=WEEKDAYS_ES[schedule[0]??0]||"Lunes";
 saveState();renderAll();
}

function addExercise(fromRegister=false){
  if(fromRegister){
    const r=ensureRegistrationState();
    const weekIndex=Math.max(0,Number(String(r.week||"Semana 1").match(/\d+/)?.[0]||1)-1);
    const goal=state.planMeta?.goal||"Salud general",level=state.planMeta?.level||"Intermedio";
    const ex=defaultExercise("Pecho");
    hydrateExercise(ex,{goal,level,weekIndex});
    ex.sets=prescriptionSets(ex,goal,level,weekIndex);
    ex.loadLevel=periodizationForWeek(goal,weekIndex).loadLevel;
    applyLoadToExercise(ex,ex.loadLevel,{goal,level,weekIndex});
    const draft=getDraft();draft.extra=draft.extra||[];
    draft.extra.unshift({exercise:ex,sets:[],notes:""});
    saveState();renderAll();
    return;
  }
  const day=ensureCurrentDay();
  const goal=state.planMeta?.goal||"Salud general",level=state.planMeta?.level||"Intermedio",weekIndex=Number(day.weekIndex??0);
  const ex=defaultExercise("Pecho");
  hydrateExercise(ex,{goal,level,weekIndex});
  ex.sets=prescriptionSets(ex,goal,level,weekIndex);
  ex.loadLevel=periodizationForWeek(goal,weekIndex).loadLevel;
  applyLoadToExercise(ex,ex.loadLevel,{goal,level,weekIndex});
  day.exercises.unshift(ex);
  saveState();renderAll();
}

function exportBackupJson(){
  const payload={app:"Prime OS Público",appVersion:APP_VERSION,schemaVersion:2,evidenceVersion:EVIDENCE_VERSION,evidenceKeys:EVIDENCE_KEYS,distributionPolicies:DISTRIBUTION_POLICIES,exportedAt:new Date().toISOString(),profile:state.profile,weeks:state.weeks,selectedWeek:state.selectedWeek,selectedDay:state.selectedDay,planMeta:state.planMeta,routine:state.routine,sessions:state.sessions,sessionDrafts:state.sessionDrafts,ui:state.ui};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));a.download="Prime_OS_backup.json";a.click();URL.revokeObjectURL(a.href);
}
function validateBackup(data){
  if(!data||typeof data!=="object")return "El archivo no contiene un objeto JSON válido.";
  if(!data.routine||!Array.isArray(data.weeks))return "No parece un respaldo válido de Prime OS.";
  if(data.schemaVersion&&Number(data.schemaVersion)>2)return "El respaldo fue creado con una versión más nueva de Prime OS.";
  return "";
}
function exportExcel(){
  const wb=XLSX.utils.book_new(), routineRows=[], sessionRows=[];
  state.weeks.forEach(week=>Object.entries(state.routine[week]||{}).forEach(([day,obj])=>(obj.exercises||[]).forEach(e=>routineRows.push({Semana:week,Día:day,Tipo:obj.title,Ejercicio:e.name,Grupo:e.group,Series:e.sets,Reps:e.reps,Descanso:e.rest,Aparato:e.equipment||"",Objetivo:e.objective||"",Cómo_hacerlo:e.how||"",Intensidad:e.loadLevel||"Moderado",Guía_carga:e.loadGuide||"",Recomendación:e.recommendation||"",Nota:e.note||""}))));
  state.sessions.forEach(s=>s.exercises.forEach(e=>e.sets.forEach((set,i)=>sessionRows.push({SesionID:s.id,Fecha:s.date,FechaRealizada:s.performedDate||"",DiaRealizado:s.performedDay||"",Semana:s.week,DiaPlanificado:s.plannedDay||s.day||"",Modalidad:s.modality||"",Sesion:s.title||"",Ejercicio:e.name,Grupo:e.group,Serie:i+1,Peso:set.weight,Reps:set.reps,RIR:set.rir,Dolor:set.pain,Hecha:set.done?"Sí":"No",Observaciones:e.notes||""}))));
  const p=state.profile, profileRows=[{Nombre:p.name,Edad:p.age,Estatura:p.height,Peso:p.weight,Correo:p.email,WhatsApp:p.phone,Objetivo:p.goal,Nivel:p.level,Días:p.days,Tiempo:p.time,Lugar:p.place,Énfasis:p.focus,Salud:(p.health||[]).join(", "),Alarmas:(p.alarms||[]).join(", "),Dolor:p.painLevel,Zona:p.painZone,Antecedentes:p.medicalHistory,Lesiones:p.injuryHistory,Evitar:p.avoid,Notas:p.notes,Screening:p.risk}];
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(profileRows),"Formulario");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(routineRows),"Rutina");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(sessionRows),"Registros");
  XLSX.writeFile(wb,"Prime_OS_respaldo.xlsx");
}
function exportAnamnesisWord(){const errors=validateProfile(); if(errors.length){showValidation(errors);return;} const p=state.profile; const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Anamnesis Prime OS</title><style>body{font-family:Arial,sans-serif;line-height:1.5;color:#111}h1{color:#0b5ed7}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:8px;text-align:left}th{background:#eee}</style></head><body><h1>Anamnesis inicial - Prime OS</h1><p><strong>Fecha:</strong> ${new Date().toLocaleString("es-CL")}</p><table><tr><th>Campo</th><th>Respuesta</th></tr>${[["Nombre",p.name],["Edad",p.age],["Estatura",p.height],["Peso",p.weight],["Correo",p.email],["WhatsApp",p.phone],["Objetivo",p.goal],["Nivel",p.level],["Días disponibles",p.days],["Tiempo por sesión",p.time],["Lugar",p.place],["Énfasis",p.focus],["Salud/antecedentes",(p.health||[]).join(", ")],["Síntomas de alarma",(p.alarms||[]).join(", ")],["Dolor actual",p.painLevel],["Zona de molestia",p.painZone],["Antecedentes médicos",p.medicalHistory],["Lesiones o molestias anteriores",p.injuryHistory],["Ejercicios a evitar",p.avoid],["Notas",p.notes],["Resultado orientativo",p.risk]].map(([a,b])=>`<tr><td>${escapeHtml(a)}</td><td>${escapeHtml(b)}</td></tr>`).join("")}</table><p><em>Este documento no reemplaza evaluación médica, kinesiológica ni nutricional.</em></p></body></html>`; const blob=new Blob(["\ufeff",html],{type:"application/msword"}),a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=`Anamnesis_Prime_OS_${(p.name||"cliente").replace(/[^\wáéíóúñÁÉÍÓÚÑ-]+/g,"_")}.doc`; a.click(); URL.revokeObjectURL(a.href);}
function importFile(file){const status=$("#importStatus"),ext=file.name.split(".").pop().toLowerCase(),reader=new FileReader();reader.onload=e=>{try{
 if(ext==="json"){const data=JSON.parse(e.target.result),err=validateBackup(data);if(err){status.textContent=err;return;}state=normalizeStateShape(normalizeImportedState(deepMerge(defaultState(),data)));saveState();status.textContent="Respaldo JSON restaurado correctamente.";renderAll();}
 else if(ext==="csv"){importCSV(e.target.result);status.textContent="CSV importado como rutina personalizada.";renderAll();}
 else if(["xlsx","xls"].includes(ext)){const wb=XLSX.read(e.target.result,{type:"array"});importWorkbook(wb);status.textContent="Excel importado correctamente. Se procesaron las hojas disponibles.";renderAll();}
 }catch(err){status.textContent="Error al importar: "+err.message;}finally{const inp=$("#importInput");if(inp)inp.value="";}};if(["xlsx","xls"].includes(ext))reader.readAsArrayBuffer(file);else reader.readAsText(file);}
function importWorkbook(wb){
 const names=wb.SheetNames||[];
 const routineSheet=names.includes("Rutina")?"Rutina":names[0];
 const routineRows=routineSheet?XLSX.utils.sheet_to_json(wb.Sheets[routineSheet],{defval:""}):[];
 if(routineRows.length)importRows(routineRows);
 if(names.includes("Formulario")){const rows=XLSX.utils.sheet_to_json(wb.Sheets.Formulario,{defval:""});if(rows[0]){const r=rows[0];state.profile={...state.profile,name:r.Nombre||state.profile.name,age:r.Edad||state.profile.age,height:r.Estatura||state.profile.height,weight:r.Peso||state.profile.weight,email:r.Correo||state.profile.email,phone:r.WhatsApp||state.profile.phone,goal:r.Objetivo||state.profile.goal,level:r.Nivel||state.profile.level,days:r.Días||state.profile.days,time:r.Tiempo||state.profile.time,place:r.Lugar||state.profile.place,focus:r.Énfasis||state.profile.focus};}}
 if(names.includes("Registros")||names.includes("Sesiones")){const sheet=names.includes("Registros")?"Registros":"Sesiones",rows=XLSX.utils.sheet_to_json(wb.Sheets[sheet],{defval:""}),grouped={};rows.forEach(r=>{const sid=r.SesionID||r.ID||r.Fecha+"__"+r.Sesion;if(!grouped[sid])grouped[sid]={id:sid,week:r.Semana||"Semana 1",date:r.Fecha||"",performedDate:r.FechaRealizada||"",performedDay:r.DiaRealizado||"",plannedDay:r.DiaPlanificado||r.Día||"Lunes",day:r.DiaPlanificado||r.Día||"Lunes",title:r.Sesion||"Sesión",modality:r.Modalidad||"3 días",sessionKey:r.DiaPlanificado||r.Día||"Lunes",exercises:[]};let ex=grouped[sid].exercises.find(x=>x.name===(r.Ejercicio||"Ejercicio"));if(!ex){ex={name:r.Ejercicio||"Ejercicio",group:r.Grupo||"General",target:"",notes:r.Observaciones||"",sets:[]};grouped[sid].exercises.push(ex);}ex.sets.push({weight:r.Peso||"",reps:r.Reps||"",rir:r.RIR||"",pain:r.Dolor||"",done:r.Hecha==="Sí"||r.Hecha===true});});state.sessions=Object.values(grouped);}}
function importCSV(text){const lines=text.split(/\r?\n/).filter(Boolean),headers=lines.shift().split(",").map(h=>h.trim());importRows(lines.map(line=>{const vals=line.split(",");return Object.fromEntries(headers.map((h,i)=>[h,vals[i]||""]));}));}
function importRows(rows){
 const routine={};
 rows.forEach(r=>{
   const week=r.Semana||r.week||"Semana 1",day=r["Día"]||r.Dia||r.day||"Lunes";
   if(!routine[week])routine[week]={};
   if(!routine[week][day])routine[week][day]={title:day,exercises:[]};
   const group=r.Grupo||r.Músculo||r.Musculo||r.group||"General",name=r.Ejercicio||r.exercise||"Ejercicio personalizado";
   let item=(EXERCISE_LIBRARY[group]||[]).find(e=>e.name===name);
   let ex=item?makeExerciseFromLibrary(item):makeExerciseFromLibrary({name,group,equipment:r.Aparato||r.Equipo||"Equipo a definir",sets:Number(r.Series||3),reps:r.Reps||"10-12",rest:r.Descanso||"90 s",objective:r.Objetivo||"Ejercicio personalizado.",how:r.Cómo_hacerlo||r.Como||r.how||"Describe cómo se ejecuta.",recommendation:r.Recomendación||r.Nota||""});
   ex.sets=Number(r.Series||ex.sets);
   ex.loadLevel=r.Intensidad||r.Peso||ex.loadLevel||"Moderado";
   applyLoadToExercise(ex,ex.loadLevel,{goal:state?.planMeta?.goal,level:state?.planMeta?.level,weekIndex:0});
   if(r.Reps){ex.reps=r.Reps;ex.userOverrideReps=true;}
   if(r.Descanso){ex.rest=r.Descanso;ex.userOverrideRest=true;}
   routine[week][day].exercises.push(ex);
 });
 state.routine=routine;
 state.weeks=Object.keys(routine).length?Object.keys(routine):["Semana 1"];
 state.selectedWeek=state.weeks[0];
 state.selectedDay=Object.keys(state.routine[state.selectedWeek]||{}).find(d=>WEEKDAYS_ES.includes(d))||Object.keys(state.routine[state.selectedWeek]||{})[0]||"Lunes";
 const importedDays=Object.keys(state.routine[state.selectedWeek]||{}).filter(d=>WEEKDAYS_ES.includes(d)).length;
 state.planMeta={...state.planMeta,days:Math.max(1,Math.min(6,importedDays||Number(state.planMeta?.days||state.profile?.days||3))),generated:false,source:"imported"};
 saveState();
}
function bindControls(){
  $("#weekSelect").addEventListener("change",e=>{state.selectedWeek=e.target.value;saveState();renderAll();});
  $("#daySelect").addEventListener("change",e=>{state.selectedDay=e.target.value;saveState();renderAll();});
  $("#addWeekBtn").addEventListener("click",addWeek); $("#exportBtn").addEventListener("click",exportExcel);
  $("#saveFormBtn").addEventListener("click",()=>{const errors=validateProfile(); if(errors.length){showValidation(errors);return;} renderScreening();renderHome();alert("Formulario guardado.");});
  $("#exportAnamnesisBtn")?.addEventListener("click",exportAnamnesisWord);
  $("#generateFromFormBtn").addEventListener("click",()=>{
    const errors=validateProfile();
    if(errors.length){showValidation(errors);return;}
    try{
      const days=Number(state.profile.days||3),dist=getDistribution(days,state.profile.distribution).value;
      const storedSchedule=Array.isArray(state.ui?.generator?.weekdaySchedule)
        ? normalizeWeekdaySchedule(state.ui.generator.weekdaySchedule,days)
        : [];
      const schedule=storedSchedule.length===days?storedSchedule:defaultWeekdaySchedule(days);
      const ok=generateRoutine(days,state.profile.level,state.profile.goal,state.profile.focus,dist,schedule);
      $("#generatorDays").value=days;$("#generatorLevel").value=state.profile.level;$("#generatorGoal").value=state.profile.goal;$("#generatorFocus").value=state.profile.focus;
      renderDistributionOptions();$("#generatorDistribution").value=dist;
      if(ok){
        if(!reconcileGeneratedPlan()){alert("La rutina no pudo completarse porque la planificación generada quedó vacía.");return;}
        syncRegisterToPlanner();go("rutina");
      }
    }catch(err){console.error("Prime OS: error generando desde formulario",err);alert("No se pudo generar la rutina. Revisa la consola del navegador para el detalle técnico.");}
  });
  ["generatorDays","generatorFocus","generatorLevel","generatorGoal"].forEach(id=>$("#"+id).addEventListener("change",()=>{
    if(id==="generatorDays"){
      const days=Number($("#generatorDays").value||3);
      state.ui=state.ui||{};state.ui.generator=state.ui.generator||{};
      state.ui.generator.weekdaySchedule=defaultWeekdaySchedule(days);
      saveState();
      renderDistributionOptions();
      renderGeneratorWeekdayOptions();
    }
    renderSplitPreview();
  }));
  $("#generatorWeekdayChoices")?.addEventListener("change",e=>{
    const input=e.target.closest("[data-generator-weekday]");
    if(!input)return;
    const selected=$$("#generatorWeekdayChoices [data-generator-weekday]:checked").map(x=>Number(x.dataset.generatorWeekday));
    const MAX_DAYS=Math.max(...Object.keys(DISTRIBUTION_POLICIES).map(Number));
    if(selected.length>MAX_DAYS){
      input.checked=false;
      input.closest(".weekday-choice")?.classList.toggle("selected",false);
      alert(`Prime OS planifica hasta ${MAX_DAYS} días por semana: deja al menos un día de descanso para recuperar.`);
      return;
    }
    state.ui=state.ui||{};state.ui.generator=state.ui.generator||{};
    state.ui.generator.weekdaySchedule=selected;
    // Los días marcados mandan: el número de días y la distribución se ajustan solos.
    const daysSel=$("#generatorDays");
    if(selected.length>=1&&daysSel&&Number(daysSel.value)!==selected.length){
      daysSel.value=String(selected.length);
      renderDistributionOptions();
      const value=$("#generatorDistribution")?.value;
      if(value){state.planMeta=state.planMeta||{};state.planMeta.distribution=value;state.planMeta.distributionLabel=distributionLabel(selected.length,value);state.profile=state.profile||{};state.profile.distribution=value;}
    }
    saveState();
    renderGeneratorWeekdayOptions();
    renderSplitPreview();
  });
  $("#generatorDistribution")?.addEventListener("change",()=>{
    const days=Number($("#generatorDays").value||3),value=$("#generatorDistribution").value;
    state.planMeta=state.planMeta||{};state.planMeta.distribution=value;state.planMeta.distributionLabel=distributionLabel(days,value);
    state.profile=state.profile||{};state.profile.distribution=value;saveState();renderSplitPreview();
  });
  $("#generateRoutineBtn").addEventListener("click",()=>{
    try{
      const days=Number($("#generatorDays").value||3);
      const level=$("#generatorLevel").value;
      const goal=$("#generatorGoal").value;
      const focus=$("#generatorFocus").value;
      const distribution=$("#generatorDistribution")?.value;
      const rawSchedule=Array.isArray(state.ui?.generator?.weekdaySchedule)?state.ui.generator.weekdaySchedule:[];
      if(rawSchedule.length!==days){
        alert("Marca los días en que vas a entrenar (de 1 a 6) antes de generar la rutina.");
        return;
      }
      const ok=generateRoutine(days,level,goal,focus,distribution,rawSchedule);
      if(!ok)return;
      if(!reconcileGeneratedPlan()){
        console.error("Prime OS: generateRoutine no produjo una planificación válida",{
          days,distribution,routine:state.routine,planMeta:state.planMeta
        });
        alert("La rutina no pudo completarse porque la planificación generada quedó vacía. No se guardaron cambios incompletos.");
        return;
      }
      syncRegisterToPlanner();
      go("rutina");
    }catch(err){
      console.error("Prime OS: error generando rutina",err);
      alert("No se pudo generar la rutina. Motivo: "+(err?.message||"error desconocido"));
    }
  });
  $("#goPersonalBtn").addEventListener("click",()=>go("personalizado")); $("#addExerciseBtn").addEventListener("click",()=>addExercise(false)); $("#updateSessionDraftBtn")?.addEventListener("click",()=>{collectRegisterDraft(); alert("Cambios actualizados en el registro. Puedes cambiar de pestaña sin perderlos."); renderAll();}); $("#saveSessionBtn").addEventListener("click",saveSession);
  $("#clearBtn").addEventListener("click",()=>{if(confirm("¿Borrar todos los datos locales?")){localStorage.removeItem(STORAGE_KEY);state=defaultState();saveState();renderAll();go("inicio");}});
  $("#resetDemoBtn").addEventListener("click",()=>{if(!confirm("¿Restaurar la estructura inicial? Se perderán tu perfil, rutina y sesiones guardadas."))return;state=defaultState();saveState();renderAll();go("inicio");});
  $("#importInput").addEventListener("change",e=>{const file=e.target.files?.[0];if(file)importFile(file);});
  $("#progressScope")?.addEventListener("change",e=>{pgUi().scope=e.target.value==="day"?"day":"week";renderProgress();});
  bindProgress();
  $("#registerWeek")?.addEventListener("change",e=>{const r=ensureRegistrationState();r.editingSessionId=null;setRegisterSelection("week",e.target.value);});
  $("#registerPerformedDate")?.addEventListener("change",e=>{
    const r=ensureRegistrationState(),old=r.performedDate;
    r.performedDate=e.target.value||localDateISO();
    r.weekday=weekdayIndex(r.performedDate);
    if(old!==r.performedDate)r.editingSessionId=null;
    saveState();renderAll();
  });
  $("#registerWeekday")?.addEventListener("change",e=>{
    const r=ensureRegistrationState(),old=r.performedDate;
    r.weekday=Math.max(0,Math.min(6,Number(e.target.value)||0));
    r.performedDate=dateForWeekday(r.weekday,r.performedDate);
    if(old!==r.performedDate)r.editingSessionId=null;
    saveState();renderAll();
  });
  $("#registerModality")?.addEventListener("change",e=>{const r=ensureRegistrationState();r.editingSessionId=null;setRegisterSelection("modality",e.target.value);});
  $("#registerSession")?.addEventListener("change",e=>{const r=ensureRegistrationState();r.editingSessionId=null;setRegisterSelection("sessionKey",e.target.value);});
  $("#historyWeek")?.addEventListener("change",e=>{state.selectedWeek=e.target.value;saveState();renderSelectors();renderProgress();});
  $("#historyWeekExcelBtn")?.addEventListener("click",()=>exportWeekExcel($("#historyWeek")?.value||state.selectedWeek));
  $("#historyWeekWordBtn")?.addEventListener("click",()=>exportWeekWord($("#historyWeek")?.value||state.selectedWeek));
  $("#backupExportBtn")?.addEventListener("click",exportBackupJson);
  $("#backupRestoreBtn")?.addEventListener("click",()=>$("#importInput")?.click());
  $$("#themeButtons .theme-chip").forEach(btn=>btn.addEventListener("click",()=>{applyTheme(btn.dataset.theme);saveState();}));
}
function renderAll(){
  state=normalizeStateShape(state);
  ensureGeneratedRoutineIntegrity();
  [state.selectedWeek,state.ui?.register?.week].filter(Boolean).forEach(w=>applyLiveVolumeProgression(w));
  applyTheme(state.ui?.theme||"azul");
  renderSelectors();
  fillProfile();
  renderDistributionOptions();
  renderGeneratorWeekdayOptions();
  renderSplitPreview();
  renderHome();
  renderRoutine();
  renderRegister();
  renderProgress();
  renderEvidenceSettings();
  if (window.PrimeEvidenceUI && typeof window.PrimeEvidenceUI.renderView === "function") window.PrimeEvidenceUI.renderView();
}
function initPwaInstall(){
  if("serviceWorker" in navigator && (location.protocol==="https:" || location.protocol==="http:")){
    // Actualización sin caché: se revisa el service worker al abrir, al volver a la pestaña y al enfocar;
    // cuando una versión nueva toma el control, la página se recarga una sola vez.
    const hadController=Boolean(navigator.serviceWorker.controller);
    let reloading=false;
    navigator.serviceWorker.addEventListener("controllerchange",()=>{
      if(!hadController||reloading)return;
      reloading=true;
      location.reload();
    });
    navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>{
      const check=()=>{reg.update().catch(()=>{});};
      check();
      document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")check();});
      window.addEventListener("focus",check);
    }).catch(()=>{});
  }
  const btn=$("#installAppBtn");
  let deferredPrompt=null;
  window.addEventListener("beforeinstallprompt",e=>{
    e.preventDefault();
    deferredPrompt=e;
    if(btn)btn.hidden=false;
  });
  if(btn){
    btn.addEventListener("click",async ()=>{
      if(!deferredPrompt)return;
      const promptEvent=deferredPrompt;
      deferredPrompt=null;
      try{
        await promptEvent.prompt();
        if(promptEvent.userChoice)await promptEvent.userChoice;
      }catch(_err){}
      btn.hidden=true;
    });
  }
  window.addEventListener("appinstalled",()=>{
    deferredPrompt=null;
    if(btn)btn.hidden=true;
  });
}
document.addEventListener("DOMContentLoaded",()=>{bindLaunch();bindNav();bindControls();migrateRoutineEngineIfNeeded();renderAll();initPwaInstall();});
