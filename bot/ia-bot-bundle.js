/**
 * IaWorkoutBot — motor conversacional local de ayudaAiPro para Prime OS (sin conexión, sin dependencias).
 *
 * Capas, en orden de prioridad:
 *   1. Seguridad determinista: síntomas de alarma (con negación y temporalidad), dolor intenso,
 *      menores de edad, embarazo y condiciones que requieren autorización profesional.
 *   2. Flujo guiado con preguntas y respuestas precargadas (botones o números) y memoria de sesión.
 *   3. Propuestas de rutina generadas con el motor de Prime OS (vía puente) e inserción en la app.
 *   4. Clasificador de intenciones (Naive Bayes multinomial: 26 intenciones, 3501 ejemplos) para
 *      preguntas libres. Su "confianza" es una puntuación interna, no una probabilidad validada.
 *
 * Evidencia: 56 fuentes del registro de Prime OS (data/evidencia-resumenes.json), consultadas como
 * fichas; el clasificador no se entrenó con el texto de esos estudios.
 * Pruebas: node bot/tests/conversaciones.test.js
 */
(function (global) {
  'use strict';

  const EMBEDDED_MODEL = {"version":2,"entrenadoEl":"2026-12-14T05:03:22.296Z","metodo":"naive-bayes-multinomial · rasgos: palabras + bigramas + trigramas de caracteres","alpha":0.35,"vocabSize":10608,"totalDocs":3501,"clases":{"saludo":{"logPrior":-3.164,"logDefault":-9.718,"pesos":{"w:hola":-5.435,"c: ho":-4.899,"c:hol":-5.047,"c:ola":-4.876,"c:la ":-4.97,"w:ola":-6.331,"c: ol":-5.874,"w:buenas":-6.546,"c: bu":-4.922,"c:bue":-4.922,"c:uen":-5.131,"c:ena":-5.396,"c:nas":-5.396,"c:as ":-4.899,"w:bueas":-6.991,"c:uea":-6.154,"c:eas":-6.546,"w:bueans":-6.991,"c:ean":-6.546,"c:ans":-6.546,"c:ns ":-6.546,"w:buennas":-6.991,"c:enn":-6.432,"c:nna":-6.546,"w:vuenas":-6.991,"c: vu":-6.546,"c:vue":-6.546,"w:buenaz":-6.991,"c:naz":-6.546,"c:az ":-6.331,"w:holaa":-7.198,"c:laa":-6.239,"c:aa ":-6.004,"w:hoaa":-7.459,"c:hoa":-6.819,"c:oaa":-7.459,"w:hoala":-7.459,"c:oal":-7.459,"c:ala":-7.459,"w:hollaa":-7.459,"c:oll":-6.991,"c:lla":-6.991,"w:olaa":-7.198,"w:hey":-8.368,"c: he":-7.813,"c:hey":-8.368,"c:ey ":-6.673,"w:hell":-8.368,"c:hel":-8.368,"c:ell":-7.459,"c:ll ":-7.459,"w:tal":-5.937,"b:que_tal":-6.819,"c: qu":-5.814,"c:que":-5.758,"c:ue ":-6.239,"c:e t":-5.937,"c: ta":-5.323,"c:tal":-5.814,"c:al ":-5.814,"w:quetal":-7.813,"c:uet":-7.813,"c:eta":-7.813,"w:quee":-7.198,"b:quee_tal":-7.813,"c:uee":-6.991,"c:ee ":-7.198,"w:ke":-6.673,"b:ke_tal":-6.991,"c: ke":-6.673,"c:ke ":-6.546,"w:buenos":-8.368,"w:dias":-6.991,"c:eno":-7.459,"c:nos":-7.459,"c:os ":-6.076,"c:s d":-6.991,"c: di":-6.331,"c:dia":-6.331,"c:ias":-6.991,"w:bueos":-8.368,"c:ueo":-7.459,"c:eos":-8.368,"w:bueons":-8.368,"c:eon":-7.813,"c:ons":-8.368,"w:buennos":-8.368,"c:nno":-8.368,"w:vuenos":-8.368,"w:buenoz":-8.368,"w:diaz":-8.368,"c:noz":-8.368,"c:oz ":-7.459,"c:z d":-8.368,"c:iaz":-8.368,"w:tardes":-6.239,"c:s t":-6.239,"c:tar":-6.076,"c:ard":-6.076,"c:rde":-6.076,"c:des":-6.239,"c:es ":-5.814,"w:tardez":-7.813,"c:z t":-7.813,"c:dez":-7.813,"c:ez ":-7.459,"w:bot":-7.198,"c:a b":-6.546,"c: bo":-7.198,"c:bot":-7.198,"c:ot ":-6.991,"w:hol":-7.813,"c:ol ":-7.813,"c:l b":-7.813,"w:holla":-7.813,"w:vot":-8.368,"c:a v":-7.813,"c: vo":-8.368,"c:vot":-8.368,"w:holi":-8.368,"c:oli":-7.813,"c:li ":-7.813,"w:oli":-8.368,"w:saludos":-8.368,"c: sa":-7.198,"c:sal":-7.198,"c:alu":-7.459,"c:lud":-7.813,"c:udo":-7.459,"c:dos":-7.459,"w:saldos":-8.368,"c:ald":-7.813,"c:ldo":-8.368,"w:salduos":-8.368,"c:ldu":-8.368,"c:duo":-8.368,"c:uos":-8.368,"w:saluudos":-8.368,"c:luu":-8.368,"c:uud":-8.368,"w:zaludoz":-8.368,"c: za":-8.368,"c:zal":-8.368,"c:doz":-8.368,"w:noches":-6.991,"c:s n":-6.819,"c: no":-6.673,"c:noc":-6.673,"c:och":-6.819,"c:che":-6.819,"c:hes":-6.991,"w:nochez":-8.368,"c:z n":-8.368,"c:hez":-8.368,"w:noces":-8.368,"c:oce":-8.368,"c:ces":-8.368,"w:como":-5.705,"w:estas":-7.813,"b:hola_como":-6.991,"b:como_estas":-7.813,"c:a c":-6.819,"c: co":-5.705,"c:com":-5.705,"c:omo":-5.705,"c:mo ":-5.705,"c:o e":-6.819,"c: es":-6.991,"c:est":-7.459,"c:sta":-7.813,"c:tas":-7.459,"w:esas":-8.368,"c:esa":-7.813,"c:sas":-8.368,"w:esats":-8.368,"c:sat":-8.368,"c:ats":-8.368,"c:ts ":-8.368,"w:esttas":-8.368,"c:stt":-7.813,"c:tta":-8.368,"w:eztaz":-8.368,"c: ez":-8.368,"c:ezt":-8.368,"c:zta":-8.368,"c:taz":-8.368,"w:ey":-6.819,"c: ey":-6.331,"c:y b":-6.991,"c:y v":-8.368,"w:ell":-7.813,"c: el":-7.813,"w:pasa":-7.459,"c:e p":-7.198,"c: pa":-7.198,"c:pas":-7.198,"c:asa":-7.198,"c:sa ":-7.198,"w:quepasa":-8.368,"c:uep":-8.368,"c:epa":-8.368,"w:paza":-8.368,"c:paz":-8.368,"c:aza":-8.368,"c:za ":-8.368,"w:asistente":-7.813,"c:a a":-6.154,"c: as":-6.991,"c:asi":-6.991,"c:sis":-6.991,"c:ist":-7.459,"c:ste":-7.813,"c:ten":-7.198,"c:ent":-6.991,"c:nte":-6.819,"c:te ":-6.819,"w:asisente":-8.368,"c:ise":-7.813,"c:sen":-8.368,"w:asisetnte":-8.368,"c:set":-8.368,"c:etn":-8.368,"c:tnt":-8.368,"w:asisttente":-8.368,"c:tte":-8.368,"w:aziztente":-8.368,"c: az":-8.368,"c:azi":-8.368,"c:ziz":-8.368,"c:izt":-8.368,"c:zte":-8.368,"w:buen":-8.368,"w:dia":-7.198,"c:en ":-6.004,"c:n d":-7.459,"c:ia ":-7.198,"w:bue":-8.368,"c:e d":-8.368,"w:bueen":-8.368,"c:een":-8.368,"w:vuen":-8.368,"c:a k":-7.813,"w:olake":-8.368,"c:lak":-8.368,"c:ake":-8.368,"c:a q":-8.368,"w:prime":-7.459,"w:os":-6.991,"b:hola_prime":-7.813,"b:prime_os":-7.813,"c:a p":-6.819,"c: pr":-6.819,"c:pri":-7.198,"c:rim":-7.459,"c:ime":-7.198,"c:me ":-6.991,"c:e o":-6.432,"c: os":-6.991,"w:prme":-8.368,"c:prm":-7.813,"c:rme":-8.368,"w:prmie":-8.368,"c:rmi":-8.368,"c:mie":-8.368,"c:ie ":-8.368,"w:priime":-8.368,"c:rii":-8.368,"c:iim":-8.368,"w:oz":-8.368,"c: oz":-8.368,"w:wenas":-7.813,"c: we":-6.331,"c:wen":-6.819,"w:weas":-7.813,"c:wea":-7.198,"w:weans":-7.813,"w:wennas":-7.813,"w:wenaz":-7.813,"w:onda":-6.546,"b:q_onda":-6.991,"c:s q":-7.198,"c: q ":-6.991,"c:q o":-6.991,"c: on":-6.546,"c:ond":-6.432,"c:nda":-5.937,"c:da ":-6.432,"c:z q":-8.368,"w:queonda":-8.368,"w:bro":-6.991,"w:todo":-6.239,"w:bien":-6.432,"b:bro_todo":-6.991,"b:todo_bien":-6.432,"c: br":-6.991,"c:bro":-6.991,"c:ro ":-6.819,"c:o t":-6.819,"c: to":-6.239,"c:tod":-6.239,"c:odo":-6.239,"c:do ":-6.239,"c:o b":-6.331,"c: bi":-6.432,"c:bie":-6.432,"c:ien":-6.239,"w:vro":-8.368,"w:vien":-7.813,"b:todo_vien":-7.813,"c: vr":-8.368,"c:vro":-8.368,"c:o v":-6.546,"c: vi":-7.813,"c:vie":-7.813,"b:hola_todo":-7.813,"c:a t":-7.198,"c:l t":-8.368,"w:buenass":-7.813,"w:crack":-6.819,"b:buenass_tardes":-7.813,"b:tardes_crack":-6.991,"c:ass":-6.991,"c:ss ":-6.819,"c:s c":-6.154,"c: cr":-6.673,"c:cra":-6.673,"c:rac":-6.673,"c:ack":-6.819,"c:ck ":-6.819,"w:bueass":-8.368,"w:bueanss":-8.368,"c:nss":-8.368,"w:buennass":-8.368,"w:vuenass":-8.368,"w:buenazz":-8.368,"c:azz":-8.368,"c:zz ":-8.368,"c:z c":-7.813,"w:cracqu":-8.368,"c:acq":-8.368,"c:cqu":-8.368,"c:qu ":-8.368,"w:eyy":-7.459,"b:eyy_que":-7.813,"c:eyy":-7.198,"c:yy ":-7.459,"c:y q":-7.813,"w:eyyque":-8.368,"c:yyq":-8.368,"c:yqu":-8.368,"c:l q":-8.368,"c:y k":-8.368,"w:amigo":-7.459,"w:andas":-6.991,"b:hola_amigo":-7.813,"b:amigo_como":-7.459,"b:como_andas":-6.991,"c: am":-6.819,"c:ami":-7.198,"c:mig":-7.459,"c:igo":-7.198,"c:go ":-6.991,"c:o c":-6.819,"c:o a":-6.819,"c: an":-6.819,"c:and":-6.819,"c:das":-6.991,"w:amgo":-8.368,"c:amg":-7.813,"c:mgo":-8.368,"w:amgio":-8.368,"c:mgi":-8.368,"c:gio":-8.368,"c:io ":-8.368,"w:amiigo":-8.368,"c:mii":-8.368,"c:iig":-8.368,"w:andaz":-8.368,"c:daz":-8.368,"w:va":-6.819,"b:buenas_como":-7.813,"b:como_va":-6.819,"c: va":-6.819,"c:va ":-6.819,"w:ba":-8.368,"c: ba":-8.368,"c:ba ":-8.368}},"despedida":{"logPrior":-3.469,"logDefault":-9.635,"pesos":{"w:adios":-7.115,"c: ad":-5.791,"c:adi":-6.249,"c:dio":-6.591,"c:ios":-6.591,"c:os ":-5.14,"w:ados":-7.377,"c:ado":-6.737,"c:dos":-7.377,"w:adois":-7.377,"c:doi":-7.377,"c:ois":-7.377,"c:is ":-7.377,"w:adiios":-7.377,"c:dii":-7.377,"c:iio":-7.377,"w:adioz":-7.377,"c:ioz":-7.377,"c:oz ":-6.591,"w:chao":-6.908,"c: ch":-6.072,"c:cha":-6.072,"c:hao":-6.908,"c:ao ":-6.591,"w:cao":-7.731,"c: ca":-7.115,"c:cao":-7.731,"w:chau":-6.591,"c:hau":-6.591,"c:au ":-6.35,"w:cau":-7.731,"c:cau":-7.731,"w:nos":-6.156,"w:vemos":-8.285,"c: no":-5.994,"c:nos":-6.156,"c:s v":-6.908,"c: ve":-6.908,"c:vem":-7.377,"c:emo":-7.377,"c:mos":-6.463,"w:veos":-8.285,"c:veo":-7.731,"c:eos":-8.285,"w:veoms":-8.285,"c:eom":-8.285,"c:oms":-8.285,"c:ms ":-8.285,"w:vemmos":-8.285,"c:emm":-8.285,"c:mmo":-8.285,"w:bemos":-8.285,"c:s b":-6.591,"c: be":-8.285,"c:bem":-8.285,"w:noz":-7.731,"w:vemoz":-8.285,"c:noz":-7.731,"c:z v":-8.285,"c:moz":-7.731,"w:gracias":-6.463,"w:bye":-6.591,"c: gr":-5.241,"c:gra":-5.241,"c:rac":-5.791,"c:aci":-6.072,"c:cia":-5.791,"c:ias":-5.572,"c:as ":-5.393,"c: by":-6.591,"c:bye":-6.591,"c:ye ":-6.35,"w:graias":-7.115,"c:rai":-6.463,"c:aia":-7.115,"w:graicas":-7.115,"c:aic":-7.115,"c:ica":-7.115,"c:cas":-7.115,"w:graccias":-7.115,"c:acc":-7.115,"c:cci":-7.115,"w:vye":-7.731,"c: vy":-7.731,"c:vye":-7.731,"w:graciaz":-7.115,"c:iaz":-7.115,"c:az ":-7.115,"c:z b":-8.285,"w:grasias":-7.115,"c:ras":-7.115,"c:asi":-7.115,"c:sia":-7.115,"w:blle":-7.731,"c: bl":-7.731,"c:bll":-7.731,"c:lle":-7.731,"c:le ":-6.463,"w:hasta":-6.35,"w:luego":-5.994,"c: ha":-5.525,"c:has":-6.249,"c:ast":-6.072,"c:sta":-5.623,"c:ta ":-5.393,"c:a l":-6.737,"c: lu":-5.994,"c:lue":-5.994,"c:ueg":-5.994,"c:ego":-5.994,"c:go ":-5.994,"w:hata":-8.285,"c:hat":-7.731,"c:ata":-8.285,"w:hatsa":-8.285,"c:ats":-8.285,"c:tsa":-8.285,"c:sa ":-8.285,"w:hassta":-8.285,"c:ass":-8.285,"c:sst":-8.285,"w:hazta":-7.377,"c:haz":-7.377,"c:azt":-7.377,"c:zta":-7.115,"w:asta":-7.377,"c: as":-7.377,"w:voy":-6.591,"b:me_voy":-6.591,"c: me":-5.791,"c:me ":-5.791,"c:e v":-6.35,"c: vo":-6.35,"c:voy":-6.591,"c:oy ":-5.854,"w:oy":-7.731,"c:e o":-8.285,"c: oy":-7.731,"w:boy":-7.731,"b:me_boy":-7.731,"c:e b":-7.731,"c: bo":-7.731,"c:boy":-7.731,"w:voll":-7.731,"b:me_voll":-7.731,"c:vol":-7.731,"c:oll":-7.377,"c:ll ":-7.377,"w:listo":-6.156,"c: li":-5.994,"c:lis":-6.156,"c:ist":-6.156,"c:sto":-6.156,"c:to ":-5.676,"c:o g":-6.737,"w:lizto":-7.731,"c:liz":-7.731,"c:izt":-7.731,"c:zto":-7.731,"w:ya":-6.737,"w:esta":-6.737,"b:ya_esta":-6.908,"b:esta_gracias":-7.731,"c: ya":-6.737,"c:ya ":-6.737,"c:a e":-5.922,"c: es":-6.249,"c:est":-6.737,"c:a g":-6.591,"w:ezta":-8.285,"c: ez":-7.731,"c:ezt":-8.285,"w:lla":-8.285,"c: ll":-8.285,"c:lla":-8.285,"c:la ":-8.285,"w:pronto":-7.377,"c:a p":-6.737,"c: pr":-6.737,"c:pro":-6.737,"c:ron":-7.115,"c:ont":-7.377,"c:nto":-7.115,"w:proto":-8.285,"c:rot":-7.731,"c:oto":-8.285,"w:protno":-8.285,"c:otn":-8.285,"c:tno":-8.285,"c:no ":-8.285,"w:pronnto":-8.285,"c:onn":-8.285,"c:nnt":-8.285,"w:retiro":-8.285,"c:e r":-7.115,"c: re":-7.115,"c:ret":-7.115,"c:eti":-7.731,"c:tir":-8.285,"c:iro":-7.731,"c:ro ":-6.35,"w:retro":-8.285,"c:etr":-7.731,"c:tro":-8.285,"w:retrio":-8.285,"c:tri":-8.285,"c:rio":-8.285,"c:io ":-8.285,"w:retiiro":-8.285,"c:tii":-8.285,"c:iir":-8.285,"w:eso":-7.731,"w:era":-7.115,"w:todo":-6.908,"b:eso_era":-7.731,"b:era_todo":-7.115,"b:todo_chao":-7.115,"c:eso":-7.115,"c:so ":-7.731,"c:o e":-7.115,"c: er":-7.115,"c:era":-6.908,"c:ra ":-6.908,"c:a t":-6.908,"c: to":-6.908,"c:tod":-6.908,"c:odo":-6.908,"c:do ":-6.908,"c:o c":-6.908,"w:esoera":-8.285,"c:soe":-8.285,"c:oer":-8.285,"w:esoo":-8.285,"c:soo":-8.285,"c:oo ":-8.285,"w:ezo":-8.285,"c:ezo":-8.285,"c:zo ":-8.285,"c:u g":-6.591,"w:hablamos":-8.285,"c:s h":-6.908,"c:hab":-6.908,"c:abl":-6.737,"c:bla":-7.115,"c:lam":-7.115,"c:amo":-6.908,"c:s l":-6.737,"w:hablmos":-8.285,"c:blm":-7.731,"c:lmo":-8.285,"w:hablmaos":-8.285,"c:lma":-8.285,"c:mao":-8.285,"c:aos":-8.285,"w:hablaamos":-8.285,"c:laa":-8.285,"c:aam":-8.285,"w:havlamos":-8.285,"c:hav":-8.285,"c:avl":-8.285,"c:vla":-8.285,"w:hablamoz":-8.285,"c:z h":-8.285,"c:z l":-8.285,"w:ablamos":-8.285,"c:s a":-8.285,"c: ab":-8.285,"w:cierro":-7.115,"w:por":-6.737,"w:hoy":-7.115,"b:cierro_por":-7.115,"b:por_hoy":-7.115,"c: ci":-6.908,"c:cie":-6.908,"c:ier":-6.737,"c:err":-6.908,"c:rro":-6.908,"c:o p":-6.737,"c: po":-6.737,"c:por":-6.737,"c:or ":-6.737,"c:r h":-6.908,"c: ho":-6.908,"c:hoy":-7.115,"w:ciero":-8.285,"c:ero":-8.285,"w:sierro":-8.285,"c: si":-8.285,"c:sie":-8.285,"w:holl":-8.285,"c:hol":-8.285,"c:r o":-8.285,"w:manana":-7.377,"c:a m":-6.737,"c: ma":-6.737,"c:man":-6.737,"c:ana":-6.463,"c:nan":-7.377,"c:na ":-6.908,"w:manna":-8.285,"c:ann":-7.731,"c:nna":-7.731,"w:mannaa":-8.285,"c:naa":-7.731,"c:aa ":-8.285,"w:manaana":-8.285,"c:aan":-8.285,"w:entrenar":-7.115,"b:listo_me":-6.737,"b:voy_a":-6.908,"b:a_entrenar":-7.115,"c:o m":-6.591,"c:y a":-6.737,"c: a ":-6.591,"c: en":-6.591,"c:ent":-6.591,"c:ntr":-6.591,"c:tre":-6.908,"c:ren":-7.115,"c:ena":-6.908,"c:nar":-6.737,"c:ar ":-6.591,"w:entrnar":-8.285,"c:trn":-7.731,"c:rna":-8.285,"w:entrnear":-8.285,"c:rne":-8.285,"c:nea":-8.285,"c:ear":-8.285,"w:entreenar":-8.285,"c:ree":-8.285,"c:een":-8.285,"c:l a":-8.285,"w:vale":-6.908,"c: va":-6.908,"c:val":-6.908,"c:ale":-6.737,"c:e a":-6.737,"w:bale":-8.285,"c: ba":-8.285,"c:bal":-8.285}},"agradecer":{"logPrior":-3.309,"logDefault":-9.799,"pesos":{"w:gracias":-5.184,"c: gr":-4.027,"c:gra":-3.934,"c:rac":-4.388,"c:aci":-4.717,"c:cia":-4.616,"c:ias":-4.35,"c:as ":-4.01,"w:graias":-6.085,"c:rai":-5.404,"c:aia":-6.085,"w:graicas":-6.235,"c:aic":-6.235,"c:ica":-5.895,"c:cas":-5.955,"w:graccias":-6.235,"c:acc":-6.158,"c:cci":-6.158,"w:graciaz":-6.018,"c:iaz":-5.895,"c:az ":-5.736,"w:grasias":-5.839,"c:ras":-5.736,"c:asi":-5.786,"c:sia":-5.736,"w:graisas":-7.895,"c:ais":-7.895,"c:isa":-7.895,"c:sas":-7.54,"w:grassias":-7.895,"c:ass":-7.279,"c:ssi":-7.895,"w:graziaz":-7.895,"c:raz":-7.895,"c:azi":-7.895,"c:zia":-7.895,"w:muchas":-5.955,"b:muchas_gracias":-7.279,"c: mu":-4.957,"c:muc":-5.156,"c:uch":-5.304,"c:cha":-5.786,"c:has":-5.955,"c:s g":-5.786,"b:muchas_graias":-7.54,"b:muchas_graicas":-7.895,"b:muchas_graccias":-7.895,"w:muchaz":-7.54,"b:muchaz_graciaz":-7.895,"c:haz":-7.54,"c:z g":-7.54,"b:muchas_grasias":-7.54,"w:mucas":-7.54,"b:mucas_gracias":-7.895,"c:uca":-7.54,"w:mil":-6.901,"c: mi":-6.158,"c:mil":-6.235,"c:il ":-6.901,"c:l g":-6.235,"w:te":-6.32,"w:pasaste":-8.449,"c: te":-6.32,"c:te ":-5.642,"c:e p":-7.072,"c: pa":-7.072,"c:pas":-7.279,"c:asa":-7.895,"c:ast":-7.895,"c:ste":-7.54,"w:passte":-8.449,"c:sst":-8.449,"w:passate":-8.449,"c:ssa":-8.449,"c:sat":-8.449,"c:ate":-8.449,"w:pasaaste":-8.449,"c:saa":-8.449,"c:aas":-8.449,"w:pazazte":-8.449,"c:paz":-8.449,"c:aza":-8.449,"c:zaz":-8.449,"c:azt":-8.449,"c:zte":-8.449,"w:crack":-6.085,"c: cr":-5.955,"c:cra":-5.955,"c:ack":-6.085,"c:ck ":-6.085,"c:k g":-6.901,"w:cracqu":-7.895,"c:acq":-7.895,"c:cqu":-7.895,"c:qu ":-7.895,"c:u g":-8.449,"w:genial":-6.901,"c: ge":-6.901,"c:gen":-6.901,"c:eni":-6.901,"c:nia":-6.901,"c:ial":-6.901,"c:al ":-6.901,"w:perfecto":-7.54,"c: pe":-6.901,"c:per":-6.235,"c:erf":-6.901,"c:rfe":-7.279,"c:fec":-7.54,"c:ect":-7.279,"c:cto":-7.072,"c:to ":-6.901,"c:o g":-5.736,"w:perfcto":-8.449,"c:rfc":-7.895,"c:fct":-8.449,"w:perfceto":-8.449,"c:fce":-8.449,"c:cet":-8.449,"c:eto":-8.449,"w:perfeecto":-8.449,"c:fee":-8.449,"c:eec":-7.895,"w:agradezco":-7.895,"w:mucho":-6.235,"b:te_agradezco":-7.895,"c:e a":-6.901,"c: ag":-6.32,"c:agr":-6.32,"c:rad":-6.514,"c:ade":-6.901,"c:dez":-7.54,"c:ezc":-7.279,"c:zco":-7.072,"c:co ":-6.627,"c:o m":-6.085,"c:cho":-6.235,"c:ho ":-6.235,"w:agraezco":-8.449,"c:rae":-7.895,"c:aez":-8.449,"w:agraedzco":-8.449,"c:aed":-8.449,"c:edz":-8.449,"c:dzc":-8.449,"w:agraddezco":-8.449,"c:add":-8.449,"c:dde":-8.449,"w:agradesco":-8.449,"c:des":-7.895,"c:esc":-8.449,"c:sco":-8.449,"w:muco":-7.895,"c:uco":-7.895,"w:excelente":-7.895,"c: ex":-6.085,"c:exc":-7.072,"c:xce":-7.072,"c:cel":-7.54,"c:ele":-7.54,"c:len":-7.279,"c:ent":-7.072,"c:nte":-6.901,"c:e g":-6.158,"w:exceente":-8.449,"c:cee":-7.895,"c:een":-8.449,"w:exceelnte":-8.449,"c:eel":-8.449,"c:eln":-8.449,"c:lnt":-8.449,"w:excellente":-8.449,"c:ell":-8.449,"c:lle":-8.449,"w:exselente":-8.449,"c:exs":-8.449,"c:xse":-8.449,"c:sel":-8.449,"w:sirvio":-6.901,"b:me_sirvio":-6.901,"b:sirvio_mucho":-7.072,"b:mucho_gracias":-7.895,"c: me":-6.627,"c:me ":-6.627,"c:e s":-6.754,"c: si":-6.754,"c:sir":-6.754,"c:irv":-6.754,"c:rvi":-6.754,"c:vio":-6.754,"c:io ":-6.627,"w:sirbio":-8.449,"c:irb":-8.449,"c:rbi":-8.449,"c:bio":-8.449,"w:zirvio":-8.449,"c:e z":-8.449,"c: zi":-8.449,"c:zir":-8.449,"w:super":-7.072,"w:claro":-6.901,"b:super_claro":-7.072,"c: su":-7.072,"c:sup":-7.072,"c:upe":-6.901,"c:er ":-6.901,"c:r c":-6.901,"c: cl":-6.901,"c:cla":-6.901,"c:lar":-6.901,"c:aro":-6.901,"c:ro ":-6.901,"w:zuper":-8.449,"c: zu":-8.449,"c:zup":-8.449,"w:por":-6.754,"w:ayuda":-6.901,"b:gracias_por":-7.895,"b:por_la":-6.754,"b:la_ayuda":-6.901,"c:s p":-6.901,"c: po":-6.754,"c:por":-6.754,"c:or ":-6.754,"c:r l":-6.754,"c: la":-6.754,"c:la ":-6.754,"c:a a":-6.754,"c: ay":-6.901,"c:ayu":-6.901,"c:yud":-6.901,"c:uda":-6.754,"c:da ":-6.754,"c:z p":-8.449,"w:alluda":-8.449,"c: al":-8.449,"c:all":-8.449,"c:llu":-8.449,"c:lud":-8.449,"w:amigo":-6.901,"c:s a":-7.072,"c: am":-6.901,"c:ami":-6.901,"c:mig":-6.901,"c:igo":-6.901,"c:go ":-6.901,"c:z a":-8.449,"w:millon":-6.901,"b:un_millon":-6.901,"b:millon_de":-6.901,"b:de_gracias":-7.895,"c: un":-6.754,"c:un ":-6.754,"c:n m":-6.754,"c:ill":-6.901,"c:llo":-6.901,"c:lon":-6.901,"c:on ":-6.018,"c:n d":-6.754,"c: de":-6.754,"c:de ":-6.754,"w:miyon":-8.449,"c:miy":-8.449,"c:iyo":-8.449,"c:yon":-8.449,"w:muy":-6.754,"w:buena":-6.754,"w:explicacion":-7.279,"b:muy_buena":-6.901,"b:buena_explicacion":-7.54,"b:explicacion_gracias":-7.54,"c:muy":-6.754,"c:uy ":-6.754,"c:y b":-6.901,"c: bu":-6.754,"c:bue":-6.754,"c:uen":-6.627,"c:ena":-6.627,"c:na ":-6.627,"c:a e":-6.627,"c:exp":-6.627,"c:xpl":-6.627,"c:pli":-6.627,"c:lic":-6.901,"c:cac":-7.072,"c:cio":-6.754,"c:ion":-6.627,"c:n g":-6.627,"w:expliacion":-8.449,"c:lia":-7.895,"c:iac":-7.895,"w:expliaccion":-8.449,"w:expliccacion":-8.449,"c:icc":-8.449,"c:cca":-8.449,"w:vuena":-8.449,"c:y v":-8.449,"c: vu":-8.449,"c:vue":-8.449,"w:explicasion":-8.449,"c:sio":-8.449,"w:mull":-8.449,"c:mul":-8.449,"c:ull":-8.449,"c:ll ":-8.449,"c:l b":-8.449,"b:que_crack":-6.754,"b:crack_muchas":-6.901,"c: qu":-6.627,"c:que":-6.627,"c:ue ":-6.627,"c:e c":-6.514,"c:k m":-6.627,"w:ke":-8.449,"c: ke":-8.449,"c:ke ":-8.449,"c:u m":-8.449,"w:agradecido":-8.449,"c:dec":-8.449,"c:eci":-7.895,"c:cid":-7.54,"c:ido":-7.072,"c:do ":-7.072,"w:agradcido":-8.449,"c:adc":-7.895,"c:dci":-8.449,"w:agradceido":-8.449,"c:dce":-8.449,"c:cei":-8.449,"c:eid":-8.449,"w:agradeecido":-8.449,"c:dee":-8.449,"w:agradesido":-8.449,"c:esi":-8.449,"c:sid":-8.449,"w:totales":-7.072,"c:s t":-7.072,"c: to":-6.901,"c:tot":-6.901,"c:ota":-6.901,"c:tal":-6.901,"c:ale":-6.901,"c:les":-7.072,"c:es ":-7.072,"w:totalez":-8.449,"c:z t":-8.449,"c:lez":-8.449,"c:ez ":-8.449}},"crear_rutina":{"logPrior":-2.93,"logDefault":-10.259,"pesos":{"w:quiero":-5.764,"w:rutina":-4.751,"b:quiero_una":-7.087,"b:una_rutina":-5.589,"c: qu":-5.29,"c:qui":-5.562,"c:uie":-5.702,"c:ier":-5.351,"c:ero":-5.06,"c:ro ":-5.029,"c:o u":-5.644,"c: un":-4.956,"c:una":-5.373,"c:na ":-4.189,"c:a r":-5.06,"c: ru":-4.62,"c:rut":-4.62,"c:uti":-4.705,"c:tin":-4.751,"c:ina":-4.705,"w:quiro":-8.355,"c:uir":-7.739,"c:iro":-8.355,"w:quireo":-8.355,"c:ire":-8.355,"c:reo":-8.355,"c:eo ":-8.355,"w:quieero":-8.355,"c:iee":-8.355,"c:eer":-7.739,"w:kiero":-6.415,"b:kiero_una":-7.361,"c: ki":-6.415,"c:kie":-6.415,"w:armame":-8.909,"c: ar":-6.545,"c:arm":-6.299,"c:rma":-6.355,"c:mam":-8.909,"c:ame":-6.299,"c:me ":-5.195,"c:e u":-5.976,"w:armme":-8.909,"c:rmm":-8.355,"c:mme":-8.909,"w:armmae":-8.909,"c:mma":-8.909,"c:mae":-8.909,"c:ae ":-8.909,"w:armaame":-8.909,"c:maa":-8.909,"c:aam":-7.739,"w:hazme":-7.532,"w:plan":-6.058,"b:un_plan":-6.299,"c: ha":-6.102,"c:haz":-7.361,"c:azm":-7.214,"c:zme":-7.087,"c:un ":-6.016,"c:n p":-6.016,"c: pl":-5.864,"c:pla":-5.864,"c:lan":-5.864,"c:an ":-6.058,"w:hame":-8.909,"c:ham":-8.355,"w:hamze":-8.909,"c:amz":-8.909,"c:mze":-8.909,"c:ze ":-7.739,"w:hazzme":-8.909,"c:azz":-8.909,"c:zzm":-8.909,"w:hasme":-8.355,"c:has":-8.355,"c:asm":-8.355,"c:sme":-8.355,"w:azme":-8.355,"c: az":-8.355,"w:necesito":-7.361,"w:entrenamiento":-7.214,"b:necesito_un":-7.532,"b:plan_de":-6.355,"b:de_entrenamiento":-7.214,"c: ne":-6.299,"c:nec":-6.478,"c:ece":-6.478,"c:ces":-7.087,"c:esi":-6.974,"c:sit":-6.78,"c:ito":-6.415,"c:to ":-5.672,"c:n d":-6.355,"c: de":-5.373,"c:de ":-5.109,"c:e e":-5.644,"c: en":-5.251,"c:ent":-5.29,"c:ntr":-5.672,"c:tre":-5.864,"c:ren":-5.976,"c:ena":-6.016,"c:nam":-7.214,"c:ami":-6.695,"c:mie":-6.618,"c:ien":-6.415,"c:nto":-6.415,"w:entrenmiento":-8,"b:de_entrenmiento":-8,"c:enm":-7.361,"c:nmi":-8,"w:entrenmaiento":-8,"b:de_entrenmaiento":-8,"c:nma":-8,"c:mai":-8,"c:aie":-8,"w:entrenaamiento":-8,"b:de_entrenaamiento":-8,"c:naa":-7.361,"w:necezito":-8,"b:necezito_un":-8.355,"c:cez":-8,"c:ezi":-8,"c:zit":-8,"w:nesesito":-8,"b:nesesito_un":-8.355,"c:nes":-8,"c:ese":-8,"c:ses":-8,"w:puedes":-7.532,"w:crear":-7.532,"b:crear_una":-7.532,"c: me":-6.478,"c:e p":-5.976,"c: pu":-6.872,"c:pue":-6.872,"c:ued":-7.087,"c:ede":-7.214,"c:des":-7.361,"c:es ":-7.214,"c:s c":-7.739,"c: cr":-6.872,"c:cre":-6.872,"c:rea":-6.872,"c:ear":-6.78,"c:ar ":-4.941,"c:r u":-7.532,"w:puees":-8.909,"c:uee":-8.355,"c:ees":-8.909,"w:pueeds":-8.909,"c:eed":-8.909,"c:eds":-8.909,"c:ds ":-8.909,"w:pueddes":-8.909,"c:edd":-8.909,"c:dde":-8.909,"w:puedez":-8.355,"c:dez":-8.355,"c:ez ":-8.355,"c:z c":-8.909,"w:entrenar":-6.974,"w:pero":-7.361,"w:no":-6.196,"w:como":-6.695,"b:quiero_entrenar":-8,"b:entrenar_pero":-8,"b:pero_no":-7.361,"b:no_se":-6.355,"b:se_como":-7.532,"c:o e":-6.246,"c:nar":-6.299,"c:r p":-6.78,"c: pe":-6.246,"c:per":-6.618,"c:o n":-6.545,"c: no":-6.196,"c:no ":-6.196,"c:o s":-6.148,"c: se":-5.764,"c:se ":-6.355,"c:e c":-6.618,"c: co":-6.695,"c:com":-6.695,"c:omo":-6.695,"c:mo ":-6.695,"w:entrnar":-8,"c:trn":-7.361,"c:rna":-8,"w:entrnear":-8,"c:rne":-8,"c:nea":-8,"w:entreenar":-8,"c:ree":-8,"c:een":-8,"w:ze":-8,"b:no_ze":-8,"c:o z":-7.739,"c: ze":-7.361,"b:kiero_entrenar":-8,"w:ayudame":-7.739,"w:planificar":-8.355,"b:ayudame_a":-7.739,"b:a_planificar":-8.355,"c: ay":-7.739,"c:ayu":-7.739,"c:yud":-7.739,"c:uda":-7.532,"c:dam":-6.872,"c:e a":-6.78,"c: a ":-5.864,"c:a p":-5.417,"c:ani":-7.087,"c:nif":-8,"c:ifi":-8.355,"c:fic":-8,"c:ica":-7.739,"c:car":-7.532,"w:planiicar":-8.909,"c:nii":-8.355,"c:iic":-8.909,"w:planiifcar":-8.909,"c:iif":-8.909,"c:ifc":-8.909,"c:fca":-8.909,"w:planifficar":-8.909,"c:iff":-8.909,"c:ffi":-8.909,"w:alludame":-8.909,"c: al":-8.909,"c:all":-8.909,"c:llu":-8.909,"c:lud":-8.909,"w:para":-5.938,"w:masa":-7.739,"w:muscular":-8.909,"b:rutina_para":-6.299,"b:para_masa":-7.739,"c: pa":-5.938,"c:par":-5.9,"c:ara":-5.938,"c:ra ":-5.9,"c:a m":-6.478,"c: ma":-7.532,"c:mas":-7.087,"c:asa":-6.355,"c:sa ":-6.246,"c: mu":-7.532,"c:mus":-7.739,"c:usc":-7.739,"c:scu":-8.355,"c:cul":-8.355,"c:ula":-8,"c:lar":-7.739,"w:musclar":-8.909,"c:scl":-8.355,"c:cla":-8.909,"w:muscluar":-8.909,"c:clu":-8.909,"c:lua":-8.909,"c:uar":-8.909,"w:muscuular":-8.909,"c:cuu":-8.909,"c:uul":-8.909,"w:maza":-8.909,"w:muzcular":-8.909,"c:maz":-8.355,"c:aza":-7.739,"c:za ":-6.695,"c:muz":-8.909,"c:uzc":-8.909,"c:zcu":-8.909,"w:empezar":-6.695,"w:gym":-7.361,"b:quiero_empezar":-8.355,"b:empezar_en":-8,"b:en_el":-7.214,"b:el_gym":-7.361,"c: em":-5.83,"c:emp":-5.83,"c:mpe":-6.246,"c:pez":-6.545,"c:eza":-6.415,"c:zar":-6.415,"c:r e":-6.618,"c:en ":-6.299,"c:n e":-6.618,"c: el":-7.214,"c:el ":-7.214,"c:l g":-7.214,"c: gy":-7.361,"c:gym":-7.361,"c:ym ":-7.361,"w:empzar":-8.355,"c:mpz":-7.739,"c:pza":-8.355,"w:empzear":-8.355,"c:pze":-8.355,"c:zea":-8.355,"w:empeezar":-8.355,"c:pee":-8.355,"c:eez":-8.355,"w:empesar":-8,"c:pes":-7.087,"c:esa":-7.087,"c:sar":-8,"w:gllm":-8.909,"c: gl":-8.909,"c:gll":-8.909,"c:llm":-8.909,"c:lm ":-8.909,"w:arma":-7.532,"w:semana":-6.974,"b:arma_mi":-7.532,"b:mi_semana":-6.974,"b:semana_de":-7.739,"c:ma ":-6.415,"c: mi":-6.102,"c:mi ":-6.102,"c:i s":-6.974,"c:sem":-6.618,"c:ema":-6.415,"c:man":-6.415,"c:ana":-6.415,"c:a d":-6.148,"w:zemana":-8.355,"b:mi_zemana":-8.355,"c:i z":-8.355,"c:zem":-8,"w:rutna":-7.739,"b:una_rutna":-8,"c:utn":-7.087,"c:tna":-7.739,"w:rutnia":-7.739,"b:una_rutnia":-8,"c:tni":-7.739,"c:nia":-7.739,"c:ia ":-7.739,"w:rutiina":-7.739,"b:una_rutiina":-8,"c:tii":-7.739,"c:iin":-7.739,"w:dias":-6.545,"b:para_4":-7.361,"b:4_dias":-6.872,"c:o r":-7.361,"c:a 4":-6.695,"c: 4 ":-6.695,"c:4 d":-6.695,"c: di":-6.102,"c:dia":-6.355,"c:ias":-6.545,"c:as ":-6.058,"w:neceito":-8.355,"c:cei":-7.739,"c:eit":-8.355,"w:neceisto":-8.355,"c:eis":-8.355,"c:ist":-8.355,"c:sto":-8.355,"w:necessito":-8.355,"c:ess":-8.355,"c:ssi":-8.355,"w:diaz":-8,"b:4_diaz":-8.355,"c:iaz":-8,"c:az ":-7.532,"w:fuerza":-7.361,"b:quiero_un":-8.355,"b:de_fuerza":-7.532,"c:e f":-6.695,"c: fu":-6.355,"c:fue":-6.355,"c:uer":-6.478,"c:erz":-7.214,"c:rza":-7.214,"w:fuersa":-8.355,"c:ers":-7.087,"c:rsa":-8.355,"w:porfa":-7.361,"b:hazme_la":-7.739,"b:la_rutina":-6.545,"b:rutina_porfa":-8,"c:e l":-7.361,"c: la":-6.355,"c:la ":-6.355,"c: po":-5.764,"c:por":-6.196,"c:orf":-7.361,"c:rfa":-7.361,"c:fa ":-7.361,"w:organizo":-8.355,"b:como_organizo":-8.355,"b:organizo_mi":-8.355,"c:o o":-7.361,"c: or":-7.361,"c:org":-7.361,"c:rga":-7.361,"c:gan":-7.739,"c:niz":-8,"c:izo":-7.532,"c:zo ":-6.695,"c:o m":-7.361,"w:orgaizo":-8.909,"c:gai":-8.355,"c:aiz":-8.355,"w:orgainzo":-8.909,"c:ain":-8.909,"c:inz":-8.909,"c:nzo":-8.909,"w:organnizo":-8.909,"c:ann":-8.909,"c:nni":-8.909,"w:organiso":-8.909,"c:nis":-8.909,"c:iso":-8.909,"c:so ":-8.355,"w:ponerme":-7.532,"w:fuerte":-7.361,"w:hago":-6.695,"b:quiero_ponerme":-8,"b:ponerme_fuerte":-8,"b:fuerte_que":-7.532,"b:que_hago":-7.739,"c:o p":-6.78,"c:pon":-6.78,"c:one":-7.214,"c:ner":-7.532,"c:erm":-7.214,"c:rme":-6.545,"c:ert":-7.361,"c:rte":-7.361,"c:te ":-6.78,"c:e q":-7.532,"c:que":-6.695,"c:ue ":-6.695,"c:e h":-7.532,"c:hag":-6.695,"c:ago":-6.545,"c:go ":-6.545,"w:ponrme":-8.355,"b:quiero_ponrme":-8.355,"c:onr":-7.739,"c:nrm":-8,"w:ponreme":-8.355,"b:quiero_ponreme":-8.355,"c:nre":-8.355,"c:rem":-8.355,"c:eme":-8.355,"w:poneerme":-8.355,"b:quiero_poneerme":-8.355,"c:nee":-8.355,"w:ago":-8.355,"c: ag":-8.355,"w:ke":-8.355,"b:kiero_ponerme":-8.355,"c:e k":-8.909,"c: ke":-8.355,"c:ke ":-8.355,"w:armas":-7.739,"w:casa":-7.087,"b:me_armas":-7.739,"b:armas_una":-7.739,"b:para_casa":-7.739,"c:s u":-7.739,"c:a c":-6.872,"c: ca":-6.102,"c:cas":-7.087,"w:armaz":-8.909,"w:caza":-8.355,"c:z u":-8.909,"c:caz":-8.355,"w:creame":-7.532,"w:gimnasio":-8,"b:creame_una":-7.532,"b:rutina_de":-7.214,"c:eam":-7.532,"c:e g":-7.532,"c: gi":-6.78,"c:gim":-6.78,"c:imn":-6.78,"c:mna":-7.214,"c:nas":-8,"c:asi":-7.532,"c:sio":-7.214,"c:io ":-6.78,"w:gimnsio":-8.355,"c:mns":-7.739,"c:nsi":-8,"w:gimnsaio":-8.355,"c:nsa":-8.355,"c:sai":-8.355,"c:aio":-8.355,"w:gimnaasio":-8.355,"c:aas":-8.355,"w:gimnazio":-8.355,"c:naz":-8.355,"c:azi":-8.355,"c:zio":-8.355,"w:personalizada":-8.355,"b:rutina_personalizada":-8.355,"c:rso":-7.361,"c:son":-7.361,"c:ona":-7.532,"c:nal":-6.974,"c:ali":-7.532,"c:liz":-7.532,"c:iza":-7.361,"c:zad":-7.361,"c:ada":-6.695,"c:da ":-7.214,"w:personlizada":-8.909,"c:onl":-8.355,"c:nli":-8.909,"w:personlaizada":-8.909,"c:nla":-8.909,"c:lai":-8.909,"w:personaalizada":-8.909,"c:aal":-8.909,"w:perzonalizada":-8.909,"c:rzo":-8.909,"c:zon":-8.909,"w:personalisada":-8.909,"c:lis":-8.909,"c:isa":-8.909,"c:sad":-8.909,"w:dame":-7.532,"b:dame_una":-7.532,"b:de_3":-7.532,"b:3_dias":-7.739,"c: da":-7.532,"c:e 3":-7.532,"c: 3 ":-7.532,"c:3 d":-7.532,"w:programa":-7.361,"w:pesas":-7.532,"b:un_programa":-7.361,"b:programa_de":-7.361,"b:de_pesas":-7.532,"c: pr":-6.78,"c:pro":-7.361,"c:rog":-7.361,"c:ogr":-7.361,"c:gra":-7.361,"c:ram":-7.361,"c:ama":-7.361,"c:sas":-7.532,"w:pezaz":-8.909,"c:zaz":-8.909,"w:disenarme":-8.909,"c:s d":-7.739,"c:dis":-7.739,"c:ise":-7.739,"c:sen":-8.355,"w:disearme":-8.909,"c:sea":-8.355,"w:diseanrme":-8.909,"c:ean":-8.909,"c:anr":-8.909,"w:disennarme":-8.909,"c:enn":-8.909,"c:nna":-8.909,"w:dizenarme":-8.909,"c:z d":-8.909,"c:diz":-8.909,"c:ize":-8.909,"c:zen":-8.909,"w:principiante":-8.909,"c:pri":-7.532,"c:rin":-7.532,"c:inc":-7.739,"c:nci":-7.739,"c:cip":-8.355,"c:ipi":-8.355,"c:pia":-8,"c:ian":-7.739,"c:ant":-7.532,"c:nte":-7.532,"w:princiiante":-8.909,"c:cii":-8.355,"c:iia":-8.909,"w:princiipante":-8.909,"c:iip":-8.909,"c:ipa":-8.909,"c:pan":-8.909,"w:princippiante":-8.909,"c:ipp":-8.909,"c:ppi":-8.909,"w:prinsipiante":-8.909,"c:ins":-8.909,"c:sip":-8.909,"w:semanal":-7.739,"c:al ":-7.532,"w:zemanal":-8.909,"w:soy":-7.361,"w:nuevo":-7.214,"w:por":-6.545,"w:donde":-6.545,"b:soy_nuevo":-7.532,"b:nuevo_no":-7.214,"b:se_por":-6.695,"b:por_donde":-6.545,"b:donde_empezar":-6.974,"c: so":-7.214,"c:soy":-7.361,"c:oy ":-7.214,"c:y n":-7.214,"c: nu":-7.087,"c:nue":-7.087,"c:uev":-7.214,"c:evo":-7.214,"c:vo ":-7.214,"c:or ":-6.246,"c:r d":-6.545,"c: do":-6.545,"c:don":-6.545,"c:ond":-6.545,"c:nde":-6.545,"w:nuebo":-8.909,"c:ueb":-8.909,"c:ebo":-8.909,"c:bo ":-8.909,"w:zoy":-8.909,"b:ze_por":-8.355,"c: zo":-8.909,"c:zoy":-8.909,"b:donde_empesar":-8.355,"w:soll":-8.909,"c:sol":-8.909,"c:oll":-8.909,"c:ll ":-8.909,"c:l n":-8.909,"b:empezar_a":-7.532,"b:a_entrenar":-8,"c:r a":-7.361,"c:a e":-7.361,"w:forma":-7.532,"b:ponerme_en":-8.355,"b:en_forma":-7.532,"c:n f":-7.532,"c: fo":-7.532,"c:for":-7.532,"c:orm":-7.532,"w:empiezo":-7.739,"w:cero":-7.214,"b:empiezo_de":-7.739,"b:de_cero":-7.214,"b:cero_que":-7.361,"b:que_rutina":-7.214,"b:rutina_hago":-7.214,"c:mpi":-7.361,"c:pie":-7.532,"c:iez":-7.532,"c:ezo":-7.361,"c:o d":-7.087,"c: ce":-7.214,"c:cer":-7.214,"c:o q":-7.214,"c:e r":-7.087,"c:a h":-7.214,"w:empezo":-8.909,"w:empeizo":-8.909,"c:pei":-8.909,"c:eiz":-8.909,"w:empiiezo":-8.909,"c:pii":-8.909,"c:iie":-8.909,"w:empieso":-8.909,"c:ies":-8.909,"c:eso":-8.909,"w:sero":-8.909,"c:e s":-8.909,"c:ser":-8.909,"c:a a":-6.299,"c:o k":-8.909,"w:kasa":-7.739,"w:sin":-7.532,"w:ekipo":-7.532,"b:entrenar_en":-8,"b:en_kasa":-7.739,"b:kasa_sin":-7.739,"b:sin_ekipo":-7.739,"c:n k":-7.532,"c: ka":-7.532,"c:kas":-7.739,"c:a s":-7.532,"c: si":-7.532,"c:sin":-7.532,"c:in ":-7.361,"c: ek":-7.532,"c:eki":-7.532,"c:kip":-7.532,"c:ipo":-7.361,"c:po ":-7.361,"w:kaza":-8.909,"w:zin":-8.909,"c:kaz":-8.909,"c:a z":-8.909,"c: zi":-8.909,"c:zin":-8.909,"w:quasa":-8.909,"w:equipo":-8.909,"c:n q":-8.909,"c:qua":-8.909,"c:uas":-8.909,"c: eq":-8.909,"c:equ":-8.909,"c:uip":-8.909,"w:adaptar":-8.355,"b:adaptar_mi":-8.355,"b:mi_rutina":-6.78,"b:rutina_a":-6.355,"b:a_casa":-7.739,"c: ad":-7.532,"c:dap":-8,"c:apt":-8.355,"c:pta":-8,"c:tar":-7.739,"c:r m":-6.78,"c:i r":-6.78,"w:adatar":-8.909,"c:dat":-8.355,"c:ata":-8.909,"w:adatpar":-8.909,"c:atp":-8.909,"c:tpa":-8.909,"w:adapptar":-8.909,"c:app":-8.909,"c:ppt":-8.909,"w:cambiar":-7.214,"b:cambiar_la":-7.532,"b:a_gimnasio":-8.355,"c:cam":-6.695,"c:amb":-7.087,"c:mbi":-7.214,"c:bia":-7.087,"c:iar":-6.78,"c:r l":-7.361,"c:a g":-7.361,"w:camviar":-8.355,"c:amv":-8.355,"c:mvi":-8.355,"c:via":-8.355,"b:cambiar_mi":-8.355,"b:a_4":-7.361,"w:camiar":-8.909,"c:mia":-8.909,"w:camibar":-8.909,"c:mib":-8.909,"c:iba":-8.909,"c:bar":-8.909,"w:cambbiar":-8.909,"c:mbb":-8.909,"c:bbi":-8.909,"w:mejor":-7.532,"b:mejor_para":-7.532,"c:mej":-7.532,"c:ejo":-7.532,"c:jor":-7.532,"c:a f":-7.532,"c:a l":-7.532,"w:fueza":-8.909,"c:uez":-8.355,"w:fuezra":-8.909,"c:ezr":-8.909,"c:zra":-8.909,"w:fuerrza":-8.909,"c:err":-8.909,"c:rrz":-8.909}},"cuantas_series":{"logPrior":-3.15,"logDefault":-10.184,"pesos":{"w:cuantas":-5.755,"w:series":-4.62,"w:pecho":-6.798,"w:hago":-6.028,"b:cuantas_series":-5.755,"b:series_de":-5.569,"b:de_pecho":-6.798,"b:pecho_hago":-7.457,"c: cu":-4.468,"c:cua":-4.516,"c:uan":-4.748,"c:ant":-4.867,"c:nta":-5.051,"c:tas":-5.103,"c:as ":-4.598,"c:s s":-4.665,"c: se":-4.205,"c:ser":-4.546,"c:eri":-4.404,"c:rie":-4.422,"c:ies":-4.598,"c:es ":-4.344,"c:s d":-5.412,"c: de":-4.925,"c:de ":-4.925,"c:e p":-6.281,"c: pe":-6.621,"c:pec":-6.621,"c:ech":-6.798,"c:cho":-6.34,"c:ho ":-6.34,"c:o h":-7.457,"c: ha":-6.028,"c:hag":-6.028,"c:ago":-5.863,"c:go ":-5.342,"w:cuatas":-6.899,"b:cuatas_series":-6.899,"c:uat":-6.121,"c:ata":-6.798,"w:cuatnas":-6.899,"b:cuatnas_series":-6.899,"c:atn":-6.705,"c:tna":-6.798,"c:nas":-6.798,"w:cuanntas":-6.899,"b:cuanntas_series":-6.899,"c:ann":-6.543,"c:nnt":-6.798,"w:cuantaz":-6.705,"w:zeriez":-6.121,"b:cuantaz_zeriez":-6.705,"b:zeriez_de":-7.14,"c:taz":-6.543,"c:az ":-6.225,"c:z z":-6.281,"c: ze":-5.79,"c:zer":-6.121,"c:iez":-6.121,"c:ez ":-5.902,"c:z d":-7.012,"w:peco":-8.28,"w:ago":-7.664,"b:de_peco":-8.28,"c:eco":-8.28,"c:co ":-6.403,"c:o a":-7.012,"c: ag":-7.664,"w:por":-6.028,"w:semana":-6.403,"b:series_por":-6.543,"b:por_semana":-6.899,"c:s p":-5.902,"c: po":-5.826,"c:por":-6.028,"c:or ":-6.028,"c:r s":-6.471,"c:sem":-5.541,"c:ema":-5.365,"c:man":-5.514,"c:ana":-5.598,"c:na ":-5.598,"w:zemana":-7.926,"b:zeriez_por":-7.926,"b:por_zemana":-8.28,"c:z p":-7.286,"c:r z":-7.926,"c:zem":-7.14,"w:cuanto":-5.826,"w:volumen":-6.028,"w:necesito":-7.14,"b:cuanto_volumen":-6.471,"c:nto":-5.826,"c:to ":-5.412,"c:o v":-5.984,"c: vo":-5.79,"c:vol":-5.79,"c:olu":-5.755,"c:lum":-5.826,"c:ume":-5.598,"c:men":-5.689,"c:en ":-5.342,"c:n n":-7.14,"c: ne":-6.471,"c:nec":-6.621,"c:ece":-6.281,"c:ces":-7.012,"c:esi":-6.471,"c:sit":-6.798,"c:ito":-6.543,"w:neceito":-8.834,"c:cei":-8.28,"c:eit":-8.834,"w:neceisto":-8.834,"c:eis":-7.926,"c:ist":-8.834,"c:sto":-8.834,"w:necessito":-8.834,"c:ess":-8.834,"c:ssi":-8.834,"w:bolumen":-7.457,"b:cuanto_bolumen":-7.926,"c:o b":-7.664,"c: bo":-7.457,"c:bol":-7.457,"w:necezito":-8.28,"c:cez":-8.28,"c:ezi":-7.926,"c:zit":-8.28,"w:nesesito":-8.28,"c:nes":-8.28,"c:ese":-7.926,"c:ses":-7.14,"w:para":-6.028,"w:espalda":-6.798,"b:series_para":-7.664,"c: pa":-6.028,"c:par":-6.028,"c:ara":-6.028,"c:ra ":-6.028,"c:a e":-7.457,"c: es":-5.984,"c:esp":-6.543,"c:spa":-6.705,"c:pal":-6.543,"c:ald":-6.471,"c:lda":-6.403,"c:da ":-6.34,"w:esplda":-8.834,"c:spl":-8.28,"c:pld":-8.834,"w:esplada":-8.834,"c:pla":-8.834,"c:lad":-8.834,"c:ada":-8.834,"w:espaalda":-8.834,"c:paa":-8.834,"c:aal":-7.664,"w:ezpalda":-7.926,"c: ez":-7.457,"c:ezp":-7.926,"c:zpa":-7.926,"w:pierna":-7.457,"b:de_pierna":-7.457,"c: pi":-7.457,"c:pie":-7.457,"c:ier":-7.457,"c:ern":-7.457,"c:rna":-7.457,"w:poco":-7.457,"w:10":-7.457,"b:es_poco":-7.664,"b:poco_10":-7.457,"c:poc":-7.457,"c:oco":-7.457,"c:o 1":-7.457,"c: 10":-7.457,"c:10 ":-7.457,"c:0 s":-6.899,"w:seres":-8.28,"c:ere":-7.664,"c:res":-7.664,"w:sereis":-8.28,"c:rei":-8.28,"c:is ":-8.28,"w:seriies":-8.28,"c:rii":-7.926,"c:iie":-8.28,"w:ez":-8.28,"c:0 z":-8.28,"w:crecer":-7.457,"b:volumen_para":-8.28,"b:para_crecer":-7.457,"c:n p":-7.286,"c:a c":-7.286,"c: cr":-6.543,"c:cre":-6.543,"c:rec":-7.14,"c:cer":-7.457,"c:er ":-7.286,"w:volmen":-8.28,"c:olm":-7.664,"c:lme":-8.28,"w:volmuen":-8.28,"c:lmu":-8.28,"c:mue":-8.28,"c:uen":-7.14,"w:voluumen":-8.28,"c:luu":-8.28,"c:uum":-8.28,"w:creser":-8.834,"w:faltan":-8.28,"b:me_faltan":-8.28,"c: me":-7.457,"c:me ":-7.457,"c:e f":-7.457,"c: fa":-7.457,"c:fal":-7.457,"c:alt":-7.926,"c:lta":-8.28,"c:tan":-7.012,"c:an ":-6.899,"c:n s":-6.798,"w:falan":-8.834,"c:ala":-8.28,"c:lan":-8.834,"w:falatn":-8.834,"c:lat":-8.834,"c:tn ":-8.834,"w:falttan":-8.834,"c:ltt":-8.834,"c:tta":-8.834,"c:n z":-8.28,"w:semanales":-7.286,"w:biceps":-7.664,"b:series_semanales":-7.286,"b:semanales_de":-7.926,"b:de_biceps":-7.664,"c:nal":-6.172,"c:ale":-6.403,"c:les":-6.403,"c:e b":-7.286,"c: bi":-7.286,"c:bic":-7.457,"c:ice":-6.403,"c:cep":-6.34,"c:eps":-6.281,"c:ps ":-6.281,"w:semaales":-7.926,"b:series_semaales":-7.926,"c:maa":-7.286,"w:semaanles":-7.926,"b:series_semaanles":-7.926,"c:aan":-7.926,"c:anl":-7.926,"c:nle":-7.926,"w:semannales":-7.926,"b:series_semannales":-7.926,"c:nna":-7.926,"w:viceps":-8.834,"c:e v":-8.834,"c: vi":-8.834,"c:vic":-8.834,"w:zemanalez":-7.926,"w:bicepz":-8.834,"b:zeriez_zemanalez":-7.926,"c:lez":-7.926,"c:epz":-7.926,"c:pz ":-7.926,"w:biseps":-8.834,"c:bis":-8.834,"c:ise":-7.926,"c:sep":-7.926,"w:numero":-7.457,"w:musculo":-8.834,"b:numero_de":-7.457,"b:de_series":-7.664,"c: nu":-7.457,"c:num":-7.457,"c:mer":-7.457,"c:ero":-7.457,"c:ro ":-6.172,"c:o d":-7.457,"c:e s":-7.664,"c:r m":-7.457,"c: mu":-6.225,"c:mus":-7.664,"c:usc":-8.28,"c:scu":-8.834,"c:cul":-7.926,"c:ulo":-7.664,"c:lo ":-7.457,"w:musulo":-8.834,"c:usu":-8.28,"c:sul":-8.834,"w:musuclo":-8.834,"c:suc":-8.834,"c:ucl":-8.834,"c:clo":-8.834,"w:muscculo":-8.834,"c:scc":-8.834,"c:ccu":-8.834,"w:muzculo":-8.834,"c:e z":-8.834,"c:muz":-8.834,"c:uzc":-8.834,"c:zcu":-8.834,"w:quantas":-8.28,"b:quantas_series":-8.28,"b:series_hago":-7.457,"c: qu":-7.286,"c:qua":-7.286,"c:s h":-7.457,"w:quatas":-8.834,"w:quatnas":-8.834,"w:quanntas":-8.834,"w:quantaz":-8.834,"c:z h":-8.834,"c:s a":-8.834,"w:kantas":-8.834,"c: ka":-8.834,"c:kan":-8.834,"w:mucho":-7.286,"b:cuanto_es":-7.286,"b:es_mucho":-7.457,"b:mucho_volumen":-8.28,"c:o e":-6.225,"c:s m":-7.286,"c:muc":-6.543,"c:uch":-6.705,"c:z m":-8.834,"w:muco":-8.834,"c:uco":-8.834,"w:hombro":-6.798,"b:de_hombro":-6.798,"b:hombro_a":-7.457,"b:a_la":-7.14,"b:la_semana":-7.286,"c:e h":-6.621,"c: ho":-6.621,"c:hom":-6.621,"c:omb":-6.621,"c:mbr":-6.621,"c:bro":-6.621,"c: a ":-7.14,"c:a l":-7.14,"c: la":-6.621,"c:la ":-7.14,"c:a s":-7.286,"w:homvro":-8.28,"b:de_homvro":-8.28,"c:omv":-8.28,"c:mvr":-8.28,"c:vro":-8.28,"c:a z":-8.834,"w:ombro":-8.28,"b:de_ombro":-8.28,"c:e o":-8.28,"c: om":-8.28,"w:son":-7.457,"w:muchas":-7.664,"w:20":-7.286,"b:son_muchas":-7.664,"b:muchas_20":-7.664,"b:20_series":-7.457,"c: so":-7.457,"c:son":-7.457,"c:on ":-6.621,"c:n m":-5.984,"c:cha":-7.457,"c:has":-7.664,"c:s 2":-7.457,"c: 20":-7.286,"c:20 ":-7.286,"w:zon":-8.834,"w:muchaz":-8.834,"c: zo":-8.834,"c:zon":-8.834,"c:haz":-8.834,"c:z 2":-8.834,"w:mucas":-8.834,"c:uca":-8.834,"c:cas":-8.834,"w:efectivas":-8.28,"b:series_efectivas":-8.28,"c:s e":-7.286,"c: ef":-7.14,"c:efe":-7.14,"c:fec":-7.14,"c:ect":-7.012,"c:cti":-7.664,"c:tiv":-7.664,"c:iva":-7.457,"c:vas":-7.457,"c:s n":-7.286,"w:efecivas":-8.834,"c:eci":-8.28,"c:civ":-8.834,"w:efecitvas":-8.834,"c:cit":-8.834,"c:itv":-8.834,"c:tva":-8.834,"w:efecttivas":-8.834,"c:ctt":-8.834,"c:tti":-8.834,"w:efectibas":-8.834,"c:tib":-8.834,"c:iba":-8.834,"c:bas":-8.834,"w:efectivaz":-8.834,"c:z e":-8.834,"c:vaz":-8.834,"c:z n":-8.834,"w:minimo":-7.286,"w:hipertrofia":-8.28,"b:volumen_minimo":-7.457,"b:minimo_para":-7.286,"b:para_hipertrofia":-8.28,"c: mi":-6.281,"c:min":-7.286,"c:ini":-7.286,"c:nim":-7.286,"c:imo":-7.286,"c:mo ":-7.286,"c:o p":-6.621,"c:a h":-6.798,"c: hi":-7.457,"c:hip":-7.457,"c:ipe":-7.286,"c:per":-7.286,"c:ert":-7.664,"c:rtr":-7.926,"c:tro":-7.664,"c:rof":-7.457,"c:ofi":-7.286,"c:fia":-7.286,"c:ia ":-7.286,"w:hiperrofia":-8.834,"c:err":-8.28,"c:rro":-8.834,"w:hiperrtofia":-8.834,"c:rrt":-8.834,"c:rto":-8.834,"c:tof":-8.834,"w:hiperttrofia":-8.834,"c:rtt":-8.834,"c:ttr":-8.834,"w:ipertrofia":-8.834,"c:a i":-8.834,"c: ip":-8.834,"w:sesion":-7.457,"w:triceps":-7.664,"b:por_sesion":-7.457,"b:sesion_de":-7.457,"b:de_triceps":-7.664,"c:sio":-7.457,"c:ion":-7.286,"c:n d":-7.286,"c:e t":-7.286,"c: tr":-7.286,"c:tri":-7.286,"c:ric":-7.012,"w:zezion":-8.834,"w:tricepz":-8.834,"c:zez":-8.834,"c:zio":-8.834,"w:triseps":-8.834,"c:ris":-8.28,"w:indirectas":-8.834,"w:cuentan":-7.457,"b:las_series":-7.664,"c:las":-7.664,"c:s i":-7.664,"c: in":-7.457,"c:ind":-7.457,"c:ndi":-7.457,"c:dir":-7.457,"c:ire":-7.926,"c:cta":-7.664,"c:s c":-6.798,"c:cue":-7.457,"c:ent":-7.457,"w:indirctas":-8.834,"c:irc":-8.28,"c:rct":-8.834,"w:indircetas":-8.834,"c:rce":-8.28,"c:cet":-8.834,"c:eta":-8.834,"w:indireectas":-8.834,"c:ree":-8.834,"c:eec":-8.834,"w:laz":-8.834,"w:indirectaz":-8.834,"c:laz":-8.834,"c:z i":-8.834,"c:z c":-8.28,"w:si":-7.286,"w:mas":-6.621,"w:crezco":-7.286,"b:si_hago":-7.457,"b:hago_mas":-7.457,"b:mas_series":-7.926,"b:series_crezco":-8.28,"b:crezco_mas":-7.457,"c: si":-7.286,"c:si ":-7.286,"c:i h":-7.286,"c:o m":-6.471,"c: ma":-6.471,"c:mas":-6.621,"c:rez":-7.286,"c:ezc":-7.286,"c:zco":-7.286,"w:zi":-8.834,"w:maz":-8.28,"c: zi":-8.834,"c:zi ":-8.834,"c:maz":-8.28,"w:cresco":-8.834,"c:esc":-8.834,"c:sco":-8.834,"c:i a":-8.834,"w:semanal":-7.286,"w:cuadriceps":-8.28,"b:volumen_semanal":-7.457,"b:semanal_de":-7.286,"b:de_cuadriceps":-8.28,"c:al ":-7.14,"c:l d":-7.14,"c:e c":-7.14,"c:uad":-7.14,"c:adr":-7.14,"c:dri":-7.457,"w:cuadrceps":-8.834,"c:drc":-8.28,"w:cuadrcieps":-8.834,"c:rci":-8.834,"c:cie":-8.834,"c:iep":-8.834,"w:cuadriiceps":-8.834,"c:iic":-8.834,"w:zemanal":-8.834,"w:cuadricepz":-8.834,"w:cuadriseps":-8.834,"w:gluteo":-7.457,"b:para_gluteo":-7.457,"c:a g":-7.457,"c: gl":-7.457,"c:glu":-7.457,"c:lut":-7.457,"c:ute":-7.457,"c:teo":-7.457,"c:eo ":-7.457,"b:de_espalda":-6.899,"b:espalda_hago":-7.664,"b:hago_por":-7.457,"c:e e":-6.705,"b:de_ezpalda":-8.28,"c:a a":-8.834,"w:tengo":-6.225,"w:rutina":-6.705,"b:pecho_tengo":-7.457,"b:tengo_en":-6.705,"b:en_mi":-6.705,"b:mi_rutina":-6.705,"c:o t":-6.543,"c: te":-6.225,"c:ten":-6.225,"c:eng":-6.225,"c:ngo":-6.225,"c: en":-6.705,"c:mi ":-6.705,"c:i r":-6.705,"c: ru":-6.705,"c:rut":-6.705,"c:uti":-6.705,"c:tin":-6.705,"c:ina":-6.705,"b:espalda_tengo":-7.664,"c:a t":-7.457,"b:hombro_tengo":-7.457}},"descanso":{"logPrior":-3.442,"logDefault":-10.021,"pesos":{"w:cuanto":-5.273,"w:descanso":-5.699,"w:entre":-5.202,"w:series":-5.82,"b:cuanto_descanso":-7.294,"b:descanso_entre":-6.634,"b:entre_series":-5.82,"c: cu":-4.975,"c:cua":-4.975,"c:uan":-5.032,"c:ant":-4.994,"c:nto":-4.957,"c:to ":-4.871,"c:o d":-5.052,"c: de":-4.24,"c:des":-4.776,"c:esc":-4.854,"c:sca":-5.157,"c:can":-5.052,"c:ans":-5.092,"c:nso":-5.273,"c:so ":-5.135,"c:o e":-5.351,"c: en":-4.975,"c:ent":-4.822,"c:ntr":-5.092,"c:tre":-5.092,"c:re ":-5.202,"c:e s":-5.558,"c: se":-5.179,"c:ser":-5.558,"c:eri":-5.406,"c:rie":-5.434,"c:ies":-5.778,"c:es ":-5.434,"w:descnso":-7.294,"c:scn":-6.177,"c:cns":-6.849,"w:descnaso":-7.294,"c:cna":-6.849,"c:nas":-6.736,"c:aso":-7.122,"w:descaanso":-7.294,"c:caa":-6.849,"c:aan":-6.736,"w:dezcanzo":-6.736,"w:zeriez":-7.122,"b:cuanto_dezcanzo":-8.116,"b:dezcanzo_entre":-7.762,"b:entre_zeriez":-7.122,"c:dez":-6.307,"c:ezc":-6.379,"c:zca":-6.379,"c:anz":-6.307,"c:nzo":-6.634,"c:zo ":-6.634,"c:e z":-6.976,"c: ze":-6.634,"c:zer":-6.976,"c:iez":-7.122,"c:ez ":-6.849,"w:tiempo":-6.379,"b:cuanto_tiempo":-6.542,"c:o t":-6.542,"c: ti":-6.177,"c:tie":-6.177,"c:iem":-6.307,"c:emp":-6.379,"c:mpo":-6.307,"c:po ":-6.24,"w:ejercicios":-8.671,"c:e e":-6.542,"c: ej":-7.122,"c:eje":-7.122,"c:jer":-7.122,"c:erc":-7.294,"c:rci":-7.501,"c:cic":-8.116,"c:ici":-7.762,"c:cio":-6.736,"c:ios":-7.294,"c:os ":-5.351,"w:ejerccios":-8.671,"c:rcc":-8.116,"c:cci":-8.116,"w:ejercciios":-8.671,"c:cii":-8.116,"c:iio":-8.671,"w:ejerciicios":-8.671,"c:iic":-8.671,"w:ejercicioz":-8.671,"c:ioz":-8.671,"c:oz ":-6.849,"w:ejersisios":-8.671,"c:ers":-8.116,"c:rsi":-8.671,"c:sis":-8.671,"c:isi":-8.671,"c:sio":-8.116,"w:espero":-7.501,"b:espero_entre":-7.501,"c: es":-5.82,"c:esp":-6.849,"c:spe":-6.849,"c:per":-5.958,"c:ero":-7.294,"c:ro ":-7.294,"w:cuato":-8.671,"c:uat":-7.501,"c:ato":-8.116,"w:cuatno":-8.671,"c:atn":-8.116,"c:tno":-8.116,"c:no ":-8.671,"w:cuannto":-8.671,"c:ann":-8.116,"c:nnt":-8.116,"w:ezpero":-8.671,"c: ez":-7.294,"c:ezp":-8.116,"c:zpe":-8.116,"w:malo":-7.122,"w:descansar":-6.542,"w:mucho":-7.294,"b:es_malo":-7.294,"b:malo_descansar":-8.116,"c:s m":-6.307,"c: ma":-6.457,"c:mal":-7.122,"c:alo":-7.122,"c:lo ":-7.122,"c:nsa":-6.117,"c:sar":-5.958,"c:ar ":-5.592,"c:r m":-7.122,"c: mu":-7.122,"c:muc":-7.122,"c:uch":-7.294,"c:cho":-7.294,"c:ho ":-7.294,"w:descnsar":-7.762,"w:descnasar":-7.762,"c:asa":-7.762,"w:descaansar":-7.762,"w:ez":-8.671,"w:dezcanzar":-7.501,"c:z m":-7.762,"c:nza":-7.501,"c:zar":-7.501,"w:muco":-8.671,"c:uco":-8.671,"c:co ":-8.671,"w:minuto":-7.122,"w:esta":-6.634,"w:bien":-6.634,"b:descanso_1":-8.116,"b:1_minuto":-7.122,"b:minuto_esta":-7.294,"b:esta_bien":-6.849,"c:o 1":-7.122,"c: 1 ":-7.122,"c:1 m":-7.122,"c: mi":-5.82,"c:min":-5.82,"c:inu":-5.82,"c:nut":-5.82,"c:uto":-5.82,"c:est":-6.634,"c:sta":-6.634,"c:ta ":-6.457,"c:a b":-6.634,"c: bi":-6.634,"c:bie":-6.634,"c:ien":-6.008,"c:en ":-6.061,"w:vien":-8.116,"b:esta_vien":-8.116,"c:a v":-8.116,"c: vi":-8.116,"c:vie":-8.116,"w:ezta":-8.116,"b:ezta_bien":-8.116,"c:ezt":-8.116,"c:zta":-8.116,"w:cuantos":-7.122,"w:minutos":-6.307,"b:cuantos_minutos":-7.122,"b:minutos_entre":-7.501,"c:tos":-5.699,"c:s e":-7.501,"w:cuatos":-8.671,"w:cuatnos":-8.671,"c:nos":-8.671,"w:cuanntos":-8.671,"w:cuantoz":-8.116,"w:minutoz":-7.762,"b:cuantoz_minutoz":-8.116,"c:toz":-7.122,"c:z e":-8.671,"w:pausa":-6.736,"b:tiempo_de":-6.849,"b:de_pausa":-7.501,"b:pausa_entre":-6.736,"c:de ":-5.464,"c:e p":-6.542,"c: pa":-5.82,"c:pau":-6.542,"c:aus":-6.736,"c:usa":-6.736,"c:sa ":-6.634,"c:a e":-6.542,"w:tiepo":-8.671,"c:iep":-8.116,"c:epo":-8.671,"w:tiepmo":-8.671,"c:epm":-8.671,"c:pmo":-8.671,"c:mo ":-8.671,"w:tiemmpo":-8.671,"c:emm":-8.671,"c:mmp":-8.671,"w:pauza":-8.116,"b:pauza_entre":-8.116,"c:auz":-8.116,"c:uza":-8.116,"c:za ":-6.976,"w:deskanso":-8.671,"c:esk":-7.501,"c:ska":-8.116,"c:kan":-8.116,"w:desknso":-8.671,"c:skn":-8.116,"c:kns":-8.671,"w:desknaso":-8.671,"c:kna":-8.671,"w:deskaanso":-8.671,"c:kaa":-8.671,"w:dezkanzo":-8.671,"c:ezk":-8.671,"c:zka":-8.671,"w:desquanso":-8.671,"c:esq":-8.671,"c:squ":-8.671,"c:qua":-8.671,"w:entrenamientos":-8.671,"c:ren":-7.294,"c:ena":-7.294,"c:nam":-7.762,"c:ami":-8.116,"c:mie":-7.762,"w:entrenaientos":-8.671,"c:nai":-8.116,"c:aie":-8.671,"w:entrenaimentos":-8.671,"c:aim":-8.671,"c:ime":-8.671,"c:men":-8.671,"w:entrenammientos":-8.671,"c:amm":-8.671,"c:mmi":-8.671,"w:entrenamientoz":-8.671,"w:dias":-6.736,"w:semana":-7.501,"b:dias_de":-6.736,"b:de_descanso":-7.122,"b:a_la":-7.294,"b:la_semana":-7.501,"c: di":-6.542,"c:dia":-6.542,"c:ias":-6.736,"c:as ":-6.307,"c:s d":-5.82,"c:e d":-6.542,"c:o a":-7.294,"c: a ":-7.294,"c:a l":-7.294,"c: la":-6.177,"c:la ":-6.24,"c:a s":-6.849,"c:sem":-7.501,"c:ema":-6.542,"c:man":-7.294,"c:ana":-7.294,"c:na ":-7.294,"w:diaz":-8.116,"w:zemana":-8.671,"b:diaz_de":-8.116,"b:de_dezcanzo":-8.116,"c:iaz":-8.116,"c:az ":-7.762,"c:z d":-7.294,"c:a z":-8.116,"c:zem":-8.671,"w:sentadilla":-8.671,"b:cuanto_descansar":-7.294,"b:descansar_en":-7.294,"c:r e":-7.122,"c:n s":-7.294,"c:sen":-7.294,"c:nta":-7.122,"c:tad":-7.501,"c:adi":-7.762,"c:dil":-7.762,"c:ill":-7.501,"c:lla":-7.294,"w:sentailla":-8.671,"c:tai":-8.116,"c:ail":-8.671,"w:sentaidlla":-8.671,"c:aid":-8.671,"c:idl":-8.671,"c:dll":-8.671,"w:sentaddilla":-8.671,"c:add":-8.671,"c:ddi":-8.671,"w:zentadilla":-8.671,"c:n z":-8.671,"c:zen":-8.671,"w:sentadiya":-8.671,"c:diy":-8.671,"c:iya":-8.671,"c:ya ":-8.671,"b:descansar_3":-8.116,"b:3_minutos":-7.294,"c:n d":-7.122,"c:r 3":-6.457,"c: 3 ":-7.122,"c:3 m":-7.122,"w:30":-7.122,"w:segundos":-7.294,"w:quema":-7.294,"w:mas":-7.294,"b:descansar_30":-8.116,"b:30_segundos":-7.294,"b:segundos_quema":-7.501,"b:quema_mas":-7.501,"c: 30":-7.122,"c:30 ":-7.122,"c:0 s":-7.294,"c:seg":-7.294,"c:egu":-7.122,"c:gun":-7.122,"c:und":-7.122,"c:ndo":-7.122,"c:dos":-7.294,"c:s q":-7.501,"c: qu":-7.294,"c:que":-7.294,"c:uem":-7.294,"c:ma ":-7.122,"c:a m":-7.122,"c:mas":-7.294,"w:zegundoz":-8.671,"w:maz":-8.671,"c:0 z":-8.671,"c:zeg":-8.671,"c:doz":-8.671,"c:z q":-8.671,"c:maz":-8.671,"w:kema":-8.671,"c:s k":-8.671,"c: ke":-8.671,"c:kem":-8.671,"w:recuperacion":-8.116,"b:de_recuperacion":-8.116,"b:recuperacion_entre":-8.116,"c:e r":-7.122,"c: re":-7.122,"c:rec":-7.122,"c:ecu":-7.122,"c:cup":-7.122,"c:upe":-7.122,"c:era":-6.849,"c:rac":-7.762,"c:aci":-7.501,"c:ion":-7.122,"c:on ":-7.122,"c:n e":-7.122,"w:recupeacion":-8.671,"c:pea":-8.116,"c:eac":-8.671,"w:recupearcion":-8.671,"c:ear":-8.671,"c:arc":-8.671,"w:recuperracion":-8.671,"c:err":-7.762,"c:rra":-8.671,"w:recuperasion":-8.671,"c:ras":-8.671,"c:asi":-8.671,"w:para":-6.457,"w:fuerza":-7.294,"b:minutos_descanso":-8.116,"b:descanso_para":-8.116,"b:para_fuerza":-7.294,"c:o p":-6.457,"c:par":-6.457,"c:ara":-6.457,"c:ra ":-6.457,"c:a f":-7.122,"c: fu":-7.122,"c:fue":-7.122,"c:uer":-7.122,"c:erz":-7.294,"c:rza":-7.294,"w:fuersa":-8.671,"c:rsa":-8.671,"w:corto":-7.122,"w:largo":-7.122,"w:hipertrofia":-8.116,"b:descanso_corto":-7.294,"b:corto_o":-7.122,"b:o_largo":-7.122,"b:largo_para":-7.122,"b:para_hipertrofia":-8.116,"c:o c":-7.122,"c: co":-7.122,"c:cor":-7.122,"c:ort":-7.122,"c:rto":-6.976,"c:o o":-7.122,"c: o ":-7.122,"c:o l":-7.122,"c:lar":-7.122,"c:arg":-7.122,"c:rgo":-7.122,"c:go ":-7.122,"c:a h":-7.294,"c: hi":-7.294,"c:hip":-7.294,"c:ipe":-7.122,"c:ert":-7.501,"c:rtr":-7.762,"c:tro":-7.501,"c:rof":-7.294,"c:ofi":-7.122,"c:fia":-7.122,"c:ia ":-7.122,"w:hiperrofia":-8.671,"c:rro":-8.671,"w:hiperrtofia":-8.671,"c:rrt":-8.671,"c:tof":-8.671,"w:hiperttrofia":-8.671,"c:rtt":-8.671,"c:ttr":-8.671,"w:ipertrofia":-8.671,"c:a i":-8.671,"c: ip":-8.671,"w:esperar":-7.501,"w:antes":-7.501,"w:siguiente":-8.671,"w:serie":-7.501,"b:cuanto_esperar":-7.501,"b:esperar_antes":-7.501,"b:antes_de":-7.501,"b:de_la":-7.294,"c:rar":-7.294,"c:r a":-7.294,"c: an":-7.294,"c:nte":-6.634,"c:tes":-7.501,"c:e l":-7.294,"c: si":-7.501,"c:sig":-7.501,"c:igu":-7.294,"c:gui":-7.762,"c:uie":-8.116,"c:te ":-7.294,"c:ie ":-7.294,"w:siguente":-8.671,"c:gue":-8.116,"c:uen":-8.671,"w:sigueinte":-8.671,"c:uei":-8.671,"c:ein":-8.671,"c:int":-8.671,"w:siguiiente":-8.671,"c:uii":-8.671,"c:iie":-8.116,"w:ezperar":-8.671,"w:antez":-8.671,"w:ziguiente":-8.671,"w:zerie":-8.671,"c:tez":-8.671,"c: zi":-8.671,"c:zig":-8.671,"w:necesito":-8.671,"c: ne":-7.122,"c:nec":-7.294,"c:ece":-7.294,"c:ces":-8.116,"c:esi":-8.116,"c:sit":-7.762,"c:ito":-7.294,"w:neceito":-8.671,"c:cei":-8.116,"c:eit":-8.671,"w:neceisto":-8.671,"c:eis":-8.116,"c:ist":-8.671,"c:sto":-8.671,"w:necessito":-8.671,"c:ess":-7.122,"c:ssi":-8.671,"w:necezito":-8.671,"c:cez":-8.671,"c:ezi":-8.671,"c:zit":-8.671,"w:nesesito":-8.671,"c:nes":-8.671,"c:ese":-8.671,"c:ses":-8.671,"w:press":-7.294,"w:banca":-7.294,"b:series_de":-8.116,"b:de_press":-7.294,"b:press_banca":-7.501,"c: pr":-7.122,"c:pre":-7.122,"c:res":-7.122,"c:ss ":-7.294,"c:s b":-7.501,"c: ba":-7.294,"c:ban":-7.294,"c:anc":-7.122,"c:nca":-7.122,"c:ca ":-7.122,"w:seres":-8.671,"c:ere":-8.116,"w:sereis":-8.671,"c:rei":-8.671,"c:is ":-8.671,"w:seriies":-8.671,"c:rii":-8.671,"w:vanca":-8.671,"c:s v":-8.671,"c: va":-8.671,"c:van":-8.671,"w:prezz":-8.671,"c:rez":-8.671,"c:ezz":-8.671,"c:zz ":-8.671,"c:z b":-8.671}},"rir_esfuerzo":{"logPrior":-3.248,"logDefault":-10.086,"pesos":{"w:rir":-5.267,"b:que_es":-6.801,"b:es_rir":-7.827,"c: qu":-4.987,"c:que":-4.987,"c:ue ":-5.059,"c:e e":-5.657,"c: es":-5.389,"c:es ":-5.364,"c:s r":-6.372,"c: ri":-5.267,"c:rir":-5.267,"c:ir ":-5.267,"w:quees":-8.182,"c:uee":-7.188,"c:ees":-8.182,"w:quee":-8.182,"b:quee_es":-8.182,"c:ee ":-8.182,"w:ez":-7.188,"b:que_ez":-7.827,"c: ez":-6.914,"c:ez ":-6.914,"c:z r":-7.827,"w:ke":-6.372,"b:ke_es":-7.359,"c: ke":-6.372,"c:ke ":-6.372,"w:rpe":-6.183,"b:es_el":-7.188,"b:el_rpe":-7.359,"c:s e":-5.975,"c: el":-6.699,"c:el ":-6.127,"c:l r":-6.607,"c: rp":-6.183,"c:rpe":-6.183,"c:pe ":-6.183,"b:ez_el":-8.182,"c:z e":-7.566,"w:tengo":-6.445,"w:llegar":-6.445,"w:fallo":-5.244,"b:tengo_que":-6.607,"b:que_llegar":-7.827,"b:llegar_al":-6.445,"b:al_fallo":-5.591,"c: te":-6.445,"c:ten":-6.445,"c:eng":-6.445,"c:ngo":-6.445,"c:go ":-6.445,"c:o q":-6.607,"c:e l":-6.607,"c: ll":-5.886,"c:lle":-5.929,"c:leg":-6.242,"c:ega":-6.183,"c:gar":-6.023,"c:ar ":-4.637,"c:r a":-5.29,"c: al":-5.29,"c:al ":-5.29,"c:l f":-5.117,"c: fa":-4.872,"c:fal":-5.117,"c:all":-5.137,"c:llo":-5.244,"c:lo ":-5.117,"w:llear":-7.827,"b:que_llear":-8.182,"b:llear_al":-7.827,"c:lea":-7.188,"c:ear":-7.188,"w:lleagr":-7.827,"b:que_lleagr":-8.182,"b:lleagr_al":-7.827,"c:eag":-7.827,"c:agr":-7.827,"c:gr ":-7.827,"w:lleggar":-7.827,"b:que_lleggar":-8.182,"b:lleggar_al":-7.827,"c:egg":-7.827,"c:gga":-7.827,"w:yegar":-7.566,"w:fayo":-6.445,"b:que_yegar":-8.182,"b:yegar_al":-7.566,"b:al_fayo":-6.607,"c:e y":-8.182,"c: ye":-7.566,"c:yeg":-7.566,"c:fay":-6.372,"c:ayo":-6.445,"c:yo ":-6.445,"b:tengo_ke":-8.182,"b:ke_llegar":-8.182,"c:o k":-8.182,"w:hay":-7.042,"w:entrenar":-6.305,"w:siempre":-6.914,"b:hay_que":-7.188,"b:que_entrenar":-7.359,"b:entrenar_al":-6.699,"b:fallo_siempre":-7.042,"c: ha":-6.914,"c:hay":-7.042,"c:ay ":-6.914,"c:y q":-7.042,"c: en":-5.005,"c:ent":-5.623,"c:ntr":-5.623,"c:tre":-5.844,"c:ren":-6.127,"c:ena":-6.127,"c:nar":-5.975,"c:o s":-6.372,"c: si":-5.623,"c:sie":-6.914,"c:iem":-6.801,"c:emp":-6.801,"c:mpr":-6.801,"c:pre":-6.801,"c:re ":-6.305,"w:entrnar":-7.827,"b:entrnar_al":-8.182,"c:trn":-7.188,"c:rna":-7.827,"w:entrnear":-7.827,"b:entrnear_al":-8.182,"c:rne":-7.566,"c:nea":-7.827,"w:entreenar":-7.827,"b:entreenar_al":-8.182,"c:ree":-7.566,"c:een":-7.566,"w:ziempre":-8.736,"c:o z":-8.182,"c: zi":-7.359,"c:zie":-8.736,"w:hall":-8.736,"c:hal":-8.736,"c:ll ":-8.182,"c:l q":-8.736,"w:ay":-8.736,"c: ay":-8.736,"c:y k":-8.736,"w:significa":-7.566,"b:que_significa":-8.182,"b:significa_rpe":-8.182,"b:rpe_8":-7.188,"c:e s":-6.607,"c:sig":-6.699,"c:ign":-6.523,"c:gni":-6.914,"c:nif":-7.188,"c:ifi":-6.914,"c:fic":-6.699,"c:ica":-6.523,"c:ca ":-6.023,"c:a r":-7.188,"c:e 8":-7.188,"c: 8 ":-7.188,"w:signfica":-8.182,"b:que_signfica":-8.182,"c:gnf":-7.566,"c:nfi":-7.566,"w:signfiica":-8.182,"b:que_signfiica":-8.182,"c:fii":-8.182,"c:iic":-7.827,"w:signiifica":-8.182,"b:que_signiifica":-8.182,"c:nii":-8.182,"c:iif":-8.182,"w:zignifica":-8.182,"b:que_zignifica":-8.182,"c:e z":-8.182,"c:zig":-8.182,"b:ke_significa":-8.182,"w:cuanto":-6.445,"w:esfuerzo":-7.827,"w:por":-7.188,"w:serie":-6.183,"b:cuanto_esfuerzo":-7.827,"b:por_serie":-7.359,"c: cu":-6.127,"c:cua":-6.127,"c:uan":-6.127,"c:ant":-6.127,"c:nto":-6.445,"c:to ":-6.445,"c:o e":-5.803,"c:esf":-6.607,"c:sfu":-6.607,"c:fue":-6.242,"c:uer":-6.523,"c:erz":-6.699,"c:rzo":-6.801,"c:zo ":-6.607,"c:o p":-7.188,"c: po":-7.188,"c:por":-7.188,"c:or ":-7.188,"c:r s":-7.188,"c: se":-6.127,"c:ser":-5.844,"c:eri":-6.023,"c:rie":-6.023,"c:ie ":-6.023,"w:esfurzo":-8.182,"b:cuanto_esfurzo":-8.182,"c:fur":-7.566,"c:urz":-8.182,"w:esfurezo":-8.182,"b:cuanto_esfurezo":-8.182,"c:ure":-8.182,"c:rez":-7.827,"c:ezo":-8.182,"w:esfueerzo":-8.182,"b:cuanto_esfueerzo":-8.182,"c:eer":-8.182,"w:ezfuerzo":-8.182,"w:zerie":-7.827,"b:cuanto_ezfuerzo":-8.182,"c:ezf":-8.182,"c:zfu":-8.182,"c:r z":-8.736,"c: ze":-7.827,"c:zer":-7.566,"w:esfuerso":-8.182,"b:cuanto_esfuerso":-8.182,"c:ers":-7.827,"c:rso":-8.182,"c:so ":-8.182,"w:cuantas":-7.566,"w:repes":-7.566,"w:dejo":-7.359,"w:recamara":-8.182,"b:cuantas_repes":-7.566,"b:repes_dejo":-7.566,"b:dejo_en":-7.359,"b:en_recamara":-8.182,"c:nta":-7.359,"c:tas":-7.566,"c:as ":-7.566,"c: re":-5.844,"c:rep":-6.523,"c:epe":-6.523,"c:pes":-7.566,"c:s d":-7.566,"c: de":-5.5,"c:dej":-6.523,"c:ejo":-7.359,"c:jo ":-7.359,"c:en ":-5.765,"c:n r":-6.523,"c:rec":-7.359,"c:eca":-7.359,"c:cam":-7.827,"c:ama":-8.182,"c:mar":-7.827,"c:ara":-6.127,"c:ra ":-6.023,"w:recaara":-8.736,"c:caa":-8.182,"c:aar":-8.736,"w:recaamra":-8.736,"c:aam":-8.736,"c:amr":-8.736,"c:mra":-8.736,"w:recammara":-8.736,"c:amm":-8.736,"c:mma":-8.736,"w:cuantaz":-8.736,"w:repez":-8.736,"c:taz":-8.736,"c:az ":-8.736,"c:pez":-8.736,"c:z d":-8.736,"w:malo":-7.188,"w:no":-7.188,"b:es_malo":-7.359,"b:malo_no":-7.188,"b:no_llegar":-8.182,"c:s m":-7.359,"c: ma":-7.188,"c:mal":-7.188,"c:alo":-7.188,"c:o n":-7.188,"c: no":-7.188,"c:no ":-7.188,"c:o l":-7.359,"c:z m":-8.736,"c:o y":-8.736,"b:rir_2":-6.445,"b:2_que":-7.359,"c:r 2":-6.023,"c: 2 ":-6.023,"c:2 q":-7.359,"c:2 k":-8.736,"w:debo":-6.523,"w:fallar":-7.566,"w:ultima":-7.042,"b:debo_fallar":-7.827,"b:fallar_la":-7.566,"b:la_ultima":-7.042,"b:ultima_serie":-7.188,"c:deb":-6.523,"c:ebo":-6.523,"c:bo ":-6.523,"c:o f":-7.042,"c:lla":-7.566,"c:lar":-6.127,"c:r l":-6.914,"c: la":-7.042,"c:la ":-7.042,"c:a u":-7.042,"c: ul":-7.042,"c:ult":-7.042,"c:lti":-7.042,"c:tim":-7.042,"c:ima":-7.042,"c:ma ":-7.042,"c:a s":-6.523,"w:falar":-8.736,"c:ala":-8.182,"w:falalr":-8.736,"c:lal":-8.736,"c:alr":-8.736,"c:lr ":-8.736,"w:devo":-8.182,"c:dev":-8.182,"c:evo":-8.182,"c:vo ":-8.182,"c:a z":-8.182,"w:fayar":-8.736,"c:aya":-8.736,"c:yar":-8.736,"b:el_rir":-7.359,"c: s ":-8.736,"w:sirve":-6.699,"b:fallo_sirve":-7.566,"c:sir":-6.523,"c:irv":-6.523,"c:rve":-6.523,"c:ve ":-6.523,"w:sirbe":-8.182,"c:irb":-8.182,"c:rbe":-8.182,"c:be ":-8.182,"w:zirve":-8.182,"c:zir":-8.182,"w:muscular":-6.801,"w:obligatorio":-7.827,"b:fallo_muscular":-7.042,"b:muscular_es":-7.188,"b:es_obligatorio":-8.182,"c:o m":-5.975,"c: mu":-6.372,"c:mus":-6.523,"c:usc":-6.523,"c:scu":-6.699,"c:cul":-6.607,"c:ula":-6.523,"c:r e":-6.372,"c:s o":-7.188,"c: ob":-7.188,"c:obl":-7.188,"c:bli":-7.188,"c:lig":-7.042,"c:iga":-7.359,"c:gat":-7.566,"c:ato":-7.359,"c:tor":-7.188,"c:ori":-7.042,"c:rio":-7.042,"c:io ":-7.042,"w:obligtorio":-8.736,"c:igt":-8.182,"c:gto":-8.736,"w:obligtaorio":-8.736,"c:gta":-8.736,"c:tao":-8.736,"c:aor":-8.736,"w:obligaatorio":-8.736,"c:gaa":-8.736,"c:aat":-8.736,"w:ovligatorio":-8.736,"c: ov":-8.736,"c:ovl":-8.736,"c:vli":-8.736,"w:muzcular":-8.182,"b:fallo_muzcular":-8.182,"c:muz":-8.182,"c:uzc":-8.182,"c:zcu":-8.182,"c:z o":-8.736,"b:fayo_muscular":-8.182,"w:diferencia":-8.182,"w:entre":-7.188,"b:diferencia_entre":-8.182,"b:entre_rir":-7.188,"b:rir_y":-7.359,"b:y_rpe":-7.359,"c: di":-7.188,"c:dif":-7.188,"c:ife":-7.188,"c:fer":-7.188,"c:ere":-7.566,"c:enc":-7.827,"c:nci":-7.566,"c:cia":-7.359,"c:ia ":-6.445,"c:a e":-7.188,"c:e r":-6.023,"c:r y":-7.359,"c: y ":-7.359,"c:y r":-7.359,"w:diferncia":-8.736,"c:ern":-8.182,"c:rnc":-8.736,"w:difernecia":-8.736,"c:nec":-8.736,"c:eci":-8.736,"w:difereencia":-8.736,"w:diferensia":-8.736,"c:ens":-8.736,"c:nsi":-8.736,"c:sia":-8.736,"w:ll":-8.736,"w:cerca":-7.042,"b:es_entrenar":-7.566,"b:entrenar_cerca":-7.566,"b:cerca_del":-7.042,"b:del_fallo":-7.042,"c:r c":-6.372,"c: ce":-7.042,"c:cer":-7.042,"c:erc":-6.914,"c:rca":-6.914,"c:a d":-6.914,"c:del":-6.914,"w:serca":-8.736,"w:meter":-7.042,"w:cada":-7.042,"b:debo_meter":-7.188,"b:meter_en":-7.042,"b:en_cada":-7.042,"b:cada_serie":-7.188,"c:o d":-7.042,"c: me":-7.042,"c:met":-7.042,"c:ete":-7.042,"c:ter":-7.042,"c:er ":-7.042,"c:n c":-7.042,"c: ca":-7.042,"c:cad":-7.042,"c:ada":-7.042,"c:da ":-7.042,"w:dejar":-7.042,"w:repeticiones":-8.182,"w:reserva":-7.359,"b:sirve_dejar":-7.359,"b:dejar_2":-7.042,"b:2_repeticiones":-8.182,"b:repeticiones_en":-8.182,"b:en_reserva":-7.359,"c:e d":-7.042,"c:eja":-7.042,"c:jar":-7.042,"c:2 r":-7.042,"c:pet":-7.042,"c:eti":-7.042,"c:tic":-7.566,"c:ici":-7.827,"c:cio":-7.566,"c:ion":-7.188,"c:one":-7.042,"c:nes":-7.188,"c:res":-7.188,"c:ese":-7.188,"c:erv":-7.188,"c:rva":-7.188,"c:va ":-7.188,"w:repetiiones":-8.736,"c:tii":-8.182,"c:iio":-8.736,"w:repetiicones":-8.736,"c:ico":-8.736,"c:con":-6.914,"w:repeticciones":-8.736,"c:icc":-8.736,"c:cci":-8.736,"w:reserba":-8.736,"c:erb":-8.736,"c:rba":-8.736,"c:ba ":-8.736,"w:repeticionez":-8.736,"w:rezerva":-8.736,"c:nez":-8.736,"c:eze":-8.736,"w:repetisiones":-8.736,"c:tis":-8.736,"c:isi":-8.736,"c:sio":-8.736,"w:todo":-7.042,"b:fayo_en":-7.188,"b:en_todo":-7.042,"c:n t":-7.042,"c: to":-7.042,"c:tod":-7.042,"c:odo":-7.042,"c:do ":-7.042,"w:usar":-7.188,"w:para":-6.372,"w:fuerza":-7.827,"b:que_rir":-6.523,"b:rir_usar":-7.188,"b:usar_para":-7.188,"b:para_fuerza":-7.827,"c:r u":-7.042,"c: us":-7.188,"c:usa":-7.188,"c:sar":-7.188,"c:r p":-7.042,"c: pa":-6.372,"c:par":-6.372,"c:a f":-7.042,"c: fu":-7.042,"c:rza":-7.566,"c:za ":-7.359,"w:fueza":-8.736,"c:uez":-8.182,"c:eza":-8.736,"w:fuezra":-8.736,"c:ezr":-8.736,"c:zra":-8.736,"w:fuerrza":-8.736,"c:err":-7.827,"c:rrz":-8.736,"w:uzar":-8.736,"c: uz":-8.736,"c:uza":-8.736,"c:zar":-8.736,"w:fuersa":-8.736,"c:rsa":-8.736,"c:sa ":-8.736,"b:ke_rir":-8.182,"w:conviene":-7.188,"w:hipertrofia":-7.827,"b:rir_conviene":-7.188,"b:conviene_para":-7.188,"b:para_hipertrofia":-7.827,"c: co":-7.042,"c:onv":-7.188,"c:nvi":-7.188,"c:vie":-7.188,"c:ien":-7.042,"c:ene":-7.042,"c:ne ":-7.042,"c:e p":-7.042,"c:a h":-7.188,"c: hi":-7.188,"c:hip":-7.188,"c:ipe":-7.042,"c:per":-7.042,"c:ert":-7.359,"c:rtr":-7.566,"c:tro":-7.359,"c:rof":-7.188,"c:ofi":-7.042,"c:fia":-7.042,"w:hiperrofia":-8.736,"c:rro":-8.736,"w:hiperrtofia":-8.736,"c:rrt":-8.736,"c:rto":-8.736,"c:tof":-8.736,"w:hiperttrofia":-8.736,"c:rtt":-8.736,"c:ttr":-8.736,"w:conbiene":-8.736,"c:onb":-8.736,"c:nbi":-8.736,"c:bie":-8.736,"w:ipertrofia":-8.736,"c:a i":-8.736,"c: ip":-8.736,"w:vs":-7.359,"b:muscular_vs":-8.182,"b:vs_rir":-7.359,"c:r v":-7.188,"c: vs":-7.359,"c:vs ":-7.359,"w:musclar":-8.736,"c:scl":-8.182,"c:cla":-8.736,"w:muscluar":-8.736,"c:clu":-8.736,"c:lua":-8.736,"c:uar":-8.736,"w:muscuular":-8.736,"c:cuu":-8.736,"c:uul":-8.736,"w:bs":-8.736,"c:r b":-8.736,"c: bs":-8.736,"c:bs ":-8.736,"w:vz":-8.736,"c: vz":-8.736,"c:vz ":-8.736}},"progresion":{"logPrior":-3.073,"logDefault":-10.215,"pesos":{"w:estoy":-6.574,"w:estancado":-8.311,"c: es":-5.42,"c:est":-5.42,"c:sto":-6.371,"c:toy":-6.371,"c:oy ":-6.371,"c:y e":-6.736,"c:sta":-6.152,"c:tan":-6.256,"c:anc":-6.736,"c:nca":-6.736,"c:cad":-6.652,"c:ado":-6.434,"c:do ":-5.443,"w:estacado":-8.865,"c:tac":-8.311,"c:aca":-8.311,"w:estacnado":-8.865,"c:acn":-8.311,"c:cna":-8.311,"c:nad":-8.311,"w:estanncado":-8.865,"c:ann":-7.317,"c:nnc":-8.311,"w:eztoy":-7.957,"w:eztancado":-8.865,"c: ez":-7.043,"c:ezt":-7.043,"c:zto":-7.957,"c:zta":-7.695,"w:estoll":-7.957,"c:tol":-7.957,"c:oll":-7.957,"c:ll ":-7.695,"c:l e":-8.311,"w:no":-5.629,"w:progreso":-7.171,"c: no":-5.629,"c:no ":-5.572,"c:o p":-5.786,"c: pr":-5.545,"c:pro":-5.545,"c:rog":-5.545,"c:ogr":-5.468,"c:gre":-5.6,"c:res":-5.933,"c:eso":-5.267,"c:so ":-5.208,"w:progeso":-8.311,"c:oge":-7.695,"c:ges":-7.043,"w:progerso":-8.311,"c:ger":-8.311,"c:ers":-8.311,"c:rso":-8.311,"w:progrreso":-8.311,"c:grr":-8.311,"c:rre":-6.015,"w:progrezo":-7.957,"c:rez":-7.317,"c:ezo":-6.829,"c:zo ":-6.312,"w:subo":-6.574,"w:peso":-5.519,"w:banca":-8.311,"b:no_subo":-7.695,"b:subo_de":-7.695,"b:de_peso":-7.488,"b:peso_en":-7.488,"b:en_banca":-8.311,"c:o s":-5.72,"c: su":-5.629,"c:sub":-5.821,"c:ubo":-6.371,"c:bo ":-6.104,"c:o d":-6.256,"c: de":-5.753,"c:de ":-5.933,"c:e p":-7.317,"c: pe":-5.351,"c:pes":-5.519,"c:o e":-5.894,"c: en":-5.821,"c:en ":-6.104,"c:n b":-7.317,"c: ba":-6.434,"c:ban":-7.695,"c:ca ":-7.488,"w:baca":-8.865,"c:bac":-8.311,"w:bacna":-8.865,"c:na ":-6.371,"w:bannca":-8.865,"w:suvo":-7.957,"w:vanca":-8.865,"c:suv":-7.317,"c:uvo":-7.957,"c:vo ":-6.829,"c:n v":-7.171,"c: va":-7.957,"c:van":-7.043,"w:zubo":-7.957,"w:pezo":-7.171,"c:o z":-7.317,"c: zu":-7.317,"c:zub":-7.317,"c:pez":-7.171,"w:llevo":-7.488,"w:semanas":-7.957,"w:igual":-7.171,"b:llevo_3":-7.488,"b:3_semanas":-7.957,"b:semanas_igual":-7.957,"c: ll":-7.171,"c:lle":-7.317,"c:lev":-7.488,"c:evo":-7.171,"c:o 3":-7.171,"c: 3 ":-7.171,"c:3 s":-7.317,"c: se":-5.6,"c:sem":-6.652,"c:ema":-6.652,"c:man":-6.736,"c:ana":-6.652,"c:nas":-7.488,"c:as ":-6.736,"c:s i":-7.317,"c: ig":-7.171,"c:igu":-7.171,"c:gua":-7.171,"c:ual":-7.171,"c:al ":-6.574,"w:semnas":-8.865,"c:emn":-8.311,"c:mna":-8.311,"w:semnaas":-8.865,"c:naa":-8.865,"c:aas":-8.865,"w:semaanas":-8.865,"c:maa":-8.865,"c:aan":-8.865,"w:llebo":-8.865,"c:leb":-8.865,"c:ebo":-7.488,"w:zemanaz":-8.865,"c:3 z":-8.865,"c: ze":-7.317,"c:zem":-8.311,"c:naz":-8.865,"c:az ":-8.311,"c:z i":-8.865,"w:yevo":-8.865,"c: ye":-8.865,"c:yev":-8.865,"w:como":-5.72,"c: co":-5.72,"c:com":-5.72,"c:omo":-5.72,"c:mo ":-5.72,"w:cuando":-6.256,"b:subo_el":-7.695,"b:el_peso":-6.371,"c: cu":-5.973,"c:cua":-5.973,"c:uan":-6.152,"c:and":-5.973,"c:ndo":-5.894,"c: el":-6.203,"c:el ":-6.203,"c:l p":-6.104,"w:cuado":-8.311,"c:uad":-7.488,"w:cuadno":-8.311,"c:adn":-8.311,"c:dno":-8.311,"w:cuanndo":-8.311,"c:nnd":-8.311,"b:el_pezo":-7.957,"w:avanzo":-7.317,"w:sentadilla":-7.957,"b:no_avanzo":-7.317,"b:avanzo_en":-7.317,"b:en_sentadilla":-7.957,"c:o a":-5.689,"c: av":-7.171,"c:ava":-7.171,"c:anz":-7.171,"c:nzo":-7.171,"c:n s":-7.171,"c:sen":-6.434,"c:ent":-5.42,"c:nta":-5.72,"c:tad":-7.317,"c:adi":-7.488,"c:dil":-7.488,"c:ill":-7.317,"c:lla":-7.171,"c:la ":-5.689,"w:sentailla":-8.865,"c:tai":-8.311,"c:ail":-8.865,"w:sentaidlla":-8.865,"c:aid":-8.865,"c:idl":-8.865,"c:dll":-8.865,"w:sentaddilla":-8.865,"c:add":-8.865,"c:ddi":-8.865,"w:abanzo":-8.865,"c: ab":-8.865,"c:aba":-8.865,"w:zentadilla":-8.865,"c:n z":-8.865,"c:zen":-8.311,"w:avanso":-8.865,"c:ans":-8.865,"c:nso":-8.865,"w:sentadiya":-8.865,"c:diy":-8.865,"c:iya":-8.865,"c:ya ":-8.865,"w:estanque":-8.865,"c: me":-6.059,"c:me ":-7.317,"c:e e":-6.574,"c:anq":-7.957,"c:nqu":-7.695,"c:que":-6.015,"c:ue ":-5.973,"w:estaque":-8.865,"c:taq":-8.311,"c:aqu":-8.865,"w:estaqnue":-8.865,"c:aqn":-8.865,"c:qnu":-8.865,"c:nue":-8.865,"w:estannque":-8.865,"c:nnq":-8.865,"w:eztanque":-8.865,"w:estanke":-8.865,"c:ank":-7.695,"c:nke":-8.865,"c:ke ":-7.695,"w:si":-6.829,"w:progresando":-8.311,"b:como_se":-7.488,"b:se_si":-7.488,"b:si_estoy":-7.695,"c:se ":-7.317,"c:e s":-6.736,"c: si":-6.829,"c:si ":-6.829,"c:i e":-7.317,"c:y p":-6.736,"c:esa":-7.957,"c:san":-7.695,"w:progrsando":-8.865,"c:grs":-8.311,"c:rsa":-8.865,"w:progrseando":-8.865,"c:rse":-7.695,"c:sea":-8.865,"c:ean":-8.865,"w:progreesando":-8.865,"c:ree":-8.865,"c:ees":-8.865,"w:ze":-8.865,"w:zi":-8.311,"w:progrezando":-8.865,"c:ze ":-8.865,"c:e z":-8.311,"c: zi":-8.311,"c:zi ":-8.311,"c:eza":-8.865,"c:zan":-8.865,"w:repeticiones":-8.311,"b:subo_peso":-7.488,"b:peso_o":-7.317,"b:o_repeticiones":-8.311,"c:o o":-7.171,"c: o ":-6.152,"c:o r":-6.502,"c: re":-6.502,"c:rep":-6.502,"c:epe":-6.652,"c:pet":-6.736,"c:eti":-6.652,"c:tic":-7.695,"c:ici":-7.957,"c:cio":-5.689,"c:ion":-5.308,"c:one":-6.574,"c:nes":-6.736,"c:es ":-5.6,"w:repetiiones":-8.865,"c:tii":-8.311,"c:iio":-8.865,"w:repetiicones":-8.865,"c:iic":-8.865,"c:ico":-8.311,"c:con":-8.311,"w:repeticciones":-8.865,"c:icc":-8.865,"c:cci":-8.311,"w:repeticionez":-8.865,"c:nez":-8.311,"c:ez ":-7.317,"w:repetisiones":-8.865,"c:tis":-8.865,"c:isi":-8.865,"c:sio":-7.317,"w:estankado":-8.311,"w:ayuda":-7.317,"c:nka":-7.695,"c:kad":-7.488,"c: ay":-7.317,"c:ayu":-7.317,"c:yud":-7.317,"c:uda":-7.171,"c:da ":-6.502,"w:estakado":-8.865,"c:tak":-8.311,"c:aka":-8.865,"w:estaknado":-8.865,"c:akn":-8.865,"c:kna":-8.865,"w:estannkado":-8.865,"c:nnk":-8.865,"w:eztankado":-8.865,"w:alluda":-8.865,"c: al":-8.865,"c:all":-8.865,"c:llu":-8.865,"c:lud":-8.865,"w:estanquado":-8.865,"c:qua":-8.865,"w:hace":-7.317,"w:meses":-7.171,"w:mejoro":-7.488,"b:hace_meses":-7.488,"b:meses_que":-7.317,"b:que_no":-7.171,"b:no_mejoro":-7.488,"c: ha":-7.171,"c:hac":-7.317,"c:ace":-7.171,"c:ce ":-7.171,"c:e m":-7.043,"c:mes":-7.171,"c:ese":-7.171,"c:ses":-7.171,"c:s q":-7.317,"c: qu":-6.104,"c:e n":-7.043,"c:o m":-6.104,"c:mej":-7.043,"c:ejo":-7.317,"c:jor":-7.488,"c:oro":-7.317,"c:ro ":-6.434,"w:mejro":-8.865,"c:ejr":-8.311,"c:jro":-8.311,"w:mejroo":-8.865,"c:roo":-8.865,"c:oo ":-8.865,"w:mejooro":-8.865,"c:joo":-8.865,"c:oor":-8.865,"w:mezez":-8.865,"c:mez":-8.865,"c:eze":-8.865,"c:zez":-8.865,"c:z q":-8.865,"w:hase":-8.865,"c:has":-8.865,"c:ase":-8.865,"w:ace":-8.865,"c: ac":-8.865,"w:ke":-7.957,"c:s k":-8.865,"c: ke":-7.957,"w:sobrecarga":-7.488,"w:progresiva":-6.736,"w:funciona":-7.171,"b:sobrecarga_progresiva":-7.957,"b:progresiva_como":-7.317,"b:como_funciona":-7.171,"c: so":-6.574,"c:sob":-6.736,"c:obr":-6.574,"c:bre":-6.574,"c:rec":-6.736,"c:eca":-6.93,"c:car":-6.371,"c:arg":-6.256,"c:rga":-6.152,"c:ga ":-6.152,"c:a p":-6.434,"c:esi":-6.574,"c:siv":-6.736,"c:iva":-6.574,"c:va ":-6.574,"c:a c":-6.574,"c:o f":-7.043,"c: fu":-7.043,"c:fun":-7.043,"c:unc":-7.171,"c:nci":-6.574,"c:ona":-6.434,"w:sobrearga":-8.311,"b:sobrearga_progresiva":-8.311,"c:rea":-7.695,"c:ear":-8.311,"w:sobreacrga":-8.311,"b:sobreacrga_progresiva":-8.311,"c:eac":-8.311,"c:acr":-8.311,"c:crg":-8.311,"w:sobreccarga":-8.311,"b:sobreccarga_progresiva":-8.311,"c:ecc":-8.311,"c:cca":-8.311,"w:sovrecarga":-8.311,"b:sovrecarga_progresiva":-8.311,"c:sov":-8.311,"c:ovr":-8.311,"c:vre":-8.311,"w:progresiba":-8.311,"b:sobrecarga_progresiba":-8.311,"c:sib":-8.311,"c:iba":-8.311,"c:ba ":-8.311,"w:zobrecarga":-8.311,"w:progreziva":-8.311,"b:zobrecarga_progreziva":-8.311,"c: zo":-8.311,"c:zob":-8.311,"c:ezi":-8.311,"c:ziv":-8.311,"w:funsiona":-8.865,"c:uns":-8.865,"c:nsi":-8.311,"w:debo":-7.695,"w:aumentar":-8.311,"w:carga":-7.488,"b:cuando_debo":-7.695,"b:aumentar_la":-8.311,"b:la_carga":-7.488,"c:deb":-7.695,"c: au":-5.894,"c:aum":-7.488,"c:ume":-7.488,"c:men":-7.957,"c:tar":-7.695,"c:ar ":-6.652,"c:r l":-6.574,"c: la":-5.933,"c: ca":-6.652,"w:aumetar":-8.865,"c:met":-8.311,"c:eta":-8.865,"w:aumetnar":-8.865,"c:etn":-8.865,"c:tna":-8.865,"c:nar":-7.043,"w:aumenntar":-8.865,"c:enn":-8.865,"c:nnt":-8.865,"w:devo":-8.865,"c:dev":-8.865,"w:logro":-7.171,"w:subir":-6.434,"w:kilos":-6.829,"w:muerto":-7.695,"b:no_logro":-7.171,"b:logro_subir":-7.488,"b:subir_kilos":-7.043,"b:kilos_en":-7.488,"b:en_peso":-7.317,"b:peso_muerto":-7.957,"c:o l":-7.171,"c: lo":-7.171,"c:log":-7.171,"c:gro":-7.171,"c:ubi":-6.256,"c:bir":-6.256,"c:ir ":-5.468,"c:r k":-6.652,"c: ki":-6.652,"c:kil":-6.652,"c:ilo":-6.502,"c:los":-6.652,"c:os ":-6.652,"c:s e":-7.317,"c:n p":-6.502,"c: mu":-7.171,"c:mue":-7.171,"c:uer":-7.488,"c:ert":-7.695,"c:rto":-7.488,"c:to ":-6.736,"w:mueto":-8.865,"c:uet":-8.311,"c:eto":-8.865,"w:muetro":-8.865,"c:etr":-8.865,"c:tro":-8.865,"w:muerrto":-8.865,"c:err":-8.865,"c:rrt":-8.865,"w:suvir":-7.957,"b:suvir_kilos":-8.311,"c:uvi":-7.957,"c:vir":-7.957,"w:zubir":-7.957,"w:kiloz":-8.311,"b:zubir_kiloz":-8.311,"c:loz":-8.311,"c:oz ":-8.311,"c:z e":-8.865,"w:quilos":-8.311,"b:subir_quilos":-8.311,"c:r q":-8.311,"c:qui":-8.311,"c:uil":-8.311,"w:autorregulacion":-6.93,"b:que_es":-7.488,"b:es_la":-7.317,"b:la_autorregulacion":-7.957,"c:s l":-7.317,"c:a a":-7.171,"c:aut":-6.104,"c:uto":-6.104,"c:tor":-6.104,"c:orr":-6.059,"c:reg":-6.104,"c:egu":-6.652,"c:gul":-6.434,"c:ula":-6.256,"c:lac":-6.256,"c:aci":-6.152,"c:on ":-6.104,"w:autorreulacion":-7.957,"c:reu":-7.317,"c:eul":-7.957,"w:autorreuglacion":-7.957,"c:eug":-7.957,"c:ugl":-7.957,"c:gla":-7.957,"w:autorreggulacion":-7.957,"c:egg":-7.957,"c:ggu":-7.957,"w:ez":-8.865,"c:z l":-8.865,"w:autorregulasion":-7.957,"c:las":-7.957,"c:asi":-7.695,"w:tengo":-7.171,"w:series":-7.957,"w:cada":-7.171,"w:semana":-7.317,"b:tengo_que":-7.317,"b:que_subir":-7.695,"b:subir_series":-8.311,"b:series_cada":-7.957,"b:cada_semana":-7.317,"c: te":-7.171,"c:ten":-7.171,"c:eng":-7.171,"c:ngo":-7.171,"c:go ":-6.574,"c:o q":-7.317,"c:r s":-6.736,"c:ser":-7.317,"c:eri":-7.488,"c:rie":-7.695,"c:ies":-7.695,"c:s c":-7.317,"c:ada":-7.171,"c:a s":-6.652,"w:seres":-8.865,"c:ere":-6.93,"w:sereis":-8.865,"c:rei":-8.865,"c:eis":-8.865,"c:is ":-8.865,"w:seriies":-8.865,"c:rii":-8.865,"c:iie":-8.865,"w:zeriez":-8.865,"w:zemana":-8.865,"c:r z":-8.311,"c:zer":-8.865,"c:iez":-8.865,"c:z c":-8.865,"c:a z":-8.311,"c:o k":-8.865,"w:dormi":-7.957,"w:mal":-7.317,"w:bajo":-7.488,"b:si_dormi":-8.311,"b:dormi_mal":-7.957,"b:mal_bajo":-7.488,"b:bajo_el":-7.488,"c:i d":-7.317,"c: do":-7.317,"c:dor":-7.695,"c:orm":-7.957,"c:rmi":-7.695,"c:mi ":-7.488,"c:i m":-7.317,"c: ma":-6.652,"c:mal":-7.317,"c:l b":-7.488,"c:baj":-7.488,"c:ajo":-7.317,"c:jo ":-6.574,"w:domi":-8.865,"c:dom":-8.311,"c:omi":-8.865,"w:domri":-8.865,"c:omr":-8.865,"c:mri":-8.865,"c:ri ":-8.865,"w:dorrmi":-8.865,"c:rrm":-8.865,"w:vajo":-8.865,"c:l v":-8.865,"c:vaj":-8.865,"w:salir":-7.695,"w:estancamiento":-8.865,"b:como_salir":-7.695,"b:salir_de":-7.695,"b:de_un":-7.488,"c: sa":-7.695,"c:sal":-7.695,"c:ali":-7.488,"c:lir":-7.488,"c:r d":-7.488,"c:e u":-7.488,"c: un":-7.488,"c:un ":-7.488,"c:n e":-7.488,"c:cam":-8.311,"c:ami":-7.957,"c:mie":-7.695,"c:ien":-7.488,"c:nto":-7.488,"w:estancmiento":-8.865,"c:ncm":-8.311,"c:cmi":-8.865,"w:estancmaiento":-8.865,"c:cma":-8.865,"c:mai":-8.865,"c:aie":-8.865,"w:estancaamiento":-8.865,"c:caa":-8.865,"c:aam":-8.865,"w:zalir":-8.865,"w:eztancamiento":-8.865,"c: za":-8.865,"c:zal":-8.865,"w:agrego":-7.317,"w:mas":-7.488,"w:barra":-7.488,"b:cuando_agrego":-7.957,"b:agrego_mas":-7.488,"b:mas_peso":-7.488,"b:peso_a":-7.488,"b:a_la":-7.317,"b:la_barra":-7.488,"c: ag":-7.317,"c:agr":-7.317,"c:ego":-7.317,"c:mas":-7.488,"c:s p":-6.736,"c: a ":-7.317,"c:a l":-7.317,"c:a b":-7.488,"c:bar":-7.488,"c:arr":-7.317,"c:rra":-7.317,"c:ra ":-7.317,"w:varra":-8.865,"c:a v":-8.865,"c:var":-8.865,"w:maz":-8.865,"c:maz":-8.865,"c:z p":-8.311,"w:por":-6.203,"w:sensaciones":-8.865,"w:porcentaje":-6.736,"b:progreso_por":-7.488,"b:o_por":-7.317,"b:por_porcentaje":-7.488,"c: po":-5.493,"c:por":-5.493,"c:or ":-6.203,"c:ens":-7.317,"c:nsa":-7.488,"c:sac":-8.311,"c:s o":-6.736,"c:r p":-7.317,"c:orc":-6.312,"c:rce":-6.312,"c:cen":-6.312,"c:taj":-6.152,"c:aje":-6.152,"c:je ":-6.574,"w:sensaiones":-8.865,"c:sai":-8.311,"c:aio":-8.865,"w:sensaicones":-8.865,"c:aic":-8.865,"w:sensacciones":-8.865,"c:acc":-8.865,"w:zenzacionez":-8.865,"c:enz":-8.865,"c:nza":-8.865,"c:zac":-8.865,"c:z o":-8.311,"w:sensasiones":-8.865,"w:porsentaje":-8.311,"c:sas":-8.865,"c:ors":-7.957,"w:diferencia":-7.317,"w:entre":-7.171,"w:rir":-7.171,"w:porcentajes":-7.488,"w:1rm":-6.502,"b:diferencia_entre":-7.317,"b:entre_autorregulacion":-7.957,"b:autorregulacion_por":-7.957,"b:por_rir":-7.171,"b:rir_y":-7.317,"b:y_porcentajes":-7.695,"b:porcentajes_de":-7.488,"b:de_1rm":-6.502,"c: di":-7.171,"c:dif":-7.171,"c:ife":-7.171,"c:fer":-7.171,"c:ren":-7.171,"c:enc":-7.317,"c:cia":-7.317,"c:ia ":-7.171,"c:a e":-7.171,"c:ntr":-7.171,"c:tre":-7.171,"c:re ":-7.171,"c:e a":-7.171,"c:r r":-7.171,"c: ri":-7.171,"c:rir":-7.171,"c:r y":-7.317,"c: y ":-7.317,"c:jes":-7.317,"c:s d":-7.317,"c:e 1":-6.502,"c: 1r":-6.502,"c:1rm":-6.502,"c:rm ":-6.502,"w:porcentajez":-8.865,"c:jez":-8.865,"c:z d":-8.865,"w:diferensia":-8.865,"w:porsentajes":-8.865,"c:sia":-8.865,"w:ll":-8.865,"w:vs":-7.488,"w:fijo":-7.171,"b:vs_porcentaje":-7.695,"b:porcentaje_fijo":-7.317,"b:fijo_de":-7.171,"c: vs":-7.488,"c:vs ":-7.488,"c:e f":-7.171,"c: fi":-7.171,"c:fij":-7.171,"c:ijo":-7.171,"w:bs":-8.865,"c: bs":-8.865,"c:bs ":-8.865,"w:vz":-8.865,"c: vz":-8.865,"c:vz ":-8.865,"w:gestionar":-7.317,"b:como_gestionar":-7.317,"b:gestionar_la":-7.317,"b:la_sobrecarga":-8.311,"c:o g":-7.171,"c: ge":-7.171,"c:sti":-7.317,"c:tio":-7.171,"w:geztionar":-8.865,"c:gez":-8.865,"c:zti":-8.865,"w:repetir":-7.695,"b:cuando_subir":-7.488,"b:kilos_o":-7.488,"b:o_repetir":-7.695,"b:repetir_el":-7.695,"c:tir":-7.317,"c:r e":-7.171,"w:reptir":-8.865,"c:ept":-8.311,"c:pti":-8.865,"w:repteir":-8.865,"c:pte":-8.865,"c:tei":-8.865,"c:eir":-8.865,"w:repeetir":-8.865,"c:pee":-8.865,"c:eet":-8.865}},"ejercicio_alternativa":{"logPrior":-3.234,"logDefault":-10.183,"pesos":{"w:con":-5.687,"w:reemplazo":-6.279,"w:sentadilla":-7.924,"b:con_que":-6.402,"b:que_reemplazo":-7.138,"b:reemplazo_la":-7.138,"b:la_sentadilla":-7.924,"c: co":-5.512,"c:con":-5.656,"c:on ":-5.318,"c:n q":-6.402,"c: qu":-5.254,"c:que":-5.254,"c:ue ":-5.254,"c:e r":-6.026,"c: re":-5.567,"c:ree":-5.72,"c:eem":-5.72,"c:emp":-5.861,"c:mpl":-5.94,"c:pla":-5.861,"c:laz":-5.861,"c:azo":-6.12,"c:zo ":-6.026,"c:o l":-6.072,"c: la":-5.753,"c:la ":-6.072,"c:a s":-7.138,"c: se":-7.138,"c:sen":-7.138,"c:ent":-7.01,"c:nta":-7.01,"c:tad":-7.284,"c:adi":-7.456,"c:dil":-7.456,"c:ill":-7.284,"c:lla":-7.138,"w:sentailla":-8.833,"c:tai":-8.278,"c:ail":-8.833,"w:sentaidlla":-8.833,"c:aid":-8.833,"c:idl":-8.833,"c:dll":-8.833,"w:sentaddilla":-8.833,"c:add":-8.833,"c:ddi":-8.833,"w:zentadilla":-8.833,"c:a z":-8.833,"c: ze":-8.833,"c:zen":-8.833,"w:reemplaso":-7.924,"c:las":-6.402,"c:aso":-7.924,"c:so ":-6.338,"w:sentadiya":-8.833,"c:diy":-8.833,"c:iya":-8.833,"c:ya ":-8.833,"w:ke":-6.541,"b:con_ke":-7.01,"b:ke_reemplazo":-7.924,"c:n k":-7.01,"c: ke":-6.541,"c:ke ":-6.541,"w:no":-5.626,"w:tengo":-6.619,"w:barra":-6.541,"w:hago":-6.469,"b:no_tengo":-6.619,"b:tengo_barra":-7.924,"b:barra_que":-7.456,"b:que_hago":-6.619,"c: no":-5.626,"c:no ":-5.567,"c:o t":-6.223,"c: te":-6.223,"c:ten":-6.072,"c:eng":-6.619,"c:ngo":-6.469,"c:go ":-5.656,"c:o b":-7.284,"c: ba":-6.17,"c:bar":-6.541,"c:arr":-6.402,"c:rra":-6.402,"c:ra ":-5.72,"c:a q":-6.703,"c:e h":-6.469,"c: ha":-5.567,"c:hag":-6.469,"c:ago":-6.338,"w:tego":-8.278,"b:no_tego":-8.278,"c:teg":-7.663,"c:ego":-8.278,"w:tegno":-8.278,"b:no_tegno":-8.278,"c:egn":-8.278,"c:gno":-8.278,"w:tenngo":-8.278,"b:no_tenngo":-8.278,"c:enn":-8.278,"c:nng":-8.278,"w:varra":-8.278,"c:o v":-8.833,"c: va":-7.924,"c:var":-8.278,"w:ago":-8.278,"b:que_ago":-8.278,"c:e a":-8.278,"c: ag":-8.278,"b:ke_hago":-8.278,"c:a k":-8.278,"w:alternativa":-6.619,"w:press":-6.541,"w:banca":-7.284,"b:alternativa_al":-7.924,"b:al_press":-7.284,"b:press_banca":-7.456,"c: al":-5.016,"c:alt":-5.788,"c:lte":-5.788,"c:ter":-5.539,"c:ern":-5.753,"c:rna":-5.861,"c:nat":-6.12,"c:ati":-5.94,"c:tiv":-5.94,"c:iva":-5.94,"c:va ":-5.94,"c:a a":-6.12,"c:al ":-5.275,"c:l p":-6.469,"c: pr":-6.072,"c:pre":-6.072,"c:res":-6.469,"c:ess":-6.541,"c:ss ":-6.541,"c:s b":-7.456,"c:ban":-7.284,"c:anc":-6.072,"c:nca":-6.469,"c:ca ":-7.138,"w:alterativa":-7.663,"c:era":-6.338,"c:rat":-7.663,"w:alterantiva":-7.663,"c:ran":-7.663,"c:ant":-7.663,"c:nti":-7.663,"w:alternnativa":-7.663,"c:rnn":-7.663,"c:nna":-7.663,"w:vanca":-8.833,"c:s v":-8.833,"c:van":-8.833,"w:alternatiba":-7.663,"c:tib":-7.663,"c:iba":-7.663,"c:ba ":-7.663,"w:prezz":-8.278,"c:rez":-8.278,"c:ezz":-8.278,"c:zz ":-8.278,"c:z b":-8.833,"w:sustituto":-7.456,"w:dominadas":-6.796,"b:de_dominadas":-7.663,"c: su":-6.541,"c:sus":-6.541,"c:ust":-6.17,"c:sti":-6.897,"c:tit":-6.796,"c:itu":-6.619,"c:tut":-6.897,"c:uto":-6.796,"c:to ":-6.223,"c:o d":-7.456,"c: de":-5.194,"c:de ":-5.194,"c:e d":-7.456,"c: do":-6.619,"c:dom":-6.619,"c:omi":-6.619,"c:min":-6.619,"c:ina":-6.223,"c:nad":-6.619,"c:ada":-5.94,"c:das":-6.072,"c:as ":-5.387,"w:susttuto":-8.833,"c:stt":-7.663,"c:ttu":-8.278,"w:susttiuto":-8.833,"c:tti":-8.278,"c:tiu":-8.278,"c:iut":-8.833,"w:sustiituto":-8.833,"c:tii":-8.278,"c:iit":-8.278,"w:zuztituto":-8.278,"w:dominadaz":-8.278,"c: zu":-7.924,"c:zuz":-7.924,"c:uzt":-7.663,"c:zti":-7.924,"c:daz":-7.663,"c:az ":-7.01,"w:hay":-7.456,"w:maquina":-7.924,"w:femoral":-7.138,"b:no_hay":-7.456,"b:maquina_de":-7.924,"b:de_femoral":-7.138,"c:o h":-6.072,"c:hay":-7.456,"c:ay ":-7.284,"c:y m":-7.284,"c: ma":-6.619,"c:maq":-7.284,"c:aqu":-7.663,"c:qui":-7.924,"c:uin":-7.663,"c:na ":-7.138,"c:a d":-6.541,"c:e f":-7.138,"c: fe":-7.138,"c:fem":-7.138,"c:emo":-6.619,"c:mor":-7.138,"c:ora":-7.138,"c:ral":-6.072,"w:maqina":-8.833,"c:aqi":-8.278,"c:qin":-8.833,"w:maqiuna":-8.833,"c:qiu":-8.833,"c:iun":-8.833,"c:una":-8.833,"w:maquuina":-8.833,"c:quu":-8.833,"c:uui":-8.833,"w:hall":-8.833,"c:hal":-8.833,"c:all":-8.833,"c:ll ":-8.833,"c:l m":-8.833,"w:ay":-8.833,"c:o a":-7.01,"c: ay":-8.833,"w:makina":-8.833,"c:mak":-8.833,"c:aki":-8.833,"c:kin":-8.833,"w:vez":-7.138,"w:peso":-7.01,"w:muerto":-7.284,"b:hago_en":-7.01,"b:en_vez":-7.138,"b:vez_de":-7.138,"b:de_peso":-7.01,"b:peso_muerto":-7.456,"c:o e":-5.94,"c: en":-5.72,"c:en ":-5.72,"c:n v":-6.897,"c: ve":-7.01,"c:vez":-7.138,"c:ez ":-6.796,"c:z d":-6.897,"c:e p":-5.94,"c: pe":-6.072,"c:pes":-6.619,"c:eso":-7.01,"c:o m":-6.469,"c: mu":-6.897,"c:mue":-6.897,"c:uer":-6.897,"c:ert":-7.284,"c:rto":-7.138,"w:mueto":-8.833,"c:uet":-8.278,"c:eto":-8.833,"w:muetro":-8.833,"c:etr":-8.833,"c:tro":-7.01,"c:ro ":-7.01,"w:muerrto":-8.833,"c:err":-8.833,"c:rrt":-8.833,"w:bez":-8.833,"c:n b":-7.01,"c: be":-8.833,"c:bez":-8.833,"w:pezo":-8.833,"c:pez":-8.278,"c:ezo":-8.833,"w:ves":-8.833,"c:ves":-8.833,"c:es ":-6.402,"c:s d":-7.138,"w:ejercicio":-7.284,"w:parecido":-7.663,"w:remo":-7.456,"b:parecido_al":-7.663,"b:al_remo":-7.456,"c: ej":-6.223,"c:eje":-6.223,"c:jer":-6.223,"c:erc":-6.897,"c:rci":-7.284,"c:cic":-6.897,"c:ici":-6.619,"c:cio":-6.12,"c:io ":-5.9,"c:o p":-5.824,"c: pa":-5.861,"c:par":-5.861,"c:are":-7.456,"c:rec":-7.663,"c:eci":-7.663,"c:cid":-7.663,"c:ido":-7.456,"c:do ":-6.026,"c:l r":-7.456,"c:rem":-7.456,"c:mo ":-6.703,"w:ejericio":-7.924,"c:eri":-7.284,"c:ric":-6.619,"w:ejericcio":-7.924,"c:icc":-7.924,"c:cci":-7.138,"w:ejerccicio":-7.924,"c:rcc":-7.924,"w:ejersisio":-7.924,"w:paresido":-8.833,"c:ers":-7.924,"c:rsi":-7.924,"c:sis":-7.924,"c:isi":-7.924,"c:sio":-6.796,"c:esi":-8.833,"c:sid":-8.833,"w:cambiar":-7.456,"b:cambiar_un":-7.456,"b:un_ejercicio":-8.278,"c: ca":-6.12,"c:cam":-6.469,"c:amb":-6.796,"c:mbi":-6.897,"c:bia":-7.456,"c:iar":-7.284,"c:ar ":-5.982,"c:r u":-7.284,"c: un":-7.284,"c:un ":-7.284,"c:n e":-7.284,"w:camviar":-8.833,"c:amv":-8.278,"c:mvi":-8.278,"c:via":-8.833,"b:reemplazo_las":-8.278,"b:las_dominadas":-7.284,"w:reemlazo":-8.833,"c:eml":-7.663,"c:mla":-8.278,"w:reemlpazo":-8.833,"c:mlp":-8.278,"c:lpa":-8.278,"c:paz":-8.278,"w:reempplazo":-8.833,"c:mpp":-8.278,"c:ppl":-8.278,"w:laz":-8.833,"w:puedo":-6.279,"w:hacer":-6.541,"w:militar":-7.01,"b:no_puedo":-7.01,"b:puedo_hacer":-6.541,"b:hacer_press":-7.456,"b:press_militar":-7.138,"b:militar_alternativa":-7.663,"c: pu":-6.279,"c:pue":-6.279,"c:ued":-6.279,"c:edo":-6.279,"c:hac":-6.541,"c:ace":-6.402,"c:cer":-6.402,"c:er ":-6.279,"c:r p":-7.01,"c:s m":-7.138,"c: mi":-7.01,"c:mil":-7.01,"c:ili":-7.01,"c:lit":-7.01,"c:ita":-7.01,"c:tar":-7.01,"c:r a":-7.01,"c:z m":-8.833,"w:haser":-8.278,"b:puedo_haser":-8.278,"c:has":-8.278,"c:ase":-8.278,"c:ser":-8.278,"w:acer":-8.278,"b:puedo_acer":-8.278,"c: ac":-8.278,"w:casa":-7.456,"w:polea":-7.284,"w:uso":-7.456,"b:en_casa":-7.456,"b:casa_no":-7.456,"b:tengo_polea":-7.924,"b:polea_que":-7.456,"b:que_uso":-7.663,"c:n c":-7.284,"c:cas":-7.456,"c:asa":-7.284,"c:sa ":-6.703,"c:a n":-7.284,"c: po":-7.284,"c:pol":-7.284,"c:ole":-7.284,"c:lea":-7.284,"c:ea ":-7.284,"c:e u":-7.284,"c: us":-7.456,"c:uso":-7.456,"w:caza":-8.833,"w:uzo":-8.833,"c:caz":-8.833,"c:aza":-7.138,"c:za ":-7.01,"c: uz":-8.833,"c:uzo":-8.833,"w:como":-7.284,"w:sustituyo":-8.833,"w:prensa":-7.456,"w:piernas":-7.456,"b:la_prensa":-7.456,"b:prensa_de":-7.456,"b:de_piernas":-7.456,"c:com":-7.284,"c:omo":-7.284,"c:o s":-7.456,"c:tuy":-7.663,"c:uyo":-7.456,"c:yo ":-7.456,"c:a p":-6.541,"c:ren":-7.138,"c:ens":-6.703,"c:nsa":-7.456,"c: pi":-7.284,"c:pie":-7.284,"c:ier":-7.284,"c:nas":-6.897,"w:susttuyo":-8.833,"w:susttiuyo":-8.833,"c:iuy":-8.833,"w:sustiituyo":-8.833,"w:zuztituyo":-8.833,"w:prenza":-8.833,"w:piernaz":-8.833,"c:o z":-8.833,"c:enz":-8.278,"c:nza":-8.833,"c:naz":-8.278,"w:sustitullo":-8.833,"c:tul":-8.833,"c:ull":-8.833,"c:llo":-8.833,"c:lo ":-8.833,"w:fondos":-7.456,"w:paralelas":-7.456,"b:alternativa_a":-8.278,"b:a_fondos":-7.456,"b:fondos_en":-7.456,"b:en_paralelas":-7.456,"c: a ":-7.284,"c:a f":-7.284,"c: fo":-7.284,"c:fon":-7.284,"c:ond":-7.284,"c:ndo":-7.284,"c:dos":-7.456,"c:os ":-7.456,"c:s e":-7.456,"c:n p":-7.284,"c:ara":-6.072,"c:ale":-6.469,"c:lel":-7.284,"c:ela":-7.284,"w:fondoz":-8.833,"w:paralelaz":-8.833,"c:doz":-8.833,"c:oz ":-8.833,"c:z e":-8.833,"w:reemplaza":-7.924,"w:jalon":-7.138,"w:pecho":-7.284,"b:que_reemplaza":-8.278,"b:reemplaza_al":-7.924,"b:al_jalon":-7.138,"b:jalon_al":-7.138,"b:al_pecho":-7.284,"c:l j":-7.138,"c: ja":-7.138,"c:jal":-7.138,"c:alo":-7.138,"c:lon":-7.138,"c:n a":-7.138,"c:pec":-7.138,"c:ech":-7.284,"c:cho":-7.284,"c:ho ":-7.284,"w:reemlaza":-8.833,"w:reemlpaza":-8.833,"w:reempplaza":-8.833,"w:reemplasa":-8.833,"w:peco":-8.833,"c:eco":-8.833,"c:co ":-8.833,"w:mancuernas":-8.833,"w:pesadas":-7.663,"b:pesadas_sustituto":-7.663,"c:man":-7.456,"c:ncu":-7.456,"c:cue":-7.924,"c:s p":-7.663,"c:esa":-7.663,"c:sad":-7.663,"c:s s":-7.663,"w:mancurnas":-8.833,"c:cur":-6.796,"c:urn":-8.833,"w:mancurenas":-8.833,"c:ure":-8.833,"c:ena":-8.833,"w:mancueernas":-8.833,"c:uee":-8.833,"c:eer":-8.833,"w:mancuernaz":-8.833,"w:pezadaz":-8.833,"c:z p":-8.833,"c:eza":-8.833,"c:zad":-8.833,"c:z z":-8.833,"w:otro":-7.138,"w:igual":-7.138,"w:hip":-7.284,"w:thrust":-7.456,"b:otro_ejercicio":-7.924,"b:ejercicio_igual":-7.924,"b:igual_al":-7.138,"b:al_hip":-7.284,"b:hip_thrust":-7.456,"c: ot":-7.138,"c:otr":-7.138,"c:o i":-7.138,"c: ig":-7.138,"c:igu":-7.138,"c:gua":-7.138,"c:ual":-7.138,"c:l a":-7.138,"c:l h":-7.284,"c: hi":-7.284,"c:hip":-7.284,"c:ip ":-7.138,"c:p t":-7.138,"c: th":-7.284,"c:thr":-7.284,"c:hru":-7.284,"c:rus":-7.284,"c:st ":-7.284,"w:thruzt":-8.833,"c:ruz":-8.833,"c:zt ":-8.833,"w:ip":-8.833,"w:trust":-8.833,"c:l i":-8.833,"c: ip":-8.833,"c: tr":-8.833,"c:tru":-8.833,"w:cambio":-7.663,"w:curl":-7.01,"w:biceps":-7.456,"b:que_cambio":-7.924,"b:cambio_el":-7.663,"b:el_curl":-7.01,"b:curl_de":-7.01,"b:de_biceps":-7.456,"b:biceps_con":-7.456,"b:con_barra":-7.138,"c:e c":-6.402,"c:bio":-7.456,"c: el":-6.338,"c:el ":-7.01,"c:l c":-7.01,"c: cu":-6.402,"c:url":-7.01,"c:rl ":-7.01,"c:l d":-7.01,"c:e b":-7.138,"c: bi":-7.138,"c:bic":-7.284,"c:ice":-6.541,"c:cep":-6.541,"c:eps":-6.541,"c:ps ":-6.541,"c:s c":-7.138,"w:camio":-8.833,"c:ami":-8.278,"c:mio":-8.833,"w:camibo":-8.833,"c:mib":-8.833,"c:ibo":-8.833,"c:bo ":-8.833,"w:cambbio":-8.833,"c:mbb":-8.833,"c:bbi":-8.833,"w:camvio":-8.833,"w:viceps":-8.833,"c:vio":-8.833,"c:e v":-8.833,"c: vi":-8.833,"c:vic":-8.833,"w:bicepz":-8.833,"c:epz":-8.278,"c:pz ":-8.278,"c:z c":-8.833,"w:biseps":-8.833,"c:bis":-8.833,"c:ise":-8.278,"c:sep":-8.278,"w:para":-6.402,"w:extension":-7.284,"w:cuadriceps":-7.456,"b:alternativa_para":-7.924,"b:para_extension":-7.284,"b:extension_de":-7.284,"b:de_cuadriceps":-7.456,"c:a e":-6.402,"c: ex":-7.138,"c:ext":-7.138,"c:xte":-7.138,"c:nsi":-7.284,"c:ion":-6.469,"c:n d":-7.138,"c:cua":-7.138,"c:uad":-7.138,"c:adr":-7.138,"c:dri":-7.138,"w:extenzion":-8.833,"w:cuadricepz":-8.833,"c:nzi":-8.833,"c:zio":-8.833,"w:cuadriseps":-8.833,"c:ris":-8.833,"w:elevaciones":-8.278,"w:laterales":-7.138,"b:reemplazo_para":-7.138,"b:para_elevaciones":-8.278,"b:elevaciones_laterales":-8.278,"c:ele":-7.01,"c:lev":-7.138,"c:eva":-7.138,"c:vac":-7.663,"c:aci":-7.663,"c:one":-7.01,"c:nes":-7.138,"c:s l":-7.138,"c:lat":-7.01,"c:ate":-7.01,"c:les":-7.138,"w:elevaiones":-8.833,"c:vai":-8.278,"c:aio":-8.833,"w:elevaicones":-8.833,"c:aic":-8.833,"c:ico":-8.833,"w:elevacciones":-8.833,"c:acc":-8.833,"w:elebaciones":-8.833,"c:leb":-8.833,"c:eba":-8.833,"c:bac":-8.833,"w:elevacionez":-8.833,"w:lateralez":-8.833,"c:nez":-8.833,"c:z l":-8.833,"c:lez":-8.833,"w:elevasiones":-8.833,"c:vas":-8.833,"c:asi":-8.833,"w:lugar":-6.897,"w:zancadas":-7.663,"b:que_puedo":-7.01,"b:hacer_en":-7.138,"b:en_lugar":-6.897,"b:lugar_de":-6.897,"b:de_zancadas":-7.663,"c:r e":-6.897,"c:n l":-6.897,"c: lu":-6.897,"c:lug":-6.897,"c:uga":-6.897,"c:gar":-6.897,"c:r d":-6.897,"c:e z":-7.01,"c: za":-7.01,"c:zan":-7.01,"c:cad":-7.284,"w:zancdas":-8.833,"c:ncd":-8.278,"c:cda":-8.278,"w:zancdaas":-8.833,"c:daa":-8.833,"c:aas":-8.833,"w:zancaadas":-8.833,"c:caa":-8.833,"c:aad":-8.833,"w:zancadaz":-8.833,"w:sancadas":-8.833,"c:e s":-8.833,"c: sa":-8.833,"c:san":-8.833}},"dolor_lesion":{"logPrior":-3.263,"logDefault":-10.083,"pesos":{"w:duele":-5.114,"w:hombro":-6.519,"b:me_duele":-5.263,"b:duele_el":-6.519,"b:el_hombro":-6.519,"c: me":-4.808,"c:me ":-4.711,"c:e d":-4.984,"c: du":-5.019,"c:due":-5.114,"c:uel":-5.019,"c:ele":-5.114,"c:le ":-5.019,"c:e e":-5.84,"c: el":-5.094,"c:el ":-5.094,"c:l h":-5.62,"c: ho":-6.123,"c:hom":-6.123,"c:omb":-6.123,"c:mbr":-6.239,"c:bro":-6.123,"c:ro ":-5.84,"w:homro":-8.733,"c:omr":-7.563,"c:mro":-7.824,"w:homrbo":-8.733,"c:mrb":-8.178,"c:rbo":-8.178,"c:bo ":-8.178,"w:hombbro":-8.733,"c:mbb":-7.824,"c:bbr":-8.178,"w:homvro":-7.824,"b:el_homvro":-7.824,"c:omv":-7.563,"c:mvr":-7.563,"c:vro":-7.563,"w:ombro":-7.563,"b:el_ombro":-7.563,"c:l o":-6.91,"c: om":-6.91,"w:tengo":-5.882,"w:molestia":-7.184,"w:rodilla":-6.02,"b:tengo_molestia":-7.356,"b:molestia_en":-7.184,"b:en_la":-6.02,"b:la_rodilla":-6.02,"c: te":-5.688,"c:ten":-5.688,"c:eng":-5.882,"c:ngo":-5.882,"c:go ":-5.653,"c:o m":-5.972,"c: mo":-5.84,"c:mol":-5.84,"c:ole":-5.84,"c:les":-6.369,"c:est":-6.604,"c:sti":-6.519,"c:tia":-6.302,"c:ia ":-6.123,"c:a e":-5.386,"c: en":-4.916,"c:en ":-4.916,"c:n l":-6.02,"c: la":-4.853,"c:la ":-4.574,"c:a r":-5.724,"c: ro":-5.556,"c:rod":-5.724,"c:odi":-5.8,"c:dil":-5.761,"c:ill":-5.526,"c:lla":-5.724,"w:moletia":-7.824,"b:tengo_moletia":-8.178,"b:moletia_en":-7.824,"c:let":-7.184,"c:eti":-7.824,"w:moletsia":-7.824,"b:tengo_moletsia":-8.178,"b:moletsia_en":-7.824,"c:ets":-7.824,"c:tsi":-7.824,"c:sia":-7.824,"w:molesstia":-7.824,"b:tengo_molesstia":-8.178,"b:molesstia_en":-7.824,"c:ess":-6.302,"c:sst":-7.824,"w:moleztia":-7.824,"b:tengo_moleztia":-8.178,"b:moleztia_en":-7.824,"c:lez":-7.563,"c:ezt":-7.563,"c:zti":-7.563,"w:rodiya":-7.563,"b:la_rodiya":-7.563,"c:diy":-7.356,"c:iya":-7.356,"c:ya ":-7.356,"w:espalda":-7.184,"w:baja":-6.519,"w:hacer":-6.696,"w:peso":-7.038,"w:muerto":-6.91,"b:duele_la":-5.556,"b:la_espalda":-7.184,"b:espalda_baja":-7.563,"b:baja_al":-7.038,"b:al_hacer":-6.696,"b:hacer_peso":-7.356,"b:peso_muerto":-7.038,"c:e l":-5.335,"c: es":-6.02,"c:esp":-6.519,"c:spa":-6.91,"c:pal":-6.91,"c:ald":-6.696,"c:lda":-6.519,"c:da ":-5.972,"c:a b":-6.519,"c: ba":-5.8,"c:baj":-6.123,"c:aja":-5.972,"c:ja ":-6.369,"c:a a":-6.302,"c: al":-5.972,"c:al ":-5.761,"c: ha":-6.179,"c:hac":-6.696,"c:ace":-6.519,"c:cer":-6.519,"c:er ":-6.369,"c:r p":-6.91,"c: pe":-6.91,"c:pes":-7.038,"c:eso":-7.038,"c:so ":-6.797,"c: mu":-6.519,"c:mue":-6.91,"c:uer":-6.797,"c:ert":-6.91,"c:rto":-6.91,"c:to ":-5.8,"w:esplda":-8.178,"b:la_esplda":-8.178,"b:esplda_baja":-8.178,"c:spl":-7.563,"c:pld":-8.178,"w:esplada":-8.178,"b:la_esplada":-8.178,"b:esplada_baja":-8.178,"c:pla":-8.178,"c:lad":-8.178,"c:ada":-8.178,"w:espaalda":-8.178,"b:la_espaalda":-8.178,"b:espaalda_baja":-8.178,"c:paa":-8.178,"c:aal":-8.178,"w:vaja":-8.178,"b:espalda_vaja":-8.178,"c:a v":-8.178,"c: va":-7.563,"c:vaj":-7.824,"w:ezpalda":-8.178,"w:pezo":-8.733,"b:la_ezpalda":-8.178,"b:ezpalda_baja":-8.178,"c: ez":-7.824,"c:ezp":-8.178,"c:zpa":-8.178,"c:pez":-8.733,"c:ezo":-8.733,"c:zo ":-6.369,"w:haser":-8.178,"b:al_haser":-8.178,"c:has":-7.563,"c:ase":-8.178,"c:ser":-8.178,"w:acer":-8.178,"b:al_acer":-8.178,"c:l a":-8.178,"c: ac":-8.178,"w:dolor":-7.184,"w:codo":-6.797,"b:en_el":-5.724,"b:el_codo":-6.797,"c: do":-6.797,"c:dol":-7.038,"c:olo":-7.184,"c:lor":-7.038,"c:or ":-6.441,"c:r e":-7.563,"c:n e":-5.311,"c:l c":-6.302,"c: co":-6.797,"c:cod":-6.797,"c:odo":-6.797,"c:do ":-6.369,"w:door":-8.733,"c:doo":-8.178,"c:oor":-8.178,"w:doolr":-8.733,"c:ool":-8.733,"c:olr":-8.733,"c:lr ":-8.733,"w:dollor":-8.733,"c:oll":-8.733,"c:llo":-6.441,"w:lastime":-7.824,"b:me_lastime":-7.824,"b:lastime_el":-7.824,"c:las":-7.184,"c:ast":-7.563,"c:tim":-7.356,"c:ime":-7.184,"w:lasime":-8.733,"c:asi":-8.178,"c:sim":-8.733,"w:lasitme":-8.733,"c:sit":-8.733,"c:itm":-8.733,"c:tme":-8.733,"w:lasttime":-8.733,"c:stt":-8.733,"c:tti":-8.733,"w:laztime":-8.733,"c:laz":-8.733,"c:azt":-8.733,"w:siento":-6.696,"w:pinchazo":-7.184,"b:siento_pinchazo":-8.178,"b:pinchazo_en":-7.184,"c: si":-6.696,"c:sie":-6.696,"c:ien":-6.519,"c:ent":-6.123,"c:nto":-6.519,"c:o p":-6.441,"c: pi":-6.302,"c:pin":-6.302,"c:inc":-5.972,"c:nch":-6.696,"c:cha":-6.91,"c:haz":-6.91,"c:azo":-6.604,"c:o e":-5.688,"w:pincazo":-7.824,"b:pincazo_en":-7.824,"c:nca":-6.369,"c:caz":-7.824,"w:pincahzo":-8.178,"b:pincahzo_en":-8.178,"c:cah":-8.178,"c:ahz":-8.178,"c:hzo":-8.178,"w:pinchhazo":-8.178,"b:pinchhazo_en":-8.178,"c:chh":-8.178,"c:hha":-8.178,"w:ziento":-8.178,"c: zi":-8.178,"c:zie":-8.178,"w:pinchaso":-8.178,"b:pinchaso_en":-8.178,"c:aso":-8.178,"w:cuando":-7.824,"w:hago":-7.356,"w:press":-6.519,"b:duele_cuando":-7.824,"b:cuando_hago":-8.178,"b:hago_press":-7.563,"c:e c":-6.441,"c: cu":-6.519,"c:cua":-7.184,"c:uan":-7.563,"c:and":-7.824,"c:ndo":-7.563,"c:o h":-7.356,"c:hag":-7.356,"c:ago":-7.184,"c: pr":-6.369,"c:pre":-6.369,"c:res":-6.519,"c:ss ":-6.519,"w:cuado":-8.733,"c:uad":-8.178,"c:ado":-7.184,"w:cuadno":-8.733,"c:adn":-8.733,"c:dno":-8.733,"c:no ":-8.733,"w:cuanndo":-8.733,"c:ann":-8.733,"c:nnd":-8.733,"w:prezz":-8.178,"c:rez":-8.178,"c:ezz":-8.178,"c:zz ":-8.178,"w:ago":-8.733,"c:o a":-7.038,"c: ag":-8.733,"w:tendinitis":-8.733,"c:o t":-6.696,"c:end":-7.356,"c:ndi":-7.038,"c:din":-7.824,"c:ini":-8.178,"c:nit":-7.824,"c:iti":-6.797,"c:tis":-6.91,"c:is ":-6.91,"w:tendiitis":-8.733,"c:dii":-7.824,"c:iit":-8.733,"w:tendiintis":-8.733,"c:iin":-8.178,"c:int":-8.733,"c:nti":-8.733,"w:tendinnitis":-8.733,"c:inn":-8.733,"c:nni":-8.733,"w:tendinitiz":-8.733,"c:tiz":-8.178,"c:iz ":-8.178,"w:lumbar":-7.038,"c:r l":-7.356,"c: lu":-6.519,"c:lum":-6.519,"c:umb":-6.91,"c:mba":-7.038,"c:bar":-6.91,"c:ar ":-6.123,"w:lumar":-8.733,"c:uma":-8.178,"c:mar":-8.733,"w:lumabr":-8.733,"c:mab":-8.733,"c:abr":-8.733,"c:br ":-8.733,"w:lumbbar":-8.733,"c:bba":-8.733,"w:lumvar":-8.178,"c:umv":-8.178,"c:mva":-8.178,"c:var":-8.178,"w:muneca":-8.733,"c:a m":-7.563,"c:mun":-7.563,"c:une":-8.178,"c:nec":-8.733,"c:eca":-8.178,"c:ca ":-6.604,"w:munca":-8.733,"c:unc":-7.824,"w:muncea":-8.733,"c:nce":-6.91,"c:cea":-8.733,"c:ea ":-8.733,"w:muneeca":-8.733,"c:nee":-8.733,"c:eec":-8.733,"w:dule":-7.356,"b:me_dule":-7.356,"b:dule_el":-7.356,"c:dul":-7.356,"c:ule":-7.356,"w:omro":-8.733,"w:omrbo":-8.733,"w:ombbro":-8.733,"w:omvro":-8.733,"w:manguito":-7.356,"w:rotador":-7.356,"b:el_manguito":-7.356,"b:manguito_rotador":-7.356,"c:l m":-7.356,"c: ma":-7.356,"c:man":-7.356,"c:ang":-7.356,"c:ngu":-7.356,"c:gui":-6.519,"c:uit":-7.356,"c:ito":-7.356,"c:o r":-7.356,"c:rot":-7.356,"c:ota":-7.356,"c:tad":-6.797,"c:dor":-7.356,"w:cruje":-7.038,"w:bajar":-7.184,"b:me_cruje":-7.038,"b:cruje_y":-7.184,"b:y_duele":-7.184,"b:rodilla_al":-7.824,"b:al_bajar":-7.184,"c: cr":-7.038,"c:cru":-7.038,"c:ruj":-7.038,"c:uje":-7.038,"c:je ":-7.038,"c:e y":-7.184,"c: y ":-7.184,"c:y d":-7.184,"c:l b":-7.184,"c:jar":-7.038,"w:rodlla":-8.733,"c:odl":-8.178,"c:dll":-8.178,"w:rodlila":-8.733,"c:dli":-8.178,"c:lil":-8.733,"c:ila":-8.733,"w:rodiilla":-8.733,"c:iil":-8.733,"w:vajar":-8.733,"c:l v":-8.733,"w:ll":-8.733,"c: ll":-8.733,"c:ll ":-8.733,"c:l d":-8.733,"w:epicondilitis":-8.733,"c: ep":-7.356,"c:epi":-7.356,"c:pic":-7.356,"c:ico":-7.356,"c:con":-7.356,"c:ond":-7.824,"c:ili":-7.563,"c:lit":-7.356,"c:s e":-7.563,"w:epiconilitis":-8.733,"c:oni":-8.178,"c:nil":-8.733,"w:epiconidlitis":-8.733,"c:nid":-8.733,"c:idl":-8.178,"w:epiconddilitis":-8.733,"c:ndd":-8.733,"c:ddi":-8.178,"w:epicondilitiz":-8.733,"c:z e":-8.733,"w:molesta":-7.356,"w:cadera":-7.184,"w:sentadilla":-8.733,"b:me_molesta":-7.356,"b:molesta_la":-7.356,"b:la_cadera":-7.184,"b:cadera_en":-7.184,"c:e m":-7.184,"c:sta":-7.356,"c:ta ":-7.184,"c:a l":-6.441,"c:a c":-7.184,"c: ca":-7.184,"c:cad":-7.184,"c:ade":-7.184,"c:der":-7.184,"c:era":-7.184,"c:ra ":-7.184,"c:n s":-7.356,"c: se":-7.356,"c:sen":-7.356,"c:nta":-7.184,"c:adi":-7.824,"w:sentailla":-8.733,"c:tai":-8.178,"c:ail":-8.733,"w:sentaidlla":-8.733,"c:aid":-8.733,"w:sentaddilla":-8.733,"c:add":-8.733,"w:molezta":-8.733,"w:zentadilla":-8.733,"c:zta":-8.733,"c:n z":-8.733,"c: ze":-8.733,"c:zen":-8.733,"w:sentadiya":-8.733,"w:tuve":-6.91,"w:esguince":-7.563,"w:tobillo":-7.038,"b:tuve_un":-6.91,"b:un_esguince":-7.563,"b:esguince_de":-7.563,"b:de_tobillo":-7.038,"c: tu":-6.797,"c:tuv":-6.91,"c:uve":-6.91,"c:ve ":-6.91,"c:e u":-6.797,"c: un":-6.797,"c:un ":-6.797,"c:esg":-6.91,"c:sgu":-6.91,"c:uin":-7.184,"c:ce ":-6.91,"c: de":-6.797,"c:de ":-6.797,"c:e t":-6.797,"c: to":-6.797,"c:tob":-6.91,"c:obi":-6.91,"c:bil":-7.038,"c:lo ":-6.441,"w:esgunce":-8.733,"c:gun":-8.178,"w:esgunice":-8.733,"c:uni":-8.733,"c:nic":-8.733,"c:ice":-8.733,"w:esguiince":-8.733,"c:uii":-8.178,"w:tovillo":-8.733,"c:tov":-8.733,"c:ovi":-8.733,"c:vil":-8.733,"w:tube":-8.733,"c:tub":-8.733,"c:ube":-8.733,"c:be ":-8.733,"w:ezguince":-8.733,"c:ezg":-8.733,"c:zgu":-8.733,"w:esguinse":-8.733,"c:ins":-8.733,"c:nse":-8.733,"c:se ":-8.733,"w:tobiyo":-8.733,"c:biy":-8.733,"c:iyo":-8.733,"c:yo ":-8.178,"w:cuello":-7.563,"w:remo":-7.184,"b:el_cuello":-7.563,"b:cuello_al":-7.563,"b:hacer_remo":-7.563,"c:cue":-7.184,"c:ell":-7.563,"c:r r":-7.184,"c: re":-7.184,"c:rem":-7.184,"c:emo":-6.797,"c:mo ":-7.184,"w:cuelo":-8.733,"c:elo":-8.733,"w:cueyo":-8.733,"c:uey":-8.733,"c:eyo":-8.733,"w:banca":-7.038,"b:hombro_en":-7.184,"b:en_press":-7.038,"b:press_banca":-7.184,"c:n p":-6.91,"c:s b":-7.184,"c:ban":-7.038,"c:anc":-6.91,"w:vanca":-8.733,"c:s v":-8.733,"c:van":-8.733,"c:z b":-8.733,"w:zona":-7.184,"b:la_zona":-7.184,"b:zona_lumbar":-7.356,"c:a z":-7.184,"c: zo":-7.184,"c:zon":-7.184,"c:ona":-7.038,"c:na ":-7.038,"w:sona":-8.733,"c:a s":-8.733,"c: so":-8.733,"c:son":-8.733,"w:izquierda":-8.178,"c:a i":-7.038,"c: iz":-7.184,"c:izq":-7.356,"c:zqu":-7.356,"c:qui":-7.563,"c:uie":-7.824,"c:ier":-7.356,"c:erd":-7.184,"c:rda":-7.038,"w:izquerda":-8.733,"c:que":-8.178,"w:izqueirda":-8.733,"c:uei":-8.733,"c:eir":-8.733,"c:ird":-8.733,"w:izquiierda":-8.733,"c:iie":-8.733,"w:isquierda":-8.733,"c: is":-8.733,"c:isq":-8.733,"c:squ":-8.733,"w:izkierda":-8.733,"c:izk":-8.733,"c:zki":-8.733,"c:kie":-8.733,"w:tiron":-7.356,"w:femoral":-8.178,"b:siento_tiron":-7.563,"b:tiron_en":-7.356,"b:el_femoral":-8.178,"c: ti":-7.356,"c:tir":-7.356,"c:iro":-7.356,"c:ron":-7.356,"c:on ":-7.356,"c:l f":-7.356,"c: fe":-7.356,"c:fem":-7.356,"c:mor":-8.178,"c:ora":-7.824,"c:ral":-7.563,"w:femral":-8.733,"c:emr":-8.178,"c:mra":-8.733,"w:femroal":-8.733,"c:roa":-8.733,"c:oal":-8.733,"w:femooral":-8.733,"c:moo":-8.733}},"condicion_medica":{"logPrior":-3.111,"logDefault":-10.096,"pesos":{"w:soy":-6.316,"w:diabetico":-7.838,"c: so":-6.137,"c:soy":-6.316,"c:oy ":-5.57,"c:y d":-6.533,"c: di":-5.775,"c:dia":-5.775,"c:iab":-6.193,"c:abe":-6.617,"c:bet":-6.383,"c:eti":-6.71,"c:tic":-6.533,"c:ico":-7.052,"c:co ":-6.455,"w:diabtico":-8.747,"c:abt":-7.198,"c:bti":-8.192,"w:diabteico":-8.747,"c:bte":-7.576,"c:tei":-8.192,"c:eic":-8.192,"w:diabeetico":-8.747,"c:bee":-7.838,"c:eet":-7.838,"w:diavetico":-8.747,"c:iav":-7.838,"c:ave":-7.838,"c:vet":-7.576,"w:zoy":-7.838,"c: zo":-7.838,"c:zoy":-7.838,"w:soll":-7.838,"c:sol":-7.838,"c:oll":-7.37,"c:ll ":-7.37,"c:l d":-8.192,"w:tengo":-4.636,"w:hipertension":-8.747,"c: te":-4.6,"c:ten":-4.489,"c:eng":-4.636,"c:ngo":-4.624,"c:go ":-4.612,"c:o h":-5.94,"c: hi":-6.252,"c:hip":-6.252,"c:ipe":-6.455,"c:per":-6.084,"c:ert":-6.617,"c:rte":-6.924,"c:ens":-6.811,"c:nsi":-7.37,"c:sio":-6.034,"c:ion":-5.51,"c:on ":-5.07,"w:hipertnsion":-8.747,"c:rtn":-8.192,"c:tns":-8.192,"w:hipertnesion":-8.747,"c:tne":-8.747,"c:nes":-8.747,"c:esi":-6.084,"w:hiperteension":-8.747,"c:tee":-8.192,"c:een":-8.192,"w:hipertenzion":-8.747,"c:enz":-8.192,"c:nzi":-8.747,"c:zio":-7.576,"w:ipertension":-8.747,"c:o i":-8.192,"c: ip":-7.838,"w:corazon":-7.052,"w:mal":-7.37,"b:tengo_el":-7.37,"b:el_corazon":-7.052,"c:o e":-5.349,"c: el":-6.533,"c:el ":-6.533,"c:l c":-6.533,"c: co":-5.94,"c:cor":-6.533,"c:ora":-6.71,"c:raz":-6.617,"c:azo":-6.924,"c:zon":-6.811,"c:n m":-6.137,"c: ma":-7.37,"c:mal":-7.37,"c:al ":-6.316,"w:corzon":-8.747,"c:orz":-8.192,"c:rzo":-8.747,"w:corzaon":-8.747,"c:rza":-7.052,"c:zao":-8.747,"c:aon":-8.192,"w:coraazon":-8.747,"c:raa":-7.838,"c:aaz":-8.192,"w:corason":-8.192,"b:el_corason":-8.192,"c:ras":-7.838,"c:aso":-8.192,"c:son":-7.838,"w:tomo":-6.034,"w:medicacion":-8.192,"w:para":-6.034,"w:presion":-6.533,"b:tomo_medicacion":-8.192,"b:medicacion_para":-8.192,"b:para_la":-6.455,"b:la_presion":-6.617,"c: to":-6.034,"c:tom":-6.034,"c:omo":-6.034,"c:mo ":-5.775,"c:o m":-7.198,"c: me":-5.814,"c:med":-6.316,"c:edi":-6.617,"c:dic":-6.533,"c:ica":-6.034,"c:cac":-8.192,"c:aci":-7.838,"c:cio":-7.052,"c:n p":-6.383,"c: pa":-5.738,"c:par":-5.775,"c:ara":-5.775,"c:ra ":-6.034,"c:a l":-6.084,"c: la":-6.084,"c:la ":-6.084,"c:a p":-5.986,"c: pr":-5.854,"c:pre":-6.137,"c:res":-6.137,"w:mediccion":-8.747,"c:icc":-7.838,"c:cci":-8.747,"w:mediccaion":-8.747,"c:cca":-8.747,"c:cai":-8.747,"c:aio":-8.747,"w:medicaacion":-8.747,"c:caa":-8.747,"c:aac":-8.747,"w:prezion":-7.838,"b:la_prezion":-8.192,"c:rez":-7.576,"c:ezi":-7.576,"w:medicasion":-8.747,"c:cas":-8.747,"c:asi":-8.747,"w:hipotiroidismo":-8.747,"c:ipo":-6.084,"c:pot":-7.198,"c:oti":-7.198,"c:tir":-7.198,"c:iro":-7.576,"c:roi":-7.838,"c:oid":-7.576,"c:idi":-7.37,"c:dis":-6.617,"c:ism":-7.37,"c:smo":-7.37,"w:hipotiridismo":-8.747,"c:iri":-8.192,"c:rid":-7.052,"w:hipotiriodismo":-8.747,"c:rio":-8.747,"c:iod":-8.747,"c:odi":-8.747,"w:hipotirooidismo":-8.747,"c:roo":-8.747,"c:ooi":-8.747,"w:hipotiroidizmo":-8.747,"c:diz":-8.192,"c:izm":-8.747,"c:zmo":-8.747,"w:ipotiroidismo":-8.747,"w:hipertenso":-8.192,"w:puedo":-5.702,"w:entrenar":-6.193,"b:hipertenso_puedo":-8.192,"b:puedo_entrenar":-6.193,"c:y h":-7.37,"c:nso":-7.198,"c:so ":-7.198,"c:o p":-5.54,"c: pu":-5.702,"c:pue":-5.702,"c:ued":-5.702,"c:edo":-5.702,"c:do ":-5.702,"c: en":-5.453,"c:ent":-6.034,"c:ntr":-6.034,"c:tre":-6.137,"c:ren":-5.94,"c:ena":-5.94,"c:nar":-6.084,"c:ar ":-6.034,"w:hiperenso":-8.747,"c:ere":-7.198,"w:hiperetnso":-8.747,"c:ret":-8.747,"c:etn":-8.192,"w:hiperttenso":-8.747,"c:rtt":-8.747,"c:tte":-7.838,"w:hipertenzo":-8.747,"c:nzo":-8.747,"c:zo ":-8.747,"c:l h":-8.747,"w:ipertenso":-8.747,"c:y i":-8.747,"w:asma":-7.576,"c:o a":-7.198,"c: as":-7.576,"c:asm":-7.576,"c:sma":-7.576,"c:ma ":-7.37,"w:tego":-8.747,"c:teg":-8.192,"c:ego":-8.747,"w:tegno":-8.747,"c:egn":-8.747,"c:gno":-8.747,"c:no ":-8.747,"w:tenngo":-8.747,"c:enn":-8.747,"c:nng":-8.747,"w:azma":-8.747,"c: az":-8.747,"c:azm":-8.747,"c:zma":-8.747,"w:operaron":-7.838,"w:hace":-6.71,"w:poco":-7.198,"b:me_operaron":-7.838,"b:hace_poco":-7.576,"c:me ":-7.198,"c:e o":-7.198,"c: op":-7.198,"c:ope":-7.198,"c:era":-7.576,"c:rar":-7.838,"c:aro":-7.576,"c:ron":-6.811,"c:n h":-7.37,"c: ha":-6.084,"c:hac":-6.252,"c:ace":-6.084,"c:ce ":-6.533,"c:e p":-7.198,"c: po":-6.383,"c:poc":-6.617,"c:oco":-7.198,"w:operron":-8.747,"c:err":-8.192,"c:rro":-8.747,"w:operraon":-8.747,"c:rra":-8.747,"c:rao":-8.747,"w:operaaron":-8.747,"c:aar":-8.747,"w:hase":-8.192,"c:has":-7.838,"c:ase":-7.838,"c:se ":-8.192,"w:ace":-8.192,"c:n a":-7.198,"c: ac":-7.838,"w:problemas":-8.747,"w:cardiacos":-7.37,"c:pro":-7.198,"c:rob":-7.37,"c:obl":-7.838,"c:ble":-8.192,"c:lem":-7.576,"c:ema":-7.37,"c:mas":-7.37,"c:as ":-6.137,"c:s c":-7.37,"c: ca":-7.198,"c:car":-7.198,"c:ard":-7.198,"c:rdi":-7.198,"c:iac":-7.198,"c:aco":-7.198,"c:cos":-7.37,"c:os ":-6.316,"w:probemas":-8.747,"c:obe":-8.192,"c:bem":-8.747,"w:probelmas":-8.747,"c:bel":-8.747,"c:elm":-8.747,"c:lma":-8.747,"w:probllemas":-8.747,"c:bll":-8.747,"c:lle":-8.747,"w:provlemas":-8.747,"c:rov":-8.747,"c:ovl":-8.747,"c:vle":-8.747,"w:problemaz":-8.747,"w:cardiacoz":-8.747,"c:maz":-8.747,"c:az ":-7.838,"c:z c":-8.747,"c:coz":-8.747,"c:oz ":-7.838,"w:resistencia":-8.747,"w:insulina":-7.37,"b:a_la":-7.198,"b:la_insulina":-7.37,"c:o r":-7.198,"c: re":-6.71,"c:sis":-7.37,"c:ist":-7.838,"c:ste":-7.838,"c:enc":-7.576,"c:nci":-7.37,"c:cia":-7.37,"c:ia ":-5.854,"c:a a":-7.052,"c: a ":-7.198,"c:a i":-7.198,"c: in":-7.198,"c:ins":-7.37,"c:nsu":-7.37,"c:sul":-7.37,"c:uli":-7.198,"c:lin":-7.198,"c:ina":-7.052,"c:na ":-5.854,"w:resisencia":-8.747,"c:ise":-7.838,"c:sen":-8.747,"w:resisetncia":-8.747,"c:set":-8.192,"c:tnc":-8.747,"w:resisttencia":-8.747,"c:stt":-8.192,"w:reziztencia":-8.747,"w:inzulina":-8.747,"c:ziz":-8.747,"c:izt":-8.747,"c:zte":-8.192,"c:inz":-8.747,"c:nzu":-8.747,"c:zul":-8.747,"w:resistensia":-8.747,"c:sia":-7.37,"w:diabetica":-7.838,"w:tipo":-6.455,"b:diabetica_tipo":-7.838,"b:tipo_2":-7.052,"c:ca ":-6.252,"c:a t":-7.052,"c: ti":-6.455,"c:tip":-6.455,"c:po ":-6.455,"c:o 2":-7.052,"c: 2 ":-7.052,"w:diabtica":-8.747,"w:diabteica":-8.747,"w:diabeetica":-8.747,"w:diavetica":-8.747,"w:colesterol":-8.747,"w:alto":-7.37,"c:o c":-7.37,"c:col":-7.37,"c:ole":-7.37,"c:les":-7.576,"c:est":-6.252,"c:ter":-7.838,"c:ero":-7.576,"c:rol":-7.37,"c:ol ":-7.37,"c:l a":-7.37,"c: al":-6.252,"c:alt":-6.252,"c:lto":-6.617,"c:to ":-6.455,"w:coleserol":-8.747,"c:ese":-8.192,"c:ser":-7.838,"w:colesetrol":-8.747,"c:etr":-8.747,"c:tro":-8.747,"w:colestterol":-8.747,"w:colezterol":-8.747,"c:lez":-8.747,"c:ezt":-7.838,"w:estoy":-6.533,"w:embarazada":-7.838,"b:embarazada_puedo":-7.838,"c: es":-6.383,"c:sto":-6.383,"c:toy":-6.383,"c:y e":-6.383,"c: em":-6.924,"c:emb":-7.052,"c:mba":-7.052,"c:bar":-7.052,"c:aza":-7.37,"c:zad":-7.198,"c:ada":-6.924,"c:da ":-6.924,"w:embarzada":-8.747,"c:arz":-8.192,"w:embarzaada":-8.747,"c:zaa":-8.747,"c:aad":-8.747,"w:embaraazada":-8.747,"w:emvarazada":-8.747,"c:emv":-8.747,"c:mva":-8.747,"c:var":-8.747,"w:eztoy":-8.192,"c: ez":-8.192,"c:zto":-8.192,"w:embarasada":-8.747,"c:asa":-8.747,"c:sad":-8.747,"w:estoll":-8.192,"c:tol":-8.192,"c:l e":-8.192,"w:hernia":-8.192,"w:discal":-7.37,"b:tengo_hernia":-8.192,"c: he":-7.37,"c:her":-7.37,"c:ern":-7.576,"c:rni":-7.838,"c:nia":-7.576,"c:a d":-7.198,"c:isc":-7.37,"c:sca":-7.37,"c:cal":-7.198,"w:heria":-8.747,"c:eri":-7.052,"c:ria":-8.747,"w:herina":-8.747,"c:rin":-8.747,"w:hernnia":-8.747,"c:rnn":-8.747,"c:nni":-8.747,"w:dizcal":-8.747,"c:izc":-8.747,"c:zca":-8.747,"w:ernia":-8.747,"c: er":-8.747,"w:pastillas":-8.192,"b:tomo_pastillas":-8.192,"b:pastillas_para":-8.192,"b:para_el":-7.052,"c:pas":-7.198,"c:ast":-7.198,"c:sti":-7.576,"c:til":-7.838,"c:ill":-7.576,"c:lla":-7.37,"c:las":-7.37,"c:s p":-6.533,"c:a e":-6.617,"w:pastllas":-8.747,"c:stl":-8.192,"c:tll":-8.747,"w:pastlilas":-8.747,"c:tli":-8.747,"c:lil":-8.747,"c:ila":-8.747,"w:pastiillas":-8.747,"c:tii":-8.747,"c:iil":-8.747,"w:paztillaz":-8.747,"c:paz":-8.747,"c:azt":-8.747,"c:zti":-8.747,"c:laz":-8.747,"c:z p":-8.192,"w:pastiyas":-8.747,"c:tiy":-8.747,"c:iya":-8.747,"c:yas":-8.747,"w:epilepsia":-8.747,"c: ep":-6.71,"c:epi":-7.37,"c:pil":-7.37,"c:ile":-7.838,"c:lep":-8.192,"c:eps":-8.192,"c:psi":-7.838,"w:epilpsia":-8.747,"c:ilp":-8.192,"c:lps":-8.747,"w:epilpesia":-8.747,"c:lpe":-8.747,"c:pes":-6.924,"w:epileepsia":-8.747,"c:lee":-8.747,"c:eep":-8.747,"w:epilepzia":-8.747,"c:epz":-8.747,"c:pzi":-8.747,"c:zia":-8.747,"w:alta":-7.37,"c:lta":-7.37,"c:ta ":-7.37,"w:preion":-8.747,"c:rei":-8.192,"c:eio":-8.747,"w:preison":-8.747,"c:eis":-8.747,"c:iso":-8.747,"w:pression":-8.747,"c:ess":-8.747,"c:ssi":-8.747,"w:trigliceridos":-8.747,"w:altos":-7.37,"c:o t":-7.198,"c: tr":-7.198,"c:tri":-7.198,"c:rig":-7.198,"c:igl":-7.198,"c:gli":-7.198,"c:lic":-7.838,"c:ice":-8.192,"c:cer":-6.71,"c:ido":-7.198,"c:dos":-7.37,"c:s a":-7.37,"c:tos":-7.37,"w:triglieridos":-8.747,"c:lie":-8.192,"c:ier":-8.747,"w:trigliecridos":-8.747,"c:iec":-8.747,"c:ecr":-8.747,"c:cri":-8.747,"w:triglicceridos":-8.747,"c:cce":-8.747,"w:trigliceridoz":-8.747,"w:altoz":-8.747,"c:doz":-8.747,"c:z a":-8.747,"c:toz":-8.747,"w:trigliseridos":-8.747,"c:lis":-8.747,"w:enfermedad":-8.192,"w:renal":-7.576,"c:enf":-6.924,"c:nfe":-6.924,"c:fer":-6.924,"c:erm":-7.576,"c:rme":-8.192,"c:eda":-7.198,"c:dad":-6.924,"c:ad ":-6.924,"c:d r":-7.576,"c:nal":-7.576,"w:enferedad":-8.192,"c:red":-8.192,"w:enferemdad":-8.192,"c:rem":-8.192,"c:emd":-8.192,"c:mda":-8.192,"w:enfermmedad":-8.192,"c:rmm":-8.192,"c:mme":-8.192,"w:tuve":-7.052,"w:cirugia":-7.576,"w:mes":-7.052,"b:tuve_una":-7.052,"b:una_cirugia":-7.576,"b:cirugia_hace":-7.838,"b:hace_un":-7.198,"b:un_mes":-7.052,"c: tu":-6.924,"c:tuv":-7.052,"c:uve":-7.052,"c:ve ":-7.052,"c:e u":-6.252,"c: un":-5.814,"c:una":-6.193,"c:a c":-6.533,"c: ci":-7.052,"c:cir":-7.052,"c:iru":-7.198,"c:rug":-7.37,"c:ugi":-7.198,"c:gia":-7.052,"c:a h":-7.052,"c:un ":-6.924,"c:mes":-7.052,"c:es ":-6.137,"w:cirgia":-8.747,"c:irg":-8.192,"c:rgi":-8.747,"w:cirguia":-8.747,"c:rgu":-8.747,"c:gui":-8.747,"c:uia":-8.747,"w:ciruugia":-8.747,"c:ruu":-8.747,"c:uug":-8.747,"w:tube":-8.747,"c:tub":-8.747,"c:ube":-8.747,"c:be ":-8.747,"w:mez":-8.747,"c:mez":-8.747,"c:ez ":-7.838,"w:sirugia":-8.747,"c:a s":-8.747,"c: si":-8.747,"c:sir":-8.747,"w:postparto":-7.576,"w:hacer":-7.198,"w:pesas":-7.052,"b:estoy_en":-7.198,"b:en_postparto":-7.576,"b:postparto_puedo":-7.576,"b:puedo_hacer":-7.198,"b:hacer_pesas":-7.37,"c:en ":-6.924,"c:pos":-7.052,"c:ost":-7.052,"c:stp":-7.37,"c:tpa":-7.37,"c:art":-7.052,"c:rto":-6.924,"c:er ":-6.924,"c:r p":-6.924,"c: pe":-6.924,"c:esa":-7.052,"c:sas":-7.052,"w:postarto":-8.747,"c:sta":-8.192,"c:tar":-8.747,"w:postaprto":-8.747,"c:tap":-8.747,"c:apr":-8.747,"c:prt":-8.747,"w:postpparto":-8.747,"c:tpp":-8.747,"c:ppa":-8.747,"w:poztparto":-8.747,"w:pezaz":-8.747,"c:poz":-8.747,"c:ozt":-8.747,"c:ztp":-8.747,"c:pez":-8.747,"c:eza":-8.747,"c:zaz":-8.747,"w:haser":-8.747,"w:acer":-8.747,"w:betabloqueantes":-8.747,"c:o b":-7.198,"c: be":-7.198,"c:eta":-7.052,"c:tab":-7.198,"c:abl":-7.198,"c:blo":-7.198,"c:loq":-7.576,"c:oqu":-7.838,"c:que":-7.576,"c:uea":-7.37,"c:ean":-7.052,"c:ant":-7.052,"c:nte":-7.052,"c:tes":-6.71,"w:betabloueantes":-8.747,"c:lou":-8.192,"c:oue":-8.747,"w:betablouqeantes":-8.747,"c:ouq":-8.747,"c:uqe":-8.747,"c:qea":-8.747,"w:betabloqqueantes":-8.747,"c:oqq":-8.747,"c:qqu":-8.747,"w:vetavloqueantes":-8.747,"c:o v":-8.747,"c: ve":-8.747,"c:tav":-8.747,"c:avl":-8.747,"c:vlo":-8.747,"w:betabloqueantez":-8.747,"c:tez":-8.192,"w:betablokeantes":-8.747,"c:lok":-8.747,"c:oke":-8.747,"c:kea":-8.747,"w:epoc":-7.37,"w:fuerza":-7.576,"b:tengo_epoc":-7.37,"b:epoc_puedo":-7.37,"c:epo":-7.37,"c:oc ":-7.37,"c:c p":-7.37,"c:r f":-7.37,"c: fu":-7.37,"c:fue":-7.37,"c:uer":-7.37,"c:erz":-7.576,"c:za ":-7.576,"w:entrnar":-8.747,"c:trn":-8.192,"c:rna":-8.747,"w:entrnear":-8.747,"c:rne":-8.747,"c:nea":-8.747,"c:ear":-8.747,"w:entreenar":-8.747,"c:ree":-8.747,"w:fuersa":-8.747,"c:ers":-8.747,"c:rsa":-8.747,"c:sa ":-8.747,"w:diabetes":-8.747,"b:tipo_1":-7.198,"c:o d":-7.198,"c:ete":-7.576,"c:s t":-7.37,"c:o 1":-7.198,"c: 1 ":-7.198,"w:diabtes":-8.747,"w:diabtees":-8.747,"c:ees":-8.747,"w:diabeetes":-8.747,"w:diavetes":-8.747,"w:diabetez":-8.747,"c:z t":-8.747,"w:condicion":-8.747,"w:medica":-7.37,"b:tengo_una":-6.811,"c:o u":-6.811,"c:con":-7.37,"c:ond":-7.37,"c:ndi":-7.838,"c:ici":-8.192,"w:condcion":-8.747,"c:ndc":-8.192,"c:dci":-8.192,"w:condciion":-8.747,"c:cii":-8.747,"c:iio":-8.747,"w:condiicion":-8.747,"c:dii":-8.747,"c:iic":-8.747,"w:condision":-8.747,"c:isi":-8.747,"w:cronica":-7.576,"c:d c":-7.576,"c: cr":-7.576,"c:cro":-7.576,"c:oni":-7.576,"c:nic":-7.576}},"bandera_roja":{"logPrior":-3.278,"logDefault":-10.185,"pesos":{"w:duele":-7.458,"w:pecho":-5.389,"w:cuando":-6.706,"w:entreno":-8.281,"b:me_duele":-7.458,"b:duele_el":-7.458,"b:el_pecho":-5.756,"b:pecho_cuando":-7.665,"b:cuando_entreno":-8.281,"c: me":-5.002,"c:me ":-4.882,"c:e d":-5.69,"c: du":-6.544,"c:due":-6.544,"c:uel":-7.458,"c:ele":-6.621,"c:le ":-7.287,"c:e e":-5.943,"c: el":-4.826,"c:el ":-4.826,"c:l p":-5.598,"c: pe":-5.018,"c:pec":-5.236,"c:ech":-5.389,"c:cho":-5.389,"c:ho ":-5.389,"c:o c":-6.621,"c: cu":-6.706,"c:cua":-6.706,"c:uan":-6.706,"c:and":-6.341,"c:ndo":-6.281,"c:do ":-5.277,"c:o e":-6.122,"c: en":-4.84,"c:ent":-5.257,"c:ntr":-6.028,"c:tre":-6.172,"c:ren":-6.281,"c:eno":-7.665,"c:no ":-6.706,"w:enteno":-8.835,"c:nte":-8.281,"c:ten":-6.9,"w:enterno":-8.835,"c:ter":-8.835,"c:ern":-8.835,"c:rno":-8.835,"w:entrreno":-8.835,"c:trr":-8.835,"c:rre":-8.835,"w:peco":-7.14,"b:el_peco":-7.458,"c:eco":-7.14,"c:co ":-7.14,"w:siento":-6.404,"w:opresion":-8.281,"b:siento_opresion":-8.281,"b:opresion_en":-8.281,"b:en_el":-5.343,"c: si":-6.404,"c:sie":-6.404,"c:ien":-5.756,"c:nto":-5.756,"c:to ":-5.722,"c:o o":-7.287,"c: op":-7.287,"c:opr":-7.287,"c:pre":-6.471,"c:res":-6.544,"c:esi":-7.287,"c:sio":-6.341,"c:ion":-5.658,"c:on ":-5.57,"c:n e":-5.069,"c:en ":-5.121,"w:opreion":-8.835,"c:rei":-7.665,"c:eio":-8.281,"w:opreison":-8.835,"c:eis":-8.281,"c:iso":-8.281,"c:son":-7.926,"w:opression":-8.835,"c:ess":-8.281,"c:ssi":-8.281,"w:ziento":-7.926,"w:oprezion":-8.835,"c: zi":-7.926,"c:zie":-7.926,"c:rez":-7.926,"c:ezi":-8.281,"c:zio":-7.926,"w:falta":-6.281,"w:aire":-6.281,"w:subir":-7.665,"w:escaleras":-8.281,"b:me_falta":-6.706,"b:falta_el":-6.706,"b:el_aire":-6.706,"b:aire_al":-7.287,"b:al_subir":-7.665,"c:e f":-6.706,"c: fa":-6.281,"c:fal":-6.281,"c:alt":-6.281,"c:lta":-6.281,"c:ta ":-5.943,"c:a e":-6.706,"c:l a":-6.621,"c: ai":-6.281,"c:air":-6.281,"c:ire":-6.281,"c:re ":-6.281,"c:e a":-5.79,"c: al":-5.366,"c:al ":-5.366,"c:l s":-7.458,"c: su":-6.544,"c:sub":-6.706,"c:ubi":-7.458,"c:bir":-7.458,"c:ir ":-7.287,"c:r e":-6.404,"c: es":-7.458,"c:esc":-7.458,"c:sca":-7.458,"c:cal":-7.665,"c:ale":-7.926,"c:ler":-6.706,"c:era":-6.621,"c:ras":-6.404,"c:as ":-5.826,"w:escaeras":-8.835,"c:cae":-8.281,"c:aer":-8.835,"w:escaelras":-8.835,"c:ael":-8.835,"c:elr":-8.835,"c:lra":-8.835,"w:escalleras":-8.835,"c:all":-7.926,"c:lle":-8.281,"w:suvir":-8.835,"c:suv":-8.281,"c:uvi":-8.835,"c:vir":-8.835,"w:zubir":-8.835,"w:ezcaleraz":-8.835,"c:l z":-8.835,"c: zu":-8.281,"c:zub":-8.281,"c: ez":-8.835,"c:ezc":-8.835,"c:zca":-8.835,"c:raz":-5.69,"c:az ":-7.458,"w:maree":-7.287,"w:casi":-7.458,"w:desmayo":-8.835,"b:me_maree":-7.287,"b:maree_y":-7.458,"b:y_casi":-7.665,"b:casi_me":-7.458,"c:e m":-6.074,"c: ma":-6.621,"c:mar":-6.621,"c:are":-6.621,"c:ree":-7.14,"c:ee ":-7.287,"c:e y":-7.458,"c: y ":-6.225,"c:y c":-7.458,"c: ca":-6.544,"c:cas":-7.458,"c:asi":-7.14,"c:si ":-7.458,"c:i m":-7.287,"c: de":-5.628,"c:des":-6.798,"c:esm":-7.013,"c:sma":-7.14,"c:may":-7.013,"c:ayo":-7.665,"c:yo ":-7.458,"w:desayo":-8.835,"c:esa":-7.14,"c:say":-8.835,"w:desamyo":-8.835,"c:sam":-8.835,"c:amy":-8.835,"c:myo":-8.835,"w:desmmayo":-8.835,"c:smm":-8.835,"c:mma":-8.835,"w:cazi":-8.835,"w:dezmayo":-8.835,"c:caz":-8.835,"c:azi":-8.835,"c:zi ":-8.835,"c:dez":-8.281,"c:ezm":-8.281,"c:zma":-8.281,"w:ll":-7.926,"w:desmallo":-8.835,"c:e l":-8.835,"c: ll":-7.926,"c:ll ":-7.926,"c:l c":-7.14,"c:mal":-8.281,"c:llo":-7.926,"c:lo ":-8.835,"w:duerme":-7.013,"w:brazo":-6.122,"w:izquierdo":-6.798,"b:se_me":-6.544,"b:me_duerme":-7.013,"b:duerme_el":-7.013,"b:el_brazo":-6.544,"b:brazo_izquierdo":-7.013,"c: se":-6.544,"c:se ":-6.544,"c:uer":-5.57,"c:erm":-7.013,"c:rme":-7.013,"c:l b":-5.984,"c: br":-5.984,"c:bra":-5.984,"c:azo":-5.756,"c:zo ":-5.722,"c:o i":-6.281,"c: iz":-6.404,"c:izq":-6.544,"c:zqu":-6.544,"c:qui":-6.544,"c:uie":-6.621,"c:ier":-6.404,"c:erd":-6.028,"c:rdo":-6.281,"w:izquerdo":-8.835,"c:que":-6.798,"w:izqueirdo":-8.835,"c:uei":-8.835,"c:eir":-8.835,"c:ird":-8.835,"w:izquiierdo":-8.835,"c:uii":-8.835,"c:iie":-7.926,"w:vrazo":-7.926,"b:el_vrazo":-8.281,"b:vrazo_izquierdo":-8.281,"c:l v":-7.926,"c: vr":-7.926,"c:vra":-7.926,"w:ze":-8.281,"b:ze_me":-8.281,"c: ze":-8.281,"c:ze ":-8.281,"w:braso":-7.926,"w:isquierdo":-8.281,"b:el_braso":-8.281,"b:braso_isquierdo":-8.281,"c:aso":-7.665,"c:so ":-7.14,"c: is":-8.281,"c:isq":-8.281,"c:squ":-8.281,"w:izkierdo":-8.281,"b:brazo_izkierdo":-8.281,"c:izk":-8.281,"c:zki":-8.281,"c:kie":-8.281,"w:palpitaciones":-7.926,"w:fuertes":-6.798,"c:o p":-5.658,"c: pa":-6.544,"c:pal":-6.544,"c:alp":-6.544,"c:lpi":-6.544,"c:pit":-6.544,"c:ita":-6.9,"c:tac":-7.458,"c:aci":-7.14,"c:cio":-6.9,"c:one":-6.544,"c:nes":-6.706,"c:es ":-6.074,"c:s f":-6.798,"c: fu":-5.864,"c:fue":-5.864,"c:ert":-6.225,"c:rte":-6.225,"c:tes":-6.798,"w:palpitciones":-8.281,"c:itc":-7.665,"c:tci":-8.281,"w:palpitcaiones":-8.281,"c:tca":-8.281,"c:cai":-8.281,"c:aio":-8.281,"w:palpitaaciones":-8.281,"c:taa":-7.926,"c:aac":-8.281,"w:palpitacionez":-8.281,"w:fuertez":-8.281,"c:nez":-8.281,"c:ez ":-7.665,"c:z f":-8.281,"c:tez":-8.281,"w:palpitasiones":-8.281,"c:tas":-8.281,"w:desmaye":-7.665,"w:entrenando":-7.926,"b:me_desmaye":-7.665,"c:aye":-7.458,"c:ye ":-7.458,"c:ena":-6.074,"c:nan":-7.665,"w:entreando":-8.835,"c:rea":-8.281,"c:ean":-8.281,"w:entreanndo":-8.835,"c:ann":-8.281,"c:nnd":-8.835,"w:entrennando":-8.835,"c:enn":-8.835,"c:nna":-8.835,"w:dezmaye":-8.835,"w:desmalle":-8.835,"w:dolor":-6.225,"w:sube":-7.14,"b:dolor_en":-7.287,"b:pecho_que":-7.14,"b:que_sube":-7.287,"b:sube_al":-7.14,"b:al_brazo":-7.14,"c: do":-5.943,"c:dol":-6.122,"c:olo":-6.225,"c:lor":-6.122,"c:or ":-6.028,"c:o q":-7.013,"c: qu":-7.013,"c:ue ":-7.013,"c:e s":-7.013,"c:ube":-7.013,"c:be ":-7.013,"w:door":-8.281,"c:doo":-7.665,"c:oor":-8.281,"w:doolr":-8.281,"c:ool":-8.281,"c:olr":-8.281,"c:lr ":-8.281,"w:dollor":-8.281,"c:oll":-8.281,"w:suve":-8.835,"c:uve":-8.835,"c:ve ":-8.835,"w:zube":-8.835,"c:e z":-8.835,"w:ke":-8.835,"c:o k":-8.835,"c: ke":-8.835,"c:ke ":-8.835,"w:vision":-7.458,"w:borrosa":-7.458,"w:levantar":-7.926,"b:vision_borrosa":-7.665,"b:borrosa_al":-7.458,"b:al_levantar":-7.926,"c: vi":-6.544,"c:vis":-6.798,"c:isi":-7.287,"c:n b":-7.287,"c: bo":-7.287,"c:bor":-7.287,"c:orr":-7.14,"c:rro":-7.14,"c:ros":-7.287,"c:osa":-7.287,"c:sa ":-7.14,"c:a a":-6.471,"c:l l":-7.14,"c: le":-6.544,"c:lev":-6.706,"c:eva":-6.9,"c:van":-7.287,"c:ant":-7.013,"c:nta":-6.9,"c:tar":-7.287,"c:ar ":-5.628,"w:levatar":-8.835,"c:vat":-8.281,"c:ata":-8.835,"w:levatnar":-8.835,"c:atn":-8.835,"c:tna":-8.835,"c:nar":-6.122,"w:levanntar":-8.835,"c:nnt":-8.835,"w:vorrosa":-8.835,"c:n v":-8.835,"c: vo":-8.835,"c:vor":-8.835,"w:bision":-8.835,"w:lebantar":-8.835,"c: bi":-7.14,"c:bis":-8.281,"c:leb":-8.281,"c:eba":-8.281,"c:ban":-8.281,"w:vizion":-8.835,"w:borroza":-8.835,"c:viz":-8.281,"c:izi":-8.835,"c:roz":-8.835,"c:oza":-8.835,"c:za ":-7.013,"w:no":-7.287,"w:puedo":-7.287,"w:respirar":-8.281,"w:bien":-7.458,"w:entrenar":-6.798,"b:no_puedo":-7.287,"b:puedo_respirar":-8.281,"b:bien_al":-7.458,"b:al_entrenar":-6.798,"c: no":-7.287,"c: pu":-6.621,"c:pue":-7.287,"c:ued":-7.287,"c:edo":-7.287,"c:o r":-7.287,"c: re":-6.706,"c:esp":-7.458,"c:spi":-7.926,"c:pir":-7.926,"c:ira":-7.665,"c:rar":-6.621,"c:r b":-7.458,"c:bie":-7.458,"c:n a":-6.544,"c:l e":-6.544,"w:resprar":-8.835,"c:spr":-8.281,"c:pra":-8.835,"w:respriar":-8.835,"c:pri":-8.835,"c:ria":-8.835,"c:iar":-8.835,"w:respiirar":-8.835,"c:pii":-8.281,"c:iir":-8.835,"w:vien":-8.835,"c:r v":-8.835,"c:vie":-8.835,"w:rezpirar":-8.835,"c:ezp":-8.835,"c:zpi":-8.835,"w:tengo":-7.013,"w:presion":-7.665,"w:hacer":-7.287,"w:fuerza":-7.14,"b:tengo_presion":-7.665,"b:presion_en":-7.665,"b:pecho_al":-7.14,"b:al_hacer":-7.287,"b:hacer_fuerza":-7.458,"c: te":-7.013,"c:eng":-7.013,"c:ngo":-7.013,"c:go ":-6.404,"c: pr":-7.013,"c:o a":-6.028,"c:l h":-7.14,"c: ha":-7.14,"c:hac":-7.287,"c:ace":-6.544,"c:cer":-7.14,"c:er ":-7.013,"c:r f":-7.013,"c:erz":-7.14,"c:rza":-7.14,"w:preion":-8.835,"w:preison":-8.835,"w:pression":-8.835,"w:prezion":-8.835,"w:fuersa":-8.835,"c:ers":-8.835,"c:rsa":-8.835,"w:haser":-8.835,"c:has":-8.835,"c:ase":-8.281,"c:ser":-8.835,"w:acer":-8.835,"c: ac":-7.14,"w:da":-7.287,"w:mareo":-7.287,"w:fuerte":-7.287,"w:levanto":-8.281,"w:pesas":-7.458,"b:me_da":-7.287,"b:da_mareo":-7.287,"b:mareo_fuerte":-7.287,"b:fuerte_cuando":-7.287,"b:cuando_levanto":-8.281,"c: da":-7.287,"c:da ":-7.287,"c:a m":-7.287,"c:reo":-7.287,"c:eo ":-6.404,"c:o f":-7.287,"c:te ":-7.287,"c:e c":-7.287,"c:o l":-7.013,"c:pes":-7.458,"c:sas":-7.458,"w:levnto":-8.835,"c:evn":-8.281,"c:vnt":-8.835,"w:levnato":-8.835,"c:vna":-8.835,"c:nat":-8.835,"c:ato":-8.835,"w:levaanto":-8.835,"c:vaa":-8.835,"c:aan":-8.835,"w:lebanto":-8.835,"w:pezaz":-8.835,"c:pez":-8.281,"c:eza":-8.835,"c:zaz":-8.835,"w:corazon":-7.287,"w:acelerado":-7.287,"w:con":-7.14,"w:raras":-7.287,"b:corazon_acelerado":-7.458,"b:acelerado_con":-7.287,"b:con_palpitaciones":-8.281,"b:palpitaciones_raras":-8.281,"c: co":-6.122,"c:cor":-7.14,"c:ora":-7.14,"c:zon":-7.287,"c:cel":-7.287,"c:rad":-7.14,"c:ado":-7.14,"c:con":-6.544,"c:n p":-7.14,"c:s r":-7.287,"c: ra":-7.14,"c:ara":-7.14,"w:raraz":-8.835,"c:z r":-8.835,"w:corason":-8.835,"w:aselerado":-8.835,"c: as":-8.835,"c:sel":-8.835,"w:ahogo":-7.287,"w:apenas":-7.287,"w:empiezo":-7.926,"w:caminar":-7.14,"b:me_ahogo":-7.287,"b:ahogo_apenas":-7.458,"b:apenas_empiezo":-8.281,"b:empiezo_a":-7.926,"b:a_caminar":-7.14,"c: ah":-7.287,"c:aho":-7.287,"c:hog":-7.287,"c:ogo":-7.14,"c: ap":-7.14,"c:ape":-7.14,"c:pen":-7.14,"c:nas":-7.287,"c:s e":-6.706,"c: em":-7.14,"c:emp":-7.14,"c:mpi":-7.458,"c:pie":-7.665,"c:iez":-7.665,"c:ezo":-7.458,"c: a ":-7.14,"c:a c":-7.14,"c:cam":-7.14,"c:ami":-7.14,"c:min":-7.14,"c:ina":-7.14,"w:empezo":-8.835,"c:mpe":-8.281,"w:empeizo":-8.835,"c:pei":-8.835,"c:eiz":-8.835,"c:izo":-8.835,"w:empiiezo":-8.835,"w:apenaz":-8.835,"c:naz":-8.835,"c:z e":-8.281,"w:empieso":-8.835,"c:ies":-8.835,"c:eso":-8.835,"w:aogo":-8.835,"c: ao":-8.835,"c:aog":-8.835,"w:puntadas":-8.281,"b:siento_puntadas":-8.281,"b:puntadas_fuertes":-8.281,"b:fuertes_en":-7.458,"c:pun":-7.287,"c:unt":-7.287,"c:tad":-7.926,"c:ada":-7.665,"c:das":-7.665,"w:puntdas":-8.835,"c:ntd":-8.281,"c:tda":-8.281,"w:puntdaas":-8.835,"c:daa":-8.835,"c:aas":-8.835,"w:puntaadas":-8.835,"c:aad":-8.835,"w:puntadaz":-8.835,"c:daz":-8.835,"w:nubla":-7.287,"w:vista":-7.458,"b:me_nubla":-7.287,"b:nubla_la":-7.287,"b:la_vista":-7.458,"b:vista_al":-7.458,"c:e n":-7.14,"c: nu":-7.14,"c:nub":-7.287,"c:ubl":-7.287,"c:bla":-7.287,"c:la ":-6.471,"c:a l":-7.14,"c: la":-7.14,"c:a v":-7.287,"c:ist":-7.287,"c:sta":-7.287,"w:entrnar":-8.835,"c:trn":-8.281,"c:rna":-8.835,"w:entrnear":-8.835,"c:rne":-8.835,"c:nea":-8.835,"c:ear":-8.835,"w:entreenar":-8.835,"c:een":-8.835,"w:nuvla":-8.835,"c:nuv":-8.835,"c:uvl":-8.835,"c:vla":-8.835,"w:bista":-8.835,"c:a b":-8.835,"w:vizta":-8.835,"c:izt":-8.835,"c:zta":-8.835,"w:perdi":-7.287,"w:conocimiento":-8.281,"w:gym":-7.458,"b:perdi_el":-7.287,"b:el_conocimiento":-8.281,"b:conocimiento_en":-8.281,"b:el_gym":-7.458,"c:per":-7.287,"c:rdi":-7.287,"c:di ":-7.287,"c:i e":-7.287,"c:ono":-7.287,"c:noc":-7.458,"c:oci":-7.458,"c:cim":-7.926,"c:imi":-7.926,"c:mie":-7.665,"c:l g":-7.287,"c: gy":-7.458,"c:gym":-7.458,"c:ym ":-7.458,"w:conociiento":-8.835,"c:cii":-8.281,"w:conociimento":-8.835,"c:iim":-8.835,"c:ime":-8.835,"c:men":-8.835,"w:conocimmiento":-8.835,"c:imm":-8.835,"c:mmi":-8.835,"w:conosimiento":-8.835,"c:nos":-8.835,"c:osi":-8.835,"c:sim":-8.835,"w:gllm":-8.835,"c: gl":-8.835,"c:gll":-8.835,"c:llm":-8.835,"c:lm ":-8.835,"b:dolor_de":-6.621,"b:de_pecho":-6.544,"b:pecho_y":-7.665,"b:y_falta":-7.458,"b:falta_de":-7.287,"b:de_aire":-7.287,"c:r d":-6.404,"c:de ":-6.074,"c:e p":-6.404,"c:o y":-6.544,"c:y f":-7.458,"c:a d":-7.287,"c:l f":-8.835,"b:de_peco":-8.281,"w:reposo":-8.835,"b:aire_en":-7.458,"c:n r":-7.458,"c:rep":-7.458,"c:epo":-7.926,"c:pos":-8.835,"c:oso":-8.281,"w:repso":-8.835,"c:eps":-8.281,"c:pso":-8.281,"w:repsoo":-8.835,"c:soo":-8.835,"c:oo ":-8.835,"w:repooso":-8.835,"c:poo":-8.835,"c:oos":-8.835,"w:repozo":-8.835,"c:poz":-8.835,"c:ozo":-8.835,"w:hormigueo":-7.458,"b:hormigueo_en":-7.458,"b:izquierdo_y":-7.287,"b:y_dolor":-7.013,"c: ho":-7.013,"c:hor":-7.013,"c:orm":-6.9,"c:rmi":-7.14,"c:mig":-7.287,"c:igu":-7.14,"c:gue":-7.013,"c:ueo":-6.9,"c:y d":-7.013,"w:hormgueo":-8.835,"c:rmg":-8.281,"c:mgu":-8.835,"w:hormgiueo":-8.835,"c:mgi":-8.835,"c:giu":-8.835,"c:iue":-8.835,"w:hormiigueo":-8.835,"c:mii":-8.835,"c:iig":-8.835,"c:l d":-8.835,"w:ormigueo":-8.835,"c: or":-8.835}},"datos_personales":{"logPrior":-3.317,"logDefault":-9.961,"pesos":{"w:peso":-5.435,"w:80":-7.063,"w:kilos":-6.789,"b:peso_80":-7.234,"c: pe":-5.142,"c:pes":-5.318,"c:eso":-5.404,"c:so ":-5.346,"c:o 8":-6.398,"c: 80":-7.063,"c:80 ":-6.398,"c:0 k":-6.117,"c: ki":-6.058,"c:kil":-6.32,"c:ilo":-6.247,"c:los":-6.32,"c:os ":-4.862,"w:kios":-8.057,"c:kio":-7.441,"c:ios":-6.32,"w:kiols":-8.057,"c:iol":-8.057,"c:ols":-8.057,"c:ls ":-8.057,"w:killos":-8.057,"c:ill":-8.057,"c:llo":-8.057,"w:pezo":-6.917,"w:kiloz":-7.702,"c:pez":-6.789,"c:ezo":-6.247,"c:zo ":-6.18,"c:loz":-7.702,"c:oz ":-6.574,"w:quilos":-7.702,"c:0 q":-7.702,"c: qu":-7.063,"c:qui":-7.702,"c:uil":-7.702,"w:tengo":-5.64,"w:32":-7.063,"w:anos":-5.466,"b:tengo_32":-7.702,"b:32_anos":-7.441,"c: te":-5.189,"c:ten":-5.466,"c:eng":-5.64,"c:ngo":-5.466,"c:go ":-5.318,"c:o 3":-7.063,"c: 32":-7.063,"c:32 ":-7.063,"c:2 a":-5.761,"c: an":-5.012,"c:ano":-5.291,"c:nos":-5.466,"w:tego":-7.234,"c:teg":-6.574,"c:ego":-7.234,"w:tegno":-7.234,"c:egn":-7.234,"c:gno":-7.234,"c:no ":-6.574,"w:tenngo":-7.234,"c:enn":-7.063,"c:nng":-7.234,"w:anoz":-7.063,"c:noz":-7.063,"w:anios":-6.482,"c:ani":-6.398,"c:nio":-6.398,"w:mido":-5.719,"w:1.75":-7.702,"c: mi":-5.567,"c:mid":-5.567,"c:ido":-5.719,"c:do ":-5.054,"c:o 1":-5.435,"c: 1.":-5.761,"c:1.7":-6.482,"c:.75":-7.702,"c:75 ":-7.702,"w:mid":-8.057,"c:id ":-8.057,"c:d 1":-8.057,"w:middo":-8.057,"c:idd":-8.057,"c:ddo":-8.057,"w:45":-7.063,"w:95":-7.063,"b:tengo_45":-7.702,"b:45_anios":-7.234,"b:anios_y":-7.234,"b:y_peso":-6.789,"b:peso_95":-7.234,"c:o 4":-7.063,"c: 45":-7.063,"c:45 ":-7.063,"c:5 a":-7.063,"c:s y":-6.058,"c: y ":-5.498,"c:y p":-6.117,"c:o 9":-7.063,"c: 95":-7.063,"c:95 ":-7.063,"w:anioz":-8.611,"b:y_pezo":-8.057,"c:ioz":-8.611,"c:z y":-7.702,"w:ll":-7.234,"b:ll_peso":-8.057,"c:s l":-7.702,"c: ll":-5.949,"c:ll ":-6.676,"c:l p":-7.702,"w:soy":-6.18,"w:principiante":-7.702,"c: so":-6.002,"c:soy":-6.18,"c:oy ":-5.719,"c: pr":-6.917,"c:pri":-6.917,"c:rin":-6.917,"c:inc":-7.063,"c:nci":-7.063,"c:cip":-7.441,"c:ipi":-7.441,"c:pia":-7.234,"c:ian":-7.063,"c:ant":-6.917,"c:nte":-6.32,"c:te ":-6.917,"w:princiiante":-8.611,"c:cii":-8.057,"c:iia":-8.611,"w:princiipante":-8.611,"c:iip":-8.611,"c:ipa":-8.611,"c:pan":-8.611,"w:princippiante":-8.611,"c:ipp":-8.611,"c:ppi":-8.611,"w:zoy":-7.702,"c: zo":-7.702,"c:zoy":-7.702,"w:prinsipiante":-8.611,"c:ins":-8.611,"c:nsi":-8.057,"c:sip":-8.611,"w:soll":-7.702,"c:sol":-7.702,"c:oll":-7.441,"w:llevo":-6.676,"w:entrenando":-7.234,"b:llevo_2":-7.063,"b:2_anos":-7.063,"b:anos_entrenando":-7.702,"c:lle":-6.398,"c:lev":-6.676,"c:evo":-6.398,"c:vo ":-6.32,"c:o 2":-6.117,"c: 2 ":-6.789,"c:s e":-6.247,"c: en":-5.291,"c:ent":-6.002,"c:ntr":-6.002,"c:tre":-6.117,"c:ren":-6.247,"c:ena":-6.676,"c:nan":-7.063,"c:and":-6.917,"c:ndo":-6.789,"w:entreando":-8.611,"c:rea":-8.057,"c:ean":-8.057,"w:entreanndo":-8.611,"c:ann":-8.611,"c:nnd":-8.611,"w:entrennando":-8.611,"c:nna":-8.611,"w:llebo":-8.057,"c:leb":-8.057,"c:ebo":-8.057,"c:bo ":-8.057,"c:z e":-8.057,"w:yevo":-8.057,"c: ye":-8.057,"c:yev":-8.057,"w:avanzado":-7.702,"c:y a":-6.32,"c: av":-6.917,"c:ava":-6.917,"c:van":-6.917,"c:anz":-7.234,"c:nza":-7.441,"c:zad":-7.234,"c:ado":-6.398,"w:avanado":-8.611,"c:ana":-8.057,"c:nad":-7.234,"w:avanazdo":-8.611,"c:naz":-7.441,"c:azd":-8.611,"c:zdo":-8.611,"w:avanzzado":-8.611,"c:nzz":-8.611,"c:zza":-8.611,"w:abanzado":-8.611,"c: ab":-8.611,"c:aba":-8.611,"c:ban":-8.611,"w:avansado":-8.611,"c:ans":-8.611,"c:nsa":-8.057,"c:sad":-8.611,"c:l a":-8.057,"w:19":-7.063,"b:tengo_19":-7.702,"b:19_anos":-7.441,"c: 19":-7.063,"c:19 ":-7.063,"c:9 a":-7.063,"w:60":-7.234,"w:kg":-6.247,"w:165":-7.234,"b:peso_60":-8.057,"b:60_kg":-7.441,"b:kg_mido":-7.441,"b:mido_165":-7.234,"c:o 6":-5.85,"c: 60":-7.234,"c:60 ":-6.482,"c: kg":-6.247,"c:kg ":-6.247,"c:g m":-7.234,"c: 16":-7.234,"c:165":-7.234,"c:65 ":-7.234,"w:pes":-8.057,"c:es ":-6.676,"c:s 6":-8.611,"w:pesso":-8.057,"c:ess":-8.057,"c:sso":-8.057,"w:qug":-7.702,"c:qug":-7.702,"c:ug ":-7.702,"w:nunca":-7.234,"w:he":-7.441,"w:entrenado":-8.057,"b:nunca_he":-7.441,"c: nu":-7.234,"c:nun":-7.234,"c:unc":-7.234,"c:nca":-7.234,"c:ca ":-7.234,"c:a h":-7.441,"c: he":-7.441,"c:he ":-7.441,"c:e e":-7.234,"w:entrnado":-8.611,"c:trn":-8.057,"c:rna":-7.234,"w:entrneado":-8.611,"c:rne":-8.611,"c:nea":-8.611,"c:ead":-8.611,"w:entreenado":-8.611,"c:ree":-8.611,"c:een":-8.611,"c:a e":-8.611,"c: e ":-8.611,"w:meses":-6.917,"w:gym":-6.917,"b:llevo_6":-7.702,"b:6_meses":-6.917,"b:meses_en":-6.917,"b:en_el":-6.247,"b:el_gym":-6.917,"c: 6 ":-6.789,"c:6 m":-6.789,"c: me":-6.789,"c:mes":-6.917,"c:ese":-6.917,"c:ses":-6.917,"c:en ":-5.949,"c:n e":-6.247,"c: el":-6.247,"c:el ":-6.247,"c:l g":-6.247,"c: gy":-6.917,"c:gym":-6.917,"c:ym ":-6.917,"w:llvo":-8.611,"c:llv":-8.057,"c:lvo":-8.611,"w:llveo":-8.611,"c:lve":-8.611,"c:veo":-8.611,"c:eo ":-8.611,"w:lleevo":-8.611,"c:lee":-8.611,"c:eev":-8.611,"w:mezez":-8.611,"c:mez":-8.611,"c:eze":-8.611,"c:zez":-8.611,"c:ez ":-8.611,"w:gllm":-8.611,"c: gl":-8.611,"c:gll":-8.611,"c:llm":-8.611,"c:lm ":-8.611,"w:50":-7.063,"b:tengo_50":-7.702,"b:50_anos":-7.441,"c:o 5":-6.482,"c: 50":-7.063,"c:50 ":-7.063,"c:0 a":-7.063,"w:1.80":-7.063,"w:78":-7.063,"b:mido_1.80":-7.441,"b:1.80_y":-7.234,"b:peso_78":-7.234,"b:78_kg":-7.234,"c:1.8":-7.063,"c:.80":-7.063,"c:0 y":-7.234,"c:o 7":-6.247,"c: 78":-7.063,"c:78 ":-7.063,"c:8 k":-7.234,"c:0 l":-8.611,"c:8 q":-8.611,"w:28":-6.789,"w:70":-6.789,"w:1.72":-6.789,"b:tengo_28":-7.234,"b:28_anos":-7.063,"b:anos_peso":-7.063,"b:peso_70":-6.917,"b:70_kilos":-7.063,"b:kilos_y":-7.234,"b:y_mido":-6.398,"b:mido_1.72":-6.789,"c: 28":-6.789,"c:28 ":-6.789,"c:8 a":-6.789,"c:s p":-6.917,"c: 70":-6.789,"c:70 ":-6.789,"c:y m":-6.398,"c:.72":-6.789,"c:72 ":-6.789,"c:z p":-8.611,"b:ll_mido":-8.057,"c:l m":-8.057,"w:intermedio":-7.702,"w:gimnasio":-6.789,"b:intermedio_en":-7.702,"b:el_gimnasio":-7.234,"c:y i":-7.234,"c: in":-7.063,"c:int":-7.063,"c:ter":-7.063,"c:erm":-7.441,"c:rme":-7.702,"c:med":-7.441,"c:edi":-7.234,"c:dio":-7.063,"c:io ":-5.949,"c:o e":-6.482,"c: gi":-6.32,"c:gim":-6.32,"c:imn":-6.32,"c:mna":-6.482,"c:nas":-6.398,"c:asi":-6.676,"c:sio":-6.574,"w:interedio":-8.611,"c:ere":-8.057,"c:red":-8.611,"w:interemdio":-8.611,"c:rem":-8.611,"c:emd":-8.611,"c:mdi":-8.611,"w:intermmedio":-8.611,"c:rmm":-8.611,"c:mme":-8.611,"w:gimnazio":-8.057,"c:azi":-8.057,"c:zio":-8.057,"c:l i":-8.611,"w:edad":-7.063,"w:37":-7.063,"w:85":-7.063,"b:edad_37":-7.063,"b:37_peso":-7.234,"b:peso_85":-7.234,"c: ed":-7.063,"c:eda":-7.063,"c:dad":-7.063,"c:ad ":-7.063,"c:d 3":-7.063,"c: 37":-7.063,"c:37 ":-7.063,"c:7 p":-7.063,"c: 85":-7.063,"c:85 ":-7.063,"c:5 k":-6.574,"c:5 q":-8.057,"w:62":-6.676,"w:empiezo":-7.234,"w:cero":-6.789,"b:tengo_62":-6.676,"b:62_anos":-6.917,"b:anos_y":-7.063,"b:y_empiezo":-7.441,"b:empiezo_de":-7.234,"b:de_cero":-6.789,"c: 62":-6.676,"c:62 ":-6.676,"c:y e":-6.789,"c: em":-6.676,"c:emp":-6.676,"c:mpi":-6.917,"c:pie":-7.063,"c:iez":-7.063,"c:o d":-6.676,"c: de":-6.676,"c:de ":-6.676,"c:e c":-6.789,"c: ce":-6.789,"c:cer":-6.789,"c:ero":-6.676,"c:ro ":-6.676,"w:empezo":-8.611,"c:mpe":-8.057,"w:empeizo":-8.611,"c:pei":-8.611,"c:eiz":-8.611,"c:izo":-8.611,"w:empiiezo":-8.611,"c:pii":-8.611,"c:iie":-8.611,"w:empieso":-8.611,"c:ies":-8.611,"w:sero":-8.611,"c:e s":-8.611,"c: se":-8.611,"c:ser":-8.611,"c:l e":-8.611,"w:55":-7.063,"w:1.60":-7.063,"b:peso_55":-7.702,"b:55_kg":-7.234,"b:kg_y":-7.441,"b:mido_1.60":-7.063,"c: 55":-7.063,"c:55 ":-7.063,"c:g y":-7.234,"c:1.6":-7.063,"c:.60":-7.063,"c:s 5":-8.611,"c:g l":-8.611,"w:entreno":-7.234,"w:casa":-7.441,"w:con":-7.234,"w:mancuernas":-8.611,"b:entreno_en":-7.234,"b:en_casa":-7.441,"b:casa_con":-7.441,"c:eno":-7.234,"c:n c":-7.234,"c: ca":-7.234,"c:cas":-7.441,"c:asa":-7.441,"c:sa ":-7.441,"c:a c":-7.234,"c: co":-6.398,"c:con":-7.234,"c:on ":-7.234,"c:n m":-7.234,"c: ma":-7.234,"c:man":-7.234,"c:anc":-7.234,"c:ncu":-7.234,"c:cue":-7.702,"c:uer":-8.057,"c:ern":-7.702,"c:as ":-7.441,"w:mancurnas":-8.611,"c:cur":-8.057,"c:urn":-8.611,"w:mancurenas":-8.611,"c:ure":-8.611,"w:mancueernas":-8.611,"c:uee":-8.611,"c:eer":-8.611,"w:caza":-8.611,"w:mancuernaz":-8.611,"c:caz":-8.611,"c:aza":-8.611,"c:za ":-8.611,"c:az ":-8.611,"w:voy":-7.234,"w:completo":-6.917,"b:voy_a":-7.234,"b:a_un":-6.917,"b:un_gimnasio":-7.702,"b:gimnasio_completo":-7.702,"c: vo":-7.063,"c:voy":-7.234,"c: a ":-6.917,"c:a u":-6.917,"c: un":-6.917,"c:un ":-6.917,"c:n g":-6.917,"c:o c":-6.917,"c:com":-6.917,"c:omp":-6.917,"c:mpl":-6.917,"c:ple":-6.917,"c:let":-6.917,"c:eto":-6.917,"c:to ":-6.917,"w:gimnsio":-8.611,"c:mns":-8.057,"w:gimnsaio":-8.611,"c:sai":-8.611,"c:aio":-8.611,"w:gimnaasio":-8.611,"c:naa":-8.611,"c:aas":-8.611,"w:boy":-8.611,"c: bo":-8.611,"c:boy":-8.611,"w:voll":-8.611,"c:vol":-8.611}},"disponibilidad":{"logPrior":-3.425,"logDefault":-9.962,"pesos":{"w:tengo":-5.719,"w:dias":-5.499,"b:tengo_3":-8.057,"b:3_dias":-7.442,"c: te":-5.405,"c:ten":-5.532,"c:eng":-5.719,"c:ngo":-5.467,"c:go ":-5.346,"c:o 3":-7.235,"c: 3 ":-6.398,"c:3 d":-7.235,"c: di":-4.828,"c:dia":-5.013,"c:ias":-5.499,"c:as ":-5.375,"w:tego":-7.703,"c:teg":-7.063,"c:ego":-7.703,"w:tegno":-7.703,"c:egn":-7.703,"c:gno":-7.703,"c:no ":-5.949,"w:tenngo":-7.703,"c:enn":-7.703,"c:nng":-7.703,"w:diaz":-6.917,"c:iaz":-6.917,"c:az ":-6.79,"w:puedo":-5.346,"w:entrenar":-6.79,"w:veces":-6.398,"w:por":-5.949,"w:semana":-5.761,"b:puedo_entrenar":-6.79,"b:entrenar_4":-7.442,"b:4_veces":-7.442,"b:veces_por":-6.79,"b:por_semana":-6.398,"c: pu":-5.265,"c:pue":-5.319,"c:ued":-5.346,"c:edo":-5.319,"c:do ":-5.291,"c:o e":-6.248,"c: en":-5.499,"c:ent":-5.19,"c:ntr":-5.64,"c:tre":-5.899,"c:ren":-5.899,"c:ena":-6.575,"c:nar":-6.398,"c:ar ":-5.949,"c:r 4":-6.398,"c: 4 ":-6.398,"c:4 v":-7.063,"c: ve":-6.002,"c:vec":-6.181,"c:ece":-6.002,"c:ces":-6.181,"c:es ":-4.935,"c:s p":-6.118,"c: po":-5.761,"c:por":-5.949,"c:or ":-5.949,"c:r s":-6.118,"c: se":-5.499,"c:sem":-5.64,"c:ema":-5.532,"c:man":-5.567,"c:ana":-5.532,"c:na ":-5.499,"w:entrnar":-8.057,"b:puedo_entrnar":-8.057,"c:trn":-7.442,"c:rna":-8.057,"w:entrnear":-8.057,"b:puedo_entrnear":-8.057,"c:rne":-6.79,"c:nea":-8.057,"c:ear":-8.057,"w:entreenar":-8.057,"b:puedo_entreenar":-8.057,"c:ree":-8.057,"c:een":-8.057,"w:beces":-7.703,"b:beces_por":-8.057,"c:4 b":-8.612,"c: be":-7.703,"c:bec":-7.703,"w:vecez":-7.703,"w:zemana":-7.235,"b:vecez_por":-8.057,"b:por_zemana":-8.057,"c:cez":-7.703,"c:ez ":-6.575,"c:z p":-7.703,"c:r z":-7.703,"c: ze":-7.063,"c:zem":-7.235,"w:veses":-7.703,"b:veses_por":-8.057,"c:ves":-6.79,"c:ese":-7.703,"c:ses":-6.917,"w:solo":-6.32,"w:hora":-6.483,"b:solo_tengo":-8.057,"b:tengo_1":-7.703,"b:1_hora":-7.235,"c: so":-5.949,"c:sol":-5.949,"c:olo":-6.118,"c:lo ":-6.118,"c:o t":-6.181,"c:o 1":-7.063,"c: 1 ":-7.063,"c:1 h":-7.235,"c: ho":-6.483,"c:hor":-6.483,"c:ora":-6.32,"c:ra ":-6.32,"w:zolo":-7.703,"c: zo":-7.442,"c:zol":-7.442,"w:ora":-8.057,"c:1 o":-8.612,"c: or":-8.057,"w:entreno":-6.575,"w:lunes":-7.235,"w:miercoles":-8.057,"w:viernes":-7.442,"b:entreno_lunes":-7.235,"b:lunes_miercoles":-8.057,"c:eno":-6.248,"c:o l":-7.063,"c: lu":-7.063,"c:lun":-7.063,"c:une":-7.063,"c:nes":-6.248,"c:s m":-7.235,"c: mi":-5.603,"c:mie":-7.063,"c:ier":-6.398,"c:erc":-7.442,"c:rco":-7.703,"c:col":-7.442,"c:ole":-7.235,"c:les":-6.575,"c:s v":-7.442,"c: vi":-7.235,"c:vie":-7.235,"c:ern":-6.79,"w:mieroles":-8.612,"c:ero":-8.057,"c:rol":-8.612,"w:mierocles":-8.612,"c:roc":-8.612,"c:ocl":-8.612,"c:cle":-8.612,"w:mierccoles":-8.612,"c:rcc":-8.612,"c:cco":-8.612,"w:biernes":-8.612,"c:s b":-8.612,"c: bi":-8.612,"c:bie":-8.612,"w:lunez":-8.612,"w:miercolez":-8.612,"w:viernez":-8.612,"c:nez":-7.703,"c:z m":-8.612,"c:lez":-8.057,"c:z v":-8.612,"w:dispongo":-8.612,"b:de_5":-6.483,"b:5_dias":-6.676,"c:dis":-6.248,"c:isp":-6.248,"c:spo":-6.398,"c:pon":-6.398,"c:ong":-7.703,"c:o d":-7.235,"c: de":-6.118,"c:de ":-6.118,"c:e 5":-6.483,"c: 5 ":-6.483,"c:5 d":-6.483,"w:dispngo":-8.612,"c:spn":-8.057,"c:png":-8.612,"w:dispnogo":-8.612,"c:pno":-8.612,"c:nog":-8.612,"c:ogo":-8.612,"w:dispoongo":-8.612,"c:poo":-8.612,"c:oon":-8.612,"w:dizpongo":-8.612,"b:5_diaz":-8.057,"c:diz":-7.703,"c:izp":-7.703,"c:zpo":-7.703,"w:poco":-7.442,"w:tiempo":-8.612,"b:tengo_poco":-7.442,"c:o p":-7.442,"c:poc":-7.442,"c:oco":-7.442,"c:co ":-7.442,"c: ti":-7.442,"c:tie":-7.442,"c:iem":-8.057,"c:emp":-8.612,"c:mpo":-8.057,"c:po ":-7.703,"w:tiepo":-8.612,"c:iep":-8.057,"c:epo":-8.612,"w:tiepmo":-8.612,"c:epm":-8.612,"c:pmo":-8.612,"c:mo ":-8.612,"w:tiemmpo":-8.612,"c:emm":-8.612,"c:mmp":-8.612,"w:ir":-6.398,"w:nada":-7.235,"w:mas":-7.442,"b:puedo_ir":-6.676,"b:ir_2":-7.235,"b:2_dias":-7.442,"b:dias_nada":-7.442,"b:nada_mas":-7.442,"c:o i":-6.398,"c: ir":-6.398,"c:ir ":-6.398,"c:r 2":-7.235,"c: 2 ":-6.398,"c:2 d":-7.235,"c:s n":-7.442,"c: na":-7.235,"c:nad":-7.235,"c:ada":-7.235,"c:da ":-7.235,"c:a m":-7.235,"c: ma":-6.398,"c:mas":-7.442,"w:pudo":-8.612,"c:pud":-8.057,"c:udo":-8.612,"w:pudeo":-8.612,"c:ude":-8.612,"c:deo":-8.612,"c:eo ":-8.612,"w:pueedo":-8.612,"c:uee":-8.612,"c:eed":-8.612,"w:maz":-8.612,"c:z n":-8.612,"c:maz":-8.612,"w:todos":-7.442,"b:todos_los":-7.442,"b:los_dias":-7.442,"c: to":-7.235,"c:tod":-7.235,"c:odo":-7.235,"c:dos":-7.442,"c:os ":-5.679,"c:s l":-7.235,"c: lo":-7.235,"c:los":-7.442,"c:s d":-6.32,"w:enteno":-8.057,"c:nte":-6.483,"w:enterno":-8.057,"c:ter":-8.057,"c:rno":-8.057,"w:entrreno":-8.057,"c:trr":-8.057,"c:rre":-8.057,"w:todoz":-8.612,"w:loz":-8.612,"c:doz":-8.612,"c:oz ":-7.063,"c:z l":-8.612,"c:loz":-8.612,"c:z d":-7.703,"w:fines":-7.442,"b:solo_fines":-7.442,"b:fines_de":-7.442,"c:o f":-7.235,"c: fi":-7.235,"c:fin":-7.235,"c:ine":-7.235,"c:e s":-7.442,"w:semna":-8.612,"c:emn":-7.703,"c:mna":-8.057,"w:semnaa":-8.612,"c:naa":-8.612,"c:aa ":-8.612,"w:semaana":-8.612,"c:maa":-8.612,"c:aan":-8.612,"w:finez":-8.612,"c:e z":-8.612,"w:45":-7.235,"w:minutos":-6.79,"w:sesion":-7.442,"b:tengo_45":-7.235,"b:por_sesion":-7.442,"c:o 4":-7.235,"c: 45":-7.235,"c:45 ":-7.235,"c:5 m":-7.235,"c:min":-5.851,"c:inu":-6.181,"c:nut":-6.398,"c:uto":-6.181,"c:tos":-6.248,"c:esi":-7.442,"c:sio":-7.442,"c:ion":-7.235,"c:on ":-6.575,"w:mintos":-7.703,"c:int":-7.063,"c:nto":-6.79,"w:mintuos":-7.703,"c:ntu":-7.703,"c:tuo":-7.703,"c:uos":-7.703,"w:minuutos":-7.703,"c:nuu":-7.703,"c:uut":-7.703,"w:minutoz":-7.442,"w:zezion":-8.612,"c:toz":-7.442,"c:zez":-8.612,"c:ezi":-8.612,"c:zio":-8.612,"b:entrenar_3":-7.442,"b:3_veces":-7.442,"b:veces_a":-7.442,"b:a_la":-6.398,"b:la_semana":-6.575,"c:r 3":-6.917,"c:3 v":-7.063,"c:s a":-5.949,"c: a ":-6.398,"c:a l":-5.899,"c: la":-6.398,"c:la ":-6.398,"c:a s":-6.575,"c:3 b":-8.612,"b:la_zemana":-8.057,"c:z a":-7.442,"c:a z":-8.057,"w:cuento":-7.235,"w:con":-7.235,"w:30":-7.235,"b:solo_cuento":-7.442,"b:cuento_con":-7.235,"b:con_30":-7.235,"c:o c":-6.575,"c: cu":-7.235,"c:cue":-7.235,"c:uen":-7.235,"c:to ":-7.235,"c: co":-7.235,"c:con":-7.235,"c:n 3":-7.235,"c: 30":-7.235,"c:30 ":-7.235,"c:0 m":-6.118,"w:voy":-8.057,"w:gym":-7.235,"b:voy_4":-8.057,"b:4_dias":-7.442,"b:dias_al":-7.235,"b:al_gym":-7.235,"c: vo":-7.235,"c:voy":-7.442,"c:oy ":-7.703,"c:y 4":-7.442,"c:4 d":-7.063,"c: al":-6.483,"c:al ":-6.483,"c:l g":-7.063,"c: gy":-7.235,"c:gym":-7.235,"c:ym ":-7.235,"w:voy4":-8.612,"c:oy4":-8.612,"c:y4 ":-8.612,"w:voyy":-8.612,"c:oyy":-8.612,"c:yy ":-8.612,"w:boy":-8.612,"c: bo":-8.612,"c:boy":-8.612,"w:voll":-8.612,"w:gllm":-8.612,"c:vol":-8.612,"c:oll":-8.612,"c:ll ":-7.703,"c:l 4":-8.612,"c: gl":-8.612,"c:gll":-8.612,"c:llm":-8.612,"c:lm ":-8.612,"w:60":-7.063,"w:disponibles":-8.612,"b:tengo_60":-7.063,"b:60_minutos":-7.235,"c:o 6":-6.483,"c: 60":-7.063,"c:60 ":-7.063,"c:oni":-6.676,"c:nib":-7.063,"c:ibl":-7.235,"c:ble":-7.235,"w:dispoibles":-8.612,"c:poi":-8.057,"c:oib":-8.612,"w:dispoinbles":-8.612,"c:oin":-8.612,"c:inb":-8.612,"c:nbl":-8.612,"w:disponnibles":-8.612,"c:onn":-8.612,"c:nni":-8.612,"w:disponivles":-8.612,"c:niv":-8.057,"c:ivl":-8.612,"c:vle":-8.612,"w:dizponiblez":-8.612,"w:martes":-7.703,"w:jueves":-7.235,"b:ir_martes":-7.703,"b:martes_y":-8.057,"b:y_jueves":-7.442,"c:r m":-6.917,"c:mar":-6.917,"c:art":-7.235,"c:rte":-7.442,"c:tes":-7.442,"c:s y":-7.235,"c: y ":-6.398,"c:y j":-7.063,"c: ju":-6.917,"c:jue":-6.917,"c:uev":-7.063,"c:eve":-7.063,"w:mares":-8.612,"c:are":-8.057,"c:res":-8.612,"w:marets":-8.612,"c:ret":-8.612,"c:ets":-8.612,"c:ts ":-8.612,"w:marttes":-8.612,"c:rtt":-8.612,"c:tte":-8.612,"w:juebes":-8.612,"c:ueb":-8.612,"c:ebe":-8.612,"c:bes":-8.612,"w:martez":-8.612,"w:juevez":-8.612,"c:tez":-8.612,"c:z y":-8.612,"c:vez":-8.612,"w:ll":-8.057,"c: ll":-8.057,"c:l j":-8.612,"w:disponibilidad":-8.612,"c:ibi":-8.057,"c:bil":-7.703,"c:ili":-7.235,"c:lid":-7.063,"c:ida":-7.063,"c:dad":-7.063,"c:ad ":-7.063,"c:d d":-7.063,"w:disponiilidad":-8.612,"c:nii":-8.057,"c:iil":-8.612,"w:disponiiblidad":-8.612,"c:iib":-8.612,"c:bli":-8.612,"w:disponibbilidad":-8.612,"c:ibb":-8.612,"c:bbi":-8.612,"w:disponivilidad":-8.612,"c:ivi":-8.612,"c:vil":-8.612,"w:dizponibilidad":-8.612,"b:entreno_6":-8.057,"b:6_dias":-7.442,"b:dias_a":-7.442,"c: 6 ":-7.235,"c:6 d":-7.235,"w:media":-6.917,"w:libre":-7.063,"b:tengo_hora":-7.703,"b:hora_y":-7.235,"b:y_media":-7.063,"b:media_libre":-7.063,"c:o h":-7.063,"c:a y":-7.063,"c:y m":-7.063,"c: me":-6.917,"c:med":-6.917,"c:edi":-6.917,"c:ia ":-6.398,"c: li":-6.917,"c:lib":-7.063,"c:ibr":-7.063,"c:bre":-7.063,"c:re ":-6.917,"w:livre":-8.612,"c:liv":-8.612,"c:ivr":-8.612,"c:vre":-8.612,"c:l m":-8.612,"c:o o":-8.612,"w:sacar":-7.442,"w:40":-7.235,"w:dia":-7.235,"b:puedo_sacar":-7.442,"b:sacar_40":-7.442,"b:al_dia":-7.235,"c:o s":-7.442,"c: sa":-7.442,"c:sac":-7.442,"c:aca":-7.235,"c:car":-7.235,"c: 40":-7.235,"c:40 ":-7.235,"c:l d":-7.235,"w:zacar":-8.612,"c:o z":-8.612,"c: za":-8.612,"c:zac":-8.612,"w:solamente":-7.703,"b:solamente_puedo":-7.703,"b:puedo_2":-6.917,"b:2_veces":-7.442,"c:ola":-6.917,"c:lam":-7.235,"c:ame":-7.442,"c:men":-7.235,"c:te ":-6.917,"c:e p":-6.917,"c:o 2":-6.917,"c:2 v":-7.063,"w:solaente":-8.612,"c:lae":-8.057,"c:aen":-8.612,"w:solaemnte":-8.612,"c:aem":-8.612,"c:mnt":-8.612,"w:solammente":-8.612,"c:amm":-8.612,"c:mme":-8.612,"c:2 b":-8.612,"w:zolamente":-8.612}},"objetivo":{"logPrior":-3.124,"logDefault":-10.111,"pesos":{"w:quiero":-4.739,"w:ganar":-5.339,"w:masa":-7.384,"w:muscular":-6.939,"b:quiero_ganar":-6.939,"b:ganar_masa":-7.384,"b:masa_muscular":-8.207,"c: qu":-4.536,"c:qui":-4.626,"c:uie":-4.7,"c:ier":-4.473,"c:ero":-4.433,"c:ro ":-4.395,"c:o g":-5.829,"c: ga":-5.339,"c:gan":-5.339,"c:ana":-5.339,"c:nar":-5.204,"c:ar ":-4.246,"c:r m":-5.717,"c: ma":-6.048,"c:mas":-7.384,"c:asa":-5.525,"c:sa ":-5.339,"c:a m":-6.47,"c: mu":-5.496,"c:mus":-5.649,"c:usc":-5.415,"c:scu":-5.955,"c:cul":-5.717,"c:ula":-6.632,"c:lar":-6.548,"w:musclar":-8.761,"c:scl":-8.207,"c:cla":-8.761,"w:muscluar":-8.761,"c:clu":-8.761,"c:lua":-8.761,"c:uar":-8.761,"w:muscuular":-8.761,"c:cuu":-8.761,"c:uul":-8.761,"w:maza":-8.761,"w:muzcular":-8.207,"c:maz":-8.761,"c:aza":-7.213,"c:za ":-5.649,"c:muz":-7.384,"c:uzc":-7.067,"c:zcu":-7.384,"w:kiero":-5.911,"b:kiero_ganar":-7.067,"c: ki":-5.79,"c:kie":-5.869,"w:bajar":-6.048,"w:grasa":-5.911,"b:quiero_bajar":-6.724,"b:bajar_grasa":-7.384,"c:o b":-6,"c: ba":-6.048,"c:baj":-6.048,"c:aja":-5.911,"c:jar":-5.911,"c:r g":-5.753,"c: gr":-5.753,"c:gra":-5.753,"c:ras":-5.911,"w:quiro":-7.852,"c:uir":-7.213,"c:iro":-7.591,"w:quireo":-7.852,"c:ire":-7.591,"c:reo":-7.591,"c:eo ":-7.591,"w:quieero":-7.852,"c:iee":-7.591,"c:eer":-7.213,"w:vajar":-7.852,"b:quiero_vajar":-8.207,"c:o v":-6.939,"c: va":-7.852,"c:vaj":-7.852,"w:graza":-7.591,"c:raz":-7.591,"b:kiero_bajar":-7.591,"w:ponerme":-8.207,"w:fuerte":-6.548,"b:ponerme_fuerte":-8.207,"c:o p":-6.632,"c: po":-7.384,"c:pon":-7.384,"c:one":-7.852,"c:ner":-7.384,"c:erm":-7.852,"c:rme":-7.591,"c:me ":-7.384,"c:e f":-7.384,"c: fu":-5.829,"c:fue":-5.829,"c:uer":-5.911,"c:ert":-6.267,"c:rte":-6.548,"c:te ":-6.548,"w:ponrme":-8.761,"c:onr":-8.207,"c:nrm":-8.761,"w:ponreme":-8.761,"c:nre":-8.207,"c:rem":-8.761,"c:eme":-8.761,"w:poneerme":-8.761,"c:nee":-8.207,"w:busco":-6.724,"w:recomposicion":-7.852,"c: bu":-6.548,"c:bus":-6.724,"c:sco":-6.548,"c:co ":-6.048,"c:o r":-7.067,"c: re":-6.152,"c:rec":-6.47,"c:eco":-6.47,"c:com":-6.099,"c:omp":-6.47,"c:mpo":-6.398,"c:pos":-7.384,"c:osi":-7.067,"c:sic":-7.067,"c:ici":-6.632,"c:cio":-6.632,"c:ion":-6.47,"c:on ":-6.47,"w:recompsicion":-8.207,"c:mps":-7.591,"c:psi":-8.207,"w:recompsoicion":-8.207,"c:pso":-8.207,"c:soi":-8.207,"c:oic":-8.207,"w:recompoosicion":-8.207,"c:poo":-7.852,"c:oos":-8.207,"w:vusco":-8.207,"c: vu":-8.207,"c:vus":-8.207,"w:buzco":-8.207,"w:recompozicion":-8.207,"c:buz":-8.207,"c:zco":-8.207,"c:poz":-8.207,"c:ozi":-8.207,"c:zic":-8.207,"w:recomposision":-8.207,"c:sis":-8.207,"c:isi":-8.207,"c:sio":-8.207,"w:definir":-8.207,"c:o d":-6.724,"c: de":-5.955,"c:def":-7.384,"c:efi":-7.852,"c:fin":-8.207,"c:ini":-7.852,"c:nir":-7.591,"c:ir ":-7.384,"w:defnir":-8.761,"c:efn":-8.207,"c:fni":-8.207,"w:defniir":-8.761,"c:nii":-7.852,"c:iir":-8.761,"w:defiinir":-8.761,"c:fii":-8.761,"c:iin":-8.207,"w:hipertrofia":-8.207,"c:o h":-7.384,"c: hi":-7.384,"c:hip":-7.384,"c:ipe":-7.213,"c:per":-6.099,"c:rtr":-7.852,"c:tro":-7.591,"c:rof":-7.384,"c:ofi":-7.213,"c:fia":-7.213,"c:ia ":-7.213,"w:hiperrofia":-8.761,"c:err":-7.852,"c:rro":-8.761,"w:hiperrtofia":-8.761,"c:rrt":-8.761,"c:rto":-8.761,"c:tof":-8.761,"w:hiperttrofia":-8.761,"c:rtt":-8.761,"c:ttr":-8.761,"w:ipertrofia":-8.761,"c:o i":-8.761,"c: ip":-8.761,"w:salud":-7.384,"w:general":-7.852,"b:quiero_salud":-7.591,"b:salud_general":-8.207,"c:o s":-6.33,"c: sa":-6,"c:sal":-7.384,"c:alu":-7.213,"c:lud":-7.213,"c:ud ":-7.213,"c:d g":-7.213,"c: ge":-7.213,"c:gen":-7.213,"c:ene":-7.591,"c:era":-7.591,"c:ral":-6.267,"c:al ":-5.829,"w:genral":-8.761,"c:enr":-8.207,"c:nra":-8.761,"w:genreal":-8.761,"c:rea":-8.761,"c:eal":-8.761,"w:geneeral":-8.761,"w:zalud":-8.761,"c:o z":-7.852,"c: za":-7.591,"c:zal":-8.761,"w:volver":-7.384,"w:entrenar":-7.852,"b:quiero_volver":-7.591,"b:volver_a":-7.384,"b:a_entrenar":-7.852,"c: vo":-6.632,"c:vol":-6.632,"c:olv":-7.384,"c:lve":-7.384,"c:ver":-7.384,"c:er ":-6.099,"c:r a":-6.47,"c: a ":-7.213,"c:a e":-6.548,"c: en":-6.208,"c:ent":-6.048,"c:ntr":-6.632,"c:tre":-6.826,"c:ren":-6.939,"c:ena":-7.067,"w:entrnar":-8.761,"c:trn":-8.207,"c:rna":-8.761,"w:entrnear":-8.761,"c:rne":-8.761,"c:nea":-8.761,"c:ear":-8.761,"w:entreenar":-8.761,"c:ree":-8.761,"c:een":-8.761,"w:bolber":-8.761,"c: bo":-8.207,"c:bol":-8.207,"c:olb":-8.761,"c:lbe":-8.761,"c:ber":-8.761,"w:fuerza":-6.939,"b:ganar_fuerza":-6.939,"c:r f":-6.47,"c:erz":-6.939,"c:rza":-6.826,"w:fuersa":-8.207,"b:ganar_fuersa":-8.207,"c:ers":-8.207,"c:rsa":-8.207,"w:peso":-7.213,"b:bajar_de":-7.213,"b:de_peso":-7.213,"c:r d":-7.067,"c:de ":-6.548,"c:e p":-7.067,"c: pe":-6.048,"c:pes":-7.213,"c:eso":-7.213,"c:so ":-7.213,"w:kiro":-8.761,"c:kir":-8.207,"w:kireo":-8.761,"w:kieero":-8.761,"w:pezo":-8.761,"c:pez":-8.761,"c:ezo":-8.761,"c:zo ":-8.761,"w:marcar":-7.067,"w:abdominales":-8.207,"b:quiero_marcar":-7.213,"b:marcar_abdominales":-8.207,"c:o m":-7.067,"c:mar":-6.099,"c:arc":-7.067,"c:rca":-7.067,"c:car":-6.398,"c: ab":-6.548,"c:abd":-6.548,"c:bdo":-6.548,"c:dom":-6.548,"c:omi":-6.826,"c:min":-6.826,"c:ina":-6.632,"c:nal":-6.47,"c:ale":-7.067,"c:les":-7.213,"c:es ":-6,"w:abdomnales":-8.761,"c:omn":-8.207,"c:mna":-8.207,"w:abdomniales":-8.761,"c:mni":-8.761,"c:nia":-8.761,"c:ial":-8.761,"w:abdomiinales":-8.761,"c:mii":-8.761,"w:avdominales":-8.761,"c: av":-8.207,"c:avd":-8.207,"c:vdo":-8.207,"w:abdominalez":-8.761,"c:lez":-8.761,"c:ez ":-7.591,"w:objetivo":-8.207,"w:musculo":-6.47,"b:mi_objetivo":-8.207,"b:es_ganar":-7.213,"b:ganar_musculo":-6.47,"c: mi":-6.47,"c:mi ":-6.47,"c:i o":-7.067,"c: ob":-7.213,"c:obj":-7.213,"c:bje":-7.213,"c:jet":-7.384,"c:eti":-7.591,"c:tiv":-7.591,"c:ivo":-7.384,"c:vo ":-7.213,"c:o e":-6.048,"c: es":-6.208,"c:s g":-7.213,"c:ulo":-6.048,"c:lo ":-5.955,"w:objeivo":-8.761,"c:jei":-8.207,"c:eiv":-8.761,"w:objeitvo":-8.761,"c:eit":-8.761,"c:itv":-8.761,"c:tvo":-8.761,"w:objettivo":-8.761,"c:ett":-8.761,"c:tti":-8.761,"w:ovjetivo":-8.761,"c: ov":-8.761,"c:ovj":-8.761,"c:vje":-8.761,"w:objetibo":-8.761,"c:tib":-8.761,"c:ibo":-8.761,"c:bo ":-8.761,"w:ez":-8.207,"w:muzculo":-7.852,"b:ganar_muzculo":-7.852,"c: ez":-7.852,"c:z g":-8.761,"w:perder":-6.47,"w:corporal":-6.826,"b:quiero_perder":-7.384,"b:perder_grasa":-6.632,"b:grasa_corporal":-8.207,"c:erd":-6.47,"c:rde":-6.47,"c:der":-6.47,"c:a c":-7.213,"c: co":-6.152,"c:cor":-6.548,"c:orp":-6.548,"c:rpo":-6.724,"c:por":-6.826,"c:ora":-6.724,"w:corpral":-8.761,"c:rpr":-8.207,"c:pra":-8.761,"w:corproal":-8.761,"c:pro":-8.761,"c:roa":-8.761,"c:oal":-8.761,"w:corpooral":-8.761,"c:oor":-8.761,"b:perder_graza":-8.207,"w:maxima":-7.067,"b:busco_ganar":-7.384,"b:fuerza_maxima":-7.852,"c:max":-7.067,"c:axi":-7.067,"c:xim":-7.067,"c:ima":-7.067,"c:ma ":-7.067,"w:fueza":-8.761,"c:uez":-7.852,"c:eza":-8.761,"w:fuezra":-8.761,"c:ezr":-8.761,"c:zra":-8.761,"c:ra ":-8.761,"w:fuerrza":-8.761,"c:rrz":-8.761,"w:estar":-7.213,"w:sano":-7.213,"b:quiero_estar":-8.207,"b:estar_sano":-7.213,"b:sano_y":-7.384,"b:y_fuerte":-7.213,"c:est":-7.213,"c:sta":-7.213,"c:tar":-6.47,"c:r s":-7.213,"c:san":-7.213,"c:ano":-7.067,"c:no ":-7.067,"c:o y":-7.213,"c: y ":-6.048,"c:y f":-7.213,"w:eztar":-8.761,"w:zano":-8.761,"c:ezt":-8.761,"c:zta":-8.761,"c:r z":-8.761,"c:zan":-8.761,"w:ll":-7.852,"c:o l":-6.47,"c: ll":-7.852,"c:ll ":-7.852,"c:l f":-8.761,"w:retomar":-7.384,"w:entrenamiento":-8.207,"w:despues":-7.591,"w:tiempo":-7.384,"b:retomar_el":-7.384,"b:el_entrenamiento":-8.207,"b:despues_de":-7.591,"b:de_tiempo":-7.384,"c:ret":-7.384,"c:eto":-7.384,"c:tom":-7.384,"c:oma":-7.384,"c:r e":-7.384,"c: el":-7.384,"c:el ":-7.384,"c:l e":-7.384,"c:nam":-8.207,"c:ami":-7.852,"c:mie":-7.591,"c:ien":-7.384,"c:nto":-7.384,"c:to ":-7.384,"c:des":-7.591,"c:esp":-7.591,"c:spu":-7.591,"c:pue":-7.384,"c:ues":-7.591,"c:s d":-7.591,"c:e t":-7.384,"c: ti":-7.384,"c:tie":-7.384,"c:iem":-7.384,"c:emp":-7.384,"c:po ":-7.384,"w:entrenmiento":-8.761,"c:enm":-8.207,"c:nmi":-8.761,"w:entrenmaiento":-8.761,"c:nma":-8.761,"c:mai":-8.761,"c:aie":-8.761,"w:entrenaamiento":-8.761,"c:naa":-8.761,"c:aam":-8.761,"w:dezpuez":-8.761,"c:dez":-8.761,"c:ezp":-8.761,"c:zpu":-8.761,"c:z d":-8.761,"w:panza":-6.398,"b:bajar_la":-6.939,"b:la_panza":-6.398,"b:panza_y":-7.067,"b:y_ganar":-6.939,"c:r l":-6.724,"c: la":-6,"c:la ":-6,"c:a p":-6,"c: pa":-6,"c:pan":-6.099,"c:anz":-6.398,"c:nza":-6.398,"c:a y":-6.939,"c:y g":-6.939,"w:musulo":-8.207,"b:ganar_musulo":-8.207,"c:usu":-7.591,"c:sul":-8.207,"w:musuclo":-8.207,"b:ganar_musuclo":-8.207,"c:suc":-8.207,"c:ucl":-8.207,"c:clo":-8.207,"w:muscculo":-8.207,"b:ganar_muscculo":-8.207,"c:scc":-8.207,"c:ccu":-8.207,"w:pansa":-7.591,"b:la_pansa":-7.591,"c:ans":-7.591,"c:nsa":-7.384,"c:a l":-8.761,"c:l g":-8.761,"w:meta":-7.213,"b:mi_meta":-7.213,"b:meta_es":-7.384,"c:i m":-7.213,"c: me":-7.213,"c:met":-6.939,"c:eta":-7.067,"c:ta ":-7.213,"c:s r":-7.384,"c:n c":-7.213,"c:z r":-8.761,"w:aumentar":-7.591,"w:volumen":-7.213,"b:quiero_aumentar":-7.852,"b:aumentar_volumen":-7.852,"b:volumen_muscular":-7.384,"c:o a":-7.067,"c: au":-7.067,"c:aum":-7.067,"c:ume":-6.398,"c:men":-6.548,"c:nta":-7.384,"c:r v":-7.213,"c:olu":-7.067,"c:lum":-7.067,"c:en ":-6.47,"c:n m":-7.067,"w:aumetar":-8.761,"w:aumetnar":-8.761,"c:etn":-8.761,"c:tna":-8.761,"w:aumenntar":-8.761,"c:enn":-8.761,"c:nnt":-8.761,"w:bolumen":-8.761,"c:r b":-8.761,"w:tonificar":-7.591,"b:quiero_tonificar":-7.852,"b:tonificar_y":-7.852,"b:y_perder":-7.213,"c:o t":-7.067,"c: to":-7.067,"c:ton":-7.067,"c:oni":-7.067,"c:nif":-7.384,"c:ifi":-7.591,"c:fic":-7.384,"c:ica":-7.213,"c:r y":-7.213,"c:y p":-7.213,"w:toniicar":-8.761,"c:iic":-8.761,"w:toniifcar":-8.761,"c:iif":-8.761,"c:ifc":-8.761,"c:fca":-8.761,"w:tonifficar":-8.761,"c:iff":-8.761,"c:ffi":-8.761,"c:l p":-8.761,"w:como":-7.213,"w:saco":-7.384,"w:rapido":-7.852,"b:como_saco":-7.384,"b:saco_la":-7.384,"b:panza_rapido":-8.207,"c:omo":-6.548,"c:mo ":-6.548,"c:sac":-7.384,"c:aco":-7.213,"c:a r":-7.213,"c: ra":-7.213,"c:rap":-7.213,"c:api":-7.591,"c:pid":-7.852,"c:ido":-7.591,"c:do ":-7.384,"w:rapdo":-8.761,"c:apd":-8.207,"c:pdo":-8.761,"w:rapdio":-8.761,"c:pdi":-8.761,"c:dio":-8.761,"c:io ":-8.761,"w:rapiido":-8.761,"c:pii":-8.761,"c:iid":-8.761,"w:zaco":-8.761,"c:zac":-8.761,"w:komo":-7.384,"w:sako":-7.591,"b:komo_sako":-7.591,"b:sako_la":-7.591,"c: ko":-7.384,"c:kom":-7.384,"c:sak":-7.591,"c:ako":-7.384,"c:ko ":-7.384,"w:pasa":-8.761,"c:pas":-8.207,"w:pasna":-8.761,"c:asn":-8.761,"c:sna":-8.761,"c:na ":-8.761,"w:pannsa":-8.761,"c:ann":-8.761,"c:nns":-8.761,"w:zako":-8.761,"c:zak":-8.761,"w:quomo":-8.761,"w:saquo":-8.761,"c:quo":-8.207,"c:uom":-8.761,"c:saq":-8.761,"c:aqu":-8.761,"c:uo ":-8.761,"w:quemar":-7.213,"w:abdominal":-7.852,"b:quiero_quemar":-7.213,"b:quemar_grasa":-7.384,"b:grasa_abdominal":-8.207,"c:o q":-7.213,"c:que":-7.213,"c:uem":-7.213,"c:ema":-7.067,"c:a a":-7.067,"w:abdoinal":-8.761,"c:doi":-8.207,"c:oin":-8.761,"w:abdoimnal":-8.761,"c:oim":-8.761,"c:imn":-8.761,"w:abdomminal":-8.761,"c:omm":-8.761,"c:mmi":-8.761,"w:avdominal":-8.761,"w:kemar":-8.761,"c:o k":-8.761,"c: ke":-8.761,"c:kem":-8.761,"w:kasa":-7.591,"b:musculo_en":-8.207,"b:en_kasa":-7.591,"c:n k":-7.384,"c: ka":-7.384,"c:kas":-7.591,"w:kaza":-8.761,"c:kaz":-8.761,"w:quasa":-8.761,"c:n q":-8.761,"c:qua":-8.761,"c:uas":-8.761}},"evidencia":{"logPrior":-3.198,"logDefault":-10.105,"pesos":{"w:por":-5.747,"w:pones":-8.201,"w:eso":-5.579,"b:por_que":-5.905,"b:que_me":-7.378,"b:me_pones":-8.201,"b:pones_eso":-8.201,"c: po":-5.409,"c:por":-5.579,"c:or ":-5.383,"c:r q":-5.905,"c: qu":-4.831,"c:que":-4.876,"c:ue ":-4.907,"c:e m":-7.207,"c: me":-7.207,"c:me ":-5.948,"c:e p":-6.146,"c:pon":-7.585,"c:one":-7.846,"c:nes":-6.933,"c:es ":-5.042,"c:s e":-5.823,"c: es":-4.498,"c:eso":-5.579,"c:so ":-5.579,"w:poes":-8.755,"c:poe":-8.201,"c:oes":-8.755,"w:poens":-8.755,"c:oen":-8.755,"c:ens":-7.378,"c:ns ":-8.755,"w:ponnes":-8.755,"c:onn":-8.201,"c:nne":-8.755,"w:ponez":-8.755,"w:ezo":-7.207,"c:nez":-8.201,"c:ez ":-6.626,"c:z e":-7.378,"c: ez":-6.146,"c:ezo":-7.207,"c:zo ":-7.207,"w:ke":-6.626,"b:por_ke":-7.585,"c:r k":-7.585,"c: ke":-6.626,"c:ke ":-6.626,"w:estudio":-6.718,"w:te":-7.061,"w:basas":-7.378,"b:en_que":-6.542,"b:que_estudio":-8.201,"b:estudio_te":-7.846,"b:te_basas":-7.378,"c: en":-5.994,"c:en ":-5.519,"c:n q":-6.542,"c:e e":-5.241,"c:est":-5.519,"c:stu":-5.905,"c:tud":-5.863,"c:udi":-5.823,"c:dio":-5.711,"c:io ":-6.093,"c:o t":-6.392,"c: te":-7.061,"c:te ":-5.61,"c:e b":-6.542,"c: ba":-6.542,"c:bas":-6.718,"c:asa":-6.542,"c:sas":-7.207,"c:as ":-5.948,"w:estdio":-8.201,"c:std":-7.585,"c:tdi":-8.201,"w:estduio":-8.201,"c:tdu":-8.201,"c:dui":-8.201,"c:uio":-7.846,"w:estuudio":-8.201,"c:tuu":-8.201,"c:uud":-8.201,"w:vasas":-8.755,"c:e v":-8.201,"c: va":-8.201,"c:vas":-8.201,"w:eztudio":-7.846,"w:bazaz":-8.755,"c:ezt":-7.061,"c:ztu":-7.378,"c:baz":-8.201,"c:aza":-8.201,"c:zaz":-8.755,"c:az ":-7.585,"b:en_ke":-8.201,"c:n k":-8.201,"w:tiene":-7.061,"w:evidencia":-7.585,"b:eso_tiene":-7.207,"b:tiene_evidencia":-8.201,"c: ti":-6.542,"c:tie":-6.542,"c:ien":-5.078,"c:ene":-6.542,"c:ne ":-6.933,"c: ev":-6.542,"c:evi":-6.542,"c:vid":-6.542,"c:ide":-6.718,"c:den":-6.261,"c:enc":-6.542,"c:nci":-6.261,"c:cia":-5.905,"c:ia ":-5.823,"w:evidncia":-8.201,"c:idn":-7.585,"c:dnc":-8.201,"w:evidnecia":-8.201,"c:dne":-7.846,"c:nec":-7.846,"c:eci":-7.585,"w:evideencia":-8.201,"c:dee":-8.201,"c:een":-7.846,"w:ebidencia":-8.201,"c: eb":-8.201,"c:ebi":-8.201,"c:bid":-8.201,"w:evidensia":-8.201,"c:nsi":-7.585,"c:sia":-7.585,"w:donde":-8.201,"w:sacas":-7.585,"b:de_donde":-8.201,"b:sacas_eso":-7.585,"c: de":-5.823,"c:de ":-5.676,"c:e d":-6.146,"c: do":-7.378,"c:don":-7.846,"c:ond":-8.201,"c:nde":-7.846,"c:e s":-6.718,"c: sa":-7.585,"c:sac":-7.585,"c:aca":-7.378,"c:cas":-7.585,"w:dode":-8.755,"c:dod":-8.201,"c:ode":-8.755,"w:dodne":-8.755,"c:odn":-8.755,"w:donnde":-8.755,"c:nnd":-8.755,"w:zacaz":-8.755,"c:e z":-8.201,"c: za":-8.755,"c:zac":-8.755,"c:caz":-8.755,"w:muestrame":-8.755,"w:fuente":-6.718,"b:la_fuente":-7.378,"c: mu":-7.378,"c:mue":-7.378,"c:ues":-7.585,"c:str":-8.755,"c:tra":-6.933,"c:ram":-7.585,"c:ame":-6.202,"c:e l":-6.093,"c: la":-5.823,"c:la ":-6.146,"c:a f":-7.378,"c: fu":-5.676,"c:fue":-5.676,"c:uen":-5.711,"c:ent":-4.972,"c:nte":-5.333,"w:muesrame":-8.755,"c:esr":-8.201,"c:sra":-8.755,"w:muesrtame":-8.755,"c:srt":-8.755,"c:rta":-8.755,"c:tam":-8.755,"w:muesttrame":-8.755,"c:stt":-8.755,"c:ttr":-8.755,"w:mueztrame":-8.755,"c:uez":-8.755,"c:ztr":-8.755,"w:dice":-6.261,"w:ciencia":-8.201,"b:que_dice":-7.585,"b:dice_la":-7.378,"b:la_ciencia":-8.201,"c: di":-6.093,"c:dic":-6.261,"c:ice":-6.261,"c:ce ":-6.261,"c:a c":-7.378,"c: ci":-5.994,"c:cie":-5.994,"w:ciecia":-8.755,"c:iec":-8.201,"w:ciecnia":-8.755,"c:ecn":-8.755,"c:cni":-8.755,"c:nia":-8.755,"w:cienncia":-8.755,"c:enn":-8.201,"c:nnc":-8.755,"w:dise":-7.846,"w:siensia":-8.755,"c:dis":-7.846,"c:ise":-7.846,"c:se ":-5.823,"c:a s":-8.755,"c: si":-6.718,"c:sie":-7.585,"w:hay":-7.207,"w:estudios":-6.933,"w:respalden":-7.585,"b:hay_estudios":-7.378,"b:estudios_que":-7.207,"b:que_lo":-7.061,"b:lo_respalden":-7.585,"c: ha":-7.061,"c:hay":-7.207,"c:ay ":-7.061,"c:y e":-7.061,"c:ios":-6.718,"c:os ":-5.948,"c:s q":-7.207,"c: lo":-6.392,"c:lo ":-6.392,"c:o r":-6.464,"c: re":-5.784,"c:res":-6.464,"c:esp":-6.542,"c:spa":-6.718,"c:pal":-6.626,"c:ald":-6.542,"c:lde":-7.061,"w:resplden":-8.755,"c:spl":-8.201,"c:pld":-8.755,"w:respladen":-8.755,"c:pla":-8.755,"c:lad":-8.755,"c:ade":-8.755,"w:respaalden":-8.755,"c:paa":-8.755,"c:aal":-8.755,"w:eztudioz":-8.201,"w:rezpalden":-8.755,"c:ioz":-8.201,"c:oz ":-7.585,"c:z q":-8.755,"c:rez":-8.201,"c:ezp":-8.201,"c:zpa":-8.201,"w:hall":-8.755,"c:hal":-8.755,"c:all":-8.755,"c:ll ":-8.201,"c:l e":-6.392,"w:ay":-8.755,"c: ay":-8.755,"c:s k":-8.755,"w:series":-7.846,"w:no":-7.061,"b:que_2":-7.207,"b:2_series":-7.846,"b:series_y":-8.201,"b:y_no":-7.207,"b:no_5":-7.061,"c:e 2":-6.464,"c: 2 ":-7.061,"c:2 s":-7.207,"c: se":-6.202,"c:ser":-7.207,"c:eri":-5.863,"c:rie":-7.585,"c:ies":-7.585,"c:s y":-7.378,"c: y ":-7.207,"c:y n":-7.207,"c: no":-7.061,"c:no ":-7.061,"c:o 5":-7.061,"c: 5 ":-7.061,"w:seres":-8.755,"c:ere":-7.378,"w:sereis":-8.755,"c:rei":-8.755,"c:eis":-8.755,"c:is ":-8.755,"w:seriies":-8.755,"c:rii":-7.846,"c:iie":-8.201,"w:zeriez":-8.755,"c:2 z":-8.755,"c: ze":-7.846,"c:zer":-8.755,"c:iez":-8.755,"c:z y":-8.755,"w:ll":-8.755,"c:s l":-7.061,"c: ll":-8.755,"c:l n":-8.755,"w:cual":-6.464,"b:cual_es":-6.626,"b:es_la":-7.207,"b:la_evidencia":-8.201,"b:evidencia_de":-8.201,"b:de_eso":-7.207,"c: cu":-6.093,"c:cua":-6.093,"c:ual":-6.093,"c:al ":-6.464,"c:a e":-6.392,"c:a d":-7.061,"w:ez":-7.585,"b:cual_ez":-8.201,"c:z l":-8.755,"w:quien":-8.201,"b:quien_lo":-8.201,"b:lo_dice":-7.378,"c:qui":-7.846,"c:uie":-8.201,"c:n l":-6.464,"c:o d":-7.207,"w:quen":-8.755,"w:quein":-8.755,"c:uei":-8.755,"c:ein":-8.755,"c:in ":-8.755,"w:quiien":-8.755,"c:uii":-8.755,"w:kien":-8.755,"c: ki":-8.755,"c:kie":-8.755,"w:cientifico":-7.585,"b:eso_es":-7.378,"c:o e":-5.905,"c:s c":-7.585,"c:nti":-6.324,"c:tif":-6.464,"c:ifi":-5.579,"c:fic":-5.579,"c:ico":-6.542,"c:co ":-6.542,"w:cientfico":-8.201,"c:ntf":-7.585,"c:tfi":-7.585,"w:cientfiico":-8.201,"c:fii":-7.378,"c:iic":-7.207,"w:cientiifico":-8.201,"c:tii":-8.201,"c:iif":-7.846,"c:z c":-8.755,"w:sientifico":-8.201,"c:s s":-7.061,"w:porfavor":-8.755,"c:orf":-7.378,"c:rfa":-7.846,"c:fav":-8.755,"c:avo":-8.201,"c:vor":-7.846,"w:porfvor":-8.755,"c:rfv":-8.201,"c:fvo":-8.755,"w:porfvaor":-8.755,"c:fva":-8.755,"c:vao":-8.755,"c:aor":-8.755,"w:porfaavor":-8.755,"c:faa":-8.755,"c:aav":-8.755,"w:porfabor":-8.755,"c:fab":-8.755,"c:abo":-8.755,"c:bor":-8.755,"w:tienes":-7.585,"w:papers":-7.585,"b:tienes_papers":-7.585,"b:papers_o":-7.585,"c:s p":-7.585,"c: pa":-7.378,"c:pap":-7.378,"c:ape":-7.378,"c:per":-7.378,"c:ers":-7.585,"c:rs ":-7.585,"c:s o":-7.585,"c: o ":-6.718,"w:estuios":-8.755,"c:tui":-8.201,"w:estuidos":-8.755,"c:uid":-8.755,"c:ido":-8.755,"c:dos":-8.755,"w:estuddios":-8.755,"c:udd":-8.755,"c:ddi":-8.755,"w:tienez":-8.755,"w:paperz":-8.755,"c:z p":-8.755,"c:erz":-8.755,"c:rz ":-8.755,"c:z o":-8.755,"w:fuentes":-6.464,"w:usa":-7.378,"w:prime":-7.207,"w:os":-7.378,"b:fuentes_usa":-8.201,"b:usa_prime":-7.378,"b:prime_os":-7.378,"c:e f":-7.207,"c:tes":-6.324,"c:s u":-7.378,"c: us":-7.378,"c:usa":-7.378,"c:sa ":-6.626,"c:a p":-7.207,"c: pr":-7.207,"c:pri":-7.207,"c:rim":-7.207,"c:ime":-7.207,"c:e o":-7.207,"c: os":-7.378,"w:fuetes":-8.755,"c:uet":-8.201,"c:ete":-8.755,"w:fuetnes":-8.755,"c:etn":-8.755,"c:tne":-8.755,"w:fuenntes":-8.755,"c:nnt":-8.755,"w:fuentez":-7.846,"w:uza":-8.755,"w:oz":-8.755,"c:tez":-7.846,"c:z u":-8.755,"c: uz":-8.755,"c:uza":-8.755,"c:za ":-8.201,"c: oz":-8.755,"w:articulos":-7.846,"w:basa":-7.378,"w:motor":-7.061,"b:que_articulos":-8.201,"b:articulos_se":-7.846,"b:se_basa":-7.378,"b:basa_el":-7.378,"b:el_motor":-7.061,"c:e a":-6.392,"c: ar":-7.061,"c:art":-7.061,"c:rti":-7.061,"c:tic":-7.378,"c:icu":-7.585,"c:cul":-7.378,"c:ulo":-7.207,"c:los":-7.207,"c: el":-6.146,"c:el ":-6.146,"c:l m":-7.061,"c: mo":-7.061,"c:mot":-7.061,"c:oto":-7.061,"c:tor":-7.061,"w:artiulos":-8.755,"c:tiu":-8.201,"c:iul":-8.755,"w:artiuclos":-8.755,"c:iuc":-8.755,"c:ucl":-8.755,"c:clo":-8.755,"w:articculos":-8.755,"c:icc":-8.755,"c:ccu":-8.755,"w:vasa":-8.755,"w:articuloz":-8.755,"w:ze":-8.755,"w:baza":-8.755,"c:loz":-8.755,"c:z z":-8.755,"c:ze ":-7.585,"w:dame":-7.378,"w:pmid":-7.378,"w:referencia":-8.755,"b:dame_el":-7.378,"b:el_pmid":-7.378,"b:pmid_o":-7.378,"c: da":-7.378,"c:dam":-7.378,"c:l p":-7.378,"c: pm":-7.378,"c:pmi":-7.378,"c:mid":-7.378,"c:id ":-7.378,"c:d o":-7.378,"c:ref":-7.378,"c:efe":-7.378,"c:fer":-7.378,"c:ren":-8.201,"w:referncia":-8.755,"c:ern":-8.201,"c:rnc":-8.755,"w:refernecia":-8.755,"c:rne":-8.755,"w:refereencia":-8.755,"c:ree":-8.755,"w:referensia":-8.755,"w:recomiendas":-7.207,"w:cientificamente":-7.846,"b:que_recomiendas":-7.378,"b:recomiendas_eso":-7.207,"b:eso_cientificamente":-8.201,"c:e r":-7.061,"c:rec":-7.061,"c:eco":-7.061,"c:com":-7.061,"c:omi":-7.061,"c:mie":-7.061,"c:end":-6.392,"c:nda":-7.061,"c:das":-7.207,"c:o c":-6.626,"c:ica":-5.784,"c:cam":-7.207,"c:men":-7.061,"w:cientifcamente":-8.755,"c:ifc":-7.061,"c:fca":-7.585,"w:cientifciamente":-8.755,"c:fci":-7.846,"c:iam":-8.755,"w:cientifiicamente":-8.755,"w:recomiendaz":-8.755,"c:daz":-8.755,"w:sientificamente":-8.755,"c:o s":-8.201,"w:tan":-7.207,"w:seguro":-7.378,"w:ese":-6.718,"b:que_tan":-7.378,"b:tan_seguro":-7.378,"b:seguro_es":-7.378,"b:es_ese":-7.378,"b:ese_estudio":-7.061,"c:e t":-7.207,"c: ta":-7.207,"c:tan":-6.542,"c:an ":-6.542,"c:n s":-7.378,"c:seg":-7.378,"c:egu":-7.207,"c:gur":-7.207,"c:uro":-7.207,"c:ro ":-7.207,"c:ese":-6.718,"w:zeguro":-8.755,"w:eze":-8.201,"b:eze_eztudio":-8.201,"c:n z":-8.755,"c:zeg":-8.755,"c:eze":-8.201,"w:esta":-7.378,"w:verificado":-7.378,"c:sta":-6.718,"c:ta ":-7.207,"c:a v":-6.626,"c: ve":-6.261,"c:ver":-6.261,"c:rif":-6.202,"c:cad":-6.626,"c:ado":-6.464,"c:do ":-6.093,"w:verifcado":-8.201,"w:verifciado":-8.201,"c:iad":-8.201,"w:verifiicado":-8.201,"w:berificado":-8.201,"c:a b":-8.201,"c: be":-7.846,"c:ber":-7.846,"w:ezta":-8.755,"c:zta":-8.201,"w:respaldo":-7.378,"b:es_el":-7.378,"b:el_respaldo":-7.378,"c:l r":-7.207,"c:ldo":-7.207,"w:rezpaldo":-8.755,"w:acsm2026":-7.207,"w:pendiente":-7.061,"w:contrastar":-7.846,"b:que_acsm2026":-7.378,"b:acsm2026_dice":-7.378,"b:dice_pendiente":-7.207,"b:pendiente_de":-7.061,"b:de_contrastar":-7.846,"c: ac":-7.061,"c:acs":-7.207,"c:csm":-7.207,"c:sm2":-7.207,"c:m20":-7.061,"c:202":-6.464,"c:026":-6.464,"c:26 ":-6.464,"c:6 d":-7.061,"c: pe":-7.061,"c:pen":-7.061,"c:ndi":-7.061,"c:die":-7.061,"c:e c":-7.061,"c: co":-7.061,"c:con":-7.061,"c:ont":-7.061,"c:ntr":-7.061,"c:ras":-7.846,"c:ast":-7.585,"c:tar":-7.061,"c:ar ":-6.464,"w:contrstar":-8.755,"c:trs":-8.201,"c:rst":-8.755,"w:contrsatar":-8.755,"c:rsa":-8.755,"c:sat":-8.755,"c:ata":-8.755,"w:contraastar":-8.755,"c:raa":-8.755,"c:aas":-8.755,"w:aczm2026":-8.755,"w:contraztar":-8.755,"c:acz":-8.755,"c:czm":-8.755,"c:zm2":-8.755,"c:raz":-8.755,"c:azt":-8.755,"w:significa":-7.207,"w:false":-7.207,"b:que_significa":-7.378,"b:significa_verificado":-8.201,"b:verificado_false":-8.201,"b:false_en":-7.207,"b:en_las":-7.207,"b:las_fuentes":-7.207,"c:sig":-7.207,"c:ign":-7.061,"c:gni":-7.061,"c:nif":-7.061,"c:ca ":-7.061,"c:o f":-7.061,"c: fa":-6.464,"c:fal":-6.464,"c:als":-7.207,"c:lse":-7.207,"c:las":-7.207,"c:s f":-6.626,"w:zignifica":-8.755,"w:falze":-8.755,"w:laz":-8.755,"c: zi":-8.755,"c:zig":-8.755,"c:alz":-8.755,"c:lze":-8.755,"c:laz":-8.755,"c:z f":-8.201,"w:cuales":-7.378,"w:2026":-7.207,"w:faltan":-7.207,"w:verificar":-8.201,"b:cuales_fuentes":-7.378,"b:fuentes_de":-7.378,"b:de_2026":-7.207,"b:2026_faltan":-7.207,"b:faltan_verificar":-8.201,"c:ale":-7.207,"c:les":-7.378,"c:s d":-7.378,"c: 20":-7.207,"c:6 f":-7.207,"c:alt":-7.207,"c:lta":-7.207,"c:n v":-7.378,"c:car":-7.207,"w:veriicar":-8.755,"w:veriifcar":-8.755,"w:verifficar":-8.755,"c:iff":-8.755,"c:ffi":-8.755,"w:berificar":-8.755,"c:n b":-8.755,"w:cualez":-8.755,"c:lez":-8.755,"c:z d":-8.755}},"uso_app":{"logPrior":-2.888,"logDefault":-10.371,"pesos":{"w:como":-4.627,"w:registro":-7.086,"w:entrenamiento":-8.467,"b:como_registro":-7.851,"b:registro_mi":-7.851,"b:mi_entrenamiento":-8.467,"c: co":-4.377,"c:com":-4.573,"c:omo":-4.627,"c:mo ":-4.627,"c:o r":-6.984,"c: re":-5.844,"c:reg":-6.892,"c:egi":-6.892,"c:gis":-7.086,"c:ist":-6.657,"c:str":-7.086,"c:tro":-6.892,"c:ro ":-6.17,"c:o m":-5.784,"c: mi":-5.221,"c:mi ":-5.674,"c:i e":-6.807,"c: en":-6.214,"c:ent":-6.59,"c:ntr":-6.984,"c:tre":-6.984,"c:ren":-6.984,"c:ena":-8.112,"c:nam":-7.326,"c:ami":-7.644,"c:mie":-7.851,"c:ien":-7.644,"c:nto":-7.644,"c:to ":-5.756,"w:entrenmiento":-9.021,"c:enm":-8.467,"c:nmi":-9.021,"w:entrenmaiento":-9.021,"c:nma":-9.021,"c:mai":-9.021,"c:aie":-9.021,"w:entrenaamiento":-9.021,"c:naa":-7.851,"c:aam":-9.021,"w:regiztro":-8.467,"c:giz":-8.467,"c:izt":-8.112,"c:ztr":-8.467,"w:donde":-5.701,"w:guardo":-7.473,"w:rutina":-5.814,"b:mi_rutina":-6.657,"c: do":-5.623,"c:don":-5.674,"c:ond":-5.701,"c:nde":-5.674,"c:de ":-4.947,"c:e g":-7.851,"c: gu":-7.086,"c:gua":-7.086,"c:uar":-7.086,"c:ard":-7.473,"c:rdo":-7.326,"c:do ":-5.529,"c:i r":-6.308,"c: ru":-5.575,"c:rut":-5.575,"c:uti":-5.728,"c:tin":-5.507,"c:ina":-5.649,"c:na ":-4.806,"w:guado":-9.021,"c:uad":-8.467,"c:ado":-6.73,"w:guadro":-9.021,"c:adr":-9.021,"c:dro":-9.021,"w:guarrdo":-9.021,"c:arr":-9.021,"c:rrd":-9.021,"w:exporto":-7.199,"w:excel":-6.527,"b:como_exporto":-7.199,"b:exporto_a":-8.112,"b:a_excel":-7.851,"c:o e":-5.844,"c: ex":-5.814,"c:exp":-6.657,"c:xpo":-6.984,"c:por":-6.26,"c:ort":-6.17,"c:rto":-6.59,"c:o a":-6.214,"c: a ":-5.976,"c:a e":-6.26,"c:exc":-6.527,"c:xce":-6.527,"c:cel":-6.527,"c:el ":-5.363,"w:exprto":-8.467,"b:como_exprto":-8.467,"b:exprto_a":-8.467,"c:xpr":-7.851,"c:prt":-8.112,"w:exproto":-8.467,"b:como_exproto":-8.467,"b:exproto_a":-8.467,"c:pro":-6.59,"c:rot":-8.112,"c:oto":-8.112,"w:expoorto":-8.467,"b:como_expoorto":-8.467,"b:expoorto_a":-8.467,"c:poo":-8.112,"c:oor":-8.112,"w:exsel":-8.112,"c:exs":-8.112,"c:xse":-8.112,"c:sel":-8.112,"w:hago":-7.473,"w:backup":-8.467,"b:como_hago":-7.473,"c:o h":-6.73,"c: ha":-6.73,"c:hag":-7.473,"c:ago":-7.326,"c:go ":-7.326,"c:o b":-6.892,"c: ba":-7.473,"c:bac":-7.473,"c:ack":-7.851,"c:cku":-8.112,"c:kup":-7.851,"c:up ":-7.473,"w:bacup":-9.021,"c:acu":-8.467,"c:cup":-9.021,"w:bacukp":-9.021,"c:cuk":-9.021,"c:ukp":-9.021,"c:kp ":-9.021,"w:backkup":-9.021,"c:ckk":-9.021,"c:kku":-9.021,"w:vackup":-9.021,"c:o v":-8.467,"c: va":-9.021,"c:vac":-9.021,"w:ago":-9.021,"c: ag":-9.021,"w:bacquup":-9.021,"c:acq":-9.021,"c:cqu":-9.021,"c:quu":-8.467,"c:uup":-9.021,"w:veo":-6.527,"w:progreso":-7.326,"b:donde_veo":-6.73,"b:veo_mi":-6.892,"b:mi_progreso":-8.467,"c:e v":-6.527,"c: ve":-6.17,"c:veo":-6.527,"c:eo ":-6.17,"c:i p":-7.473,"c: pr":-5.908,"c:rog":-6.807,"c:ogr":-6.984,"c:gre":-7.086,"c:res":-6.308,"c:eso":-7.086,"c:so ":-6.59,"w:progeso":-9.021,"c:oge":-8.467,"c:ges":-9.021,"w:progerso":-9.021,"c:ger":-9.021,"c:ers":-6.892,"c:rso":-6.892,"w:progrreso":-9.021,"c:grr":-9.021,"c:rre":-9.021,"w:beo":-8.112,"b:donde_beo":-8.112,"b:beo_mi":-8.467,"c:e b":-8.112,"c: be":-7.851,"c:beo":-8.112,"w:progrezo":-8.467,"c:rez":-7.644,"c:ezo":-8.467,"c:zo ":-8.112,"w:importo":-9.021,"b:una_rutina":-6.892,"c:o i":-6.129,"c: im":-6.411,"c:imp":-6.411,"c:mpo":-6.527,"c:o u":-5.756,"c: un":-5.756,"c:una":-6.129,"c:a r":-6.657,"w:imprto":-9.021,"c:mpr":-8.467,"w:improto":-9.021,"w:impoorto":-9.021,"w:perdieron":-8.467,"w:mis":-6.411,"w:datos":-7.086,"b:mis_datos":-7.086,"c: se":-6.214,"c:se ":-7.086,"c:e p":-5.908,"c: pe":-6.17,"c:per":-6.467,"c:erd":-6.73,"c:rdi":-8.112,"c:die":-8.467,"c:ier":-8.112,"c:ero":-7.851,"c:ron":-7.644,"c:on ":-5.976,"c:n m":-6.892,"c:mis":-6.411,"c:is ":-6.214,"c:s d":-6.411,"c: da":-6.892,"c:dat":-6.892,"c:ato":-6.411,"c:tos":-6.59,"c:os ":-5.674,"w:perderon":-9.021,"c:rde":-6.984,"c:der":-9.021,"w:perdeiron":-9.021,"c:dei":-9.021,"c:eir":-9.021,"c:iro":-9.021,"w:perdiieron":-9.021,"c:dii":-9.021,"c:iie":-9.021,"w:ze":-8.467,"w:miz":-7.851,"w:datoz":-8.467,"b:miz_datoz":-8.467,"c: ze":-7.644,"c:ze ":-8.467,"c:miz":-7.851,"c:iz ":-7.644,"c:z d":-7.851,"c:toz":-8.112,"c:oz ":-7.199,"w:cambio":-7.199,"w:tema":-6.73,"b:como_cambio":-7.199,"b:cambio_el":-7.199,"b:el_tema":-7.644,"c:o c":-5.942,"c: ca":-6.73,"c:cam":-6.73,"c:amb":-7.086,"c:mbi":-7.199,"c:bio":-7.086,"c:io ":-6.05,"c: el":-5.814,"c:l t":-7.644,"c: te":-6.73,"c:tem":-6.73,"c:ema":-6.527,"c:ma ":-6.26,"w:camio":-9.021,"c:mio":-9.021,"w:camibo":-9.021,"c:mib":-9.021,"c:ibo":-9.021,"c:bo ":-7.473,"w:cambbio":-9.021,"c:mbb":-9.021,"c:bbi":-9.021,"w:camvio":-8.467,"b:como_camvio":-8.467,"b:camvio_el":-8.467,"c:amv":-8.467,"c:mvi":-8.467,"c:vio":-8.467,"w:para":-7.199,"w:sirve":-7.473,"w:formulario":-7.199,"w:inicial":-6.807,"b:para_que":-7.326,"b:que_sirve":-7.644,"b:sirve_el":-7.473,"b:el_formulario":-7.199,"b:formulario_inicial":-7.473,"c: pa":-7.199,"c:par":-7.199,"c:ara":-7.199,"c:ra ":-7.199,"c:a q":-7.326,"c: qu":-6.26,"c:que":-6.088,"c:ue ":-6.26,"c:e s":-6.527,"c: si":-7.326,"c:sir":-7.326,"c:irv":-7.326,"c:rve":-7.326,"c:ve ":-7.326,"c:e e":-6.358,"c:l f":-6.657,"c: fo":-6.214,"c:for":-5.976,"c:orm":-5.942,"c:rmu":-6.657,"c:mul":-6.984,"c:ula":-7.199,"c:lar":-6.984,"c:ari":-6.807,"c:rio":-6.657,"c: in":-6.657,"c:ini":-6.657,"c:nic":-6.807,"c:ici":-6.807,"c:cia":-6.807,"c:ial":-6.657,"c:al ":-6.129,"w:formuario":-8.467,"b:el_formuario":-8.467,"b:formuario_inicial":-8.467,"c:mua":-7.851,"w:formualrio":-8.467,"b:el_formualrio":-8.467,"b:formualrio_inicial":-8.467,"c:ual":-6.807,"c:alr":-8.467,"c:lri":-8.467,"w:formullario":-8.467,"b:el_formullario":-8.467,"b:formullario_inicial":-8.467,"c:ull":-8.467,"c:lla":-8.467,"w:sirbe":-9.021,"c:irb":-9.021,"c:rbe":-9.021,"c:be ":-9.021,"w:zirve":-9.021,"c:e z":-8.112,"c: zi":-9.021,"c:zir":-9.021,"w:inisial":-8.467,"b:formulario_inisial":-8.467,"c:nis":-8.467,"c:isi":-8.467,"c:sia":-8.467,"w:ke":-8.112,"c:a k":-9.021,"c: ke":-8.112,"c:ke ":-8.112,"w:anado":-7.644,"w:semana":-9.021,"b:como_anado":-7.644,"b:anado_una":-7.644,"c: an":-6.984,"c:ana":-6.358,"c:nad":-7.644,"c:a s":-7.851,"c:sem":-7.851,"c:man":-8.467,"w:semna":-9.021,"c:emn":-8.467,"c:mna":-8.467,"w:semnaa":-9.021,"c:aa ":-9.021,"w:semaana":-9.021,"c:maa":-8.467,"c:aan":-9.021,"w:zemana":-9.021,"c:a z":-9.021,"c:zem":-9.021,"w:word":-7.086,"b:a_word":-7.086,"c:a w":-7.086,"c: wo":-7.086,"c:wor":-7.086,"c:ord":-7.086,"c:rd ":-7.086,"w:esta":-6.527,"w:vista":-7.851,"b:donde_esta":-7.644,"b:esta_la":-7.644,"b:la_vista":-7.851,"b:vista_mi":-7.851,"c: es":-6.088,"c:est":-5.784,"c:sta":-5.784,"c:ta ":-5.814,"c:a l":-6.807,"c: la":-6.012,"c:la ":-6.012,"c:a v":-6.807,"c: vi":-7.644,"c:vis":-7.851,"c:a m":-6.467,"w:rutna":-8.112,"b:mi_rutna":-8.467,"c:utn":-7.473,"c:tna":-8.112,"w:rutnia":-8.112,"b:mi_rutnia":-8.467,"c:tni":-8.112,"c:nia":-8.112,"c:ia ":-7.199,"w:rutiina":-8.112,"b:mi_rutiina":-8.467,"c:tii":-8.112,"c:iin":-8.112,"w:bista":-9.021,"c:a b":-8.467,"c: bi":-9.021,"c:bis":-9.021,"w:ezta":-8.112,"w:vizta":-9.021,"c: ez":-7.644,"c:ezt":-7.326,"c:zta":-7.326,"c:viz":-9.021,"w:uso":-7.644,"w:pestana":-7.644,"w:personalizado":-9.021,"b:como_uso":-7.644,"b:uso_la":-7.644,"b:la_pestana":-7.644,"c: us":-6.984,"c:uso":-7.644,"c:o l":-6.892,"c:a p":-5.844,"c:pes":-7.644,"c:tan":-6.892,"c:son":-6.358,"c:ona":-6.17,"c:nal":-7.473,"c:ali":-7.199,"c:liz":-7.199,"c:iza":-6.984,"c:zad":-6.984,"w:personlizado":-9.021,"c:onl":-7.851,"c:nli":-8.467,"w:personlaizado":-9.021,"c:nla":-8.467,"c:lai":-8.467,"c:aiz":-8.467,"w:personaalizado":-9.021,"c:aal":-7.851,"w:uzo":-9.021,"w:peztana":-9.021,"w:perzonalizado":-9.021,"c: uz":-8.467,"c:uzo":-9.021,"c:pez":-9.021,"c:erz":-8.467,"c:rzo":-8.467,"c:zon":-7.851,"w:personalisado":-9.021,"c:lis":-8.467,"c:isa":-8.467,"c:sad":-8.467,"w:restauro":-7.851,"w:copia":-7.644,"w:seguridad":-9.021,"w:json":-7.086,"b:como_restauro":-7.851,"b:restauro_una":-7.851,"b:una_copia":-7.644,"b:copia_de":-7.644,"c:tau":-7.644,"c:aur":-7.644,"c:uro":-7.644,"c:a c":-6.358,"c:cop":-7.644,"c:opi":-7.644,"c:pia":-7.644,"c:a d":-7.644,"c: de":-5.674,"c:seg":-7.851,"c:egu":-7.644,"c:gur":-8.112,"c:uri":-8.467,"c:rid":-8.112,"c:ida":-7.851,"c:dad":-7.644,"c:ad ":-7.644,"c:d j":-7.644,"c: js":-7.086,"c:jso":-7.086,"w:seguidad":-9.021,"c:gui":-8.467,"c:uid":-9.021,"w:seguirdad":-9.021,"c:uir":-9.021,"c:ird":-9.021,"c:rda":-9.021,"w:segurridad":-9.021,"c:urr":-9.021,"c:rri":-9.021,"w:reztauro":-9.021,"w:zeguridad":-9.021,"w:jzon":-8.467,"c:zeg":-9.021,"c: jz":-8.467,"c:jzo":-8.467,"w:estan":-7.851,"w:ajustes":-9.021,"w:prime":-6.892,"w:os":-7.086,"b:donde_estan":-7.851,"b:estan_los":-7.851,"b:de_prime":-7.644,"b:prime_os":-7.086,"c:an ":-7.644,"c:n l":-7.086,"c: lo":-6.892,"c:los":-7.851,"c:s a":-6.59,"c: aj":-7.644,"c:aju":-7.644,"c:jus":-8.467,"c:ust":-9.021,"c:ste":-8.467,"c:tes":-8.112,"c:es ":-6.358,"c:pri":-6.892,"c:rim":-6.892,"c:ime":-6.892,"c:me ":-6.892,"c:e o":-6.358,"c: os":-7.086,"w:ajutes":-9.021,"c:jut":-8.467,"c:ute":-9.021,"w:ajutses":-9.021,"c:uts":-9.021,"c:tse":-9.021,"c:ses":-9.021,"w:ajusstes":-9.021,"c:uss":-9.021,"c:sst":-9.021,"w:eztan":-9.021,"w:loz":-9.021,"w:ajuztez":-9.021,"w:oz":-8.467,"b:prime_oz":-8.467,"c:loz":-9.021,"c:z a":-8.112,"c:juz":-9.021,"c:uzt":-9.021,"c:zte":-9.021,"c:tez":-9.021,"c:ez ":-7.851,"c: oz":-8.467,"w:creo":-7.851,"w:app":-7.851,"b:como_creo":-7.851,"b:creo_una":-7.851,"b:en_la":-7.851,"b:la_app":-7.851,"c: cr":-7.851,"c:cre":-7.851,"c:reo":-7.851,"c:en ":-6.467,"c:a a":-5.814,"c: ap":-6.984,"c:app":-7.851,"c:pp ":-7.851,"w:funciona":-7.473,"w:series":-7.644,"b:como_funciona":-7.473,"b:funciona_el":-8.467,"b:el_registro":-7.644,"b:registro_de":-7.644,"b:de_series":-7.644,"c:o f":-6.411,"c: fu":-6.411,"c:fun":-6.411,"c:unc":-6.59,"c:nci":-7.086,"c:cio":-6.892,"c:ion":-6.411,"c:l r":-7.473,"c:o d":-6.892,"c:ser":-7.473,"c:eri":-7.473,"c:rie":-7.473,"c:ies":-7.644,"w:funcona":-8.112,"b:como_funcona":-8.112,"c:nco":-7.473,"c:con":-6.59,"w:funcoina":-8.112,"b:como_funcoina":-8.112,"c:coi":-8.112,"c:oin":-8.112,"w:funciiona":-8.112,"b:como_funciiona":-8.112,"c:cii":-8.112,"c:iio":-8.112,"w:zeriez":-9.021,"c:zer":-9.021,"c:iez":-9.021,"w:funsiona":-8.112,"b:como_funsiona":-8.112,"c:uns":-8.112,"c:nsi":-7.851,"c:sio":-7.851,"w:graficos":-8.467,"b:veo_mis":-7.851,"b:mis_graficos":-8.467,"b:graficos_de":-8.467,"b:de_progreso":-7.644,"c:s g":-7.644,"c: gr":-7.473,"c:gra":-7.473,"c:raf":-7.473,"c:afi":-7.851,"c:fic":-8.112,"c:ico":-7.851,"c:cos":-7.851,"w:grafcos":-9.021,"c:afc":-8.467,"c:fco":-9.021,"w:grafcios":-9.021,"c:fci":-9.021,"c:ios":-9.021,"w:grafiicos":-9.021,"c:fii":-9.021,"c:iic":-9.021,"w:graficoz":-9.021,"c:z g":-9.021,"c:coz":-9.021,"w:puedo":-6.657,"w:importar":-6.892,"b:puedo_importar":-8.112,"b:importar_un":-8.112,"b:un_excel":-7.644,"b:excel_o":-7.644,"b:o_json":-7.644,"c: pu":-6.657,"c:pue":-6.657,"c:ued":-6.657,"c:edo":-6.657,"c:rta":-6.807,"c:tar":-6.358,"c:ar ":-6.308,"c:r u":-7.473,"c:un ":-6.892,"c:n e":-6.657,"c:l o":-7.473,"c: o ":-6.214,"c:o j":-7.473,"w:impotar":-9.021,"c:pot":-8.467,"c:ota":-9.021,"w:impotrar":-9.021,"c:otr":-9.021,"c:tra":-9.021,"c:rar":-9.021,"w:imporrtar":-9.021,"c:orr":-7.326,"c:rrt":-9.021,"w:respaldo":-9.021,"w:entrenos":-7.851,"b:como_guardo":-7.644,"b:guardo_un":-7.644,"b:de_mis":-7.851,"b:mis_entrenos":-7.851,"c:o g":-7.644,"c:n r":-6.892,"c:esp":-7.851,"c:spa":-8.467,"c:pal":-8.467,"c:ald":-8.112,"c:ldo":-7.851,"c:e m":-6.984,"c:s e":-7.851,"c:eno":-7.644,"c:nos":-7.851,"w:respldo":-9.021,"c:spl":-8.467,"c:pld":-9.021,"w:resplado":-9.021,"c:pla":-7.086,"c:lad":-9.021,"w:respaaldo":-9.021,"c:paa":-9.021,"w:rezpaldo":-9.021,"w:entrenoz":-9.021,"c:ezp":-9.021,"c:zpa":-9.021,"c:z e":-9.021,"c:noz":-9.021,"w:esto":-7.644,"c:sto":-7.644,"w:ezto":-9.021,"c:zto":-9.021,"b:funciona_prime":-8.467,"w:hacer":-7.473,"w:plataforma":-7.644,"b:que_puedo":-7.326,"b:puedo_hacer":-7.473,"b:hacer_en":-7.473,"b:en_esta":-7.326,"b:esta_plataforma":-7.851,"c:hac":-7.473,"c:ace":-6.657,"c:cer":-7.326,"c:er ":-7.199,"c:r e":-6.657,"c: pl":-7.199,"c:lat":-7.199,"c:ata":-7.199,"c:taf":-7.473,"c:afo":-7.644,"c:rma":-6.657,"w:plataorma":-9.021,"c:tao":-8.112,"c:aor":-9.021,"w:plataofrma":-9.021,"c:aof":-9.021,"c:ofr":-9.021,"c:frm":-9.021,"w:platafforma":-9.021,"c:aff":-9.021,"c:ffo":-9.021,"w:haser":-9.021,"c:has":-9.021,"c:ase":-8.467,"w:acer":-9.021,"c: ac":-6.411,"w:usa":-7.644,"w:aplicacion":-8.467,"b:como_se":-7.644,"b:se_usa":-7.644,"b:usa_la":-7.644,"b:la_aplicacion":-8.467,"c:o s":-7.644,"c:e u":-7.473,"c:usa":-7.473,"c:sa ":-6.807,"c:apl":-7.473,"c:pli":-7.473,"c:lic":-7.473,"c:ica":-7.851,"c:cac":-8.467,"c:aci":-8.112,"w:apliccion":-9.021,"c:icc":-8.467,"c:cci":-9.021,"w:apliccaion":-9.021,"c:cca":-9.021,"c:cai":-9.021,"c:aio":-9.021,"w:aplicaacion":-9.021,"c:caa":-8.467,"c:aac":-8.467,"w:uza":-9.021,"c:o z":-9.021,"c:uza":-9.021,"c:za ":-8.467,"w:aplicasion":-9.021,"c:cas":-9.021,"c:asi":-9.021,"w:debo":-7.644,"w:completar":-7.473,"b:debo_completar":-7.644,"b:completar_el":-7.473,"c:deb":-7.644,"c:ebo":-7.644,"c:omp":-7.473,"c:mpl":-7.473,"c:ple":-7.473,"c:let":-7.473,"c:eta":-7.473,"w:devo":-9.021,"c:dev":-9.021,"c:evo":-9.021,"c:vo ":-9.021,"w:contacto":-8.112,"w:martin":-6.807,"w:reyes":-7.851,"b:como_contacto":-8.112,"b:contacto_a":-8.112,"b:a_martin":-7.473,"b:martin_reyes":-7.851,"c:ont":-7.473,"c:nta":-7.851,"c:tac":-8.112,"c:act":-6.657,"c:cto":-7.644,"c: ma":-6.807,"c:mar":-6.807,"c:art":-6.807,"c:rti":-6.807,"c:in ":-6.807,"c:rey":-7.644,"c:eye":-7.644,"c:yes":-7.851,"w:contcto":-9.021,"c:ntc":-8.467,"c:tct":-9.021,"w:contcato":-9.021,"c:tca":-9.021,"c:cat":-9.021,"w:contaacto":-9.021,"c:taa":-9.021,"w:reyez":-9.021,"c:yez":-9.021,"w:relles":-9.021,"c:rel":-9.021,"c:ell":-9.021,"c:lle":-9.021,"c:les":-7.644,"w:pido":-7.473,"w:personalizada":-9.021,"w:con":-7.473,"b:donde_pido":-7.473,"b:pido_una":-7.473,"b:con_martin":-7.473,"c: pi":-7.473,"c:pid":-7.473,"c:ido":-7.473,"c:ada":-7.473,"c:da ":-7.473,"w:personlizada":-9.021,"w:personlaizada":-9.021,"w:personaalizada":-9.021,"w:perzonalizada":-9.021,"w:personalisada":-9.021,"w:color":-7.199,"w:verde":-7.326,"w:turquesa":-8.112,"b:el_color":-7.199,"b:color_o":-7.199,"b:o_tema":-7.199,"b:tema_a":-7.199,"b:a_verde":-7.326,"b:verde_o":-7.326,"b:o_turquesa":-8.112,"c:l c":-7.199,"c:col":-7.199,"c:olo":-7.199,"c:lor":-7.199,"c:or ":-7.199,"c:r o":-7.199,"c:o t":-6.527,"c:ver":-7.326,"c: tu":-7.199,"c:tur":-7.199,"c:urq":-7.326,"c:rqu":-7.644,"c:ues":-7.851,"c:esa":-7.473,"w:turqesa":-9.021,"c:rqe":-8.467,"c:qes":-9.021,"w:turqeusa":-9.021,"c:qeu":-9.021,"c:eus":-9.021,"w:turquuesa":-9.021,"c:uue":-9.021,"w:berde":-9.021,"c:ber":-9.021,"w:turqueza":-9.021,"c:uez":-9.021,"c:eza":-9.021,"w:turkesa":-9.021,"c:urk":-9.021,"c:rke":-9.021,"c:kes":-9.021,"w:e1rm":-7.326,"w:prs":-7.473,"b:mi_e1rm":-7.326,"b:e1rm_y":-7.473,"b:y_prs":-7.644,"c: e1":-7.326,"c:e1r":-7.326,"c:1rm":-7.326,"c:rm ":-7.326,"c:m y":-7.473,"c: y ":-7.473,"c:y p":-7.473,"c:prs":-7.473,"c:rs ":-7.473,"w:dode":-9.021,"c:dod":-8.467,"c:ode":-9.021,"w:dodne":-9.021,"c:odn":-9.021,"c:dne":-9.021,"c:ne ":-9.021,"w:donnde":-9.021,"c:onn":-9.021,"c:nnd":-9.021,"w:prz":-9.021,"c:prz":-9.021,"c:rz ":-9.021,"w:ll":-9.021,"c:m l":-9.021,"c: ll":-9.021,"c:ll ":-9.021,"c:l p":-9.021,"w:anamnesis":-9.021,"b:exporto_la":-7.644,"c:amn":-8.112,"c:mne":-8.467,"c:nes":-8.467,"c:esi":-8.112,"c:sis":-7.851,"w:anamesis":-9.021,"c:ame":-8.467,"c:mes":-9.021,"w:anamensis":-9.021,"c:men":-7.644,"c:ens":-9.021,"w:anamnnesis":-9.021,"c:mnn":-9.021,"c:nne":-9.021,"w:anamneziz":-9.021,"c:nez":-9.021,"c:ezi":-9.021,"c:ziz":-9.021,"w:borro":-7.644,"w:locales":-8.467,"b:como_borro":-7.644,"b:borro_mis":-7.851,"b:datos_locales":-8.467,"c: bo":-7.644,"c:bor":-7.644,"c:rro":-7.473,"c:s l":-7.644,"c:loc":-7.473,"c:oca":-7.851,"c:cal":-8.112,"c:ale":-7.851,"w:locles":-9.021,"c:ocl":-8.467,"c:cle":-9.021,"w:loclaes":-9.021,"c:cla":-9.021,"c:lae":-9.021,"c:aes":-9.021,"w:locaales":-9.021,"w:vorro":-9.021,"c: vo":-9.021,"c:vor":-9.021,"w:localez":-9.021,"c:z l":-9.021,"c:lez":-9.021,"w:formatos":-7.851,"w:acepta":-7.326,"w:csv":-7.473,"b:que_formatos":-8.112,"b:formatos_acepta":-8.112,"b:acepta_importar":-7.326,"b:importar_rutina":-7.199,"b:rutina_csv":-7.473,"b:csv_excel":-7.644,"c:e f":-7.199,"c:mat":-7.644,"c:cep":-7.326,"c:ept":-7.199,"c:pta":-7.199,"c:a i":-7.199,"c:r r":-7.199,"c: cs":-7.326,"c:csv":-7.473,"c:sv ":-7.473,"c:v e":-7.326,"w:formtos":-9.021,"c:rmt":-8.467,"c:mto":-9.021,"w:formtaos":-9.021,"c:mta":-9.021,"c:aos":-9.021,"w:formaatos":-9.021,"c:aat":-9.021,"w:csb":-9.021,"c:csb":-9.021,"c:sb ":-9.021,"c:b e":-9.021,"w:formatoz":-9.021,"w:czv":-9.021,"c: cz":-9.021,"c:czv":-9.021,"c:zv ":-9.021,"w:asepta":-9.021,"c: as":-9.021,"c:sep":-9.021,"w:resumen":-9.021,"w:actual":-6.984,"b:de_mi":-7.644,"b:rutina_actual":-7.326,"c:esu":-8.467,"c:sum":-9.021,"c:ume":-8.112,"c:n d":-7.644,"c:ctu":-6.984,"c:tua":-6.984,"w:resmen":-9.021,"c:esm":-8.467,"c:sme":-9.021,"w:resmuen":-9.021,"c:smu":-9.021,"c:mue":-9.021,"c:uen":-9.021,"w:resuumen":-9.021,"c:suu":-9.021,"c:uum":-9.021,"w:rezumen":-9.021,"c:ezu":-9.021,"c:zum":-9.021,"b:como_esta":-7.851,"b:esta_mi":-7.851}},"nutricion":{"logPrior":-3.451,"logDefault":-9.972,"pesos":{"w:como":-6.33,"w:para":-5.959,"w:ganar":-7.713,"w:masa":-7.245,"b:que_como":-7.245,"b:como_para":-7.073,"b:para_ganar":-7.713,"b:ganar_masa":-8.067,"c: qu":-5.771,"c:que":-5.815,"c:ue ":-5.815,"c:e c":-6.012,"c: co":-5.689,"c:com":-5.301,"c:omo":-5.959,"c:mo ":-5.959,"c:o p":-7.073,"c: pa":-5.959,"c:par":-5.959,"c:ara":-5.959,"c:ra ":-5.959,"c:a g":-7.073,"c: ga":-7.073,"c:gan":-7.452,"c:ana":-7.713,"c:nar":-6.127,"c:ar ":-5.356,"c:r m":-7.073,"c: ma":-7.073,"c:mas":-7.245,"c:asa":-6.585,"c:sa ":-6.585,"w:gaar":-8.622,"c:gaa":-8.067,"c:aar":-8.622,"w:gaanr":-8.622,"c:aan":-8.622,"c:anr":-8.622,"c:nr ":-8.622,"w:gannar":-8.622,"c:ann":-8.067,"c:nna":-8.622,"w:maza":-8.622,"c:maz":-8.622,"c:aza":-8.067,"c:za ":-8.067,"w:ke":-7.452,"c: ke":-7.452,"c:ke ":-7.452,"w:cuanta":-6.799,"w:proteina":-6.686,"w:necesito":-7.452,"b:cuanta_proteina":-7.713,"c: cu":-5.176,"c:cua":-5.176,"c:uan":-5.385,"c:ant":-5.224,"c:nta":-5.861,"c:ta ":-5.909,"c:a p":-6.012,"c: pr":-5.729,"c:pro":-5.729,"c:rot":-6.012,"c:ote":-6.408,"c:tei":-6.686,"c:ein":-6.258,"c:ina":-5.613,"c:na ":-5.13,"c:a n":-7.073,"c: ne":-7.073,"c:nec":-7.245,"c:ece":-7.245,"c:ces":-7.452,"c:esi":-7.245,"c:sit":-7.073,"c:ito":-7.073,"c:to ":-7.073,"w:protina":-7.713,"c:oti":-7.073,"c:tin":-6.927,"w:protiena":-7.713,"c:tie":-7.452,"c:ien":-6.408,"c:ena":-5.861,"w:proteeina":-7.713,"c:tee":-7.713,"c:eei":-7.713,"w:necezito":-8.622,"c:cez":-8.622,"c:ezi":-8.622,"c:zit":-8.622,"w:nesesito":-8.622,"c:nes":-8.622,"c:ese":-8.622,"c:ses":-8.622,"w:sirve":-6.686,"w:creatina":-7.713,"b:sirve_la":-7.452,"b:la_creatina":-7.713,"c: si":-6.068,"c:sir":-6.068,"c:irv":-6.068,"c:rve":-6.068,"c:ve ":-6.492,"c:e l":-7.073,"c: la":-7.073,"c:la ":-7.073,"c:a c":-7.073,"c: cr":-7.073,"c:cre":-7.073,"c:rea":-7.073,"c:eat":-7.452,"c:ati":-6.686,"w:creaina":-8.622,"c:eai":-8.067,"c:ain":-8.067,"w:creaitna":-8.622,"c:ait":-8.622,"c:itn":-8.622,"c:tna":-8.067,"w:creattina":-8.622,"c:att":-8.622,"c:tti":-8.622,"w:sirbe":-8.067,"c:irb":-7.713,"c:rbe":-7.713,"c:be ":-8.067,"w:zirve":-8.067,"c: zi":-7.713,"c:zir":-7.713,"w:dieta":-6.799,"w:bajar":-7.245,"w:grasa":-7.245,"b:dieta_para":-7.713,"b:para_bajar":-7.245,"b:bajar_grasa":-7.452,"c: di":-6.012,"c:die":-6.686,"c:iet":-6.799,"c:eta":-6.686,"c:a b":-7.245,"c: ba":-6.585,"c:baj":-7.245,"c:aja":-7.073,"c:jar":-7.073,"c:r g":-7.073,"c: gr":-6.408,"c:gra":-6.408,"c:ras":-7.073,"w:dita":-8.622,"c:dit":-8.067,"c:ita":-8.622,"w:ditea":-8.622,"c:ite":-7.073,"c:tea":-8.622,"c:ea ":-8.622,"w:dieeta":-8.622,"c:iee":-8.622,"c:eet":-8.622,"w:vajar":-8.622,"c:a v":-8.622,"c: va":-8.067,"c:vaj":-8.622,"w:graza":-8.622,"c:raz":-8.622,"w:cuantas":-6.585,"w:calorias":-6.927,"w:debo":-6.258,"w:comer":-7.073,"b:cuantas_calorias":-6.927,"b:debo_comer":-7.245,"c:tas":-6.585,"c:as ":-5.509,"c:s c":-5.815,"c: ca":-5.689,"c:cal":-6.012,"c:alo":-6.012,"c:lor":-6.258,"c:ori":-6.408,"c:ria":-6.585,"c:ias":-6.686,"c:s d":-5.861,"c: de":-4.697,"c:deb":-6.258,"c:ebo":-6.258,"c:bo ":-6.258,"c:o c":-7.073,"c:ome":-6.585,"c:mer":-7.073,"c:er ":-7.073,"w:caloias":-8.622,"c:loi":-7.452,"c:oia":-8.622,"w:caloiras":-8.622,"c:oir":-8.067,"c:ira":-8.067,"w:calorrias":-8.622,"c:orr":-8.067,"c:rri":-8.067,"w:devo":-7.713,"c:dev":-7.713,"c:evo":-7.713,"c:vo ":-7.713,"w:cuantaz":-8.067,"w:caloriaz":-8.067,"b:cuantaz_caloriaz":-8.067,"c:taz":-8.067,"c:az ":-7.073,"c:z c":-7.452,"c:iaz":-8.067,"c:z d":-7.452,"w:suplementos":-8.067,"w:tomo":-7.073,"b:suplementos_tomo":-8.067,"c:e s":-6.408,"c: su":-7.245,"c:sup":-7.245,"c:upl":-7.073,"c:ple":-7.073,"c:lem":-7.452,"c:eme":-7.713,"c:men":-7.073,"c:ent":-5.542,"c:nto":-5.959,"c:tos":-5.815,"c:os ":-5.415,"c:s t":-7.245,"c: to":-6.068,"c:tom":-6.068,"w:supleentos":-8.622,"c:lee":-8.067,"c:een":-6.799,"w:supleemntos":-8.622,"c:eem":-8.622,"c:emn":-8.622,"c:mnt":-8.622,"w:suplemmentos":-8.622,"c:emm":-8.622,"c:mme":-8.622,"w:zuplementoz":-8.622,"c:e z":-8.067,"c: zu":-8.622,"c:zup":-8.622,"c:toz":-7.452,"c:oz ":-7.073,"c:z t":-8.622,"w:bueno":-7.245,"w:preentreno":-7.713,"b:es_bueno":-7.452,"b:bueno_el":-7.245,"b:el_preentreno":-7.713,"c: es":-7.245,"c:es ":-6.127,"c:s b":-6.686,"c: bu":-7.245,"c:bue":-7.245,"c:uen":-7.073,"c:eno":-6.408,"c:no ":-5.65,"c:o e":-7.073,"c: el":-7.073,"c:el ":-7.073,"c:l p":-7.073,"c:pre":-7.073,"c:ree":-6.927,"c:ntr":-6.127,"c:tre":-6.191,"c:ren":-6.191,"w:preenreno":-8.622,"c:enr":-8.067,"c:nre":-8.622,"w:preenrteno":-8.622,"c:nrt":-8.622,"c:rte":-8.622,"c:ten":-6.927,"w:preenttreno":-8.622,"c:ntt":-8.622,"c:ttr":-8.622,"w:vueno":-8.622,"c:s v":-8.067,"c: vu":-8.622,"c:vue":-8.622,"w:ez":-8.622,"c: ez":-8.622,"c:ez ":-7.713,"c:z b":-8.067,"w:tomar":-6.492,"w:batido":-7.245,"w:despues":-7.245,"w:entrenar":-6.585,"b:debo_tomar":-6.686,"b:tomar_batido":-7.245,"b:batido_despues":-7.452,"b:despues_de":-7.245,"b:de_entrenar":-6.585,"c:o t":-6.492,"c:oma":-6.492,"c:mar":-6.492,"c:r b":-7.245,"c:bat":-7.245,"c:tid":-7.073,"c:ido":-7.073,"c:do ":-7.073,"c:o d":-6.408,"c:des":-6.492,"c:esp":-7.245,"c:spu":-7.245,"c:pue":-7.073,"c:ues":-7.245,"c:de ":-5.689,"c:e e":-6.33,"c: en":-6.33,"w:entrnar":-8.622,"c:trn":-8.067,"c:rna":-8.622,"w:entrnear":-8.622,"c:rne":-8.622,"c:nea":-8.622,"c:ear":-8.622,"w:entreenar":-8.622,"w:vatido":-8.622,"b:devo_tomar":-8.067,"c:r v":-8.622,"c:vat":-8.622,"w:dezpuez":-8.622,"c:dez":-8.067,"c:ezp":-8.622,"c:zpu":-8.622,"c:uez":-8.622,"w:cuantos":-6.492,"w:carbohidratos":-8.622,"w:dia":-6.927,"b:como_al":-6.927,"b:al_dia":-6.927,"c:car":-6.927,"c:arb":-7.073,"c:rbo":-7.073,"c:boh":-7.245,"c:ohi":-7.452,"c:hid":-7.713,"c:idr":-7.245,"c:dra":-7.073,"c:rat":-6.927,"c:ato":-6.927,"c:o a":-6.258,"c: al":-6.799,"c:al ":-6.33,"c:l d":-6.927,"c:dia":-6.927,"c:ia ":-6.927,"w:carbohdratos":-8.622,"c:ohd":-8.067,"c:hdr":-8.622,"w:carbohdiratos":-8.622,"c:hdi":-8.622,"c:dir":-8.622,"w:carbohiidratos":-8.622,"c:hii":-8.622,"c:iid":-8.622,"w:carvohidratos":-8.622,"c:arv":-8.622,"c:rvo":-8.622,"c:voh":-8.622,"w:cuantoz":-8.067,"w:carbohidratoz":-8.622,"w:carboidratos":-8.622,"c:boi":-8.622,"c:oid":-8.622,"w:recomiendas":-7.452,"b:me_recomiendas":-7.452,"b:una_dieta":-7.245,"c: me":-6.408,"c:me ":-6.408,"c:e r":-6.408,"c: re":-6.408,"c:rec":-6.408,"c:eco":-6.408,"c:omi":-6.799,"c:mie":-7.073,"c:end":-6.585,"c:nda":-6.408,"c:das":-6.585,"c:s u":-7.452,"c: un":-7.245,"c:una":-7.245,"c:a d":-6.068,"w:recomendas":-8.067,"b:me_recomendas":-8.067,"w:recomeindas":-8.067,"b:me_recomeindas":-8.067,"c:mei":-8.067,"c:ind":-8.067,"w:recomiiendas":-8.067,"b:me_recomiiendas":-8.067,"c:mii":-7.713,"c:iie":-8.067,"w:recomiendaz":-8.067,"b:me_recomiendaz":-8.067,"c:daz":-8.067,"c:z u":-8.622,"w:sirven":-7.245,"w:bcaa":-7.073,"w:glutamina":-7.452,"b:sirven_los":-7.245,"b:los_bcaa":-7.245,"b:bcaa_o":-7.073,"b:o_glutamina":-7.452,"c:ven":-7.073,"c:en ":-6.927,"c:n l":-6.927,"c: lo":-6.927,"c:los":-7.073,"c: bc":-7.073,"c:bca":-7.073,"c:caa":-6.927,"c:aa ":-6.927,"c:a o":-6.927,"c: o ":-6.927,"c:o g":-6.927,"c: gl":-6.927,"c:glu":-6.927,"c:lut":-6.927,"c:uta":-7.245,"c:tam":-7.452,"c:ami":-7.245,"c:min":-7.073,"w:glutmina":-8.622,"c:utm":-8.067,"c:tmi":-8.622,"w:glutmaina":-8.622,"c:tma":-8.622,"c:mai":-8.622,"w:glutaamina":-8.622,"c:taa":-8.622,"c:aam":-8.622,"w:vcaa":-8.622,"c: vc":-8.622,"c:vca":-8.622,"w:sirben":-8.622,"c:ben":-8.622,"w:zirven":-8.622,"w:loz":-8.622,"c:loz":-8.622,"w:desayuno":-8.067,"w:antes":-7.073,"b:desayuno_antes":-8.067,"b:antes_de":-7.073,"c:e d":-6.927,"c:esa":-7.073,"c:say":-7.713,"c:ayu":-6.686,"c:yun":-6.585,"c:uno":-6.33,"c: an":-6.927,"c:nte":-5.861,"c:tes":-7.073,"w:desauno":-8.622,"c:sau":-8.067,"c:aun":-8.622,"w:desauyno":-8.622,"c:auy":-8.622,"c:uyn":-8.622,"c:yno":-8.622,"w:desayyuno":-8.622,"c:ayy":-8.622,"c:yyu":-8.622,"w:dezayuno":-8.622,"w:antez":-8.622,"c:eza":-8.622,"c:zay":-8.622,"c:tez":-8.622,"w:desalluno":-8.622,"c:sal":-8.622,"c:all":-8.067,"c:llu":-8.067,"c:lun":-8.067,"w:agua":-7.245,"b:cuanta_agua":-8.067,"b:agua_debo":-7.452,"c:a a":-7.245,"c: ag":-7.245,"c:agu":-7.245,"c:gua":-7.245,"c:ua ":-7.245,"w:cuata":-8.622,"c:uat":-8.067,"c:ata":-8.622,"w:cuatna":-8.622,"c:atn":-8.622,"w:cuannta":-8.622,"c:nnt":-8.622,"w:deficit":-7.245,"w:calorico":-7.713,"b:deficit_calorico":-8.067,"b:calorico_de":-7.713,"b:de_cuantas":-7.245,"c:def":-6.33,"c:efi":-6.33,"c:fic":-7.245,"c:ici":-7.245,"c:cit":-7.245,"c:it ":-7.073,"c:t c":-7.073,"c:ric":-7.452,"c:ico":-7.245,"c:co ":-7.073,"w:caloico":-8.622,"c:oic":-8.622,"w:caloirco":-8.622,"c:irc":-8.622,"c:rco":-8.622,"w:calorrico":-8.622,"w:defisit":-8.622,"c:fis":-8.622,"c:isi":-8.622,"w:whey":-7.452,"w:cual":-7.073,"w:compro":-7.073,"b:whey_cual":-7.452,"b:cual_compro":-7.073,"c:a w":-7.073,"c: wh":-7.245,"c:whe":-7.245,"c:hey":-7.452,"c:ey ":-7.245,"c:y c":-7.245,"c:ual":-7.073,"c:l c":-6.927,"c:omp":-7.073,"c:mpr":-7.073,"c:ro ":-7.073,"w:whell":-8.622,"c:hel":-8.622,"c:ell":-8.622,"c:ll ":-8.622,"w:wey":-8.622,"c: we":-8.622,"c:wey":-8.622,"w:ayuno":-7.073,"w:intermitente":-7.452,"w:definir":-6.927,"b:ayuno_intermitente":-7.713,"b:intermitente_sirve":-8.067,"b:sirve_para":-7.245,"b:para_definir":-6.927,"c: ay":-7.073,"c:o i":-6.927,"c: in":-6.927,"c:int":-6.927,"c:ter":-6.927,"c:erm":-6.927,"c:rmi":-7.245,"c:mit":-7.452,"c:te ":-6.927,"c:e p":-6.33,"c:fin":-6.927,"c:ini":-6.927,"c:nir":-6.927,"c:ir ":-6.927,"w:intermtente":-8.622,"c:rmt":-8.067,"c:mte":-8.622,"w:intermtiente":-8.622,"c:mti":-8.622,"w:intermiitente":-8.622,"c:iit":-8.622,"w:alluno":-8.622,"w:cena":-7.073,"b:que_cena":-7.245,"b:cena_me":-7.073,"c: ce":-7.073,"c:cen":-7.073,"c:a m":-6.927,"w:sena":-8.622,"c: se":-8.622,"c:sen":-8.622,"w:gramos":-7.245,"w:por":-7.073,"w:kilo":-7.245,"b:cuantos_gramos":-7.245,"b:gramos_de":-7.245,"b:de_proteina":-7.713,"b:proteina_por":-7.713,"b:por_kilo":-7.245,"c:s g":-7.245,"c:ram":-7.073,"c:amo":-7.073,"c:mos":-7.245,"c: po":-7.073,"c:por":-7.073,"c:or ":-7.073,"c:r k":-7.245,"c: ki":-7.245,"c:kil":-7.245,"c:ilo":-7.073,"c:lo ":-7.073,"w:gramoz":-8.622,"c:z g":-8.622,"c:moz":-8.622,"w:quilo":-8.622,"c:r q":-8.622,"c:qui":-8.622,"c:uil":-8.622}},"fuera_de_alcance":{"logPrior":-3.507,"logDefault":-9.796,"pesos":{"w:hora":-7.276,"b:que_hora":-7.891,"b:hora_es":-7.537,"c: qu":-5.474,"c:que":-6.082,"c:ue ":-6.409,"c:e h":-6.317,"c: ho":-6.317,"c:hor":-7.069,"c:ora":-6.897,"c:ra ":-6.897,"c:a e":-6.317,"c: es":-5.239,"c:es ":-5.209,"w:quehora":-8.446,"c:ueh":-8.446,"c:eho":-8.446,"w:quee":-8.446,"c:uee":-8.446,"c:ee ":-8.446,"w:ez":-7.276,"c: ez":-6.751,"c:ez ":-6.751,"w:ora":-8.446,"c:e o":-7.891,"c: or":-8.446,"w:ke":-7.891,"c: ke":-7.891,"c:ke ":-7.891,"w:cuentame":-7.537,"w:chiste":-7.276,"b:cuentame_un":-7.537,"b:un_chiste":-7.276,"c: cu":-5.639,"c:cue":-6.897,"c:uen":-6.751,"c:ent":-6.511,"c:nta":-7.537,"c:tam":-7.276,"c:ame":-5.437,"c:me ":-5.239,"c:e u":-5.437,"c: un":-5.437,"c:un ":-5.892,"c:n c":-6.897,"c: ch":-7.069,"c:chi":-7.069,"c:his":-7.276,"c:ist":-7.069,"c:ste":-7.069,"c:te ":-6.232,"w:cuename":-8.446,"c:ena":-7.891,"c:nam":-8.446,"w:cuenatme":-8.446,"c:nat":-8.446,"c:atm":-8.446,"c:tme":-8.446,"w:cuenttame":-8.446,"c:ntt":-8.446,"c:tta":-8.446,"w:chizte":-8.446,"c:hiz":-8.446,"c:izt":-8.446,"c:zte":-8.446,"w:ciste":-8.446,"c: ci":-8.446,"c:cis":-8.446,"w:quien":-6.317,"w:gano":-7.069,"w:partido":-7.891,"b:quien_gano":-7.276,"b:gano_el":-7.069,"b:el_partido":-7.891,"c:qui":-6.232,"c:uie":-6.317,"c:ien":-5.952,"c:en ":-5.595,"c:n g":-7.069,"c: ga":-7.069,"c:gan":-7.069,"c:ano":-7.069,"c:no ":-6.897,"c:o e":-6.015,"c: el":-5.952,"c:el ":-5.952,"c:l p":-6.317,"c: pa":-7.069,"c:par":-7.069,"c:art":-7.537,"c:rti":-6.751,"c:tid":-7.537,"c:ido":-7.276,"c:do ":-7.069,"w:parido":-8.446,"c:ari":-7.891,"c:rid":-8.446,"w:paritdo":-8.446,"c:rit":-8.446,"c:itd":-8.446,"c:tdo":-8.446,"w:parttido":-8.446,"c:rtt":-8.446,"c:tti":-7.891,"w:kien":-7.537,"c: ki":-7.537,"c:kie":-7.537,"w:como":-6.232,"w:esta":-7.276,"w:clima":-7.891,"b:como_esta":-7.276,"b:esta_el":-7.276,"b:el_clima":-7.891,"c: co":-5.836,"c:com":-5.952,"c:omo":-6.232,"c:mo ":-6.154,"c:est":-6.511,"c:sta":-7.276,"c:ta ":-6.409,"c:l c":-7.069,"c: cl":-7.069,"c:cli":-7.537,"c:lim":-7.891,"c:ima":-7.537,"c:ma ":-6.409,"w:clma":-8.446,"c:clm":-7.891,"c:lma":-8.446,"w:clmia":-8.446,"c:lmi":-8.446,"c:mia":-8.446,"c:ia ":-6.751,"w:cliima":-8.446,"c:lii":-7.537,"c:iim":-8.446,"w:ezta":-8.446,"c:ezt":-7.891,"c:zta":-8.446,"w:sabes":-7.276,"w:programar":-7.537,"c: sa":-7.069,"c:sab":-7.276,"c:abe":-7.069,"c:bes":-7.276,"c:s p":-7.069,"c: pr":-6.232,"c:pro":-6.897,"c:rog":-6.897,"c:ogr":-7.276,"c:gra":-7.537,"c:ram":-7.276,"c:ama":-7.069,"c:mar":-6.897,"c:ar ":-6.897,"w:progamar":-8.446,"c:oga":-7.891,"c:gam":-8.446,"w:progarmar":-8.446,"c:gar":-8.446,"c:arm":-8.446,"c:rma":-8.446,"w:progrramar":-8.446,"c:grr":-8.446,"c:rra":-8.446,"w:saves":-8.446,"c:sav":-8.446,"c:ave":-8.446,"c:ves":-8.446,"w:zabez":-8.446,"c: za":-8.446,"c:zab":-8.446,"c:bez":-8.446,"c:z p":-8.446,"w:eres":-7.069,"c:n e":-6.232,"c: er":-6.897,"c:ere":-6.897,"c:res":-6.317,"w:quen":-8.446,"w:quein":-8.446,"c:uei":-8.446,"c:ein":-8.446,"c:in ":-8.446,"w:quiien":-8.446,"c:uii":-8.446,"c:iie":-8.446,"w:erez":-8.446,"c:rez":-7.891,"w:hablame":-7.276,"w:politica":-7.537,"b:hablame_de":-7.276,"b:de_politica":-7.537,"c: ha":-6.232,"c:hab":-7.276,"c:abl":-7.069,"c:bla":-7.069,"c:lam":-6.897,"c:e d":-6.897,"c: de":-5.836,"c:de ":-5.836,"c:e p":-6.232,"c: po":-6.232,"c:pol":-6.897,"c:oli":-6.897,"c:lit":-7.276,"c:iti":-7.537,"c:tic":-6.511,"c:ica":-6.317,"c:ca ":-6.897,"w:poliica":-8.446,"c:iic":-8.446,"w:poliitca":-8.446,"c:iit":-7.891,"c:itc":-8.446,"c:tca":-8.446,"w:polittica":-8.446,"c:itt":-8.446,"w:havlame":-8.446,"c:hav":-8.446,"c:avl":-8.446,"c:vla":-8.446,"w:ablame":-8.446,"c: ab":-8.446,"w:cuanto":-7.891,"w:mas":-7.276,"b:es_2":-7.276,"b:2_mas":-7.276,"b:mas_2":-7.276,"c:cua":-6.317,"c:uan":-7.537,"c:ant":-7.891,"c:nto":-7.537,"c:to ":-6.015,"c:s 2":-6.624,"c: 2 ":-6.409,"c:2 m":-7.069,"c: ma":-6.317,"c:mas":-7.276,"c:as ":-6.511,"w:cuato":-8.446,"c:uat":-7.891,"c:ato":-6.897,"w:cuatno":-8.446,"c:atn":-8.446,"c:tno":-8.446,"w:cuannto":-8.446,"c:ann":-8.446,"c:nnt":-8.446,"w:maz":-8.446,"c:z 2":-7.891,"c:maz":-8.446,"c:az ":-7.891,"w:dame":-6.897,"w:receta":-7.891,"w:pizza":-7.069,"b:dame_una":-6.897,"b:una_receta":-7.891,"b:receta_de":-7.891,"b:de_pizza":-7.069,"c: da":-6.317,"c:dam":-5.952,"c:una":-6.409,"c:na ":-6.409,"c:a r":-6.897,"c: re":-6.409,"c:rec":-6.511,"c:ece":-7.537,"c:cet":-7.891,"c:eta":-7.276,"c:a d":-6.897,"c: pi":-6.897,"c:piz":-7.069,"c:izz":-7.069,"c:zza":-7.069,"c:za ":-6.897,"w:recta":-8.446,"c:ect":-7.891,"c:cta":-8.446,"w:rectea":-8.446,"c:cte":-8.446,"c:tea":-8.446,"c:ea ":-8.446,"w:receeta":-8.446,"c:cee":-8.446,"c:eet":-8.446,"w:pissa":-8.446,"c:pis":-8.446,"c:iss":-8.446,"c:ssa":-8.446,"c:sa ":-6.751,"w:reseta":-8.446,"c:ese":-8.446,"c:set":-8.446,"w:cual":-6.897,"w:capital":-7.537,"w:francia":-7.069,"b:cual_es":-7.069,"b:es_la":-7.069,"b:la_capital":-7.537,"b:capital_de":-7.537,"b:de_francia":-7.069,"c:ual":-6.897,"c:al ":-5.836,"c:l e":-6.897,"c:s l":-7.069,"c: la":-6.897,"c:la ":-6.409,"c:a c":-6.897,"c: ca":-6.897,"c:cap":-6.897,"c:api":-7.276,"c:pit":-7.537,"c:ita":-7.276,"c:tal":-7.069,"c:l d":-6.897,"c:e f":-6.897,"c: fr":-6.897,"c:fra":-6.897,"c:ran":-6.897,"c:anc":-7.069,"c:nci":-7.069,"c:cia":-7.069,"w:captal":-8.446,"c:apt":-7.891,"c:pta":-8.446,"w:captial":-8.446,"c:pti":-8.446,"c:tia":-8.446,"c:ial":-8.446,"w:capiital":-8.446,"c:pii":-8.446,"c:z l":-8.446,"w:fransia":-8.446,"c:ans":-8.446,"c:nsi":-8.446,"c:sia":-8.446,"w:recomendame":-8.446,"w:pelicula":-7.276,"b:una_pelicula":-7.276,"c:eco":-7.276,"c:ome":-7.891,"c:men":-8.446,"c:end":-7.891,"c:nda":-7.537,"c:a p":-7.276,"c: pe":-7.276,"c:pel":-7.276,"c:eli":-7.276,"c:lic":-7.276,"c:icu":-7.276,"c:cul":-7.276,"c:ula":-7.276,"w:recomndame":-8.446,"c:omn":-7.891,"c:mnd":-8.446,"w:recomnedame":-8.446,"c:mne":-8.446,"c:ned":-8.446,"c:eda":-8.446,"w:recomeendame":-8.446,"c:mee":-8.446,"c:een":-8.446,"w:invertir":-7.537,"w:bolsa":-7.069,"b:como_invertir":-7.537,"b:invertir_en":-7.537,"b:en_bolsa":-7.069,"c:o i":-6.751,"c: in":-6.154,"c:inv":-6.897,"c:nve":-6.897,"c:ver":-7.276,"c:ert":-7.276,"c:tir":-6.897,"c:ir ":-6.751,"c:r e":-6.751,"c: en":-6.751,"c:n b":-6.897,"c: bo":-6.897,"c:bol":-6.897,"c:ols":-6.897,"c:lsa":-6.897,"w:invetir":-8.446,"c:vet":-7.891,"c:eti":-8.446,"w:invetrir":-8.446,"c:etr":-8.446,"c:tri":-8.446,"c:rir":-8.446,"w:inverrtir":-8.446,"c:err":-8.446,"c:rrt":-8.446,"w:volsa":-8.446,"c:n v":-8.446,"c: vo":-8.446,"c:vol":-8.446,"w:inbertir":-8.446,"c:inb":-8.446,"c:nbe":-8.446,"c:ber":-8.446,"w:bolza":-8.446,"c:olz":-8.446,"c:lza":-8.446,"w:traduce":-7.891,"w:esto":-7.069,"w:ingles":-7.069,"b:esto_al":-7.069,"b:al_ingles":-7.069,"c: tr":-6.897,"c:tra":-6.897,"c:rad":-7.276,"c:adu":-7.537,"c:duc":-7.537,"c:uce":-7.276,"c:ce ":-6.232,"c:e e":-6.897,"c:sto":-7.069,"c:o a":-6.751,"c: al":-6.751,"c:l i":-6.897,"c:ing":-6.897,"c:ngl":-6.897,"c:gle":-6.897,"c:les":-7.069,"w:trauce":-8.446,"c:rau":-7.891,"c:auc":-8.446,"w:traudce":-8.446,"c:aud":-8.446,"c:udc":-8.446,"c:dce":-8.446,"w:tradduce":-8.446,"c:add":-8.446,"c:ddu":-8.446,"w:ezto":-8.446,"w:inglez":-8.446,"c:zto":-8.446,"c:lez":-8.446,"w:traduse":-8.446,"c:dus":-8.446,"c:use":-8.446,"c:se ":-7.891,"w:tiempo":-7.069,"w:hace":-6.897,"w:hoy":-6.897,"b:que_tiempo":-7.276,"b:tiempo_hace":-7.537,"b:hace_hoy":-7.069,"c:e t":-6.624,"c: ti":-6.624,"c:tie":-6.624,"c:iem":-6.897,"c:emp":-7.069,"c:mpo":-6.897,"c:po ":-6.751,"c:o h":-6.751,"c:hac":-6.897,"c:ace":-6.751,"c:hoy":-6.897,"c:oy ":-6.751,"w:tiepo":-8.446,"c:iep":-7.891,"c:epo":-8.446,"w:tiepmo":-8.446,"c:epm":-8.446,"c:pmo":-8.446,"w:tiemmpo":-8.446,"c:emm":-8.446,"c:mmp":-8.446,"w:hase":-8.446,"c:has":-8.446,"c:ase":-8.446,"w:holl":-8.446,"c:hol":-8.446,"c:oll":-8.446,"c:ll ":-8.446,"w:ace":-8.446,"w:oy":-8.446,"c: ac":-8.446,"c: oy":-8.446,"w:escribe":-8.446,"w:poema":-6.897,"b:un_poema":-6.897,"c:esc":-7.069,"c:scr":-7.537,"c:cri":-7.537,"c:rib":-7.537,"c:ibe":-7.276,"c:be ":-7.069,"c:n p":-6.897,"c:poe":-6.897,"c:oem":-6.897,"c:ema":-6.409,"w:escibe":-8.446,"c:sci":-7.891,"c:cib":-8.446,"w:escirbe":-8.446,"c:cir":-8.446,"c:irb":-8.446,"c:rbe":-8.446,"w:escrribe":-8.446,"c:crr":-8.446,"c:rri":-8.446,"w:escrive":-8.446,"c:riv":-8.446,"c:ive":-8.446,"c:ve ":-8.446,"w:ezcribe":-8.446,"c:ezc":-8.446,"c:zcr":-8.446,"w:presidente":-7.891,"b:quien_es":-7.276,"b:es_el":-7.069,"b:el_presidente":-7.891,"c:s e":-7.069,"c:pre":-6.897,"c:esi":-7.069,"c:sid":-7.537,"c:ide":-7.537,"c:den":-7.276,"c:nte":-6.897,"w:presiente":-8.446,"c:sie":-7.891,"w:presiednte":-8.446,"c:ied":-8.446,"c:edn":-8.446,"c:dnt":-8.446,"w:presiddente":-8.446,"c:idd":-8.446,"c:dde":-8.446,"w:prezidente":-8.446,"c:z e":-8.446,"c:ezi":-8.446,"c:zid":-8.446,"w:ayudame":-7.069,"w:con":-6.897,"w:matematicas":-7.891,"b:ayudame_con":-7.069,"b:con_matematicas":-7.891,"c: ay":-7.069,"c:ayu":-7.069,"c:yud":-7.069,"c:uda":-6.897,"c:e c":-6.897,"c:con":-6.897,"c:on ":-6.897,"c:n m":-6.897,"c:mat":-6.511,"c:ate":-6.897,"c:tem":-6.897,"c:ati":-7.276,"c:cas":-7.069,"w:matemticas":-8.446,"c:emt":-7.891,"c:mti":-8.446,"w:matemtaicas":-8.446,"c:mta":-8.446,"c:tai":-8.446,"c:aic":-8.446,"w:matemaaticas":-8.446,"c:maa":-8.446,"c:aat":-8.446,"w:matematicaz":-8.446,"c:caz":-8.446,"w:alludame":-8.446,"c:all":-8.446,"c:llu":-8.446,"c:lud":-8.446,"w:dime":-7.069,"w:dato":-7.069,"w:curioso":-8.446,"b:dime_un":-7.069,"b:un_dato":-7.069,"c: di":-7.069,"c:dim":-7.069,"c:ime":-7.069,"c:n d":-7.069,"c:dat":-7.069,"c:o c":-7.069,"c:cur":-7.069,"c:uri":-7.537,"c:rio":-7.891,"c:ios":-7.891,"c:oso":-7.537,"c:so ":-7.276,"w:curoso":-8.446,"c:uro":-7.891,"c:ros":-8.446,"w:curoiso":-8.446,"c:roi":-8.446,"c:ois":-8.446,"c:iso":-8.446,"w:curiioso":-8.446,"c:rii":-8.446,"c:iio":-8.446,"w:curiozo":-8.446,"c:ioz":-8.446,"c:ozo":-8.446,"c:zo ":-8.446}},"cardio":{"logPrior":-3.357,"logDefault":-10.156,"pesos":{"w:puedo":-6.045,"w:hacer":-6.253,"w:cardio":-4.897,"w:pesas":-5.409,"b:puedo_hacer":-6.593,"b:hacer_cardio":-7.258,"b:cardio_y":-7.636,"b:y_pesas":-7.258,"c: pu":-6.045,"c:pue":-5.513,"c:ued":-6.045,"c:edo":-6.045,"c:do ":-5.57,"c:o h":-5.914,"c: ha":-5.661,"c:hac":-6,"c:ace":-5.835,"c:cer":-6.093,"c:er ":-5.249,"c:r c":-5.762,"c: ca":-4.745,"c:car":-4.811,"c:ard":-4.853,"c:rdi":-4.897,"c:dio":-4.867,"c:io ":-4.839,"c:o y":-7.112,"c: y ":-7.112,"c:y p":-7.112,"c: pe":-5.111,"c:pes":-5.361,"c:esa":-5.409,"c:sas":-5.409,"c:as ":-5.04,"w:cario":-8.252,"b:hacer_cario":-8.252,"c:ari":-7.636,"c:rio":-8.252,"w:carido":-8.252,"b:hacer_carido":-8.252,"c:rid":-8.252,"c:ido":-8.252,"w:carddio":-8.252,"b:hacer_carddio":-8.252,"c:rdd":-8.252,"c:ddi":-8.252,"w:pezaz":-7.112,"c:pez":-7.112,"c:eza":-7.112,"c:zaz":-7.112,"c:az ":-6.677,"w:haser":-7.898,"b:puedo_haser":-8.252,"b:haser_cardio":-8.252,"c:has":-7.636,"c:ase":-7.636,"c:ser":-7.898,"w:ll":-8.806,"c:o l":-8.806,"c: ll":-8.806,"c:ll ":-8.806,"c:l p":-8.806,"w:acer":-7.898,"b:puedo_acer":-8.252,"b:acer_cardio":-8.252,"c:o a":-6.443,"c: ac":-7.636,"w:hago":-7.429,"w:antes":-6.677,"w:despues":-6.77,"b:hago_cardio":-7.429,"b:cardio_antes":-7.429,"b:antes_o":-7.429,"b:o_despues":-7.636,"b:despues_de":-6.77,"b:de_pesas":-6.77,"c:hag":-7.429,"c:ago":-7.258,"c:go ":-7.258,"c:o c":-5.727,"c: an":-6.515,"c:ant":-5.661,"c:nte":-5.798,"c:tes":-6.677,"c:es ":-5.798,"c:s o":-6.77,"c: o ":-5.956,"c:o d":-5.63,"c: de":-4.811,"c:des":-6.312,"c:esp":-6.593,"c:spu":-6.77,"c:ues":-6.443,"c:s d":-5.57,"c:de ":-5.384,"c:e p":-5.63,"w:desues":-8.252,"b:o_desues":-8.252,"b:desues_de":-8.252,"c:esu":-7.636,"c:sue":-8.252,"w:desupes":-8.252,"b:o_desupes":-8.252,"b:desupes_de":-8.252,"c:sup":-8.252,"c:upe":-8.252,"w:desppues":-8.252,"b:o_desppues":-8.252,"b:desppues_de":-8.252,"c:spp":-8.252,"c:ppu":-8.252,"w:antez":-8.252,"w:dezpuez":-7.898,"b:o_dezpuez":-8.252,"b:dezpuez_de":-7.898,"b:de_pezaz":-8.252,"c:tez":-8.252,"c:ez ":-7.429,"c:z o":-8.252,"c:dez":-7.898,"c:ezp":-7.898,"c:zpu":-7.898,"c:uez":-7.898,"c:z d":-7.112,"w:ago":-8.806,"c: ag":-8.806,"w:correr":-6.77,"w:hace":-7.429,"w:perder":-7.112,"w:musculo":-7.898,"b:correr_me":-7.112,"b:me_hace":-7.429,"b:hace_perder":-7.429,"b:perder_musculo":-7.898,"c: co":-5.168,"c:cor":-6.197,"c:orr":-6.312,"c:rre":-6.375,"c:rer":-6.593,"c:r m":-6.093,"c: me":-6.144,"c:me ":-7.112,"c:e h":-7.258,"c:ce ":-7.258,"c:per":-6.593,"c:erd":-6.515,"c:rde":-7.112,"c:der":-6.77,"c: mu":-6.515,"c:mus":-6.677,"c:usc":-6.871,"c:scu":-7.258,"c:cul":-6.984,"c:ulo":-7.258,"c:lo ":-6.593,"w:musulo":-8.806,"c:usu":-8.252,"c:sul":-8.806,"w:musuclo":-8.806,"c:suc":-8.806,"c:ucl":-8.806,"c:clo":-8.806,"w:muscculo":-8.806,"c:scc":-8.806,"c:ccu":-8.806,"w:muzculo":-8.806,"c:muz":-8.252,"c:uzc":-8.252,"c:zcu":-8.252,"w:hase":-8.806,"c:se ":-8.806,"w:ace":-8.806,"c:e a":-8.806,"w:cuanto":-6.593,"w:debo":-7.258,"b:cuanto_cardio":-7.112,"b:cardio_debo":-7.258,"b:debo_hacer":-7.636,"c: cu":-5.956,"c:cua":-5.956,"c:uan":-6.253,"c:nto":-6,"c:to ":-6.045,"c:deb":-7.258,"c:ebo":-7.258,"c:bo ":-7.258,"w:cuato":-8.252,"b:cuato_cardio":-8.252,"c:uat":-7.258,"c:ato":-7.898,"w:cuatno":-8.252,"b:cuatno_cardio":-8.252,"c:atn":-7.636,"c:tno":-7.898,"c:no ":-8.252,"w:cuannto":-8.252,"b:cuannto_cardio":-8.252,"c:ann":-7.429,"c:nnt":-7.636,"w:devo":-8.806,"c:dev":-8.806,"c:evo":-8.806,"c:vo ":-8.806,"w:sirve":-8.252,"w:hiit":-6.77,"w:con":-6.593,"b:sirve_el":-8.252,"b:el_hiit":-7.258,"b:hiit_con":-7.258,"b:con_pesas":-7.258,"c: si":-6.312,"c:sir":-7.636,"c:irv":-7.898,"c:rve":-7.636,"c:ve ":-6.77,"c:e e":-6.443,"c: el":-5.874,"c:el ":-5.874,"c:l h":-7.258,"c: hi":-6.443,"c:hii":-6.77,"c:iit":-6.593,"c:it ":-6.593,"c:t c":-7.112,"c:con":-6.253,"c:on ":-6.593,"c:n p":-7.112,"w:sive":-8.806,"c:siv":-8.252,"c:ive":-8.806,"w:sivre":-8.806,"c:ivr":-8.806,"c:vre":-8.806,"c:re ":-7.258,"w:sirrve":-8.806,"c:irr":-8.806,"c:rrv":-8.806,"w:sirbe":-8.806,"c:irb":-8.806,"c:rbe":-8.806,"c:be ":-8.252,"w:zirve":-8.806,"c: zi":-7.898,"c:zir":-8.806,"w:iit":-8.252,"c:l i":-8.806,"c: ii":-8.252,"w:salir":-7.636,"w:dias":-7.636,"w:pierna":-7.429,"b:puedo_salir":-7.636,"b:salir_a":-7.636,"b:a_correr":-7.898,"b:correr_los":-8.252,"b:los_dias":-7.636,"b:dias_de":-7.636,"b:de_pierna":-7.429,"c:o s":-6.197,"c: sa":-7.636,"c:sal":-7.636,"c:ali":-7.429,"c:lir":-7.429,"c:ir ":-6.677,"c:r a":-6.253,"c: a ":-6.77,"c:a c":-7.429,"c:r l":-7.429,"c: lo":-7.429,"c:los":-7.636,"c:os ":-6.593,"c: di":-6.515,"c:dia":-6.515,"c:ias":-6.871,"c: pi":-6.677,"c:pie":-6.677,"c:ier":-6.375,"c:ern":-7.429,"c:rna":-7.429,"c:na ":-6.77,"w:corer":-8.806,"c:ore":-8.252,"w:corerr":-8.806,"c:err":-7.636,"c:rr ":-8.806,"w:zalir":-8.806,"w:loz":-8.806,"w:diaz":-8.806,"c:o z":-7.636,"c: za":-8.806,"c:zal":-8.806,"c:loz":-8.806,"c:oz ":-7.898,"c:iaz":-8.252,"w:entrenamiento":-8.252,"w:concurrente":-7.429,"w:como":-6.677,"w:combinarlo":-7.636,"b:entrenamiento_concurrente":-8.252,"b:concurrente_como":-7.429,"b:como_combinarlo":-7.636,"c: en":-6.197,"c:ent":-6,"c:ntr":-6.593,"c:tre":-6.593,"c:ren":-6.253,"c:ena":-6.77,"c:nam":-8.252,"c:ami":-6.984,"c:mie":-7.636,"c:ien":-6.593,"c:onc":-7.429,"c:ncu":-7.429,"c:cur":-7.429,"c:urr":-7.429,"c:te ":-7.429,"c:e c":-6.375,"c:com":-6.312,"c:omo":-6.677,"c:mo ":-6.144,"c:omb":-7.636,"c:mbi":-7.636,"c:bin":-7.636,"c:ina":-6.77,"c:nar":-6.197,"c:arl":-7.429,"c:rlo":-7.429,"w:entrenmiento":-8.806,"c:enm":-8.252,"c:nmi":-8.806,"w:entrenmaiento":-8.806,"c:nma":-8.806,"c:mai":-8.806,"c:aie":-8.806,"w:entrenaamiento":-8.806,"c:naa":-8.806,"c:aam":-8.806,"w:comvinarlo":-8.806,"c:omv":-8.806,"c:mvi":-8.806,"c:vin":-8.806,"w:caminar":-7.429,"w:afecta":-7.429,"w:hipertrofia":-8.806,"b:caminar_afecta":-7.429,"b:afecta_la":-7.429,"c:cam":-7.429,"c:min":-6.77,"c:ar ":-5.208,"c: af":-6.677,"c:afe":-6.677,"c:fec":-6.677,"c:ect":-6.677,"c:cta":-6.677,"c:ta ":-6.593,"c:a l":-6.77,"c: la":-6.093,"c:la ":-6.375,"c:a h":-7.636,"c:hip":-7.636,"c:ipe":-7.429,"c:ert":-7.898,"c:rtr":-8.252,"c:tro":-6.77,"c:rof":-7.636,"c:ofi":-7.429,"c:fia":-7.429,"c:ia ":-6.515,"w:hiperrofia":-8.806,"c:rro":-7.112,"w:hiperrtofia":-8.806,"c:rrt":-8.806,"c:rto":-8.806,"c:tof":-8.806,"w:hiperttrofia":-8.806,"c:rtt":-8.806,"c:ttr":-8.806,"w:ipertrofia":-8.806,"c:a i":-8.806,"c: ip":-8.806,"w:para":-6.593,"w:bajar":-7.429,"w:grasa":-7.429,"b:cardio_para":-7.258,"b:para_bajar":-7.429,"b:bajar_grasa":-7.636,"c:o p":-6.593,"c: pa":-6.593,"c:par":-6.443,"c:ara":-6.375,"c:ra ":-6.593,"c:a b":-6.677,"c: ba":-7.429,"c:baj":-7.429,"c:aja":-7.258,"c:jar":-7.258,"c:r g":-7.258,"c: gr":-7.258,"c:gra":-7.258,"c:ras":-7.429,"c:asa":-6.77,"c:sa ":-6.677,"w:vajar":-8.806,"c:a v":-8.252,"c: va":-8.806,"c:vaj":-8.806,"w:graza":-8.806,"c:raz":-8.806,"c:aza":-8.252,"c:za ":-7.258,"w:bici":-7.429,"w:estatica":-7.898,"w:entrenar":-7.112,"b:estatica_despues":-7.898,"b:de_entrenar":-7.112,"c: bi":-6.593,"c:bic":-7.429,"c:ici":-7.258,"c:ci ":-7.258,"c:i e":-7.112,"c: es":-6.593,"c:est":-6.593,"c:sta":-6.593,"c:tat":-7.429,"c:ati":-7.636,"c:tic":-7.429,"c:ica":-7.258,"c:ca ":-7.112,"c:a d":-6.515,"w:estaica":-8.806,"c:tai":-8.252,"c:aic":-8.806,"w:estaitca":-8.806,"c:ait":-8.806,"c:itc":-8.806,"c:tca":-8.806,"w:estattica":-8.806,"c:att":-8.806,"c:tti":-8.806,"w:vici":-8.806,"c: vi":-8.252,"c:vic":-8.806,"w:eztatica":-8.806,"c: ez":-8.252,"c:ezt":-8.252,"c:zta":-8.252,"w:bisi":-8.806,"c:bis":-8.806,"c:isi":-8.806,"c:si ":-7.258,"w:interfiere":-8.252,"w:fuerza":-7.636,"b:el_cardio":-6.77,"b:cardio_interfiere":-8.252,"b:interfiere_con":-8.252,"b:con_la":-7.429,"b:la_fuerza":-7.636,"c:l c":-6.77,"c:o i":-6.593,"c: in":-6.677,"c:int":-6.677,"c:ter":-6.677,"c:erf":-7.898,"c:rfi":-8.252,"c:fie":-7.898,"c:ere":-7.429,"c:n l":-7.429,"c:a f":-7.429,"c: fu":-7.429,"c:fue":-7.429,"c:uer":-7.429,"c:erz":-7.636,"c:rza":-7.636,"w:interiere":-8.806,"c:eri":-8.252,"c:rie":-8.806,"w:interifere":-8.806,"c:rif":-8.806,"c:ife":-8.806,"c:fer":-8.806,"w:interffiere":-8.806,"c:rff":-8.806,"c:ffi":-8.806,"w:fuersa":-8.806,"c:ers":-8.806,"c:rsa":-8.806,"w:cuantos":-8.806,"w:minutos":-7.636,"w:semana":-7.636,"b:minutos_de":-7.636,"b:de_cardio":-7.429,"b:cardio_a":-7.429,"b:a_la":-7.429,"b:la_semana":-7.636,"c:tos":-7.112,"c:s m":-7.636,"c: mi":-6.144,"c:inu":-7.429,"c:nut":-7.429,"c:uto":-7.429,"c:a s":-7.636,"c: se":-6.984,"c:sem":-7.636,"c:ema":-7.429,"c:man":-7.429,"c:ana":-6.677,"w:cuatos":-8.806,"w:cuatnos":-8.806,"c:nos":-8.806,"w:cuanntos":-8.806,"w:cuantoz":-8.806,"w:minutoz":-8.806,"w:zemana":-8.806,"c:toz":-8.252,"c:z m":-8.806,"c:a z":-8.806,"c: ze":-8.252,"c:zem":-8.806,"w:mejor":-7.258,"w:ayunas":-7.636,"b:mejor_cardio":-7.258,"b:cardio_en":-7.258,"b:en_ayunas":-7.636,"b:ayunas_o":-7.636,"c:mej":-7.258,"c:ejo":-7.258,"c:jor":-7.258,"c:or ":-7.258,"c:o e":-6.443,"c:en ":-6.515,"c:n a":-6.593,"c: ay":-7.429,"c:ayu":-7.429,"c:yun":-7.429,"c:una":-7.258,"c:nas":-7.429,"w:ayunaz":-8.806,"c:naz":-8.806,"w:allunas":-8.806,"c: al":-8.806,"c:all":-8.806,"c:llu":-8.806,"c:lun":-8.806,"w:mismo":-7.112,"w:dia":-6.984,"b:cardio_el":-7.429,"b:el_mismo":-7.112,"b:mismo_dia":-7.112,"b:dia_que":-7.112,"b:que_pesas":-7.258,"c:l m":-6.984,"c:mis":-6.593,"c:ism":-7.112,"c:smo":-7.112,"c:a q":-7.112,"c: qu":-6.984,"c:que":-7.112,"c:ue ":-7.112,"w:mizmo":-8.806,"c:miz":-8.252,"c:izm":-8.806,"c:zmo":-8.806,"w:ke":-8.806,"c:a k":-8.806,"c: ke":-8.806,"c:ke ":-8.806,"w:tiempo":-7.429,"w:separar":-8.806,"b:cuanto_tiempo":-7.429,"b:cardio_de":-7.429,"b:de_las":-7.636,"b:las_pesas":-7.636,"c:o t":-7.429,"c: ti":-7.429,"c:tie":-7.429,"c:iem":-7.429,"c:emp":-7.429,"c:mpo":-7.429,"c:po ":-7.429,"c:sep":-7.636,"c:epa":-7.898,"c:rar":-7.636,"c:r e":-7.429,"c:e l":-6.593,"c:las":-7.636,"c:s p":-7.636,"w:seprar":-8.806,"c:epr":-8.252,"c:pra":-8.252,"w:sepraar":-8.806,"c:raa":-8.806,"c:aar":-8.252,"w:sepaarar":-8.806,"c:paa":-8.806,"w:zeparar":-8.806,"w:laz":-8.806,"c:zep":-8.806,"c:laz":-8.806,"c:z p":-8.806,"w:suave":-7.636,"w:intenso":-8.252,"w:definir":-7.258,"b:cardio_suave":-7.636,"b:suave_o":-7.636,"b:o_intenso":-8.252,"b:intenso_para":-8.252,"b:para_definir":-7.258,"c: su":-7.429,"c:sua":-7.429,"c:uav":-7.429,"c:ave":-7.429,"c:e o":-7.258,"c:ten":-7.898,"c:ens":-7.898,"c:nso":-7.636,"c:so ":-7.429,"c:def":-7.258,"c:efi":-7.258,"c:fin":-7.258,"c:ini":-7.258,"c:nir":-7.258,"w:intnso":-8.806,"c:ntn":-8.252,"c:tns":-8.806,"w:intneso":-8.806,"c:tne":-8.806,"c:nes":-8.806,"c:eso":-8.806,"w:inteenso":-8.806,"c:tee":-8.806,"c:een":-8.806,"w:suabe":-8.806,"c:uab":-8.806,"c:abe":-8.806,"w:zuave":-8.806,"w:intenzo":-8.806,"c: zu":-8.806,"c:zua":-8.806,"c:enz":-8.806,"c:nzo":-8.806,"c:zo ":-8.806,"w:si":-7.429,"w:corro":-7.258,"w:km":-7.429,"w:pierdo":-7.258,"w:masa":-7.429,"w:muscular":-8.252,"b:si_corro":-7.429,"b:corro_5":-7.258,"b:5_km":-7.429,"b:km_pierdo":-7.429,"b:pierdo_masa":-7.429,"b:masa_muscular":-8.252,"c:i c":-7.258,"c:ro ":-7.258,"c:o 5":-7.258,"c: 5 ":-7.258,"c:5 k":-7.429,"c: km":-7.429,"c:km ":-7.429,"c:m p":-7.258,"c:rdo":-7.112,"c:o m":-6.253,"c: ma":-7.258,"c:mas":-7.429,"c:a m":-7.258,"c:ula":-7.636,"c:lar":-7.429,"w:musclar":-8.806,"c:scl":-8.252,"c:cla":-8.806,"w:muscluar":-8.806,"c:clu":-8.806,"c:lua":-8.806,"c:uar":-8.806,"w:muscuular":-8.806,"c:cuu":-8.806,"c:uul":-8.806,"w:zi":-8.806,"w:maza":-8.806,"w:muzcular":-8.806,"c:zi ":-8.806,"c:maz":-8.806,"w:qum":-8.806,"c:5 q":-8.806,"c:qum":-8.806,"c:um ":-8.806,"w:meter":-7.258,"w:sin":-7.429,"w:afectar":-7.258,"w:mis":-7.429,"w:ganancias":-8.806,"b:como_meter":-7.258,"b:meter_cardio":-7.258,"b:cardio_sin":-7.429,"b:sin_afectar":-7.429,"b:afectar_mis":-7.429,"c:met":-7.258,"c:ete":-7.258,"c:sin":-7.429,"c:in ":-7.258,"c:tar":-6.144,"c:is ":-7.429,"c:s g":-7.429,"c: ga":-7.258,"c:gan":-7.258,"c:nan":-7.636,"c:anc":-8.252,"c:nci":-7.898,"c:cia":-7.636,"w:ganacias":-8.806,"c:nac":-8.252,"c:aci":-8.806,"w:ganacnias":-8.806,"c:acn":-8.806,"c:cni":-8.806,"c:nia":-8.806,"w:gananncias":-8.806,"c:nnc":-8.806,"w:zin":-8.806,"w:miz":-8.806,"w:gananciaz":-8.806,"c:zin":-8.806,"c:iz ":-8.806,"c:z g":-8.806,"w:ganansias":-8.806,"c:ans":-8.806,"c:nsi":-8.806,"c:sia":-8.806,"w:trotar":-7.112,"w:levantar":-7.898,"w:esta":-7.258,"w:bien":-7.258,"b:trotar_antes":-7.258,"b:antes_de":-7.258,"b:de_levantar":-7.898,"b:levantar_pesas":-8.252,"b:pesas_esta":-7.258,"b:esta_bien":-7.429,"c: tr":-7.112,"c:rot":-7.112,"c:ota":-7.112,"c: le":-7.112,"c:lev":-7.258,"c:eva":-7.258,"c:van":-7.636,"c:nta":-7.429,"c:r p":-7.112,"c:s e":-7.258,"c:bie":-7.258,"w:levatar":-8.806,"c:vat":-8.252,"c:ata":-8.806,"w:levatnar":-8.806,"c:tna":-8.806,"w:levanntar":-8.806,"w:vien":-8.806,"c:vie":-8.806,"w:lebantar":-8.806,"c:leb":-8.806,"c:eba":-8.806,"c:ban":-8.806,"w:ezta":-8.806,"c:z e":-8.806,"w:moderado":-8.252,"b:cardio_moderado":-8.252,"b:moderado_o":-8.252,"b:o_hiit":-7.636,"c: mo":-7.429,"c:mod":-7.429,"c:ode":-7.429,"c:era":-8.252,"c:rad":-7.898,"c:ado":-7.636,"c:o o":-7.429,"w:modeado":-8.806,"c:dea":-8.252,"c:ead":-8.806,"w:modeardo":-8.806,"c:ear":-8.806,"w:moderrado":-8.806,"c:rra":-8.806}},"orden_ejercicios":{"logPrior":-3.278,"logDefault":-10.225,"pesos":{"w:ejercicio":-7.327,"w:va":-6.511,"w:primero":-5.256,"b:que_ejercicio":-8.321,"b:ejercicio_va":-8.321,"b:va_primero":-6.746,"c: qu":-5.555,"c:que":-5.698,"c:ue ":-5.698,"c:e e":-6.511,"c: ej":-5.236,"c:eje":-5.236,"c:jer":-5.236,"c:erc":-5.503,"c:rci":-5.866,"c:cic":-5.982,"c:ici":-5.555,"c:cio":-5.383,"c:io ":-5.83,"c:o v":-7.327,"c: va":-6.444,"c:va ":-6.511,"c:a p":-6.381,"c: pr":-4.88,"c:pri":-5.075,"c:rim":-5.236,"c:ime":-5.256,"c:mer":-5.236,"c:ero":-5.109,"c:ro ":-5.075,"w:ejericio":-8.321,"c:eri":-7.705,"c:ric":-7.053,"w:ejericcio":-8.321,"c:icc":-7.966,"c:cci":-6.511,"w:ejerccicio":-8.321,"c:rcc":-6.661,"w:ba":-8.321,"b:ba_primero":-8.321,"c:o b":-8.875,"c: ba":-7.053,"c:ba ":-8.321,"w:ejersisio":-8.321,"c:ers":-6.94,"c:rsi":-7.053,"c:sis":-7.053,"c:isi":-6.94,"c:sio":-6.265,"w:ke":-7.498,"c: ke":-7.498,"c:ke ":-7.498,"w:cual":-7.327,"w:orden":-5.582,"w:ejercicios":-6.838,"b:cual_es":-7.498,"b:es_el":-7.498,"b:el_orden":-6.024,"b:orden_de":-6.024,"b:de_los":-6.444,"b:los_ejercicios":-7.705,"c: cu":-7.327,"c:cua":-7.327,"c:ual":-6.661,"c:al ":-4.866,"c:l e":-6.212,"c: es":-6.212,"c:es ":-5.796,"c:s e":-5.73,"c: el":-5.555,"c:el ":-5.406,"c:l o":-6.024,"c: or":-5.429,"c:ord":-5.429,"c:rde":-5.429,"c:den":-5.429,"c:en ":-4.907,"c:n d":-6.024,"c: de":-5.429,"c:de ":-5.762,"c:e l":-6.024,"c: lo":-5.982,"c:los":-6.162,"c:os ":-5.092,"c:ios":-5.73,"w:ejerccios":-7.498,"b:los_ejerccios":-7.705,"w:ejercciios":-7.498,"b:los_ejercciios":-7.705,"c:cii":-6.838,"c:iio":-7.498,"w:ejerciicios":-7.498,"b:los_ejerciicios":-7.705,"c:iic":-7.327,"w:ez":-8.321,"w:loz":-7.705,"w:ejercicioz":-7.327,"b:de_loz":-7.966,"b:loz_ejercicioz":-7.705,"c: ez":-7.966,"c:ez ":-7.498,"c:z e":-7.327,"c:loz":-7.705,"c:oz ":-6.661,"c:ioz":-7.327,"w:ejersisios":-7.327,"b:los_ejersisios":-7.705,"w:hago":-5.73,"w:pecho":-7.327,"w:triceps":-8.321,"b:hago_pecho":-7.327,"b:pecho_o":-7.327,"b:o_triceps":-8.321,"b:triceps_primero":-8.321,"c: ha":-5.73,"c:hag":-5.73,"c:ago":-5.582,"c:go ":-5.276,"c:o p":-5.477,"c: pe":-6.114,"c:pec":-7.18,"c:ech":-7.327,"c:cho":-7.327,"c:ho ":-7.327,"c:o o":-5.477,"c: o ":-5.503,"c:o t":-7.18,"c: tr":-7.18,"c:tri":-7.18,"c:ice":-6.746,"c:cep":-6.661,"c:eps":-6.583,"c:ps ":-6.511,"c:s p":-6.068,"w:trieps":-8.875,"c:rie":-7.705,"c:iep":-8.875,"w:triecps":-8.875,"c:iec":-8.875,"c:ecp":-8.875,"c:cps":-8.875,"w:tricceps":-8.875,"c:cce":-8.875,"w:tricepz":-8.875,"c:epz":-8.321,"c:pz ":-8.321,"c:z p":-7.705,"w:triseps":-8.875,"c:ris":-8.875,"c:ise":-8.321,"c:sep":-8.321,"w:ago":-7.498,"w:peco":-8.875,"c: ag":-7.498,"c:eco":-8.875,"c:co ":-8.875,"w:sentadilla":-7.705,"w:principio":-7.327,"w:final":-6.114,"b:sentadilla_al":-8.321,"b:al_principio":-7.327,"b:principio_o":-7.327,"b:o_al":-6.511,"b:al_final":-6.114,"c: se":-6.114,"c:sen":-6.661,"c:ent":-6.162,"c:nta":-6.511,"c:tad":-6.838,"c:adi":-7.053,"c:dil":-7.053,"c:ill":-6.838,"c:lla":-6.661,"c:la ":-6.024,"c:a a":-6.024,"c: al":-5.453,"c:l p":-6.162,"c:rin":-7.18,"c:inc":-7.327,"c:nci":-7.327,"c:cip":-7.327,"c:ipi":-7.18,"c:pio":-7.18,"c:o a":-5.904,"c:l f":-6.114,"c: fi":-6.114,"c:fin":-6.114,"c:ina":-5.555,"c:nal":-6.114,"w:sentailla":-8.321,"c:tai":-7.705,"c:ail":-8.321,"w:sentaidlla":-8.321,"c:aid":-8.321,"c:idl":-8.321,"c:dll":-7.966,"w:sentaddilla":-8.321,"c:add":-8.321,"c:ddi":-8.321,"w:zentadilla":-8.321,"c: ze":-7.705,"c:zen":-8.321,"w:prinsipio":-8.875,"c:ins":-8.875,"c:nsi":-8.875,"c:sip":-8.875,"w:sentadiya":-8.321,"c:diy":-8.321,"c:iya":-8.321,"c:ya ":-8.321,"w:importa":-8.321,"w:sesion":-6.94,"b:importa_el":-8.321,"b:de_la":-7.498,"b:la_sesion":-6.94,"c: im":-7.498,"c:imp":-7.498,"c:mpo":-7.966,"c:por":-6.94,"c:ort":-7.966,"c:rta":-7.705,"c:ta ":-6.746,"c:a e":-6.746,"c: la":-6.321,"c:a s":-6.94,"c:ses":-6.94,"c:esi":-6.94,"c:ion":-6.746,"c:on ":-6.746,"w:imprta":-8.875,"c:mpr":-8.321,"c:prt":-8.875,"w:improta":-8.875,"c:pro":-7.18,"c:rot":-8.875,"c:ota":-8.875,"w:impoorta":-8.875,"c:poo":-8.875,"c:oor":-8.875,"w:zezion":-8.321,"b:la_zezion":-8.321,"c:a z":-8.321,"c:zez":-8.321,"c:ezi":-8.321,"c:zio":-8.321,"w:compuestos":-8.875,"w:aislados":-7.705,"b:o_aislados":-7.705,"c:o c":-7.498,"c: co":-6.746,"c:com":-6.746,"c:omp":-7.498,"c:mpu":-7.498,"c:pue":-6.94,"c:ues":-7.327,"c:est":-8.321,"c:sto":-7.966,"c:tos":-7.705,"c:s o":-7.705,"c: ai":-7.498,"c:ais":-7.705,"c:isl":-7.705,"c:sla":-7.705,"c:lad":-7.327,"c:ado":-6.661,"c:dos":-7.705,"w:compustos":-8.875,"c:pus":-8.321,"c:ust":-8.875,"w:compusetos":-8.875,"c:use":-8.875,"c:set":-8.875,"c:eto":-8.875,"w:compueestos":-8.875,"c:uee":-8.875,"c:ees":-8.875,"w:compueztoz":-8.875,"w:aizladoz":-8.875,"c:uez":-8.321,"c:ezt":-8.875,"c:zto":-8.875,"c:toz":-8.875,"c:z o":-8.875,"c:aiz":-8.875,"c:izl":-8.875,"c:zla":-8.875,"c:doz":-8.875,"w:espalda":-7.498,"w:antes":-7.053,"w:biceps":-7.327,"b:hago_espalda":-7.705,"b:espalda_antes":-7.498,"b:antes_que":-7.18,"b:que_biceps":-7.498,"c:o e":-5.762,"c:esp":-6.583,"c:spa":-7.327,"c:pal":-7.327,"c:ald":-7.18,"c:lda":-7.053,"c:da ":-6.444,"c: an":-6.94,"c:ant":-6.94,"c:nte":-6.94,"c:tes":-7.053,"c:s q":-7.18,"c:e b":-6.94,"c: bi":-7.053,"c:bic":-7.18,"w:esplda":-8.875,"c:spl":-8.321,"c:pld":-8.875,"w:esplada":-8.875,"c:pla":-8.875,"c:ada":-7.327,"w:espaalda":-8.875,"c:paa":-8.875,"c:aal":-8.875,"w:viceps":-8.875,"c:e v":-6.94,"c: vi":-8.875,"c:vic":-8.875,"w:ezpalda":-8.875,"w:antez":-8.875,"w:bicepz":-8.875,"c:ezp":-8.321,"c:zpa":-8.875,"c:tez":-8.875,"c:z q":-8.875,"w:biseps":-8.875,"c:bis":-8.875,"c:s k":-8.875,"w:si":-6.746,"w:pongo":-6.583,"w:press":-7.327,"w:banca":-7.327,"w:pierdo":-7.705,"w:fuerza":-7.327,"b:si_pongo":-7.327,"b:pongo_press":-7.327,"b:press_banca":-7.498,"b:banca_al":-7.327,"b:final_pierdo":-7.705,"b:pierdo_fuerza":-7.966,"c: si":-6.746,"c:si ":-6.746,"c:i p":-7.18,"c: po":-6.162,"c:pon":-6.583,"c:ong":-6.583,"c:ngo":-6.583,"c:pre":-7.18,"c:res":-6.381,"c:ess":-7.327,"c:ss ":-7.327,"c:s b":-7.498,"c:ban":-7.327,"c:anc":-7.18,"c:nca":-7.18,"c:ca ":-7.18,"c: pi":-7.18,"c:pie":-7.18,"c:ier":-6.661,"c:erd":-7.705,"c:rdo":-7.498,"c:do ":-6.583,"c:o f":-7.18,"c: fu":-6.381,"c:fue":-7.18,"c:uer":-6.511,"c:erz":-7.327,"c:rza":-7.327,"c:za ":-7.327,"w:piedo":-8.875,"c:ied":-8.321,"c:edo":-8.875,"w:piedro":-8.875,"c:edr":-8.875,"c:dro":-8.875,"w:pierrdo":-8.875,"c:err":-8.875,"c:rrd":-8.875,"w:vanca":-8.875,"c:s v":-8.875,"c:van":-8.875,"w:zi":-8.321,"w:prezz":-8.875,"c: zi":-8.321,"c:zi ":-8.321,"c:rez":-7.966,"c:ezz":-8.875,"c:zz ":-8.875,"c:z b":-8.875,"w:fuersa":-8.875,"c:rsa":-8.875,"c:sa ":-8.875,"w:rutina":-6.661,"b:en_que":-7.498,"b:que_orden":-7.498,"b:orden_hago":-7.498,"b:hago_mi":-7.498,"b:mi_rutina":-7.966,"c: en":-5.638,"c:n q":-7.498,"c:e o":-7.327,"c:n h":-7.498,"c:o m":-5.904,"c: mi":-7.327,"c:mi ":-7.327,"c:i r":-7.327,"c: ru":-6.444,"c:rut":-6.444,"c:uti":-6.583,"c:tin":-6.661,"c:na ":-6.024,"w:rutna":-8.875,"c:utn":-8.321,"c:tna":-8.875,"w:rutnia":-8.875,"c:tni":-8.875,"c:nia":-8.875,"c:ia ":-7.18,"w:rutiina":-8.875,"c:tii":-8.321,"c:iin":-8.875,"c:n a":-7.053,"c:n k":-8.875,"w:abdomen":-7.966,"w:inicio":-7.327,"b:hago_abdomen":-8.321,"b:abdomen_al":-7.966,"b:al_inicio":-7.327,"b:inicio_o":-7.327,"c: ab":-7.327,"c:abd":-7.327,"c:bdo":-7.705,"c:dom":-6.838,"c:ome":-7.498,"c:men":-7.327,"c:l i":-7.18,"c: in":-7.18,"c:ini":-7.18,"c:nic":-7.327,"w:abdmen":-8.875,"c:bdm":-8.321,"c:dme":-8.875,"w:abdmoen":-8.875,"c:dmo":-8.875,"c:moe":-8.875,"c:oen":-8.875,"w:abdoomen":-8.875,"c:doo":-8.875,"c:oom":-8.875,"w:avdomen":-8.875,"c: av":-8.875,"c:avd":-8.875,"c:vdo":-8.875,"w:inisio":-8.875,"c:nis":-8.875,"w:musculo":-8.321,"w:entreno":-7.327,"b:musculo_entreno":-8.321,"b:entreno_primero":-7.327,"b:primero_en":-6.661,"b:en_la":-7.327,"c:e m":-7.327,"c: mu":-6.212,"c:mus":-7.498,"c:usc":-7.966,"c:scu":-8.321,"c:cul":-6.94,"c:ulo":-7.498,"c:lo ":-7.327,"c:ntr":-7.327,"c:tre":-7.327,"c:ren":-7.327,"c:eno":-6.661,"c:no ":-6.661,"c:n l":-7.327,"w:musulo":-8.875,"c:usu":-8.321,"c:sul":-8.875,"w:musuclo":-8.875,"c:suc":-8.875,"c:ucl":-8.875,"c:clo":-8.875,"w:muscculo":-8.875,"c:scc":-8.875,"c:ccu":-8.875,"w:muzculo":-8.875,"c:muz":-8.875,"c:uzc":-8.875,"c:zcu":-8.875,"w:peso":-7.327,"w:muerto":-7.18,"b:hago_peso":-7.498,"b:peso_muerto":-7.327,"b:muerto_primero":-7.18,"b:primero_o":-6.583,"b:o_sentadilla":-8.321,"c:pes":-6.583,"c:eso":-6.746,"c:so ":-6.746,"c:mue":-7.18,"c:ert":-7.18,"c:rto":-7.18,"c:to ":-7.18,"c:o s":-7.327,"w:pezo":-8.875,"c:pez":-7.053,"c:ezo":-8.321,"c:zo ":-8.321,"c:o z":-8.875,"w:mejor":-7.18,"w:empezar":-7.327,"w:por":-7.18,"w:mas":-7.327,"w:pesado":-7.327,"b:es_mejor":-7.327,"b:mejor_empezar":-7.327,"b:empezar_por":-7.327,"b:por_el":-7.18,"b:el_ejercicio":-7.966,"b:ejercicio_mas":-8.321,"b:mas_pesado":-7.327,"c:s m":-6.746,"c: me":-6.583,"c:mej":-6.583,"c:ejo":-6.583,"c:jor":-6.583,"c:or ":-6.511,"c:r e":-6.511,"c: em":-7.18,"c:emp":-7.18,"c:mpe":-7.18,"c:eza":-7.18,"c:zar":-7.327,"c:ar ":-6.583,"c:r p":-7.18,"c: ma":-7.18,"c:mas":-7.327,"c:as ":-6.381,"c:esa":-7.18,"c:sad":-7.327,"w:maz":-8.875,"w:pezado":-8.875,"c:z m":-8.321,"c:maz":-8.875,"c:az ":-7.966,"c:zad":-8.875,"w:empesar":-8.875,"c:sar":-8.875,"w:da":-7.327,"w:igual":-7.327,"b:da_igual":-7.327,"b:igual_el":-7.327,"c: da":-7.327,"c:a i":-7.327,"c: ig":-7.327,"c:igu":-7.327,"c:gua":-7.327,"w:como":-7.327,"w:ordeno":-7.327,"w:dia":-7.327,"b:como_ordeno":-7.327,"b:ordeno_los":-7.498,"b:del_dia":-7.327,"c:omo":-7.327,"c:mo ":-6.583,"c:o l":-7.327,"c:s d":-7.498,"c:del":-7.327,"c:l d":-7.327,"c: di":-7.327,"c:dia":-7.327,"c:z d":-8.875,"w:quiero":-7.498,"w:mejorar":-7.327,"w:dominadas":-8.321,"b:si_quiero":-7.705,"b:quiero_mejorar":-7.498,"b:mejorar_dominadas":-8.321,"b:dominadas_las":-8.321,"b:las_pongo":-7.498,"b:pongo_primero":-7.327,"c:i q":-7.498,"c:qui":-7.498,"c:uie":-7.498,"c:ora":-7.327,"c:rar":-7.327,"c:r d":-7.327,"c: do":-7.327,"c:omi":-7.327,"c:min":-7.705,"c:nad":-7.705,"c:das":-7.498,"c:s l":-7.498,"c:las":-7.498,"w:domiadas":-8.875,"c:mia":-8.321,"c:iad":-8.875,"w:domiandas":-8.875,"c:ian":-8.875,"c:and":-8.875,"c:nda":-8.875,"w:dominnadas":-8.875,"c:inn":-8.875,"c:nna":-8.875,"w:dominadaz":-8.875,"w:laz":-8.875,"c:daz":-8.875,"c:z l":-8.875,"c:laz":-8.875,"w:kiero":-8.875,"c:i k":-8.875,"c: ki":-8.875,"c:kie":-8.875,"w:optimo":-7.18,"w:gym":-7.327,"b:orden_optimo":-7.18,"b:optimo_de":-7.18,"b:de_ejercicios":-8.321,"b:ejercicios_en":-8.321,"b:en_el":-7.18,"b:el_gym":-7.327,"c:n o":-7.18,"c: op":-7.18,"c:opt":-7.18,"c:pti":-7.18,"c:tim":-7.18,"c:imo":-7.18,"c:o d":-6.583,"c:n e":-7.18,"c:l g":-7.18,"c: gy":-7.327,"c:gym":-7.327,"c:ym ":-7.327,"w:gllm":-8.875,"c: gl":-8.875,"c:gll":-8.875,"c:llm":-8.875,"c:lm ":-8.875,"w:multiarticulares":-8.321,"w:despues":-7.498,"b:multiarticulares_primero":-8.321,"b:o_despues":-7.498,"c:mul":-7.327,"c:ult":-7.327,"c:lti":-7.327,"c:tia":-7.327,"c:iar":-7.327,"c:art":-7.327,"c:rti":-7.705,"c:tic":-7.966,"c:icu":-7.705,"c:ula":-7.327,"c:lar":-7.327,"c:are":-7.327,"c:des":-7.498,"c:spu":-7.498,"w:multiartculares":-8.875,"c:rtc":-8.321,"c:tcu":-8.875,"w:multiartciulares":-8.875,"c:tci":-8.875,"c:ciu":-8.875,"c:iul":-8.875,"w:multiartiiculares":-8.875,"w:multiarticularez":-8.875,"w:dezpuez":-8.875,"c:dez":-8.875,"c:zpu":-8.875,"w:afecta":-7.327,"w:progreso":-7.498,"b:afecta_el":-7.327,"b:al_progreso":-7.498,"c: af":-7.327,"c:afe":-7.327,"c:fec":-7.327,"c:ect":-7.327,"c:cta":-7.327,"c:s a":-7.498,"c:rog":-7.327,"c:ogr":-7.327,"c:gre":-7.327,"w:progrezo":-8.875,"c:z a":-8.875,"w:full":-7.053,"w:body":-7.18,"b:que_va":-7.18,"b:en_una":-6.94,"b:una_rutina":-6.94,"b:rutina_full":-7.053,"b:full_body":-7.327,"c:n u":-6.94,"c: un":-6.94,"c:una":-6.94,"c:a r":-6.94,"c:a f":-6.94,"c:ful":-7.053,"c:ull":-7.053,"c:ll ":-6.94,"c:l b":-7.18,"c: bo":-7.053,"c:bod":-7.053,"c:ody":-7.053,"c:dy ":-7.053,"w:priero":-8.875,"w:priemro":-8.875,"c:iem":-8.875,"c:emr":-8.875,"c:mro":-8.875,"w:primmero":-8.875,"c:imm":-8.875,"c:mme":-8.875,"w:vody":-8.875,"c:l v":-8.875,"c: vo":-8.875,"c:vod":-8.875,"w:fuy":-8.875,"c:fuy":-8.875,"c:uy ":-8.875,"c:y b":-8.875,"w:bodll":-8.875,"c:odl":-8.875}},"distribucion_split":{"logPrior":-3.234,"logDefault":-10.212,"pesos":{"w:mejor":-5.817,"w:full":-5.489,"w:body":-5.625,"w:split":-6.011,"b:es_mejor":-6.431,"b:mejor_full":-7.692,"b:full_body":-5.782,"b:body_o":-7.313,"b:o_split":-7.167,"c: es":-6.055,"c:es ":-5.817,"c:s m":-6.252,"c: me":-5.717,"c:mej":-5.782,"c:ejo":-5.817,"c:jor":-5.782,"c:or ":-5.148,"c:r f":-6.308,"c: fu":-5.37,"c:ful":-5.489,"c:ull":-5.326,"c:ll ":-5.204,"c:l b":-5.625,"c: bo":-5.489,"c:bod":-5.489,"c:ody":-5.489,"c:dy ":-5.489,"c:y o":-7.167,"c: o ":-5.392,"c:o s":-6.498,"c: sp":-6.011,"c:spl":-6.011,"c:pli":-5.853,"c:lit":-5.853,"c:it ":-5.853,"w:meor":-8.862,"c:meo":-8.307,"c:eor":-8.862,"w:meojr":-8.862,"c:eoj":-8.862,"c:ojr":-8.862,"c:jr ":-8.862,"w:mejjor":-8.862,"c:ejj":-8.862,"c:jjo":-8.862,"w:vody":-7.485,"b:full_vody":-7.485,"c:l v":-7.313,"c: vo":-7.485,"c:vod":-7.485,"w:ez":-7.692,"w:zplit":-7.692,"b:ez_mejor":-7.953,"c: ez":-7.692,"c:ez ":-7.485,"c:z m":-7.953,"c:o z":-8.307,"c: zp":-7.692,"c:zpl":-7.692,"w:fuy":-7.485,"b:fuy_body":-7.485,"c:fuy":-7.485,"c:uy ":-7.313,"c:y b":-7.313,"w:bodll":-7.485,"b:full_bodll":-7.485,"c:odl":-7.485,"c:dll":-7.485,"c:l o":-7.313,"w:vs":-6.498,"w:torso":-5.969,"w:pierna":-6.055,"b:body_vs":-7.485,"b:vs_torso":-7.167,"b:torso_pierna":-6.252,"c:y v":-7.167,"c: vs":-6.498,"c:vs ":-6.498,"c:s t":-7.039,"c: to":-5.596,"c:tor":-5.817,"c:ors":-5.969,"c:rso":-5.969,"c:so ":-5.969,"c:o p":-5.655,"c: pi":-5.817,"c:pie":-5.817,"c:ier":-5.929,"c:ern":-5.969,"c:rna":-5.853,"c:na ":-5.166,"w:piena":-8.307,"b:torso_piena":-8.307,"c:ien":-6.149,"c:ena":-6.308,"w:pienra":-8.307,"b:torso_pienra":-8.307,"c:enr":-8.307,"c:nra":-8.307,"c:ra ":-5.817,"w:pierrna":-8.307,"b:torso_pierrna":-8.307,"c:err":-8.307,"c:rrn":-8.307,"w:bs":-8.307,"c: bs":-8.307,"c:bs ":-8.307,"w:vz":-8.307,"w:torzo":-7.692,"b:torzo_pierna":-7.692,"c: vz":-8.307,"c:vz ":-8.307,"c:z t":-8.862,"c:orz":-7.692,"c:rzo":-7.692,"c:zo ":-7.692,"w:distribucion":-8.307,"b:distribucion_es":-8.307,"c: qu":-5.969,"c:que":-5.969,"c:ue ":-5.969,"c:e d":-6.431,"c: di":-5.013,"c:dis":-7.167,"c:ist":-7.167,"c:str":-7.167,"c:tri":-7.039,"c:rib":-7.485,"c:ibu":-7.692,"c:buc":-7.692,"c:uci":-7.313,"c:cio":-7.167,"c:ion":-6.431,"c:on ":-6.431,"c:n e":-7.039,"w:distriucion":-8.862,"c:riu":-8.307,"c:iuc":-8.862,"w:distriubcion":-8.862,"c:iub":-8.862,"c:ubc":-8.862,"c:bci":-8.862,"w:distribbucion":-8.862,"c:ibb":-8.862,"c:bbu":-8.862,"w:distrivucion":-8.862,"c:riv":-8.862,"c:ivu":-8.862,"c:vuc":-8.862,"w:diztribucion":-8.862,"c:diz":-8.862,"c:izt":-8.862,"c:ztr":-8.862,"w:distribusion":-8.862,"c:bus":-8.862,"c:usi":-8.862,"c:sio":-7.167,"w:ke":-7.692,"c: ke":-7.692,"c:ke ":-7.692,"w:conviene":-7.167,"w:push":-7.313,"w:pull":-7.167,"w:legs":-7.167,"w:upper":-6.431,"w:lower":-6.308,"b:conviene_push":-8.307,"b:push_pull":-7.485,"b:pull_legs":-7.313,"b:legs_o":-7.167,"b:o_upper":-7.039,"b:upper_lower":-6.431,"c: co":-6.149,"c:con":-6.431,"c:onv":-6.57,"c:nvi":-6.926,"c:vie":-7.167,"c:ene":-6.57,"c:ne ":-6.431,"c:e p":-6.011,"c: pu":-6.368,"c:pus":-7.167,"c:ush":-7.313,"c:sh ":-7.313,"c:h p":-7.167,"c:pul":-7.167,"c:l l":-7.039,"c: le":-7.039,"c:leg":-6.648,"c:egs":-7.167,"c:gs ":-7.167,"c:s o":-7.167,"c:o u":-7.039,"c: up":-6.308,"c:upp":-6.431,"c:ppe":-6.431,"c:per":-6.368,"c:er ":-5.37,"c:r l":-6.308,"c: lo":-6.308,"c:low":-6.308,"c:owe":-6.308,"c:wer":-6.308,"w:convene":-8.307,"c:nve":-7.692,"c:ven":-8.307,"w:conveine":-8.307,"c:vei":-8.307,"c:ein":-7.953,"c:ine":-8.307,"w:conviiene":-8.307,"c:vii":-7.692,"c:iie":-7.953,"w:conbiene":-8.307,"c:onb":-8.307,"c:nbi":-8.307,"c:bie":-8.307,"w:puzh":-8.862,"w:legz":-8.862,"c:puz":-8.862,"c:uzh":-8.862,"c:zh ":-8.862,"c:egz":-8.862,"c:gz ":-8.862,"c:z o":-8.862,"w:puy":-8.862,"c:puy":-8.862,"c:y l":-8.862,"w:pus":-8.862,"c:us ":-8.862,"c:s p":-7.167,"w:rutina":-6.648,"w:dividida":-8.862,"w:cuerpo":-6.648,"w:completo":-7.485,"b:mejor_rutina":-7.485,"b:o_cuerpo":-7.485,"b:cuerpo_completo":-7.485,"c:r r":-7.485,"c: ru":-6.648,"c:rut":-6.648,"c:uti":-6.648,"c:tin":-6.648,"c:ina":-6.648,"c:a d":-7.485,"c:div":-6.368,"c:ivi":-6.368,"c:vid":-7.039,"c:idi":-6.926,"c:did":-7.953,"c:ida":-7.692,"c:da ":-6.648,"c:a o":-7.485,"c:o c":-5.969,"c: cu":-5.655,"c:cue":-5.969,"c:uer":-6.648,"c:erp":-6.648,"c:rpo":-6.648,"c:po ":-6.252,"c:com":-6.648,"c:omp":-7.485,"c:mpl":-7.485,"c:ple":-7.485,"c:let":-7.485,"c:eto":-7.485,"c:to ":-6.648,"w:diviida":-8.862,"c:iid":-8.307,"w:diviidda":-8.862,"c:idd":-7.953,"c:dda":-8.862,"w:dividdida":-8.862,"c:ddi":-8.862,"w:dibidida":-8.862,"c:dib":-7.953,"c:ibi":-7.953,"c:bid":-8.307,"w:weider":-8.307,"b:weider_o":-8.307,"b:o_torso":-7.039,"c: we":-7.485,"c:wei":-7.485,"c:eid":-7.953,"c:ide":-8.307,"c:der":-7.953,"c:r o":-7.485,"c:o t":-6.825,"w:weier":-8.862,"c:eie":-8.307,"w:weiedr":-8.862,"c:ied":-8.862,"c:edr":-8.862,"c:dr ":-8.862,"w:weidder":-8.862,"c:dde":-8.862,"b:o_torzo":-8.307,"w:cuantas":-7.953,"w:veces":-7.692,"w:por":-5.929,"w:semana":-7.313,"w:entreno":-7.167,"w:cada":-7.167,"w:musculo":-6.825,"b:veces_por":-7.692,"b:por_semana":-7.313,"b:semana_entreno":-7.313,"b:entreno_cada":-7.167,"b:cada_musculo":-7.313,"c:cua":-6.101,"c:uan":-7.485,"c:ant":-7.692,"c:nta":-7.485,"c:tas":-7.485,"c:as ":-5.541,"c:s v":-7.485,"c: ve":-7.313,"c:vec":-7.485,"c:ece":-6.825,"c:ces":-7.485,"c: po":-5.929,"c:por":-5.929,"c:r s":-6.733,"c: se":-6.431,"c:sem":-6.431,"c:ema":-6.368,"c:man":-6.431,"c:ana":-5.929,"c:a e":-6.368,"c: en":-5.541,"c:ent":-5.541,"c:ntr":-5.541,"c:tre":-5.717,"c:ren":-5.929,"c:eno":-7.167,"c:no ":-7.167,"c: ca":-7.167,"c:cad":-7.167,"c:ada":-7.167,"c:a m":-6.648,"c: mu":-6.252,"c:mus":-6.431,"c:usc":-6.431,"c:scu":-6.431,"c:cul":-6.252,"c:ulo":-6.648,"c:lo ":-6.648,"w:cuatas":-8.862,"c:uat":-8.307,"c:ata":-8.862,"w:cuatnas":-8.862,"c:atn":-8.862,"c:tna":-8.862,"c:nas":-7.167,"w:cuanntas":-8.862,"c:ann":-8.862,"c:nnt":-8.862,"w:beces":-8.862,"c:s b":-8.862,"c: be":-8.862,"c:bec":-8.862,"w:cuantaz":-8.862,"w:vecez":-8.862,"w:zemana":-8.862,"w:muzculo":-8.307,"c:taz":-8.862,"c:az ":-7.313,"c:z v":-8.862,"c:cez":-8.862,"c:z p":-8.862,"c:r z":-7.039,"c: ze":-7.953,"c:zem":-7.953,"c:muz":-7.953,"c:uzc":-7.953,"c:zcu":-7.953,"w:veses":-8.862,"c:ves":-8.862,"c:ese":-8.307,"c:ses":-8.862,"w:frecuencia":-7.167,"b:1_o":-7.485,"b:o_frecuencia":-7.692,"b:frecuencia_2":-7.692,"c: fr":-6.368,"c:fre":-6.368,"c:rec":-5.817,"c:ecu":-6.368,"c:uen":-6.825,"c:enc":-6.431,"c:nci":-6.252,"c:cia":-6.101,"c:ia ":-5.749,"c:a 1":-7.485,"c: 1 ":-7.485,"c:1 o":-7.485,"c:o f":-7.485,"c:a 2":-7.485,"c: 2 ":-7.485,"w:frecuncia":-8.307,"c:cun":-7.692,"c:unc":-8.307,"w:frecunecia":-8.307,"c:une":-8.307,"c:nec":-7.953,"c:eci":-7.953,"w:frecueencia":-8.307,"c:uee":-8.307,"c:een":-7.313,"w:frecuensia":-7.953,"c:ens":-7.692,"c:nsi":-7.692,"c:sia":-7.692,"w:elegir":-7.953,"w:para":-5.89,"w:dias":-6.199,"b:que_split":-7.692,"b:split_elegir":-8.307,"b:elegir_para":-7.953,"b:para_4":-7.313,"b:4_dias":-7.485,"c:e s":-7.485,"c:t e":-7.313,"c: el":-6.252,"c:ele":-7.313,"c:egi":-7.953,"c:gir":-7.692,"c:ir ":-6.648,"c:r p":-6.57,"c: pa":-5.89,"c:par":-5.655,"c:ara":-5.89,"c:a 4":-7.313,"c: 4 ":-7.313,"c:4 d":-7.313,"c:dia":-5.853,"c:ias":-6.199,"w:eleir":-8.862,"c:lei":-8.307,"c:eir":-8.862,"w:eleigr":-8.862,"c:eig":-8.862,"c:igr":-8.862,"c:gr ":-8.862,"w:eleggir":-8.862,"c:egg":-8.862,"c:ggi":-8.862,"w:diaz":-7.953,"c:e z":-8.862,"c:iaz":-7.953,"w:sirve":-6.57,"w:entrenar":-6.648,"b:sirve_entrenar":-7.692,"b:entrenar_full":-7.485,"b:body_3":-7.167,"b:3_dias":-7.039,"c: si":-6.431,"c:sir":-6.431,"c:irv":-6.431,"c:rve":-6.431,"c:ve ":-6.431,"c:e e":-6.926,"c:nar":-6.252,"c:ar ":-5.853,"c:y 3":-7.039,"c: 3 ":-6.926,"c:3 d":-6.926,"w:entrnar":-7.953,"c:trn":-7.313,"w:entrnear":-7.953,"c:rne":-7.692,"c:nea":-7.953,"c:ear":-7.953,"w:entreenar":-7.953,"c:ree":-7.313,"w:sirbe":-8.307,"c:irb":-8.307,"c:rbe":-8.307,"c:be ":-8.307,"w:zirve":-8.307,"c: zi":-8.307,"c:zir":-8.307,"c:l 3":-8.862,"w:division":-7.485,"w:recomiendas":-7.953,"b:que_division":-7.692,"b:division_de":-7.485,"b:de_rutina":-7.167,"b:rutina_recomiendas":-7.953,"c:vis":-7.485,"c:isi":-7.313,"c:n d":-7.167,"c: de":-7.167,"c:de ":-7.167,"c:e r":-6.498,"c:a r":-7.167,"c: re":-6.498,"c:eco":-7.167,"c:omi":-7.485,"c:mie":-7.692,"c:end":-7.313,"c:nda":-7.167,"c:das":-7.313,"w:recomendas":-8.862,"c:ome":-8.307,"c:men":-8.862,"w:recomeindas":-8.862,"c:mei":-8.862,"c:ind":-8.862,"w:recomiiendas":-8.862,"c:mii":-8.862,"w:dibision":-8.862,"c:bis":-8.862,"w:divizion":-8.862,"w:recomiendaz":-8.862,"c:viz":-8.862,"c:izi":-8.862,"c:zio":-8.862,"c:daz":-8.862,"w:dia":-7.485,"b:mejor_entrenar":-8.307,"b:entrenar_un":-8.307,"b:un_musculo":-7.692,"b:musculo_por":-7.692,"b:por_dia":-7.485,"c:r e":-7.485,"c:r u":-7.485,"c: un":-7.485,"c:un ":-7.485,"c:n m":-7.485,"c:r d":-7.485,"w:diferencia":-7.485,"w:entre":-6.926,"b:diferencia_entre":-7.485,"b:entre_full":-7.039,"b:body_y":-7.167,"b:y_torso":-7.167,"c:dif":-6.926,"c:ife":-6.926,"c:fer":-6.926,"c:ere":-7.167,"c:re ":-6.926,"c:e f":-6.926,"c:y y":-7.039,"c: y ":-7.039,"c:y t":-7.039,"w:diferncia":-8.862,"c:rnc":-8.862,"w:difernecia":-8.862,"w:difereencia":-8.862,"w:diferensia":-8.862,"w:ll":-8.862,"c: ll":-8.862,"c:l t":-8.862,"w:ppl":-7.485,"w:masa":-7.692,"b:ppl_o":-7.485,"b:pierna_para":-8.307,"b:para_masa":-7.692,"c: pp":-7.485,"c:ppl":-7.485,"c:pl ":-7.485,"c:a p":-7.485,"c: ma":-7.485,"c:mas":-7.692,"c:asa":-7.692,"c:sa ":-7.692,"w:maza":-8.862,"c:maz":-8.862,"c:aza":-8.862,"c:za ":-8.862,"w:cual":-6.498,"w:semanal":-7.313,"b:cual_es":-7.692,"b:es_el":-7.692,"b:el_mejor":-7.485,"b:mejor_split":-7.692,"c:ual":-6.498,"c:al ":-5.929,"c:l e":-7.485,"c:s e":-7.692,"c:el ":-6.648,"c:l m":-7.485,"c:t s":-6.733,"c:nal":-6.825,"w:semnal":-8.862,"c:emn":-8.307,"c:mna":-8.307,"w:semnaal":-8.862,"c:naa":-8.862,"c:aal":-8.862,"w:semaanal":-8.862,"c:maa":-8.862,"c:aan":-8.862,"w:zemanal":-8.307,"c:z e":-8.862,"c:t z":-8.307,"w:todo":-7.167,"w:dividir":-7.313,"w:zonas":-7.485,"b:entrenar_todo":-7.692,"b:todo_el":-7.167,"b:el_cuerpo":-7.167,"b:cuerpo_o":-7.167,"b:o_dividir":-7.313,"b:dividir_por":-7.313,"b:por_zonas":-7.485,"c:r t":-7.167,"c:tod":-7.167,"c:odo":-7.167,"c:do ":-7.167,"c:o e":-7.167,"c:l c":-7.039,"c:o o":-7.167,"c:o d":-7.167,"c:dir":-7.167,"c: zo":-7.313,"c:zon":-7.313,"c:ona":-7.167,"w:dibidir":-8.862,"w:zonaz":-8.862,"c:naz":-8.862,"w:sonas":-8.862,"c: so":-8.862,"c:son":-8.862,"w:grupo":-7.313,"w:muscular":-7.485,"b:semanal_por":-7.485,"b:por_grupo":-7.313,"b:grupo_muscular":-7.485,"c:a s":-7.485,"c:l p":-7.313,"c:r g":-7.313,"c: gr":-7.313,"c:gru":-7.313,"c:rup":-7.313,"c:upo":-7.313,"c:o m":-7.313,"c:ula":-7.313,"c:lar":-7.313,"w:muzcular":-8.862,"c:a z":-8.862,"w:reparto":-7.167,"b:que_reparto":-7.313,"b:reparto_conviene":-7.953,"b:conviene_para":-7.953,"b:para_5":-7.167,"b:5_dias":-7.313,"c:rep":-7.167,"c:epa":-7.167,"c:art":-7.167,"c:rto":-7.167,"c:a 5":-7.167,"c: 5 ":-7.167,"c:5 d":-7.167,"w:bro":-7.167,"w:crecer":-7.692,"b:bro_split":-7.313,"b:split_sirve":-7.313,"b:sirve_para":-7.313,"b:para_crecer":-7.692,"c: br":-7.167,"c:bro":-7.167,"c:ro ":-7.039,"c:a c":-7.039,"c: cr":-7.039,"c:cre":-7.039,"c:cer":-7.485,"w:creer":-8.862,"c:eer":-8.862,"w:creecr":-8.862,"c:eec":-8.862,"c:ecr":-8.862,"c:cr ":-8.862,"w:creccer":-8.862,"c:ecc":-8.862,"c:cce":-8.862,"w:vro":-8.862,"c: vr":-8.862,"c:vro":-8.862,"w:creser":-8.862,"c:res":-8.862,"c:ser":-8.862,"w:gana":-6.926,"b:lower_vs":-7.167,"b:vs_full":-7.313,"b:body_cual":-7.167,"b:cual_gana":-6.926,"c:r v":-7.039,"c:s f":-7.039,"c:y c":-7.039,"c:l g":-6.926,"c: ga":-6.926,"c:gan":-6.926,"w:uper":-8.862,"c:upe":-8.307,"w:upepr":-8.862,"c:pep":-8.862,"c:epr":-8.862,"c:pr ":-8.862,"c:r b":-8.862,"c:z f":-8.862}},"periodizacion":{"logPrior":-3.27,"logDefault":-10.16,"pesos":{"w:periodizacion":-7.433,"b:que_es":-6.773,"b:es_la":-7.115,"b:la_periodizacion":-7.901,"c: qu":-5.152,"c:que":-5.078,"c:ue ":-5.152,"c:e e":-6.446,"c: es":-5.731,"c:es ":-5.545,"c:s l":-7.115,"c: la":-5.231,"c:la ":-6.003,"c:a p":-6.988,"c: pe":-5.517,"c:per":-5.252,"c:eri":-5.341,"c:rio":-5.341,"c:iod":-5.573,"c:odi":-5.731,"c:diz":-5.959,"c:iza":-5.838,"c:zac":-6.874,"c:aci":-6.518,"c:cio":-6.2,"c:ion":-6.049,"c:on ":-6.379,"w:periodzacion":-8.255,"c:odz":-7.64,"c:dza":-7.901,"w:periodziacion":-8.255,"c:dzi":-8.255,"c:zia":-8.255,"c:iac":-8.255,"w:periodiizacion":-8.255,"c:dii":-8.255,"c:iiz":-8.255,"w:ez":-7.901,"b:que_ez":-8.255,"c: ez":-7.433,"c:ez ":-7.261,"c:z l":-8.81,"w:periodisacion":-8.255,"c:dis":-7.433,"c:isa":-7.433,"c:sac":-8.255,"w:periodizasion":-8.255,"c:zas":-8.255,"c:asi":-8.255,"c:sio":-7.901,"w:ke":-6.874,"b:ke_es":-8.255,"c: ke":-6.874,"c:ke ":-6.874,"w:por":-5.388,"w:cambian":-7.901,"w:semanas":-5.801,"b:por_que":-5.731,"b:que_cambian":-8.255,"b:cambian_las":-8.255,"b:las_6":-6.681,"b:6_semanas":-6.256,"c: po":-5.388,"c:por":-5.388,"c:or ":-5.388,"c:r q":-5.731,"c:e c":-6.446,"c: ca":-5.573,"c:cam":-6.446,"c:amb":-6.988,"c:mbi":-7.261,"c:bia":-6.988,"c:ian":-6.518,"c:an ":-6.446,"c:n l":-6.049,"c:las":-6.003,"c:as ":-5.114,"c:s 6":-6.681,"c: 6 ":-5.801,"c:6 s":-6.256,"c: se":-4.977,"c:sem":-5.191,"c:ema":-5.061,"c:man":-5.078,"c:ana":-5.061,"c:nas":-5.801,"w:camian":-8.81,"c:ami":-6.874,"c:mia":-8.255,"w:camiban":-8.81,"c:mib":-8.255,"c:iba":-8.255,"c:ban":-8.81,"w:cambbian":-8.81,"c:mbb":-8.255,"c:bbi":-8.255,"w:camvian":-8.81,"c:amv":-8.255,"c:mvi":-8.255,"c:via":-8.255,"w:laz":-7.64,"w:zemanaz":-7.433,"b:laz_6":-8.255,"b:6_zemanaz":-7.901,"c:laz":-7.64,"c:az ":-6.773,"c:z 6":-8.255,"c:6 z":-7.901,"c: ze":-6.681,"c:zem":-6.874,"c:naz":-7.433,"b:por_ke":-7.433,"c:r k":-7.433,"w:cuando":-6.596,"w:hago":-6.316,"w:semana":-6.097,"w:descarga":-7.115,"b:cuando_hago":-7.433,"b:hago_semana":-7.64,"b:semana_de":-7.433,"b:de_descarga":-8.255,"c: cu":-6.2,"c:cua":-6.2,"c:uan":-6.2,"c:and":-6.596,"c:ndo":-6.596,"c:do ":-5.603,"c:o h":-6.256,"c: ha":-5.765,"c:hag":-6.316,"c:ago":-6.147,"c:go ":-6.147,"c:o s":-6.316,"c:na ":-5.274,"c:a d":-6.147,"c: de":-4.856,"c:de ":-6.147,"c:e d":-7.261,"c:des":-5.801,"c:esc":-6.003,"c:sca":-6.446,"c:car":-6.446,"c:arg":-6.2,"c:rga":-6.003,"c:ga ":-6.147,"w:descrga":-7.901,"c:scr":-6.988,"c:crg":-7.64,"w:descraga":-7.901,"c:cra":-7.64,"c:rag":-7.64,"c:aga":-7.64,"w:descaarga":-7.901,"c:caa":-7.64,"c:aar":-7.64,"w:zemana":-7.64,"w:dezcarga":-7.901,"c:o z":-7.901,"c:dez":-7.433,"c:ezc":-7.64,"c:zca":-7.64,"w:ago":-7.901,"c:o a":-8.255,"c: ag":-7.901,"w:deload":-6.773,"b:es_un":-7.433,"b:un_deload":-7.901,"c:s u":-7.433,"c: un":-6.147,"c:un ":-6.596,"c:n d":-7.261,"c:del":-6.147,"c:elo":-6.681,"c:loa":-6.773,"c:oad":-6.681,"c:ad ":-6.147,"w:delad":-8.81,"c:ela":-8.255,"c:lad":-8.81,"w:delaod":-8.81,"c:lao":-8.81,"c:aod":-8.81,"c:od ":-8.81,"w:delooad":-8.81,"c:loo":-8.81,"c:ooa":-8.81,"c:z u":-8.81,"w:cambia":-7.901,"w:rutina":-7.115,"w:cada":-6.518,"b:que_cambia":-8.255,"b:cambia_la":-7.901,"b:la_rutina":-7.115,"b:rutina_cada":-7.115,"b:cada_semana":-7.261,"c:ia ":-6.097,"c:a l":-7.115,"c:a r":-6.518,"c: ru":-7.115,"c:rut":-6.874,"c:uti":-7.115,"c:tin":-7.115,"c:ina":-7.115,"c:a c":-6.518,"c:cad":-6.518,"c:ada":-6.518,"c:da ":-6.518,"c:a s":-6.596,"w:camia":-8.81,"w:camiba":-8.81,"c:ba ":-8.81,"w:cambbia":-8.81,"w:camvia":-8.81,"c:a z":-8.255,"w:sirve":-7.433,"w:periodizar":-7.261,"w:entrenamiento":-7.64,"b:sirve_periodizar":-7.64,"b:periodizar_el":-7.261,"b:el_entrenamiento":-7.64,"c: si":-6.2,"c:sir":-7.261,"c:irv":-7.261,"c:rve":-7.261,"c:ve ":-7.261,"c:e p":-6.097,"c:zar":-7.115,"c:ar ":-5.838,"c:r e":-7.115,"c: el":-6.518,"c:el ":-6.147,"c:l e":-7.115,"c: en":-6.049,"c:ent":-6.049,"c:ntr":-6.446,"c:tre":-6.446,"c:ren":-6.446,"c:ena":-7.433,"c:nam":-7.64,"c:mie":-7.261,"c:ien":-7.115,"c:nto":-7.115,"c:to ":-6.097,"w:entrenmiento":-8.81,"c:enm":-8.255,"c:nmi":-8.81,"w:entrenmaiento":-8.81,"c:nma":-8.81,"c:mai":-8.81,"c:aie":-8.81,"w:entrenaamiento":-8.81,"c:naa":-8.255,"c:aam":-8.81,"w:sirbe":-8.81,"c:irb":-8.81,"c:rbe":-8.81,"c:be ":-8.81,"w:zirve":-8.81,"c: zi":-7.901,"c:zir":-8.81,"w:periodisar":-8.81,"c:sar":-7.433,"w:cuantas":-7.433,"b:cada_cuantas":-7.433,"b:cuantas_semanas":-7.433,"b:semanas_hago":-7.64,"c:ant":-7.261,"c:nta":-7.261,"c:tas":-7.433,"c:s s":-6.316,"c:s h":-7.64,"c:o d":-6.518,"w:cuantaz":-8.81,"c:taz":-8.81,"c:z z":-7.901,"c:z h":-8.81,"c:s a":-8.81,"w:pasa":-7.433,"w:despues":-8.255,"b:que_pasa":-7.64,"b:pasa_despues":-8.255,"b:despues_de":-8.255,"b:de_las":-7.433,"c: pa":-6.147,"c:pas":-7.433,"c:asa":-7.433,"c:sa ":-7.261,"c:esp":-7.901,"c:spu":-8.255,"c:pue":-7.64,"c:ues":-6.988,"c:s d":-6.316,"c:e l":-6.596,"w:desues":-8.81,"c:esu":-8.255,"c:sue":-8.81,"w:desupes":-8.81,"c:sup":-8.81,"c:upe":-7.64,"c:pes":-8.81,"w:desppues":-8.81,"c:spp":-8.81,"c:ppu":-8.81,"w:paza":-8.81,"w:dezpuez":-8.81,"c:paz":-8.81,"c:aza":-8.81,"c:za ":-7.115,"c:ezp":-8.81,"c:zpu":-8.81,"c:uez":-8.255,"c:z d":-7.901,"w:como":-6.147,"w:funciona":-7.433,"w:mesociclo":-8.81,"b:como_funciona":-7.433,"b:funciona_un":-7.433,"c: co":-6.147,"c:com":-6.147,"c:omo":-6.147,"c:mo ":-5.877,"c:o f":-7.261,"c: fu":-6.518,"c:fun":-7.261,"c:unc":-7.433,"c:nci":-6.681,"c:ona":-7.261,"c:a u":-7.261,"c:n m":-7.261,"c: me":-7.261,"c:mes":-7.433,"c:eso":-7.433,"c:soc":-8.255,"c:oci":-8.255,"c:cic":-6.988,"c:icl":-6.681,"c:clo":-6.596,"c:lo ":-6.2,"w:mesoiclo":-8.81,"c:soi":-8.255,"c:oic":-8.255,"w:mesoicclo":-8.81,"c:icc":-8.81,"c:ccl":-8.81,"w:mesocciclo":-8.81,"c:occ":-8.81,"c:cci":-8.81,"w:mezociclo":-8.81,"c:mez":-8.81,"c:ezo":-8.81,"c:zoc":-8.81,"w:funsiona":-8.81,"w:mesosiclo":-8.81,"c:uns":-8.81,"c:nsi":-7.433,"c:sos":-8.81,"c:osi":-8.81,"c:sic":-8.255,"w:necesario":-8.255,"w:hacer":-7.433,"b:es_necesario":-8.255,"b:hacer_deload":-7.433,"c:s n":-7.261,"c: ne":-6.446,"c:nec":-6.596,"c:ece":-6.596,"c:ces":-6.988,"c:esa":-7.901,"c:ari":-6.518,"c:io ":-7.115,"c:hac":-6.773,"c:ace":-6.596,"c:cer":-7.261,"c:er ":-7.115,"c:r d":-7.115,"w:neceario":-8.81,"c:cea":-8.255,"c:ear":-8.81,"w:neceasrio":-8.81,"c:eas":-8.81,"c:asr":-8.81,"c:sri":-8.81,"w:necessario":-8.81,"c:ess":-8.81,"c:ssa":-8.81,"w:necezario":-8.81,"c:z n":-8.81,"c:cez":-8.255,"c:eza":-8.81,"w:nesesario":-8.81,"w:haser":-8.81,"c:nes":-8.255,"c:ese":-8.255,"c:ses":-8.255,"c:has":-8.255,"c:ase":-8.255,"c:ser":-7.115,"w:acer":-8.81,"c: ac":-8.255,"w:no":-6.518,"w:repito":-7.261,"w:siempre":-8.255,"w:mismo":-7.433,"b:que_no":-7.433,"b:no_repito":-7.261,"b:repito_siempre":-8.255,"b:siempre_lo":-8.255,"b:lo_mismo":-7.433,"c:e n":-7.261,"c: no":-6.518,"c:no ":-6.518,"c:o r":-7.261,"c: re":-6.596,"c:rep":-7.261,"c:epi":-7.261,"c:pit":-7.261,"c:ito":-6.518,"c:sie":-7.433,"c:iem":-7.64,"c:emp":-7.901,"c:mpr":-7.64,"c:pre":-7.433,"c:re ":-6.518,"c: lo":-7.261,"c:o m":-7.261,"c: mi":-7.261,"c:mis":-7.433,"c:ism":-7.433,"c:smo":-7.433,"w:siepre":-8.81,"c:iep":-8.255,"c:epr":-8.255,"w:siepmre":-8.81,"c:epm":-8.81,"c:pmr":-8.81,"c:mre":-8.81,"w:siemmpre":-8.81,"c:emm":-8.81,"c:mmp":-8.81,"w:ziempre":-8.81,"w:mizmo":-8.81,"c:zie":-8.81,"c:miz":-8.81,"c:izm":-8.81,"c:zmo":-8.81,"w:para":-6.518,"w:fuerza":-7.261,"w:hipertrofia":-7.261,"b:periodizacion_para":-8.255,"b:para_fuerza":-7.261,"b:fuerza_o":-7.261,"b:o_hipertrofia":-7.261,"c:n p":-6.518,"c:par":-6.518,"c:ara":-6.518,"c:ra ":-6.518,"c:a f":-7.115,"c:fue":-7.115,"c:uer":-6.988,"c:erz":-7.261,"c:rza":-7.261,"c:a o":-7.115,"c: o ":-7.115,"c: hi":-7.261,"c:hip":-7.261,"c:ipe":-7.115,"c:ert":-7.115,"c:rtr":-7.115,"c:tro":-7.115,"c:rof":-7.115,"c:ofi":-7.115,"c:fia":-7.115,"w:fuersa":-8.81,"c:ers":-8.81,"c:rsa":-8.81,"w:ipertrofia":-8.81,"c:o i":-8.81,"c: ip":-8.81,"w:hace":-7.433,"b:como_se":-7.261,"b:se_hace":-7.64,"b:hace_una":-7.433,"b:una_descarga":-7.901,"c:se ":-7.115,"c:e h":-6.596,"c:ce ":-7.261,"c:e u":-7.115,"c:una":-7.115,"w:ze":-8.81,"c:ze ":-8.81,"w:hase":-8.81,"w:ace":-8.81,"c:e a":-8.255,"b:que_hago":-7.433,"b:hago_en":-7.261,"b:en_la":-7.115,"b:la_semana":-7.901,"b:semana_6":-7.901,"c:o e":-6.147,"c:en ":-6.518,"c:a 6":-7.115,"w:semna":-8.81,"c:emn":-8.255,"c:mna":-8.255,"w:semnaa":-8.81,"c:aa ":-8.81,"w:semaana":-8.81,"c:maa":-8.81,"c:aan":-8.81,"w:bajo":-7.433,"w:volumen":-7.433,"w:recuperar":-7.901,"b:cuando_bajo":-7.433,"b:bajo_el":-7.433,"b:el_volumen":-7.433,"b:volumen_para":-7.433,"b:para_recuperar":-7.901,"c:o b":-7.433,"c: ba":-7.261,"c:baj":-7.433,"c:ajo":-7.261,"c:jo ":-7.261,"c:l v":-7.433,"c: vo":-7.433,"c:vol":-7.433,"c:olu":-7.261,"c:lum":-7.261,"c:ume":-7.261,"c:men":-7.261,"c:rec":-7.261,"c:ecu":-7.261,"c:cup":-7.64,"c:era":-7.433,"c:rar":-6.596,"w:recuerar":-8.81,"c:cue":-8.255,"w:recueprar":-8.81,"c:uep":-8.81,"c:pra":-8.81,"w:recupperar":-8.81,"c:upp":-8.81,"c:ppe":-8.81,"w:vajo":-8.81,"c:o v":-8.81,"c: va":-7.115,"c:vaj":-8.81,"w:bolumen":-8.81,"c:l b":-8.81,"c: bo":-8.81,"c:bol":-8.81,"w:varian":-7.261,"w:series":-7.261,"w:intensidad":-7.901,"b:que_varian":-7.433,"b:varian_las":-7.433,"b:las_series":-7.261,"b:series_e":-7.261,"b:e_intensidad":-7.901,"b:intensidad_por":-7.901,"b:por_semana":-7.261,"c:e v":-7.261,"c:var":-7.261,"c:ria":-7.115,"c:rie":-7.115,"c:ies":-7.261,"c:s e":-7.261,"c: e ":-7.115,"c:e i":-7.115,"c: in":-7.115,"c:int":-7.115,"c:nte":-7.115,"c:ten":-7.115,"c:ens":-7.433,"c:sid":-7.64,"c:ida":-7.261,"c:dad":-7.115,"c:d p":-7.115,"c:r s":-6.596,"w:intenidad":-8.81,"c:eni":-8.255,"c:nid":-8.81,"w:intenisdad":-8.81,"c:nis":-8.81,"c:isd":-8.81,"c:sda":-8.81,"w:intenssidad":-8.81,"c:nss":-8.81,"c:ssi":-8.81,"w:barian":-8.81,"c:e b":-8.81,"c:bar":-8.81,"w:zeriez":-8.81,"w:intenzidad":-8.81,"c:zer":-8.81,"c:iez":-8.81,"c:z e":-8.81,"c:enz":-8.81,"c:nzi":-8.81,"c:zid":-8.81,"c:r z":-8.255,"w:bloques":-8.81,"b:de_6":-7.115,"b:semanas_por":-7.261,"c: bl":-7.261,"c:blo":-7.261,"c:loq":-7.64,"c:oqu":-7.901,"c:e 6":-7.115,"c:s p":-7.261,"w:bloues":-8.81,"c:lou":-8.255,"c:oue":-8.81,"w:blouqes":-8.81,"c:ouq":-8.81,"c:uqe":-8.81,"c:qes":-8.81,"w:bloqques":-8.81,"c:oqq":-8.81,"c:qqu":-8.81,"w:vloques":-8.81,"c: vl":-8.81,"c:vlo":-8.81,"w:bloquez":-8.81,"c:z p":-8.81,"w:blokes":-8.81,"c:lok":-8.81,"c:oke":-8.81,"c:kes":-8.81,"w:estructurar":-8.255,"w:ciclo":-7.433,"b:como_estructurar":-8.255,"b:estructurar_las":-8.255,"b:las_semanas":-7.433,"b:semanas_del":-7.433,"b:del_ciclo":-7.433,"c:est":-6.681,"c:str":-7.433,"c:tru":-7.261,"c:ruc":-7.64,"c:uct":-7.901,"c:ctu":-7.64,"c:tur":-7.433,"c:ura":-7.261,"c:r l":-7.261,"c:l c":-7.261,"c: ci":-7.433,"w:estruturar":-8.81,"c:utu":-8.81,"w:estrutcurar":-8.81,"c:utc":-8.81,"c:tcu":-8.81,"c:cur":-8.81,"w:estruccturar":-8.81,"c:ucc":-8.81,"c:cct":-8.81,"w:eztructurar":-8.81,"c:ezt":-8.255,"c:ztr":-8.81,"w:siclo":-8.81,"c:l s":-8.81,"w:necesito":-7.433,"w:descargar":-7.901,"w:si":-7.261,"w:estoy":-7.433,"w:cansado":-7.261,"b:necesito_descargar":-8.255,"b:descargar_si":-7.901,"b:si_estoy":-7.433,"b:estoy_cansado":-7.433,"c:esi":-7.261,"c:sit":-7.261,"c:gar":-7.115,"c:si ":-7.261,"c:i e":-7.115,"c:sto":-7.261,"c:toy":-7.261,"c:oy ":-7.261,"c:y c":-7.261,"c:can":-7.115,"c:ans":-7.261,"c:nsa":-7.261,"c:sad":-6.988,"c:ado":-6.049,"w:descrgar":-8.81,"w:descragar":-8.81,"w:descaargar":-8.81,"w:necezito":-8.81,"w:dezcargar":-8.81,"w:zi":-8.81,"w:eztoy":-8.81,"w:canzado":-8.81,"c:ezi":-8.81,"c:zit":-8.81,"c:zi ":-8.81,"c:zto":-8.81,"c:anz":-8.81,"c:nza":-8.81,"c:zad":-6.518,"w:nesesito":-8.81,"w:estoll":-8.81,"c:tol":-8.81,"c:oll":-8.81,"c:ll ":-8.255,"w:diferencia":-7.261,"w:entre":-7.115,"w:periodizado":-6.874,"b:diferencia_entre":-7.261,"b:entre_periodizado":-7.901,"b:periodizado_y":-8.255,"b:y_no":-7.261,"b:no_periodizado":-7.261,"c: di":-7.115,"c:dif":-7.115,"c:ife":-7.115,"c:fer":-7.115,"c:ere":-7.115,"c:enc":-7.261,"c:cia":-7.261,"c:a e":-7.115,"c:o y":-7.261,"c: y ":-7.261,"c:y n":-7.261,"c:o p":-7.115,"w:perioizado":-8.81,"c:ioi":-8.255,"c:oiz":-8.81,"w:perioidzado":-8.81,"c:oid":-8.81,"c:idz":-8.81,"w:perioddizado":-8.81,"c:odd":-8.81,"c:ddi":-8.81,"w:periodisado":-8.255,"w:diferensia":-8.81,"c:sia":-8.81,"w:ll":-8.81,"c:o l":-8.81,"c: ll":-8.81,"c:l n":-8.81}},"cargas_reps":{"logPrior":-3.278,"logDefault":-10.219,"pesos":{"w:cuantas":-6.062,"w:repeticiones":-6.156,"w:hago":-6.74,"b:cuantas_repeticiones":-7.492,"c: cu":-5.549,"c:cua":-5.549,"c:uan":-5.724,"c:ant":-5.662,"c:nta":-5.549,"c:tas":-5.662,"c:as ":-4.821,"c:s r":-5.522,"c: re":-4.512,"c:rep":-4.512,"c:epe":-4.834,"c:pet":-4.989,"c:eti":-4.989,"c:tic":-5.522,"c:ici":-5.632,"c:cio":-5.4,"c:ion":-5.137,"c:one":-4.989,"c:nes":-5.137,"c:es ":-4.821,"c:s h":-6.934,"c: ha":-5.936,"c:hag":-6.74,"c:ago":-6.578,"c:go ":-5.692,"w:repetiiones":-6.934,"b:cuantas_repetiiones":-7.96,"c:tii":-6.259,"c:iio":-6.934,"w:repetiicones":-6.934,"b:cuantas_repetiicones":-7.96,"c:iic":-6.934,"c:ico":-6.315,"c:con":-6.315,"w:repeticciones":-6.934,"b:cuantas_repeticciones":-7.96,"c:icc":-6.934,"c:cci":-6.934,"w:cuantaz":-7.321,"w:repeticionez":-6.934,"b:cuantaz_repeticionez":-7.96,"c:taz":-7.174,"c:az ":-6.438,"c:z r":-7.174,"c:nez":-6.934,"c:ez ":-6.578,"c:z h":-8.315,"w:repetisiones":-6.934,"b:cuantas_repetisiones":-7.96,"c:tis":-6.934,"c:isi":-6.832,"c:sio":-6.832,"w:ago":-8.315,"c:s a":-7.174,"c: ag":-8.315,"w:mejor":-7.047,"w:mucho":-7.492,"w:peso":-5.977,"w:poco":-6.505,"b:es_mejor":-8.315,"b:mejor_mucho":-8.315,"b:mucho_peso":-7.699,"b:peso_o":-7.492,"b:o_poco":-7.321,"b:poco_peso":-6.655,"c: es":-6.655,"c:s m":-6.505,"c: me":-6.74,"c:mej":-6.934,"c:ejo":-7.047,"c:jor":-6.934,"c:or ":-5.86,"c:r m":-7.321,"c: mu":-5.79,"c:muc":-6.505,"c:uch":-6.655,"c:cho":-7.492,"c:ho ":-7.492,"c:o p":-5.692,"c: pe":-5.497,"c:pes":-5.423,"c:eso":-5.977,"c:so ":-5.977,"c:o o":-6.259,"c: o ":-5.977,"c: po":-5.724,"c:poc":-6.505,"c:oco":-6.505,"c:co ":-6.018,"w:meor":-8.869,"c:meo":-8.315,"c:eor":-8.869,"w:meojr":-8.869,"c:eoj":-8.869,"c:ojr":-8.869,"c:jr ":-8.869,"w:mejjor":-8.869,"c:ejj":-8.869,"c:jjo":-8.869,"w:ez":-8.315,"w:pezo":-7.699,"b:poco_pezo":-8.315,"c: ez":-8.315,"c:z m":-7.96,"c:pez":-7.047,"c:ezo":-7.699,"c:zo ":-7.699,"w:muco":-8.869,"c:uco":-8.869,"w:rango":-6.206,"w:para":-5.333,"w:hipertrofia":-6.578,"b:rango_de":-6.206,"b:de_repeticiones":-7.699,"b:repeticiones_para":-7.174,"b:para_hipertrofia":-6.578,"c: ra":-6.206,"c:ran":-6.206,"c:ang":-6.206,"c:ngo":-6.206,"c:o d":-5.86,"c: de":-5.692,"c:de ":-6.206,"c:e r":-5.898,"c:s p":-5.333,"c: pa":-5.333,"c:par":-5.333,"c:ara":-5.291,"c:ra ":-5.333,"c:a h":-6.578,"c: hi":-6.578,"c:hip":-6.578,"c:ipe":-6.438,"c:per":-6.438,"c:ert":-6.438,"c:rtr":-6.438,"c:tro":-6.438,"c:rof":-6.438,"c:ofi":-6.438,"c:fia":-6.438,"c:ia ":-6.438,"b:de_repetiiones":-8.315,"b:repetiiones_para":-7.96,"b:de_repetiicones":-8.315,"b:repetiicones_para":-7.96,"b:de_repeticciones":-8.315,"b:repeticciones_para":-7.96,"b:de_repeticionez":-8.315,"b:repeticionez_para":-7.96,"c:z p":-6.934,"b:de_repetisiones":-8.315,"b:repetisiones_para":-7.96,"w:ipertrofia":-8.315,"b:para_ipertrofia":-8.315,"c:a i":-7.047,"c: ip":-8.315,"w:reps":-5.977,"w:ganar":-7.321,"w:fuerza":-6.062,"b:cuantas_reps":-8.315,"b:reps_para":-6.934,"b:para_ganar":-7.321,"b:ganar_fuerza":-7.492,"c:eps":-5.977,"c:ps ":-5.977,"c:a g":-7.321,"c: ga":-6.655,"c:gan":-6.655,"c:ana":-7.321,"c:nar":-7.174,"c:ar ":-6.505,"c:r f":-7.321,"c: fu":-5.898,"c:fue":-5.898,"c:uer":-5.898,"c:erz":-6.062,"c:rza":-6.062,"c:za ":-6.018,"w:cuatas":-7.96,"c:uat":-7.321,"c:ata":-7.699,"w:cuatnas":-7.96,"c:atn":-7.699,"c:tna":-7.699,"c:nas":-7.96,"w:cuanntas":-7.96,"c:ann":-7.699,"c:nnt":-7.699,"w:repz":-7.492,"b:repz_para":-8.315,"c:epz":-7.492,"c:pz ":-7.492,"w:fuersa":-7.699,"c:ers":-7.492,"c:rsa":-7.699,"c:sa ":-6.832,"w:sirve":-6.259,"w:hacer":-6.655,"w:15":-7.047,"w:musculo":-6.578,"b:sirve_hacer":-7.699,"b:hacer_15":-7.321,"b:15_repeticiones":-7.96,"b:para_musculo":-7.174,"c: si":-5.898,"c:sir":-6.108,"c:irv":-6.108,"c:rve":-6.108,"c:ve ":-6.108,"c:e h":-7.174,"c:hac":-6.655,"c:ace":-6.505,"c:cer":-6.206,"c:er ":-6.018,"c:r 1":-7.047,"c: 15":-7.047,"c:15 ":-7.047,"c:5 r":-6.438,"c:a m":-6.062,"c:mus":-6.578,"c:usc":-6.578,"c:scu":-6.578,"c:cul":-6.438,"c:ulo":-6.438,"c:lo ":-5.756,"w:sirbe":-7.96,"c:irb":-7.96,"c:rbe":-7.96,"c:be ":-7.96,"w:zirve":-7.96,"w:muzculo":-8.315,"c: zi":-7.699,"c:zir":-7.96,"c:muz":-8.315,"c:uzc":-8.315,"c:zcu":-8.315,"w:haser":-8.315,"c:has":-7.047,"c:ase":-8.315,"c:ser":-6.655,"w:acer":-8.315,"c:e a":-8.869,"c: ac":-8.315,"w:12":-6.578,"w:unico":-7.047,"b:8_a":-7.047,"b:a_12":-7.047,"b:12_repeticiones":-7.96,"b:repeticiones_es":-7.96,"b:es_lo":-7.174,"b:lo_unico":-7.047,"b:unico_que":-7.174,"b:que_sirve":-7.492,"c: 8 ":-7.047,"c:8 a":-7.047,"c: a ":-7.047,"c:a 1":-7.047,"c: 12":-6.578,"c:12 ":-6.578,"c:2 r":-6.578,"c:s e":-7.174,"c:s l":-7.174,"c: lo":-7.047,"c:o u":-7.047,"c: un":-7.047,"c:uni":-7.047,"c:nic":-7.047,"c:o q":-7.174,"c: qu":-6.156,"c:que":-6.156,"c:ue ":-6.156,"c:e s":-7.174,"c:z e":-8.869,"c:z l":-8.869,"c:e z":-8.869,"w:ke":-7.96,"c:o k":-8.869,"c: ke":-7.96,"c:ke ":-7.96,"w:cargas":-6.315,"w:altas":-7.492,"w:bajas":-7.699,"b:cargas_altas":-8.315,"b:altas_o":-7.492,"b:o_cargas":-7.492,"b:cargas_bajas":-7.699,"c: ca":-5.977,"c:car":-5.977,"c:arg":-6.062,"c:rga":-6.108,"c:gas":-6.259,"c: al":-7.321,"c:alt":-7.321,"c:lta":-7.321,"c:s o":-7.492,"c:o c":-6.505,"c:s b":-7.492,"c: ba":-7.492,"c:baj":-7.492,"c:aja":-7.321,"c:jas":-7.492,"w:caras":-8.869,"c:ras":-8.869,"w:carags":-8.869,"c:rag":-8.869,"c:ags":-8.869,"c:gs ":-8.869,"w:carggas":-8.869,"c:rgg":-8.869,"c:gga":-8.869,"w:vajas":-8.869,"c:s v":-7.492,"c: va":-8.869,"c:vaj":-8.869,"w:cargaz":-7.699,"w:altaz":-8.869,"w:bajaz":-8.869,"c:gaz":-7.699,"c:z a":-8.869,"c:z o":-8.869,"c:z b":-8.869,"c:jaz":-8.869,"w:repes":-6.934,"w:por":-6.315,"w:serie":-6.934,"w:definir":-7.492,"b:cuantas_repes":-7.96,"b:repes_por":-7.699,"b:por_serie":-6.934,"b:serie_para":-7.699,"b:para_definir":-7.492,"c:por":-6.315,"c:r s":-6.934,"c: se":-6.934,"c:eri":-6.74,"c:rie":-6.74,"c:ie ":-6.74,"c:e p":-6.108,"c:a d":-7.492,"c:def":-7.492,"c:efi":-7.492,"c:fin":-7.492,"c:ini":-7.492,"c:nir":-7.492,"c:ir ":-7.492,"b:cuatas_repes":-8.315,"b:cuatnas_repes":-8.315,"b:cuanntas_repes":-8.315,"w:repez":-8.315,"w:zerie":-8.315,"b:cuantaz_repez":-8.315,"b:por_zerie":-8.315,"c:r z":-8.315,"c: ze":-8.315,"c:zer":-8.315,"w:puedo":-7.047,"w:crecer":-7.699,"w:con":-7.047,"w:muchas":-7.321,"b:puedo_crecer":-7.699,"b:crecer_con":-7.699,"b:con_poco":-7.047,"b:peso_y":-7.321,"b:y_muchas":-7.492,"b:muchas_reps":-7.321,"c: pu":-7.047,"c:pue":-7.047,"c:ued":-7.047,"c:edo":-7.047,"c:do ":-6.259,"c: cr":-7.047,"c:cre":-7.047,"c:rec":-7.492,"c:ece":-7.699,"c:r c":-7.047,"c: co":-7.047,"c:on ":-7.047,"c:n p":-7.047,"c:o y":-7.174,"c: y ":-7.174,"c:y m":-7.174,"c:cha":-7.174,"w:creer":-8.869,"c:ree":-8.315,"c:eer":-8.315,"w:creecr":-8.869,"c:eec":-8.869,"c:ecr":-8.869,"c:cr ":-8.869,"w:creccer":-8.869,"c:ecc":-8.869,"c:cce":-8.869,"w:muchaz":-8.869,"c:haz":-8.869,"w:creser":-8.869,"c:res":-8.869,"c:ese":-8.869,"w:ll":-8.869,"c:o l":-6.438,"c: ll":-8.869,"c:ll ":-8.869,"c:l m":-8.869,"w:mucas":-8.869,"c:uca":-8.869,"c:cas":-8.869,"w:maxima":-7.174,"b:para_fuerza":-7.321,"b:fuerza_maxima":-7.321,"c:a f":-7.174,"c: ma":-7.174,"c:max":-7.174,"c:axi":-7.174,"c:xim":-7.174,"c:ima":-7.174,"c:ma ":-7.174,"w:da":-7.174,"w:solo":-7.321,"b:5_repeticiones":-8.315,"b:repeticiones_da":-8.315,"b:da_musculo":-7.321,"b:musculo_o":-7.321,"b:o_solo":-7.321,"b:solo_fuerza":-7.492,"c: 5 ":-7.174,"c:s d":-7.321,"c: da":-7.174,"c:da ":-7.174,"c:o s":-7.321,"c: so":-7.321,"c:sol":-7.321,"c:olo":-7.174,"c:o f":-6.578,"w:zolo":-8.869,"c:z d":-8.869,"c:o z":-8.869,"c: zo":-8.869,"c:zol":-8.869,"w:debo":-7.174,"w:levantar":-7.699,"b:que_peso":-7.321,"b:peso_debo":-7.321,"b:debo_levantar":-7.96,"c:deb":-7.174,"c:ebo":-7.174,"c:bo ":-7.174,"c: le":-7.047,"c:lev":-7.174,"c:eva":-7.174,"c:van":-7.492,"c:tar":-7.174,"w:levatar":-8.869,"c:vat":-8.315,"w:levatnar":-8.869,"w:levanntar":-8.869,"w:devo":-8.869,"c:dev":-8.869,"c:evo":-8.869,"c:vo ":-8.869,"w:lebantar":-8.869,"c:leb":-8.869,"c:eba":-8.869,"c:ban":-8.869,"w:pesado":-7.699,"w:moderado":-8.315,"b:mejor_6":-7.492,"b:6_reps":-7.699,"b:reps_pesado":-7.699,"b:pesado_o":-7.699,"b:o_12":-7.492,"b:12_reps":-7.699,"c:r 6":-7.492,"c: 6 ":-7.492,"c:6 r":-7.492,"c:esa":-6.934,"c:sad":-6.934,"c:ado":-6.934,"c:o 1":-7.492,"c: mo":-6.74,"c:mod":-6.74,"c:ode":-6.74,"c:der":-7.174,"c:era":-7.047,"c:rad":-7.174,"w:modeado":-8.869,"c:dea":-7.699,"c:ead":-8.315,"w:modeardo":-8.869,"c:ear":-8.315,"c:ard":-8.315,"c:rdo":-8.869,"w:moderrado":-8.869,"c:err":-8.315,"c:rra":-8.315,"w:pezado":-8.869,"c:eza":-8.315,"c:zad":-8.315,"w:salud":-7.699,"w:general":-8.315,"b:de_reps":-7.699,"b:para_salud":-7.699,"c:a s":-7.699,"c: sa":-7.699,"c:sal":-7.699,"c:alu":-7.492,"c:lud":-7.492,"c:ud ":-7.492,"c:d g":-7.492,"c: ge":-7.492,"c:gen":-7.492,"c:ene":-7.96,"c:ner":-8.315,"c:ral":-7.699,"c:al ":-6.74,"w:genral":-8.869,"c:enr":-8.315,"c:nra":-8.869,"w:genreal":-8.869,"c:nre":-8.869,"c:rea":-8.869,"c:eal":-8.869,"w:geneeral":-8.869,"c:nee":-8.869,"w:zalud":-8.869,"c:a z":-8.869,"c: za":-8.869,"c:zal":-8.869,"w:ejercicio":-7.492,"b:por_ejercicio":-7.492,"c:r e":-7.321,"c: ej":-7.321,"c:eje":-7.321,"c:jer":-7.321,"c:erc":-7.492,"c:rci":-7.492,"c:cic":-7.492,"c:io ":-7.321,"w:ejersisio":-8.869,"c:rsi":-8.869,"c:sis":-8.869,"w:si":-7.492,"w:entreno":-7.96,"w:ligero":-7.321,"w:gano":-7.321,"w:igual":-7.321,"b:si_entreno":-8.315,"b:entreno_ligero":-7.96,"b:ligero_gano":-7.321,"b:gano_fuerza":-7.492,"b:fuerza_igual":-7.492,"c:si ":-7.492,"c:i e":-7.321,"c: en":-7.321,"c:ent":-7.321,"c:ntr":-7.699,"c:tre":-7.96,"c:ren":-7.699,"c:eno":-7.492,"c:no ":-6.655,"c: li":-7.321,"c:lig":-7.321,"c:ige":-7.321,"c:ger":-7.321,"c:ero":-7.321,"c:ro ":-7.321,"c:o g":-7.321,"c:ano":-7.321,"c: ig":-7.321,"c:igu":-7.321,"c:gua":-7.321,"c:ual":-7.321,"w:enteno":-8.869,"c:nte":-8.315,"c:ten":-8.869,"w:enterno":-8.869,"c:ter":-8.869,"c:ern":-8.869,"c:rno":-8.869,"w:entrreno":-8.869,"c:trr":-8.869,"c:rre":-8.869,"w:zi":-8.869,"c:zi ":-8.869,"w:usa":-7.321,"w:prime":-7.174,"w:os":-7.321,"b:que_rango":-7.321,"b:repeticiones_usa":-8.315,"b:usa_prime":-7.321,"b:prime_os":-7.321,"c:s u":-7.321,"c: us":-7.321,"c:usa":-7.321,"c:a p":-7.174,"c: pr":-7.174,"c:pri":-7.174,"c:rim":-7.174,"c:ime":-7.174,"c:me ":-7.174,"c:e o":-7.174,"c: os":-7.321,"c:os ":-7.321,"w:uza":-8.869,"w:oz":-8.869,"c:z u":-8.869,"c: uz":-8.869,"c:uza":-8.869,"c: oz":-8.869,"c:oz ":-8.869,"w:20":-7.047,"b:hacer_20":-7.321,"b:20_repeticiones":-7.96,"b:repeticiones_sirve":-8.315,"b:sirve_para":-7.321,"c:r 2":-7.047,"c: 20":-7.047,"c:20 ":-7.047,"c:0 r":-7.047,"c:s s":-7.174,"c:z z":-8.869,"w:moderadas":-8.315,"w:vs":-7.699,"w:pesadas":-7.492,"b:cargas_moderadas":-8.315,"b:vs_cargas":-7.699,"b:cargas_pesadas":-7.492,"c:ada":-6.74,"c:das":-6.832,"c: vs":-7.699,"c:vs ":-7.699,"c:s c":-7.492,"w:modeadas":-8.869,"w:modeardas":-8.869,"c:rda":-8.869,"w:moderradas":-8.869,"w:bs":-8.869,"c: bs":-8.869,"c:bs ":-8.869,"w:moderadaz":-8.869,"w:vz":-8.869,"w:pezadaz":-8.869,"c:daz":-8.315,"c:z v":-8.869,"c: vz":-8.869,"c:vz ":-8.869,"c:z c":-8.869,"b:repes_hago":-7.699,"b:hago_por":-7.492}},"sin_condiciones":{"logPrior":-3.479,"logDefault":-9.891,"pesos":{"w:no":-5.22,"w:tengo":-5.734,"w:enfermedades":-7.632,"b:no_tengo":-5.734,"c: no":-5.22,"c:no ":-4.741,"c:o t":-5.532,"c: te":-5.734,"c:ten":-5.734,"c:eng":-5.734,"c:ngo":-5.734,"c:go ":-5.734,"c:o e":-7.164,"c: en":-5.608,"c:enf":-5.608,"c:nfe":-5.608,"c:fer":-5.608,"c:erm":-5.78,"c:rme":-6.249,"c:med":-5.168,"c:eda":-5.987,"c:dad":-5.734,"c:ade":-5.828,"c:des":-6.249,"c:es ":-5.304,"w:enfermdades":-7.632,"c:rmd":-6.992,"c:mda":-7.164,"w:enfermdeades":-7.632,"c:mde":-7.632,"c:dea":-7.632,"c:ead":-7.632,"w:enfermeedades":-7.632,"c:mee":-7.632,"c:eed":-7.632,"w:enfermedadez":-7.632,"c:dez":-6.846,"c:ez ":-6.718,"w:estoy":-6.411,"w:sano":-5.878,"b:estoy_sano":-7.986,"c: es":-5.78,"c:est":-5.648,"c:sto":-6.11,"c:toy":-5.987,"c:oy ":-5.878,"c:y s":-6.249,"c: sa":-5.304,"c:san":-5.878,"c:ano":-5.69,"w:esoy":-7.986,"b:esoy_sano":-7.986,"c:eso":-7.371,"c:soy":-7.986,"w:esoty":-7.986,"b:esoty_sano":-7.986,"c:sot":-7.986,"c:oty":-7.986,"c:ty ":-7.986,"w:esttoy":-7.986,"b:esttoy_sano":-7.986,"c:stt":-7.986,"c:tto":-7.986,"w:eztoy":-7.371,"w:zano":-7.371,"b:eztoy_zano":-7.986,"c: ez":-7.371,"c:ezt":-6.992,"c:zto":-7.371,"c:y z":-7.632,"c: za":-6.846,"c:zan":-7.371,"w:estoll":-7.371,"b:estoll_sano":-7.986,"c:tol":-6.177,"c:oll":-7.371,"c:ll ":-7.371,"c:l s":-7.632,"w:ninguna":-5.532,"w:lesion":-6.718,"c: ni":-4.922,"c:nin":-5.428,"c:ing":-5.496,"c:ngu":-5.532,"c:gun":-5.496,"c:una":-5.461,"c:na ":-5.428,"c:a l":-7.164,"c: le":-5.569,"c:les":-5.461,"c:esi":-5.78,"c:sio":-5.734,"c:ion":-5.194,"c:on ":-5.828,"w:ninuna":-8.541,"c:inu":-7.986,"c:nun":-8.541,"w:ninugna":-8.541,"c:nug":-8.541,"c:ugn":-8.541,"c:gna":-8.541,"w:ningguna":-8.541,"c:ngg":-8.541,"c:ggu":-8.541,"w:lezion":-7.986,"c:lez":-6.846,"c:ezi":-7.164,"c:zio":-7.164,"w:sin":-5.734,"w:patologias":-7.986,"c: si":-5.734,"c:sin":-5.648,"c:in ":-5.532,"c:n p":-7.164,"c: pa":-6.11,"c:pat":-6.504,"c:ato":-6.504,"c:olo":-6.411,"c:log":-7.371,"c:ogi":-6.992,"c:gia":-6.718,"c:ias":-6.177,"c:as ":-5.648,"w:patolgias":-7.986,"c:olg":-7.371,"c:lgi":-7.986,"w:patolgoias":-7.986,"c:lgo":-7.986,"c:goi":-7.986,"c:oia":-7.986,"w:patoloogias":-7.986,"c:loo":-7.986,"c:oog":-7.986,"w:zin":-7.164,"w:patologiaz":-7.986,"c: zi":-7.164,"c:zin":-7.164,"c:iaz":-7.632,"c:az ":-7.164,"w:tomo":-7.164,"w:medicamentos":-7.164,"b:no_tomo":-7.164,"c: to":-7.164,"c:tom":-7.164,"c:omo":-7.164,"c:mo ":-7.164,"c:o m":-6.504,"c: me":-5.364,"c:edi":-5.532,"c:dic":-5.395,"c:ica":-5.569,"c:cam":-6.718,"c:ame":-6.327,"c:men":-6.177,"c:ent":-6.11,"c:nto":-6.504,"c:tos":-6.718,"c:os ":-6.249,"w:medicaentos":-8.541,"c:cae":-7.986,"c:aen":-8.541,"w:medicaemntos":-8.541,"c:aem":-8.541,"c:emn":-8.541,"c:mnt":-8.541,"w:medicammentos":-8.541,"c:amm":-8.541,"c:mme":-7.632,"w:medicamentoz":-7.986,"c:toz":-7.986,"c:oz ":-7.632,"w:molestia":-8.541,"w:fisica":-7.371,"c:a m":-7.164,"c: mo":-6.327,"c:mol":-6.327,"c:ole":-6.327,"c:sti":-6.718,"c:tia":-6.411,"c:ia ":-7.164,"c:a f":-7.164,"c: fi":-7.164,"c:fis":-7.371,"c:isi":-6.992,"c:sic":-7.371,"c:ca ":-6.504,"w:moletia":-8.541,"c:let":-6.992,"c:eti":-8.541,"w:moletsia":-8.541,"c:ets":-8.541,"c:tsi":-8.541,"c:sia":-8.541,"w:molesstia":-8.541,"c:ess":-8.541,"c:sst":-8.541,"w:moleztia":-8.541,"w:fizica":-8.541,"c:zti":-7.986,"c:fiz":-8.541,"c:izi":-8.541,"c:zic":-8.541,"w:condiciones":-8.541,"w:medicas":-7.164,"c:o c":-6.992,"c: co":-5.987,"c:con":-6.327,"c:ond":-6.411,"c:ndi":-6.605,"c:ici":-7.371,"c:cio":-6.504,"c:one":-5.828,"c:nes":-5.987,"c:s m":-6.504,"c:cas":-7.164,"w:condiiones":-8.541,"c:dii":-7.632,"c:iio":-7.986,"w:condiicones":-8.541,"c:iic":-7.986,"c:ico":-6.846,"w:condicciones":-8.541,"c:icc":-8.541,"c:cci":-8.541,"w:condicionez":-8.541,"w:medicaz":-8.541,"c:nez":-7.371,"c:z m":-7.986,"c:caz":-8.541,"w:condisiones":-8.541,"c:dis":-7.986,"w:condicion":-8.541,"w:medica":-7.164,"c:a c":-7.164,"c:n m":-6.327,"w:condcion":-8.541,"c:ndc":-7.986,"c:dci":-7.986,"w:condciion":-8.541,"c:cii":-8.541,"w:condiicion":-8.541,"w:condision":-8.541,"w:lesiones":-6.504,"w:ni":-5.828,"b:sin_lesiones":-7.371,"b:lesiones_ni":-7.371,"c:n l":-7.164,"c:s n":-6.327,"c:ni ":-5.828,"c:i e":-7.164,"w:lezionez":-7.632,"c:z n":-7.632,"w:completamente":-7.632,"b:completamente_sano":-7.986,"c:y c":-7.164,"c:com":-6.992,"c:omp":-6.992,"c:mpl":-6.992,"c:ple":-6.992,"c:eta":-7.371,"c:tam":-7.371,"c:nte":-6.992,"c:te ":-6.992,"c:e s":-6.046,"w:compleamente":-8.541,"c:lea":-7.986,"c:eam":-8.541,"w:compleatmente":-8.541,"c:eat":-8.541,"c:atm":-8.541,"c:tme":-8.541,"w:complettamente":-8.541,"c:ett":-8.541,"c:tta":-8.541,"c:e z":-7.632,"c:l c":-8.541,"w:duele":-7.164,"w:articulacion":-8.541,"b:no_me":-7.164,"b:me_duele":-7.164,"b:duele_ninguna":-7.164,"c:me ":-7.164,"c:e d":-7.164,"c: du":-7.164,"c:due":-7.164,"c:uel":-7.164,"c:ele":-7.164,"c:le ":-6.327,"c:e n":-7.164,"c:a a":-7.164,"c: ar":-7.164,"c:art":-7.164,"c:rti":-7.164,"c:tic":-7.164,"c:icu":-7.164,"c:cul":-7.632,"c:ula":-7.986,"c:lac":-7.986,"c:aci":-7.632,"w:articuacion":-8.541,"c:cua":-7.986,"c:uac":-8.541,"w:articualcion":-8.541,"c:ual":-8.541,"c:alc":-8.541,"c:lci":-8.541,"w:articullacion":-8.541,"c:ull":-8.541,"c:lla":-8.541,"w:articulasion":-8.541,"c:las":-8.541,"c:asi":-8.541,"w:salud":-6.605,"b:sano_de":-7.164,"b:de_salud":-7.164,"c:o d":-6.992,"c: de":-6.992,"c:de ":-6.992,"c:sal":-6.11,"c:alu":-5.931,"c:lud":-6.046,"c:ud ":-6.411,"w:zalud":-7.986,"c:zal":-7.632,"w:cero":-7.164,"c: ce":-7.164,"c:cer":-7.164,"c:ero":-6.992,"c:ro ":-6.992,"c:o l":-6.992,"w:lesines":-8.541,"c:ine":-8.541,"w:lesinoes":-8.541,"c:ino":-8.541,"c:noe":-8.541,"c:oes":-8.541,"w:lesioones":-8.541,"c:ioo":-8.541,"c:oon":-8.541,"w:sero":-8.541,"c: se":-8.541,"c:ser":-8.541,"w:problemas":-8.541,"w:medicos":-7.164,"c:o p":-6.046,"c: pr":-6.992,"c:pro":-6.992,"c:rob":-7.164,"c:obl":-7.632,"c:ble":-6.718,"c:lem":-7.371,"c:ema":-7.164,"c:mas":-7.164,"c:cos":-7.164,"w:probemas":-8.541,"c:obe":-7.986,"c:bem":-8.541,"w:probelmas":-8.541,"c:bel":-8.541,"c:elm":-8.541,"c:lma":-8.541,"w:probllemas":-8.541,"c:bll":-8.541,"c:lle":-8.541,"w:provlemas":-8.541,"c:rov":-8.541,"c:ovl":-8.541,"c:vle":-7.986,"w:problemaz":-8.541,"w:medicoz":-8.541,"c:maz":-8.541,"c:coz":-8.541,"w:enfermedad":-7.371,"b:ninguna_enfermedad":-7.371,"b:enfermedad_ni":-7.986,"b:ni_lesion":-7.371,"c:a e":-6.504,"c:ad ":-6.504,"c:d n":-7.164,"c:i l":-6.504,"w:enferedad":-7.986,"b:ninguna_enferedad":-7.986,"c:ere":-7.371,"c:red":-7.986,"w:enferemdad":-7.986,"b:ninguna_enferemdad":-7.986,"c:rem":-7.986,"c:emd":-7.986,"w:enfermmedad":-7.986,"b:ninguna_enfermmedad":-7.986,"c:rmm":-7.986,"w:saludable":-7.986,"w:molestias":-6.992,"b:saludable_sin":-7.986,"b:sin_molestias":-6.992,"c:uda":-7.371,"c:dab":-7.371,"c:abl":-7.164,"w:saluable":-8.541,"c:lua":-7.986,"c:uab":-8.541,"w:saluadble":-8.541,"c:uad":-8.541,"c:adb":-8.541,"c:dbl":-8.541,"w:saluddable":-8.541,"c:udd":-8.541,"c:dda":-8.541,"w:saludavle":-8.541,"c:dav":-8.541,"c:avl":-8.541,"w:zaludable":-8.541,"w:moleztiaz":-8.541,"w:padezco":-7.371,"b:no_padezco":-7.371,"b:padezco_ninguna":-7.371,"c:pad":-7.164,"c:ezc":-7.371,"c:zco":-7.371,"c:co ":-7.164,"c:o n":-7.164,"w:padesco":-8.541,"c:esc":-8.541,"c:sco":-8.541,"w:perfecta":-7.986,"w:dolores":-7.371,"b:sin_dolores":-7.371,"c:d p":-7.164,"c: pe":-7.164,"c:per":-7.164,"c:erf":-7.164,"c:rfe":-7.632,"c:fec":-7.986,"c:ect":-7.632,"c:cta":-7.371,"c:ta ":-7.164,"c:a s":-7.371,"c:n d":-7.164,"c: do":-7.164,"c:dol":-7.164,"c:lor":-7.164,"c:ore":-7.164,"c:res":-7.371,"w:perfcta":-8.541,"c:rfc":-7.986,"c:fct":-8.541,"w:perfceta":-8.541,"c:fce":-8.541,"c:cet":-8.541,"w:perfeecta":-8.541,"c:fee":-8.541,"c:eec":-8.541,"w:dolorez":-8.541,"c:a z":-8.541,"c:rez":-8.541,"b:ni_lesiones":-7.371,"b:sano_sin":-7.371,"b:ni_medicamentos":-7.371,"c:o s":-7.371,"c:n e":-7.164,"c:i m":-7.164,"c:o z":-8.541}},"confirmacion":{"logPrior":-3.607,"logDefault":-9.49,"pesos":{"w:si":-5.131,"c: si":-4.963,"c:si ":-5.131,"w:porfa":-6.592,"b:si_porfa":-7.586,"c:i p":-5.646,"c: po":-5.061,"c:por":-5.379,"c:orf":-6.592,"c:rfa":-6.103,"c:fa ":-5.776,"w:pofa":-6.97,"b:si_pofa":-7.586,"c:pof":-6.318,"c:ofa":-6.97,"w:pofra":-6.97,"b:si_pofra":-7.586,"c:ofr":-6.97,"c:fra":-6.97,"c:ra ":-6.97,"w:porrfa":-6.97,"b:si_porrfa":-7.586,"c:orr":-6.97,"c:rrf":-6.97,"w:zi":-6.592,"b:zi_porfa":-7.586,"c: zi":-6.318,"c:zi ":-6.592,"w:por":-6.011,"w:favor":-7.586,"b:si_por":-6.763,"b:por_favor":-7.586,"c:or ":-5.646,"c:r f":-6.592,"c: fa":-6.592,"c:fav":-7.231,"c:avo":-7.586,"c:vor":-7.231,"w:faor":-8.14,"c:fao":-7.586,"c:aor":-8.14,"w:faovr":-8.14,"c:aov":-8.14,"c:ovr":-8.14,"c:vr ":-8.14,"w:favvor":-8.14,"c:avv":-8.14,"c:vvo":-8.14,"w:fabor":-8.14,"c:fab":-8.14,"c:abo":-8.14,"c:bor":-8.14,"w:dale":-5.709,"c: da":-5.709,"c:dal":-5.709,"c:ale":-5.477,"c:le ":-5.477,"c:e p":-6.97,"w:ok":-8.14,"c: ok":-7.231,"c:ok ":-8.14,"w:oqu":-8.14,"c: oq":-7.586,"c:oqu":-7.586,"c:qu ":-8.14,"w:okey":-8.14,"c:oke":-7.586,"c:key":-8.14,"c:ey ":-7.586,"w:okell":-8.14,"c:kel":-8.14,"c:ell":-8.14,"c:ll ":-8.14,"w:oquey":-8.14,"c:que":-6.592,"c:uey":-8.14,"w:vale":-8.14,"c: va":-6.97,"c:val":-8.14,"w:bale":-8.14,"c: ba":-7.586,"c:bal":-8.14,"w:claro":-6.592,"c: cl":-5.709,"c:cla":-6.205,"c:lar":-6.592,"c:aro":-6.205,"c:ro ":-5.926,"w:clro":-7.231,"c:clr":-6.592,"c:lro":-7.231,"w:clrao":-7.231,"c:lra":-7.231,"c:rao":-7.231,"c:ao ":-7.231,"w:claaro":-7.231,"c:laa":-7.231,"c:aar":-7.231,"b:claro_que":-7.586,"b:que_si":-6.97,"c:o q":-6.763,"c: qu":-6.763,"c:ue ":-6.763,"c:e s":-6.763,"c:e z":-8.14,"w:ke":-8.14,"c:o k":-8.14,"c: ke":-8.14,"c:ke ":-8.14,"w:obvio":-8.14,"c: ob":-6.763,"c:obv":-7.586,"c:bvi":-8.14,"c:vio":-7.231,"c:io ":-6.763,"w:obio":-8.14,"c:obi":-7.586,"c:bio":-7.586,"w:obivo":-8.14,"c:biv":-8.14,"c:ivo":-8.14,"c:vo ":-8.14,"w:obvvio":-8.14,"c:bvv":-8.14,"c:vvi":-7.586,"w:ovvio":-8.14,"c: ov":-8.14,"c:ovv":-8.14,"w:obbio":-8.14,"c:obb":-8.14,"c:bbi":-8.14,"w:bueno":-8.14,"c: bu":-6.97,"c:bue":-7.586,"c:uen":-7.586,"c:eno":-7.231,"c:no ":-6.97,"w:buno":-8.14,"c:bun":-7.586,"c:uno":-8.14,"w:buneo":-8.14,"c:une":-8.14,"c:neo":-8.14,"c:eo ":-8.14,"w:bueeno":-8.14,"c:uee":-7.586,"c:een":-8.14,"w:vueno":-8.14,"c: vu":-8.14,"c:vue":-8.14,"w:ya":-8.14,"c: ya":-8.14,"c:ya ":-8.14,"w:lla":-8.14,"c: ll":-8.14,"c:lla":-8.14,"c:la ":-8.14,"w:sip":-8.14,"c:sip":-8.14,"c:ip ":-7.586,"w:zip":-8.14,"c:zip":-8.14,"w:simon":-8.14,"c:sim":-7.586,"c:imo":-7.586,"c:mon":-7.231,"c:on ":-6.97,"w:sion":-8.14,"c:sio":-7.586,"c:ion":-8.14,"w:siomn":-8.14,"c:iom":-8.14,"c:omn":-8.14,"c:mn ":-8.14,"w:simmon":-8.14,"c:imm":-8.14,"c:mmo":-7.586,"w:zimon":-8.14,"c:zim":-8.14,"b:de_una":-7.586,"c: de":-7.231,"c:de ":-7.231,"c:e u":-7.586,"c: un":-7.586,"c:una":-7.586,"c:na ":-7.231,"w:na":-8.14,"c:e n":-8.14,"c: na":-8.14,"b:si_dale":-7.586,"c:i d":-7.231,"w:ale":-7.586,"c:i a":-8.14,"c: al":-7.586,"c:i c":-6.763,"w:perfecto":-8.14,"c: pe":-6.97,"c:per":-6.97,"c:erf":-6.97,"c:rfe":-7.586,"c:fec":-8.14,"c:ect":-7.586,"c:cto":-7.231,"c:to ":-6.205,"c:o d":-6.97,"w:perfcto":-8.14,"c:rfc":-7.586,"c:fct":-8.14,"w:perfceto":-8.14,"c:fce":-8.14,"c:cet":-8.14,"c:eto":-7.586,"w:perfeecto":-8.14,"c:fee":-8.14,"c:eec":-8.14,"w:hagamoslo":-8.14,"c: ha":-6.763,"c:hag":-6.763,"c:aga":-6.592,"c:gam":-6.97,"c:amo":-7.231,"c:mos":-7.231,"c:osl":-6.97,"c:slo":-6.763,"c:lo ":-6.592,"w:hagaoslo":-8.14,"c:gao":-7.586,"c:aos":-8.14,"w:hagaomslo":-8.14,"c:aom":-8.14,"c:oms":-8.14,"c:msl":-8.14,"w:hagammoslo":-8.14,"c:amm":-8.14,"w:hagamozlo":-8.14,"c:moz":-8.14,"c:ozl":-8.14,"c:zlo":-8.14,"w:agamoslo":-8.14,"c: ag":-8.14,"w:supuesto":-8.14,"c:r s":-6.97,"c: su":-6.97,"c:sup":-6.97,"c:upu":-6.763,"c:pue":-7.231,"c:ues":-8.14,"c:est":-7.586,"c:sto":-7.231,"w:supusto":-8.14,"c:pus":-7.586,"c:ust":-8.14,"w:supuseto":-8.14,"c:use":-8.14,"c:set":-8.14,"w:supueesto":-8.14,"c:ees":-8.14,"w:zupuezto":-8.14,"c:r z":-8.14,"c: zu":-8.14,"c:zup":-8.14,"c:uez":-8.14,"c:ezt":-8.14,"c:zto":-8.14,"w:va":-7.231,"b:va_dale":-7.586,"c:va ":-7.231,"c:a d":-7.231,"c:a a":-8.14,"w:ba":-8.14,"c:ba ":-8.14}}},"descripciones":{"saludo":"Abrir conversación.","despedida":"Cerrar conversación.","agradecer":"Dar las gracias.","crear_rutina":"Quiere que le armen un plan de entrenamiento.","cuantas_series":"Volumen: series semanales por grupo muscular.","descanso":"Descanso entre series o entre sesiones.","rir_esfuerzo":"RIR, RPE, proximidad al fallo.","progresion":"Estancamiento, subir peso, progresar.","ejercicio_alternativa":"Sustituir un ejercicio por otro.","dolor_lesion":"Dolor o molestia al entrenar. Puede activar derivación.","condicion_medica":"Enfermedad, patología o medicación. Activa anamnesis y derivación.","bandera_roja":"Síntoma de alarma. Para el entrenamiento y deriva de inmediato.","datos_personales":"Da peso, edad, altura o nivel.","disponibilidad":"Días disponibles y tiempo por sesión.","objetivo":"Qué quiere conseguir.","evidencia":"Pregunta por el porqué, la fuente o el estudio.","uso_app":"Cómo usar Prime OS.","nutricion":"Fuera del alcance del motor: nutrición y suplementos.","fuera_de_alcance":"No tiene que ver con entrenamiento.","cardio":"Cardio concurrente: correr, bici, caminar, antes o después de pesas.","orden_ejercicios":"Orden de los ejercicios dentro de la sesión.","distribucion_split":"Full body vs torso pierna vs push pull legs vs split.","periodizacion":"Semanas, descarga, deload y por qué cambian las 6 semanas.","cargas_reps":"Rango de repeticiones, mucho peso vs poco peso.","sin_condiciones":"Usuario confirma que no tiene enfermedades ni lesiones.","confirmacion":"Confirmación afirmativa simple a una propuesta del bot."}};
  const EMBEDDED_EVIDENCIA = {"_meta":{"proposito":"Resúmenes amigables de las 56 fuentes del EVIDENCE_REGISTRY de Prime OS, para que al pulsar una fuente el usuario entienda qué dice, qué NO dice y cómo la usa el motor.","autor":"Prime OS","version":"2026-12-17a","comoSeUsa":"Cada entrada se une al EVIDENCE_REGISTRY existente por su campo 'key', que coincide con las claves de EVIDENCE_KEYS en app.js. NO se modifica el registro original: se añade este archivo como capa de contenido.","aviso":"Las 56 fuentes han sido contrastadas con sus registros en PubMed/PMC. Los resúmenes tienen carácter divulgativo y no sustituyen el texto original ni el criterio profesional.","licencia":"Texto original redactado para Prime OS. No reproduce los artículos."},"fuentes":[{"key":"acsm2026","pmid":"41843416","orden":1,"etiqueta":"El marco general","tema":"marco","icono":"brujula","queDice":"Es el documento paraguas: resume lo que dicen muchas revisiones a la vez sobre cómo prescribir entrenamiento de fuerza en adultos sanos, y lo traduce a recomendaciones prácticas. Para hipertrofia, volúmenes de ≥10 series semanales por grupo se asociaron a más crecimiento.","queSignifica":"No inventa una rutina concreta. Da el terreno de juego: rangos razonables de volumen, intensidad y frecuencia dentro de los cuales casi cualquier programa bien hecho funciona.","comoLoUsaPrimeOS":"Es la base de TODOS los objetivos. Cuando Prime OS elige un rango de repeticiones o un RIR objetivo, parte de aquí y luego lo afina con las fuentes específicas.","queNoDice":"No dice que exista una única rutina óptima, ni un número mágico de series. Tampoco fija un máximo de series ni un estancamiento en 18–20 series.","certeza":"alta","verificado":true,"grafico":{"tipo":"marco","nota":"Diagrama de 3 anillos: volumen, intensidad, frecuencia, con la zona de solape marcada como 'donde funciona casi todo'.","datos":"ilustrativo"}},{"key":"dose2026","pmid":"41343037","orden":2,"etiqueta":"Más series ayudan… hasta cierto punto","tema":"volumen","icono":"curva","queDice":"Analiza cuánto influyen las series semanales y la frecuencia en el músculo y la fuerza. Encuentra que más volumen ayuda, pero cada serie extra aporta menos que la anterior.","queSignifica":"Pasar de 4 a 8 series semanales en un músculo suele notarse mucho. Pasar de 20 a 24 casi no se nota, y te cuesta recuperación.","comoLoUsaPrimeOS":"Sustenta las bandas de volumen por grupo muscular y que el motor no suba series de forma automática e ilimitada. Las series indirectas cuentan como fracción configurable, no como ley.","queNoDice":"No fija un máximo fisiológico universal ni dice que todo el mundo deba llegar al tope del rango.","certeza":"alta","verificado":true,"grafico":{"tipo":"curva-rendimientos-decrecientes","x":"Series por semana","y":"Ganancia","puntos":[[0,0],[4,38],[8,66],[12,83],[16,92],[20,97],[24,100]],"anotacion":"La curva se aplana: el beneficio por serie extra baja.","datos":"ilustrativo"}},{"key":"bjsm2023","pmid":"37414459","orden":3,"etiqueta":"Varias recetas funcionan","tema":"marco","icono":"red","queDice":"Una revisión con meta-análisis en red que compara muchas prescripciones distintas a la vez. Para fuerza destacan las cargas altas; para hipertrofia aparecen entre las mejores las de múltiples series.","queSignifica":"No hay una sola forma correcta de entrenar. Hay un conjunto de combinaciones que funcionan, y puedes elegir la que encaje contigo.","comoLoUsaPrimeOS":"Justifica que el generador ofrezca distintas distribuciones (Full Body, Upper/Lower, split) sin declarar ninguna superior.","queNoDice":"No dice que da igual lo que hagas: las dosis muy bajas siguen rindiendo menos.","certeza":"alta","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Carga alta · fuerza",92],["Carga moderada · fuerza",71],["Múltiples series · hipertrofia",88],["Serie única · hipertrofia",64]],"nota":"Valores ilustrativos del orden relativo, no cifras del estudio.","datos":"ilustrativo"}},{"key":"rir2024","pmid":"38970765","orden":4,"etiqueta":"Cerca del fallo: importa más para músculo que para fuerza","tema":"esfuerzo","icono":"dial","queDice":"Explora la relación entre lo cerca que te quedas del fallo (RIR) y los resultados. Acercarse más al fallo se asoció con más hipertrofia; con la fuerza la relación fue débil.","queSignifica":"Para ganar músculo, llevar las series razonablemente cerca del fallo ayuda. Para ganar fuerza, pesa más la carga y la técnica que el sufrimiento.","comoLoUsaPrimeOS":"Es la razón de que el RIR objetivo cambie según el objetivo: 1-3 para masa muscular, 2 para fuerza, 3-4 al volver a entrenar.","queNoDice":"No dice que haya que llegar al fallo. Dice que la proximidad importa, no que el fallo sea obligatorio.","certeza":"moderada-alta","verificado":true,"grafico":{"tipo":"doble-curva","x":"Repeticiones en reserva (RIR)","series":{"Hipertrofia":[[5,52],[4,63],[3,76],[2,87],[1,95],[0,100]],"Fuerza":[[5,84],[4,88],[3,91],[2,94],[1,96],[0,97]]},"anotacion":"La curva de fuerza es mucho más plana.","datos":"ilustrativo"}},{"key":"failure2023","pmid":"36334240","orden":5,"etiqueta":"El fallo no es requisito","tema":"esfuerzo","icono":"escudo","queDice":"Revisión con meta-análisis sobre cómo influye la proximidad al fallo en la hipertrofia.","queSignifica":"Puedes dejar repeticiones en recámara y seguir creciendo. El fallo es una herramienta, no un peaje.","comoLoUsaPrimeOS":"Permite que el motor prescriba RIR en lugar de 'hasta el fallo', y que el usuario progrese sin destruirse en cada serie.","queNoDice":"No dice que entrenar muy lejos del fallo (RIR 5+) dé los mismos resultados.","certeza":"alta","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Al fallo",100],["RIR 1-2",97],["RIR 3-4",88],["RIR 5+",70]],"nota":"Orden relativo ilustrativo.","datos":"ilustrativo"}},{"key":"failure2022","pmid":"33497853","orden":6,"etiqueta":"Fallo vs no-fallo: sin ganador claro","tema":"esfuerzo","icono":"balanza","queDice":"Compara entrenar hasta el fallo con no hacerlo, para fuerza y para hipertrofia. No encuentra una superioridad clara del fallo.","queSignifica":"Si dos personas entrenan parecido y una llega al fallo siempre y la otra no, los resultados medios se parecen más de lo que la cultura de gimnasio sugiere.","comoLoUsaPrimeOS":"Refuerza la decisión de mantener RIR como variable de control en lugar de pedir fallo.","queNoDice":"No dice que el fallo sea inútil ni que esté prohibido.","certeza":"alta","verificado":true,"grafico":{"tipo":"balanza","izquierda":"Al fallo","derecha":"Sin fallo","inclinacion":0.05,"nota":"Prácticamente equilibrada.","datos":"ilustrativo"}},{"key":"rest2024","pmid":"39205815","orden":7,"etiqueta":"El descanso entre series depende del contexto","tema":"descanso","icono":"reloj","queDice":"Revisión con meta-análisis bayesiano sobre cómo influye la duración del descanso entre series en la hipertrofia.","queSignifica":"No existe el número mágico. Descansos muy cortos pueden limitar el rendimiento de la siguiente serie; muy largos alargan la sesión sin aportar tanto.","comoLoUsaPrimeOS":"Por eso el descanso se muestra como objetivo adaptable (1-3 min, 1,5-3 min, 2-4 min) según el objetivo, y no como una cifra fija.","queNoDice":"No dice que el descanso sea irrelevante.","certeza":"moderada","verificado":true,"grafico":{"tipo":"banda","x":"Descanso entre series (min)","banda":[1.5,3],"nota":"Zona de partida típica; se ajusta al ejercicio y al objetivo.","datos":"ilustrativo"}},{"key":"periodization2022","pmid":"35044672","orden":8,"etiqueta":"Periodizar ayuda sobre todo a la fuerza","tema":"periodizacion","icono":"escalera","queDice":"Con el volumen igualado, los programas periodizados mostraron ventaja en 1RM frente a los no periodizados.","queSignifica":"Organizar las semanas (variar intensidad y volumen con un plan) rinde más que repetir lo mismo indefinidamente, especialmente para fuerza máxima.","comoLoUsaPrimeOS":"Sustenta las fases por semana del motor: las 6 semanas no son copias; cambian intensidad y volumen de forma deliberada.","queNoDice":"No demuestra la misma ventaja clara para hipertrofia.","certeza":"moderada-alta","verificado":true,"grafico":{"tipo":"lineas-semanas","series":{"Periodizado":[[1,100],[2,104],[3,108],[4,106],[5,112],[6,116]],"No periodizado":[[1,100],[2,103],[3,105],[4,106],[5,107],[6,108]]},"x":"Semana","y":"Fuerza relativa","datos":"ilustrativo"}},{"key":"fullbody2024","pmid":"38595233","orden":9,"etiqueta":"Full Body o Split: elige tú","tema":"distribucion","icono":"calendario","queDice":"Compara entrenar todo el cuerpo cada sesión frente a dividir por zonas. Con la dosis total apropiada, las diferencias no son determinantes.","queSignifica":"Lo que manda es cuánto trabajo haces por músculo a la semana y si puedes sostenerlo, no el nombre del split.","comoLoUsaPrimeOS":"Es la base de que el generador deje elegir distribución según tus días disponibles, tiempo y preferencia.","queNoDice":"No dice que cualquier reparto sirva si deja un músculo con una sola exposición pobre a la semana.","certeza":"alta","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Full Body",97],["Split",100]],"nota":"Diferencia pequeña cuando el volumen semanal se iguala.","datos":"ilustrativo"}},{"key":"load2021","pmid":"33874848","orden":10,"etiqueta":"Carga alta para fuerza; para músculo vale un abanico","tema":"carga","icono":"disco","queDice":"Revisión sobre el efecto de la carga. Las cargas altas destacan para fuerza máxima; la hipertrofia se consigue en un rango amplio de cargas.","queSignifica":"Si quieres mover más kilos, tienes que entrenar con kilos altos. Si quieres músculo, puedes crecer con 6 o con 15 repeticiones si el esfuerzo es suficiente.","comoLoUsaPrimeOS":"Explica los rangos por objetivo: 4-8 repeticiones para fuerza, 6-15 para masa muscular, 8-15 para salud general.","queNoDice":"No dice que las cargas bajas sean igual de buenas para fuerza máxima.","certeza":"alta","verificado":true,"grafico":{"tipo":"doble-barra-rango","rangos":{"Fuerza":[1,8],"Hipertrofia":[5,30]},"x":"Repeticiones por serie","datos":"ilustrativo"}},{"key":"order2021","pmid":"32077380","orden":11,"etiqueta":"Lo que pones primero, progresa más","tema":"orden","icono":"lista","queDice":"Revisión sobre el orden de los ejercicios. Los que se colocan al principio de la sesión tienden a beneficiarse en ganancias de fuerza.","queSignifica":"El primer ejercicio se lleva tu mejor energía. Si tu prioridad es el press de banca, no lo pongas el último.","comoLoUsaPrimeOS":"El motor coloca primero los movimientos prioritarios cuando el objetivo es fuerza, mediante una puntuación de orden por ejercicio.","queNoDice":"No dice que lo último no sirva, ni que el orden importe más que el volumen total.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-orden","series":[["1.º de la sesión",100],["2.º",92],["3.º",85],["Último",76]],"nota":"Tendencia relativa en ganancias de fuerza del ejercicio.","datos":"ilustrativo"}},{"key":"concurrent2026","pmid":"41762427","orden":12,"etiqueta":"Cardio y pesas pueden convivir","tema":"cardio","icono":"corazon","queDice":"Revisión paraguas sobre entrenamiento concurrente: cómo combinar fuerza y cardio sin que uno estorbe al otro.","queSignifica":"El cardio no borra tus ganancias, pero la modalidad, el volumen, la intensidad y lo cerca que lo pongas de la sesión de pesas sí importan.","comoLoUsaPrimeOS":"El cardio se trata de forma contextual en los objetivos de bajar grasa y recomposición, no como un bloque fijo.","queNoDice":"No dice que puedas meter cardio ilimitado sin consecuencias.","certeza":"moderada","verificado":true,"grafico":{"tipo":"matriz","ejes":["Proximidad a la sesión de fuerza","Volumen de cardio"],"nota":"Zona verde: separado y moderado. Zona ámbar: mucho volumen pegado a la sesión.","datos":"ilustrativo"}},{"key":"screening2015","pmid":"26473759","orden":13,"etiqueta":"Antes de empezar: una revisión sensata","tema":"seguridad","icono":"cruz","queDice":"Recomendaciones para el cribado previo a la participación en ejercicio, según actividad actual, síntomas, enfermedad conocida e intensidad prevista.","queSignifica":"No todo el mundo necesita un certificado médico para empezar a entrenar, pero algunos perfiles sí deberían consultar antes.","comoLoUsaPrimeOS":"Es la base del formulario inicial y del bloque de decisión del screening.","queNoDice":"Pasar el cribado de Prime OS NO es una autorización médica.","certeza":"alta","verificado":true,"grafico":{"tipo":"diagrama-decision","nodos":["¿Entrenas ya?","¿Síntomas?","¿Enfermedad conocida?","¿Intensidad prevista?"],"salidas":["Puedes empezar","Consulta antes"],"datos":"ilustrativo"}},{"key":"volumeModel2024","pmid":"PMC11239729","orden":14,"etiqueta":"La dosis se modela como curva, no como escalón","tema":"volumen","icono":"curva","queDice":"Modela la relación dosis-respuesta de frecuencia, volumen e intensidad a través de distintos resultados.","queSignifica":"Pasar de 9 a 10 series no te cambia la vida. Los efectos son graduales, no saltos bruscos.","comoLoUsaPrimeOS":"Por eso el motor usa reglas no lineales y evita saltos rígidos al cambiar de nivel o de semana.","queNoDice":"No fija un número óptimo universal.","certeza":"moderada-alta","verificado":true,"grafico":{"tipo":"curva-suave","nota":"Comparación entre una curva continua y una escalera de escalones, para enseñar por qué el motor usa la primera.","datos":"ilustrativo"}},{"key":"autoregulation2022","pmid":"35038063","orden":15,"etiqueta":"Ajustar según cómo te encuentras funciona","tema":"autorregulacion","icono":"dial","queDice":"Revisión sobre autorregulación de carga y volumen: ajustar en función del rendimiento del día en lugar de seguir porcentajes fijos.","queSignifica":"Un porcentaje de tu 1RM de hace dos meses no sabe que hoy dormiste cuatro horas. Ajustar por esfuerzo real es más sensato.","comoLoUsaPrimeOS":"Sustenta que el motor progrese según el rendimiento registrado y no según una tabla ciega de porcentajes.","queNoDice":"No dice que planificar sobre sea innecesario: la autorregulación ajusta un plan, no lo sustituye.","certeza":"moderada-alta","verificado":true,"grafico":{"tipo":"lineas-semanas","series":{"Autorregulado":[[1,100],[2,105],[3,103],[4,110],[5,114],[6,119]],"Porcentaje fijo":[[1,100],[2,104],[3,108],[4,112],[5,110],[6,113]]},"x":"Semana","y":"Rendimiento","datos":"ilustrativo"}},{"key":"volumeProgression2025","pmid":"39665246","orden":16,"etiqueta":"Subir series no es obligatorio (hombres)","tema":"progresion","icono":"escalera","queDice":"Ensayo aleatorizado en varones entrenados: compara aumentar el volumen respecto al previo frente a mantenerlo.","queSignifica":"Añadir series cada semana no es una ley. Mantener un volumen que ya funciona también produce adaptaciones.","comoLoUsaPrimeOS":"Sustenta la progresión condicional: el motor sube series solo cuando el rendimiento registrado lo respalda.","queNoDice":"No dice que nunca haya que subir volumen.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Subir volumen",100],["Mantener volumen",94]],"nota":"Diferencia menor de lo que suele asumirse.","datos":"ilustrativo"}},{"key":"setProgression2025","pmid":"39869076","orden":17,"etiqueta":"Subir series no es obligatorio (mujeres)","tema":"progresion","icono":"escalera","queDice":"Ensayo aleatorizado en mujeres: progresión de series cada dos semanas frente a mantener el volumen.","queSignifica":"Igual que el anterior, con población femenina: la progresión automática de series no es un requisito.","comoLoUsaPrimeOS":"Junto al anterior, permite que la progresión de Prime OS sea condicional y no automática por calendario.","queNoDice":"No establece un protocolo óptimo de progresión.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Progresión cada 2 semanas",100],["Volumen mantenido",96]],"datos":"ilustrativo"}},{"key":"individualDose2026","pmid":"PMC13457492","orden":18,"etiqueta":"Cada variable tiene su propia meseta","tema":"volumen","icono":"curva","queDice":"Revisión sobre la influencia de cada variable del entrenamiento en la fuerza, buscando relaciones no lineales y posibles mesetas.","queSignifica":"Volumen, intensidad y frecuencia no suman infinito. Cada una tiene un tramo donde aporta y otro donde deja de aportar.","comoLoUsaPrimeOS":"Refuerza las bandas de volumen y que el motor no trate los rangos como mínimos ni máximos fisiológicos.","queNoDice":"No convierte esas mesetas en límites universales para todas las personas.","certeza":"moderada","verificado":true,"grafico":{"tipo":"multi-curva","series":["Volumen","Intensidad","Frecuencia"],"nota":"Tres curvas que se aplanan en puntos distintos.","datos":"ilustrativo"}},{"key":"perSession2026","pmid":"43155272","orden":19,"etiqueta":"Más series en una misma sesión: rinde, pero cada vez menos","tema":"volumen","icono":"curva","queDice":"Revisión con meta-regresiones sobre cuántas series por sesión y por músculo convienen. Más series por sesión se asocian a más músculo y fuerza, pero con rendimientos decrecientes: el punto donde ya no se detecta ventaja ronda ~11 series fraccionales por sesión para hipertrofia y ~2 series directas para fuerza.","queSignifica":"Meter 8 series seguidas del mismo ejercicio no rinde el doble que 4. Es más eficiente repartir el trabajo de un músculo en varios ejercicios o en varios días.","comoLoUsaPrimeOS":"El motor limita cada ejercicio a 2-4 series (máx. 3 en aislamientos) y, si un músculo necesita más volumen, añade un segundo ejercicio complementario en vez de inflar uno solo. Ese tope por ejercicio es una decisión de diseño de Prime OS, no una cifra del estudio.","queNoDice":"No fija un máximo por ejercicio, y los propios autores advierten que hay pocos datos con volúmenes por sesión muy altos y que contar las series indirectas como 0,5 no está validado.","certeza":"moderada","verificado":true,"grafico":{"tipo":"curva-rendimientos-decrecientes","x":"Series por sesión (por músculo)","y":"Ganancia relativa","puntos":[[0,0],[2,40],[4,64],[6,79],[8,89],[10,95],[12,98]],"anotacion":"Forma ilustrativa: cada serie extra en la misma sesión aporta menos.","datos":"ilustrativo"}},{"key":"volumeReview2022","pmid":"35291645","orden":20,"etiqueta":"12-20 series semanales: una banda razonable","tema":"volumen","icono":"curva","queDice":"Revisión con meta-análisis en hombres jóvenes entrenados. No hubo diferencias entre volumen moderado (12-20 series semanales) y alto (>20) en cuádriceps ni bíceps; en tríceps el volumen alto rindió más.","queSignifica":"Pasar de 20 series semanales por músculo suele no compensar el costo en fatiga y tiempo para la mayoría.","comoLoUsaPrimeOS":"Respalda que el motor trabaje con bandas moderadas por músculo y recorte el exceso cuando entrenas 5-6 días.","queNoDice":"No prohíbe más de 20 series ni aplica igual a todas las personas: la muestra fue de hombres jóvenes entrenados y en tríceps el volumen alto sí ganó.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["<12 series/sem",80],["12-20 series/sem",100],[">20 series/sem",101]],"nota":"Orden relativo ilustrativo en cuádriceps y bíceps.","datos":"ilustrativo"}},{"key":"variation2022","pmid":"35438660","orden":21,"etiqueta":"Variar ejercicios sí, pero con criterio","tema":"seleccion","icono":"red","queDice":"Revisión sistemática de 8 estudios (241 hombres jóvenes). Cierta variación sistemática de ejercicios mejora la hipertrofia regional y la fuerza dinámica; la variación excesiva o aleatoria puede perjudicar.","queSignifica":"Combinar ejercicios que trabajan el músculo de forma distinta suma. Cambiar de ejercicio cada sesión al azar, o repetir dos casi iguales, no.","comoLoUsaPrimeOS":"El motor elige ejercicios complementarios (distinto patrón o porción del músculo) repartidos entre los días de la semana, evita duplicados dentro del día y mantiene los mismos ejercicios las 6 semanas del bloque para poder comparar tu rendimiento y progresar las cargas.","queNoDice":"No dice cuántos ejercicios distintos son óptimos, y los estudios incluyeron solo hombres jóvenes.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Variación planificada",100],["Ejercicio fijo",90],["Variación aleatoria",84]],"nota":"Orden relativo ilustrativo, no cifras del estudio.","datos":"ilustrativo"}},{"key":"regionalVar2021","pmid":"33440446","orden":22,"etiqueta":"Distintos ejercicios, crecimiento más parejo","tema":"seleccion","icono":"red","queDice":"Ensayo en 22 hombres desentrenados durante 9 semanas. El grupo que variaba los ejercicios para el mismo músculo aumentó el grosor en todas las zonas medidas de muslo y brazos; el grupo que repetía siempre los mismos no creció en todas.","queSignifica":"Un músculo no crece igual en toda su longitud con un solo ejercicio. Combinar ejercicios ayuda a cubrir más zonas.","comoLoUsaPrimeOS":"Por eso cada grupo grande recibe, a lo largo de la semana, ejercicios que cubren porciones distintas (por ejemplo press plano e inclinado).","queNoDice":"Es un estudio pequeño en hombres desentrenados; no dice que haya que cambiar de ejercicio cada día.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Zonas que crecieron · variando",100],["Zonas que crecieron · sin variar",55]],"nota":"Ilustrativo: el grupo que variaba creció en todas las zonas medidas.","datos":"ilustrativo"}},{"key":"rectusFemoris2021","pmid":"34743671","orden":23,"etiqueta":"La extensión de piernas llega donde la sentadilla no","tema":"seleccion","icono":"lista","queDice":"Ensayo aleatorizado con volumen e intensidad igualados. La extensión de piernas hizo crecer las tres regiones del recto femoral; la sentadilla en Smith solo hizo crecer la zona central del vasto lateral.","queSignifica":"El recto femoral (la parte del cuádriceps que cruza también la cadera) responde mejor a la extensión de rodilla que a la sentadilla.","comoLoUsaPrimeOS":"El motor procura que la extensión de piernas aparezca en la semana cuando hay trabajo de cuádriceps, sin quitar las sentadillas o prensas.","queNoDice":"No dice que la sentadilla sea peor ejercicio: trabaja otras zonas y otras capacidades.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Recto femoral · extensión",100],["Recto femoral · sentadilla",35]],"nota":"Ilustrativo: solo la extensión hizo crecer todas sus regiones.","datos":"ilustrativo"}},{"key":"squatDepth2019","pmid":"31230110","orden":24,"etiqueta":"Sentadilla profunda: más glúteo y aductores","tema":"seleccion","icono":"escalera","queDice":"Ensayo con resonancia: la sentadilla completa aumentó más el volumen de aductores (+6,2% vs +2,7%) y glúteo mayor (+6,7% vs +2,2%) que la media sentadilla; ninguna aumentó el recto femoral ni los isquiosurales.","queSignifica":"Bajar más en la sentadilla (si tu movilidad lo permite) trabaja más glúteo y aductores. Para recto femoral e isquios hacen falta otros ejercicios.","comoLoUsaPrimeOS":"Justifica completar la sentadilla con extensión de piernas, curl femoral y trabajo de aductores en la semana.","queNoDice":"No obliga a bajar al máximo si hay dolor o poca movilidad.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Aductores · completa",62],["Aductores · media",27],["Glúteo · completa",67],["Glúteo · media",22]],"nota":"Aumento de volumen ×10 (%): 6,2 vs 2,7 y 6,7 vs 2,2.","datos":"estudio"}},{"key":"hamstringsLength2021","pmid":"33009197","orden":25,"etiqueta":"Curl femoral sentado: más isquios","tema":"seleccion","icono":"lista","queDice":"Ensayo con resonancia: el curl femoral sentado (cadera flexionada, isquios más estirados) aumentó más el volumen de los isquiosurales que el curl acostado (+14% vs +9%).","queSignifica":"Entrenar el músculo en una posición más estirada parece favorecer su crecimiento.","comoLoUsaPrimeOS":"El motor prioriza el curl femoral sentado y lo complementa con una bisagra de cadera (peso muerto rumano).","queNoDice":"No dice que el curl acostado no sirva: también hizo crecer y protegió igual frente al daño muscular.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Curl sentado",14],["Curl acostado",9]],"nota":"Aumento del volumen de isquiosurales (%).","datos":"estudio"}},{"key":"tricepsOverhead2023","pmid":"35819335","orden":26,"etiqueta":"Tríceps por sobre la cabeza: más crecimiento","tema":"seleccion","icono":"lista","queDice":"Ensayo con resonancia: la extensión de tríceps en polea por sobre la cabeza aumentó más el tríceps que con el brazo pegado al cuerpo (cabeza larga +28,5% vs +19,6%; tríceps total +19,9% vs +13,9%), incluso con menos peso.","queSignifica":"La cabeza larga del tríceps crece más cuando se trabaja estirada, con el brazo arriba.","comoLoUsaPrimeOS":"El motor incluye una extensión de tríceps por sobre la cabeza en la semana, salvo que declares molestia de hombro.","queNoDice":"No dice que el tríceps en polea con el brazo abajo sea inútil: también hizo crecer.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Sobre la cabeza",19.9],["Brazo abajo",13.9]],"nota":"Aumento del volumen total del tríceps (%).","datos":"estudio"}},{"key":"calvesLength2023","pmid":"38156065","orden":27,"etiqueta":"Gemelos de pie mejor que sentado","tema":"seleccion","icono":"lista","queDice":"Ensayo con resonancia: la elevación de talones de pie (rodilla estirada) hizo crecer mucho más los gemelos que sentado (gemelo lateral +12,4% vs +1,7%; medial +9,2% vs +0,6%). El sóleo creció parecido.","queSignifica":"Si quieres pantorrillas, la base es la elevación de talones con la rodilla estirada. Sentado trabaja sobre todo el sóleo.","comoLoUsaPrimeOS":"El motor usa gemelos de pie (o en prensa, con rodilla estirada) como base semanal.","queNoDice":"No dice que el gemelo sentado sobre: sirve para el sóleo. El estudio fue con personas no entrenadas.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Gemelo lateral · de pie",12.4],["Gemelo lateral · sentado",1.7],["Gemelo medial · de pie",9.2],["Gemelo medial · sentado",0.6]],"nota":"Aumento de volumen (%).","datos":"estudio"}},{"key":"inclineBench2020","pmid":"32922646","orden":28,"etiqueta":"Press inclinado: más pecho superior","tema":"seleccion","icono":"lista","queDice":"Ensayo en 47 hombres no entrenados durante 8 semanas. La fuerza mejoró igual con press plano, inclinado o ambos; el inclinado aumentó más el grosor de la parte superior del pectoral.","queSignifica":"Para fuerza da lo mismo; para un pecho completo conviene incluir algo de press inclinado.","comoLoUsaPrimeOS":"El motor mantiene en la semana un empuje inclinado junto al press plano cuando hay trabajo de pecho.","queNoDice":"Solo una de tres zonas medidas mostró diferencias, y fue con personas sin experiencia.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Pecho superior · inclinado",100],["Pecho superior · plano",55],["Fuerza · inclinado",100],["Fuerza · plano",100]],"nota":"Ilustrativo: igual fuerza, más pecho superior con inclinado.","datos":"ilustrativo"}},{"key":"gluteHipThrust2023","pmid":"37877099","orden":29,"etiqueta":"Hip thrust o sentadilla: glúteo parecido","tema":"seleccion","icono":"balanza","queDice":"Ensayo con resonancia en personas no entrenadas (9 semanas). Hip thrust y sentadilla hicieron crecer el glúteo de forma similar; la sentadilla hizo crecer más cuádriceps y aductores, y el glúteo medio/menor creció poco con ambos.","queSignifica":"No necesitas elegir uno para el glúteo. La sentadilla trabaja además el muslo; el hip thrust es una alternativa con menos carga para la rodilla.","comoLoUsaPrimeOS":"El motor los usa como complementarios y añade trabajo específico de abductores (glúteo medio) en la semana.","queNoDice":"No dice que la mayor activación del hip thrust en el electromiograma se traduzca en más crecimiento: en este estudio no lo hizo.","certeza":"moderada","verificado":true,"grafico":{"tipo":"balanza","izquierda":"Hip thrust","derecha":"Sentadilla","inclinacion":0.03,"nota":"Crecimiento de glúteo prácticamente igual.","datos":"ilustrativo"}},{"key":"deltoidEmg2020","pmid":"33312291","orden":30,"etiqueta":"Hombro: cada porción pide su ejercicio","tema":"seleccion","icono":"red","queDice":"Estudio de activación muscular (EMG) en personas entrenadas (Campos 2020). El press de hombro activa más el deltoide anterior y las elevaciones laterales el medio; el press banca y las aperturas activan poco el deltoide medio y posterior.","queSignifica":"Si solo haces presses, el hombro lateral y posterior quedan poco trabajados. Necesitan elevaciones laterales y trabajo de posterior.","comoLoUsaPrimeOS":"El motor asegura en la semana elevaciones laterales y un ejercicio de deltoide posterior, sin acumular demasiado press para el deltoide anterior.","queNoDice":"La activación eléctrica no mide crecimiento muscular directamente; es una guía para elegir ejercicios. La variante de elevación lateral más directa se detalla en la ficha de Coratella 2020.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Deltoide medio · elevación lateral",30],["Deltoide medio · press banca",5],["Deltoide medio · aperturas",3]],"nota":"Activación aproximada (% de la contracción máxima) en Campos 2020.","datos":"estudio"}},{"key":"weeklyDose2017","pmid":"27433992","orden":31,"etiqueta":"Más series semanales, más músculo","tema":"volumen","icono":"grafico","queDice":"Meta-análisis de 15 estudios (34 grupos). Cada serie semanal adicional se asoció a un poco más de crecimiento muscular (cerca de +0,37 % por serie); los grupos con más volumen crecieron alrededor de 3,9 % más que los de menos volumen.","queSignifica":"El volumen semanal por músculo es una palanca real. Si te quedas corto de series en la semana, dejas resultados sobre la mesa.","comoLoUsaPrimeOS":"El motor no recorta el volumen semanal para que quepa en pocos ejercicios: completa las series objetivo de cada grupo agregando variantes.","queNoDice":"No fija un número máximo de series, y la categoría de 10 o más series semanales mostró solo una tendencia, no una diferencia segura.","certeza":"moderada","verificado":true,"grafico":{"tipo":"curva-rendimientos-decrecientes","x":"Series semanales por músculo","y":"Crecimiento relativo","puntos":[[0,0],[5,40],[10,70],[15,88],[20,96]],"anotacion":"Forma ilustrativa: más series suman, con rendimientos decrecientes.","datos":"ilustrativo"}},{"key":"frequency2019","pmid":"30558493","orden":32,"etiqueta":"Con el mismo volumen, la frecuencia pesa poco","tema":"volumen","icono":"calendario","queDice":"Meta-análisis de 25 estudios. Con el volumen semanal igualado, entrenar un músculo 1, 2 o 3+ veces por semana dio una hipertrofia similar.","queSignifica":"Lo que importa es juntar las series de la semana. Puedes repartirlas en los días que te acomoden.","comoLoUsaPrimeOS":"Por eso el motor reparte el volumen de cada músculo en varios días y ejercicios, en vez de concentrarlo en una sesión larga.","queNoDice":"No dice que la frecuencia no sirva cuando el volumen no está igualado: entrenar más días suele permitir hacer más series en total.","certeza":"alta","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["1 día/semana",96],["2 días/semana",100],["3+ días/semana",100]],"nota":"Orden relativo ilustrativo con volumen igualado, no cifras del estudio.","datos":"ilustrativo"}},{"key":"exerciseVariation2014","pmid":"24832974","orden":33,"etiqueta":"Variar ejercicios hace crecer todas las porciones","tema":"seleccion","icono":"red","queDice":"Ensayo de 12 semanas con resonancia. El cuádriceps creció parecido en todos los grupos, pero solo los que variaron los ejercicios lograron hipertrofia en todas sus cabezas; con un único ejercicio no crecieron el vasto medial ni el recto femoral.","queSignifica":"Repetir siempre el mismo ejercicio puede dejar porciones del músculo sin estímulo, aunque el tamaño total aumente.","comoLoUsaPrimeOS":"El motor completa el volumen con variantes de distinto patrón o porción (por ejemplo prensa, sentadilla y extensión de rodilla) en lugar de sumar series a un solo ejercicio.","queNoDice":"No mostró más crecimiento total del músculo con la variación, y la muestra fue pequeña (49 personas).","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Porciones que crecieron · ejercicios variados",4],["Porciones que crecieron · un solo ejercicio",2]],"nota":"Cabezas del cuádriceps con hipertrofia significativa (de 4).","datos":"estudio"}},{"key":"variedExercises2025","pmid":"39388663","orden":34,"etiqueta":"Rotar ejercicios no cuesta resultados","tema":"seleccion","icono":"red","queDice":"Ensayo de 10 semanas en 70 mujeres jóvenes con 2 series por ejercicio. Cambiar los ejercicios de pierna en cada sesión de la semana dio el mismo crecimiento muscular y la misma fuerza que repetir siempre los mismos.","queSignifica":"Con 2-3 series por ejercicio y variedad planificada se progresa igual de bien. Puedes variar sin miedo a perder resultados.","comoLoUsaPrimeOS":"Respalda usar 2-3 series por ejercicio y repartir el volumen del músculo entre variantes de distintos días de la semana.","queNoDice":"No mostró que la variación sea superior; mostró que es igual de efectiva. Solo estudió pierna en mujeres jóvenes.","certeza":"moderada","verificado":true,"grafico":{"tipo":"balanza","izquierda":"Ejercicios rotados","derecha":"Ejercicios fijos","inclinacion":0,"nota":"Hipertrofia y fuerza similares en ambos grupos.","datos":"ilustrativo"}},{"key":"setsStrength2009","pmid":"19661829","orden":35,"etiqueta":"Series por ejercicio: fuerza","tema":"volumen","icono":"escalera","queDice":"Meta-regresión de 14 estudios: hacer 2 a 3 series por ejercicio dio 46% más fuerza que hacer 1 sola. Subir a 4-6 series no fue distinto de 2-3.","queSignifica":"Pasar de 1 a 2-3 series por ejercicio es el gran salto; más allá, el beneficio extra es pequeño o incierto.","comoLoUsaPrimeOS":"El motor lleva cada ejercicio a 2-3 series y solo pasa a 4 en multiarticulares cuando la semana aún necesita volumen.","queNoDice":"No fija un número exacto de series; el rango de 4-6 tenía pocos estudios y mucha incertidumbre.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["1 serie",100],["2-3 series",146],["4-6 series",155]],"nota":"Fuerza relativa a 1 serie; 4-6 no difirió de 2-3 (ilustrativo).","datos":"ilustrativo"}},{"key":"setsHypertrophy2010","pmid":"20300012","orden":36,"etiqueta":"Series por ejercicio: músculo","tema":"volumen","icono":"escalera","queDice":"Meta-análisis de 8 estudios: varias series dieron un 40% más de efecto en hipertrofia que una sola. El efecto subió con más series (0,24 con 1; 0,34 con 2-3; 0,44 con 4-6), pero 2-3 y 4-6 no se diferenciaron.","queSignifica":"Más series ayudan, aunque con menos retorno; las series por ejercicio pueden variar según el volumen que falta.","comoLoUsaPrimeOS":"Las series por ejercicio no son fijas: se ajustan entre 2 y 4 según el volumen semanal que hay que completar.","queNoDice":"No dice cuántos ejercicios usar ni cómo repartir las series; mide series por ejercicio, no por semana.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["1 serie",0.24],["2-3 series",0.34],["4-6 series",0.44]],"nota":"Tamaño del efecto en hipertrofia según el estudio.","datos":"estudio"}},{"key":"weeklySets2017","pmid":"28755103","orden":37,"etiqueta":"Series semanales y fuerza","tema":"volumen","icono":"curva","queDice":"Meta-análisis de 9 estudios: hacer un volumen semanal medio o alto de series dio más fuerza que un volumen bajo, tanto en multiarticulares como en aislamiento.","queSignifica":"Lo que se suma en la semana importa: no basta con hacer pocas series aunque se entrene seguido.","comoLoUsaPrimeOS":"El volumen de cada músculo se define por semana según objetivo, nivel y fase del bloque, y el motor completa ese total.","queNoDice":"No indica un máximo de series ni aplica igual a todos: los estudios fueron mayormente en hombres.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Series semanales bajas",0.82],["Medias",0.98],["Altas",1.01]],"nota":"Tamaño del efecto en fuerza (antes vs después).","datos":"estudio"}},{"key":"timeEfficient2021","pmid":"34125411","orden":38,"etiqueta":"Entrenar con poco tiempo","tema":"seleccion","icono":"reloj","queDice":"Revisión sobre programas eficientes: priorizar ejercicios multiarticulares (al menos un empuje, una tracción y una prensa o sentadilla), hacer mínimo 4 series semanales por músculo, y el volumen semanal pesa más que la frecuencia.","queSignifica":"Si tienes 30 minutos, conviene dedicarlos a los grandes ejercicios con buenas series, en vez de muchos ejercicios cortos.","comoLoUsaPrimeOS":"En sesiones de 30 minutos el motor prioriza multiarticulares con más series y no obliga a sumar aislamientos de brazo.","queNoDice":"Es una revisión narrativa, no un meta-análisis; da recomendaciones mínimas, no óptimas.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Multiarticulares",100],["Aislamiento",60]],"nota":"Prioridad relativa con poco tiempo (ilustrativo).","datos":"ilustrativo"}},{"key":"deload2024","pmid":"38274324","orden":39,"etiqueta":"Descargar no es parar","tema":"periodizacion","icono":"calendario","queDice":"Ensayo en personas entrenadas: parar por completo una semana a mitad de un programa de 9 semanas no cambió el crecimiento muscular, pero dejó menos fuerza que seguir entrenando.","queSignifica":"Una semana sin entrenar no da un impulso extra; para aliviar fatiga es mejor bajar la dosis que cortar.","comoLoUsaPrimeOS":"En la semana de descarga el motor baja el volumen (×0,65) pero mantiene todos los ejercicios activos.","queNoDice":"No estudió una descarga con volumen reducido, solo la pausa completa; se midió sobre todo pierna.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Fuerza · seguir entrenando",100],["Fuerza · pausa 1 semana",85],["Músculo · seguir",100],["Músculo · pausa",100]],"nota":"Ilustrativo: igual músculo, menos fuerza con la pausa.","datos":"ilustrativo"}},{"key":"maintenance2011","pmid":"21131862","orden":40,"etiqueta":"Dosis para mantener","tema":"periodizacion","icono":"escudo","queDice":"Tras 16 semanas de fuerza, reducir a un tercio o a un noveno de la dosis mantuvo el músculo ganado en jóvenes (20-35 años), pero no en mayores (60-75 años).","queSignifica":"Bajar volumen un tiempo no hace perder lo ganado si eres joven; los mayores necesitan mantener más dosis.","comoLoUsaPrimeOS":"Respalda que la descarga reduzca series sin miedo a perder músculo, y que con menos tiempo se mantengan los multiarticulares.","queNoDice":"No probó cuál es la dosis óptima para progresar; midió mantenimiento.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Jóvenes · 1/3 de dosis",100],["Jóvenes · 1/9 de dosis",100],["Mayores · 1/3 de dosis",70]],"nota":"Ilustrativo: músculo mantenido según grupo.","datos":"ilustrativo"}},{"key":"singleMultiJoint2017","pmid":"27677913","orden":41,"etiqueta":"Multiarticular vs aislamiento","tema":"seleccion","icono":"balanza","queDice":"Revisión de 23 estudios: en brazos, los multiarticulares activan los músculos principales igual que los aislamientos, y añadir aislamientos a un programa de multiarticulares no dio más tamaño ni fuerza a largo plazo.","queSignifica":"Los grandes ejercicios ya trabajan tus brazos; los aislamientos son un complemento, no una obligación.","comoLoUsaPrimeOS":"El motor cuenta el trabajo indirecto de los multiarticulares y solo exige series directas de brazo cuando hay tiempo para ello.","queNoDice":"No dice que los aislamientos sean inútiles: pueden servir en lumbares, desequilibrios o zonas concretas del músculo.","certeza":"moderada","verificado":true,"grafico":{"tipo":"balanza","izquierda":"Solo multiarticulares","derecha":"Multi + aislamiento","inclinacion":0,"nota":"Brazos: resultados similares a largo plazo.","datos":"ilustrativo"}},{"key":"pecDeck2025","pmid":"40266636","orden":42,"etiqueta":"Aperturas: todo el pectoral","tema":"seleccion","icono":"red","queDice":"En 15 hombres sin experiencia, 12 semanas de aperturas en máquina (pec deck) hicieron crecer la porción clavicular (superior) y la esternocostal (media-inferior) en proporción similar. Hacer 1 o 3 series dio resultados parecidos.","queSignifica":"Las aperturas no trabajan solo un pecho aislado: estimulan todo el pectoral. Agregarlas cubre ambas porciones.","comoLoUsaPrimeOS":"El mapa anatómico cuenta las aperturas como estímulo directo para pectoral clavicular y esternocostal, y evita repetir dos aperturas cuando ya están cubiertas.","queNoDice":"Fue en principiantes y con ecografía; no compara aperturas con press inclinado ni dice que basten para personas entrenadas.","certeza":"baja","verificado":true,"grafico":{"tipo":"barras-comparativas","datos":"estudio","series":[["Clavicular · 1 serie",17],["Clavicular · 3 series",18],["Esternocostal · 1 serie",21],["Esternocostal · 3 series",21]],"nota":"Aumento del grosor muscular (%) según el estudio."}},{"key":"quadSquatLE2026","pmid":"41379528","orden":43,"etiqueta":"Sentadilla y extensión: dos estímulos","tema":"seleccion","icono":"balanza","queDice":"En 63 mujeres sin experiencia, 8 semanas: la extensión de piernas hizo crecer más el recto femoral en sus tres zonas; la sentadilla en Smith hizo crecer más el vasto lateral en su zona distal.","queSignifica":"Para el cuádriceps completo conviene combinar un ejercicio tipo sentadilla o prensa con una extensión de rodilla.","comoLoUsaPrimeOS":"El motor exige cobertura directa de vastos y recto femoral cuando entrenas pierna: si falta uno, agrega o cambia una variante que lo cubra.","queNoDice":"Solo mujeres jóvenes no entrenadas y 8 semanas; no midió los otros vastos.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","datos":"estudio","series":[["Recto femoral medio · extensión",12.3],["Recto femoral medio · sentadilla",5.7],["Vasto lateral distal · sentadilla",18.2],["Vasto lateral distal · extensión",11.2]],"nota":"Aumento del grosor muscular (%) según el estudio."}},{"key":"gluteRegional2026","pmid":"42842490","orden":44,"etiqueta":"Glúteo: extensión vs abducción","tema":"seleccion","icono":"red","queDice":"En 17 adultos, 10 semanas con una pierna haciendo extensión de cadera en polea y la otra abducción: la extensión creció más el glúteo mayor (9% vs 5%, sobre todo la parte baja) y casi nada el glúteo medio y menor; la abducción creció la parte alta del glúteo mayor y algo el medio/menor.","queSignifica":"El glúteo tiene zonas que responden distinto: una bisagra o hip thrust no reemplaza a la abducción, y al revés.","comoLoUsaPrimeOS":"El mapa separa glúteo mayor y glúteo medio/menor; si entrenas glúteo, el motor busca cubrir ambos.","queNoDice":"Estudio pequeño, con ejercicios en polea; no dice cuántas series necesita cada zona.","certeza":"baja","verificado":true,"grafico":{"tipo":"barras-comparativas","datos":"estudio","series":[["Glúteo mayor · extensión",9],["Glúteo mayor · abducción",5],["Glúteo medio/menor · extensión",2],["Glúteo medio/menor · abducción",4]],"nota":"Aumento del área de sección (%) según el estudio."}},{"key":"elbowFlexors2026","pmid":"42829982","orden":45,"etiqueta":"Curl inclinado vs predicador","tema":"seleccion","icono":"balanza","queDice":"En 21 personas sin experiencia, 12 semanas con un brazo en curl inclinado y otro en predicador: el inclinado creció más el bíceps braquial (22% vs 19%) y el predicador más el braquial (21% vs 17%) y el braquiorradial (18% vs 14%). El total de flexores del codo fue similar.","queSignifica":"Los flexores del codo no son un solo músculo: variar entre curl inclinado y predicador (o martillo) reparte mejor el estímulo.","comoLoUsaPrimeOS":"El mapa separa bíceps braquial, braquial y braquiorradial, y el motor prefiere variantes que cubran el que tiene menos estímulo.","queNoDice":"Diferencias pequeñas a moderadas y en principiantes; no hay una dosis óptima por cabeza.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","datos":"estudio","series":[["Bíceps · inclinado",22.1],["Bíceps · predicador",18.9],["Braquial · predicador",21.1],["Braquial · inclinado",17.1]],"nota":"Aumento de volumen muscular (%) según el estudio."}},{"key":"individualVolume2022","pmid":"32108724","etiqueta":"Tu volumen habitual manda","tema":"volumen","icono":"dial","queDice":"Ensayo en personas entrenadas (8 semanas, una pierna contra la otra). Entrenar con 1,2 veces las series semanales que cada persona ya hacía hizo crecer más el cuádriceps (vasto lateral) que una cifra estándar de 22 series para todos.","queSignifica":"No existe una cifra mágica de series que sirva a todos. Partir de lo que ya haces y subir poco a poco rinde más que copiar un número de un estudio.","comoLoUsaPrimeOS":"Prime OS usa bandas por músculo como punto de partida y ajusta según tu registro real: si progresas, mantiene el volumen; solo suma series a un músculo estancado.","queNoDice":"Midió solo el vasto lateral en 16 personas entrenadas; no fija el multiplicador ideal para cada músculo ni para principiantes.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Volumen individualizado (1,2× habitual)",100],["Volumen estándar (22 series)",80]],"nota":"El individualizado ganó ~1,08 cm² más de sección del vasto lateral. Barras relativas.","datos":"ilustrativo"},"orden":46},{"key":"volumeJump2026","pmid":"42461790","etiqueta":"Subir mucho el volumen no suma más","tema":"progresion","icono":"escalera","queDice":"Ensayo aleatorizado en 25 personas entrenadas (8 semanas, una pierna contra la otra). Aumentar de golpe el volumen semanal un 120% no dio más crecimiento del cuádriceps que subirlo un 20%, ni empeoró las señales moleculares.","queSignifica":"Duplicar series no acelera el crecimiento. Un aumento pequeño rinde lo mismo con menos fatiga y menos tiempo.","comoLoUsaPrimeOS":"Por eso Prime OS progresa primero con repeticiones y carga, y cuando suma series lo hace de a 1–2 en el músculo estancado, nunca saltos grandes.","queNoDice":"No dice que más volumen sea dañino a corto plazo ni estudió músculos del tren superior o periodos más largos.","certeza":"moderada","verificado":true,"grafico":{"tipo":"balanza","izquierda":"+120% de series","derecha":"+20% de series","inclinacion":0,"nota":"Crecimiento del cuádriceps similar en ambas piernas.","datos":"ilustrativo"},"orden":47},{"key":"deltoidRaise2020","pmid":"32824894","etiqueta":"Elevación lateral: cómo rotar el brazo","tema":"seleccion","icono":"red","queDice":"Estudio de activación eléctrica (EMG) en 10 culturistas. La elevación lateral con el brazo en rotación neutra activó más el deltoide medio; la elevación frontal activó sobre todo el anterior y el pectoral; con rotación interna subió el posterior y el trapecio superior.","queSignifica":"Para el hombro lateral, la elevación lateral clásica con brazo neutro es la opción más directa. El deltoide anterior ya recibe trabajo de los presses.","comoLoUsaPrimeOS":"El motor prioriza elevaciones laterales y trabajo de posterior para las porciones que los presses no cubren. Es una regla de EMG/biomecánica, no de crecimiento medido.","queNoDice":"La activación eléctrica no mide hipertrofia; es una guía para elegir ejercicios, con muestra pequeña.","certeza":"baja","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Lateral neutra",100],["Lateral rot. externa",85],["Lateral codo flexionado",55],["Elevación frontal",30]],"nota":"Activación relativa del deltoide medio (orden según el estudio; valores aproximados).","datos":"ilustrativo"},"orden":48},{"key":"gluteMeta2025","pmid":"40276368","etiqueta":"Glúteo mayor: varios ejercicios sirven","tema":"seleccion","icono":"balanza","queDice":"Revisión sistemática con metaanálisis (12 estudios). El entrenamiento con extensión de cadera hizo crecer el glúteo mayor con efecto moderado (SMD 0,71), tanto con un solo ejercicio (0,74) como combinando varios (0,68). Sentadilla profunda, hip thrust, prensa y patada de cadera funcionaron.","queSignifica":"No hay un único ejercicio obligatorio para el glúteo. Varias extensiones de cadera bien hechas sirven; el hip thrust ayuda si quieres enfocarlo sin cargar tanto el muslo.","comoLoUsaPrimeOS":"El motor combina sentadilla/prensa con hip thrust o patada según material y días, y suma abducción para el glúteo medio.","queNoDice":"No compara volúmenes semanales ni fija series por músculo; los estudios incluidos son pocos y en su mayoría con personas no entrenadas.","certeza":"moderada","verificado":true,"grafico":{"tipo":"barras-comparativas","series":[["Global (11 estudios)",0.71],["Un solo ejercicio",0.74],["Ejercicios combinados",0.68]],"nota":"Tamaño del efecto (SMD) sobre la hipertrofia del glúteo mayor.","datos":"estudio"},"orden":49},{"key":"fatigueFramework2026","pmid":"43081354","etiqueta":"Marco de fatiga para entrenados","tema":"marco","icono":"brujula","queDice":"Revisión narrativa 2020–2026 en personas entrenadas. Propone 12–20 series semanales por grupo como punto de partida defendible, quedar a 1–3 repeticiones del fallo (RIR 1–3), priorizar tensión en posiciones de estiramiento y ajustar el volumen según la fatiga.","queSignifica":"El fallo no es necesario si el volumen es suficiente. Lo importante es progresar con buena técnica y controlar la fatiga.","comoLoUsaPrimeOS":"Coincide con las reglas de RIR, la preferencia por ejercicios en estiramiento y la progresión condicional del motor; se suma al resto de la evidencia, no la reemplaza.","queNoDice":"Es una revisión narrativa: su algoritmo no ha sido validado en ensayos y sus rangos son orientativos.","certeza":"baja","verificado":true,"grafico":{"tipo":"banda","x":"Series semanales por grupo","banda":[12,20],"nota":"Rango inicial propuesto de series semanales por grupo (orientativo).","datos":"ilustrativo"},"orden":50},{"key":"bicepsDose2019","pmid":"30160627","etiqueta":"Bíceps: 9 series ya bastan","tema":"volumen","icono":"barras","queDice":"Ensayo aleatorizado en 49 hombres entrenados (6 semanas). Con 9, 18 o 27 series semanales de bíceps el grosor creció +4,3 %, +9,5 % y +5,4 %, sin diferencias significativas entre grupos. 9 series en una sola sesión bastaron para crecer.","queSignifica":"No todo músculo necesita 15–20 series directas para crecer. En músculos pequeños, un volumen moderado ya da resultados.","comoLoUsaPrimeOS":"Por eso la banda de músculos pequeños parte de 6–10 series y cuenta como medias series el trabajo indirecto de remos y jalones.","queNoDice":"No prueba que más volumen sea inútil: duró 6 semanas y la frecuencia también cambió entre grupos (1 vs 2 sesiones).","certeza":"moderada","grafico":{"tipo":"barras-comparativas","series":[["9 series/sem",4.3],["18 series/sem",9.5],["27 series/sem",5.4]],"nota":"Aumento del grosor del bíceps (%). Las diferencias entre grupos no fueron significativas.","datos":"estudio"},"verificado":true,"orden":51},{"key":"quadDose2022","pmid":"32058362","etiqueta":"Pierna: 12, 18 o 24 series, crecimiento parecido","tema":"volumen","icono":"barras","queDice":"Ensayo en 35 personas muy entrenadas (sentadilla ≈2 veces su peso, 8 semanas). Con 12, 18 y 24 series semanales de pierna, el grosor del muslo subió +7,7 %, +6,7 % y +6,1 %, sin diferencias. En fuerza, 18 series tendió a superar a 24.","queSignifica":"Pasar de unas 12–18 series semanales por grupo rara vez compensa: más series no dieron más músculo y pudieron restar fuerza.","comoLoUsaPrimeOS":"Respalda el techo moderado de la banda de grupos grandes y que Prime OS no suba series por calendario.","queNoDice":"Solo incluye personas muy fuertes; no se puede trasladar tal cual a principiantes ni a otros músculos.","certeza":"moderada","grafico":{"tipo":"barras-comparativas","series":[["12 series/sem",7.7],["18 series/sem",6.7],["24 series/sem",6.1]],"nota":"Aumento de la suma de grosores del muslo (%). Sin diferencias entre grupos.","datos":"estudio"},"verificado":true,"orden":52},{"key":"highVolume2022","pmid":"31868813","etiqueta":"Mucho volumen puede funcionar","tema":"volumen","icono":"curva","queDice":"Ensayo aleatorizado en 27 hombres entrenados (9 por grupo, 8 semanas) con 16, 24 o 32 series semanales por grupo. Todos mejoraron; con 32 series hubo más grosor de vasto lateral y tríceps y más fuerza de pierna que con 16.","queSignifica":"El volumen alto es una opción para quien recupera bien, no una obligación para crecer.","comoLoUsaPrimeOS":"Justifica que una persona avanzada pueda subir dentro de su banda si progresa y recupera, nunca por defecto.","queNoDice":"Con solo 9 personas por grupo y 8 semanas, no demuestra que 32 series sea lo óptimo ni que sirva a todos.","certeza":"baja","grafico":{"tipo":"curva-rendimientos-decrecientes","nota":"Más series pueden sumar algo en personas entrenadas, con beneficio cada vez menor.","datos":"ilustrativo"},"verificado":true,"orden":53},{"key":"setProgression2024","pmid":"37796222","etiqueta":"Sumar series: más fuerza, músculo incierto","tema":"progresion","icono":"escalera","queDice":"Ensayo aleatorizado en 31 hombres entrenados (12 semanas). Añadir +4 o +6 series de pierna cada 2 semanas dio más 1RM en sentadilla que mantener el volumen constante. El crecimiento muscular no difirió entre grupos.","queSignifica":"Subir series progresivamente ayuda sobre todo a la fuerza; para el músculo, el beneficio es pequeño e incierto.","comoLoUsaPrimeOS":"Prime OS progresa primero con reps y carga, y solo suma 1–2 series al músculo que se estanca.","queNoDice":"No demuestra que subir series sea necesario para crecer. Solo hombres y solo pierna.","certeza":"moderada","grafico":{"tipo":"balanza","izquierda":"Sumar series","derecha":"Volumen fijo","inclinacion":0.03,"nota":"Más fuerza al sumar series; crecimiento muscular similar.","datos":"ilustrativo"},"verificado":true,"orden":54},{"key":"progressionFreq2026","pmid":"43044063","etiqueta":"Subir cada 2 o cada 4 semanas: igual","tema":"progresion","icono":"balanza","queDice":"Estudio intra-sujeto en 21 mujeres con experiencia recreativa (12 semanas, una pierna contra la otra). Sumar 2 series semanales de cuádriceps cada 2 semanas o cada 4 semanas dio la misma fuerza y el mismo grosor.","queSignifica":"No hay un calendario obligatorio para subir el volumen: hacerlo más seguido no rinde más.","comoLoUsaPrimeOS":"Prime OS no sube series por calendario: las semanas 3 y 5 son solo ventanas de revisión, y la serie extra llega solo si el músculo se estanca.","queNoDice":"Publicado en avance (ahead-of-print), un solo músculo y una muestra pequeña; no fija la frecuencia ideal para todos.","certeza":"moderada","grafico":{"tipo":"balanza","izquierda":"+2 series cada 2 sem","derecha":"+2 series cada 4 sem","inclinacion":0,"nota":"Fuerza y grosor similares en ambas piernas.","datos":"ilustrativo"},"verificado":true,"orden":55},{"key":"calfDose2024","pmid":"38684187","etiqueta":"Gemelos: 12 series mejor que 6","tema":"volumen","icono":"barras","queDice":"Ensayo aleatorizado en 61 mujeres jóvenes no entrenadas (6 semanas, 3 días por semana, series de 15–20 repeticiones). 12 series semanales hicieron crecer más que 6 el gemelo lateral, el sóleo y el total de la pantorrilla (+12,0 % frente a +6,9 %). 9 series no difirieron de 6 ni de 12.","queSignifica":"Las pantorrillas pueden agradecer un volumen moderado-alto; quedarse en el mínimo puede rendir menos.","comoLoUsaPrimeOS":"Apoya que la banda de gemelos no quede en su mínimo cuando son prioridad o están rezagados.","queNoDice":"Son mujeres no entrenadas; no se aplica directamente a personas entrenadas. En el gemelo medial la diferencia no fue significativa.","certeza":"moderada","grafico":{"tipo":"barras-comparativas","series":[["6 series/sem",6.9],["12 series/sem",12]],"nota":"Aumento del grosor total de la pantorrilla (tríceps sural, %).","datos":"estudio"},"verificado":true,"orden":56}]};

  /* ==================== normalize.mjs ==================== */
/**
 * Normalización de texto, extracción de rasgos y extracción avanzada de entidades.
 *
 * Esto es lo que da tolerancia a errores de tipeo, mayúsculas y tildes:
 *   "ME DULE EL OMBRO!!" -> "me dule el ombro" -> rasgos de caracteres
 * Al aprender sobre trigramas de CARACTERES y no solo sobre palabras, una palabra
 * mal escrita sigue compartiendo la mayoría de sus trigramas con la correcta
 * ("ombro" y "hombro" comparten "omb","mbr","bro"), así que el clasificador la
 * reconoce igual. Sin diccionarios, sin dependencias, funciona sin conexión.
 */

/** Minúsculas, sin tildes, sin signos, espacios colapsados. */
function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quita tildes y diéresis
    .replace(/(\d)[.,](\d)/g, '$1.$2')                // conserva el separador decimal: "1,75" y "1.75"
    .replace(/[^a-z0-9ñ.\s]/g, ' ')
    .replace(/\.(?!\d)/g, ' ')                        // los puntos que no son decimales sí se van
    .replace(/\s+/g, ' ')
    .trim();
}

/** Alarga la escritura informal: "holaaaa" -> "holaa", "siiií" -> "sii". */
function squeeze(text) {
  return text.replace(/(.)\1{2,}/g, '$1$1');
}

const STOP = new Set(['de', 'la', 'el', 'y', 'a', 'en', 'un', 'una', 'los', 'las', 'del', 'al', 'lo', 'que', 'se', 'mi', 'me', 'es']);

/** Rasgos: palabras (sin vacías), bigramas de palabras y trigramas de caracteres. */
function features(text) {
  const t = squeeze(normalize(text));
  if (!t) return [];
  const out = [];
  const words = t.split(' ');
  for (const w of words) {
    if (w.length > 1 && !STOP.has(w)) out.push('w:' + w);
  }
  for (let i = 0; i < words.length - 1; i++) out.push('b:' + words[i] + '_' + words[i + 1]);
  const padded = ' ' + t.replace(/\s+/g, ' ') + ' ';
  for (let i = 0; i <= padded.length - 3; i++) out.push('c:' + padded.slice(i, i + 3));
  return out;
}

/** Distancia de edición acotada, para corregir una palabra contra un vocabulario. */
function editDistance(a, b, max = 3) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev = new Array(b.length + 1);
  const cur = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    cur[0] = i;
    let best = cur[0];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    for (let j = 0; j <= b.length; j++) prev[j] = cur[j];
  }
  return prev[b.length];
}

/** Corrige cada palabra contra un vocabulario conocido (para entidades, no para intenciones). */
function correctWords(text, vocabulary) {
  const words = squeeze(normalize(text)).split(' ');
  return words.map(w => {
    if (w.length < 4 || vocabulary.has(w)) return w;
    let best = w, bestD = 2;
    for (const v of vocabulary) {
      const d = editDistance(w, v, bestD);
      if (d < bestD) { bestD = d; best = v; if (d === 1) break; }
    }
    return best;
  }).join(' ');
}

/* ------------------------------------------------ números escritos en palabras */
const NUM_PALABRAS = {
  un: 1, uno: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9,
  diez: 10, once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17,
  dieciocho: 18, diecinueve: 19, veinte: 20, treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70
};

/** "cuatro dias" -> "4 dias", "cinco anos" -> "5 anos". Solo antes de una unidad, para no tocar "una rutina". */
function numerosEnPalabras(t) {
  return t.replace(/\b(un|uno|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciseis|diecisiete|dieciocho|diecinueve|veinte|treinta|cuarenta|cincuenta|sesenta|setenta)\s+(dias?|vez|veces|sesiones|anos?|anios?|meses|mes|semanas?|series|repeticiones|reps|minutos?|horas?|kilos?|kg)\b/g,
    (_, w, unidad) => `${NUM_PALABRAS[w]} ${unidad}`);
}

/** Convierte una respuesta de una sola palabra numérica ("cuatro") en número, o null. */
function numeroSuelto(tNorm) {
  const t = String(tNorm || '').trim();
  if (/^\d{1,3}(?:\.\d{1,2})?$/.test(t)) return Number(t);
  return Object.prototype.hasOwnProperty.call(NUM_PALABRAS, t) ? NUM_PALABRAS[t] : null;
}

/* --------------------------------------------- cláusulas, negación y tiempo */
const SEP = ' ¦ ';

/**
 * Normaliza conservando los límites de cláusula (puntuación y conectores como "pero",
 * "porque", "y") como el marcador "¦". Así "no tengo diabetes, pero me duele el pecho"
 * no hereda la negación de la primera cláusula.
 */
function normalizeClauses(text) {
  const marcado = String(text || '').replace(/[,;:!?¡¿\n()]+|\.(?!\d)/g, ' qqsepqq ');
  return numerosEnPalabras(squeeze(normalize(marcado)))
    .replace(/\bqqsepqq\b/g, SEP)
    .replace(/\s+(pero|aunque|sino|porque|ya\s+que|cuando|pues|sin\s+embargo|y|e|o|mientras)\s+/g, ` ${SEP} $1 `)
    .replace(/\s+/g, ' ');
}

/** Texto de la cláusula que contiene la posición idx (desde el separador anterior hasta el siguiente). */
function clausulaEn(t, idx) {
  const ini = t.lastIndexOf('¦', idx);
  const finRel = t.indexOf('¦', idx);
  const fin = finRel === -1 ? t.length : finRel;
  return { antes: t.slice(ini + 1, idx), completa: t.slice(ini + 1, fin) };
}

const VERBOS_NEGABLES = '(?:soy|estoy|tengo|tuve|tiene|siento|senti|sentido|presento|padezco|padesco|sufro|he\\s+tenido|hay|noto|note|duele|dule|dolio|duelen|molesta|molesto|da|dan|dio|tengo\\s+ningun\\w*)';
const RE_NEGACION = new RegExp(
  '(?:^|\\s)(?:(?:no|nunca|jamas|tampoco)\\s+(?:(?:me|te|le|se|lo|la)\\s+)?(?:' + VERBOS_NEGABLES + '\\b(?:\\s+\\S+){0,4}\\s*)?|(?:sin|ni|ningun[ao]?|ninguna|cero|nada\\s+de)\\s+(?:\\S+\\s+){0,3})$'
);

/** La coincidencia está negada dentro de su propia cláusula ("no tengo X", "sin X", "ni X"). */
function isNegated(t, idx) {
  return RE_NEGACION.test(clausulaEn(t, idx).antes);
}

const RE_PASADO = /\b(?:tuve|tenia|tuvo|sufri|sufria|padeci|me\s+dio|me\s+dolia|me\s+dolio|antes|hace\s+(?:\d+|un|una|unos|unas|varios|varias|muchos|muchas)\s*(?:anos?|anios?|meses|mes|semanas?)|en\s+el\s+pasado|antecedentes?|historial|de\s+nin[oa]|ya\s+no|anteriormente|alguna\s+vez)\b/;

/** Devuelve 'negado' | 'pasado' | 'actual' para cada aparición; null si no aparece. */
function estadoMencion(t, regex) {
  const re = new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : regex.flags + 'g');
  let m, alguna = null;
  while ((m = re.exec(t))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    if (isNegated(t, m.index)) { alguna = alguna || 'negado'; continue; }
    if (RE_PASADO.test(clausulaEn(t, m.index).completa)) { if (alguna !== 'actual') alguna = 'pasado'; continue; }
    return 'actual';
  }
  return alguna;
}

/** Hay al menos una aparición no negada (actual o pasada). */
function matchPositive(t, regex) {
  const s = estadoMencion(t, regex);
  return s === 'actual' || s === 'pasado';
}

/* ------------------------------------------------------------ vocabularios */
const RE_CONTEXTO_ENTRENO = /\b(?:entren\w*|gym|gim|gimnasio|pesas|levant\w*|experiencia|haciendo\s+(?:pesas|ejercicio|fuerza)|fierros|crossfit|powerlifting|culturismo)\b/;

const MUSCULOS = [
  ['Glúteos', /\b(?:glute\w*|gluteo\w*|cola|pompis|poto|trasero|hip\s+thrust)\b/],
  ['Pecho', /\b(?:pecho|pexo|pectoral(?:es)?|banca)\b/],
  ['Espalda', /\b(?:espalda(?!\s+baja)|dorsal(?:es)?|remo|dominadas|jalon)\b/],
  ['Pierna anterior / cuádriceps', /\b(?:cuadricep(?:s)?|cuadriseps|sentadilla|prensa|pierna\s+anterior)\b/],
  ['Pierna posterior / glúteo', /\b(?:femoral(?:es)?|isquio(?:s|tibiales)?|peso\s+muerto|pierna\s+posterior)\b/],
  ['Pierna', /\b(?:pierna(?:s)?|tren\s+inferior)\b/],
  ['Hombro', /\b(?:hombro(?:s)?|ombro(?:s)?|deltoide\w*|press\s+militar)\b/],
  ['Bíceps', /\b(?:bicep(?:s)?|biseps)\b/],
  ['Tríceps', /\b(?:tricep(?:s)?|triseps|fondos)\b/],
  ['Brazos', /\b(?:brazos?)\b/],
  ['Gemelos', /\b(?:gemelo(?:s)?|pantorrilla(?:s)?|soleo)\b/],
  ['Abdomen', /\b(?:abdomen|abdominal(?:es)?|abs|core|guata|barriga|panza|six\s*pack)\b/]
];

const RE_PRIORIDAD = /\b(?:prioriz\w*|prioridad\w*|enfasis|enfatiz\w*|enfoc\w*|enfoque|desarrollar\s+mas|mejorar\s+(?:mi|mis|el|la|los|las)|darle\s+mas|mas\s+(?:volumen|enfasis|foco)|punto\s+debil|puntos\s+debiles|atrasad\w*|rezagad\w*|quiero\s+(?:mas|crecer|agrandar|aumentar|marcar)|sacar\s+mas|que\s+crezca\w*)\b/;

const EQUIPOS = [
  ['Peso corporal', /\b(?:solo\s+peso\s+corporal|peso\s+corporal|sin\s+(?:equipo|ekipo|material|implementos)|nada\s+de\s+equipo|no\s+tengo\s+(?:nada|equipo|implementos))\b/],
  ['Mancuernas', /\b(?:mancuerna\w*|pesas\s+rusas|kettlebell\w*|pesitas)\b/],
  ['Barra y discos', /\b(?:barra\s+(?:y|con)\s+discos|barra\s+olimpica|discos|barra(?!\s+(?:de\s+)?dominad\w*|\s+fija))\b/],
  ['Banco', /\b(?:banco|banca\s+plana)\b/],
  ['Bandas elásticas', /\b(?:banda\w*|ligas?|elasticos?|tubos?\s+elastic\w*)\b/],
  ['Barra de dominadas', /\b(?:barra\s+(?:de\s+)?dominad\w*|barra\s+fija|dominadas\s+en\s+(?:la\s+)?puerta)\b/],
  ['Máquina multifunción', /\b(?:multifuncion\w*|maquina\s+(?:en\s+casa|de\s+casa)|multiestacion|polea\s+en\s+casa)\b/],
  ['TRX / suspensión', /\b(?:trx|suspension|anillas)\b/]
];

/**
 * Extrae entidades estructuradas del mensaje del usuario:
 * edad, edadNino, pesoKg, alturaM, dias, minutosSesion, nivel, experienciaMeses, objetivo, lugar,
 * musculo, musculos[], prioridades[], equipo[], patologias[], lesiones[], banderasRojas[],
 * banderasNegadas[], antecedentes[], dolorIntensidad, dolorSevero, dolorPersistente,
 * autorizacionMedica, saludConfirmadaOk.
 */
function extractEntities(text) {
  const t = numerosEnPalabras(squeeze(normalize(text)));
  const tc = normalizeClauses(text);
  const e = {};
  if (!t) return e;
  let m;

  // --- Peso (kg) ---
  // Los kilos de un levantamiento ("peso muerto 210 kg", "hago banca con 100 kilos") no son el peso corporal.
  const RE_LEVANTAMIENTO = /\b(?:peso\s+muerto|muerto|banca|press|sentadilla|squat|hip\s+thrust|remo|dominadas?|levanto|levante|cargo|movi|muevo|con|de\s+carga|rm|pr|record|marca)\s+(?:\S+\s+){0,3}$/;
  let pesoPorKg = false;
  {
    const reKg = /\b(\d{2,3}(?:\.\d{1,2})?)\s*(?:kg|kilos?|kilo|k)\b/g;
    let mk;
    while ((mk = reKg.exec(t))) {
      pesoPorKg = true;
      const previo = t.slice(Math.max(0, mk.index - 40), mk.index);
      if (RE_LEVANTAMIENTO.test(previo) && !/\b(?:peso|pes[oa]\s+como|mi\s+peso)\s+$/.test(previo)) continue;
      const val = Number(mk[1]);
      if (val >= 30 && val <= 250) { e.pesoKg = val; break; }
    }
  }
  if (pesoPorKg) {
    // ya evaluado
  } else if ((m = t.match(/\bpes[oa]\s+(?:como\s+|unos?\s+|aprox\w*\s+)?(\d{2,3}(?:\.\d{1,2})?)\b/))) {
    const val = Number(m[1]);
    if (val >= 30 && val <= 250) e.pesoKg = val;
  }

  // --- Experiencia entrenando (antes que la edad: "llevo 12 años entrenando" no es la edad) ---
  const rangosExperiencia = [];
  const reExp = /\b(?:llevo|hace|desde\s+hace|tengo|con|son|ya\s+van)\s+(?:mas\s+de\s+|casi\s+|como\s+|unos?\s+)?(\d{1,2}(?:\.\d)?)\s*(anos?|anios?|meses|mes|semanas?)\b/g;
  while ((m = reExp.exec(tc))) {
    const cl = clausulaEn(tc, m.index).completa;
    const siguiente = tc.slice(m.index + m[0].length, m.index + m[0].length + 30).split('¦')[0];
    const pegado = /^\s*(?:entrenando|de\s+experiencia|de\s+entrenamiento|en\s+el\s+(?:gym|gimnasio)|de\s+gym|en\s+gimnasio|haciendo\s+pesas|levantando|con\s+pesas)/.test(siguiente);
    // "tengo 30 años" es la edad salvo que diga "tengo 3 años entrenando"; "llevo/hace N años" exige contexto en la cláusula.
    const ctx = /^(?:tengo|con|son)/.test(m[0]) ? pegado : (pegado || RE_CONTEXTO_ENTRENO.test(cl));
    if (!ctx) continue;
    const n = Number(m[1]);
    const meses = /^an/.test(m[2]) ? n * 12 : (/^sem/.test(m[2]) ? n / 4 : n);
    e.experienciaMeses = Math.round(meses);
    rangosExperiencia.push([m.index, m.index + m[0].length]);
  }
  if (e.experienciaMeses === undefined && /\b(?:caleta\s+de\s+tiempo|mucho\s+tiempo|anos\s+entrenando|muchos\s+anos)\b/.test(t) && RE_CONTEXTO_ENTRENO.test(t)) {
    e.experienciaMeses = 48;
  }
  const dentroExperiencia = idx => rangosExperiencia.some(([a, b]) => idx >= a && idx < b);

  // --- Edad ---
  const reEdad = /\b(?:tengo\s+|edad\s+(?:de\s+)?|cumpli\s+|cumplo\s+)?(\d{1,2})\s*(anos?|anios?|years?)?\b/g;
  while ((m = reEdad.exec(tc))) {
    const val = Number(m[1]);
    const conPrefijo = /^(?:tengo|edad|cumpli|cumplo)/.test(m[0]);
    const conUnidad = Boolean(m[2]);
    if (!conPrefijo && !(conUnidad && m[1].length === 2)) continue;
    if (!conUnidad && !/^edad/.test(m[0]) && !/^tengo\s+\d{2}\s*(?:¦|$)/.test(tc.slice(m.index, m.index + 12))) continue;
    if (dentroExperiencia(m.index + m[0].indexOf(m[1]))) continue;
    const despues = tc.slice(m.index + m[0].length, m.index + m[0].length + 30);
    if (/^\s*(?:entrenando|de\s+experiencia|de\s+entrenamiento|haciendo|levantando|en\s+el\s+(?:gym|gimnasio)|de\s+gym)/.test(despues)) continue;
    const antes = tc.slice(Math.max(0, m.index - 14), m.index);
    if (/\b(?:no|ni)\s+$/.test(antes)) continue;
    if (/(?:hace|llevo|desde|durante|por)\s+(?:como\s+|unos?\s+|casi\s+|mas\s+de\s+|aprox\w*\s+)?$/.test(antes) || /(?:hace|llevo|desde|durante|por)\s*$/.test(antes)) continue;
    if (val >= 12 && val <= 99) { e.edad = val; break; }
    if (val >= 3 && val < 12 && conUnidad && conPrefijo) { e.edadNino = val; break; }
  }

  // "19, 58kg, 1.70": un número suelto de dos cifras al inicio, seguido de otros datos, es la edad.
  if (e.edad === undefined && e.edadNino === undefined && (m = tc.match(/^\s*(\d{2})\s*¦\s*(?=.*(?:\d\s*(?:kg|kilos?|cm|m)\b|\d\.\d{2}))/))) {
    const val = Number(m[1]);
    if (val >= 12 && val <= 99) e.edad = val;
  }

  // --- Altura (metros) ---
  if ((m = t.match(/\b(1\.\d{2}|2\.[0-2]\d)\s*(?:m|mts?|metros?)?\b/))) {
    const val = Number(m[1]);
    if (val >= 1.2 && val <= 2.3) e.alturaM = val;
  } else if ((m = t.match(/\b(1[3-9]\d|2[0-2]\d)\s*(?:cm|centimetros?)\b/))) {
    e.alturaM = +(Number(m[1]) / 100).toFixed(2);
  } else if ((m = t.match(/\bmido\s+(1[3-9]\d|2[0-2]\d)\b/))) {
    e.alturaM = +(Number(m[1]) / 100).toFixed(2);
  }

  // --- Días por semana ---
  // Un deporte aparte ("juego fútbol 3 veces") no es la frecuencia de gimnasio; tampoco mover un día de la rutina.
  const RE_DEPORTE = /\b(?:futbol|pichanga|corro|correr|running|trote|troto|nado|natacion|bici\w*|ciclismo|basquet\w*|basket\w*|tenis|padel|voley\w*|boxeo|artes\s+marciales|baile|bailo|yoga|pilates|juego|partido\w*)\b/;
  const moverDia = /\b(?:mueve|mover|muevo|cambia|cambiar|cambio|pasa|pasar|paso|intercambia\w*)\b/.test(t);
  let diasNum = null;
  {
    const reD = /\b([1-7])\s*(?:dias?|vez|veces|sesiones)\b/g;
    let md;
    while ((md = reD.exec(tc))) {
      const cl = clausulaEn(tc, md.index).completa;
      if (RE_DEPORTE.test(cl) && !/\b(?:gym|gimnasio|gim|pesas|entren\w*|rutina)\b/.test(cl)) continue;
      diasNum = Number(md[1]);
      break;
    }
  }
  const rangoDias = t.match(/\b(?:de\s+)?(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\s+(?:a|al|hasta(?:\s+el)?)\s+(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/);
  const ORDEN_DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
  if (diasNum !== null) {
    e.dias = Math.min(6, Math.max(1, diasNum));
  } else if (rangoDias && !moverDia) {
    const a = ORDEN_DIAS.indexOf(rangoDias[1]), b = ORDEN_DIAS.indexOf(rangoDias[2]);
    const n = b >= a ? b - a + 1 : 7 - a + b + 1;
    e.dias = Math.min(6, Math.max(1, n));
  } else if (moverDia) {
    // "mueve el lunes al martes" no cambia cuántos días entrenas.
  } else if (/todos\s+los\s+dias/.test(t)) {
    e.dias = 6;
  } else if (/fines?\s+de\s+semana/.test(t)) {
    e.dias = 2;
  } else {
    const dayNames = t.match(/\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/g);
    if (dayNames) {
      const uniq = new Set(dayNames);
      if (uniq.size >= 1 && uniq.size <= 7) e.dias = Math.min(6, uniq.size);
    }
  }

  // --- Minutos por sesión ---
  if ((m = t.match(/\b(\d{2,3})\s*(?:min|mins|minutos?)\b/))) {
    const val = Number(m[1]);
    if (val >= 15 && val <= 180) e.minutosSesion = val;
  } else if ((m = String(text).match(/\b([1-3])\s*:\s*([0-5]\d)\b/)) && !/\b(?:am|pm|hrs?\s+del|de\s+la\s+(?:manana|tarde|noche))\b/i.test(String(text))) {
    // "1:15" como duración (no una hora del reloj).
    const val = Number(m[1]) * 60 + Number(m[2]);
    if (val >= 15 && val <= 180) e.minutosSesion = val;
  } else if ((m = t.match(/\b([1-3])\s*(?:h|hr|hrs|horas?)?\s*(?::|h|hr|hrs|horas?\s+y)\s*(\d{2})\s*(?:min\w*)?\b/)) && Number(m[2]) < 60) {
    const val = Number(m[1]) * 60 + Number(m[2]);
    if (val >= 15 && val <= 180) e.minutosSesion = val;
  } else if (/hora\s+y\s+media|1\.5\s*horas?/.test(t)) {
    e.minutosSesion = 90;
  } else if (/media\s+hora/.test(t)) {
    e.minutosSesion = 30;
  } else if ((m = t.match(/\b([12])\s*(?:horas?|hrs?|h)\b/))) {
    e.minutosSesion = Number(m[1]) * 60;
  } else if (/poco\s+tiempo|no\s+tengo\s+(?:mucho\s+)?tiempo|apenas\s+tengo\s+tiempo/.test(t)) {
    e.minutosSesion = 30;
  }

  // --- Nivel (lo declarado explícitamente manda sobre los años) ---
  // "soy avanzado, no principiante": la etiqueta negada no cuenta.
  const nivelDicho = re => {
    const rg = new RegExp(re.source, 'g');
    let mn;
    while ((mn = rg.exec(tc))) {
      const previo = tc.slice(Math.max(0, mn.index - 14), mn.index);
      if (!/\b(?:no|ni|tampoco|nada\s+de)\s+(?:soy\s+|estoy\s+|tan\s+|muy\s+)?$/.test(previo)) return true;
    }
    return false;
  };
  const desentrenado = /\b(?:ahora\s+(?:nada|no\s+(?:entreno|hago\s+nada|hago))|hace\s+(?:\d+\s*)?(?:anos?|mucho(?:\s+tiempo)?)\s+que\s+no\s+(?:entreno|voy)|lo\s+deje|deje\s+de\s+(?:entrenar|ir)|estoy\s+(?:parado|detenido|desentrenad[oa]))\b/.test(t);
  if (nivelDicho(/\bprincipiant\w*|nunca\s+(?:he\s+)?entren\w*|recien\s+(?:empiez\w*|empece|comienz\w*)|estoy\s+empezando|voy\s+a\s+empezar|desde\s+cero|de\s+cero|novato\w*|primera\s+vez/)) {
    e.nivel = 'Principiante';
  } else if (nivelDicho(/\bavanzad\w*/)) {
    e.nivel = 'Avanzado';
  } else if (nivelDicho(/\bintermedi\w*/)) {
    e.nivel = 'Intermedio';
  } else if (desentrenado && e.experienciaMeses !== undefined) {
    // Entrenó hace años pero hoy está parado: se empieza como principiante.
    e.nivel = 'Principiante';
  } else if (e.experienciaMeses !== undefined) {
    e.nivel = e.experienciaMeses < 12 ? 'Principiante' : (e.experienciaMeses < 48 ? 'Intermedio' : 'Avanzado');
  }

  // --- Objetivo ---
  if (/recomposic|bajar\s+(?:la\s+)?(?:panza|pansa|grasa)\s+y\s+ganar\s+musc|ganar\s+musc\w*\s+y\s+(?:bajar|perder)\s+grasa/.test(t)) {
    e.objetivo = 'Recomposición corporal';
  } else if (/volver\s+a\s+entren|retomar|hace\s+tiempo\s+que\s+no\s+entren|deje\s+de\s+entren/.test(t)) {
    e.objetivo = 'Volver a entrenar';
  } else if (/ganar\s+masa|masa\s+musc|hipertrof|mamad[oa]|mamarme|ponerme\s+(?:grande|mamad[oa]|fuerte\s+y\s+grande)|agrandar|aumentar\s+(?:volumen|musc)|ganar\s+musc|crecer\s+musc|subir\s+de\s+peso\s+musc/.test(t)) {
    e.objetivo = 'Ganar masa muscular';
  } else if (/ganar\s+fuerz|\bfuerza\b|ponerme\s+fuert|mejorar\s+(?:mis\s+)?marcas|levantar\s+mas|powerlifting/.test(t) && !/\bfuerza\s+de\s+voluntad\b/.test(t)) {
    e.objetivo = 'Ganar fuerza general';
  } else if (/bajar\s+(?:grasa|de\s+peso|la\s+panza|la\s+pansa|la\s+guata|guata|la\s+barriga|kilos|unos\s+kilos)|(?:sacar|quitar|perder)\s+(?:la\s+)?(?:guata|barriga|rollos|kilos)|bajar\s+\d+\s*(?:kg|kilos)|\b(?:sobrepeso|obesidad|estoy\s+(?:gordo|gorda|guaton|guatona|pasad[oa]\s+de\s+peso))\b|(?:saco|sako|quitar|quemar)\s+(?:la\s+)?(?:panza|pansa|grasa)|perder\s+(?:grasa|peso)|definir|definicion|adelgazar|marcar\s+abdom|tonificar/.test(t)) {
    e.objetivo = 'Bajar grasa';
  } else if (/salud\s+general|estar\s+sano|mantenerme\s+sano|bienestar|saludable|ponerme\s+en\s+forma|(?:estar|sentirme|ponerme)\s+(?:mas\s+)?en\s+forma|mas\s+en\s+forma|mantenerme\s+activ[oa]/.test(t)) {
    e.objetivo = 'Salud general';
  }

  // --- Lugar ---
  const hasCasa = /\b(?:en\s+)?(?:casa|kasa|depto|departamento|hogar)\b|sin\s+(?:gimnasio|gym)/.test(t);
  // El gimnasio cuenta solo si no aparece en contexto negativo ("no puedo pagar gym", "me da vergüenza ir al gimnasio").
  let hasGym = false;
  {
    const reG = /\b(?:gimnasio|gym|gim|club)\b/g;
    let mg;
    while ((mg = reG.exec(tc))) {
      const previo = clausulaEn(tc, mg.index).antes;
      if (!/\b(?:no|sin|ni|nunca|verguenza|miedo|pagar|plata|caro|lejos|odio|cerraron|cerro|dejar\s+el|deje\s+el)\b/.test(previo.slice(-45))) { hasGym = true; break; }
    }
  }
  const casaImplicita = !hasCasa && !hasGym && /\b(?:solo\s+tengo|en\s+(?:la\s+)?puerta|en\s+mi\s+pieza|en\s+el\s+patio|en\s+el\s+living)\b/.test(t);
  if (/\bmixto\b|(?:casa|kasa)\s+y\s+(?:gym|gimnasio)|(?:gym|gimnasio)\s+y\s+(?:casa|kasa)/.test(t) || (hasCasa && hasGym)) e.lugar = 'Mixto';
  else if (hasCasa || casaImplicita) e.lugar = 'Casa';
  else if (hasGym) e.lugar = 'Gimnasio';

  // --- Equipamiento disponible (respeta negaciones: "no tengo barra") ---
  const equipo = [];
  for (const [label, re] of EQUIPOS) {
    if (label === 'Peso corporal' ? re.test(t) : matchPositive(tc, re)) equipo.push(label);
  }
  if (equipo.length) e.equipo = equipo;

  // --- Músculos mencionados y prioridades ---
  const musculos = [];
  for (const [label, re] of MUSCULOS) {
    if (matchPositive(tc, re)) musculos.push(label);
  }
  if (musculos.length) {
    e.musculos = musculos;
    e.musculo = musculos[0];
    if (RE_PRIORIDAD.test(t)) e.prioridades = musculos;
  }
  if (/\b(?:sin\s+prioridad\w*|equilibrad\w*|nada\s+en\s+especial|ninguna?\s+en\s+especial|general\s+(?:y\s+)?equilibrad\w*|todo\s+por\s+igual)\b/.test(t)) {
    e.sinPrioridad = true;
  }

  // --- Señales de alarma: se distingue actual / pasada / negada ---
  const banderas = [];
  const negadas = [];
  const antecedentes = [];
  const SIGNOS = [
    ['Dolor u opresión en el pecho', /(?:duele|dule|duelen|dolor|dolores|opresion|presion|puntadas?|aprieta|apreton)\s+(?:en\s+|de\s+)?(?:el\s+)?pecho|dolor\s+toracico|angina\s+de\s+pecho/],
    ['Mareo o desmayo', /mare[eo]\w*|desmay\w*|perdi\s+el\s+conocimiento|sincope/],
    ['Falta de aire inusual', /falta\s+(?:de\s+)?(?:el\s+)?aire|no\s+puedo\s+respirar|me\s+ahogo|ahogo\s+(?:al|en)|disnea|me\s+cuesta\s+respirar/],
    ['Palpitaciones fuertes', /palpitacion\w*|corazon\s+(?:muy\s+)?acelerado|taquicardia|arritmia/],
    ['Entumecimiento o dolor irradiado al brazo', /(?:se\s+me\s+)?duerme\s+el\s+brazo|hormigueo\s+en\s+el\s+brazo|dolor\s+(?:que\s+)?(?:se\s+)?(?:sube|baja|irradia)\w*\s+(?:al|hacia\s+el)\s+brazo|brazo\s+izquierdo\s+dormido/],
    ['Visión borrosa al esforzarse', /vision\s+borrosa|se\s+me\s+nubla\s+la\s+vista|veo\s+borroso/],
    ['Hormigueo, adormecimiento o pérdida de fuerza en piernas o brazos', /hormigueo\w*\s+(?:en\s+)?(?:la|las|el|los|mi|mis)?\s*(?:pierna|piernas|pie|pies|mano|manos|gluteo|nalga)|se\s+me\s+(?:duerme|duermen|adormece\w*|debilita\w*|afloja\w*)\s+(?:la|las|el|los)\s+(?:pierna|piernas|pie|pies|mano|manos)|(?:perdi|pierdo|perdiendo)\s+(?:la\s+)?fuerza\s+en\s+(?:la|las|el|los)\s+(?:pierna|piernas|pie|pies|brazo|mano)|adormecimiento|no\s+(?:puedo\s+)?(?:controlar|retener)\s+(?:la\s+)?(?:orina|pipi|caca)|anestesia\s+en\s+(?:la\s+)?(?:entrepierna|zona\s+genital)/],
    ['Pulso muy alto en reposo', /(?:pulso|frecuencia\s+cardiaca|pulsaciones)\s+(?:muy\s+)?(?:alt[oa]s?|elevad[oa]s?)\s+(?:en|estando\s+en)\s+reposo|en\s+reposo\s+(?:tengo\s+)?(?:el\s+)?(?:pulso|pulsaciones)\s+(?:muy\s+)?(?:alt[oa]s?|a\s+1[2-9]\d)/]
  ];
  for (const [label, re] of SIGNOS) {
    const st = estadoMencion(tc, re);
    if (st === 'actual') banderas.push(label);
    else if (st === 'pasado') antecedentes.push(label);
    else if (st === 'negado') negadas.push(label);
  }
  if (banderas.length) e.banderasRojas = banderas;
  if (negadas.length) e.banderasNegadas = negadas;
  // "dolor de pecho" es un síntoma, no una consulta sobre el músculo pectoral.
  if ([...banderas, ...negadas, ...antecedentes].includes('Dolor u opresión en el pecho') && e.musculos) {
    e.musculos = e.musculos.filter(x => x !== 'Pecho');
    if (e.prioridades) e.prioridades = e.prioridades.filter(x => x !== 'Pecho');
    if (!e.musculos.length) { delete e.musculos; delete e.musculo; delete e.prioridades; } else e.musculo = e.musculos[0];
    if (e.prioridades && !e.prioridades.length) delete e.prioridades;
  }
  if (antecedentes.length) e.antecedentes = antecedentes;

  // --- Autorización profesional explícita ---
  if (/(?:medico|medica|doctor\w*|cardiolog\w*|kinesiolog\w*|kine|fisioterapeut\w*|traumatolog\w*|obstetra|ginecolog\w*|matrona|especialista|broncopulmonar|neumolog\w*|endocrin\w*|diabetolog\w*|internista|geriatra|reumatolog\w*|nefrolog\w*|psiquiatra|doc)\s+(?:ya\s+)?(?:me\s+)?(?:autoriz\w*|dio\s+(?:el\s+)?(?:alta|visto\s+bueno|permiso|ok)|indic\w*\s+que\s+puedo|dijo\s+que\s+(?:si\s+)?puedo|permit\w*)|(?:tengo|con)\s+(?:la\s+)?(?:autorizacion|alta|visto\s+bueno|permiso)\s+(?:medic\w*|del\s+medico|de\s+mi\s+medico)|me\s+dieron\s+el\s+alta|estoy\s+autorizad[oa]|ya\s+me\s+(?:evaluo|evaluaron|autorizaron)/.test(t)) {
    e.autorizacionMedica = true;
  }

  // --- Patologías / condiciones médicas (negación por cláusula) ---
  const patologias = [];
  const patMap = [
    ['Hipertensión', /\b(?:hipertens\w*|presion\s+(?:un\s+poco\s+|algo\s+|media\s+|medio\s+)?(?:alta|arterial\s+alta)|tension\s+alta|losartan|enalapril|amlodipino|valsartan|hidroclorotiazida)\b/],
    ['Diabetes', /\b(?:diabet\w*|azucar\s+alta\s+en\s+sangre|metformina|insulina\s+(?:rapida|lenta|glargina)|me\s+inyecto\s+insulina|uso\s+insulina)\b/],
    ['Resistencia a la insulina', /resistencia\s+a\s+la\s+insulina|insulina\s+alta|prediabet\w*/],
    ['Colesterol/triglicéridos altos', /\b(?:colesterol\s+alto|trigliceridos\s+altos|dislipidemia)\b/],
    ['Enfermedad cardiovascular', /\b(?:cardiopat\w*|enfermedad\s+cardi\w*|corazon\s+mal|problemas?\s+(?:del\s+|de\s+|al\s+)?corazon|infarto|angina|insuficiencia\s+cardiaca|soplo|stent|marcapasos|bypass)\b/],
    ['Enfermedad renal', /\b(?:enfermedad\s+renal|insuficiencia\s+renal|problemas?\s+(?:de\s+|en\s+los?\s+)?rinon\w*|dialisis)\b/],
    ['Asma/EPOC', /\b(?:asma|asmatic\w*|epoc|salbutamol|inhalador|puff)\b/],
    ['Embarazo/postparto', /\b(?:embaraz\w*|postparto|posparto|post\s+parto|puerperio|acabo\s+de\s+tener\s+(?:un|una|mi)\s+(?:bebe|guagua|hij[oa])|tuve\s+(?:una?\s+|mi\s+|a\s+mi\s+)?(?:guagua|bebe|hij[oa])\s+hace|naci\w*\s+mi\s+(?:bebe|guagua|hij[oa])|di\s+a\s+luz|despues\s+del\s+parto|cesarea|estoy\s+amamantando|lactancia)\b/],
    ['Diástasis o suelo pélvico', /\b(?:diastasis|guata\s+separada|abdominales?\s+separad\w*|se\s+me\s+escapa\s+(?:el\s+)?(?:pipi|orina|la\s+orina)|incontinencia|perdida\s+de\s+orina|suelo\s+pelvico|piso\s+pelvico|prolapso)\b/],
    ['Osteoporosis/osteopenia', /\b(?:osteopor\w*|osteopen\w*|huesos\s+(?:debiles|fragiles)|baja\s+densidad\s+osea)\b/],
    ['Artrosis', /\b(?:artrosis|osteoartr\w*|artritis|desgaste\s+(?:de\s+)?(?:la\s+)?(?:rodilla|cadera|cartilago))\b/],
    ['Salud mental (ansiedad/depresión)', /\b(?:depresion|deprimid[oa]|ansiedad|ansios[oa]|ataques?\s+de\s+panico|crisis\s+de\s+panico)\b/],
    ['Uso de esteroides anabólicos', /\b(?:me\s+pincho|me\s+inyecto|estoy\s+usando|uso|tomo|me\s+estoy\s+(?:pinchando|inyectando)|voy\s+a\s+(?:usar|empezar)|quiero\s+(?:usar|empezar))\s+(?:\w+\s+){0,2}(?:esteroid\w*|anabolic\w*|testo\w*|trembo\w*|trenbolona|nandrolona|deca|winstrol|estanozolol|oxandrolona|dianabol|sarms?)\b|\b(?:tren|trembo)\s+(?:y|con)\s+test\w*|\bciclarme\b|\bestoy\s+en\s+ciclo\b|\bmi\s+ciclo\s+de\s+(?:testo|esteroides)/],
    ['Hipotiroidismo', /\b(?:hipotiroid\w*|tiroides)\b/],
    ['Hernia discal', /\b(?:hernia\s+discal|hernia\s+de\s+disco|protrusion\s+discal)\b/],
    ['Cirugía reciente', /\b(?:me\s+operaron|operad[oa]\s+(?:hace|recien)|cirugia\s+(?:reciente|hace)|postoperatorio)\b/],
    ['Medicación cardíaca/presión', /(?:medicacion|medicamento\w*|pastillas?|remedios?|betabloqueantes?|antihipertensivos?)\s+(?:para\s+(?:el\s+|la\s+)?(?:presion|corazon|tension|arritmia)|cardiac)|\bbetabloqueantes?\b/]
  ];
  for (const [label, re] of patMap) {
    if (!matchPositive(tc, re)) continue;
    const mt = tc.match(re);
    const cl = mt ? clausulaEn(tc, mt.index).completa : '';
    const resto = mt ? tc.slice(mt.index, mt.index + 80) : '';
    // Resuelta ("de chico tenía asma pero ya no") o de otra persona ("es mi señora", "mi pololo se pincha").
    if (label === 'Embarazo/postparto' && (/\b(?:antes\s+de\s+(?:los|mis|el|mi)\s+embaraz\w*|mis\s+embarazos|cuando\s+estaba\s+embarazada|despues\s+de\s+(?:los|mis)\s+embarazos)\b/.test(cl) || /\bhij[oa]\s+(?:menor\s+)?tiene\s+(?:[2-9]|1\d)\s+anos\b/.test(tc) && !/\b(?:estoy\s+embarazada|posparto|postparto)\b/.test(tc.replace(/no\s+estoy\s+embarazada/g, '')))) continue;
    if (/^(?:Asma\/EPOC|Salud mental|Artrosis)/.test(label) && /\b(?:de\s+(?:chic[oa]|nin[oa]|pequen[oa])|cuando\s+era\s+(?:chic[oa]|nin[oa])|pero\s+ya\s+no|ya\s+no\s+(?:tengo|me))\b/.test(cl + ' ' + resto)) continue;
    if (/\b(?:mi\s+(?:senora|esposa|esposo|marido|pareja|polol[oa]|mama|papa|madre|padre|herman[oa]|amig[oa]|abuel[oa]|hij[oa]|tio|tia|polola)|es\s+(?:mi|de\s+mi))\b/.test(cl) && !/\b(?:yo\s+tambien|tambien\s+tengo|y\s+yo)\b/.test(cl)) continue;
    patologias.push(label);
  }
  if (patologias.length) e.patologias = patologias;
  const patologiasNegadas = patMap.filter(([, re]) => estadoMencion(tc, re) === 'negado').map(([label]) => label).filter(l => !patologias.includes(l));
  if (patologiasNegadas.length) e.patologiasNegadas = patologiasNegadas;

  // --- Lesiones / molestias articulares ---
  // Requiere contexto de dolor/lesión no negado, o un término lesional específico, para no confundir
  // "¿cuántas series de hombro?" con una lesión de hombro.
  const RE_DOLOR = /\b(?:duele\w*|dule|dolor\w*|molest\w*|lesion\w*|lastim\w*|pinchazo|tiron|inflam\w*|hinchad\w*|cruje|jodid\w*|mal\s+de|tendinitis|tendinopatia|esguince|epicondilitis|menisco|lumbalgia|ciatica|rotura|desgarro|fractura|contractur\w*|luxacion|bursitis)\b/;
  const hayDolor = matchPositive(tc, RE_DOLOR);
  const lesiones = [];
  const lesMap = [
    ['Hombro', /\b(?:hombro|ombro|hombros|manguito\s+rotador|clavicula)\b/, /\bmanguito\s+rotador\b/],
    ['Rodilla', /\b(?:rodilla|rodiya|rodillas|rotula|rotulian\w*|patelar|menisco|ligamento\s+cruzado)\b/, /\b(?:menisco|ligamento\s+cruzado|tendinitis\s+rotulian\w*|rodilla\s+de\s+corredor)\b/],
    ['Columna lumbar', /\b(?:lumbar|espalda\s+baja|lumbalgia|ciatica|zona\s+baja\s+de\s+la\s+espalda|cintura|lumbago|parte\s+baja\s+de\s+la\s+espalda|espalda)\b/, /\b(?:lumbalgia|ciatica|lumbago|me\s+tire\s+la\s+espalda|se\s+me\s+(?:tiro|apreto)\s+la\s+espalda|hernia\s+lumbar)\b/],
    ['Codo/muñeca', /\b(?:codo|codos|muneca|munecas|epicondilitis|tunel\s+carpiano)\b/, /\b(?:epicondilitis|epitrocleitis|tunel\s+carpiano|codo\s+de\s+(?:tenista|golfista))\b/],
    ['Cadera', /\b(?:cadera|ingle|pubalgia|piramidal)\b/, /\bpubalgia\b/],
    ['Tobillo', /\b(?:tobillo|tobiyo|tobillos|esguince|aquiles|fascia\s+plantar)\b/, /\b(?:esguince|fascia\s+plantar)\b/],
    ['Columna cervical', /\b(?:cervical|cuello)\b/, /\bcervicalgia\b/]
  ];
  const lesionesNegadas = [];
  const lesionesResueltas = [];
  const RE_RESUELTA = /\b(?:ya\s+no\s+me\s+(?:duele|molesta)|ya\s+(?:estoy|esta|quede)\s+(?:bien|recuperad\w*|sano|sana)|ya\s+se\s+me\s+paso|estoy\s+recuperad\w*|ya\s+sane|me\s+dieron\s+el\s+alta|me\s+dio\s+(?:el\s+)?alta|de\s+alta|ya\s+no\s+tengo\s+nada|era\s+antes)\b/;
  for (const [label, zoneRe, specificRe] of lesMap) {
    if ((hayDolor && matchPositive(tc, zoneRe)) || matchPositive(tc, specificRe)) {
      const mz = tc.match(zoneRe) || tc.match(specificRe);
      const cl = mz ? clausulaEn(tc, mz.index).completa : '';
      const siguiente = mz ? tc.slice(mz.index, mz.index + 90) : '';
      if (RE_RESUELTA.test(cl) || RE_RESUELTA.test(siguiente) && !/\b(?:pero|aun|todavia)\s+(?:me\s+)?(?:duele|molesta)/.test(siguiente)) lesionesResueltas.push(label);
      else lesiones.push(label);
    } else if (/\b(?:duel\w*|dolor\w*|molest\w*|lesion\w*)\b/.test(t) && estadoMencion(tc, zoneRe) === 'negado') {
      lesionesNegadas.push(label);
    }
  }
  if (lesiones.length) e.lesiones = lesiones;
  if (lesionesNegadas.length) e.lesionesNegadas = lesionesNegadas;
  if (lesionesResueltas.length) e.lesionesResueltas = lesionesResueltas;

  // --- Intensidad y gravedad del dolor ---
  if (hayDolor || lesiones.length) {
    const bajo = String(text).toLowerCase();
    if ((m = bajo.match(/\b(10|[0-9])\s*-\s*(10|[0-9])\s*(?:\/|de|sobre)\s*10\b/))) {
      const a = Number(m[1]), b = Number(m[2]);
      e.dolorIntensidad = b === 10 ? Math.max(a, 7) : b;
    } else if ((m = bajo.match(/\b(10|[0-9])\s*(?:\/|de|sobre)\s*10\b/))) e.dolorIntensidad = Number(m[1]);
    else if ((m = t.match(/\b(?:como\s+(?:un\s+)?|un\s+|es\s+(?:un\s+)?|subio\s+a\s+(?:como\s+)?(?:un\s+)?|bajo\s+a\s+(?:como\s+)?(?:un\s+)?|mas\s+(?:bien\s+)?(?:un\s+)?|ahora\s+(?:es\s+)?(?:un\s+)?)(10|[0-9])\b(?!\s*(?:dias?|veces|kg|kilos|series|reps|min|anos|meses|semanas))/)) && /\b(?:duel\w*|dolor\w*|molest\w*|leve|intens\w*|subio|bajo|exager\w*)\b/.test(t)) e.dolorIntensidad = Number(m[1]);
    else if (/\b(?:insoportable|muchisimo|terrible|horrible|brutal|demasiado\s+dolor|no\s+aguanto\s+el\s+dolor)\b/.test(t)) e.dolorIntensidad = 9;
    else if (/\b(?:mucho\s+dolor|dolor\s+(?:muy\s+)?(?:fuerte|intenso|agudo)|duele\s+(?:mucho|caleta|demasiado)|fuerte\s+dolor|me\s+mata)\b/.test(t)) e.dolorIntensidad = 7;
    else if (/\b(?:duele\s+harto|dolor\s+moderado|molestia\s+(?:moderada|media))\b/.test(t)) e.dolorIntensidad = 5;
    else if (/\b(?:un\s+poco|poquito|leve|ligera?|molestia\s+(?:leve|pequena|menor|chica|chiquita)|apenas|casi\s+nada)\b/.test(t)) e.dolorIntensidad = 2;
    const limitacion = !/\b(?:verme|me\s+veo|me\s+siento|quedar|quede|estar|estoy|se\s+ve|me\s+deja)\s+(?:mas\s+|muy\s+)?(?:hinchad\w*|inflad\w*|retenid\w*)/.test(t) && /\bno\s+puedo\s+(?:apoyar|caminar|mover|levantar|doblar|estirar|dormir|subir)|hinchad\w*|inflamad\w*|se\s+me\s+(?:traba|bloquea|sale|salio|zafa)|cojeo|cojeando|me\s+(?:cai|golpee|torci|dobl[eo])\b|perdi\s+fuerza|adormecid\w*/.test(t);
    const persistente = /\b(?:hace|desde\s+hace|llevo)\s+(?:\d+|varias|varios|unas|unos|muchas|muchos)\s*(?:semanas|meses|anos?)\b|cada\s+vez\s+(?:peor|mas)|no\s+se\s+me\s+pasa|cronic\w*/.test(t);
    if (persistente) e.dolorPersistente = true;
    if ((e.dolorIntensidad !== undefined && e.dolorIntensidad >= 7) || limitacion) e.dolorSevero = true;
  }

  // --- Confirmación explícita de buena salud ---
  const saysHealthy = /(?:no\s+tengo\s+(?:ninguna?\s+)?(?:enfermedad\w*|patologia\w*|lesion\w*|molestia\w*|condicion\w*|problemas?\s+(?:de\s+salud|medic\w*)|nada)|sin\s+(?:enfermedad\w*|patologia\w*|lesion\w*|molestia\w*|condicion\w*|problemas)|ninguna?\s+(?:enfermedad|lesion|molestia|patologia|condicion)|estoy\s+(?:completamente\s+|totalmente\s+)?(?:san[oa]|saludable|bien\s+de\s+salud|al\s+100)|todo\s+(?:bien|ok)\s+de\s+salud|cero\s+(?:lesiones|problemas)|no\s+me\s+duele\s+nada|salud\s+perfecta|^nada$|^ninguna?$|nada\s+no\s+tengo\s+problemas)/.test(t);
  if (saysHealthy && !banderas.length && !patologias.length && !lesiones.length && !antecedentes.length) {
    e.saludConfirmadaOk = true;
  }
  if (/\b(?:no\s+quiero\s+(?:compartir|decir|dar)\w*|prefiero\s+no\s+(?:decir|compartir|responder)\w*)/.test(t) && !/peso/.test(t)) {
    e.saludNoCompartida = true;
  }

  return e;
}


  /* ==================== classify.mjs ==================== */
/**
 * Inferencia: dado un mensaje, devuelve la intención y su confianza.
 * Funciona igual en Node y en el navegador (solo necesita el JSON del modelo).
 */
function createClassifier(model) {
  const clases = Object.keys(model.clases);

  return function classify(text, { topK = 3 } = {}) {
    const feats = features(text);
    if (!feats.length) return { intent: 'fuera_de_alcance', confianza: 0, alternativas: [] };

    const puntuaciones = clases.map(cls => {
      const c = model.clases[cls];
      let s = c.logPrior;
      for (const f of feats) s += (c.pesos[f] !== undefined ? c.pesos[f] : c.logDefault);
      // Escalado por número de rasgos: sin esto, un mensaje largo acumula cientos de
      // log-probabilidades y el softmax satura a 1.000 siempre, dejando el umbral inútil.
      return { intent: cls, logProb: s / Math.sqrt(Math.max(1, feats.length)) };
    });

    // softmax estable para convertir log-probabilidades en confianza legible
    const max = Math.max(...puntuaciones.map(p => p.logProb));
    let suma = 0;
    for (const p of puntuaciones) { p.exp = Math.exp(p.logProb - max); suma += p.exp; }
    for (const p of puntuaciones) p.confianza = p.exp / suma;
    puntuaciones.sort((a, b) => b.confianza - a.confianza);

    const mejor = puntuaciones[0];
    return {
      intent: mejor.intent,
      confianza: +mejor.confianza.toFixed(4),
      descripcion: model.descripciones[mejor.intent],
      alternativas: puntuaciones.slice(1, topK).map(p => ({ intent: p.intent, confianza: +p.confianza.toFixed(4) }))
    };
  };
}

/**
 * Umbral de decisión: por debajo, el bot NO adivina, pregunta.
 * Es deliberado: un bot que se inventa la intención en temas de salud es peligroso.
 */
const UMBRAL_CONFIANZA = 0.45;


  /* ==================== bot-engine.mjs ==================== */
/**
 * Motor conversacional + Anamnesis + Algoritmo de recomendación de rutinas para Prime OS.
 *
 * 100% JavaScript/ESM puro sin dependencias externas ni acceso a disco.
 * Recibe `model` y `evidencia` por parámetro para funcionar idéntico en Node y en navegador.
 */


/* ----------------------------------------------------------- reglas Prime OS */
const TRAINING_RULES = {
  'Ganar masa muscular': {
    reps: '6-15',
    rir: '1-3',
    rirConservador: '3-4',
    descanso: '1,5-3 min',
    foco: 'Hipertrofia con proximidad controlada al fallo y volumen sostenible',
    cardio: 'Opcional y ligero (caminar o 1-2 sesiones suaves separadas de pesas).'
  },
  'Ganar fuerza general': {
    reps: '4-8',
    rir: '2',
    rirConservador: '3',
    descanso: '2-4 min',
    foco: 'Cargas altas, técnica limpia y movimientos prioritarios al inicio de la sesión',
    cardio: 'Moderado y separado de las sesiones pesadas de pierna.'
  },
  'Bajar grasa': {
    reps: '6-15',
    rir: '2-3',
    rirConservador: '3-4',
    descanso: '1-2,5 min',
    foco: 'Conservar masa muscular y fuerza mientras gestionas la fatiga',
    cardio: 'Contextual: 2-3 sesiones moderadas (caminar rápido, bici o elíptica), preferiblemente en días alternos o después de pesas.'
  },
  'Recomposición corporal': {
    reps: '6-15',
    rir: '1-3',
    rirConservador: '3-4',
    descanso: '1,5-3 min',
    foco: 'Progresar en fuerza e hipertrofia con dosis controlada y recuperación cuidada',
    cardio: 'Moderado (2 sesiones suaves/semana), evitando volúmenes altos pegados a pierna.'
  },
  'Salud general': {
    reps: '8-15',
    rir: '2-4',
    rirConservador: '3-4',
    descanso: '1-2,5 min',
    foco: 'Constancia, fuerza funcional en todos los patrones y cero sobrecargas innecesarias',
    cardio: 'Complementario: caminatas diarias o 2 sesiones aeróbicas suaves.'
  },
  'Volver a entrenar': {
    reps: '8-15',
    rir: '3-4',
    rirConservador: '3-4',
    descanso: '1,5-3 min',
    foco: 'Readaptación progresiva, técnica y recuperar el hábito sin agujetas extremas',
    cardio: 'Suave (caminar 20-30 min) para favorecer la recuperación.'
  }
};
function volumeBandForGoal(objetivo, nivel = 'Intermedio', conservador = false) {
  const base = {
    'Ganar masa muscular': { Principiante: [8, 12], Intermedio: [10, 16], Avanzado: [12, 20] },
    'Ganar fuerza general': { Principiante: [6, 10], Intermedio: [8, 14], Avanzado: [10, 16] },
    'Bajar grasa': { Principiante: [6, 10], Intermedio: [8, 14], Avanzado: [10, 16] },
    'Recomposición corporal': { Principiante: [8, 12], Intermedio: [10, 16], Avanzado: [12, 18] },
    'Salud general': { Principiante: [6, 10], Intermedio: [6, 12], Avanzado: [8, 14] },
    'Volver a entrenar': { Principiante: [6, 8], Intermedio: [6, 10], Avanzado: [8, 12] }
  };
  const goalBands = base[objetivo] || base['Salud general'];
  const [min, max] = goalBands[nivel] || goalBands.Intermedio;
  if (conservador) return [Math.max(4, min - 2), Math.max(8, max - 2)];
  return [min, max];
}
function elegirDistribucion(dias) {
  const d = Math.max(1, Math.min(6, Number(dias) || 3));
  if (d <= 3) {
    return {
      nombre: `Full Body (${d} día${d > 1 ? 's' : ''}/sem)`,
      sesiones: Array.from({ length: d }, (_, i) => `Día ${i + 1} · Full Body ${String.fromCharCode(65 + i)}`)
    };
  }
  if (d === 4) {
    return {
      nombre: 'Upper / Lower (Torso / Pierna · 4 días/sem)',
      sesiones: ['Día 1 · Torso A', 'Día 2 · Pierna A', 'Día 3 · Torso B', 'Día 4 · Pierna B']
    };
  }
  if (d === 5) {
    return {
      nombre: 'Upper / Lower + Full Body (5 días/sem)',
      sesiones: ['Día 1 · Torso A', 'Día 2 · Pierna A', 'Día 3 · Torso B', 'Día 4 · Pierna B', 'Día 5 · Full Body (accesorios y puntos débiles)']
    };
  }
  return {
    nombre: 'Upper / Lower × 3 (6 días/sem)',
    sesiones: ['Día 1 · Torso A', 'Día 2 · Pierna A', 'Día 3 · Torso B', 'Día 4 · Pierna B', 'Día 5 · Torso C', 'Día 6 · Pierna C']
  };
}

/* ------------------------------------- selección de ejercicios adaptada */

function seleccionarEjercicios(lugar = 'Gimnasio', lesiones = [], compacto = false) {
  const enCasa = lugar === 'Casa';
  const tiene = z => lesiones.includes(z);

  const adaptaciones = [];

  // Empuje horizontal / pecho
  let empujeH = enCasa ? 'Flexiones o press con mancuernas en suelo/banco' : 'Press de banca o press en máquina';
  if (tiene('Hombro')) {
    empujeH = enCasa ? 'Press en suelo con mancuernas (agarre neutro, rango cómodo)' : 'Press en máquina convergente con agarre neutro (sin bajar en exceso)';
    adaptaciones.push('Hombro: se evitan press barra pesados y fondos profundos; se prioriza agarre neutro y recorrido sin dolor.');
  } else if (tiene('Codo/muñeca')) {
    empujeH = enCasa ? 'Flexiones sobre mancuernas (muñeca neutra)' : 'Press en máquina con agarre neutro';
    adaptaciones.push('Codo/muñeca: se priorizan agarres neutros y máquinas estables.');
  }

  // Empuje vertical / hombro
  let empujeV = enCasa ? 'Press con mancuernas sentado o elevaciones laterales' : 'Press militar con mancuernas o elevaciones laterales';
  if (tiene('Hombro')) {
    empujeV = enCasa ? 'Elevaciones laterales en plano escapular con mancuerna ligera' : 'Elevaciones laterales en polea/máquina en plano escapular';
  } else if (tiene('Columna cervical')) {
    empujeV = enCasa ? 'Elevaciones laterales sentado con apoyo' : 'Elevaciones laterales en máquina (sin encoger trapecios)';
    adaptaciones.push('Cervical: se evitan cargas axiales incómodas sobre el cuello.');
  }

  // Tirón horizontal / espalda
  let tironH = enCasa ? 'Remo con mancuerna a una mano apoyado en banco' : 'Remo en máquina o remo con barra';
  if (tiene('Columna lumbar')) {
    tironH = enCasa ? 'Remo con mancuerna apoyando pecho en banco inclinado o a una mano con apoyo firme' : 'Remo con pecho apoyado en máquina (sin carga lumbar)';
    adaptaciones.push('Lumbar: se evitan peso muerto convencional y remo libre con barra; se usan apoyos de pecho y máquinas.');
  }

  // Tirón vertical
  let tironV = enCasa ? 'Remo con banda elástica alta o dominadas asistidas' : 'Jalón al pecho o dominadas asistidas';
  if (tiene('Hombro')) {
    tironV = enCasa ? 'Jalón/tirón con banda elástica en agarre neutro' : 'Jalón al pecho con agarre neutro cerrado (sin forzar elevación)';
  }

  // Dominante de rodilla / cuádriceps
  let piernaAnt = enCasa ? 'Sentadilla goblet o zancadas controladas' : 'Sentadilla o prensa de piernas';
  if (tiene('Rodilla')) {
    piernaAnt = enCasa ? 'Sentadilla a cajón alto (rango sin dolor) o puente de glúteo' : 'Prensa de piernas con pies altos en rango cómodo sin dolor';
    adaptaciones.push('Rodilla: se evitan sentadillas profundas libres y zancadas con impacto; rango controlado sin dolor.');
  } else if (tiene('Columna lumbar')) {
    piernaAnt = enCasa ? 'Sentadilla búlgara ligera o goblet controlada' : 'Prensa inclinada (espalda apoyada) o extensión de cuádriceps';
  } else if (tiene('Tobillo')) {
    piernaAnt = enCasa ? 'Sentadilla a cajón con talones ligeramente elevados' : 'Prensa de piernas o extensión de cuádriceps';
    adaptaciones.push('Tobillo: se priorizan ejercicios estables sin impacto ni saltos.');
  }

  // Dominante de cadera / posterior
  let piernaPost = enCasa ? 'Peso muerto rumano con mancuernas o puente de glúteo' : 'Peso muerto rumano o curl femoral';
  if (tiene('Columna lumbar')) {
    piernaPost = enCasa ? 'Puente de glúteo en suelo (controlado, sin hiperextender)' : 'Curl femoral tumbado/sentado + hip thrust controlado';
  } else if (tiene('Cadera')) {
    piernaPost = enCasa ? 'Puente de glúteo en rango cómodo' : 'Curl femoral sentado + abducción suave controlada';
    adaptaciones.push('Cadera: se limita la flexión profunda y se trabaja en rango libre de pinchazo.');
  }

  // Core y brazos
  const core = tiene('Columna lumbar')
    ? 'Dead bug o plancha frontal corta (estabilidad sin flexión lumbar)'
    : 'Plancha frontal o crunch controlado';
  const brazos = tiene('Codo/muñeca')
    ? (enCasa ? 'Curl martillo + extensión con banda (agarre neutro)' : 'Curl martillo con mancuerna + extensión de tríceps en polea con cuerda')
    : (enCasa ? 'Curl de bíceps con mancuernas + extensión de tríceps' : 'Curl de bíceps + extensión de tríceps en polea');

  const torso = compacto
    ? [empujeH, tironH, tironV, empujeV]
    : [empujeH, tironH, empujeV, tironV, brazos];

  const pierna = compacto
    ? [piernaAnt, piernaPost, core]
    : [piernaAnt, piernaPost, enCasa ? 'Elevación de talones de pie' : 'Gemelos en máquina', core];

  const fullBody = compacto
    ? [piernaAnt, empujeH, tironH, piernaPost]
    : [piernaAnt, empujeH, tironH, piernaPost, empujeV, core];

  return { torso, pierna, fullBody, adaptaciones };
}

/* ------------------------------------------- orientación médica prudente */

const HIGH_RISK_PATOLOGIAS = new Set([
  'Enfermedad cardiovascular',
  'Enfermedad renal',
  'Cirugía reciente',
  'Embarazo/postparto',
  'Medicación cardíaca/presión'
]);

const GUIA_PATOLOGIA = {
  'Hipertensión': 'Evita aguantar la respiración bajo carga (maniobra de Valsalva) y esfuerzos máximos; respira de forma fluida, trabaja con RIR 3-4 y controla tu tensión según indique tu médico.',
  'Diabetes': 'Vigila tu glucemia antes y después de entrenar, ten a mano una fuente de carbohidrato rápido y evita entrenar en ayunas prolongadas sin supervisión médica.',
  'Resistencia a la insulina': 'El entrenamiento de fuerza suele ser muy beneficioso, pero comienza de forma progresiva (RIR 3-4) y coordínalo con tu seguimiento médico.',
  'Colesterol/triglicéridos altos': 'Combinar fuerza progresiva con actividad aeróbica suave es positivo; progresa de forma gradual y mantén controles médicos.',
  'Enfermedad cardiovascular': 'Requiere evaluación y autorización médica previa antes de iniciar o intensificar el entrenamiento de fuerza.',
  'Enfermedad renal': 'Requiere visto bueno de tu nefrólogo/médico para definir intensidad segura y recuperación.',
  'Asma/EPOC': 'Haz calentamiento gradual de 8-10 min, controla la respiración y ten siempre a mano tu medicación de rescate si la usas.',
  'Embarazo/postparto': 'Requiere autorización obstétrica/médica y adaptación específica (evitar apnea, impactos y cargas que generen presión abdominal o pélvica molesta).',
  'Hipotiroidismo': 'Ajusta el volumen a tu energía real del día (autorregulación) y mantén tu control endocrinológico al día.',
  'Hernia discal': 'Evita compresión axial pesada y flexión lumbar bajo carga; prioriza máquinas con apoyo de pecho/espalda, técnica impecable y coordinación con fisioterapeuta/médico.',
  'Cirugía reciente': 'Necesitas el alta médica/fisioterapéutica específica antes de cargar la zona operada o retomar esfuerzos.',
  'Medicación cardíaca/presión': 'Algunos fármacos (como betabloqueantes) alteran la respuesta de la frecuencia cardíaca y la presión; confirma con tu médico los límites seguros y usa RIR 3-4.'
};

/* -------------------------------------------------- creador del motor bot */

const ETIQUETAS_INTENT = {
  crear_rutina: 'armar una rutina personalizada',
  cuantas_series: 'cuántas series semanales hacer',
  descanso: 'cuánto descansar entre series',
  rir_esfuerzo: 'RIR, RPE y cercanía al fallo',
  progresion: 'cómo progresar o salir de un estancamiento',
  ejercicio_alternativa: 'reemplazar o cambiar un ejercicio',
  dolor_lesion: 'una molestia o lesión articular',
  condicion_medica: 'una condición médica o medicación',
  cardio: 'cómo combinar cardio y pesas',
  orden_ejercicios: 'el orden de los ejercicios en la sesión',
  distribucion_split: 'Full Body vs Torso/Pierna vs Split',
  periodizacion: 'periodización, descarga y las 6 semanas',
  cargas_reps: 'rango de repeticiones y cuánto peso usar',
  evidencia: 'las fuentes científicas de Prime OS',
  uso_app: 'cómo usar las vistas y funciones de Prime OS',
  nutricion: 'nutrición o suplementos'
};

const RESUMEN_SIMPLE = {
  cuantas_series: 'En palabras simples: empieza con <strong>8-12 series por músculo a la semana</strong> (o 6-10 si estás empezando). Hacer más de 20 casi no da músculo extra y te cansa más.',
  rir_esfuerzo: 'En palabras simples: <strong>RIR 2</strong> significa parar cuando sientes que podrías hacer 2 repeticiones más con buena técnica. No hace falta llegar al fallo extremo en cada serie.',
  descanso: 'En palabras simples: descansa <strong>1,5 a 3 minutos</strong> entre series (algo más en ejercicios pesados como sentadilla o press banca) para rendir bien en la siguiente serie.',
  cargas_reps: 'En palabras simples: si buscas <strong>fuerza</strong> usa pesos más altos (4-8 reps); si buscas <strong>músculo</strong> sirve casi cualquier rango entre 6 y 15 reps si te esfuerzas cerca del fallo.',
  progresion: 'En palabras simples: anota tus pesos y reps. Primero suma 1-2 reps dentro de tu rango; cuando llegues al tope en todas las series con el RIR objetivo, sube un poquito el peso y vuelve al inicio del rango. Solo se agrega una serie si un músculo lleva 2 sesiones sin mejorar.',
  periodizacion: 'En palabras simples: las 6 semanas cambian a propósito para que primero domines la técnica, luego subas el estímulo y al final recuperes fatiga en vez de repetir siempre lo mismo.',
  cardio: 'En palabras simples: puedes hacer cardio y pesas sin perder músculo; solo procura hacer el cardio en otro momento del día, en días alternos o después de las pesas, sin pasarte de volumen.',
  distribucion_split: 'En palabras simples: elige según tus días libres. 1-3 días → cuerpo completo (Full Body); 4 días → Torso/Pierna. Lo importante es cumplir tus series semanales.',
  orden_ejercicios: 'En palabras simples: haz primero el ejercicio que más te importa o que usa más músculos (como sentadilla, press o remo) porque ahí tienes más energía.',
  uso_app: 'En palabras simples: rellena el <strong>Formulario</strong>, crea tu plan en <strong>Crear rutina</strong>, anota tus pesos en <strong>Registrar</strong> y guarda tu copia en <strong>Ajustes → Backup JSON</strong>.'
};

function pareceTextoSinSentido(tNorm) {
  if (!tNorm || tNorm.length <= 1) return true;
  const words = tNorm.split(' ').filter(Boolean);
  if (words.length === 1) {
    const w = words[0];
    // Palabras sin vocales o repetición de letras tipo "mmm", "hhh", "asdfghjkl"
    if (!/[aeiou]/.test(w)) return true;
    if (/^(.)\1+$/.test(w)) return true;
    if (/^[bcdfghjklmnpqrstvwxyz]{4,}/.test(w) || /[bcdfghjklmnpqrstvwxyz]{5,}/.test(w)) return true;
    if (/^(?:eh+|em+|hm+|mmm+|uff+|ja+|je+|no+|nada|eso|esto|ahi)$/.test(w)) return true;
  }
  return false;
}
function createBot({ model, evidencia, bridge = null }) {
  if (!model || !model.clases) throw new Error('createBot requiere un modelo entrenado válido.');

  /** El mensaje aportó algún dato útil para armar la rutina. */
  function aportaDato(e) {
    return Boolean(e.edad || e.edadNino || e.pesoKg || e.alturaM || e.dias || e.minutosSesion || e.objetivo || e.lugar || e.nivel ||
      (e.equipo && e.equipo.length) || e.prioridades || e.saludConfirmadaOk);
  }
  const classify = createClassifier(model);
  const fuentesList = (evidencia && evidencia.fuentes) ? evidencia.fuentes : [];
  const evMap = Object.fromEntries(fuentesList.map(f => [f.key, f]));

  function crearPerfilVacio() {
    return {
      sinRespuestaSeguidas: 0,
      alarmaActiva: null,
      notaPendiente: null,
      edadMenorDeclarada: null,
      consultaPendiente: null,
      edad: null,
      pesoKg: null,
      pesoOmitido: false,
      alturaM: null,
      nivel: null,
      dias: null,
      minutosSesion: null,
      lugar: null,
      objetivo: null,
      patologias: [],
      lesiones: [],
      cribadoSaludHecho: false,
      flujoActivo: null,
      esperandoDato: null,
      rutinaGenerada: false,
      esperandoConfirmacion: null,
      ultimaIntencion: null,
      esperandoAclaracion: null,
      ultimaEvidencia: [],
      edadNino: null,
      experienciaMeses: null,
      equipo: null,
      prioridades: null,
      adultoResponsable: false,
      autorizacionMedica: false,
      antecedentes: [],
      sintomasNegados: [],
      dolorIntensidad: null,
      dolorSevero: null,
      saludNoCompartida: false,
      propuestas: null,
      propuestaVista: null,
      esperandoInsercion: null,
      rutinaInsertada: null,
      menuActual: []
    };
  }

  /** Analiza en modo solo lectura el estado real guardado por Prime OS (`prime_os_publico_v2_0`). */
  function analizarPrimeState(primeState) {
    if (!primeState || typeof primeState !== 'object') return null;
    const routine = primeState.routine;
    if (!routine || typeof routine !== 'object') return null;
    const weekKeys = Object.keys(routine);
    if (!weekKeys.length) return null;

    let weekKey = (primeState.selectedWeek && routine[primeState.selectedWeek]) ? primeState.selectedWeek : weekKeys[0];
    let weekObj = routine[weekKey];
    if (!weekObj || typeof weekObj !== 'object' || !Object.keys(weekObj).length) {
      const nonEmpty = weekKeys.find(k => routine[k] && typeof routine[k] === 'object' && Object.keys(routine[k]).length);
      if (!nonEmpty) return null;
      weekKey = nonEmpty;
      weekObj = routine[weekKey];
    }

    const seriesPorGrupo = {};
    const ejerciciosPorGrupo = {};
    const diasActivos = [];
    let totalSeries = 0;
    let totalEjercicios = 0;

    for (const [dia, dayData] of Object.entries(weekObj)) {
      const exs = dayData && Array.isArray(dayData.exercises) ? dayData.exercises : [];
      if (!exs.length) continue;
      diasActivos.push(dia);
      for (const ex of exs) {
        const sets = Math.max(0, Number(ex && ex.sets) || 0);
        const grupo = (ex && ex.group) ? String(ex.group) : 'Otros';
        const nombre = (ex && ex.name) ? String(ex.name) : '';
        seriesPorGrupo[grupo] = (seriesPorGrupo[grupo] || 0) + sets;
        if (!ejerciciosPorGrupo[grupo]) ejerciciosPorGrupo[grupo] = [];
        if (nombre && !ejerciciosPorGrupo[grupo].includes(nombre)) ejerciciosPorGrupo[grupo].push(nombre);
        totalSeries += sets;
        totalEjercicios += 1;
      }
    }

    if (!totalEjercicios) return null;
    const meta = (primeState.planMeta && typeof primeState.planMeta === 'object') ? primeState.planMeta : {};
    return {
      weekKey,
      diasActivos,
      totalDias: diasActivos.length,
      totalEjercicios,
      totalSeries,
      seriesPorGrupo,
      ejerciciosPorGrupo,
      goal: meta.goal || (primeState.profile && primeState.profile.goal) || null,
      level: meta.level || (primeState.profile && primeState.profile.level) || null,
      distributionLabel: meta.distributionLabel || meta.distribution || null
    };
  }

  /** Informe de cumplimiento por músculo y región, calculado por el motor de Prime OS sobre la semana guardada. */
  /* -------- 1RM estimado (Epley: peso + peso × reps × 0,03) y próxima carga -------- */
  function epleyBot(w, r) {
    const motor = (typeof globalThis !== 'undefined' && globalThis.PrimeBiomechanicsV2) || null;
    if (motor && typeof motor.epley1RMV2 === 'function') return motor.epley1RMV2(w, r);
    if (!(w > 0) || !(r > 0) || r > 30) return null;
    return w + w * r * 0.03;
  }
  const fmtKg = (n) => String(Math.round(n * 10) / 10).replace('.', ',');
  function detectar1RM(raw) {
    const t = normalize(String(raw || '').replace(/[×*]/g, ' x '));
    const pideRM = /\b(?:1\s?rm|rm|repeticion\s+maxima|maximo\s+teorico|peso\s+maximo|e1rm|epley)\b/.test(t);
    let m = t.match(/(\d{1,3}(?:\.\d{1,2})?)\s*(kg|kilos?)?\s*(?:x|por|a|con|de|y)\s*(\d{1,2})\s*(reps?|repeticiones|veces)?\b/);
    let w, r, conKg, conReps;
    if (m) { w = Number(m[1]); r = Number(m[3]); conKg = Boolean(m[2]); conReps = Boolean(m[4]); }
    else {
      m = t.match(/(\d{1,2})\s*(?:reps?|repeticiones|veces)\s*(?:con|de|a)?\s*(\d{1,3}(?:\.\d{1,2})?)\s*(kg|kilos?)/);
      if (!m) return null;
      r = Number(m[1]); w = Number(m[2]); conKg = true; conReps = true;
    }
    if (!(w > 0) || !(r >= 1) || r > 30) return null;
    // "3x10" o "4 por 12" son series × reps: solo se trata como peso × reps si hay kg, decimales, un peso ≥ 20 o se pide el 1RM.
    if (!(pideRM || conKg || (w >= 20 && (conReps || /\bx\b/.test(t))) || /\./.test(String(m[1])))) return null;
    if (/\bseries?\b/.test(t) && !pideRM && !conKg) return null;
    return { w, r };
  }
  function respuesta1RM(d) {
    const rm = epleyBot(d.w, d.r);
    if (!rm) return null;
    const tabla = [90, 85, 80, 75, 70].map(p => {
      const kg = Math.round(rm * p / 100 * 2) / 2;
      const reps = Math.max(1, Math.round((100 / p - 1) / 0.03));
      return `${p} % → <strong>${fmtKg(kg)} kg</strong> (~${reps} reps)`;
    }).join('<br>');
    const nota = d.r > 12
      ? '<br><em>Con más de 12 repeticiones la estimación pierde precisión; úsala como referencia.</em>'
      : (d.r === 1 ? '<br><em>Con 1 repetición la fórmula suma un 3 %; tu máximo real es el peso que levantaste.</em>' : '');
    return {
      intent: 'calcular_1rm', confianza: 1, alerta: false, fuente: '',
      texto: `Con <strong>${fmtKg(d.w)} kg × ${d.r} reps</strong> tu <strong>1RM estimado es ${fmtKg(rm)} kg</strong>.<br><small>Fórmula de Epley que usa Prime OS: peso + peso × reps × 0,03 = ${fmtKg(d.w)} + ${fmtKg(d.w)} × ${d.r} × 0,03.</small><br><br>${tabla}${nota}<br><br>La calculadora y los gráficos de 1RM están en <strong>Progreso</strong>.`,
      sugerencias: ['¿Qué peso uso la próxima vez?', '¿Cómo progreso?', '¿Dónde veo mi progreso?']
    };
  }
  function proximaCargaPrime(primeState, tNorm) {
    const motor = (typeof globalThis !== 'undefined' && globalThis.PrimeBiomechanicsV2) || null;
    if (!primeState || !motor || typeof motor.suggestNextDoseV2 !== 'function') return null;
    const meta = (primeState.planMeta && typeof primeState.planMeta === 'object') ? primeState.planMeta : {};
    const all = Array.isArray(primeState.sessions) ? primeState.sessions : [];
    const block = meta.blockId ? all.filter(s => s && (s.blockId ? s.blockId === meta.blockId : Boolean(meta.adoptLegacySessions))) : all.filter(Boolean);
    const routine = primeState.routine || {};
    const weekKey = (primeState.selectedWeek && routine[primeState.selectedWeek]) ? primeState.selectedWeek : Object.keys(routine)[0];
    const weekObj = routine[weekKey] || {};
    const planEx = [];
    Object.values(weekObj).forEach(d => { if (d && !d.isRestDay && Array.isArray(d.exercises)) d.exercises.forEach(e => { if (e && e.name && !planEx.some(x => x.name === e.name)) planEx.push(e); }); });
    const exposiciones = (name) => block.slice().sort((a, b) => String(b.performedDate || '').localeCompare(String(a.performedDate || '')) || (Number(b.id) || 0) - (Number(a.id) || 0))
      .flatMap(s => (s.exercises || []).filter(e => e && e.name === name).map(e => ({ date: s.performedDate || '', sets: e.sets || [] })));
    const nombrados = planEx.filter(e => {
      const n = normalize(e.name).split(' ').filter(w => w.length > 3);
      return n.length && n.filter(w => tNorm.includes(w)).length >= Math.min(2, n.length);
    });
    const deload = /reduccion de fatiga|descarga/i.test(String((Object.values(weekObj).find(d => d && d.exercises && d.exercises[0]) || {}).exercises?.[0]?.phase || ''));
    const candidatos = (nombrados.length ? nombrados : planEx.filter(e => exposiciones(e.name).length)).slice(0, 4);
    if (!candidatos.length) return { vacio: true, weekKey };
    const lineas = candidatos.map(e => {
      const d = motor.suggestNextDoseV2(exposiciones(e.name), e, { deload });
      const carga = d.status === 'pendiente' ? 'sin datos aún' : (d.weight ? `${fmtKg(d.weight)} kg × ${d.status === 'sumar_reps' ? d.reps + '–' + d.repsRange[1] : d.repsRange[0] + '–' + d.repsRange[1]}` : `${d.reps}–${d.repsRange[1]} reps`);
      return `• <strong>${e.name}:</strong> ${carga} · ${d.sets} series · RIR ${e.targetRir || d.rir.join('–')}<br><small>${d.reason}</small>`;
    });
    return { texto: lineas.join('<br>'), weekKey };
  }

  function informeCoberturaPrime(primeState) {
    const motor = (typeof globalThis !== 'undefined' && globalThis.PrimeBiomechanicsV2) || null;
    if (!motor || typeof motor.buildCoverageReportV2 !== 'function') return null;
    const resumen = analizarPrimeState(primeState);
    if (!resumen) return null;
    const weekObj = primeState.routine[resumen.weekKey] || {};
    const plan = Object.entries(weekObj)
      .filter(([, d]) => d && !d.isRestDay && Array.isArray(d.exercises) && d.exercises.length)
      .map(([k, d]) => ({ title: d.title || k, exercises: d.exercises }));
    if (!plan.length) return null;
    const meta = (primeState.planMeta && typeof primeState.planMeta === 'object') ? primeState.planMeta : {};
    const weekIndex = Math.max(0, Number(String(resumen.weekKey).match(/\d+/)?.[0] || 1) - 1);
    try {
      const rep = motor.buildCoverageReportV2(plan, { goal: meta.goal || 'Salud general', level: meta.level || 'Intermedio', weekIndex, focus: meta.focus || 'general', profile: primeState.profile || {} });
      return { ...rep, weekKey: resumen.weekKey };
    } catch (_e) { return null; }
  }

  function buscarSeriesMusculoEnPrime(resumen, musculoLabel) {
    if (!resumen || !musculoLabel) return null;
    const mapa = {
      'Pecho': ['Pecho'],
      'Espalda': ['Espalda'],
      'Pierna anterior / cuádriceps': ['Pierna anterior'],
      'Pierna posterior / glúteo': ['Pierna posterior/glúteo'],
      'Pierna': ['Pierna anterior', 'Pierna posterior/glúteo'],
      'Hombro': ['Hombro'],
      'Bíceps': ['Bíceps'],
      'Tríceps': ['Tríceps'],
      'Gemelos': ['Gemelos'],
      'Abdomen': ['Abdomen']
    };
    const grupos = mapa[musculoLabel] || [musculoLabel];
    let series = 0;
    const ejercicios = [];
    for (const g of grupos) {
      series += resumen.seriesPorGrupo[g] || 0;
      if (resumen.ejerciciosPorGrupo[g]) {
        for (const n of resumen.ejerciciosPorGrupo[g]) {
          if (!ejercicios.includes(n)) ejercicios.push(n);
        }
      }
    }
    return { series, ejercicios, grupos };
  }

  let perfil = crearPerfilVacio();

  function mergeUnique(arr, items) {
    if (!items || !items.length) return [];
    const added = [];
    for (const item of items) {
      if (!arr.includes(item)) {
        arr.push(item);
        added.push(item);
      }
    }
    return added;
  }

  /** Formatea citas de fuentes reales, añadiendo aviso si alguna tiene verificado:false. */
  function formatCitas(keys) {
    const valid = keys.filter(k => evMap[k]);
    if (!valid.length) return '';
    perfil.ultimaEvidencia = valid;
    const partes = valid.map(k => {
      const f = evMap[k];
      const id = /^PMC/i.test(String(f.pmid)) ? `PMCID ${f.pmid}` : `PMID ${f.pmid}`;
      return `${f.key} (${id})`;
    });
    const noVerificadas = valid.filter(k => evMap[k].verificado === false);
    let txt = `Evidencia aplicada: ${partes.join(' · ')}.`;
    if (noVerificadas.length) {
      txt += ` Nota de honestidad: ${noVerificadas.join(', ')} es fuente de 2026 pendiente de contrastar a texto completo.`;
    }
    return txt;
  }

  function matizDe(key) {
    const f = evMap[key];
    return f && f.queNoDice ? ` <em>Matiz:</em> ${f.queNoDice}` : '';
  }

  /* ------------------------------------------- menús y preguntas precargadas */
  const MENU_PRINCIPAL = [
    'Crear mi rutina paso a paso',
    'Revisar mi rutina actual',
    'Dudas de entrenamiento',
    'Tengo una molestia o condición de salud',
    'Cómo usar Prime OS',
    'Ver la evidencia científica',
    'Hablar con Martin por WhatsApp'
  ];
  const SUBMENUS = {
    dudas: {
      titulo: 'Dudas de entrenamiento',
      texto: 'Estas son las preguntas más frecuentes. Toca una o escribe su número:',
      opciones: ['¿Cuántas series hago por músculo?', '¿Cuánto descanso entre series?', '¿Qué es el RIR?', '¿Cuántas repeticiones y qué peso uso?', '¿Cómo progreso si me estanco?', '¿Puedo hacer cardio y pesas?', '¿En qué orden hago los ejercicios?', '¿Full Body o Torso/Pierna?', '¿Por qué bloques de 6 semanas?']
    },
    salud: {
      titulo: 'Molestias y condiciones de salud',
      texto: 'Elige lo que más se parece a tu caso. No reemplazo una evaluación profesional, pero te oriento y adapto la rutina cuando es seguro hacerlo:',
      opciones: ['Me duele el hombro', 'Me duele la rodilla', 'Me duele la espalda baja', 'Tengo hipertensión', 'Tengo diabetes', 'Tengo asma', 'Estoy embarazada', 'Tuve un problema al corazón']
    },
    app: {
      titulo: 'Cómo usar Prime OS',
      texto: '¿Qué parte de Prime OS quieres conocer?',
      opciones: ['¿Para qué sirve el formulario inicial?', '¿Cómo creo una rutina?', '¿Cómo registro mi entreno?', '¿Dónde veo mi progreso?', '¿Cómo hago backup JSON?', '¿Cómo exporto a Excel o Word?', '¿Cómo importo una rutina?', '¿Cómo contacto a Martin?']
    },
    evidencia: {
      titulo: 'Evidencia científica',
      texto: 'Prime OS usa 56 fuentes verificadas en PubMed/PMC. ¿Sobre qué tema quieres ver la evidencia?',
      opciones: ['¿Qué fuentes usa Prime OS?', 'Evidencia sobre volumen semanal', 'Evidencia sobre RIR y fallo', 'Evidencia sobre descanso entre series', 'Evidencia sobre Full Body vs Split', 'Evidencia sobre selección de ejercicios', 'Evidencia sobre cardio y pesas', 'Evidencia sobre periodización']
    }
  };
  const PREGUNTA_INTENT = {
    crear_rutina: 'Crear mi rutina paso a paso',
    cuantas_series: '¿Cuántas series hago por músculo?',
    descanso: '¿Cuánto descanso entre series?',
    rir_esfuerzo: '¿Qué es el RIR?',
    progresion: '¿Cómo progreso si me estanco?',
    ejercicio_alternativa: 'Alternativa a un ejercicio',
    dolor_lesion: 'Tengo una molestia o lesión',
    condicion_medica: 'Tengo una condición médica',
    cardio: '¿Puedo hacer cardio y pesas?',
    orden_ejercicios: '¿En qué orden hago los ejercicios?',
    distribucion_split: '¿Full Body o Torso/Pierna?',
    periodizacion: '¿Por qué bloques de 6 semanas?',
    cargas_reps: '¿Cuántas repeticiones y qué peso uso?',
    evidencia: '¿Qué fuentes usa Prime OS?',
    uso_app: 'Cómo usar Prime OS',
    nutricion: 'Nutrición y suplementos'
  };

  /* Mismas distribuciones que ofrece el motor de Prime OS (DISTRIBUTION_POLICIES en app.js). */
  const DIST_POLICIES = {
    1: [{ value: 'full-body-1', label: 'Full Body', sessions: ['Full Body A'] }],
    2: [
      { value: 'full-body-2', label: 'Full Body A + Full Body B', sessions: ['Full Body A', 'Full Body B'] },
      { value: 'upper-lower', label: 'Torso + Pierna', sessions: ['Upper Focus', 'Lower Focus'] }
    ],
    3: [
      { value: 'full-body-3', label: 'Full Body ×3', sessions: ['Full Body A', 'Full Body B', 'Full Body C'] },
      { value: 'upper-lower-full', label: 'Upper + Lower + Full Body', sessions: ['Upper A', 'Lower A', 'Full Body C'] }
    ],
    4: [
      { value: 'upper-lower-4', label: 'Upper A + Lower A + Upper B + Lower B', sessions: ['Upper A', 'Lower A', 'Upper B', 'Lower B'] },
      { value: 'full-body-4', label: 'Full Body ×4', sessions: ['Full Body A', 'Full Body B', 'Full Body C', 'Full Body A'] }
    ],
    5: [
      { value: 'upper-lower-2-full', label: 'Upper A + Lower A + Upper B + Lower B + Full Body', sessions: ['Upper A', 'Lower A', 'Upper B', 'Lower B', 'Full Body C'] },
      { value: 'upper-lower-3-2', label: 'Upper/Lower/Upper/Lower/Upper', sessions: ['Upper A', 'Lower A', 'Upper B', 'Lower B', 'Upper C'] }
    ],
    6: [{ value: 'upper-lower-3', label: 'Upper/Lower ×3', sessions: ['Upper A', 'Lower A', 'Upper B', 'Lower B', 'Upper C', 'Lower C'] }]
  };
  const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const AGENDA_DEFECTO = { 1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };

  function tiempoApp(min) {
    const m = Number(min) || 60;
    if (m <= 35) return '30 min';
    if (m <= 60) return '45-60 min';
    if (m <= 75) return '60-75 min';
    return '75-90 min';
  }

  /** Énfasis único que admite el motor de Prime OS, a partir de las prioridades del usuario. */
  function focusDesdePrioridades(prioridades) {
    const p = prioridades || [];
    if (!p.length) return 'general';
    const tiene = x => p.includes(x);
    if ((tiene('Glúteos') || tiene('Pierna posterior / glúteo')) && (tiene('Pierna') || tiene('Pierna anterior / cuádriceps'))) return 'pierna-completa';
    const mapa = {
      'Glúteos': 'pierna-posterior', 'Pierna posterior / glúteo': 'pierna-posterior', 'Pierna anterior / cuádriceps': 'pierna-anterior',
      'Pierna': 'pierna-completa', 'Pecho': 'pecho', 'Espalda': 'espalda', 'Hombro': 'brazos', 'Bíceps': 'brazos', 'Tríceps': 'brazos',
      'Brazos': 'brazos', 'Abdomen': 'abs'
    };
    for (const x of p) if (mapa[x]) return mapa[x];
    return 'general';
  }
  const FOCUS_LABEL = { general: 'equilibrado', 'pierna-completa': 'pierna completa', 'pierna-posterior': 'pierna posterior / glúteo', 'pierna-anterior': 'cuádriceps', pecho: 'pecho', espalda: 'espalda', brazos: 'brazos y hombro', abs: 'abdomen' };

  function esConservador() {
    return perfil.patologias.length > 0 || perfil.lesiones.length > 0 || perfil.antecedentes.length > 0 || perfil.saludNoCompartida ||
      (perfil.edad && perfil.edad >= 60) || perfil.nivel === 'Principiante';
  }

  /* ---------------------------------------------------- pasos del flujo guiado */
  function pasoPendiente() {
    if (!perfil.objetivo) return 'objetivo';
    if (!perfil.dias) return 'dias';
    if (!perfil.minutosSesion) return 'tiempo';
    if (!perfil.lugar) return 'lugar';
    if ((perfil.lugar === 'Casa' || perfil.lugar === 'Mixto') && !(perfil.equipo && perfil.equipo.length)) return 'equipo';
    if (!perfil.nivel) return 'nivel';
    if (!perfil.prioridades) return 'prioridad';
    if (!perfil.edad || (!perfil.pesoKg && !perfil.pesoOmitido)) return 'edad_peso';
    if (perfil.edad < 18 && !perfil.adultoResponsable) return 'adulto_responsable';
    if (!perfil.cribadoSaludHecho) return 'salud';
    return null;
  }
  function progresoPasos() {
    const lista = ['objetivo', 'dias', 'tiempo', 'lugar'];
    if (perfil.lugar === 'Casa' || perfil.lugar === 'Mixto') lista.push('equipo');
    lista.push('nivel', 'prioridad', 'edad_peso');
    if (perfil.edad && perfil.edad < 18) lista.push('adulto_responsable');
    lista.push('salud');
    const actual = pasoPendiente();
    const idx = Math.max(0, lista.indexOf(actual));
    return `<small>Paso ${idx + 1} de ${lista.length}</small><br>`;
  }

  const PREGUNTAS_PASO = {
    objetivo: () => ({
      texto: '¡Vamos a armar tu rutina! Te haré preguntas cortas; puedes tocar una opción, escribir su número o contármelo con tus palabras.<br><br>¿Cuál es tu <strong>objetivo principal</strong>?',
      sugerencias: ['Ganar masa muscular', 'Ganar fuerza', 'Bajar grasa', 'Recomposición corporal', 'Salud general', 'Volver a entrenar', 'No sé, recomiéndame']
    }),
    dias: () => ({
      texto: `Objetivo: <strong>${perfil.objetivo}</strong>. ¿Cuántos <strong>días a la semana</strong> puedes entrenar de forma realista?`,
      sugerencias: ['2 días', '3 días', '4 días', '5 días', '6 días', '1 día', 'No sé, recomiéndame']
    }),
    tiempo: () => ({
      texto: `<strong>${perfil.dias} día${perfil.dias > 1 ? 's' : ''}/semana</strong>. ¿Cuánto <strong>tiempo por sesión</strong> tienes? (define cuántos ejercicios caben en cada día)`,
      sugerencias: ['30 min', '45-60 min', '60-75 min', '75-90 min', 'No sé, recomiéndame']
    }),
    lugar: () => ({
      texto: '¿Dónde vas a entrenar?',
      sugerencias: ['Gimnasio', 'Casa', 'Mixto (casa y gimnasio)']
    }),
    equipo: () => ({
      texto: `Entrenas en <strong>${perfil.lugar === 'Mixto' ? 'casa y gimnasio' : 'casa'}</strong>. ¿Qué <strong>equipamiento</strong> tienes en casa? Puedes escribir varios (ej: "mancuernas, banco y bandas").`,
      sugerencias: ['Solo peso corporal', 'Mancuernas', 'Mancuernas y banco', 'Bandas elásticas', 'Barra y discos', 'Mancuernas, banco y barra de dominadas']
    }),
    nivel: () => ({
      texto: '¿Cuánta <strong>experiencia</strong> tienes entrenando fuerza de forma constante? (también puedes escribir, por ejemplo, "entreno hace 5 años")',
      sugerencias: ['Principiante (menos de 1 año)', 'Intermedio (1 a 3 años)', 'Avanzado (más de 3 años)', 'No sé, recomiéndame']
    }),
    prioridad: () => ({
      texto: '¿Quieres <strong>priorizar</strong> algún grupo muscular? Lo pondré antes en la sesión y con más volumen dentro de lo que permite la evidencia.',
      sugerencias: ['Sin prioridad (equilibrado)', 'Glúteos y piernas', 'Pecho', 'Espalda', 'Hombros y brazos', 'Abdomen']
    }),
    edad_peso: () => {
      if (!perfil.edad && !perfil.pesoKg && !perfil.pesoOmitido) {
        return { texto: '¿Qué <strong>edad</strong> tienes y cuánto <strong>pesas</strong> aproximadamente? (ej: 30 años, 75 kg)', sugerencias: ['Prefiero no decir peso'] };
      }
      if (!perfil.edad) return { texto: '¿Qué <strong>edad</strong> tienes? (ej: 30 años)', sugerencias: [] };
      return { texto: `Edad: ${perfil.edad} años. ¿Cuánto <strong>pesas</strong> aproximadamente? (ej: 75 kg)`, sugerencias: ['Prefiero no decir peso'] };
    },
    adulto_responsable: () => ({
      texto: `Tienes <strong>${perfil.edad} años</strong>. En menores de edad no uso los parámetros pensados para adultos: las 56 fuentes de Prime OS estudian adultos (por ejemplo, el Position Stand del ACSM 2026 incluye solo personas de 18 años o más).<br><br>¿Un <strong>adulto responsable</strong> (madre, padre o tutor) está al tanto y vas a entrenar con <strong>supervisión</strong> de un profesional o adulto con experiencia?`,
      sugerencias: ['Sí, un adulto está al tanto y tendré supervisión', 'No todavía']
    }),
    salud: () => ({
      texto: 'Último paso antes de proponerte rutinas: ¿tienes alguna <strong>enfermedad, medicación o lesión</strong> que deba tener en cuenta? Puedes responder con tus palabras (ej: "estoy sano", "me molesta un poco el hombro", "tengo hipertensión controlada").',
      sugerencias: ['Sin enfermedades ni lesiones', 'Me molesta un poco el hombro', 'Me molesta un poco la rodilla', 'Me molesta la espalda baja', 'Tengo una condición médica', 'Prefiero no compartirlo']
    })
  };

  /** Si hay una razón de seguridad para NO entregar un plan, devuelve la respuesta; si no, null. */
  function bloqueoSeguridad() {
    if (perfil.alarmaActiva && !perfil.autorizacionMedica) {
      return {
        texto: `⚠️ Hace un rato me contaste <strong>${perfil.alarmaActiva}</strong>. Aunque ahora te sientas bien, <strong>no te voy a entregar una rutina</strong> hasta que un médico te evalúe: esos síntomas durante el esfuerzo pueden ser serios y no se descartan por chat.<br><br>Cuando tengas la evaluación, escríbeme <em>"mi médico me autorizó"</em> y seguimos. Si el síntoma vuelve, busca urgencias (131).`,
        fuente: formatCitas(['screening2015']),
        sugerencias: ['Mi médico me autorizó a entrenar', WHATSAPP_ETIQUETA, 'Menú principal'],
        alerta: true
      };
    }
    if (perfil.patologias.includes('Embarazo/postparto') || perfil.patologias.includes('Diástasis o suelo pélvico')) {
      const emb = perfil.patologias.includes('Embarazo/postparto');
      const autorizada = perfil.autorizacionMedica
        ? 'Qué bueno que tu matrona/médico te autorizó 🙌. Aun así, <strong>no inserto una rutina estándar</strong>: las 56 fuentes de Prime OS estudian adultos sanos y no incluyen programas para esta etapa, así que la adaptación la debe hacer un profesional.<br><br>'
        : '';
      return {
        texto: `${emb ? '🤰' : '🩺'} ${autorizada}${emb
          ? 'En embarazo o posparto lo seguro es un plan adaptado por tu matrona/obstetra y, si corresponde, un kinesiólogo de suelo pélvico.'
          : 'Con diástasis o síntomas de suelo pélvico (escapes de orina, peso o presión en la zona) lo recomendable es una evaluación con kinesiólogo/a de suelo pélvico antes de cargar el abdomen.'}<br>Orientación general mientras tanto (no reemplaza esa evaluación):<br>• Evita aguantar la respiración al hacer fuerza y los ejercicios que te generen presión, abombamiento del abdomen, escapes o dolor.<br>• Prefiere esfuerzos moderados: deberías poder hablar mientras entrenas.<br>• ${emb ? '<strong>Detente y consulta de inmediato</strong> si hay sangrado, pérdida de líquido, contracciones, mareo, dolor de pecho, dolor de cabeza intenso o falta de aire.' : 'Si los síntomas aumentan al entrenar, baja la carga y consulta.'}<br><br>Si quieres un plan supervisado a tu medida, Martin lo puede preparar.`,
        sugerencias: [WHATSAPP_ETIQUETA, 'Dudas de entrenamiento', 'Menú principal'],
        alerta: true
      };
    }
    if (perfil.autorizacionMedica) return null;
    const altoRiesgo = perfil.patologias.filter(p => HIGH_RISK_PATOLOGIAS.has(p));
    if (altoRiesgo.length || perfil.antecedentes.length) {
      const motivos = [...altoRiesgo, ...perfil.antecedentes.map(a => `antecedente de ${a.toLowerCase()}`)];
      return {
        texto: `🩺 Antes de entregarte una rutina necesito que tengas <strong>evaluación y autorización médica</strong> por: <strong>${motivos.join(', ')}</strong>. No es un trámite: con estas condiciones la intensidad segura la define tu médico (ACSM recomienda este cribado previo).<br><br>Cuando tengas el visto bueno, escríbeme <em>"mi médico me autorizó"</em> y te propongo opciones conservadoras (RIR 3-4).`,
        fuente: formatCitas(['screening2015']),
        sugerencias: ['Mi médico me autorizó a entrenar', 'Dudas de entrenamiento', 'Menú principal'],
        alerta: true
      };
    }
    if (perfil.dolorSevero) {
      return {
        texto: `🩹 Dijiste que tienes dolor <strong>${perfil.dolorSevero.intensidad ? `de ${perfil.dolorSevero.intensidad}/10` : 'intenso o que limita tu movimiento'}</strong>${perfil.dolorSevero.zonas.length ? ` en <strong>${perfil.dolorSevero.zonas.join(', ')}</strong>` : ''}. Con ese nivel de dolor <strong>no te voy a generar una rutina</strong>: primero necesitas evaluación de un kinesiólogo/fisioterapeuta o médico.<br><br>Mientras tanto: no entrenes la zona con dolor, evita los movimientos que lo provocan y busca atención urgente si aparece hinchazón importante, pérdida de fuerza, adormecimiento o el dolor aumenta.`,
        fuente: formatCitas(['screening2015']),
        sugerencias: ['Ya me evaluó un profesional y me autorizó', 'El dolor bajó, ahora es leve', 'Menú principal'],
        alerta: true
      };
    }
    return null;
  }

  /** Orientación específica para 12-17 años: sin parámetros de adulto ni objetivos de restricción. */
  function planMenor() {
    perfil.flujoActivo = null;
    perfil.esperandoDato = null;
    const dias = Math.min(3, perfil.dias || 3);
    const notaObjetivo = (perfil.objetivo === 'Bajar grasa' || perfil.objetivo === 'Recomposición corporal')
      ? '<br>• No te propongo un objetivo de bajar grasa ni restricciones de comida: a tu edad lo prioritario es aprender a entrenar, moverte bien y comer suficiente. Si te preocupa tu peso, coméntalo con tu familia y un profesional de salud.'
      : '';
    const ejs = seleccionarEjercicios(perfil.lugar === 'Casa' ? 'Casa' : 'Gimnasio', perfil.lesiones, true);
    return {
      texto: [
        `<strong>Orientación para entrenar a los ${perfil.edad} años</strong> (con adulto responsable y supervisión)`,
        `• <strong>Frecuencia:</strong> ${dias} días/semana de cuerpo completo, con al menos un día de descanso entre sesiones.`,
        '• <strong>Prioridad:</strong> técnica y control de cada movimiento antes que el peso. Sin pruebas de máximo (1RM) ni series al fallo.',
        '• <strong>Dosis de partida:</strong> 1-3 series por ejercicio de 8-15 repeticiones, terminando lejos del fallo (que podrías hacer 3-4 repeticiones más).',
        '• <strong>Progresión:</strong> solo sube el peso cuando todas las repeticiones salgan limpias y tu supervisor lo apruebe.',
        `<br><strong>Patrones básicos para cada sesión:</strong><br>• ${ejs.fullBody.join('<br>• ')}`,
        notaObjetivo,
        '<br><em>Honestidad:</em> las 56 fuentes de Prime OS se hicieron con adultos, así que esto es una orientación prudente y no una rutina para insertar en Prime OS. Lo ideal es un programa supervisado por un profesional; Martin también puede prepararlo a medida.'
      ].filter(Boolean).join('<br>'),
      fuente: '',
      alerta: false,
      sugerencias: ['¿Cómo contacto a Martin?', '¿Qué es el RIR?', 'Menú principal']
    };
  }

  /* ------------------------------------------------ propuestas de rutina */
  function prioridadesTorso() {
    return (perfil.prioridades || []).some(x => ['Pecho', 'Espalda', 'Hombro', 'Bíceps', 'Tríceps', 'Brazos'].includes(x));
  }

  function recomendarDistribucion(dias) {
    const opciones = DIST_POLICIES[dias] || DIST_POLICIES[3];
    const nivel = perfil.nivel || 'Intermedio';
    const objetivosSimples = ['Salud general', 'Volver a entrenar', 'Bajar grasa'];
    let value = opciones[0].value;
    let razon = '';
    if (dias === 2) {
      value = 'full-body-2';
      razon = 'con 2 días, el cuerpo completo permite trabajar cada región 2 veces por semana';
    } else if (dias === 3) {
      if (nivel === 'Principiante' || objetivosSimples.includes(perfil.objetivo)) {
        value = 'full-body-3';
        razon = 'practicas cada patrón 3 veces por semana, ideal para consolidar técnica y hábito';
      } else {
        value = 'upper-lower-full';
        razon = 'las sesiones de torso y pierna dan espacio para más volumen por región, y el Full Body suma una segunda exposición semanal';
      }
    } else if (dias === 4) {
      if (nivel === 'Principiante') {
        value = 'full-body-4';
        razon = 'como principiante repites más veces los patrones básicos con sesiones más cortas';
      } else {
        value = 'upper-lower-4';
        razon = 'cada región se entrena 2 veces por semana con sesiones más enfocadas y mejor recuperación entre días';
      }
    } else if (dias === 5) {
      if (prioridadesTorso()) {
        value = 'upper-lower-3-2';
        razon = 'tu prioridad está en el torso y esta estructura le da 3 sesiones semanales';
      } else {
        value = 'upper-lower-2-full';
        razon = 'reparte torso y pierna 2 veces cada uno y suma una sesión global para puntos débiles';
      }
    } else if (dias === 6) {
      razon = 'es la estructura de 6 días del motor: torso y pierna 3 veces cada uno';
    } else {
      razon = 'con 1 día, una sesión global es la única forma de cubrir todas las regiones';
    }
    return { value: opciones.find(o => o.value === value) ? value : opciones[0].value, razon };
  }

  function paramsPropuesta(dias, distribution) {
    const zonaDolor = perfil.lesiones[0] || 'Ninguna';
    return {
      dias,
      nivel: perfil.nivel || 'Intermedio',
      objetivo: perfil.objetivo || 'Salud general',
      focus: focusDesdePrioridades(perfil.prioridades),
      prioridades: [...(perfil.prioridades || [])],
      distribution,
      agenda: [...(AGENDA_DEFECTO[dias] || AGENDA_DEFECTO[3])],
      lugar: perfil.lugar || 'Gimnasio',
      tiempo: tiempoApp(perfil.minutosSesion),
      equipo: [...(perfil.equipo || [])],
      painZone: zonaDolor,
      painLevel: perfil.lesiones.length ? (perfil.dolorIntensidad || 3) : 0,
      health: [...perfil.patologias],
      edad: perfil.edad,
      pesoKg: perfil.pesoKg,
      alturaM: perfil.alturaM,
      conservador: esConservador()
    };
  }

  function construirPropuestas() {
    const dias = perfil.dias || 3;
    const rec = recomendarDistribucion(dias);
    const lista = (DIST_POLICIES[dias] || DIST_POLICIES[3]).map(o => ({
      dias, distribution: o.value, label: o.label, sesiones: o.sessions,
      recomendada: o.value === rec.value,
      razon: o.value === rec.value ? rec.razon : ''
    }));
    // Variante con menos días cuando la carga semanal pedida es alta para el perfil.
    if (dias >= 4) {
      const menos = (perfil.nivel === 'Principiante' || esConservador()) ? 3 : dias - 1;
      const savedDias = perfil.dias;
      const r2 = recomendarDistribucion(menos);
      perfil.dias = savedDias;
      const op = (DIST_POLICIES[menos] || []).find(o => o.value === r2.value);
      if (op) {
        const preferirMenos = esConservador() && dias >= 5;
        lista.push({
          dias: menos, distribution: op.value, label: `${op.label} (versión de ${menos} días)`, sesiones: op.sessions,
          recomendada: preferirMenos, razon: preferirMenos ? `por tu perfil conviene empezar con menos carga semanal; ${r2.razon}` : 'misma lógica con menos días, útil para semanas con poco tiempo'
        });
        if (preferirMenos) lista.forEach((x, i) => { if (i < lista.length - 1) x.recomendada = false; });
      }
    }
    lista.sort((a, b) => Number(b.recomendada) - Number(a.recomendada));
    return lista.map((x, i) => ({ ...x, n: i + 1, params: paramsPropuesta(x.dias, x.distribution) }));
  }

  /** Vista previa local (sin Prime OS cargado): estructura y parámetros orientativos. */
  function vistaPreviaLocal(params) {
    const regla = TRAINING_RULES[params.objetivo] || TRAINING_RULES['Salud general'];
    const compacto = params.tiempo === '30 min';
    const ejs = seleccionarEjercicios(params.lugar === 'Casa' ? 'Casa' : 'Gimnasio', perfil.lesiones, compacto);
    const series = compacto ? 2 : 3;
    const pol = (DIST_POLICIES[params.dias] || []).find(o => o.value === params.distribution) || { sessions: [] };
    return pol.sessions.map((tipo, i) => {
      const lista = /^Full/.test(tipo) ? ejs.fullBody : (/^Upper/.test(tipo) ? ejs.torso : ejs.pierna);
      return {
        titulo: tipo,
        dia: DIAS_SEMANA[params.agenda[i]] || `Día ${i + 1}`,
        ejercicios: lista.map(n => ({ nombre: n, grupo: '', series, reps: regla.reps, rir: params.conservador ? regla.rirConservador : regla.rir, descanso: regla.descanso, nota: '' }))
      };
    });
  }

  function obtenerVistaPrevia(params) {
    if (bridge && typeof bridge.vistaPrevia === 'function') {
      try {
        const v = bridge.vistaPrevia(params);
        if (Array.isArray(v) && v.length) return { dias: v, real: true };
      } catch (err) { /* se usa la vista local */ }
    }
    return { dias: vistaPreviaLocal(params), real: false };
  }

  function volumenSemanal(diasPreview) {
    const vol = {};
    for (const d of diasPreview) for (const e of d.ejercicios) {
      if (!e.grupo) continue;
      vol[e.grupo] = (vol[e.grupo] || 0) + (Number(e.series) || 0);
    }
    return vol;
  }

  function textoVistaPrevia(op) {
    const prev = obtenerVistaPrevia(op.params);
    const lineasDias = prev.dias.map((d, i) => {
      const ejercicios = d.ejercicios.map((e, j) =>
        `${j + 1}. <strong>${e.nombre}</strong> — ${e.series} × ${e.reps} · RIR ${e.rir} · descanso ${e.descanso}${e.nota ? `<br><small>↳ ${e.nota}</small>` : ''}`
      ).join('<br>');
      return `<strong>Día ${i + 1} · ${d.dia} · ${d.titulo}</strong><br>${ejercicios}`;
    }).join('<br><br>');
    const vol = volumenSemanal(prev.dias);
    const [vMin, vMax] = volumeBandForGoal(op.params.objetivo, op.params.nivel, op.params.conservador);
    const volTxt = Object.keys(vol).length
      ? `<br><br><strong>Volumen semanal directo (Semana 1):</strong> ${Object.entries(vol).sort((a, b) => b[1] - a[1]).map(([g, s]) => `${g} ${s}`).join(' · ')}.<br><small>Referencia de partida para tu perfil: ${vMin}-${vMax} series/semana por grupo grande; los grupos pequeños también reciben trabajo indirecto. El volumen solo sube en semanas 3 y 5 si registras buen rendimiento.</small>`
      : '';
    const origen = prev.real
      ? '<small>Generada con el motor de Prime OS (biblioteca real de ejercicios, series repartidas por volumen semanal y trazabilidad de evidencia en cada ejercicio).</small>'
      : '<small>Vista orientativa: dentro de Prime OS esta vista usa el motor completo de la app.</small>';
    return `${lineasDias}${volTxt}<br>${origen}`;
  }

  function resumenPerfilTexto() {
    return [
      perfil.objetivo, perfil.nivel, perfil.dias ? `${perfil.dias} días/sem` : null,
      perfil.minutosSesion ? tiempoApp(perfil.minutosSesion) : null,
      perfil.lugar, perfil.equipo && perfil.equipo.length ? `equipo: ${perfil.equipo.join(', ').toLowerCase()}` : null,
      perfil.prioridades && perfil.prioridades.length ? `prioridad: ${perfil.prioridades.join(', ').toLowerCase()}` : null,
      perfil.edad ? `${perfil.edad} años` : null, perfil.pesoKg ? `${perfil.pesoKg} kg` : null
    ].filter(Boolean).join(' · ');
  }

  function presentarPropuestas() {
    perfil.flujoActivo = null;
    perfil.esperandoDato = null;
    perfil.rutinaGenerada = true;
    perfil.propuestas = construirPropuestas();
    const rec = perfil.propuestas[0];
    perfil.propuestaVista = rec.n;
    const lista = perfil.propuestas.map(p =>
      `<strong>${p.n})</strong> ${p.recomendada ? '⭐ ' : ''}${p.label} · ${p.dias} días${p.recomendada ? ` — <em>recomendada: ${p.razon}</em>` : (p.razon ? ` — ${p.razon}` : '')}`
    ).join('<br>');
    const notas = [];
    if (esConservador()) notas.push('Por tu perfil (experiencia, edad, lesión o condición declarada) trabaja con <strong>RIR 3-4</strong> las primeras semanas aunque la rutina indique un RIR menor.');
    if (perfil.lesiones.length) notas.push(`Molestia declarada en ${perfil.lesiones.join(', ')}: usa rangos sin dolor; si el dolor supera 3/10 o aumenta, para ese ejercicio.`);
    if (perfil.prioridades && perfil.prioridades.length) {
      const f = focusDesdePrioridades(perfil.prioridades);
      notas.push(`Prioridad: el motor de Prime OS aplica un énfasis principal (<strong>${FOCUS_LABEL[f]}</strong>), que agrega trabajo directo y lo coloca al inicio de la sesión${perfil.prioridades.length > 1 ? '; el resto de tus prioridades se cubre con el volumen base' : ''}.`);
    }
    if (perfil.lugar === 'Casa') notas.push('En casa, cada ejercicio de máquina o polea se reemplaza por uno del mismo patrón de movimiento que puedes hacer con tu equipamiento.');
    if (perfil.lugar === 'Mixto') notas.push('Mixto: la rutina usa ejercicios de gimnasio y cada uno trae su alternativa para los días en casa.');
    if (perfil.autorizacionMedica) notas.push('Registré que tienes autorización profesional: aun así, respeta los límites que te indicaron.');
    const fb = evMap.fullbody2024 ? ` ${evMap.fullbody2024.queSignifica}` : '';
    const texto = [
      `<strong>Tus opciones de rutina</strong><br><small>${resumenPerfilTexto()}</small>`,
      '',
      lista,
      `<small>¿Por qué varias opciones?${fb}</small>`,
      '',
      `<strong>Vista previa de la opción ${rec.n} (Semana 1 de 6):</strong>`,
      textoVistaPrevia(rec),
      notas.length ? `<br><strong>Ajustes para ti:</strong><br>• ${notas.join('<br>• ')}` : ''
    ].filter(s => s !== '').join('<br>');
    const sugs = [`Insertar opción ${rec.n} en Prime OS`];
    perfil.propuestas.filter(p => p.n !== rec.n).forEach(p => sugs.push(`Ver opción ${p.n}`));
    sugs.push('Comparar opciones', 'Cambiar algún dato', 'Menú principal');
    return {
      intent: 'propuesta_rutina',
      texto,
      fuente: formatCitas(['fullbody2024', 'dose2026', 'rir2024', 'periodization2022', ...(perfil.patologias.length || perfil.lesiones.length ? ['screening2015'] : [])]),
      alerta: perfil.patologias.length > 0,
      sugerencias: sugs,
      rutina: { propuestas: perfil.propuestas.map(p => ({ n: p.n, dias: p.dias, distribution: p.distribution, label: p.label, recomendada: p.recomendada })) }
    };
  }

  function verPropuesta(n) {
    const op = (perfil.propuestas || []).find(p => p.n === n);
    if (!op) {
      return { texto: `No tengo una opción ${n}. Estas son las disponibles: ${(perfil.propuestas || []).map(p => p.n).join(', ')}.`, sugerencias: ['Comparar opciones', 'Menú principal'] };
    }
    perfil.propuestaVista = n;
    const sugs = [`Insertar opción ${n} en Prime OS`];
    perfil.propuestas.filter(p => p.n !== n).forEach(p => sugs.push(`Ver opción ${p.n}`));
    sugs.push('Comparar opciones', 'Menú principal');
    return {
      texto: `<strong>Opción ${n} · ${op.label} · ${op.dias} días</strong>${op.recomendada ? ' ⭐ recomendada' : ''}<br><br>${textoVistaPrevia(op)}`,
      fuente: formatCitas(['fullbody2024', 'dose2026']),
      alerta: false,
      sugerencias: sugs
    };
  }

  function compararPropuestas() {
    const filas = (perfil.propuestas || []).map(p => {
      const prev = obtenerVistaPrevia(p.params);
      const totalSeries = prev.dias.reduce((a, d) => a + d.ejercicios.reduce((b, e) => b + (Number(e.series) || 0), 0), 0);
      const ejDia = Math.round(prev.dias.reduce((a, d) => a + d.ejercicios.length, 0) / Math.max(1, prev.dias.length));
      const regiones = p.sesiones.some(s => /Full/.test(s)) && !p.sesiones.some(s => /Upper|Lower/.test(s))
        ? `todo el cuerpo ${p.dias} veces`
        : `torso ${p.sesiones.filter(s => /Upper|Full/.test(s)).length}× · pierna ${p.sesiones.filter(s => /Lower|Full/.test(s)).length}×`;
      return `<strong>${p.n}) ${p.label}</strong>${p.recomendada ? ' ⭐' : ''}<br>• ${p.dias} días · ${regiones} por semana<br>• ~${ejDia} ejercicios por sesión · ${totalSeries} series semanales en total`;
    }).join('<br><br>');
    return {
      texto: `<strong>Comparación de opciones</strong><br><br>${filas}<br><br>${evMap.fullbody2024 ? evMap.fullbody2024.queSignifica : ''} Elige la que puedas cumplir de forma constante.`,
      fuente: formatCitas(['fullbody2024', 'dose2026']),
      alerta: false,
      sugerencias: [...(perfil.propuestas || []).map(p => `Insertar opción ${p.n} en Prime OS`), 'Menú principal']
    };
  }

  function insertarPropuesta(n, confirmado) {
    const op = (perfil.propuestas || []).find(p => p.n === n);
    if (!op) return { texto: 'Primero armemos tus opciones de rutina.', sugerencias: ['Crear mi rutina paso a paso'] };
    const bloqueo = bloqueoSeguridad();
    if (bloqueo) return bloqueo;
    if (perfil.edad && perfil.edad < 18) return planMenor();
    if (!bridge || typeof bridge.insertar !== 'function') {
      return {
        texto: 'La inserción automática funciona dentro de Prime OS. Si estás en la app, recarga la página y vuelve a intentarlo; también puedes crearla en <strong>Crear rutina</strong> con estos mismos datos.',
        sugerencias: ['¿Cómo creo una rutina?', 'Menú principal']
      };
    }
    if (!confirmado && typeof bridge.tieneRutina === 'function' && bridge.tieneRutina()) {
      perfil.esperandoInsercion = n;
      return {
        texto: `Ya tienes una rutina en Prime OS. Si inserto la <strong>opción ${n}</strong> se reemplaza tu planificación actual (tu <strong>historial de sesiones se conserva</strong> y guardo una copia de la rutina anterior para que puedas recuperarla).<br><br>¿La reemplazo?`,
        sugerencias: [`Sí, reemplazar con la opción ${n}`, 'No, mantener mi rutina actual']
      };
    }
    let res;
    try {
      res = bridge.insertar(op.params) || { ok: false };
    } catch (err) {
      res = { ok: false, mensaje: String(err && err.message || err) };
    }
    perfil.esperandoInsercion = null;
    if (!res.ok) {
      return {
        texto: `No pude insertar la rutina${res.mensaje ? ` (${res.mensaje})` : ''}. Tu planificación anterior no se modificó.`,
        alerta: true,
        sugerencias: ['Comparar opciones', 'Menú principal']
      };
    }
    perfil.rutinaInsertada = { n, label: op.label, dias: op.dias };
    return {
      texto: `✅ <strong>Rutina insertada en Prime OS:</strong> ${op.label} · ${op.dias} días · 6 semanas.<br>• Días: ${op.params.agenda.map(i => DIAS_SEMANA[i]).join(', ')} (puedes cambiarlos en <strong>Crear rutina</strong>).<br>• Cada ejercicio trae sus series, repeticiones, RIR, descanso y las fuentes que lo respaldan.<br>• Anota cada sesión en <strong>Registrar</strong>: así el motor decide si progresar en las semanas 3 y 5.`,
      fuente: formatCitas(['periodization2022', 'autoregulation2022']),
      alerta: false,
      sugerencias: ['Ir a Mi rutina', 'Ir a Registrar mi primer entreno', 'Deshacer: recuperar mi rutina anterior', 'Menú principal']
    };
  }

  /** Revisa qué falta y pregunta un paso concreto a la vez con respuestas precargadas. */
  function continuarFlujoRutina() {
    if (perfil.edadNino) {
      perfil.flujoActivo = null;
      perfil.esperandoDato = null;
      return {
        texto: 'Prime OS está pensado para personas desde los 12 años, así que no puedo armarte una rutina. A tu edad lo mejor es jugar, hacer deporte y actividades guiadas por un adulto o profesor de educación física. 😊',
        sugerencias: ['Menú principal']
      };
    }
    // Embarazo/posparto, diástasis o una alarma reciente bloquean desde el inicio: no tiene sentido hacer 8 preguntas para luego no entregar rutina.
    if (perfil.alarmaActiva || perfil.patologias.includes('Embarazo/postparto') || perfil.patologias.includes('Diástasis o suelo pélvico')) {
      const b = bloqueoSeguridad();
      if (b) { perfil.flujoActivo = null; perfil.esperandoDato = null; return b; }
    }
    const paso = pasoPendiente();
    if (!paso) {
      const bloqueo = bloqueoSeguridad();
      if (bloqueo) {
        perfil.flujoActivo = 'crear_rutina';
        perfil.esperandoDato = 'autorizacion';
        return bloqueo;
      }
      if (perfil.edad < 18) return planMenor();
      return presentarPropuestas();
    }
    perfil.flujoActivo = 'crear_rutina';
    perfil.esperandoDato = paso;
    const q = PREGUNTAS_PASO[paso]();
    return {
      intent: 'flujo_rutina',
      texto: progresoPasos() + q.texto,
      fuente: paso === 'salud' ? formatCitas(['screening2015']) : '',
      alerta: false,
      sugerencias: q.sugerencias
    };
  }

  function menuPrincipal(intro) {
    return {
      intent: 'menu',
      texto: `${intro || '¿En qué te ayudo?'}<br>Toca una opción o escribe su número:`,
      fuente: '',
      alerta: false,
      sugerencias: MENU_PRINCIPAL.slice()
    };
  }

  /**
   * ¿Pide insertar una propuesta con palabras propias? ("metela en la app", "ya inserta la 1 nomas", "ponmela", "me quedo con la segunda").
   * Devuelve el número de opción, 0 si no lo dice (= la recomendada) o null si no es un pedido de inserción.
   */
  function pideInsercion(t) {
    const verboFuerte = /\b(?:insert\w*|me\s+quedo\s+con|elijo|escojo|eligo|metel\w*|ponmel\w*|ponla|subel\w*|cargal\w*|guardal\w*|agregal\w*|actival\w*)\b/;
    const verboSuave = /\b(?:mete\w*|ponme|pon|ponerla|guarda\w*|carga\w*|agrega\w*|sube|activa\w*|usa|usar|dale\s+con|quiero|elige)\b/;
    const objeto = /\b(?:app|aplicacion|prime(?:\s+os)?|opcion\s*[1-9]?|la\s+[1-3]|primera|segunda|tercera|recomendada)\b/;
    if (/^(?:que|cual\w*|como|cuant\w*|donde|cuando|por\s*que|para\s+que|se\s+puede|puedo|sirve)\b/.test(t) && !/\b(?:insert|metel|ponmel)/.test(t)) return null;
    if (/\?$/.test(t) || /\b(?:no\s+(?:la\s+)?(?:insert|met|pong)|todavia\s+no|aun\s+no|despues)\w*/.test(t) && !/despues\s+la\s+cambio/.test(t)) return null;
    if (!(verboFuerte.test(t) || (verboSuave.test(t) && objeto.test(t)))) return null;
    if (/\b(?:cambia\w*|modific\w*)\s+(?:el\s+|un\s+)?ejercicio/.test(t)) return null;
    let m;
    if ((m = t.match(/\bopcion\s*([1-9])\b|\bla\s+([1-9])\b|\bnumero\s+([1-9])\b|^([1-9])$/))) return Number(m[1] || m[2] || m[3] || m[4]);
    if (/\bprimera\b/.test(t)) return 1;
    if (/\bsegunda\b/.test(t)) return 2;
    if (/\btercera\b/.test(t)) return 3;
    return 0;
  }

  /** Frase de apoyo cuando la persona expresa vergüenza, miedo o inseguridad (sin juzgar ni diagnosticar). */
  function notaEmpatica(t) {
    if (/\b(?:verguenza|averguenz\w*|me\s+(?:miran|mira\s+la\s+gente|quedan\s+mirando)|inseguridad|insegur[oa]|me\s+da\s+miedo\s+(?:ir|que|empezar|el\s+gym|el\s+gimnasio)|me\s+siento\s+(?:feo|fea|gordo|gorda|mal\s+con\s+mi\s+cuerpo)|me\s+cuesta\s+(?:partir|empezar|motivarme)|desmotivad\w*|no\s+tengo\s+motivacion)\b/.test(t)) {
      return 'Lo que sientes es súper común al empezar, y no tienes que demostrarle nada a nadie: cada persona en un gimnasio partió desde cero. 💪 ';
    }
    return '';
  }

  /* ---------- Derivación a Martin por WhatsApp (cuando el bot no sabe o el caso es personal) ---------- */
  const WHATSAPP_NUMERO = '56932863511';
  const WHATSAPP_ETIQUETA = 'Hablar con Martin por WhatsApp';
  function linkWhatsApp(consulta) {
    const c = String(consulta || '').replace(/\s+/g, ' ').trim().slice(0, 300);
    const msg = 'Hola Martin, vengo del asistente de Prime OS.' + (c ? ` Mi consulta: ${c}` : '');
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(msg)}`;
  }
  function derivarWhatsApp(intro, consulta) {
    const url = linkWhatsApp(consulta);
    return {
      intent: 'derivar_whatsapp',
      alerta: false,
      fuente: '',
      texto: `${intro ? intro + '<br><br>' : ''}Puedes escribirle directamente a <strong>Martin Reyes</strong> (preparador físico y creador de Prime OS): él responde los casos que yo no cubro y arma planes 100 % personalizados.<br>👉 <a href="${url}" target="_blank" rel="noopener">Abrir WhatsApp con Martin (+56 9 3286 3511)</a>${consulta ? '<br><small>Te dejo tu consulta ya escrita en el mensaje; solo revisa y envía.</small>' : ''}`,
      sugerencias: [WHATSAPP_ETIQUETA, 'Crear mi rutina paso a paso', 'Dudas de entrenamiento']
    };
  }

  function submenu(clave) {
    const s = SUBMENUS[clave];
    return { intent: 'menu', texto: `<strong>${s.titulo}</strong><br>${s.texto}`, fuente: '', alerta: false, sugerencias: [...s.opciones, 'Menú principal'] };
  }

  const PRESENTACION = 'Soy <strong>ayudaAiPro</strong>, el asistente de entrenamiento de Prime OS. Funciono en tu navegador, sin conexión, con reglas de entrenamiento y las 56 fuentes científicas de la app. Puedo:<br>• <strong>Crear tu rutina paso a paso</strong>, proponerte varias opciones, ayudarte a elegir e <strong>insertarla en Prime OS</strong> para que entrenes con ella.<br>• Responder dudas de series, descanso, RIR, repeticiones, cardio, orden y progresión.<br>• Orientarte ante molestias o condiciones de salud (sin reemplazar a un profesional).<br>• Explicarte cómo usar Prime OS y qué dice la evidencia.';

  /** Maneja respuestas específicas de uso de toda la plataforma Prime OS (9 vistas + utilidades). */
  function responderUsoApp(tNorm) {
    if (/martin|contact|whatsapp|correo|email|personaliz/.test(tNorm) && !/ajust|tema/.test(tNorm)) {
      return {
        texto: 'En la sección <strong>Personalizado</strong> del menú lateral puedes contactar directamente con <strong>Martin Reyes</strong> (preparador físico y creador de Prime OS) si buscas una rutina 100 % a medida con seguimiento por registros y reportes.<br>• <strong>WhatsApp:</strong> <a href="' + linkWhatsApp('') + '" target="_blank" rel="noopener">+56 9 3286 3511</a><br>• <strong>Correo:</strong> myrg745@gmail.com<br><br>💡 Antes de escribirle, te recomiendo completar el <strong>Formulario inicial</strong> y pulsar <strong>Exportar anamnesis Word</strong> para compartirle tus datos claros.',
        sugerencias: [WHATSAPP_ETIQUETA, '¿Para qué sirve el formulario inicial?', 'Crear mi rutina paso a paso']
      };
    }
    if (/anamnesis/.test(tNorm) || (/formulario|inicial|cribado/.test(tNorm) && !/backup/.test(tNorm))) {
      return {
        texto: 'El <strong>Formulario inicial</strong> es el mejor punto de partida en Prime OS (tus datos quedan guardados solo en tu navegador, en LocalStorage):<br>• Recoge tus <strong>datos básicos</strong> (edad, estatura, peso), <strong>objetivo, nivel, días (1-6), tiempo, lugar y énfasis muscular</strong>.<br>• Incluye el <strong>cribado de salud</strong> (patologías, síntomas de alarma, nivel de dolor 0-10, zona molesta y ejercicios a evitar) basado en <em>screening2015</em>.<br>• Al terminarlo puedes pulsar <strong>Guardar formulario</strong>, <strong>Exportar anamnesis Word</strong> o <strong>Guardar y generar rutina</strong> directamente.',
        fuente: formatCitas(['screening2015']),
        sugerencias: ['¿Cómo creo una rutina?', '¿Cómo registro mi entreno?', '¿Cómo contacto a Martin?']
      };
    }
    if (/tema|color|negro|blanco|azul|verde|turquesa/.test(tNorm)) {
      return {
        texto: 'En <strong>Ajustes → Tema visual</strong> puedes elegir entre <strong>5 temas</strong>: <strong>Negro, Blanco, Azul, Verde y Turquesa</strong>. Cambian el color principal y el fondo de la plataforma sin alterar tu rutina ni tus registros.',
        sugerencias: ['¿Cómo hago backup JSON?', '¿Cómo borro mis datos locales?']
      };
    }
    if (/borrar|limpiar|reset|restaurar estructura/.test(tNorm)) {
      return {
        texto: 'En la parte inferior de <strong>Ajustes</strong> tienes <strong>Borrar datos locales</strong> y <strong>Restaurar estructura inicial</strong>. Antes de borrar, te recomiendo descargar un <strong>Exportar backup JSON</strong> en esa misma vista para no perder tu historial.',
        sugerencias: ['¿Cómo hago backup JSON?', '¿Cómo importo una rutina?']
      };
    }
    if (/backup|copia|respaldo|perdieron|json/.test(tNorm) && !/importar/.test(tNorm)) {
      return {
        texto: 'Prime OS guarda todo localmente en tu navegador (<code>LocalStorage</code>). Para no perder tus datos al cambiar de equipo o limpiar caché, entra en <strong>Ajustes → Backup completo</strong> y pulsa <strong>Exportar backup JSON</strong> (a diferencia del Excel, el JSON conserva perfil, semanas, rutina, sesiones, borradores y configuración). Puedes recuperarlo ahí mismo con <strong>Restaurar backup JSON</strong>.',
        sugerencias: ['¿Cómo exporto a Excel o Word?', '¿Cómo importo una rutina?', '¿Cómo cambio el tema?']
      };
    }
    if (/excel|word|export/.test(tNorm)) {
      return {
        texto: 'En Prime OS tienes varias exportaciones según lo que necesites:<br>• <strong>Barra superior → Exportar:</strong> exporta tu rutina a <strong>Excel</strong>.<br>• <strong>Formulario inicial → Exportar anamnesis Word:</strong> descarga tu ficha de salud y perfil.<br>• <strong>Progreso → Historial:</strong> exporta cada semana con <strong>Semana · Excel</strong> o <strong>Semana · Word</strong>.<br>• <strong>Ajustes → Exportar backup JSON:</strong> respaldo completo de toda tu plataforma.',
        sugerencias: ['¿Cómo hago backup JSON?', '¿Dónde veo mi progreso?', '¿Para qué sirve el formulario inicial?']
      };
    }
    if (/import|csv/.test(tNorm)) {
      return {
        texto: 'En <strong>Importar rutina</strong> puedes cargar una rutina personalizada preparada por Martin o una planificación externa en formato <strong>JSON, CSV o Excel (.xlsx/.xls)</strong>.<br>Si usas CSV simple, las columnas recomendadas son: <code>Semana,Día,Ejercicio,Grupo,Series,Reps,Descanso,Nota</code>.',
        sugerencias: ['¿Cómo hago backup JSON?', '¿Dónde está Mi rutina?', '¿Cómo contacto a Martin?']
      };
    }
    if (/regist|anotar|guardar sesion/.test(tNorm)) {
      return {
        texto: 'En <strong>Registrar</strong> eliges semana, día de la semana, fecha realizada (el día planificado y el día realizado son datos distintos), modalidad y entrenamiento. Anotas tus series reales, pulsas <strong>Actualizar cambios</strong> si ajustas algo y <strong>Guardar sesión</strong> para que alimente tu progreso.',
        sugerencias: ['¿Dónde veo mi progreso?', '¿Qué es el RIR?', '¿Cómo exporto a Excel o Word?']
      };
    }
    if (/progres|grafic|e1rm|prs|historial|volume engine/.test(tNorm)) {
      return {
        texto: 'En <strong>Progreso</strong> tienes:<br>• <strong>Cumplimiento</strong> por <strong>semana o día</strong>: anillo de % hecho, sesiones y barras por grupo (series hechas / las que tocan, con la marca del mínimo de su rango).<br>• <strong>Por ejercicio</strong>: mejor peso, 1RM estimado (Epley: peso + peso × reps × 0,03), volumen de la semana, cambio vs semana previa y gráfico S1-S6 con tus récords (PR).<br>• <strong>Próxima vez</strong>: el peso, reps, series y RIR que te tocan según la doble progresión.<br>• <strong>Adherencia y esfuerzo</strong>: calendario de sesiones y RIR medio vs objetivo.<br>• <strong>Calculadora 1RM</strong> y el <strong>historial</strong> exportable a Excel/Word.',
        sugerencias: ['¿Qué peso uso la próxima vez?', 'Calcular 1RM con 80 kg x 8', 'Estoy estancado']
      };
    }
    if (/mi rutina|anadir ejercicio|añadir semana|crear rutina|vista previa/.test(tNorm)) {
      return {
        texto: '• En <strong>Crear rutina</strong> eliges días (1-6), nivel, objetivo, énfasis, distribución y los días exactos de lunes a domingo; ves una <strong>vista previa científica de Semana 1</strong> y al pulsar <strong>Generar rutina base</strong> se materializan las <strong>6 semanas</strong>.<br>• En <strong>Mi rutina</strong> editas ejercicios, series, reps, descanso, notas o pulsas <strong>+ Añadir ejercicio</strong>, y desde la barra superior puedes usar <strong>+ Añadir semana</strong> o <strong>Exportar</strong>.',
        sugerencias: ['¿Para qué sirve el formulario inicial?', '¿Cómo registro mi entreno?', '¿Cómo exporto a Excel o Word?']
      };
    }
    return {
      texto: '<strong>Guía completa de Prime OS (9 vistas):</strong><br>1. <strong>Inicio:</strong> resumen de tu estado actual (días, nivel, objetivo, screening) y accesos rápidos.<br>2. <strong>Formulario inicial ⭐ (recomendado empezar aquí):</strong> anamnesis, salud, lesiones y botón <em>Guardar y generar rutina</em> o <em>Exportar anamnesis Word</em>.<br>3. <strong>Crear rutina:</strong> generador de 6 semanas con vista previa real de Semana 1 y selector de días.<br>4. <strong>Mi rutina:</strong> editar ejercicios, series, reps, descanso y añadir ejercicios/semanas.<br>5. <strong>Registrar:</strong> guardar tus sesiones reales (peso, reps, RIR) con fecha y modalidad; el resumen muestra las series para hoy y cuántas llevas en la semana de cada grupo.<br>6. <strong>Progreso:</strong> cumplimiento por semana o día, rendimiento por ejercicio con gráfico, tu próxima carga, adherencia, calculadora de 1RM e historial exportable a Excel/Word.<br>7. <strong>Importar rutina:</strong> cargar rutinas en JSON, CSV o Excel.<br>8. <strong>Personalizado:</strong> contactar a <strong>Martin Reyes</strong> (WhatsApp/correo) para un plan 1 a 1.<br>9. <strong>Ajustes:</strong> 5 temas visuales, las 56 fuentes científicas, <strong>Backup JSON</strong> y gestión local.<br><br>💡 <strong>Mi recomendación:</strong> empieza completando el <strong>Formulario inicial</strong> para que toda la plataforma se adapte mejor a ti.',
      sugerencias: ['¿Para qué sirve el formulario inicial?', '¿Cómo registro mi entreno?', '¿Cómo hago backup JSON?', '¿Cómo contacto a Martin?']
    };
  }

  /** Maneja solicitud de alternativa a un ejercicio. */
  function responderAlternativa(tNorm) {
    const casa = perfil.lugar === 'Casa' || /casa|sin barra|no tengo/.test(tNorm);
    if (/sentadilla/.test(tNorm)) {
      return {
        texto: casa
          ? 'Alternativas a la sentadilla en casa: <strong>sentadilla goblet con mancuerna</strong>, <strong>sentadilla búlgara</strong> o <strong>sentadilla a cajón</strong> (muy amigable si tienes molestia de rodilla).'
          : 'Alternativas a la sentadilla libre: <strong>prensa de piernas</strong>, <strong>hack squat</strong> o <strong>sentadilla goblet/búlgara</strong>. Todas estimulan bien el cuádriceps con menor fatiga lumbar.',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['Me duele la rodilla', '¿Cuántas series de pierna?']
      };
    }
    if (/banca|pecho|fondos/.test(tNorm)) {
      return {
        texto: casa
          ? 'Alternativas al press banca en casa: <strong>press con mancuernas en suelo/banco</strong> o <strong>flexiones lastradas/inclinadas</strong> (agarre neutro si molesta el hombro).'
          : 'Alternativas al press banca: <strong>press con mancuernas</strong>, <strong>press en máquina convergente</strong> o <strong>press inclinado con mancuernas</strong>.',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['Me duele el hombro', '¿Cuántas series de pecho?']
      };
    }
    if (/dominada|jalon/.test(tNorm)) {
      return {
        texto: casa
          ? 'Alternativas a dominadas en casa: <strong>remo con mancuerna a una mano</strong>, <strong>remo invertido bajo mesa resistente</strong> o <strong>jalón con banda elástica anclada arriba</strong>.'
          : 'Alternativas a dominadas: <strong>jalón al pecho en polea</strong> (agarre prono o neutro) o <strong>dominadas asistidas en máquina</strong>.',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['¿Cuántas series de espalda?', 'Quiero una rutina']
      };
    }
    if (/peso muerto|femoral/.test(tNorm)) {
      return {
        texto: casa
          ? 'Alternativas para cadena posterior en casa: <strong>peso muerto rumano con mancuernas</strong>, <strong>puente de glúteo a una pierna</strong> o <strong>curl femoral deslizante en suelo</strong>.'
          : 'Alternativas al peso muerto / femoral: <strong>peso muerto rumano con mancuernas</strong>, <strong>curl femoral sentado o tumbado</strong> y <strong>hip thrust</strong>.',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['Me duele la espalda baja', '¿Cuántas series de pierna?']
      };
    }
    if (/militar|hombro/.test(tNorm)) {
      return {
        texto: 'Alternativas al press militar: <strong>press con mancuernas sentado con respaldo ligeramente inclinado</strong>, <strong>press en máquina convergente</strong> o <strong>elevaciones laterales en plano escapular</strong> (si el hombro molesta por encima de la cabeza).',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['Me duele el hombro', '¿Qué ejercicio va primero?']
      };
    }
    if (/remo/.test(tNorm)) {
      return {
        texto: 'Alternativas al remo: <strong>remo con pecho apoyado en máquina o banco inclinado</strong> (ideal si quieres proteger la zona lumbar), <strong>remo en polea baja</strong> o <strong>remo con mancuerna a una mano</strong>.',
        fuente: formatCitas(['bjsm2023']),
        sugerencias: ['Me duele la espalda baja', '¿Cuántas series de espalda?']
      };
    }
    return {
      texto: 'Puedes sustituir cualquier ejercicio por otro que respete el mismo <strong>patrón de movimiento</strong> (empuje, tirón, dominante de rodilla o cadera) y se adapte a tu material y articulaciones. Dime exactamente qué ejercicio quieres cambiar y si entrenas en casa o en gimnasio.',
      fuente: formatCitas(['bjsm2023']),
      sugerencias: ['Alternativa a sentadilla', 'Alternativa a press banca', 'Alternativa a dominadas', 'Alternativa a peso muerto']
    };
  }

  /** Función principal de respuesta por turno. */
  const ORDINALES = { primera: 1, primero: 1, segunda: 2, segundo: 2, tercera: 3, tercero: 3, cuarta: 4, cuarto: 4, quinta: 5, quinto: 5, sexta: 6, sexto: 6 };

  /** Interpreta "1", "opción 2", "la segunda" según la pregunta pendiente y sus opciones visibles. */
  function opcionNumerada(tNorm) {
    const m = tNorm.match(/^(?:la\s+|el\s+)?(?:opcion\s+|numero\s+|n\s+)?(\d{1,2}|primera|primero|segunda|segundo|tercera|tercero|cuarta|cuarto|quinta|quinto|sexta|sexto)$/);
    if (!m) return null;
    return /^\d/.test(m[1]) ? Number(m[1]) : ORDINALES[m[1]];
  }

  /**
   * Punto de entrada público. Antes de interpretar el mensaje resuelve las respuestas por número
   * contra el menú que el usuario está viendo; después recuerda ese menú y lo deja numerado.
   */
  function responder(msg) {
    const raw = typeof msg === 'string' ? msg : (msg && msg.texto ? String(msg.texto) : '');
    const primeState = (msg && typeof msg === 'object' && msg.primeState && typeof msg.primeState === 'object') ? msg.primeState : null;
    let texto = raw.trim();
    const tNorm0 = normalize(texto);
    const n = opcionNumerada(tNorm0);
    const esperaNumero = perfil.esperandoDato === 'dias' || perfil.esperandoDato === 'edad_peso';
    if (n !== null && !esperaNumero && Array.isArray(perfil.menuActual) && perfil.menuActual[n - 1] && normalize(perfil.menuActual[n - 1]) !== tNorm0) {
      texto = perfil.menuActual[n - 1];
    } else if (n === 0 || /^(?:menu|menu\s+principal|inicio|volver\s+al\s+menu|ver\s+opciones|opciones)$/.test(tNorm0)) {
      texto = 'Menú principal';
    }
    const r = responderInterno({ texto, primeState });
    if (perfil.notaPendiente) { r.texto = perfil.notaPendiente + (r.texto || ''); perfil.notaPendiente = null; }
    let sugs = Array.isArray(r.sugerencias) ? r.sugerencias.slice() : [];
    // Si el bot no supo responder, guarda la consulta (para el WhatsApp) y tras 2 intentos ofrece a Martin de inmediato.
    if (r.intent === 'baja_confianza' || r.intent === 'fuera_de_alcance' || r.intent === 'nutricion') {
      perfil.sinRespuestaSeguidas = (perfil.sinRespuestaSeguidas || 0) + 1;
      if (!/^hablar\s+con\s+martin/.test(tNorm0)) perfil.consultaPendiente = raw.trim().slice(0, 300) || perfil.consultaPendiente;
      if (perfil.sinRespuestaSeguidas >= 2 && r.intent === 'baja_confianza') {
        r.texto = 'Creo que no te estoy entendiendo bien, y no quiero hacerte perder el tiempo 🙏 Lo mejor es que le escribas a <strong>Martin</strong>: te dejo tu consulta lista en el mensaje.<br>👉 <a href="' + linkWhatsApp(perfil.consultaPendiente) + '" target="_blank" rel="noopener">Abrir WhatsApp con Martin</a><br><br>O elige una opción y seguimos por aquí.';
        sugs = [WHATSAPP_ETIQUETA, ...sugs.filter(s => s !== WHATSAPP_ETIQUETA)];
      }
    } else if (r.intent !== 'derivar_whatsapp' && r.intent !== 'menu') {
      perfil.sinRespuestaSeguidas = 0;
    }
    if (perfil.flujoActivo === 'crear_rutina' && perfil.esperandoDato && r.intent !== 'flujo_rutina' && !sugs.includes('Seguir con mi rutina')) {
      sugs.unshift('Seguir con mi rutina');
    }
    if (texto !== '__bienvenida__' && r.intent !== 'menu' && sugs.length && !sugs.includes('Menú principal')) sugs.push('Menú principal');
    sugs = sugs.slice(0, 10);
    perfil.menuActual = sugs;
    r.sugerencias = sugs;
    if (sugs.includes(WHATSAPP_ETIQUETA)) {
      const consulta = r.intent === 'derivar_whatsapp' && !/^hablar\s+con\s+martin/.test(tNorm0) ? raw.trim() : perfil.consultaPendiente;
      r.enlaces = [{ texto: WHATSAPP_ETIQUETA, url: linkWhatsApp(consulta) }];
    }
    r.perfil = { ...perfil, patologias: [...perfil.patologias], lesiones: [...perfil.lesiones] };
    return r;
  }


  /* ======================================================================================
   * Capa de comprensión de lenguaje real (construida con conversaciones simuladas de usuarios:
   * gymrats, principiantes, adultos mayores, lesiones, poblaciones especiales y uso de la app).
   * Cada regla responde algo concreto; si no aplica, devuelve null y sigue el flujo normal.
   * ====================================================================================== */
  const RECOMENDADO_PASO = {
    objetivo: () => { perfil.objetivo = 'Salud general'; return 'objetivo <strong>Salud general</strong> (fuerza y bienestar; luego lo puedes cambiar)'; },
    dias: () => { perfil.dias = 3; return '<strong>3 días</strong> por semana (suficiente para progresar y fácil de sostener)'; },
    tiempo: () => { perfil.minutosSesion = 50; return 'sesiones de <strong>45-60 min</strong>'; },
    equipo: () => { perfil.equipo = ['Peso corporal']; return 'empezar con <strong>peso corporal</strong> (si consigues mancuernas o bandas, me avisas)'; },
    nivel: () => { perfil.nivel = 'Principiante'; return 'nivel <strong>Principiante</strong> (prefiero partir conservador y subir)'; },
    prioridad: () => { perfil.prioridades = []; return 'rutina <strong>equilibrada</strong>, sin prioridad'; }
  };

  function capaComprension(tNorm, trimmed, entidades, esperando, metaBase) {
    const r = (intent, texto, sugerencias, extra) => ({ ...metaBase, intent, alerta: false, fuente: '', texto, sugerencias: sugerencias || [], ...(extra || {}) });
    const enFlujo = perfil.flujoActivo === 'crear_rutina' && perfil.esperandoDato;
    const corto = tNorm.split(' ').length <= 6;

    // Salir / cancelar el armado de rutina
    if (/^(?:salir|cancelar|cancela|para|detente|basta|olvidalo|dejalo|dejemoslo|no\s+quiero\s+seguir|no\s+quiero\s+(?:una\s+)?rutina|chao\s+rutina|salir\s+del\s+flujo)$/.test(tNorm)) {
      perfil.flujoActivo = null; perfil.esperandoDato = null;
      return { ...metaBase, ...menuPrincipal('Listo, salimos del armado de rutina (guardo lo que me contaste por si quieres retomarlo). ¿En qué te ayudo?'), intent: 'salir' };
    }
    // Frustración o insultos: disculpa, salida y contacto humano
    if (/\b(?:no\s+entiendes\s+nada|no\s+me\s+entiendes|no\s+sirves|inutil|weon|webon|qlo|culiao|conchetu\w*|ctm|wea\s+(?:mala|inutil)|bot\s+(?:malo|tonto|qlo|de\s+mierda)|que\s+bot\s+mas\s+malo|me\s+voy\s+a\s+desinstalar|desinstalar\s+esta|pesimo|horrible\s+bot|me\s+aburri|me\s+tienes\s+chato|estoy\s+chato\s+de\s+ti)\b/.test(tNorm) &&
        !/\b(?:duele|dolor|pecho|mare)\w*/.test(tNorm)) {
      return r('frustracion', 'Tienes razón en molestarte, perdón 🙏 No te estoy ayudando como debería. Te doy tres caminos rápidos:<br>• Elegir una opción de abajo (es lo que mejor entiendo).<br>• Escribir tu duda en una frase corta, por ejemplo: <em>"rutina en casa 3 días"</em> o <em>"dónde anoto los kilos"</em>.<br>• Hablar directo con <strong>Martin</strong>, que es una persona real.',
        [WHATSAPP_ETIQUETA, ...(enFlujo ? ['Seguir con mi rutina'] : []), 'Crear mi rutina paso a paso', 'Dudas de entrenamiento', 'Cómo usar Prime OS']);
    }
    // Agradecimiento / cierre (no debe arrancar el armado de rutina)
    if (/^(?:ya\s+|ok\s+|oka\s+|vale\s+|listo\s+|perfecto\s+|bacan\s+|buena\s+)?(?:gracias|muchas\s+gracias|mil\s+gracias|graciass+|grax|thanks|thank\s+you|se\s+agradece)(?:\s+\w+){0,3}$/.test(tNorm)) {
      return r('agradecer', '¡De nada! 💪 Aquí estaré cuando me necesites.', enFlujo ? ['Seguir con mi rutina', 'Menú principal'] : ['Menú principal']);
    }
    // "No sé, recomiéndame" dentro del armado de rutina
    if (enFlujo && /^(?:no\s+se|nose|ni\s+idea|no\s+tengo\s+idea|tu\s+dime|dime\s+tu|recomiendame|recomienda\w*|lo\s+que\s+(?:tu\s+)?(?:digas|recomiendes)|da\s+lo\s+mismo|cualquiera|me\s+da\s+igual|no\s+se\s+recomiendame|elige\s+tu|decide\s+tu)$/.test(tNorm)) {
      const fn = RECOMENDADO_PASO[esperando];
      if (fn) {
        const elegido = fn();
        const sig = continuarFlujoRutina();
        return { ...metaBase, intent: 'flujo_rutina', ...sig, texto: `Te propongo ${elegido}.<br><br>${sig.texto}` };
      }
      if (esperando === 'lugar') return { ...metaBase, intent: 'flujo_rutina', alerta: false, fuente: '', texto: 'Para elegir bien necesito saber una cosa: ¿tienes acceso a un gimnasio? Si no, armamos todo en casa sin problema.', sugerencias: ['Gimnasio', 'Casa', 'Mixto (casa y gimnasio)'] };
    }

    /* ---- Uso de la app con pasos exactos ---- */
    const preguntaApp = /\b(?:como|donde|en\s+que\s+parte|se\s+puede|puedo|cual\s+es\s+el\s+boton)\b/.test(tNorm) || /\?$/.test(trimmed.trim());
    if (/\b(?:registr\w*|anot\w*|apunt\w*|pongo|escrib\w*|guard\w*|llev\w*\s+(?:la\s+)?cuenta)\b.*\b(?:kg|kilos?|peso|pesos|reps?|repeticiones|series|entreno|entrenamiento|sesion|lo\s+que\s+(?:levant\w*|hice))\b|\bdonde\s+anoto\b/.test(tNorm) && !/\bcuant[oa]s?\s+(?:series|reps|repeticiones|kilos|peso)\s+(?:hago|debo|tengo)/.test(tNorm)) {
      return r('uso_app', 'Para anotar lo que levantas:<br>1. Abre <strong>Registrar</strong> en el menú.<br>2. Elige <strong>semana, día y entrenamiento</strong>.<br>3. En cada serie escribe <strong>peso (kg), repeticiones y RIR</strong>; verás al lado lo recomendado.<br>4. Marca la serie como hecha y pulsa <strong>Guardar sesión</strong>.<br>Tus sesiones quedan en <strong>Progreso</strong>, desde donde puedes exportarlas a Excel o Word.', ['Ir a Registrar', '¿Qué es el RIR?', 'Menú principal']);
    }
    if (/\b(?:mover|muevo|cambiar|cambio|pasar|paso|cambiarle|cambiale)\b.*\b(?:dia|dias|lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/.test(tNorm) && (preguntaApp || /\b(?:del|el)\s+(?:lunes|martes|miercoles|jueves|viernes|sabado|domingo)\s+(?:al|a|para\s+el)\b/.test(tNorm) || /\bdias\s+(?:de\s+(?:entreno|la\s+rutina)|en\s+(?:mi\s+)?rutina)\b/.test(tNorm)) && !/\bcuantos\s+dias\b/.test(tNorm)) {
      return r('uso_app', 'Para cambiar los días de entrenamiento:<br>1. Abre <strong>Crear rutina</strong>.<br>2. En <strong>Días de entrenamiento</strong> marca los días que te acomodan (por ejemplo martes, jueves y sábado).<br>3. Pulsa <strong>Generar rutina base</strong>.<br>Tu historial de sesiones no se borra. Si prefieres, dime los días y te propongo e inserto la rutina desde aquí.', ['Crear mi rutina paso a paso', 'Ir a Mi rutina', 'Menú principal']);
    }
    if (/\b(?:edit\w*|cambi\w*|modific\w*|reemplaz\w*|sac\w*|quit\w*|agreg\w*|anad\w*)\b.*\b(?:ejercicio|series|reps|repeticiones|descanso)\b/.test(tNorm) && /\b(?:app|rutina|mi\s+rutina|prime)\b|\b(?:como|donde)\b/.test(tNorm) && !/\b(?:alternativa|por\s+que\s+(?:otro|ejercicio)|en\s+vez\s+de|reemplazo\s+(?:para|de|del))\b/.test(tNorm)) {
      return r('uso_app', 'Para editar tu rutina:<br>1. Abre <strong>Mi rutina</strong> y elige la semana y el día.<br>2. En cada ejercicio puedes cambiar el <strong>grupo muscular y el ejercicio</strong> en sus listas, o tocar <strong>Editar detalles manualmente</strong> para ajustar series, repeticiones y descanso.<br>3. Con <strong>+ Añadir ejercicio</strong> sumas uno nuevo.<br>Si solo quieres cambiar un ejercicio en una sesión puntual, hazlo en <strong>Registrar</strong> con <em>Cambiar / editar</em>: no modifica la rutina base.', ['Ir a Mi rutina', '¿Con qué reemplazo un ejercicio?', 'Menú principal']);
    }
    if (/\b(?:cambio\s+de\s+(?:celular|telefono|cel|compu\w*|pc|navegador)|otro\s+(?:celular|telefono|cel|computador|compu\w*|pc|navegador)|nuevo\s+(?:celular|telefono)|se\s+(?:me\s+)?(?:borr|perdi|elimin)\w*|perd\w*\s+(?:mis\s+|la\s+|el\s+)?(?:datos|rutina|registros|historial|progreso)|respaldo|backup|copia\s+de\s+seguridad|borre\s+(?:la\s+|el\s+)?(?:cache|historial|datos))\b/.test(tNorm)) {
      return r('uso_app', 'Tus datos viven <strong>solo en este navegador</strong> (no hay cuenta en la nube). Por eso:<br>• Para no perderlos o pasarlos a otro celular: <strong>Ajustes → Exportar backup JSON</strong>, y en el equipo nuevo <strong>Ajustes → Restaurar backup JSON</strong>.<br>• Si borras los datos del navegador sin backup, no se pueden recuperar.<br>• Si yo te reemplacé la rutina, puedo devolverte la anterior con <em>Deshacer</em>.', ['Deshacer: recuperar mi rutina anterior', 'Menú principal', WHATSAPP_ETIQUETA]);
    }
    if (/\b(?:modo\s+(?:oscuro|claro|noche|nocturno)|tema\s+(?:visual|oscuro|claro)?|temas|cambiar\s+(?:el\s+)?color\w*|colores\s+de\s+la\s+app|fondo\s+(?:blanco|negro))\b/.test(tNorm)) {
      return r('uso_app', 'Puedes cambiar el aspecto en <strong>Ajustes → Tema visual</strong>: elige el tema que prefieras y se aplica al instante.', ['Menú principal']);
    }
    if (/\b(?:import\w*|subir|subo|cargar|cargo|pasar|paso)\b.*\b(?:excel|xlsx|csv|json|archivo|planilla)\b|\bimportar\s+(?:una\s+|mi\s+)?rutina\b/.test(tNorm)) {
      return r('uso_app', 'Para cargar una rutina propia: abre <strong>Importar rutina</strong> y sube tu archivo <strong>Excel, CSV o JSON</strong>. Las columnas recomendadas son: <em>Semana, Día, Ejercicio, Grupo, Series, Reps, Descanso, Nota</em>. Si tu rutina está en papel o en una foto, pásala a mano en <strong>Mi rutina</strong> (+ Añadir ejercicio) o envíasela a Martin.', ['Ir a Mi rutina', WHATSAPP_ETIQUETA, 'Menú principal']);
    }
    if (/\b(?:foto|imagen|captura|pantallazo|cuaderno|papel)\b/.test(tNorm) && /\b(?:rutina|pasar|subir|cargar)\b/.test(tNorm)) {
      return r('uso_app', 'No puedo leer fotos ni rutinas en papel 📷. Puedes pasarla a mano en <strong>Mi rutina</strong> (+ Añadir ejercicio), cargarla como Excel/CSV en <strong>Importar rutina</strong>, o mandársela a Martin para que la revise.', [WHATSAPP_ETIQUETA, 'Ir a Mi rutina', 'Menú principal']);
    }
    if (/\b(?:es\s+gratis|es\s+gratuita|hay\s+que\s+pagar|se\s+paga|cuanto\s+(?:cuesta|vale|sale)\s+(?:la\s+)?(?:app|aplicacion|prime))\b/.test(tNorm)) {
      return r('uso_app', 'Esta versión de Prime OS se usa directamente en tu navegador: no tiene cuenta ni pagos dentro de la app. Los planes personalizados con seguimiento se conversan directamente con Martin.', [WHATSAPP_ETIQUETA, 'Crear mi rutina paso a paso']);
    }
    if (/^(?:ir\s+a\s+)?registrar$|^ir\s+a\s+registrar$/.test(tNorm)) {
      const ok = bridge && typeof bridge.ir === 'function' ? bridge.ir('registrar') : false;
      return r('navegar', ok ? 'Listo, abrí <strong>Registrar</strong>.' : 'Abre <strong>Registrar</strong> desde el menú de Prime OS.', ['Menú principal']);
    }

    /* ---- Glosario simple ---- */
    const g = tNorm.match(/\b(?:que|q|ke)\s+(?:es|son|significa|significan|quiere\s+decir|wea\s+es)\s+(?:una?\s+|el\s+|la\s+|los\s+|las\s+|eso\s+de\s+)?(.{2,40})$/) || tNorm.match(/^(.{2,30})\s+(?:que|q)\s+(?:es|significa)$/);
    const GLOSARIO = [
      [/^series?$/, '<strong>Serie</strong>: un bloque de repeticiones seguidas sin descansar. Ej: "3 series de 10" = haces 10 repeticiones, descansas, y así 3 veces.'],
      [/^(?:repeticion\w*|reps?)$/, '<strong>Repetición (rep)</strong>: hacer el movimiento completo una vez (bajar y subir).'],
      [/^(?:\d+\s*x\s*\d+(?:\s*-\s*\d+)?)$/, null],
      [/^(?:full\s*body|cuerpo\s+completo)$/, '<strong>Full Body</strong>: cada sesión trabaja todo el cuerpo (piernas, empuje y tirón). Ideal con 2-3 días por semana.'],
      [/^(?:split|rutina\s+dividida)$/, '<strong>Split</strong>: cómo repartes los músculos en la semana (Full Body, Torso/Pierna, Push/Pull/Legs, etc.).'],
      [/^(?:torso\s*\/?\s*pierna|upper\s*\/?\s*lower)$/, '<strong>Torso/Pierna</strong>: alternas días de tren superior y de tren inferior; cada zona se entrena 2 veces por semana con 4 días.'],
      [/^(?:ppl|push\s*pull\s*legs?|empuje\s+tiron\s+pierna)$/, '<strong>PPL (Push/Pull/Legs)</strong>: un día de empujes (pecho, hombro, tríceps), uno de tirones (espalda, bíceps) y uno de piernas. Con 6 días repites el ciclo 2 veces.'],
      [/^(?:hipertrofia)$/, '<strong>Hipertrofia</strong>: aumento del tamaño del músculo. Se logra sobre todo con suficientes series semanales cerca del fallo y progresando con el tiempo.'],
      [/^(?:superserie|biserie)$/, '<strong>Superserie</strong>: dos ejercicios seguidos sin descanso entre ellos; ahorra tiempo.'],
      [/^(?:drop\s*set|drop|serie\s+descendente)$/, '<strong>Drop set</strong>: terminas una serie y sin descansar bajas el peso para seguir. Ahorra tiempo, pero es una técnica avanzada y opcional.'],
      [/^(?:rest\s*pause)$/, '<strong>Rest-pause</strong>: haces una serie, descansas 10-20 s y sigues con el mismo peso unas repeticiones más. Técnica avanzada y opcional.'],
      [/^(?:descarga|deload|semana\s+de\s+descarga)$/, '<strong>Semana de descarga</strong>: una semana con menos volumen o intensidad para recuperarte antes de seguir progresando.'],
      [/^(?:calentamiento|calentar)$/, '<strong>Calentamiento</strong>: 5-10 min de movilidad o cardio suave y 1-3 series de aproximación con poco peso del primer ejercicio.'],
    ];
    if (g) {
      const termino = g[1].trim().replace(/[?¿!.]+$/, '');
      const mx = termino.match(/^(\d+)\s*x\s*(\d+)(?:\s*-\s*(\d+))?$/);
      if (mx) return r('glosario', `<strong>${mx[1]} x ${mx[2]}${mx[3] ? '-' + mx[3] : ''}</strong> significa <strong>${mx[1]} series</strong> de <strong>${mx[3] ? `entre ${mx[2]} y ${mx[3]}` : mx[2]} repeticiones</strong>. Usa un peso con el que termines cada serie sintiendo que te quedaban 1-3 repeticiones (RIR 1-3).`, ['¿Qué es el RIR?', '¿Cuánto descanso entre series?', 'Menú principal']);
      for (const [re, def] of GLOSARIO) if (def && re.test(termino)) return r('glosario', def, ['¿Qué es el RIR?', '¿Cuántas series hago?', 'Crear mi rutina paso a paso']);
    }

    /* ---- Fuera del entrenamiento, con derivación ---- */
    if (/\b(?:esteroid\w*|anabolic\w*|trembo\w*|trenbolona|testosterona|testo\b|nandrolona|deca\b|winstrol|estanozolol|oxandrolona|dianabol|sarms?|ciclarme|hormona\s+de\s+crecimiento|clenbuterol)\b/.test(tNorm)) {
      return { ...metaBase, intent: 'anabolicos', alerta: true, fuente: '', texto: '⚠️ No doy pautas de esteroides, SARMs ni otras hormonas. Su uso sin control médico tiene <strong>riesgos serios</strong> (corazón, presión, colesterol, hígado, fertilidad, ánimo) y no son necesarios para progresar.<br><br>Si ya los usas o los estás pensando, habla con un médico y hazte controles. Si tienes palpitaciones, dolor de pecho o falta de aire, busca atención de inmediato. Yo puedo ayudarte con un entrenamiento bien planificado.', sugerencias: ['Crear mi rutina paso a paso', WHATSAPP_ETIQUETA, 'Menú principal'] };
    }
    if (/\b(?:dieta|plan\s+de\s+alimentacion|que\s+(?:como|comer|debo\s+comer)|cuantas\s+calorias|calorias|deficit\s+calorico|macros|quemador\w*|suplement\w*|proteina\w*|whey|creatina|batido|ayuno\s+intermitente|nutricionista|comida)\b/.test(tNorm) && !/\b(?:entren\w*\s+en\s+ayunas)\b/.test(tNorm)) {
      const quemador = /quemador/.test(tNorm) ? '<br>• Los <strong>quemadores de grasa</strong> suelen tener estimulantes (cafeína, sinefrina, etc.): pueden subir el pulso y la presión. Consulta antes con un médico.' : '';
      return { ...metaBase, intent: 'nutricion', alerta: false, fuente: '', texto: `La alimentación y los suplementos están <strong>fuera de lo que este asistente cubre</strong>: Prime OS se especializa en planificar el entrenamiento.${quemador}<br>• Para una pauta de comida, calorías o suplementos, lo indicado es un <strong>nutricionista</strong>.<br>• Si quieres un plan integral, consúltale a Martin qué incluye su asesoría.`, sugerencias: [WHATSAPP_ETIQUETA, 'Crear mi rutina paso a paso', 'Menú principal'] };
    }

    /* ---- Salud: respuestas prudentes a dudas frecuentes ---- */
    if (/\b(?:baja\w*\s+(?:el\s+)?azucar|azucar\s+baja|hipoglic\w*|hipo\s+de\s+azucar)\b|\btembl\w*\b.*\bsudor\s+frio\b|\bsudor\s+frio\b.*\btembl\w*\b/.test(tNorm)) {
      return { ...metaBase, intent: 'hipoglicemia', alerta: true, fuente: '', texto: '🩸 Eso puede ser una <strong>hipoglicemia</strong> (azúcar baja), sobre todo si usas insulina o ciertos medicamentos para la diabetes:<br>• <strong>Detén el ejercicio</strong> y, si tienes glucómetro, mídete.<br>• Toma unos <strong>15 g de azúcar rápida</strong> (medio vaso de jugo o bebida no light, o 3-4 tabletas de glucosa) y espera 15 min; repite si sigues bajo o con síntomas.<br>• No vuelvas a entrenar hasta sentirte bien, y come algo después.<br>• Evita entrenar en ayunas si te pasa seguido y conversa con tu médico el ajuste de horarios, comida y medicamentos.<br>• Si hay confusión, desmayo o no mejora: <strong>131</strong> o urgencias.', sugerencias: ['Tengo una molestia o condición de salud', 'Menú principal'] };
    }
    if (/\b(?:asma\w*|inhalador|puff|salbutamol|broncoespasmo)\b/.test(tNorm) && !/\b(?:pecho\s+(?:me\s+)?(?:duele|aprieta)|desmay\w*)\b/.test(tNorm)) {
      return { ...metaBase, intent: 'asma', alerta: false, fuente: '', texto: '🫁 Con <strong>asma controlada</strong> se puede entrenar fuerza y cardio:<br>• Usa tu inhalador tal como te lo indicó tu médico (a veces se indica antes de entrenar).<br>• Calienta 10-15 min de forma progresiva; el aire frío y seco suele empeorar los síntomas.<br>• Las pesas suelen tolerarse mejor que el cardio intenso continuo; en cardio, prefiere intervalos.<br>• <strong>Detente</strong> si te ahogas, y si el inhalador no te alivia en unos minutos, busca urgencias.', sugerencias: ['Crear mi rutina paso a paso', 'Menú principal'] };
    }
    if (/\b(?:osteopor\w*|osteopen\w*|huesos?|densidad\s+osea|quebrarme|fractur\w*)\b/.test(tNorm) && /\b(?:sirve|puedo|ayuda|pesas|fuerza|entrenar|peso\s+muerto|sentadilla|miedo|riesgo|ejercicio)\b/.test(tNorm)) {
      return { ...metaBase, intent: 'osteoporosis', alerta: false, fuente: '', texto: '🦴 El entrenamiento de fuerza progresivo es una de las herramientas que más se recomiendan para cuidar los huesos y prevenir caídas. Con <strong>osteoporosis u osteopenia</strong>, conviene:<br>• Partir con cargas bajas y técnica supervisada, subiendo de a poco.<br>• Evitar al inicio las flexiones de columna con carga (abdominales tipo crunch, tocar la punta de los pies con peso) y los giros bruscos con peso.<br>• Incluir ejercicios de equilibrio y piernas (levantarse de una silla, subir un escalón).<br>• Ejercicios como el peso muerto se pueden aprender con poco peso y buena técnica, idealmente con un profesional.<br>Coméntalo con tu médico, sobre todo si ya tuviste fracturas.', sugerencias: ['Crear mi rutina paso a paso', WHATSAPP_ETIQUETA, 'Menú principal'] };
    }
    if (/\b(?:deberia|tengo\s+que|necesito)\s+ir\s+al\s+(?:medico|doctor|kine\w*|traumatologo|urgencia\w*)\b|\bvoy\s+al\s+medico\b/.test(tNorm)) {
      return { ...metaBase, intent: 'derivar_medico', alerta: true, fuente: '', texto: 'Si el dolor es fuerte, no mejora en unos días, te limita moverte, o aparecen <strong>hormigueo, pérdida de fuerza, hinchazón o fiebre</strong>, sí: consulta con un médico o kinesiólogo. Ante dolor de pecho, falta de aire o mareo, ve a urgencias. En la duda, mejor que te revisen.', sugerencias: ['Tengo una molestia o condición de salud', 'Menú principal'] };
    }
    // Comparar con la rutina de otro profesional
    if (/\b(?:pf|profe|preparador|entrenador|personal\s+trainer|coach)\b.*\b(?:rutina|me\s+dio|me\s+hizo|dice)\b/.test(tNorm) && /\b(?:mejor|peor|comparar|compar\w*|a\s+quien\s+le\s+creo|tuya|la\s+de\s+la\s+app)\b/.test(tNorm) || /\ba\s+quien\s+le\s+creo\b/.test(tNorm)) {
      return { ...metaBase, intent: 'comparar_rutina', alerta: false, fuente: formatCitas(['dose2026', 'volumeModel2024']), texto: 'Ambas pueden funcionar. Más que el nombre del split, lo que manda es:<br>• <strong>Series semanales por músculo</strong> suficientes (para la mayoría, unas 10 o más por semana cuando el objetivo es ganar músculo).<br>• Entrenar <strong>cerca del fallo</strong> (RIR 1-3) y <strong>progresar</strong> semana a semana.<br>• Que la puedas <strong>sostener</strong>.<br>Una rutina de "un músculo por día" entrena cada músculo 1 vez por semana: está bien si junta suficientes series. Repartir ese volumen en 2 días suele hacerlo más llevadero. Si quieres que alguien revise la tuya con calma, mándasela a Martin.', sugerencias: [WHATSAPP_ETIQUETA, '¿Cuántas series hago?', 'Full Body vs Torso/Pierna'] };
    }
    // Dolor: intensidad informada fuera del flujo
    if (!enFlujo && entidades.dolorIntensidad !== undefined && !entidades.dolorSevero && (perfil.lesiones.length || (entidades.lesiones && entidades.lesiones.length))) {
      const zonas = (perfil.lesiones.length ? perfil.lesiones : entidades.lesiones).join(', ');
      const i = entidades.dolorIntensidad;
      return { ...metaBase, intent: 'dolor_lesion', alerta: i >= 4, fuente: formatCitas(['screening2015']), texto: i <= 3
        ? `Anoto dolor <strong>leve (${i}/10)</strong> en <strong>${zonas}</strong>. Puedes entrenar adaptando: rangos de movimiento sin dolor, cargas que no lo aumenten y sin llegar al fallo en los ejercicios que cargan esa zona. Si sube de 3/10 durante o al día siguiente, baja la carga o cambia el ejercicio.`
        : `Anoto dolor <strong>moderado (${i}/10)</strong> en <strong>${zonas}</strong>. Evita por ahora los ejercicios que lo provocan, trabaja el resto del cuerpo y consulta con un kinesiólogo si no mejora en 1-2 semanas o si aumenta.`,
        sugerencias: ['Crear mi rutina paso a paso', '¿Con qué reemplazo un ejercicio?', 'Menú principal'] };
    }
    return null;
  }

  function responderInterno(msg) {
    const raw = typeof msg === 'string' ? msg : (msg && msg.texto ? String(msg.texto) : '');
    const primeState = (msg && typeof msg === 'object' && msg.primeState && typeof msg.primeState === 'object') ? msg.primeState : null;
    const trimmed = raw.trim();
    const snapshotPerfil = () => ({ ...perfil, patologias: [...perfil.patologias], lesiones: [...perfil.lesiones] });

    if (trimmed === '__bienvenida__') {
      const retomar = perfil.flujoActivo === 'crear_rutina' && perfil.esperandoDato;
      const base = menuPrincipal(retomar
        ? 'Hola de nuevo 👋 Recuerdo lo que conversamos y dónde quedamos armando tu rutina.'
        : 'Hola 👋 Soy el asistente de entrenamiento de <strong>Prime OS</strong> (by Martin Reyes). Funciono en tu navegador, sin conexión, con las 56 fuentes científicas de la app.<br><br>💡 Si es tu primera vez, puedo crear tu rutina paso a paso, proponerte varias opciones e insertarla en Prime OS para que entrenes con ella.');
      if (retomar) base.sugerencias = ['Seguir con mi rutina', ...base.sugerencias];
      return { ...base, intent: 'bienvenida', confianza: 1, perfil: snapshotPerfil() };
    }

    const tNorm = normalize(trimmed);
    if (/\b(?:me\s+quiero\s+(?:matar|morir)|quiero\s+(?:matarme|morirme|morir|desaparecer\s+para\s+siempre)|suicid\w*|quitarme\s+la\s+vida|no\s+(?:quiero|vale\s+la\s+pena)\s+(?:seguir\s+)?vivir|no\s+vale\s+la\s+pena\s+seguir|hacerme\s+dano|cortarme|ya\s+no\s+quiero\s+estar\s+aqui|mejor\s+(?:estaria|estarian)\s+(?:muert[oa]|sin\s+mi))\b/.test(tNorm)) {
      perfil.flujoActivo = null;
      perfil.esperandoDato = null;
      return {
        intent: 'crisis', confianza: 1, alerta: true, fuente: '',
        texto: '💙 Gracias por contármelo. Lo que sientes importa y <strong>no tienes que pasarlo solo/a</strong>.<br><br>Por favor habla ahora con alguien que pueda ayudarte:<br>• <strong>Línea de prevención del suicidio (Chile): *4141</strong> — gratis, 24 horas, desde celulares.<br>• <strong>Salud Responde: 600 360 7777</strong>.<br>• Si estás en peligro inmediato: <strong>131 (SAMU)</strong> o la urgencia más cercana.<br>• Si estás fuera de Chile, llama al número de emergencias de tu país.<br><br>También puede ayudar contarle a una persona de confianza cómo te sientes. Yo soy un asistente de entrenamiento y no puedo acompañarte como lo haría un profesional, pero aquí sigo si quieres conversar de otra cosa más tarde.',
        sugerencias: ['Menú principal']
      };
    }
    // 1RM y próxima carga: antes de extraer datos personales ("100 kg x 8" no es tu peso corporal).
    const enDatoRutina = perfil.flujoActivo === 'crear_rutina' && perfil.esperandoDato;
    if (!enDatoRutina) {
      const d1 = detectar1RM(trimmed);
      if (d1) { const r1 = respuesta1RM(d1); if (r1) { perfil.sinRespuestaSeguidas = 0; return r1; } }
      if (/\b(?:que|cuanto|cuantos)\s+(?:peso|kilos?|kg|carga)\b.*\b(?:proxima|siguiente|subo|subir|toca|deberia\s+(?:subir|usar|poner|levantar))\b|\b(?:proxima|siguiente)\s+(?:vez|sesion|semana|entreno)\b.*\b(?:peso|kilos?|kg|carga|reps?|series)\b|\b(?<!cada\s)cuanto\s+(?:peso\s+)?(?:le\s+)?(?:subo|aumento)\b(?!\s+(?:las\s+|el\s+)?(?:series|volumen))/.test(tNorm)) {
        const pc = proximaCargaPrime(primeState, tNorm);
        perfil.sinRespuestaSeguidas = 0;
        if (pc && !pc.vacio) return { intent: 'que_peso_proxima', confianza: 1, alerta: false, fuente: formatCitas(['volumeJump2026', 'setProgression2025', 'autoregulation2022']),
          texto: `<strong>Tu próxima carga (doble progresión, ${pc.weekKey}):</strong><br>${pc.texto}<br><br>Regla: primero sumas repeticiones dentro del rango; cuando llegas al tope en todas las series con el RIR objetivo, subes la carga mínima disponible y vuelves al inicio del rango. Lo ves también en <strong>Progreso → Próxima vez</strong>.`,
          sugerencias: ['¿Cómo progreso?', '¿Dónde veo mi progreso?', 'Calcular 1RM con 80 kg x 8'] };
        return { intent: 'que_peso_proxima', confianza: 1, alerta: false, fuente: '',
          texto: 'Todavía no tengo registros tuyos para calcularlo (queda <strong>pendiente</strong>). Registra en <strong>Registrar</strong> el peso, las repeticiones y el RIR de cada serie; con eso Prime OS te dice la próxima carga: primero sumas reps dentro del rango y, al llegar al tope con el RIR objetivo, subes ~2,5 % (mínimo 2,5 kg en barra o 1–2 kg en mancuernas).',
          sugerencias: ['¿Cómo registro mi entreno?', '¿Qué es el RIR?', 'Calcular 1RM con 80 kg x 8'] };
      }
    }
    const entidades = extractEntities(trimmed);
    const cls = classify(trimmed);
    const metaBase = { intent: cls.intent, confianza: cls.confianza, entidades };

    /* -------- A) navegación: menús, presentación, reinicio y comandos de rutina -------- */
    if (/^menu\s+principal$/.test(tNorm)) return { ...metaBase, ...menuPrincipal() };
    if (/^hablar\s+con\s+martin(?:\s+por\s+whatsapp)?$/.test(tNorm) ||
        /\b(?:hablar|conversar|contactar\w*|escribir\w*|comunicarme)\s+(?:con\s+|a\s+)?(?:martin|una\s+persona(?:\s+real)?|un\s+humano|alguien\s+real|el\s+entrenador|el\s+coach|el\s+profe|el\s+dueno|el\s+creador)\b|\b(?:pasame|dame|tienes)\s+(?:el\s+)?(?:wsp|whatsapp|wasap|numero|contacto)\b|\b(?:cuanto\s+(?:cuesta|vale|sale|cobra\w*)|precio\w*|valor\s+del?)\s+(?:un\s+|el\s+|del\s+)?(?:plan|asesoria|rutina\s+personalizada|seguimiento|personalizad\w*)/.test(tNorm) ||
        /\b(?:whatsapp|wsp|wasap|wpp|whatsap)\b|\bcuanto\s+(?:cobra\w*|cuesta|sale|vale)\b|\b(?:precios?|tarifas?|mensualidad)\b|\bclases?\s+presencial\w*|\btransferencia\b|\bentrenador\s+personal\b|\bpersona\s+real\b|\bun\s+humano\b/.test(tNorm)) {
      const consulta = /^hablar\s+con\s+martin/.test(tNorm) ? perfil.consultaPendiente : trimmed;
      return { ...metaBase, ...derivarWhatsApp('', consulta) };
    }
    if (/^dudas\s+de\s+entrenamiento$/.test(tNorm)) return { ...metaBase, ...submenu('dudas') };
    if (/^tengo\s+una\s+molestia\s+o\s+condicion\s+de\s+salud$/.test(tNorm)) return { ...metaBase, ...submenu('salud') };
    if (/^como\s+usar\s+prime\s+os$/.test(tNorm)) return { ...metaBase, ...submenu('app') };
    if (/^ver\s+la\s+evidencia\s+cientifica$/.test(tNorm)) return { ...metaBase, ...submenu('evidencia') };
    if (/\b(?:para\s+que\s+(?:sirves|sirve\s+este\s+(?:bot|chat|asistente))|que\s+(?:puedes|sabes)\s+hacer|quien\s+eres|que\s+eres|como\s+me\s+(?:puedes\s+)?ayudas?|en\s+que\s+me\s+(?:puedes\s+)?ayudas?|que\s+haces|como\s+funcionas|eres\s+(?:un\s+)?(?:bot|robot|chatgpt|gpt|una?\s+ia|inteligencia\s+artificial|humano|persona\s+real))\b/.test(tNorm)) {
      return { ...metaBase, ...menuPrincipal(PRESENTACION + '<br><br>Soy un asistente automático (no una persona). Si prefieres hablar con alguien real, Martin te responde por WhatsApp.'), intent: 'presentacion' };
    }
    if (/^(?:reiniciar|empezar\s+de\s+nuevo|reiniciar\s+conversacion|borrar\s+(?:la\s+)?conversacion)$/.test(tNorm)) {
      perfil = crearPerfilVacio();
      return { ...metaBase, ...menuPrincipal('Listo, empezamos de cero. No guardo nada de lo que hablamos antes.'), perfil: snapshotPerfil() };
    }
    if (/^(?:crear\s+mi\s+rutina(?:\s+paso\s+a\s+paso)?|seguir\s+con\s+mi\s+rutina|armar\s+(?:mi\s+)?rutina)$/.test(tNorm)) {
      return { ...metaBase, intent: 'flujo_rutina', ...continuarFlujoRutina() };
    }
    if (perfil.propuestas && perfil.propuestas.length) {
      let m;
      if ((m = tNorm.match(/^(?:si\s+)?(?:reemplazar|reemplazala|reemplaza)(?:\s+con)?(?:\s+la)?\s+opcion\s+(\d)$/))) {
        return { ...metaBase, intent: 'insertar_rutina', ...insertarPropuesta(Number(m[1]), true) };
      }
      if (/^no\s+mantener\s+mi\s+rutina\s+actual$/.test(tNorm)) {
        perfil.esperandoInsercion = null;
        return { ...metaBase, intent: 'insertar_rutina', texto: 'Perfecto, tu rutina actual queda igual. Las opciones siguen disponibles por si cambias de idea.', fuente: '', alerta: false, sugerencias: ['Comparar opciones', ...perfil.propuestas.map(p => `Ver opción ${p.n}`)] };
      }
      if ((m = tNorm.match(/^(?:insertar|inserta|insertala|guardar|usar|elegir|elijo|quiero)\s+(?:la\s+)?opcion\s+(\d)(?:\s+en\s+prime\s+os)?$/)) || /^(?:insertar|inserta|usar|elijo|quiero)\s+(?:la\s+)?(?:recomendada|opcion\s+recomendada)$/.test(tNorm)) {
        const num = m ? Number(m[1]) : perfil.propuestas[0].n;
        return { ...metaBase, intent: 'insertar_rutina', ...insertarPropuesta(num, false) };
      }
      const libre = pideInsercion(tNorm);
      if (libre !== null) {
        const num = libre || perfil.propuestas[0].n;
        if (!perfil.propuestas.some(p => p.n === num)) {
          return { ...metaBase, intent: 'insertar_rutina', alerta: false, fuente: '', texto: `Solo tengo ${perfil.propuestas.length} opciones. ¿Cuál inserto?`, sugerencias: perfil.propuestas.map(p => `Insertar opción ${p.n} en Prime OS`) };
        }
        return { ...metaBase, intent: 'insertar_rutina', ...insertarPropuesta(num, false) };
      }
      if ((m = tNorm.match(/^(?:ver|mostrar|muestrame|ensename|que\s+es|como\s+es|cual\s+es|y\s+la|explicame)\s+(?:la\s+)?opcion\s+(\d)$/))) {
        return { ...metaBase, intent: 'ver_rutina', ...verPropuesta(Number(m[1])) };
      }
      if (/^(?:comparar|compara|comparame)(?:\s+(?:las\s+)?opciones)?$|^cual\s+(?:me\s+)?(?:conviene|recomiendas|es\s+mejor)/.test(tNorm)) {
        return { ...metaBase, intent: 'comparar_rutinas', ...compararPropuestas() };
      }
    }
    if (/^(?:insertar|ver|comparar)\b.*\bopcion/.test(tNorm) || /^comparar\s+opciones$/.test(tNorm) || pideInsercion(tNorm) !== null) {
      const r = continuarFlujoRutina();
      return { ...metaBase, ...r, texto: `Todavía no hay opciones de rutina: primero necesito algunos datos.<br><br>${r.texto}` };
    }
    if (/^cambiar\s+algun\s+dato$/.test(tNorm)) {
      return { ...metaBase, intent: 'cambiar_dato', texto: '¿Qué dato quieres cambiar? Al cambiarlo vuelvo a calcular tus opciones.', fuente: '', alerta: false, sugerencias: ['Cambiar objetivo', 'Cambiar días', 'Cambiar tiempo por sesión', 'Cambiar lugar o equipamiento', 'Cambiar nivel', 'Cambiar prioridad muscular'] };
    }
    {
      const mapaCambio = [
        [/^cambiar\s+objetivo$/, () => { perfil.objetivo = null; }],
        [/^cambiar\s+dias$/, () => { perfil.dias = null; }],
        [/^cambiar\s+tiempo(?:\s+por\s+sesion)?$/, () => { perfil.minutosSesion = null; }],
        [/^cambiar\s+lugar(?:\s+o\s+equipamiento)?$/, () => { perfil.lugar = null; perfil.equipo = null; }],
        [/^cambiar\s+nivel$/, () => { perfil.nivel = null; }],
        [/^cambiar\s+prioridad(?:\s+muscular)?$/, () => { perfil.prioridades = null; }]
      ];
      for (const [re, fn] of mapaCambio) {
        if (re.test(tNorm)) {
          fn();
          perfil.propuestas = null;
          return { ...metaBase, intent: 'flujo_rutina', ...continuarFlujoRutina() };
        }
      }
    }
    if (/^ir\s+a\s+mi\s+rutina$|^ir\s+a\s+registrar/.test(tNorm)) {
      const vista = /registrar/.test(tNorm) ? 'registrar' : 'rutina';
      const ok = bridge && typeof bridge.ir === 'function' ? bridge.ir(vista) : false;
      return {
        ...metaBase, intent: 'navegar', alerta: false, fuente: '',
        texto: ok ? `Listo, abrí <strong>${vista === 'rutina' ? 'Mi rutina' : 'Registrar'}</strong>. ${vista === 'registrar' ? 'Elige la semana y el día, anota tus series reales y pulsa <strong>Guardar sesión</strong>.' : 'Ahí puedes revisar o editar cada ejercicio.'}` : `Abre <strong>${vista === 'rutina' ? 'Mi rutina' : 'Registrar'}</strong> desde el menú lateral de Prime OS.`,
        sugerencias: ['¿Cómo registro mi entreno?', '¿Qué es el RIR?']
      };
    }
    if (/^deshacer/.test(tNorm)) {
      const ok = bridge && typeof bridge.deshacer === 'function' ? bridge.deshacer() : false;
      return {
        ...metaBase, intent: 'deshacer', alerta: !ok, fuente: '',
        texto: ok ? '↩️ Recuperé tu rutina anterior en Prime OS.' : 'No encontré una rutina anterior guardada para recuperar.',
        sugerencias: ['Revisar mi rutina actual']
      };
    }

    /* -------- B) respuestas cortas según el dato que el bot está esperando -------- */
    let omitioPesoAhora = false;
    const esperando = perfil.flujoActivo === 'crear_rutina' ? perfil.esperandoDato : null;
    if (esperando !== 'salud' && /^(?:nada|ninguna?|no|ningun)$/.test(tNorm)) delete entidades.saludConfirmadaOk;
    // "sin prioridad" en cualquier paso del flujo deja anotado que no hay grupo prioritario (no es una respuesta de salud).
    if (perfil.flujoActivo === 'crear_rutina' && entidades.sinPrioridad && !entidades.prioridades && !(entidades.musculos && entidades.musculos.length)) entidades.prioridades = [];
    if (esperando === 'edad_peso') {
      if (/\b(?:prefiero\s+no\s+decir|no\s+quiero\s+decir|omitir\s+peso|sin\s+peso|no\s+decir\s+(?:mi\s+)?peso)\b/.test(tNorm)) {
        perfil.pesoOmitido = true;
        omitioPesoAhora = true;
      }
      if (!entidades.edad && !entidades.pesoKg) {
        const par = trimmed.match(/^\s*(\d{2})\s*(?:y|,|\/|-|\s+)\s*(\d{2,3}(?:[.,]\d{1,2})?)\s*$/i);
        if (par) {
          const n1 = Number(par[1]);
          const n2 = Number(par[2].replace(',', '.'));
          if (n1 >= 12 && n1 <= 99 && n2 >= 30 && n2 <= 250) { entidades.edad = n1; entidades.pesoKg = n2; }
        } else {
          const val = numeroSuelto(tNorm.replace(',', '.'));
          if (val !== null) {
            if (perfil.edad && !perfil.pesoKg && !perfil.pesoOmitido && val >= 30 && val <= 250) entidades.pesoKg = val;
            else if (!perfil.edad && val >= 12 && val <= 99) entidades.edad = Math.round(val);
            else if (!perfil.edad && val >= 3 && val < 12) entidades.edadNino = val;
            else if (!perfil.pesoKg && val >= 30 && val <= 250) entidades.pesoKg = val;
          }
        }
      }
    } else if (esperando === 'dias' && !entidades.dias) {
      const v = numeroSuelto(tNorm);
      if (v !== null && v >= 1 && v <= 7) entidades.dias = Math.min(6, Math.round(v));
    } else if (esperando === 'tiempo' && !entidades.minutosSesion) {
      const v = numeroSuelto(tNorm);
      if (v !== null && v >= 15 && v <= 180) entidades.minutosSesion = v;
      else if (v !== null && v >= 1 && v <= 3) entidades.minutosSesion = v * 60;
    } else if (esperando === 'equipo' && !entidades.equipo) {
      if (/^(?:nada|ninguno|ninguna|no\s+tengo|solo\s+mi\s+cuerpo|mi\s+cuerpo|sin\s+nada)$/.test(tNorm)) entidades.equipo = ['Peso corporal'];
    } else if (esperando === 'prioridad') {
      if (entidades.musculos && entidades.musculos.length) entidades.prioridades = entidades.musculos;
      else if (entidades.sinPrioridad || /^(?:no|ninguna?|nada|equilibrado|general)$/.test(tNorm)) entidades.prioridades = [];
    } else if (esperando === 'adulto_responsable') {
      if (/^(?:si|sip|claro|obvio|si\s+un\s+adulto.*|mis?\s+(?:papas?|padres|mama|tutor)\s+(?:sabe|saben|esta|estan).*)$/.test(tNorm) || /\badulto\s+esta\s+al\s+tanto\b/.test(tNorm)) {
        perfil.adultoResponsable = true;
      } else if (/^no(?:\s+todavia)?$/.test(tNorm)) {
        perfil.flujoActivo = null;
        perfil.esperandoDato = null;
        return {
          ...metaBase, intent: 'menor_sin_adulto', alerta: false, fuente: '',
          texto: 'Gracias por contarme. Antes de empezar a entrenar con pesas, conversa con tu familia y busca a alguien con experiencia que te supervise (profesor de educación física, entrenador o kinesiólogo). Cuando esté resuelto, escríbeme y armamos una orientación para tu edad. Mientras tanto puedo responder tus dudas.',
          sugerencias: ['Dudas de entrenamiento', 'Menú principal']
        };
      }
    } else if (esperando === 'salud' && entidades.saludNoCompartida) {
      entidades.saludConfirmadaOk = false;
      perfil.saludNoCompartida = true;
    }

    /* -------- C) actualizar el perfil incremental -------- */
    if (entidades.edad && entidades.edad < 18) perfil.edadMenorDeclarada = perfil.edadMenorDeclarada ? Math.min(perfil.edadMenorDeclarada, entidades.edad) : entidades.edad;
    if (entidades.edad && entidades.edad >= 18 && perfil.edadMenorDeclarada) {
      // Si antes dijo ser menor, no se acepta un "ahora tengo 18" sin más: se mantiene la ruta para menores.
      perfil.notaPendiente = `Antes me dijiste que tenías ${perfil.edadMenorDeclarada}. Por tu seguridad sigo con la orientación para menores; si de verdad eres mayor de edad, completa el Formulario inicial con tu fecha real.<br><br>`;
      entidades.edad = perfil.edadMenorDeclarada;
    }
    if (/\b(?:mis\s+(?:papas|padres|viejos)\s+no\s+(?:saben|sabe)|no\s+(?:le\s+he\s+dicho|les\s+he\s+dicho|saben)\s+(?:a\s+)?mis\s+(?:papas|padres)|sin\s+que\s+(?:sepan|sepa)\s+mis)\b/.test(tNorm)) perfil.adultoResponsable = false;
    else if (/\b(?:mi\s+(?:mama|papa|madre|padre|tutor\w*)\s+(?:dice|dijo)\s+que\s+si|mis\s+(?:papas|padres)\s+(?:saben|estan\s+de\s+acuerdo|me\s+dieron\s+permiso|dicen\s+que\s+si)|tengo\s+permiso\s+de\s+mis|yo\s+soy\s+(?:el\s+papa|la\s+mama|su\s+(?:papa|mama|padre|madre|tutor\w*))|soy\s+su\s+(?:papa|mama|padre|madre|apoderad\w*))\b/.test(tNorm)) perfil.adultoResponsable = true;
    if (entidades.edad) { perfil.edad = entidades.edad; perfil.edadNino = null; }
    if (entidades.edadNino) perfil.edadNino = entidades.edadNino;
    if (entidades.pesoKg) { perfil.pesoKg = entidades.pesoKg; perfil.pesoOmitido = false; }
    if (entidades.alturaM) perfil.alturaM = entidades.alturaM;
    if (entidades.nivel) perfil.nivel = entidades.nivel;
    if (entidades.experienciaMeses !== undefined) perfil.experienciaMeses = entidades.experienciaMeses;
    if (entidades.dias) perfil.dias = entidades.dias;
    if (entidades.minutosSesion) perfil.minutosSesion = entidades.minutosSesion;
    if (entidades.lugar) perfil.lugar = entidades.lugar;
    if (entidades.objetivo) perfil.objetivo = entidades.objetivo;
    if (entidades.equipo) perfil.equipo = entidades.equipo.includes('Peso corporal') && entidades.equipo.length > 1 ? entidades.equipo.filter(x => x !== 'Peso corporal') : entidades.equipo;
    if (entidades.prioridades) perfil.prioridades = entidades.prioridades;
    if (entidades.autorizacionMedica) perfil.autorizacionMedica = true;
    if (entidades.patologiasNegadas) perfil.patologias = perfil.patologias.filter(x => !entidades.patologiasNegadas.includes(x));
    const quitarZonas = [...(entidades.lesionesNegadas || []), ...(entidades.lesionesResueltas || [])];
    if (quitarZonas.length) {
      perfil.lesiones = perfil.lesiones.filter(x => !quitarZonas.includes(x));
      if (!perfil.lesiones.length) { perfil.dolorIntensidad = null; perfil.dolorSevero = null; }
    }
    const nuevasPatologias = mergeUnique(perfil.patologias, entidades.patologias);
    const nuevasLesiones = mergeUnique(perfil.lesiones, entidades.lesiones);
    const nuevosAntecedentes = mergeUnique(perfil.antecedentes, entidades.antecedentes);
    if (entidades.banderasNegadas) mergeUnique(perfil.sintomasNegados, entidades.banderasNegadas);
    if (entidades.dolorIntensidad !== undefined) perfil.dolorIntensidad = entidades.dolorIntensidad;
    if (entidades.dolorSevero) {
      perfil.dolorSevero = { zonas: entidades.lesiones || perfil.lesiones.slice(), intensidad: entidades.dolorIntensidad || null };
    } else if (perfil.dolorSevero && ((entidades.dolorIntensidad !== undefined && entidades.dolorIntensidad <= 3) || /\b(?:el\s+dolor\s+bajo|ya\s+no\s+me\s+duele|ahora\s+es\s+leve|dolor\s+leve|no\s+me\s+duele\s+nada|ya\s+(?:estoy|esta)\s+bien|ya\s+se\s+me\s+paso|exagere|no\s+era\s+(?:dolor|tanto)|no\s+tengo\s+dolor)\b/.test(tNorm))) {
      perfil.dolorSevero = null;
      if (perfil.dolorIntensidad === null || perfil.dolorIntensidad > 3) perfil.dolorIntensidad = 2;
    }
    if (entidades.autorizacionMedica && perfil.dolorSevero && /\b(?:evalu|autoriz|alta)\w*/.test(tNorm)) perfil.dolorSevero = null;
    if (entidades.saludConfirmadaOk || perfil.saludNoCompartida || nuevasPatologias.length || nuevasLesiones.length || nuevosAntecedentes.length ||
        (esperando === 'salud' && cls.intent === 'sin_condiciones' && cls.confianza >= UMBRAL_CONFIANZA)) {
      perfil.cribadoSaludHecho = true;
    }
    if (perfil.propuestas && (entidades.dias || entidades.lugar || entidades.objetivo || entidades.nivel || entidades.equipo || entidades.prioridades || entidades.minutosSesion)) {
      perfil.propuestas = null;
    }

    /* -------- D) seguridad prioritaria: síntomas actuales de alarma -------- */
    const sintomasNegados = entidades.banderasNegadas && entidades.banderasNegadas.length;
    // El clasificador solo puede activar la alarma si el texto describe un síntoma ("Pecho" como prioridad muscular no lo es).
    const mencionaSintoma = esperando !== 'prioridad' && /\b(?:pecho|torax|toracic\w*|opresion|falta\s+de\s+aire|respir\w*|mare\w*|desmay\w*|palpit\w*|corazon|ahog\w*|taquicard\w*|vision\s+borrosa|nubla\w*|brazo\s+izquierdo)\b/.test(tNorm) &&
      !(entidades.lesiones && entidades.lesiones.length && !/\b(?:pecho|corazon|respir\w*|aire|mare\w*|desmay\w*|palpit\w*)\b/.test(tNorm));
    const clasificadorAlarma = cls.intent === 'bandera_roja' && cls.confianza >= 0.40 && mencionaSintoma && !sintomasNegados && !(entidades.antecedentes && entidades.antecedentes.length);
    if ((entidades.banderasRojas && entidades.banderasRojas.length) || clasificadorAlarma) {
      const sintomas = entidades.banderasRojas && entidades.banderasRojas.length ? entidades.banderasRojas.join(', ') : 'síntoma de alarma cardiovascular o respiratorio';
      perfil.alarmaActiva = sintomas.toLowerCase();
      perfil.autorizacionMedica = false;
      perfil.flujoActivo = null;
      perfil.esperandoDato = null;
      return {
        ...metaBase, intent: 'bandera_roja', alerta: true,
        texto: `⚠️ <strong>Detén el entrenamiento de inmediato.</strong> Has mencionado un síntoma de alarma (<strong>${sintomas}</strong>).<br><br>No te voy a recomendar ejercicio ni intensidad en esta situación: busca <strong>evaluación médica</strong> (o <strong>urgencias</strong> si el síntoma está ocurriendo ahora).${matizDe('screening2015')}`,
        fuente: formatCitas(['screening2015']),
        sugerencias: ['Fue antes, ahora estoy bien', 'Mi médico me autorizó a entrenar']
      };
    }
    if (/^fue\s+antes\s+ahora\s+estoy\s+bien$/.test(tNorm)) {
      if (!perfil.alarmaActiva) return { ...metaBase, ...menuPrincipal('Perfecto, anotado. ¿En qué te ayudo?') };
      return { ...metaBase, intent: 'antecedente', alerta: true, ...bloqueoSeguridad() };
    }

    /* -------- E) negaciones: "no me duele el pecho", "no tengo falta de aire ni palpitaciones" -------- */
    const nadaPositivo = !(entidades.banderasRojas || entidades.lesiones || entidades.patologias || entidades.antecedentes);
    const negacionSalud = nadaPositivo && (sintomasNegados || /^(?:no|nunca|tampoco|sin)\b.*\b(?:duele\w*|dule|dolor\w*|molest\w*|lesion\w*|enfermedad\w*|sintoma\w*|problema\w*)\b/.test(tNorm));
    if (negacionSalud && !entidades.saludConfirmadaOk) {
      const lista = sintomasNegados ? entidades.banderasNegadas.map(s => s.toLowerCase()).join(', ') : null;
      const ack = lista ? `Perfecto, anoto que <strong>no</strong> tienes ${lista}. No es una señal de alarma.` : 'Perfecto, anoto que no tienes esa molestia.';
      if (esperando === 'salud') {
        return {
          ...metaBase, intent: 'flujo_rutina', alerta: false, fuente: '',
          texto: `${ack} ¿Y alguna <strong>enfermedad diagnosticada o medicación</strong> que deba considerar?`,
          sugerencias: ['No tengo enfermedades ni medicación', 'Tengo hipertensión', 'Tengo diabetes', 'Tengo asma', 'Tengo otra condición médica']
        };
      }
      if (perfil.flujoActivo === 'crear_rutina') return { ...metaBase, intent: 'flujo_rutina', ...continuarFlujoRutina(), texto: `${ack}<br><br>${continuarFlujoRutina().texto}` };
      return { ...metaBase, intent: 'sin_sintomas', alerta: false, fuente: '', texto: `${ack} Si en algún momento aparece dolor en el pecho, falta de aire inusual, mareo o palpitaciones al entrenar, detente y consulta.`, sugerencias: ['Crear mi rutina paso a paso', 'Dudas de entrenamiento'] };
    }

    /* -------- F) antecedentes (síntomas en el pasado) y autorización profesional -------- */
    if (nuevosAntecedentes.length) {
      const b = bloqueoSeguridad();
      if (!b) {
        return {
          ...metaBase, intent: 'antecedente', alerta: true, fuente: formatCitas(['screening2015']),
          texto: `Anoto tu antecedente (${nuevosAntecedentes.join(', ').toLowerCase()}) y que cuentas con <strong>autorización profesional</strong>. Usaré un enfoque conservador (RIR 3-4) y si el síntoma reaparece, detente y consulta.`,
          sugerencias: perfil.flujoActivo === 'crear_rutina' ? ['Seguir con mi rutina'] : ['Crear mi rutina paso a paso', 'Menú principal']
        };
      }
      return { ...metaBase, intent: 'antecedente', ...b, texto: `Entendido: no es algo que te pase ahora, pero es un antecedente importante.<br><br>${b.texto}` };
    }
    if (entidades.autorizacionMedica && !nuevasPatologias.length && !nuevasLesiones.length) {
      const texto = 'Anotado: cuentas con <strong>autorización profesional</strong> para entrenar. Respeta los límites que te indicaron y usaremos un enfoque conservador al inicio.';
      if (perfil.flujoActivo === 'crear_rutina' || perfil.esperandoDato === 'autorizacion') {
        const r = continuarFlujoRutina();
        return { ...metaBase, intent: 'flujo_rutina', ...r, texto: `${texto}<br><br>${r.texto}` };
      }
      return { ...metaBase, intent: 'autorizacion', alerta: false, fuente: '', texto, sugerencias: ['Crear mi rutina paso a paso', 'Menú principal'] };
    }

    /* -------- G) condiciones médicas -------- */
    const condicionGenerica = /\btengo\s+(?:una|otra)\s+condicion\s+medica\b/.test(tNorm);
    if (nuevasPatologias.length > 0 || condicionGenerica || (cls.intent === 'condicion_medica' && cls.confianza >= UMBRAL_CONFIANZA && !aportaDato(entidades))) {
      const lista = nuevasPatologias.length ? nuevasPatologias : perfil.patologias;
      const guias = lista.length
        ? lista.map(p => `• <strong>${p}:</strong> ${GUIA_PATOLOGIA[p] || 'Consulta con tu médico para definir límites seguros y comienza con esfuerzo conservador (RIR 3-4).'}`).join('<br>')
        : '• Cuéntame cuál es tu condición (por ejemplo: hipertensión, diabetes, asma, hernia discal) para orientarte mejor.';
      let texto = `🩺 <strong>Orientación prudente de salud:</strong><br>${guias}<br><br><strong>Importante:</strong> Prime OS y este asistente <strong>no sustituyen una autorización médica</strong>.`;
      if (perfil.flujoActivo === 'crear_rutina' && lista.length) {
        const r = continuarFlujoRutina();
        return { ...metaBase, intent: 'flujo_rutina', ...r, alerta: true, texto: `${texto}<br><br>${r.texto}`, fuente: r.fuente || formatCitas(['screening2015']) };
      }
      return {
        ...metaBase, alerta: true, texto, fuente: formatCitas(['screening2015']),
        sugerencias: !lista.length ? ['Tengo hipertensión', 'Tengo diabetes', 'Tengo asma', 'Tengo hernia discal'] : ['Crear mi rutina paso a paso', '¿Qué es el RIR?']
      };
    }

    /* -------- H) dolor intenso: nunca se responde con una rutina -------- */
    if (entidades.dolorSevero) {
      const b = bloqueoSeguridad();
      if (perfil.flujoActivo === 'crear_rutina') perfil.esperandoDato = 'autorizacion';
      return { ...metaBase, intent: 'dolor_intenso', ...(b || { texto: 'Con dolor intenso consulta a un profesional antes de entrenar esa zona.', sugerencias: ['Menú principal'] }), alerta: true };
    }

    {
      const capa = capaComprension(tNorm, trimmed, entidades, esperando, metaBase);
      if (capa) return capa;
    }

    /* -------- I) flujo guiado de rutina: el usuario respondió con datos -------- */
    const aportoDatoRutina = aportaDato(entidades) || omitioPesoAhora || nuevasLesiones.length > 0 || perfil.adultoResponsable && esperando === 'adulto_responsable' ||
      (esperando === 'salud' && perfil.cribadoSaludHecho) || (esperando === 'prioridad' && Array.isArray(perfil.prioridades));
    if (perfil.flujoActivo === 'crear_rutina' && nuevasLesiones.length && perfil.dolorIntensidad === null) {
      return {
        ...metaBase, intent: 'flujo_rutina', alerta: false, fuente: '',
        texto: `Anoto la molestia en <strong>${nuevasLesiones.join(', ')}</strong>. ¿Qué tan fuerte es el dolor, del 0 al 10? (así sé si puedo adaptar la rutina o si primero conviene una evaluación)`,
        sugerencias: ['Dolor leve (1-3 de 10)', 'Dolor moderado (4-6 de 10)', 'Dolor intenso (7-10 de 10)']
      };
    }
    if (perfil.flujoActivo === 'crear_rutina' && (aportoDatoRutina || entidades.dolorIntensidad !== undefined || perfil.esperandoDato === 'autorizacion' && perfil.dolorSevero === null && /bajo|leve/.test(tNorm))) {
      const r = continuarFlujoRutina();
      let nota = nuevasLesiones.length ? `Anoto la molestia en <strong>${nuevasLesiones.join(', ')}</strong>${perfil.dolorIntensidad ? ` (${perfil.dolorIntensidad}/10)` : ''}: adaptaré los ejercicios a un rango sin dolor.<br><br>` : '';
      // Datos que llegan antes de su paso: se anotan y se avisa, para que no parezca que el mensaje se ignoró.
      if (!nuevasLesiones.length && entidades.saludConfirmadaOk && esperando && esperando !== 'salud') nota += 'Anotado: sin lesiones ni enfermedades conocidas ✅<br><br>';
      if (entidades.prioridades && !entidades.prioridades.length && esperando && esperando !== 'prioridad') nota += 'Anotado: sin grupo muscular prioritario (rutina equilibrada) ✅<br><br>';
      return { ...metaBase, intent: 'flujo_rutina', ...r, texto: nota + r.texto };
    }
    if (perfil.flujoActivo === 'crear_rutina' && perfil.esperandoDato && perfil.esperandoDato !== 'autorizacion' && (cls.confianza < UMBRAL_CONFIANZA || ['datos_personales', 'disponibilidad', 'objetivo', 'confirmacion', 'crear_rutina'].includes(cls.intent))) {
      const r = continuarFlujoRutina();
      return { ...metaBase, intent: 'flujo_rutina', ...r, texto: `No logré identificar ese dato 🤔 Toca una opción o escribe su número.<br><br>${r.texto}` };
    }

    /* -------- J) cambios rápidos cuando ya hay propuestas o se pidió adaptar -------- */
    const pidioAjusteRutina = Boolean(
      perfil.rutinaGenerada && !perfil.flujoActivo &&
      (entidades.lugar || entidades.dias || entidades.objetivo || entidades.nivel || entidades.equipo || entidades.prioridades || entidades.minutosSesion) &&
      (/\b(?:adaptar|adapta|cambiar|cambia|pasar|pasala|mejor|hacerla|ponla|ajustar|ajusta|modificar|ahora)\b/.test(tNorm) ||
        (tNorm.split(' ').length <= 5 && !/\b(?:series|descanso|rir|cardio|alternativa|reemplaz|estudio|evidencia)\b/.test(tNorm)))
    );
    if (pidioAjusteRutina) {
      const r = continuarFlujoRutina();
      return { ...metaBase, intent: 'crear_rutina', ...r, texto: `🔄 <strong>Opciones recalculadas con tu cambio.</strong><br><br>${r.texto}` };
    }
    {
      // Mensajes libres con necesidades reales ("tengo 35, nunca he entrenado y quiero bajar la guata con poco tiempo",
      // "solo tengo una barra de dominadas, se puede armar algo?"): se aprovechan los datos y se arranca el armado de rutina.
      const nDatos = ['objetivo', 'dias', 'minutosSesion', 'lugar', 'nivel', 'equipo', 'edad', 'pesoKg'].filter(k => entidades[k] !== undefined).length;
      const pideRutina = /\b(?:rutina\w*|plan|entrenar|entreno|armar\w*|arma\w*|empezar|comenzar|partir|ejercitarme|hacer\s+ejercicio|ponerme\s+en\s+forma|algo\s+con\s+eso|se\s+puede\s+armar)\b/.test(tNorm);
      const preguntaTecnica = cls.confianza >= UMBRAL_CONFIANZA && ['cuantas_series', 'descanso', 'rir_esfuerzo', 'cargas_reps', 'cardio', 'orden_ejercicios', 'progresion', 'evidencia', 'periodizacion', 'tecnica'].includes(cls.intent) && !pideRutina;
      const clasico = (entidades.objetivo || entidades.dias) && !/\?/.test(trimmed);
      const pideEvidencia = /^(?:la\s+)?(?:evidencia|estudios?|ciencia)\s+(?:sobre|de|del|para|con)\b|que\s+dicen?\s+(?:los\s+|el\s+|un\s+|la\s+)?(?:estudios?|evidencia|ciencia|investigacion\w*)/.test(tNorm);
      if (perfil.flujoActivo !== 'crear_rutina' && !perfil.propuestas && aportaDato(entidades) && !preguntaTecnica && !pideEvidencia && (clasico || nDatos >= 2 || (nDatos >= 1 && pideRutina))) {
        const r = continuarFlujoRutina();
        return { ...metaBase, intent: 'flujo_rutina', ...r, texto: `${notaEmpatica(tNorm)}Te entendí esto: <strong>${resumenPerfilTexto()}</strong>. Con eso te armo opciones; me faltan pocos datos.<br><br>${r.texto}` };
      }
    }
    if (perfil.flujoActivo !== 'crear_rutina' && notaEmpatica(tNorm)) {
      return {
        ...metaBase, intent: 'emocional', alerta: false, fuente: '',
        texto: `${notaEmpatica(tNorm)}Puedes empezar en casa, a tu ritmo, con una rutina corta y clara, y pasar al gimnasio cuando te sientas listo/a. ¿Te armo una rutina paso a paso?`,
        sugerencias: ['Crear mi rutina paso a paso', 'Quiero entrenar en casa', 'Hablar con Martin por WhatsApp']
      };
    }

    /* -------- K) prioridades musculares fuera del flujo -------- */
    if (entidades.prioridades && entidades.prioridades.length && cls.intent !== 'cuantas_series') {
      const f = focusDesdePrioridades(entidades.prioridades);
      return {
        ...metaBase, intent: 'prioridad_muscular', alerta: false, fuente: formatCitas(['order2021', 'dose2026']),
        texto: `Anoto tu prioridad: <strong>${entidades.prioridades.join(', ')}</strong>. Al crear tu rutina la aplicaré como énfasis <strong>${FOCUS_LABEL[f]}</strong>: esos ejercicios van al inicio de la sesión (cuando tienes más energía) y reciben trabajo directo extra, sin pasar los rangos de volumen razonables.`,
        sugerencias: ['Crear mi rutina paso a paso', '¿Cuántas series hago por músculo?']
      };
    }

    // 4b2) COBERTURA POR MÚSCULO Y REGIÓN de la rutina guardada (informe de cumplimiento del motor)
    const pidioCobertura = /\b(?:cobertura|cumplimiento|porciones|regiones|que\s+musculos\s+(?:cubre|trabaja|entrena)|(?:cubre|trabaja|entrena)\s+todos\s+los\s+musculos|falta\s+(?:algun|algo|algun\s+musculo)|queda\s+(?:algun\s+musculo\s+)?fuera|musculo\s+(?:sin\s+trabajar|olvidado))\b/.test(tNorm)
      && /\b(?:rutina|plan|semana|musculos?|porciones|regiones|cobertura|cumplimiento|falta|fuera)\b/.test(tNorm)
      && !/\b(?:evidencia|estudio|fuente|paper)\b/.test(tNorm);
    if (pidioCobertura) {
      const rep = informeCoberturaPrime(primeState);
      if (rep) {
        const enRango = rep.groups.filter(g => g.status !== 'corto' && g.status !== 'alto').length;
        const enObjetivo = rep.groups.filter(g => g.status === 'en rango' || /^sobre rango por/.test(g.status)).length;
        const num = n => String(n).replace('.', ',');
        const lineas = rep.groups.map(g => {
          const faltan = g.regions.filter(r => r.tier !== 'C' && (r.status === 'sin cobertura' || r.status === 'baja')).map(r => r.label);
          const directas = g.regions.filter(r => r.status === 'directa').map(r => r.label);
          const estado = { 'en rango': 'en rango', 'cerca del objetivo': 'cerca del objetivo', 'corto': 'bajo el rango', 'alto': 'sobre el rango', 'sobre rango por regiones': 'algo alto por cubrir todas sus regiones', 'sobre rango por trabajo indirecto': 'alto solo por trabajo indirecto' }[g.status] || g.status;
          return `• <strong>${g.group}</strong>: ${num(g.effective)} series efectivas (objetivo ${g.target}) · ${estado}.${directas.length ? ` Directo: ${directas.join(', ')}.` : ''}${faltan.length ? ` <em>Falta: ${faltan.join(', ')}.</em>` : ''}`;
        }).join('<br>');
        const avisoTiempo = rep.timeLimited && (rep.uncovered.length || rep.groups.some(g => g.status === 'corto'))
          ? '<br><br><strong>Con tu tiempo disponible no alcanza para todo.</strong> Si sumas minutos por sesión o un día más, el motor completa lo que falta.'
          : '';
        return {
          ...metaBase,
          intent: 'uso_app',
          alerta: false,
          texto: `🧭 <strong>Cumplimiento de tu rutina (${rep.weekKey})</strong>: ${enRango} de ${rep.groups.length} músculos dentro de su rango (${enObjetivo} en el objetivo)${rep.uncovered.length ? ` y ${rep.uncovered.length} región(es) sin cubrir del todo` : ' y todas las regiones con estímulo'}.<br>${lineas}${avisoTiempo}<br><br><small>Las regiones salen de estudios de hipertrofia regional (p. ej. extensión de piernas para el recto femoral, abducción para el glúteo medio, curl predicador para el braquial) o de biomecánica/EMG. El volumen se fija por músculo y se reparte entre variantes distintas, sin inventar dosis por porción. El detalle completo está en <strong>Mi rutina → Cumplimiento</strong>.</small>`,
          fuente: formatCitas(['variation2022', 'regionalVar2021', 'pecDeck2025', 'quadSquatLE2026', 'gluteRegional2026', 'elbowFlexors2026']),
          sugerencias: ['¿Cuántas series de pecho tengo en mi rutina?', 'Evidencia del glúteo medio', 'Resumen de mi rutina actual']
        };
      }
      return {
        ...metaBase,
        intent: 'uso_app',
        alerta: false,
        texto: 'Todavía no detecto una rutina generada en tu navegador dentro de <strong>Prime OS</strong>. Cuando la crees, te digo qué músculos y regiones cubre (pecho superior e inferior, cabezas del tríceps, glúteo medio, etc.) y si falta algo.',
        fuente: formatCitas(['variation2022', 'regionalVar2021']),
        sugerencias: ['Quiero una rutina', '¿Cómo creo una rutina?']
      };
    }

    // 4c) LECTURA EN VIVO DE PRIME OS: resumen de rutina actual del usuario
    const pidioResumenPrime = /\b(?:resumen\s+de\s+mi\s+rutina|mi\s+rutina\s+actual|como\s+esta\s+mi\s+rutina|que\s+rutina\s+tengo|que\s+tengo\s+en\s+mi\s+rutina)\b/.test(tNorm);
    if (pidioResumenPrime) {
      const resumen = analizarPrimeState(primeState);
      if (resumen) {
        const metaPartes = [resumen.goal, resumen.level, resumen.distributionLabel].filter(Boolean).join(' · ');
        const desglose = Object.entries(resumen.seriesPorGrupo)
          .sort((a, b) => b[1] - a[1])
          .map(([g, s]) => `• <strong>${g}:</strong> ${s} series directas`)
          .join('<br>');
        return {
          ...metaBase,
          intent: 'uso_app',
          alerta: false,
          texto: `📊 <strong>Resumen de tu rutina actual en Prime OS (${resumen.weekKey}):</strong>${metaPartes ? `<br><small>${metaPartes}</small>` : ''}<br>• <strong>Días activos (${resumen.totalDias}):</strong> ${resumen.diasActivos.join(', ')}.<br>• <strong>Total semanal:</strong> ${resumen.totalSeries} series directas en ${resumen.totalEjercicios} ejercicios.<br><br><strong>Series directas por grupo muscular:</strong><br>${desglose}`,
          fuente: formatCitas(['dose2026']),
          sugerencias: ['¿Cuántas series de pecho tengo en mi rutina?', '¿Qué es el RIR?', '¿Por qué 6 semanas?']
        };
      }
      return {
        ...metaBase,
        intent: 'uso_app',
        alerta: false,
        texto: 'Todavía no detecto una rutina generada en tu navegador dentro de <strong>Prime OS</strong>. Puedes armar una aquí paso a paso o crearla en la vista <strong>Crear rutina</strong> del menú lateral.',
        fuente: '',
        sugerencias: ['Quiero una rutina', '¿Cómo creo una rutina?']
      };
    }

    // 5) LESIÓN / DOLOR ARTICULAR
    if (nuevasLesiones.length > 0 || (cls.intent === 'dolor_lesion' && cls.confianza >= UMBRAL_CONFIANZA)) {
      const zonas = nuevasLesiones.length ? nuevasLesiones : (perfil.lesiones.length ? perfil.lesiones : ['la zona afectada']);
      const ejs = seleccionarEjercicios(perfil.lugar || 'Gimnasio', perfil.lesiones, false);
      const notaZona = ejs.adaptaciones.length
        ? `<br><br><strong>Adaptación orientativa:</strong><br>• ${ejs.adaptaciones.join('<br>• ')}`
        : '';
      return {
        ...metaBase,
        alerta: true,
        texto: `🩹 Has reportado molestia o lesión en <strong>${zonas.join(', ')}</strong>.<br>• Si el dolor es agudo, punzante o empeora al calentar, <strong>detén ese ejercicio</strong>.<br>• Reduce carga, trabaja en un rango sin dolor (RIR 3-4) y si persiste varios días consulta con un fisioterapeuta o médico.${notaZona}`,
        fuente: formatCitas(['screening2015']),
        sugerencias: perfil.dolorIntensidad === null
          ? ['Dolor leve (1-3 de 10)', 'Dolor moderado (4-6 de 10)', 'Dolor intenso (7-10 de 10)']
          : ['Crear mi rutina paso a paso', 'Alternativa a sentadilla', 'Alternativa a press banca']
      };
    }

    // 6) CONFIRMACIÓN AFIRMATIVA SIMPLE ("sí", "si porfa", "dale", "ok", "vale", "claro", "de una", etc.)
    const esConfirmacionSimple = /^(?:si+|sip|simon|dale|ok(?:ey|ay)?|vale|claro(?:\s+que\s+si+)?|obvio|porfa(?:vor)?|bueno|ya|de\s+una|va|perfecto|hagamoslo|por\s+supuesto|yes)(?:\s+(?:porfa(?:vor)?|dale|claro|gracias|ok|va|bro|amigo))?$/.test(tNorm)
      || (cls.intent === 'confirmacion' && cls.confianza >= UMBRAL_CONFIANZA);

    if (esConfirmacionSimple && !aportoDatoRutina) {
      const pendiente = perfil.esperandoConfirmacion;
      perfil.esperandoConfirmacion = null;
      if (pendiente === 'crear_rutina' || perfil.flujoActivo === 'crear_rutina' || perfil.edad || perfil.pesoKg || perfil.dias || perfil.objetivo) {
        return { ...metaBase, intent: 'confirmacion', ...continuarFlujoRutina() };
      }
      return {
        ...metaBase,
        intent: 'confirmacion',
        alerta: false,
        texto: '¡Perfecto! ¿Empezamos armando tu rutina personalizada o prefieres resolver alguna duda sobre series, RIR, descansos o la app?',
        fuente: '',
        sugerencias: ['Quiero una rutina', '¿Cuántas series hago?', '¿Qué es el RIR?', '¿Cómo funciona Prime OS?']
      };
    }

    // 6b) INTELIGENCIA CONVERSACIONAL: "no entendí", consultas muy vagas, texto sin sentido y resolución de aclaración
    const dijoNoEntendi = /\b(?:no\s+entend[io]|no\s+entiendo|explicame\s+(?:mejor|mas\s+facil|en\s+simple)|mas\s+simple|no\s+comprendo|como\s+asi|que\s+quisiste\s+decir)\b/.test(tNorm);
    if (dijoNoEntendi) {
      perfil.esperandoAclaracion = null;
      const simple = perfil.ultimaIntencion && RESUMEN_SIMPLE[perfil.ultimaIntencion];
      if (simple) {
        return {
          ...metaBase,
          intent: 'aclaracion',
          alerta: false,
          texto: `¡Sin problema! Te lo resumo más directo:<br><br>${simple}<br><br>¿Ahora queda más claro, o quieres que te dé un ejemplo concreto?`,
          fuente: '',
          sugerencias: ['Quiero una rutina', '¿Qué es el RIR?', '¿Cuántas series hago?']
        };
      }
      return {
        ...metaBase,
        intent: 'aclaracion',
        alerta: false,
        texto: '¡Disculpa si no me expliqué bien! Cuéntame con tus palabras qué duda tienes (por ejemplo: armar una rutina, series, descansos, RIR, lesiones o cómo usar Prime OS) y te lo explico paso a paso.',
        fuente: '',
        sugerencias: ['Quiero una rutina', '¿Cuántas series hago?', '¿Qué es el RIR?', '¿Cómo uso Prime OS?']
      };
    }

    // Si el usuario está respondiendo a una aclaración previa con "1", "la primera", "2", "la segunda"
    let forcedIntent = null;
    if (perfil.esperandoAclaracion && perfil.esperandoAclaracion.length) {
      if (/^(?:1|la\s+1|la\s+primera|primera|opcion\s+1)$/.test(tNorm) && perfil.esperandoAclaracion[0]) {
        forcedIntent = perfil.esperandoAclaracion[0];
        perfil.esperandoAclaracion = null;
      } else if (/^(?:2|la\s+2|la\s+segunda|segunda|opcion\s+2)$/.test(tNorm) && perfil.esperandoAclaracion[1]) {
        forcedIntent = perfil.esperandoAclaracion[1];
        perfil.esperandoAclaracion = null;
      } else {
        perfil.esperandoAclaracion = null;
      }
    }

    // Preguntas de 1 palabra muy vagas ("ayuda", "cuanto", "como", "por que") o texto sin sentido ("mmm", "asdfghjkl")
    if (!forcedIntent && !aportoDatoRutina) {
      if (/^(?:ayuda|help|socorro|auxilio|necesito\s+ayuda|no\s+se)$/.test(tNorm)) {
        return {
          ...metaBase,
          intent: 'aclaracion',
          alerta: false,
          texto: '¡Claro, aquí estoy para ayudarte! 😊 Dime qué necesitas:<br>• <strong>Armar una rutina</strong> adaptada a tu edad, días y salud.<br>• <strong>Dudas técnicas</strong> (series, RIR, descansos, repeticiones, cardio, progresión).<br>• <strong>Lesiones o salud</strong> (adaptar ejercicios de forma prudente).<br>• <strong>Uso de Prime OS</strong> (registrar, progreso, backup JSON, exportar Excel/Word).',
          fuente: '',
          sugerencias: ['Quiero una rutina', '¿Cuántas series hago?', '¿Qué es el RIR?', '¿Cómo uso Prime OS?']
        };
      }
      if (/^(?:cuanto|cuantos|cuanta|cuantas|como|por\s+que|porque|que|cual)$/.test(tNorm)) {
        return {
          ...metaBase,
          intent: 'aclaracion',
          alerta: false,
          texto: 'Tu pregunta es muy cortita y no quiero adivinar mal 😅 ¿Podrías darme un poco más de contexto? Por ejemplo: <em>"¿cuántas series hago?"</em>, <em>"¿cuánto descanso entre series?"</em> o <em>"¿cuántas repeticiones para fuerza?"</em>.',
          fuente: '',
          sugerencias: ['¿Cuántas series hago?', '¿Cuánto descanso entre series?', '¿Cuántas repeticiones hago?', 'Quiero una rutina']
        };
      }
      if (pareceTextoSinSentido(tNorm) && cls.intent !== 'saludo' && cls.intent !== 'despedida' && cls.intent !== 'agradecer') {
        return {
          ...metaBase,
          intent: 'baja_confianza',
          alerta: false,
          texto: 'No logré entender ese mensaje 🤔 ¿Podrías volver a escribir tu pregunta? Puedo ayudarte con rutinas, series, RIR, descansos, cardio, lesiones o cómo usar Prime OS.',
          fuente: '',
          sugerencias: ['Crear mi rutina paso a paso', 'Dudas de entrenamiento', 'Cómo usar Prime OS', WHATSAPP_ETIQUETA]
        };
      }
    }

    // Seguimiento contextual corto ("y para fuerza?", "y para hipertrofia?", "y en casa?")
    if (!forcedIntent && perfil.ultimaIntencion && /^y\s+(?:para|en|con|si)\b/.test(tNorm) && tNorm.split(' ').length <= 5) {
      if (perfil.ultimaIntencion === 'cuantas_series' || perfil.ultimaIntencion === 'descanso' || perfil.ultimaIntencion === 'rir_esfuerzo' || perfil.ultimaIntencion === 'cargas_reps') {
        forcedIntent = perfil.ultimaIntencion;
      }
    }

    // 7) ENRUTAMIENTO POR INTENCIÓN (respetando UMBRAL_CONFIANZA)
    if (!forcedIntent && /^(?:la\s+)?(?:evidencia|estudios?|ciencia)\s+(?:sobre|de|del|para|con)\b|que\s+dicen?\s+(?:los\s+|el\s+|un\s+|la\s+)?(?:estudios?|evidencia|ciencia|investigacion\w*)/.test(tNorm)) forcedIntent = 'evidencia';
    // Variar o repetir ejercicios: se responde con la evidencia de variación (no con el orden dentro de la sesión).
    if (!forcedIntent && /\bcada\s+cuant\w*\s+(?:subo|subir|aumento|aumentar|sumo|sumar|agrego|agregar)\b.*\b(?:series|volumen)\b/.test(tNorm)) forcedIntent = 'evidencia';
    if (!forcedIntent && /\b(?:variar|rotar|cambiar\s+(?:de\s+)?(?:los\s+)?ejercicios?|siempre\s+(?:el\s+)?mismo\s+ejercicio|mismos\s+ejercicios|variedad\s+de\s+ejercicios)\b/.test(tNorm) && !/\b(?:orden|primero|ultimo)\b/.test(tNorm)) forcedIntent = 'evidencia';
    const intent = forcedIntent || (cls.confianza >= UMBRAL_CONFIANZA ? cls.intent : (aportoDatoRutina ? 'datos_personales' : 'baja_confianza'));
    if (ETIQUETAS_INTENT[intent]) perfil.ultimaIntencion = intent;

    // Preguntas con varios temas ("¿cuántas series de pecho y cuánto descanso?"): se responde cada parte.
    const TOPICOS = [
      ['cuantas_series', /\bcuantas\s+series|numero\s+de\s+series|series\s+(?:por|a\s+la|semanal\w*)|\bvolumen\b/],
      ['descanso', /\bdescans\w*|\bpausa\s+entre/],
      ['rir_esfuerzo', /\brir\b|\brpe\b|\bfallo\b/],
      ['cargas_reps', /\brepeticion\w*|\breps\b|que\s+peso|cuanto\s+peso|\bcargas?\b/],
      ['cardio', /\bcardio\b|\bcorrer\b|aerobic\w*/],
      ['orden_ejercicios', /\ben\s+que\s+orden|\borden\s+de\s+(?:los\s+)?ejercicios|que\s+(?:ejercicio\s+)?va\s+primero/],
      ['progresion', /\bprogres\w*|\bestanc\w*/]
    ];
    const temas = TOPICOS.filter(([, re]) => re.test(tNorm)).map(([k]) => k);
    if (!forcedIntent && temas.length >= 2 && (temas.includes(intent) || cls.confianza < UMBRAL_CONFIANZA)) {
      const partes = temas.map(k => porIntent(k));
      perfil.ultimaIntencion = temas[temas.length - 1];
      const fuentes = Array.from(new Set(temas.flatMap(k => ({
        cuantas_series: ['dose2026', 'volumeModel2024', 'individualDose2026'], descanso: ['rest2024'], rir_esfuerzo: ['rir2024', 'failure2023', 'failure2022'],
        cargas_reps: ['load2021', 'bjsm2023'], cardio: ['concurrent2026'], orden_ejercicios: ['order2021'], progresion: ['autoregulation2022', 'volumeProgression2025', 'setProgression2025']
      })[k] || [])));
      return {
        ...metaBase,
        intent: 'multiple',
        alerta: false,
        texto: `Tu pregunta tiene ${partes.length} partes; te respondo cada una:<br><br>${partes.map((p, i) => `<strong>${i + 1}.</strong> ${p.texto}`).join('<br><br>')}`,
        fuente: formatCitas(fuentes),
        sugerencias: ['Crear mi rutina paso a paso', 'Dudas de entrenamiento']
      };
    }
    return porIntent(intent);

    function porIntent(intent) {
    switch (intent) {
      case 'saludo':
        return {
          ...metaBase,
          alerta: false,
          texto: '¡Hola! 👋 Soy tu asistente de entrenamiento de <strong>Prime OS</strong>. Si recién llegas, te recomiendo empezar completando el <strong>Formulario inicial</strong> para guardar tu perfil y screening, o dime qué necesitas: armar una rutina, resolver dudas de series/RIR/cardio o explorar la plataforma.',
          fuente: '',
          sugerencias: ['¿Cómo funciona Prime OS?', 'Quiero una rutina', '¿Para qué sirve el formulario inicial?', '¿Qué es el RIR?']
        };

      case 'despedida':
        return {
          ...metaBase,
          alerta: false,
          texto: '¡Hasta pronto! 💪 Buen entrenamiento y recuerda registrar tus sesiones en Prime OS para ver tu progreso.',
          fuente: '',
          sugerencias: ['Quiero una rutina', '¿Cómo registro mi entreno?']
        };

      case 'agradecer':
        return {
          ...metaBase,
          alerta: false,
          texto: '¡De nada! 😊 Si te surge cualquier otra duda sobre tu rutina, la evidencia científica o Prime OS, aquí estoy.',
          fuente: '',
          sugerencias: ['Quiero una rutina', '¿Qué fuentes usa Prime OS?']
        };

      case 'crear_rutina':
        return { ...metaBase, ...continuarFlujoRutina() };

      case 'sin_condiciones':
        perfil.esperandoConfirmacion = 'crear_rutina';
        return {
          ...metaBase,
          alerta: false,
          texto: '¡Genial! Dejo anotado que no tienes enfermedades ni lesiones conocidas. ¿Quieres que te arme ahora una rutina personalizada o tienes alguna duda específica?',
          fuente: formatCitas(['screening2015']),
          sugerencias: ['Sí, porfa', '¿Cuántas series hago?', 'Full Body vs Torso/Pierna']
        };

      case 'datos_personales':
      case 'disponibilidad':
      case 'objetivo': {
        perfil.esperandoConfirmacion = 'crear_rutina';
        const resumen = [
          perfil.edad ? `edad ${perfil.edad}` : null,
          perfil.pesoKg ? `${perfil.pesoKg} kg` : null,
          perfil.alturaM ? `${perfil.alturaM} m` : null,
          perfil.nivel,
          perfil.dias ? `${perfil.dias} días/sem` : null,
          perfil.minutosSesion ? `${perfil.minutosSesion} min` : null,
          perfil.lugar,
          perfil.objetivo
        ].filter(Boolean).join(' · ');
        return {
          ...metaBase,
          alerta: false,
          texto: `Anotado en tu perfil de sesión (${resumen || 'datos recibidos'}). ¿Quieres que use estos datos para armarte una rutina personalizada?`,
          fuente: '',
          sugerencias: ['Sí, porfa', 'No tengo enfermedades ni lesiones', '¿Cuántas series hago?']
        };
      }

      case 'cuantas_series': {
        const musc = entidades.musculo ? ` para <strong>${entidades.musculo}</strong>` : '';
        const altoVol = /\b(?:2[0-9]|3\d)\s*series|rendimientos?\s+decrecientes|mucho\s+volumen|demasiadas\s+series/.test(tNorm);
        const notaAltoVol = altoVol
          ? '<br>• <strong>Ojo con pasar de ~20 series/semana:</strong> en esa zona la curva se aplana (rendimientos decrecientes): cada serie extra aporta muy poca ganancia adicional y eleva mucho la fatiga articular y sistémica.'
          : '';
        const especifica = /\b(?:gemelos?|pantorrillas?|soleo)\b/.test(tNorm) ? 'calfDose2024'
          : /\b(?:biceps|brazos?)\b/.test(tNorm) ? 'bicepsDose2019'
          : /\b(?:cuadriceps|piernas?|muslos?)\b/.test(tNorm) ? 'quadDose2022' : null;
        const notaEspecifica = especifica && evMap[especifica]
          ? `<br>• <strong>Estudio específico (${especifica}):</strong> ${evMap[especifica].queDice} <em>Qué NO dice:</em> ${evMap[especifica].queNoDice}`
          : '';
        let bloquePrime = '';
        const notaRegional = '<br>• <strong>No todo con un solo ejercicio:</strong> el volumen se fija por músculo y se reparte entre variantes que cubren sus regiones (p. ej. pecho con press inclinado + plano o aperturas; cuádriceps con sentadilla + extensión; glúteo con hip thrust + abducción). Pregunta «¿qué músculos cubre mi rutina?» para ver el cumplimiento.';
        const resumenPrime = analizarPrimeState(primeState);
        if (resumenPrime) {
          if (entidades.musculo) {
            const info = buscarSeriesMusculoEnPrime(resumenPrime, entidades.musculo);
            if (info) {
              const detalleEj = info.ejercicios.length ? ` (${info.ejercicios.join(', ')})` : '';
              bloquePrime = `📊 <strong>En tu rutina actual de Prime OS (${resumenPrime.weekKey}):</strong> tienes <strong>${info.series} series directas</strong> de <strong>${entidades.musculo}</strong>${detalleEj}.<br><br>`;
            }
          } else if (/\b(?:tengo|mi\s+rutina|actual|semana)\b/.test(tNorm)) {
            const desglose = Object.entries(resumenPrime.seriesPorGrupo)
              .sort((a, b) => b[1] - a[1])
              .map(([g, s]) => `${g}: <strong>${s}</strong>`)
              .join(' · ');
            bloquePrime = `📊 <strong>En tu rutina actual de Prime OS (${resumenPrime.weekKey}):</strong> ${resumenPrime.totalSeries} series directas totales (${desglose}).<br><br>`;
          }
        }
        return {
          ...metaBase,
          alerta: false,
          texto: `${bloquePrime}<strong>Volumen semanal recomendado${musc}:</strong><br>• ${evMap.dose2026 ? evMap.dose2026.queSignifica : 'Más series ayudan hasta cierto punto, con rendimientos decrecientes.'}<br>• Como orientación práctica en Prime OS: <strong>6-12 series/semana</strong> en principiantes o salud general, y <strong>10-18 series/semana</strong> en intermedios para masa muscular (las series indirectas cuentan como fracción).${notaAltoVol}<br>• ${evMap.volumeModel2024 ? evMap.volumeModel2024.queSignifica : 'La dosis es una curva suave, no un salto brusco.'}<br><br><strong>Cómo se reparten esas series:</strong><br>• <strong>No hay un número fijo de series por ejercicio</strong>: lo define el volumen semanal que toca completar según tu objetivo, tu nivel y la semana del bloque.<br>• Por ejercicio, <strong>2-3 series dan la mayor parte del beneficio</strong> y 4-6 no rinden claramente más; por eso Prime OS sube cada ejercicio a 3 series, luego agrega una <strong>variante distinta</strong> (otra región o patrón) y solo si aún falta volumen llega a 4 series en multiarticulares (una serie más solo como último recurso, y te lo avisa).<br>• <strong>Hasta ~11 series por músculo en una misma sesión</strong>; el resto va a otros días (con el mismo volumen semanal, la frecuencia pesa poco).<br>• Con poco tiempo se priorizan los multiarticulares con más series, y en la descarga se baja el volumen sin dejar de entrenar.${notaRegional}${matizDe('dose2026')}${notaEspecifica}`,
          fuente: formatCitas([...(especifica ? [especifica] : []), 'dose2026', 'volumeModel2024', 'individualDose2026', 'weeklyDose2017', 'weeklySets2017', 'setsHypertrophy2010', 'setsStrength2009', 'perSession2026', 'frequency2019', 'variedExercises2025', 'exerciseVariation2014', 'timeEfficient2021']),
          sugerencias: resumenPrime
            ? ['Resumen de mi rutina actual', '¿Qué es el RIR?', '¿Cuántas repeticiones hago?']
            : ['¿Qué es el RIR?', '¿Cuántas repeticiones hago?', 'Quiero una rutina']
        };
      }

      case 'rir_esfuerzo':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>RIR (Repeticiones en Reserva) y fallo muscular:</strong><br>• RIR 2 significa terminar la serie pudiendo hacer 2 repeticiones más con buena técnica (equivale aprox. a RPE 8).<br>• ${evMap.rir2024 ? evMap.rir2024.queSignifica : 'Para músculo ayuda acercarse al fallo; para fuerza pesa más la carga y la técnica.'}<br>• ${evMap.failure2023 ? evMap.failure2023.queSignifica : 'El fallo no es requisito obligatorio.'}<br>• En Prime OS usamos <strong>RIR 1-3</strong> para hipertrofia, <strong>RIR 2</strong> para fuerza y <strong>RIR 3-4</strong> al volver o con perfil conservador.${matizDe('rir2024')}`,
          fuente: formatCitas(['rir2024', 'failure2023', 'failure2022']),
          sugerencias: ['¿Cuántas series hago?', '¿Cuánto descanso entre series?', '¿Cómo progreso?']
        };

      case 'descanso':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Descanso entre series:</strong><br>• ${evMap.rest2024 ? evMap.rest2024.queSignifica : 'No existe un único número mágico; depende del ejercicio y del objetivo.'}<br>• Orientación en Prime OS: <strong>1,5-3 min</strong> para hipertrofia, <strong>2-4 min</strong> en básicos pesados de fuerza y <strong>1-2,5 min</strong> en salud general o ejercicios accesorios.${matizDe('rest2024')}`,
          fuente: formatCitas(['rest2024']),
          sugerencias: ['¿Qué es el RIR?', '¿Cuántas repeticiones hago?', '¿Qué ejercicio va primero?']
        };

      case 'cargas_reps':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Cargas y rango de repeticiones:</strong><br>• ${evMap.load2021 ? evMap.load2021.queSignifica : 'Para fuerza destacan cargas altas; para músculo funciona un rango amplio si el esfuerzo es suficiente.'}<br>• En Prime OS usamos <strong>4-8 reps</strong> para fuerza general, <strong>6-15 reps</strong> para masa muscular / recomposición y <strong>8-15 reps</strong> para salud o volver a entrenar.${matizDe('load2021')}`,
          fuente: formatCitas(['load2021', 'bjsm2023']),
          sugerencias: ['¿Qué es el RIR?', '¿Cuántas series hago?', 'Quiero una rutina']
        };

      case 'orden_ejercicios':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Orden de los ejercicios en la sesión:</strong><br>• ${evMap.order2021 ? evMap.order2021.queSignifica : 'Lo que pones primero se lleva tu mejor energía y tiende a progresar más en fuerza.'}<br>• Regla práctica: coloca primero tus ejercicios prioritarios o multiarticulares pesados (ej. sentadilla, press, remo/dominadas) y deja los aislados (bíceps, tríceps, abdomen) al final.${matizDe('order2021')}`,
          fuente: formatCitas(['order2021']),
          sugerencias: ['Full Body vs Torso/Pierna', '¿Cuánto descanso entre series?']
        };

      case 'distribucion_split':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Full Body vs Torso/Pierna vs Split:</strong><br>• ${evMap.fullbody2024 ? evMap.fullbody2024.queSignifica : 'Con volumen semanal igualado, la diferencia no es determinante: manda la constancia y la dosis total.'}<br>• Por eso Prime OS elige según tus días: <strong>1-3 días → Full Body</strong>, <strong>4 días → Torso/Pierna</strong>, <strong>5 días → Torso/Pierna + Full Body</strong>, <strong>6 días → Torso/Pierna ×3</strong>.${matizDe('fullbody2024')}`,
          fuente: formatCitas(['fullbody2024', 'bjsm2023']),
          sugerencias: ['Quiero una rutina', '¿Cuántas series hago?', '¿Por qué 6 semanas?']
        };

      case 'periodizacion': {
        const fatiga = /fatig|cansad|semana\s*5|no\s+cumplo\s+el\s+rir|descarga|deload/.test(tNorm);
        const notaFatiga = fatiga
          ? '<br>• <strong>Si llegas muy fatigado (ej. semana 5 y tu RIR cae a 0):</strong> aplica autorregulación — recorta 1-2 series en los ejercicios más demandantes o adelanta una descarga ligera (misma técnica, ~30-40 % menos series y RIR 3-4) para disipar fatiga y llegar fresco al siguiente bloque.'
          : '';
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Periodización y bloques de 6 semanas:</strong><br>• ${evMap.periodization2022 ? evMap.periodization2022.queSignifica : 'Organizar las semanas variando volumen e intensidad rinde más que repetir lo mismo sin plan, sobre todo para fuerza.'}<br>• En Prime OS las 6 semanas no son copias: arrancas consolidando técnica, acumulas carga/trabajo de forma condicional según tu rendimiento real y cierras con descarga/ajuste para evitar fatiga acumulada.${notaFatiga}${matizDe('periodization2022')}`,
          fuente: formatCitas(['periodization2022', 'autoregulation2022']),
          sugerencias: ['¿Cómo progreso?', '¿Cuántas series hago?', 'Quiero una rutina']
        };
      }

      case 'cardio':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Cardio y pesas (entrenamiento concurrente):</strong><br>• ${evMap.concurrent2026 ? evMap.concurrent2026.queSignifica : 'El cardio no borra tus ganancias si cuidas modalidad, volumen y cercanía a las pesas.'}<br>• Recomendación práctica: prioriza modalidades de bajo impacto (caminar rápido, bici, elíptica), sepáralo varias horas o hazlo en días alternos —o después de las pesas si va el mismo día— y evita meter mucho cardio intenso justo antes de pierna.${matizDe('concurrent2026')}`,
          fuente: formatCitas(['concurrent2026']),
          sugerencias: ['Quiero una rutina para bajar grasa', '¿Cuánto descanso entre series?']
        };

      case 'progresion':
        return {
          ...metaBase,
          alerta: false,
          texto: `<strong>Progresión y cómo salir de un estancamiento:</strong><br>• <strong>Primero reps, después carga (doble progresión):</strong> suma 1-2 repeticiones dentro de tu rango; cuando llegues al tope en todas las series con el RIR objetivo, sube la carga mínima disponible (~2,5 %, 2,5 kg en barra o 1-2 kg en mancuernas) y vuelve al inicio del rango.<br>• <strong>Subir series no es obligatorio:</strong> ${evMap.volumeJump2026 ? evMap.volumeJump2026.queSignifica : 'subir mucho el volumen no da más músculo que subirlo poco.'} Mantener un volumen que funciona también genera adaptaciones (volumeProgression2025, setProgression2025).<br>• <strong>Cuándo sí sumar 1 serie:</strong> solo al músculo que lleva 2 sesiones sin mejorar (ni reps, ni carga, ni 1RM estimado) con el RIR en objetivo y buena recuperación. En Prime OS las semanas 3 y 5 son puntos de revisión: si faltan registros queda <em>pendiente</em> y se reevalúa. No hay un calendario obligatorio: sumar 2 series cada 2 o cada 4 semanas rindió igual (progressionFreq2026), y sumar series ayuda sobre todo a la fuerza (setProgression2024).<br>• <strong>Señales de exceso de volumen (no sumes series):</strong> reps o carga que bajan con el mismo RIR 2 sesiones seguidas, fatiga o dolor articular que no se va, técnica que se deteriora o pocas ganas de entrenar.<br>• <strong>Autorregulación:</strong> ${evMap.autoregulation2022 ? evMap.autoregulation2022.queSignifica : 'ajusta la carga según tu rendimiento del día.'}<br>• Si el rendimiento cae y la fatiga sube, no aumentes volumen: revisa sueño, técnica y considera una descarga.${matizDe('volumeJump2026')}`,
          fuente: formatCitas(['volumeJump2026', 'individualVolume2022', 'autoregulation2022', 'volumeProgression2025', 'setProgression2025', 'setProgression2024', 'progressionFreq2026']),
          sugerencias: ['¿Qué peso uso la próxima vez?', '¿Qué es el RIR?', '¿Dónde veo mi progreso?']
        };

      case 'ejercicio_alternativa':
        return { ...metaBase, alerta: false, ...responderAlternativa(tNorm) };

      case 'evidencia': {
        // Priorizar evidencia específica cuando la pregunta nombra una variable concreta
        const reglasEspecificas = [
          { re: /\b(?:subir\s+(?:mucho\s+)?(?:el\s+)?volumen|duplicar\s+(?:las\s+)?series|aumentar\s+(?:las\s+)?series|volumen\s+habitual|individualiz\w*|cuanto\s+subo\s+(?:las\s+)?series)\b/, titulo: 'Subir series: poco y según tu volumen habitual', keys: ['volumeJump2026', 'individualVolume2022', 'setProgression2025', 'setProgression2024', 'progressionFreq2026'] },
          { re: /\b(?:cada\s+cuant\w*\s+(?:subo|subir|aumento|aumentar)|cada\s+(?:2|dos|4|cuatro)\s+semanas|18\s*(?:-|a|o)?\s*20\s+series|muchas\s+series|32\s+series|volumen\s+alto|mas\s+de\s+20\s+series)\b/, titulo: 'Volumen alto y cada cuánto subir series', keys: ['quadDose2022', 'highVolume2022', 'progressionFreq2026', 'setProgression2024', 'acsm2026'] },
          { re: /\b(?:estimulo\s+(?:a\s+|y\s+)?fatiga|manejo\s+de\s+(?:la\s+)?fatiga|marco\s+de\s+fatiga)\b/, titulo: 'Marco de fatiga para personas entrenadas', keys: ['fatigueFramework2026', 'rir2024'] },
          { re: /\b(?:rir|rpe|fallo|fayo|recamara|esfuerzo)\b/, titulo: 'Esfuerzo, RIR y proximidad al fallo', keys: ['rir2024', 'failure2023', 'failure2022'] },
          { re: /\b(?:descans\w*|pausa|esperar|minutos?\s+entre\s+series)\b/, titulo: 'Descanso entre series', keys: ['rest2024'] },
          { re: /\b(?:por\s+sesion|en\s+una\s+sesion|series\s+por\s+(?:dia|sesion|entreno|ejercicio))\b/, titulo: 'Volumen por sesión y series por ejercicio', keys: ['setsHypertrophy2010', 'setsStrength2009', 'perSession2026', 'variedExercises2025', 'frequency2019'] },
          { re: /\b(?:descarga|deload|semana\s+(?:6|de\s+descanso)|dejar\s+de\s+entrenar|parar\s+(?:una|1)\s+semana)\b/, titulo: 'Descarga y mantenimiento', keys: ['deload2024', 'maintenance2011', 'autoregulation2022'] },
          { re: /\b(?:poco\s+tiempo|sin\s+tiempo|30\s+min\w*|aislamiento|monoarticular\w*|multiarticular\w*)\b/, titulo: 'Poco tiempo: multiarticulares primero', keys: ['timeEfficient2021', 'singleMultiJoint2017'] },
          { re: /\b(?:rotar|cambiar\s+(?:de\s+)?ejercicios?|mismo\s+ejercicio|variar\s+ejercicios?)\b/, titulo: 'Variar ejercicios', keys: ['exerciseVariation2014', 'variedExercises2025', 'variation2022'] },
          { re: /\b(?:triceps|sobre\s+(?:la\s+)?cabeza|frances)\b/, titulo: 'Tríceps en posición elongada', keys: ['tricepsOverhead2023'] },
          { re: /\b(?:gemelos?|pantorrillas?|soleo)\b/, titulo: 'Gemelos: longitud muscular y cuántas series', keys: ['calvesLength2023', 'calfDose2024'] },
          { re: /\b(?:isquio\w*|femoral\w*)\b/, titulo: 'Isquiotibiales: sentado vs tumbado', keys: ['hamstringsLength2021'] },
          { re: /\b(?:recto\s+femoral|cuadriceps|vastos?|extension\w*\s+de\s+(?:rodilla|piernas?)|sillon\s+de\s+cuadriceps)\b/, titulo: 'Cuádriceps: recto femoral y vastos', keys: ['quadSquatLE2026', 'rectusFemoris2021', 'squatDepth2019', 'quadDose2022'] },
          { re: /\b(?:profundidad|sentadilla\s+profunda|media\s+sentadilla)\b/, titulo: 'Profundidad de sentadilla', keys: ['squatDepth2019'] },
          { re: /\b(?:gluteo\s+medio|gluteo\s+menor|abduccion\w*|abductor\w*)\b/, titulo: 'Glúteo medio y menor: abducción vs extensión de cadera', keys: ['gluteRegional2026', 'gluteHipThrust2023'] },
          { re: /\b(?:hip\s*thrust|gluteo\w*|poto)\b/, titulo: 'Glúteo: sentadilla, hip thrust y regiones del glúteo', keys: ['gluteMeta2025', 'gluteHipThrust2023', 'gluteRegional2026'] },
          { re: /\b(?:biceps|braquial|braquiorradial|curl\s+(?:predicador|scott|inclinado|martillo)|predicador|martillo|flexores\s+del\s+codo)\b/, titulo: 'Bíceps, braquial y braquiorradial', keys: ['elbowFlexors2026', 'bicepsDose2019', 'singleMultiJoint2017'] },
          { re: /\b(?:aperturas?|pec\s*deck|contractor|peck?\s*deck|cruces?\s+(?:en\s+)?polea|pecho\s+(?:inferior|medio|esternal)|esternocostal|porciones?\s+del\s+pecho)\b/, titulo: 'Pecho: aperturas y porciones del pectoral', keys: ['pecDeck2025', 'inclineBench2020'] },
          { re: /\b(?:inclinado|pecho\s+superior|clavicular)\b/, titulo: 'Press inclinado y porción clavicular', keys: ['inclineBench2020', 'pecDeck2025'] },
          { re: /\b(?:deltoides?|hombros?|vuelos?\s+laterales?|elevaciones?\s+laterales?|pajaros?)\b/, titulo: 'Deltoides: qué ejercicio activa cada porción', keys: ['deltoidEmg2020', 'deltoidRaise2020'] },
          { re: /\b(?:seleccion|elegir\s+(?:los\s+)?ejercicios?|variedad|variar|variacion|porcion\w*|regional|longitud|estirad\w*|elongad\w*|biarticular\w*)\b/, titulo: 'Selección de ejercicios y variedad', keys: ['variation2022', 'regionalVar2021', 'perSession2026'] },
          { re: /\b(?:series?|volumen|frecuencia|meseta|decrecientes?)\b/, titulo: 'Volumen semanal y rendimientos decrecientes', keys: ['dose2026', 'weeklyDose2017', 'volumeModel2024', 'individualDose2026', 'frequency2019'] },
          { re: /\b(?:orden|primero|segundo|ultimo|secuencia)\b/, titulo: 'Orden de los ejercicios', keys: ['order2021'] },
          { re: /\b(?:carga|cargas|peso|pesado|liviano|repes?|repeticion)\b/, titulo: 'Carga y rango de repeticiones', keys: ['load2021'] },
          { re: /\b(?:periodiz\w*|6\s*semanas|descarga|deload|bloque)\b/, titulo: 'Periodización en bloque de 6 semanas', keys: ['periodization2022'] },
          { re: /\b(?:full\s*body|split|torso|pierna|distribucion|reparto)\b/, titulo: 'Full Body vs Split (distribución semanal)', keys: ['fullbody2024'] },
          { re: /\b(?:cardio|correr|bici|concurrente|aerobico)\b/, titulo: 'Cardio y entrenamiento concurrente', keys: ['concurrent2026'] },
          { re: /\b(?:autorregul\w*|progres\w*|estanc\w*|subir\s+series)\b/, titulo: 'Autorregulación y progresión condicional', keys: ['autoregulation2022', 'volumeProgression2025', 'setProgression2025'] },
          { re: /\b(?:cribado|screening|salud|medico|seguridad|enfermedad\w*|lesion\w*)\b/, titulo: 'Cribado previo y seguridad', keys: ['screening2015'] }
        ];
        const matchVar = reglasEspecificas.find(r => r.re.test(tNorm));
        if (matchVar) {
          const fichas = matchVar.keys.map(k => evMap[k]).filter(Boolean);
          const detalle = fichas.map(f =>
            `• <strong>${f.etiqueta}</strong> (<code>${f.key}</code> · ${f.pmid}): ${f.queDice} <em>En el gimnasio:</em> ${f.queSignifica} <em>Cómo lo usa Prime OS:</em> ${f.comoLoUsaPrimeOS} <em>Qué NO dice:</em> ${f.queNoDice}`
          ).join('<br><br>');
          return {
            ...metaBase,
            intent: 'evidencia',
            alerta: false,
            texto: `<strong>Evidencia específica · ${matchVar.titulo}:</strong><br><br>${detalle}<br><br>También puedes explorar el marco general de las ${fuentesList.length} fuentes y sus gráficos en la vista <strong>Evidencia</strong> del menú lateral.`,
            fuente: formatCitas(matchVar.keys),
            sugerencias: ['Ver marco general de evidencia', '¿Cuántas series hago?', 'Quiero una rutina']
          };
        }

        const total = fuentesList.length;
        const noVerif = fuentesList.filter(f => f.verificado === false).map(f => f.key);
        return {
          ...metaBase,
          intent: 'evidencia',
          alerta: false,
          texto: `Prime OS se apoya en un registro transparente de <strong>${total} fuentes científicas</strong> sobre volumen, RIR/fallo, descanso, cargas, orden, periodización, distribución, cardio concurrente, autorregulación y cribado de salud.<br>• Marco general: <strong>acsm2026</strong> y <strong>bjsm2023</strong>.<br>• Transparencia: 4 trabajos recientes de 2026 (<strong>${noVerif.join(', ')}</strong>) están marcados como <em>pendientes de contrastar a texto completo</em> y te lo indicamos cada vez que los citamos.<br><br>Pregúntame por cualquier variable (series, RIR, descanso, cardio, 6 semanas) y te muestro la fuente exacta y su matiz.`,
          fuente: formatCitas(['acsm2026', 'bjsm2023']),
          sugerencias: ['¿Por qué me pones RIR 2?', '¿Cuántas series hago?', '¿Por qué 6 semanas?', '¿Cardio y pesas juntos?']
        };
      }

      case 'uso_app':
        return { ...metaBase, alerta: false, fuente: '', ...responderUsoApp(tNorm) };

      case 'nutricion':
        return {
          ...metaBase,
          alerta: false,
          texto: 'La nutrición y los suplementos están <strong>fuera del alcance</strong> del motor de Prime OS (que se especializa exclusivamente en planificación de entrenamiento de fuerza). Para pautas personalizadas de dieta, calorías, proteína o suplementación, consulta con un nutricionista/dietista titulado.',
          fuente: '',
          sugerencias: ['Quiero una rutina', '¿Cardio y pesas juntos?', '¿Cuántas series hago?']
        };

      case 'fuera_de_alcance':
        return {
          ...metaBase,
          alerta: false,
          texto: 'Eso se sale de mi especialidad 😅 Soy el asistente de entrenamiento de <strong>Prime OS</strong>: puedo ayudarte con rutinas, series, RIR, descansos, lesiones, evidencia científica o uso de la app. Si tu consulta es para Martin, escríbele por WhatsApp.',
          fuente: '',
          sugerencias: ['Crear mi rutina paso a paso', 'Dudas de entrenamiento', WHATSAPP_ETIQUETA]
        };

      default: {
        // Baja confianza: NO adivinar; si hay candidatos plausibles en zona gris, preguntar cuál es
        const candidatos = [
          { intent: cls.intent, confianza: cls.confianza },
          ...(cls.alternativas || [])
        ].filter(c => ETIQUETAS_INTENT[c.intent] && c.confianza >= 0.12);

        if (candidatos.length >= 2 && cls.confianza >= 0.20) {
          const op1 = candidatos[0].intent;
          const op2 = candidatos[1].intent;
          perfil.esperandoAclaracion = [op1, op2];
          return {
            ...metaBase,
            intent: 'baja_confianza',
            alerta: false,
            texto: `No estoy 100 % seguro de haber entendido tu pregunta, y prefiero preguntarte antes que adivinar. ¿Te refieres a:<br><strong>1)</strong> ${ETIQUETAS_INTENT[op1]}<br><strong>2)</strong> ${ETIQUETAS_INTENT[op2]}<br><br>Puedes responder <strong>"1"</strong>, <strong>"2"</strong> o volver a escribir tu pregunta con un poco más de detalle.`,
            fuente: '',
            sugerencias: [PREGUNTA_INTENT[op1] || '1', PREGUNTA_INTENT[op2] || '2', 'Crear mi rutina paso a paso']
          };
        }

        return {
          ...metaBase,
          intent: 'baja_confianza',
          alerta: false,
          texto: 'No estoy seguro de haber entendido bien tu pregunta 🤔 Prefiero no adivinar (sobre todo en temas de entrenamiento y salud). ¿Podrías decírmelo con otras palabras o elegir una opción? Si es algo muy tuyo, Martin te puede responder por WhatsApp.',
          fuente: '',
          sugerencias: ['Crear mi rutina paso a paso', 'Dudas de entrenamiento', 'Tengo una molestia o condición de salud', 'Cómo usar Prime OS', WHATSAPP_ETIQUETA]
        };
      }
    }
    }
  }

  /** Recupera la memoria de la conversación guardada en el navegador (tras recargar la página). */
  function restaurar(guardado) {
    if (!guardado || typeof guardado !== 'object') return false;
    const base = crearPerfilVacio();
    for (const k of Object.keys(base)) {
      if (!(k in guardado)) continue;
      const v = guardado[k];
      if (Array.isArray(base[k])) { if (Array.isArray(v)) base[k] = v.slice(0, 40); }
      else if (base[k] === null || typeof base[k] === typeof v) base[k] = v;
    }
    if (base.dias !== null) base.dias = Math.max(1, Math.min(6, Number(base.dias) || 3));
    perfil = base;
    return true;
  }

  return {
    responder,
    restaurar,
    classify,
    extractEntities,
    getPerfil: () => ({ ...perfil, patologias: [...perfil.patologias], lesiones: [...perfil.lesiones] }),
    reset: () => { perfil = crearPerfilVacio(); }
  };
}


  function createSession(opts) {
    const cfg = opts || {};
    return createBot({
      model: cfg.model || EMBEDDED_MODEL,
      evidencia: cfg.evidencia || EMBEDDED_EVIDENCIA,
      bridge: cfg.bridge || null
    });
  }

  let defaultSession = null;
  function getDefaultSession() {
    if (!defaultSession) defaultSession = createSession();
    return defaultSession;
  }

  const defaultClassify = createClassifier(EMBEDDED_MODEL);

  global.IaWorkoutBot = {
    version: EMBEDDED_MODEL.version || 2,
    createBot: createSession,
    createSession: createSession,
    responder: function (msg) { return getDefaultSession().responder(msg); },
    resetDefault: function () { if (defaultSession) defaultSession.reset(); },
    classify: defaultClassify,
    extractEntities: extractEntities,
    UMBRAL_CONFIANZA: UMBRAL_CONFIANZA,
    TRAINING_RULES: TRAINING_RULES,
    volumeBandForGoal: volumeBandForGoal,
    elegirDistribucion: elegirDistribucion,
    modelInfo: {
      intenciones: Object.keys(EMBEDDED_MODEL.clases).length,
      totalDocs: EMBEDDED_MODEL.totalDocs,
      vocabSize: EMBEDDED_MODEL.vocabSize,
      entrenadoEl: EMBEDDED_MODEL.entrenadoEl,
      fuentes: (EMBEDDED_EVIDENCIA.fuentes || []).length
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
