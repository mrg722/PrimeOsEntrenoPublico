/**
 * ayudaAiPro — widget autocontenido para Prime OS.
 *
 * Inyecta: una sección "ayudaAiPro", un globo de chat pulsable (chat único) y
 * una mascota coach compacta en el costado derecho (pelo castaño con rulos,
 * físico atlético, estilo vectorial suave sin contornos duros) con articulación
 * completa (hombros, codos, piernas, mirada, cejas, rulos con inercia),
 * animaciones fluidas por interpolación física y comportamiento inteligente.
 *
 * Reglas de integración:
 *   - Todas las clases CSS llevan el prefijo `aip-`. Cero estilos globales.
 *   - Cero dependencias externas.
 *   - Auto-conecta con `window.IaWorkoutBot.createBot()` si está disponible.
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------------ estilos */
  const CSS = `
.aip-wrap{--aip-acc:#38bdf8;--aip-acc2:#0ea5e9;--aip-ink:#0d1117;--aip-card:rgba(255,255,255,.04);font-family:inherit}
.aip-panel{border-radius:18px;padding:18px 18px 15px;background:var(--aip-card);border:1px solid rgba(56,189,248,.24);box-shadow:0 8px 28px rgba(0,0,0,.18)}
.aip-title{display:flex;align-items:center;gap:9px;margin:0 0 5px;font-size:1.02rem;letter-spacing:.25px}
.aip-dot{width:8px;height:8px;border-radius:50%;background:#22c55e;box-shadow:0 0 10px #22c55e;animation:aip-pulse 2.4s ease-in-out infinite}
@keyframes aip-pulse{0%,100%{opacity:1}50%{opacity:.35}}
.aip-sub{margin:0 0 14px;opacity:.74;font-size:.84rem;line-height:1.48}
.aip-launch{display:flex;align-items:center;gap:12px;width:100%;cursor:pointer;border:1px solid rgba(56,189,248,.34);background:linear-gradient(135deg,rgba(56,189,248,.16),rgba(14,165,233,.05));color:inherit;border-radius:999px;padding:10px 15px;font:inherit;font-weight:600;transition:transform .2s cubic-bezier(.16,1,.3,1),box-shadow .2s,border-color .2s}
.aip-launch:hover{transform:translateY(-2px);border-color:rgba(56,189,248,.6);box-shadow:0 10px 26px rgba(56,189,248,.22)}
.aip-launch svg{flex:0 0 auto}
.aip-launch-txt{text-align:left;line-height:1.25;font-size:.88rem}
.aip-launch-txt small{display:block;font-weight:400;opacity:.7;font-size:.74rem}
.aip-badge{margin-left:auto;font-size:.68rem;padding:3px 9px;border-radius:999px;background:rgba(34,197,94,.16);color:#4ade80;border:1px solid rgba(34,197,94,.3);white-space:nowrap}

.aip-mascot{position:fixed;right:16px;bottom:16px;width:68px;height:92px;z-index:9998;pointer-events:auto;cursor:pointer;overflow:visible;outline:none;perspective:460px;transform-style:preserve-3d;transition:filter .28s ease,opacity .24s ease;-webkit-tap-highlight-color:transparent;will-change:transform}
.aip-mascot:hover,.aip-mascot:focus-visible{filter:drop-shadow(0 8px 18px rgba(56,189,248,.42))}
.aip-stage{width:100%;height:100%;transform-style:preserve-3d;transform-origin:50% 88%;will-change:transform;overflow:visible}
.aip-mascot svg{width:100%;height:100%;overflow:visible;display:block}
.aip-mascot::before{content:"Coach";position:absolute;right:50%;top:-24px;transform:translateX(50%) translateY(4px);font-size:.63rem;font-weight:600;letter-spacing:.25px;padding:2.5px 8px;border-radius:999px;background:rgba(10,18,32,.94);color:#7dd3fc;border:1px solid rgba(56,189,248,.42);white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s cubic-bezier(.16,1,.3,1);box-shadow:0 6px 14px rgba(0,0,0,.38)}
.aip-mascot:hover::before,.aip-mascot:focus-visible::before{opacity:1;transform:translateX(50%) translateY(0)}

.aip-bubble{position:fixed;right:90px;bottom:54px;max-width:198px;z-index:9999;background:rgba(11,19,33,.95);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#ecf4fc;border:1px solid rgba(56,189,248,.48);border-radius:13px;padding:7px 11px;font-size:.76rem;line-height:1.36;opacity:0;transform:translateY(6px) scale(.95);transition:opacity .28s ease,transform .28s cubic-bezier(.16,1,.3,1);pointer-events:none;box-shadow:0 12px 28px rgba(0,0,0,.46),0 0 0 1px rgba(56,189,248,.12) inset}
.aip-bubble.on{opacity:1;transform:translateY(0) scale(1)}
.aip-bubble::after{content:"";position:absolute;right:-5.5px;bottom:13px;width:9px;height:9px;background:rgba(11,19,33,.95);border-right:1px solid rgba(56,189,248,.48);border-top:1px solid rgba(56,189,248,.48);transform:rotate(45deg)}

.aip-chat{position:fixed;right:16px;bottom:16px;width:min(368px,calc(100vw - 24px));height:min(550px,calc(100vh - 32px));z-index:10000;display:none;flex-direction:column;background:rgba(11,17,27,.97);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#e8eef7;border:1px solid rgba(56,189,248,.32);border-radius:18px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.62),0 0 0 1px rgba(255,255,255,.04) inset}
.aip-chat.on{display:flex;animation:aip-in .26s cubic-bezier(.16,1,.3,1)}
@keyframes aip-in{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
.aip-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,rgba(56,189,248,.16),rgba(14,165,233,.03));border-bottom:1px solid rgba(56,189,248,.2)}
.aip-head strong{font-size:.92rem;letter-spacing:.2px}
.aip-head small{display:block;opacity:.68;font-size:.71rem;font-weight:400}
.aip-x{margin-left:auto;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:8px;width:28px;height:28px;color:inherit;font-size:1.15rem;cursor:pointer;opacity:.72;line-height:1;display:flex;align-items:center;justify-content:center;transition:opacity .15s,background .15s}
.aip-x:hover{opacity:1;background:rgba(56,189,248,.16)}
.aip-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px;scrollbar-width:thin;scrollbar-color:rgba(56,189,248,.25) transparent}
.aip-msg{max-width:85%;padding:9px 12px;border-radius:14px;font-size:.84rem;line-height:1.45;animation:aip-pop .2s ease-out;word-wrap:break-word}
@keyframes aip-pop{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
.aip-msg.bot{align-self:flex-start;background:#142031;border:1px solid rgba(56,189,248,.18);border-bottom-left-radius:4px}
.aip-msg.user{align-self:flex-end;background:linear-gradient(135deg,rgba(56,189,248,.24),rgba(14,165,233,.14));border:1px solid rgba(56,189,248,.38);border-bottom-right-radius:4px}
.aip-msg.alert{background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.5)}
.aip-src{display:block;margin-top:6px;font-size:.69rem;opacity:.62}
.aip-quick{display:flex;flex-wrap:wrap;gap:6px;padding:4px 14px 10px;animation:aip-pop .18s ease-out}
.aip-quick button{font:inherit;font-size:.74rem;font-weight:500;padding:6px 11px;border-radius:999px;cursor:pointer;background:linear-gradient(135deg,rgba(56,189,248,.14),rgba(14,165,233,.08));border:1px solid rgba(56,189,248,.34);color:inherit;transition:transform .14s ease,background .15s,border-color .15s,box-shadow .15s}
.aip-quick button:hover{transform:translateY(-1px);background:rgba(56,189,248,.24);border-color:rgba(56,189,248,.58);box-shadow:0 4px 12px rgba(56,189,248,.18)}
.aip-quick button:active{transform:scale(.97)}
.aip-quick a.aip-wa{font-size:.74rem;font-weight:600;padding:6px 11px;border-radius:999px;text-decoration:none;color:inherit;background:linear-gradient(135deg,rgba(37,211,102,.22),rgba(18,140,126,.14));border:1px solid rgba(37,211,102,.5);transition:transform .14s ease,background .15s}
.aip-quick a.aip-wa:hover{transform:translateY(-1px);background:rgba(37,211,102,.3)}
.aip-msg a{color:#7dd3fc;text-decoration:underline}
.aip-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid rgba(56,189,248,.18);background:rgba(8,13,21,.6)}
.aip-form input{flex:1;background:#101a28;border:1px solid rgba(56,189,248,.24);border-radius:999px;padding:9px 14px;color:inherit;font:inherit;font-size:.84rem;outline:none;transition:border-color .15s}
.aip-form input:focus{border-color:var(--aip-acc)}
.aip-form button{background:linear-gradient(135deg,#38bdf8,#0ea5e9);color:#04111c;border:none;border-radius:999px;width:36px;height:36px;cursor:pointer;font-size:.95rem;font-weight:700;display:flex;align-items:center;justify-content:center;transition:transform .15s,filter .15s}
.aip-form button:hover{transform:scale(1.05);filter:brightness(1.08)}
.aip-typing span{display:inline-block;width:6px;height:6px;margin-right:3px;border-radius:50%;background:#38bdf8;opacity:.45;animation:aip-blink 1.1s infinite}
.aip-typing span:nth-child(2){animation-delay:.18s}.aip-typing span:nth-child(3){animation-delay:.36s}
@keyframes aip-blink{0%,60%,100%{opacity:.25}30%{opacity:1}}
@media(max-width:520px){
  .aip-mascot{width:56px;height:76px;right:10px;bottom:12px}
  .aip-bubble{right:72px;bottom:44px;max-width:168px;font-size:.72rem;padding:6px 9px}
  .aip-chat{right:12px;bottom:12px}
}
`;

  /* ------------------------------------------------------- mascota: dibujo SVG */
  // Coach atlético estilizado 2.5D (volumen suave, rim-light sutil, sin contornos duros),
  // pelo castaño con rulos en capas + fade lateral, hombros/codos/piernas independientes
  // y sombra de contacto dual en el suelo.
  function mascotSvg() {
    return `
<svg viewBox="0 0 128 176" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="aipAura" cx="50%" cy="54%" r="48%">
      <stop offset="0" stop-color="#38bdf8" stop-opacity=".24"/>
      <stop offset=".62" stop-color="#0ea5e9" stop-opacity=".07"/>
      <stop offset="1" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="aipSkinFace" cx=".36" cy=".3" r=".74">
      <stop offset="0" stop-color="#f9d5b8"/>
      <stop offset=".58" stop-color="#e5b088"/>
      <stop offset="1" stop-color="#c38458"/>
    </radialGradient>
    <linearGradient id="aipSkinBody" x1=".12" y1="0" x2=".88" y2="1">
      <stop offset="0" stop-color="#f7cca8"/>
      <stop offset=".48" stop-color="#dfa67b"/>
      <stop offset="1" stop-color="#b8794d"/>
    </linearGradient>
    <linearGradient id="aipSkinShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#bf7e52"/>
      <stop offset="1" stop-color="#9e623a"/>
    </linearGradient>
    <!-- rim-light sutil cian y cálido para volumen 2.5D -->
    <linearGradient id="aipRimCyan" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7dd3fc" stop-opacity=".58"/>
      <stop offset=".55" stop-color="#38bdf8" stop-opacity=".22"/>
      <stop offset="1" stop-color="#38bdf8" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="aipRimWarm" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fde68a" stop-opacity=".46"/>
      <stop offset=".65" stop-color="#f59e0b" stop-opacity=".14"/>
      <stop offset="1" stop-color="#f59e0b" stop-opacity="0"/>
    </linearGradient>
    <!-- pelo castaño con rulos: tonos ricos y luz cálida -->
    <radialGradient id="aipCurlBase" cx=".35" cy=".25" r=".75">
      <stop offset="0" stop-color="#7c4f2d"/>
      <stop offset=".55" stop-color="#53321b"/>
      <stop offset="1" stop-color="#331d0e"/>
    </radialGradient>
    <radialGradient id="aipCurlLight" cx=".3" cy=".25" r=".7">
      <stop offset="0" stop-color="#a36e44"/>
      <stop offset=".6" stop-color="#6b4224"/>
      <stop offset="1" stop-color="#442815"/>
    </radialGradient>
    <!-- degradado (fade) lateral limpio en sienes/patillas -->
    <linearGradient id="aipFadeL" x1=".2" y1="0" x2=".5" y2="1">
      <stop offset="0" stop-color="#4e2e18" stop-opacity=".95"/>
      <stop offset=".45" stop-color="#6b4224" stop-opacity=".55"/>
      <stop offset=".8" stop-color="#8c5a37" stop-opacity=".16"/>
      <stop offset="1" stop-color="#e5b088" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="aipFadeR" x1=".8" y1="0" x2=".5" y2="1">
      <stop offset="0" stop-color="#4e2e18" stop-opacity=".95"/>
      <stop offset=".45" stop-color="#6b4224" stop-opacity=".55"/>
      <stop offset=".8" stop-color="#8c5a37" stop-opacity=".16"/>
      <stop offset="1" stop-color="#e5b088" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="aipShirt" x1=".12" y1="0" x2=".88" y2="1">
      <stop offset="0" stop-color="#2c598a"/>
      <stop offset=".48" stop-color="#173354"/>
      <stop offset="1" stop-color="#0b1a30"/>
    </linearGradient>
    <linearGradient id="aipShirtLight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#60a5fa" stop-opacity=".38"/>
      <stop offset="1" stop-color="#173354" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="aipAccent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#38bdf8"/>
      <stop offset="1" stop-color="#7dd3fc"/>
    </linearGradient>
    <linearGradient id="aipShort" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#27364e"/>
      <stop offset=".65" stop-color="#152033"/>
      <stop offset="1" stop-color="#0b1220"/>
    </linearGradient>
    <linearGradient id="aipShoeUpper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#334155"/>
      <stop offset=".6" stop-color="#1e293b"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="aipSole3D" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8fafc"/>
      <stop offset=".65" stop-color="#cbd5e1"/>
      <stop offset="1" stop-color="#64748b"/>
    </linearGradient>
    <linearGradient id="aipLens" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e0f2fe" stop-opacity=".42"/>
      <stop offset="1" stop-color="#38bdf8" stop-opacity=".1"/>
    </linearGradient>
    <linearGradient id="aipBarGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f8fafc"/>
      <stop offset=".35" stop-color="#cbd5e1"/>
      <stop offset=".75" stop-color="#64748b"/>
      <stop offset="1" stop-color="#334155"/>
    </linearGradient>
    <filter id="aipShadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="3.1"/>
    </filter>
    <filter id="aipShadowSoft" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="1.35"/>
    </filter>
  </defs>

  <!-- aura sutil detrás del personaje -->
  <ellipse id="aip-aura" cx="64" cy="108" rx="44" ry="52" fill="url(#aipAura)"/>

  <!-- sombra de contacto 2.5D dual en el suelo (penumbra difusa + núcleo oscuro) -->
  <g id="aip-floor-wrap" style="transform-origin:64px 168px">
    <ellipse id="aip-floor-penumbra" cx="64" cy="168.6" rx="34" ry="6.2" fill="#020617" opacity=".26" filter="url(#aipShadow)"/>
    <ellipse id="aip-floor" cx="64" cy="168" rx="22" ry="3.8" fill="#020617" opacity=".52" filter="url(#aipShadowSoft)"/>
  </g>

  <!-- barra de dominadas metálica 2.5D (aparece y desaparece suavemente) -->
  <g id="aip-bar" opacity="0" style="transform-origin:64px 8px">
    <rect x="13" y="-4" width="6.5" height="14" rx="2.5" fill="#334155"/>
    <rect x="14.2" y="-4" width="2" height="14" rx="1" fill="#94a3b8" opacity=".45"/>
    <rect x="108.5" y="-4" width="6.5" height="14" rx="2.5" fill="#334155"/>
    <rect x="109.7" y="-4" width="2" height="14" rx="1" fill="#94a3b8" opacity=".45"/>
    <rect x="8" y="6.8" width="112" height="7.6" rx="3.8" fill="#020617" opacity=".28"/>
    <rect x="8" y="5.8" width="112" height="7.4" rx="3.7" fill="url(#aipBarGrad)"/>
    <rect x="14" y="7.1" width="100" height="1.8" rx=".9" fill="#ffffff" opacity=".88"/>
    <rect x="26" y="6.1" width="14" height="6.8" rx="2" fill="#1e293b" opacity=".32"/>
    <rect x="88" y="6.1" width="14" height="6.8" rx="2" fill="#1e293b" opacity=".32"/>
  </g>

  <!-- chispas sutiles de energía / celebración -->
  <g id="aip-fx" opacity="0" style="transform-origin:64px 44px">
    <path d="M18 48l2-4.6 2 4.6 4.6 2-4.6 2-2 4.6-2-4.6-4.6-2z" fill="#38bdf8" opacity=".88"/>
    <path d="M107 42l1.6-3.6 1.6 3.6 3.6 1.6-3.6 1.6-1.6 3.6-1.6-3.6-3.6-1.6z" fill="#7dd3fc" opacity=".84"/>
  </g>

  <!-- Z z z flotantes para estado dormir -->
  <g id="aip-zzz" opacity="0" style="transform-origin:84px 26px" font-family="system-ui,-apple-system,sans-serif" font-weight="800" fill="#7dd3fc">
    <text id="aip-z1" x="78" y="34" font-size="9.5" opacity=".92">z</text>
    <text id="aip-z2" x="88" y="24" font-size="12" opacity=".85">Z</text>
    <text id="aip-z3" x="98" y="13" font-size="14.5" opacity=".78">Z</text>
  </g>

  <g id="aip-body" style="transform-origin:64px 128px">
    <!-- tren inferior atlético articulado con profundidad 2.5D -->
    <g id="aip-legs" style="transform-origin:64px 128px">
      <!-- pierna izquierda -->
      <g id="aip-legL" style="transform-origin:53px 131px">
        <path d="M44.5 124h18.5l-1 19c-.2 2.8-2 4.6-4.8 4.6h-8.4c-2.8 0-4.6-1.8-4.8-4.6z" fill="url(#aipShort)"/>
        <path d="M45.5 142.5h15.5" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" opacity=".78"/>
        <!-- gemelo con volumen + oclusión bajo short -->
        <path d="M48.5 147h10.5c.8 4.5.2 9.5-.8 13.2h-8.5c-1-3.7-1.8-8.7-1.2-13.2z" fill="url(#aipSkinBody)"/>
        <path d="M48.5 147h10.5v2.4H48.3z" fill="#8b522c" opacity=".28"/>
        <rect x="49.2" y="155.2" width="9.4" height="4.8" rx="1.5" fill="#e2e8f0"/>
        <!-- zapatilla izquierda con suela 3D -->
        <path d="M42.5 162.1c0-3 3.2-5 7.4-5h8c2.6 0 4.2 2 4.2 5v2c0 1.4-1.2 2.4-2.8 2.4H45.2c-1.5 0-2.7-1-2.7-2.4z" fill="url(#aipShoeUpper)"/>
        <path d="M44.2 160.2c2.2-1.4 5.5-2.1 9.5-2" stroke="#94a3b8" stroke-width="1" fill="none" stroke-linecap="round" opacity=".42"/>
        <path d="M42.5 164.1h19.6v2.1c0 1.1-1 1.8-2.2 1.8H44.7c-1.2 0-2.2-.7-2.2-1.8z" fill="url(#aipSole3D)"/>
        <path d="M43.6 166.9h17.4" stroke="#334155" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>
        <path d="M47 161.2l7.2-1.4" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
      </g>

      <!-- pierna derecha -->
      <g id="aip-legR" style="transform-origin:75px 131px">
        <path d="M65 124h18.5l.5 19c-.2 2.8-2 4.6-4.8 4.6h-8.4c-2.8 0-4.6-1.8-4.8-4.6z" fill="url(#aipShort)"/>
        <path d="M67 142.5h15.5" stroke="#38bdf8" stroke-width="1.5" stroke-linecap="round" opacity=".78"/>
        <path d="M69 147h10.5c.6 4.5-.2 9.5-1.2 13.2h-8.5c-1-3.7-1.6-8.7-.8-13.2z" fill="url(#aipSkinBody)"/>
        <path d="M69 147h10.5v2.4H69.2z" fill="#8b522c" opacity=".28"/>
        <rect x="69.4" y="155.2" width="9.4" height="4.8" rx="1.5" fill="#e2e8f0"/>
        <!-- zapatilla derecha con suela 3D -->
        <path d="M65.9 162.1c0-3 1.6-5 4.2-5h8c4.2 0 7.4 2 7.4 5v2c0 1.4-1.2 2.4-2.7 2.4H68.7c-1.6 0-2.8-1-2.8-2.4z" fill="url(#aipShoeUpper)"/>
        <path d="M74.3 158.2c4-.1 7.3.6 9.5 2" stroke="#94a3b8" stroke-width="1" fill="none" stroke-linecap="round" opacity=".42"/>
        <path d="M65.9 164.1h19.6v2.1c0 1.1-1 1.8-2.2 1.8H68.1c-1.2 0-2.2-.7-2.2-1.8z" fill="url(#aipSole3D)"/>
        <path d="M67 166.9h17.4" stroke="#334155" stroke-width="1.1" stroke-linecap="round" opacity=".55"/>
        <path d="M73.8 159.8l7.2 1.4" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/>
      </g>

      <!-- cintura del short con sombra de profundidad -->
      <rect x="44.5" y="122.5" width="39" height="6" rx="2.5" fill="#192336"/>
      <path d="M46 123.3h36" stroke="#475569" stroke-width=".9" opacity=".5"/>
    </g>

    <!-- torso atlético (forma en V sutil: hombros más anchos, cintura definida, rim-light 2.5D) -->
    <g id="aip-torso" style="transform-origin:64px 108px">
      <!-- trapecios y clavículas esculpidos -->
      <path d="M47.5 85.2q16.5-6.6 33 0l-5.2 8.2H52.7z" fill="url(#aipSkinShade)"/>
      <path d="M51 84.8q13-3.5 26 0" stroke="#f7cca8" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".35"/>

      <!-- torso musculoso sin polera (volumen por gradientes suaves, no líneas duras) -->
      <g id="aip-bare" opacity="0">
        <path d="M40.5 91c0-6 7.5-9.5 23.5-9.5s23.5 3.5 23.5 9.5l-4.2 33.5c-.5 4-3.2 6-7.3 6H52c-4.1 0-6.8-2-7.3-6z" fill="url(#aipSkinBody)"/>
        <!-- volumen pectoral suave + rim-light lateral -->
        <path d="M41.5 91c0-5 6.8-8.2 21-8.5" stroke="url(#aipRimWarm)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
        <path d="M45 92.5c5.5-2 13-1.5 18 1.5v8.5c-5.5 2.5-13.5 1.8-18.5-2z" fill="#ffe1c4" opacity=".34"/>
        <path d="M83 92.5c-5.5-2-13-1.5-18 1.5v8.5c5.5 2.5 13.5 1.8 18.5-2z" fill="#ffe1c4" opacity=".26"/>
        <path d="M46.5 101.5q8.2 4.2 16 0M65.5 101.5q8.2 4.2 16 0" stroke="#b9784c" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>
        <!-- definición abdominal y oblicuos suaves -->
        <path d="M64 104.5v20.5" stroke="#b9784c" stroke-width="1.3" stroke-linecap="round" opacity=".42"/>
        <rect x="55.5" y="106.5" width="7" height="4.8" rx="2.4" fill="#ffe1c4" opacity=".28"/>
        <rect x="65.5" y="106.5" width="7" height="4.8" rx="2.4" fill="#ffe1c4" opacity=".24"/>
        <rect x="56.2" y="113" width="6.5" height="4.6" rx="2.3" fill="#ffe1c4" opacity=".25"/>
        <rect x="65.3" y="113" width="6.5" height="4.6" rx="2.3" fill="#ffe1c4" opacity=".22"/>
        <rect x="57" y="119.2" width="5.8" height="4.4" rx="2.2" fill="#ffe1c4" opacity=".22"/>
        <rect x="65.2" y="119.2" width="5.8" height="4.4" rx="2.2" fill="#ffe1c4" opacity=".18"/>
      </g>

      <!-- polera deportiva ajustada Prime OS con rim-light cian 2.5D -->
      <g id="aip-shirt">
        <path d="M39.5 91c0-6.5 8-10 24.5-10s24.5 3.5 24.5 10l-4.2 34c-.5 4-3.3 6-7.3 6H51c-4 0-6.8-2-7.3-6z" fill="url(#aipShirt)"/>
        <!-- volumen suave de pecho en la tela -->
        <path d="M44 92c6-2 14-1 19 2v9c-6 2-14 1-19-2zM84 92c-6-2-14-1-19 2v9c6 2 14 1 19-2z" fill="url(#aipShirtLight)"/>
        <!-- rim-light sutil cian en hombros -->
        <path d="M41.2 89.2c1.6-4.2 7.5-7 16-7.5" stroke="url(#aipRimCyan)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
        <path d="M86.8 89.2c-1.6-4.2-7.5-7-16-7.5" stroke="url(#aipRimCyan)" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".65"/>
        <!-- oclusión lateral 2.5D junto a brazos -->
        <path d="M42.8 97.5l2.5 23.5" stroke="#06101e" stroke-width="2.2" stroke-linecap="round" opacity=".32"/>
        <path d="M85.2 97.5l-2.5 23.5" stroke="#06101e" stroke-width="2.2" stroke-linecap="round" opacity=".38"/>
        <!-- cuello deportivo -->
        <path d="M54.5 82.5l9.5 9.2 9.5-9.2" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M56.5 81.8l7.5 7.4 7.5-7.4z" fill="url(#aipSkinBody)"/>
        <!-- franjas técnicas Prime OS -->
        <path d="M44.5 118.5h39" stroke="#38bdf8" stroke-width="1.9" opacity=".48"/>
        <path d="M45 122.5h38" stroke="#091526" stroke-width="2.5" opacity=".58"/>
        <!-- emblema minimalista pecho -->
        <path d="M73.5 96.5l-2.6 4.4h2.2l-1.5 3.8 4.4-5h-2.3z" fill="url(#aipAccent)"/>
      </g>
    </g>

    <!-- brazo izquierdo articulado (hombro/deltoide + bíceps + antebrazo) -->
    <g id="aip-armL" style="transform-origin:42px 92px">
      <!-- deltoide + brazo superior -->
      <path d="M43 87c-6.5 1-11.5 5.8-12 13l-.4 12.5c0 3.6 2.8 6 6.2 6s6.2-2.4 6.4-6l1.2-16.5z" fill="url(#aipSkinBody)"/>
      <!-- pico de bíceps (crece en poseBiceps) -->
      <ellipse id="aip-bicepL" cx="39.5" cy="105" rx="4.2" ry="6.2" fill="#f6cca8" opacity=".55" style="transform-origin:39.5px 105px"/>
      <!-- manga ajustada (se oculta al quitarse la polera) -->
      <path id="aip-sleeveL" d="M44 86.2c-6.8 1-12 5.6-13.2 12.8l-.8 5.8 12.6 1.8 2.8-15.6z" fill="url(#aipShirt)"/>
      <path d="M41.5 87.2c-4.8 1.2-8.4 4.4-9.8 9.2" stroke="url(#aipRimCyan)" stroke-width="1.25" fill="none" stroke-linecap="round" opacity=".75"/>
      <!-- antebrazo + mano (pivote en el codo) -->
      <g id="aip-forearmL" style="transform-origin:36.5px 113px">
        <path d="M31.5 111.5c0-3 2.4-5 5-5s5 2 5 5l-.8 15.5c-.2 3-2 4.8-4.4 4.8s-4.2-1.8-4.4-4.8z" fill="url(#aipSkinBody)"/>
        <!-- mancuerna 2.5D izquierda (oculta salvo en curlsBiceps) -->
        <g id="aip-dbL" opacity="0" style="transform-origin:36.3px 130px">
          <rect x="24.3" y="128.1" width="24" height="3.8" rx="1.6" fill="url(#aipBarGrad)"/>
          <rect x="22.8" y="123.8" width="5.2" height="12.4" rx="2" fill="#1e293b"/>
          <rect x="23.6" y="124.8" width="1.5" height="10.4" rx=".7" fill="#38bdf8" opacity=".68"/>
          <rect x="44.6" y="123.8" width="5.2" height="12.4" rx="2" fill="#1e293b"/>
          <rect x="45.4" y="124.8" width="1.5" height="10.4" rx=".7" fill="#38bdf8" opacity=".68"/>
        </g>
        <circle cx="36.3" cy="130" r="5.2" fill="url(#aipSkinFace)"/>
      </g>
    </g>

    <!-- brazo derecho articulado (hombro/deltoide + bíceps + antebrazo) -->
    <g id="aip-armR" style="transform-origin:86px 92px">
      <!-- deltoide + brazo superior -->
      <path d="M85 87c6.5 1 11.5 5.8 12 13l.4 12.5c0 3.6-2.8 6-6.2 6s-6.2-2.4-6.4-6l-1.2-16.5z" fill="url(#aipSkinBody)"/>
      <!-- pico de bíceps (crece en poseBiceps) -->
      <ellipse id="aip-bicepR" cx="88.5" cy="105" rx="4.2" ry="6.2" fill="#f6cca8" opacity=".55" style="transform-origin:88.5px 105px"/>
      <!-- manga ajustada -->
      <path id="aip-sleeveR" d="M84 86.2c6.8 1 12 5.6 13.2 12.8l.8 5.8-12.6 1.8-2.8-15.6z" fill="url(#aipShirt)"/>
      <path d="M86.5 87.2c4.8 1.2 8.4 4.4 9.8 9.2" stroke="url(#aipRimCyan)" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".55"/>
      <!-- antebrazo + mano (pivote en el codo) -->
      <g id="aip-forearmR" style="transform-origin:91.5px 113px">
        <path d="M86.5 111.5c0-3 2.4-5 5-5s5 2 5 5l-.4 15.5c-.2 3-2 4.8-4.4 4.8s-4.2-1.8-4.4-4.8z" fill="url(#aipSkinBody)"/>
        <!-- mancuerna 2.5D derecha (oculta salvo en curlsBiceps) -->
        <g id="aip-dbR" opacity="0" style="transform-origin:91.7px 130px">
          <rect x="79.7" y="128.1" width="24" height="3.8" rx="1.6" fill="url(#aipBarGrad)"/>
          <rect x="78.2" y="123.8" width="5.2" height="12.4" rx="2" fill="#1e293b"/>
          <rect x="79" y="124.8" width="1.5" height="10.4" rx=".7" fill="#38bdf8" opacity=".68"/>
          <rect x="100" y="123.8" width="5.2" height="12.4" rx="2" fill="#1e293b"/>
          <rect x="100.8" y="124.8" width="1.5" height="10.4" rx=".7" fill="#38bdf8" opacity=".68"/>
        </g>
        <circle cx="91.7" cy="130" r="5.2" fill="url(#aipSkinFace)"/>
      </g>
    </g>

    <!-- cuaderno con espiral y lápiz animado -->
    <g id="aip-props">
      <g id="aip-notebook" style="transform-origin:28px 124px">
        <g transform="translate(15,109) rotate(-6)">
          <rect x="2" y="1.5" width="23" height="29" rx="3" fill="#0f172a" opacity=".32"/>
          <rect x="0" y="0" width="23" height="29" rx="3" fill="#f8fafc"/>
          <rect x="0" y="0" width="5.2" height="29" rx="2.4" fill="url(#aipAccent)"/>
          <g stroke="#64748b" stroke-width="1.3" fill="none">
            <path d="M-2 5h4.4M-2 10.2h4.4M-2 15.4h4.4M-2 20.6h4.4M-2 25.6h4.4"/>
          </g>
          <rect x="8.2" y="6.2" width="11.5" height="2" rx="1" fill="#64748b"/>
          <rect x="8.2" y="11.4" width="10" height="2" rx="1" fill="#94a3b8"/>
          <rect x="8.2" y="16.6" width="11.5" height="2" rx="1" fill="#64748b"/>
          <path d="M8.8 23.4l2.1 1.9 4.2-4.2" stroke="#0ea5e9" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
      <g id="aip-pencil" style="transform-origin:92px 122px">
        <g transform="translate(92,109) rotate(24)">
          <rect x="0" y="0" width="4.4" height="21" rx="1.4" fill="#fbbf24"/>
          <rect x="0" y="0" width="4.4" height="4.2" rx="1.4" fill="#fb7185"/>
          <rect x="0" y="3.6" width="4.4" height="1.8" fill="#cbd5e1"/>
          <polygon points="0,21 4.4,21 2.2,26.5" fill="#f3c59f"/>
          <polygon points="1,24.2 3.4,24.2 2.2,26.5" fill="#1e293b"/>
        </g>
      </g>
    </g>

    <!-- cabeza estilizada con pelo castaño con rulos, fade lateral y rim-light 2.5D -->
    <g id="aip-head" style="transform-origin:64px 82px">
      <!-- cuello atlético con sombra de oclusión bajo mandíbula -->
      <rect x="56.5" y="72.5" width="15" height="14" rx="5.5" fill="url(#aipSkinShade)"/>
      <ellipse cx="64" cy="79.2" rx="7.6" ry="3.2" fill="#8b522c" opacity=".28"/>

      <!-- orejas discretas -->
      <ellipse cx="38.5" cy="59.5" rx="4.1" ry="5.8" fill="url(#aipSkinBody)"/>
      <ellipse cx="89.5" cy="59.5" rx="4.1" ry="5.8" fill="url(#aipSkinBody)"/>

      <!-- rostro proporcionado con mandíbula definida (sin contorno duro tipo cómic) -->
      <path d="M40 54.5c0-16.5 10-25.5 24-25.5s24 9 24 25.5c0 12.2-5.5 22-14.5 25.4-3.2 1.2-6.3 1.7-9.5 1.7s-6.3-.5-9.5-1.7C45.5 76.5 40 66.7 40 54.5z" fill="url(#aipSkinFace)"/>
      <!-- sombra sutil bajo pómulos/mentón -->
      <path d="M47 73.5q17 8.5 34 0c-3.5 5.2-10 8-17 8s-13.5-2.8-17-8z" fill="#b9784c" opacity=".18"/>

      <!-- degradado (fade) limpio a los costados (sienes y patillas) -->
      <path d="M40 55.5c0-9.5 3.6-16.5 9.2-20.5l.8 7.5c-3.6 3.5-5.6 8.5-5.8 16.5l-4.2-1z" fill="url(#aipFadeL)"/>
      <path d="M88 55.5c0-9.5-3.6-16.5-9.2-20.5l-.8 7.5c3.6 3.5 5.6 8.5 5.8 16.5l4.2-1z" fill="url(#aipFadeR)"/>

      <!-- pelo castaño con rulos ligeramente más corto arriba -->
      <g id="aip-hair-base">
        <circle cx="48.5" cy="36.5" r="7.8" fill="url(#aipCurlBase)"/>
        <circle cx="58.5" cy="33.5" r="8.6" fill="url(#aipCurlBase)"/>
        <circle cx="69.5" cy="33.5" r="8.6" fill="url(#aipCurlBase)"/>
        <circle cx="79.5" cy="36.5" r="7.8" fill="url(#aipCurlBase)"/>
        <!-- rulos frontales cortos y definidos -->
        <circle cx="51" cy="40.2" r="5.8" fill="url(#aipCurlLight)"/>
        <circle cx="60.2" cy="38.4" r="6.2" fill="url(#aipCurlLight)"/>
        <circle cx="69.4" cy="38.6" r="6.1" fill="url(#aipCurlLight)"/>
        <circle cx="77.5" cy="40.6" r="5.4" fill="url(#aipCurlLight)"/>
      </g>

      <!-- rulos superiores más cortos con secondary motion + rim-light cálido/cian -->
      <g id="aip-hair-tuft" style="transform-origin:64px 32px">
        <circle cx="54" cy="30.8" r="6.6" fill="url(#aipCurlLight)"/>
        <circle cx="64" cy="29.2" r="7.4" fill="url(#aipCurlLight)"/>
        <circle cx="74" cy="30.8" r="6.6" fill="url(#aipCurlLight)"/>
        <!-- brillos cálidos y rim-light cian sutil en los rulos -->
        <path d="M51.5 28.4a4.2 4.2 0 0 1 5.4-1M61 26.2a4.6 4.6 0 0 1 6.2-.4M71.5 28.4a4.2 4.2 0 0 1 4.8 1.4" stroke="#d49e71" stroke-width="1.35" fill="none" stroke-linecap="round" opacity=".68"/>
        <path d="M49.4 29.2a6.4 6.4 0 0 1 7.2-4.6M59.8 24.4a6.8 6.8 0 0 1 8.4-.2" stroke="url(#aipRimCyan)" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".72"/>
        <path d="M56.2 36.4a4.2 4.2 0 0 1 5.2-.6M67.2 36.4a4.2 4.2 0 0 1 4.8.5" stroke="#b67d50" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".52"/>
      </g>

      <!-- cejas castañas expresivas -->
      <g id="aip-brows">
        <path id="aip-browL" style="transform-origin:52px 51px" d="M46.5 51.2q5.5-2.1 10.8 0" stroke="#472a16" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path id="aip-browR" style="transform-origin:76px 51px" d="M70.7 51.2q5.5-2.1 10.8 0" stroke="#472a16" stroke-width="2" fill="none" stroke-linecap="round"/>
      </g>

      <!-- ojos proporcionados y vivos (menos caricatura, más expresivos) -->
      <g id="aip-eyes">
        <ellipse cx="52" cy="59.4" rx="4.7" ry="4.1" fill="#f8fafc"/>
        <ellipse cx="76" cy="59.4" rx="4.7" ry="4.1" fill="#f8fafc"/>
        <g id="aip-pupils">
          <circle cx="52" cy="59.4" r="3.1" fill="#2c1d13"/>
          <circle cx="52" cy="59.4" r="1.7" fill="#0f172a"/>
          <circle cx="53.1" cy="58.2" r="1.15" fill="#ffffff"/>
          <circle cx="76" cy="59.4" r="3.1" fill="#2c1d13"/>
          <circle cx="76" cy="59.4" r="1.7" fill="#0f172a"/>
          <circle cx="77.1" cy="58.2" r="1.15" fill="#ffffff"/>
        </g>
      </g>

      <!-- párpados animados -->
      <rect id="aip-lidL" x="46.5" y="54.6" width="11.2" height="0" rx="2.2" fill="#e5b088"/>
      <rect id="aip-lidR" x="70.3" y="54.6" width="11.2" height="0" rx="2.2" fill="#e5b088"/>

      <!-- lentes modernos de marco fino grafito -->
      <g id="aip-glasses">
        <rect x="43.2" y="53.4" width="17.8" height="12.4" rx="4" fill="url(#aipLens)" stroke="#1e293b" stroke-width="1.85"/>
        <rect x="67" y="53.4" width="17.8" height="12.4" rx="4" fill="url(#aipLens)" stroke="#1e293b" stroke-width="1.85"/>
        <path d="M61 59.2q3-1.3 6 0" stroke="#1e293b" stroke-width="1.85" fill="none" stroke-linecap="round"/>
        <path d="M39.8 57.6l3.4.9M84.8 58.5l3.4-.9" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M46 63.8l5.4-8.2M50.2 64.1l4-6" stroke="#ffffff" stroke-width="1.15" stroke-linecap="round" opacity=".5"/>
        <path d="M69.8 63.8l5.4-8.2M74 64.1l4-6" stroke="#ffffff" stroke-width="1.15" stroke-linecap="round" opacity=".5"/>
      </g>

      <!-- nariz y sombra suave -->
      <path d="M63.8 62.8q1.2 2.2-.2 3.8" stroke="#be8055" stroke-width="1.25" fill="none" stroke-linecap="round" opacity=".75"/>

      <!-- boca expresiva -->
      <path id="aip-mouth" d="M57.5 72.4q6.5 4.4 13 0" stroke="#3b2316" stroke-width="2" fill="none" stroke-linecap="round"/>

      <!-- gota de sudor animable -->
      <g id="aip-sweat" opacity="0">
        <path d="M95 42c0 0 3.8 4.8 3.8 7.6a3.8 3.8 0 1 1-7.6 0c0-2.8 3.8-7.6 3.8-7.6z" fill="#38bdf8"/>
        <circle cx="93.9" cy="48.8" r="1.1" fill="#e0f2fe"/>
      </g>
    </g>
  </g>
</svg>`;
  }

  /* ------------------------------------------------- inteligencia de frases */
  const FRASES_GENERAL = [
    'La serie que no registras, no existe.',
    'Mejor un plan sólido que repites que uno extremo que abandonas.',
    'Dejar 1–2 reps en recámara construye más fuerza sin quemarte.',
    'El mismo peso con mejor control ya es progreso real.',
    'Si aparece dolor agudo, para y escucha: es información, no reto.',
    'Más volumen ayuda… solo hasta el límite de tu recuperación.',
    'Calienta 5 minutos antes de cargar; tus articulaciones lo agradecen.',
    'Dormir bien es el potenciador de rendimiento más infravalorado.',
    'Nadie se pone fuerte en un día ni pierde todo por faltar uno.',
    'Anota tu RIR. La memoria engaña; los datos te guían.',
    'Primero técnica limpia; los kilos llegan solos detrás.',
    'Descansar 2–3 min en básicos te permite rendir mucho mejor.',
    'Hoy suma una repetición limpia más que la semana pasada.',
    'Controlar la bajada multiplica el estímulo con menos riesgo.',
    'Si hoy vienes cansado, ajusta carga o volumen, pero mantén el hábito.',
    '¿Dudas con tu rutina o tus series? Haz clic y lo ajustamos juntos.',
    'La sobrecarga progresiva también es mejorar el rango de movimiento.',
    'Entrenar cerca del fallo con buena técnica vale más que sumar series basura.'
  ];

  const FRASES_HORA = {
    manana: [
      '¡Buenos días! Gran momento para activar el cuerpo.',
      'Arrancar la mañana con constancia marca el ritmo del día.',
      '¡Buen día! ¿Planificamos o registramos tu sesión de hoy?'
    ],
    tarde: [
      '¡Buenas tardes! ¿Listo para sumar una sesión sólida hoy?',
      'Buena hora para entrenar fuerte y con buena técnica.',
      '¡Ey, buenas tardes! Púlsame si quieres ajustar tu rutina.'
    ],
    noche: [
      'Si entrenas de noche, prioriza una buena vuelta a la calma.',
      'Recuerda descansar bien hoy: el músculo crece cuando duermes.',
      '¡Buenas noches! Gran momento para revisar tu plan de mañana.'
    ]
  };

  const FRASES_VISTA = {
    'view-inicio': [
      'Bienvenido a Prime OS. Púlsame si quieres que te guíe paso a paso.',
      'Desde aquí tienes todo a mano: rutina, registro y evidencia.',
      '¿Primera vez por aquí? Haz clic y armamos tu plan sin rodeos.'
    ],
    'view-formulario': [
      'Completar el formulario inicial ayuda a adaptar el plan a tu salud.',
      'Cuéntame lesiones, equipo y días reales: el mejor plan es el tuyo.',
      'Sin prisa con el formulario; esos datos evitan sobrecargas innecesarias.'
    ],
    'view-crear': [
      '¿Dudas con los días o la distribución? Púlsame y lo vemos juntos.',
      'Elige los días que puedas cumplir de verdad, no los de una semana ideal.',
      'Ajustar volumen y frecuencia desde el inicio ahorra meses de prueba y error.'
    ],
    'view-rutina': [
      'Tu rutina es una guía viva: respeta el RIR y la técnica en cada bloque.',
      'Si un ejercicio te molesta, haz clic y buscamos una variante segura.',
      'Calienta con 1–2 series ligeras antes de tus series efectivas.'
    ],
    'view-registrar': [
      'Anota tu RIR real: tu memoria miente, el registro no.',
      'Registrar carga, reps y sensaciones es el secreto del progreso continuo.',
      'Aunque hoy bajes 1 rep, anótalo: los datos cuentan la historia real.'
    ],
    'view-progreso': [
      'Mira la tendencia en semanas, no un solo día bueno o malo.',
      'Subir reps con el mismo peso también es progreso sólido.',
      'Si una curva se estanca, revisemos sueño, RIR o volumen semanal.'
    ],
    'view-evidencia': [
      'Cada gráfico muestra qué dice el estudio… y también qué NO dice.',
      'Ciencia aplicada sin dogmas: la evidencia orienta, tu cuerpo confirma.',
      '¿Quieres traducir alguno de estos estudios a tu rutina? Pregúntame.'
    ],
    'view-ajustes': [
      'Personaliza Prime OS a tu ritmo: unidades, respaldo y preferencias.',
      'Mantén tus datos respaldados para no perder tu historial de marcas.'
    ]
  };

  const FRASES_ACCION = {
    dominadas: [
      '¡A por unas dominadas! Camino a la barra y pecho arriba…',
      'Sube explosivo, baja controlado. Espalda de acero.',
      'Hombros abajo, escápulas firmes… ¡una más!',
      'Agarre firme, barbilla sobre la barra y aterrizaje limpio.'
    ],
    flexiones: [
      'Core bien firme: unas flexiones limpias nunca fallan.',
      'Codos a 45° y bloque recto de pies a cabeza.',
      'Baja con control, empuja fuerte contra el suelo.',
      'Flexiones técnicas: pecho abajo, abdomen apretado.'
    ],
    sentadillas: [
      'Sentadillas profundas: rodillas firmes y ritmo constante.',
      'Piernas fuertes, base sólida para todo lo demás.',
      'Control en la bajada, potencia en la subida.',
      'Pies plantados, pecho alto y a bajar profundo.'
    ],
    skipping: [
      '¡Rodillas arriba! Skipping rápido para disparar la energía.',
      'Frecuencia alta y braceo ágil: así se activa el sistema nervioso.',
      '¡Pum, pum, pum! Nada como un skipping para entrar en calor.'
    ],
    boxeando: [
      '¡Jab, directo, gancho! Guardia arriba y pies ligeros.',
      'Combinación rápida: cardio, coordinación y reflejos al 100%.',
      '¡Golpe seco y vuelta a la guardia! Pura explosividad.'
    ],
    corriendo: [
      '¡A ritmo vivo! Carrera en el lugar para encender motores.',
      'Zancada ágil, torso ligeramente inclinado y respiración estable.',
      '¡Sprint controlado! La capacidad aeróbica mejora tu recuperación.'
    ],
    poseBiceps: [
      'La constancia se nota. ¡A seguir sumando!',
      'Bíceps en guardia… ¿y tú ya entrenaste hoy?',
      'Técnica + paciencia = resultados reales.'
    ],
    quitarsePolera: [
      'Uf, subió la temperatura aquí… ¡modo entrenamiento!',
      'Calentando motores de verdad.'
    ],
    ponersePolera: [
      'Listo, de vuelta a planificar tu próxima sesión.',
      'Recuperando el aliento y revisando tus marcas.'
    ],
    saludar: [
      '¡Ey! ¿Revisamos tu rutina o ajustamos series?',
      'Aquí estoy si quieres planificar tu semana.',
      '¡Buenas! Haz clic cuando quieras charlar sobre tu plan.'
    ],
    escribir: [
      'Anotando cargas y RIR para la próxima semana…',
      'Sin registro no hay sobrecarga progresiva.',
      'Revisando el volumen semanal en la libreta.'
    ],
    estirar: [
      'Respira hondo. Movilidad también es rendimiento.',
      'Soltando tensión entre bloques para cuidar la técnica.',
      'Un minuto de movilidad mejora tu rango en cada serie.'
    ],
    trotar: [
      'Activación rápida: sube pulsaciones antes de cargar.',
      '5 minutos de calentamiento hacen toda la diferencia.',
      'Trote suave para lubricar articulaciones y entrar en foco.'
    ],
    curlsBiceps: [
      'Curls controlados: codos pegados al torso y cero balanceo.',
      'Sube firme, aprieta el bíceps arriba y baja en 2 segundos.',
      'Alternados primero, simultáneos para rematar. ¡Puro foco!'
    ],
    recuperar: [
      'Respira hondo… descansar bien entre series multiplica el rendimiento.',
      'Recuperando pulso y preparando el siguiente bloque.',
      'Buena serie. Hidrátate y baja pulsaciones con calma.'
    ],
    dormir: [
      'Zzz… el músculo crece cuando duermes.',
      'Microsiesta táctica de recuperación… Zzz.'
    ],
    despertar: [
      '¡Ey! Ya desperté 😅 ¿En qué te ayudo?',
      '¡Ups, me pillaste descansando! Púlsame de nuevo para charlar.',
      '¡Listo y activo! Tócame otra vez si quieres revisar tu plan.'
    ]
  };

  function detectarVistaActiva() {
    try {
      const el = document.querySelector && document.querySelector('.view.active');
      return (el && el.id) ? el.id : '';
    } catch {
      return '';
    }
  }

  function crearCerebroFrases() {
    const recientes = [];
    let saludoHorarioHecho = false;
    let ultimaVistaSaludada = '';
    function elegir(lista) {
      const disponibles = lista.filter(f => !recientes.includes(f));
      const pool = disponibles.length ? disponibles : lista;
      const frase = pool[Math.floor(Math.random() * pool.length)];
      recientes.push(frase);
      if (recientes.length > 16) recientes.shift();
      return frase;
    }
    function franjaHoraria() {
      const h = new Date().getHours();
      if (h >= 6 && h < 12) return 'manana';
      if (h >= 12 && h < 20) return 'tarde';
      return 'noche';
    }
    return {
      saludoInicial() {
        saludoHorarioHecho = true;
        return elegir(FRASES_HORA[franjaHoraria()]);
      },
      paraVista() {
        const vista = detectarVistaActiva();
        const lista = FRASES_VISTA[vista];
        if (!lista) return null;
        ultimaVistaSaludada = vista;
        return elegir(lista);
      },
      paraAccion(accion) {
        if (!saludoHorarioHecho && Math.random() < 0.35) return this.saludoInicial();
        const vista = detectarVistaActiva();
        const frasesVista = FRASES_VISTA[vista];
        // Si cambió de vista o por probabilidad contextual, suelta consejo inteligente de la vista actual
        if (frasesVista && ((vista && vista !== ultimaVistaSaludada && Math.random() < 0.72) || Math.random() < 0.28)) {
          ultimaVistaSaludada = vista;
          return elegir(frasesVista);
        }
        const esp = FRASES_ACCION[accion];
        if (esp && Math.random() < 0.78) return elegir(esp);
        return elegir(FRASES_GENERAL);
      },
      general: () => elegir(FRASES_GENERAL)
    };
  }

  /* ------------------------------------------------- matemáticas de animación */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeInOut = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const envelope = (p, intro = .16, outro = .16) => {
    if (p < intro) return easeInOut(p / intro);
    if (p > 1 - outro) return easeInOut((1 - p) / outro);
    return 1;
  };
  const damp = (curr, target, lambda, dt) => curr + (target - curr) * (1 - Math.exp(-lambda * dt));

  const ACCIONES_INTENSAS = [
    'dominadas', 'flexiones', 'sentadillas', 'skipping',
    'boxeando', 'corriendo', 'curlsBiceps'
  ];
  const ACCIONES_SUAVES = [
    'estirar', 'poseBiceps', 'quitarsePolera', 'escribir', 'saludar'
  ];
  const ACCIONES = ACCIONES_INTENSAS.concat(ACCIONES_SUAVES);

  /* ------------------------------------------------- motor de animación 2.5D */
  function Mascota(root, bubbleEl, hooks = {}) {
    const $ = s => root.querySelector(s);
    const stage = $('#aip-stage') || root;
    const body = $('#aip-body'), head = $('#aip-head'), torso = $('#aip-torso');
    const legs = $('#aip-legs'), legL = $('#aip-legL'), legR = $('#aip-legR');
    const armL = $('#aip-armL'), armR = $('#aip-armR');
    const forearmL = $('#aip-forearmL'), forearmR = $('#aip-forearmR');
    const bicepL = $('#aip-bicepL'), bicepR = $('#aip-bicepR');
    const dbL = $('#aip-dbL'), dbR = $('#aip-dbR');
    const shirt = $('#aip-shirt'), bare = $('#aip-bare');
    const sleeveL = $('#aip-sleeveL'), sleeveR = $('#aip-sleeveR');
    const props = $('#aip-props'), notebook = $('#aip-notebook'), pencil = $('#aip-pencil');
    const bar = $('#aip-bar'), mouth = $('#aip-mouth'), sweat = $('#aip-sweat');
    const lidL = $('#aip-lidL'), lidR = $('#aip-lidR');
    const browL = $('#aip-browL'), browR = $('#aip-browR');
    const pupils = $('#aip-pupils'), hairTuft = $('#aip-hair-tuft');
    const floorWrap = $('#aip-floor-wrap'), floor = $('#aip-floor'), floorPenumbra = $('#aip-floor-penumbra');
    const fx = $('#aip-fx');
    const zzz = $('#aip-zzz'), z1 = $('#aip-z1'), z2 = $('#aip-z2'), z3 = $('#aip-z3');

    function getViewportWidth() {
      return Math.max(320, Number(global.innerWidth) || 1024);
    }
    function getMaxPosX() {
      const vw = getViewportWidth();
      if (vw <= 520) return clamp(Math.floor(vw * 0.24), 40, 90);
      return clamp(Math.floor(vw * 0.34), 80, 320);
    }

    // Estado interpolado continuo (cero saltos bruscos, 2.5D + locomoción)
    const S = {
      posX: 0, facingScale: 1, stageRotY: 0, hoverScale: 1,
      bodyX: 0, bodyY: 0, bodyRot: 0, bodySX: 1, bodySY: 1,
      torsoSX: 1, torsoSY: 1, headY: 0, headRot: 0, hairRot: 0, hairY: 0,
      armL: 0, armR: 0, forearmL: 0, forearmR: 0, bicepLS: 1, bicepRS: 1, dbOp: 0,
      legL: 0, legR: 0, legLY: 0, legRY: 0, legsSY: 1,
      eyeX: 0, eyeY: 0, browY: 0, browTilt: 0,
      nbRot: 0, penX: 0, penY: 0, penRot: 0,
      propsOp: 1, barOp: 0, barY: -24,
      floorOp: .52, floorPenOp: .26, floorSX: 1, floorX: 0,
      sweatOp: 0, sweatY: 0, fxOp: 0, zzzOp: 0, lidOverride: 0
    };
    const T = Object.assign({}, S);

    let lastNow = (global.performance && performance.now) ? performance.now() : Date.now();
    let tAcc = 0;
    let accion = null, accionDur = 0, accionElapsed = 0;
    let paused = false;
    let sinPolera = false, ciclosSinPolera = 0;
    let nextBlink = 2.4, blinkTimer = 0, blinkPhase = 0, doubleBlink = false;
    let pointerEyeX = 0, pointerEyeY = 0, pointerRotY = 0, pointerActiveUntil = 0, hovered = false;
    let lastHoverGreet = 0;
    let lookUpUntil = 0;
    let mouthState = 'smile';

    // Estado de locomoción real por la franja inferior
    let walkTargetX = 0, walkStartX = 0, walkDir = 0, walkSpeed = 48;
    let walkCycle = 0;

    // Director de comportamiento natural (observando -> paseo -> asentando -> accion -> recuperar/dormir)
    let directorState = 'observando';
    let directorTimer = 5.2; // primer descanso tras el saludo inicial
    let pendingAction = null;
    let chainNextAction = null;
    let sesionesDesdeSiesta = 0;
    const recientesAcc = [];

    const MOUTHS = {
      smile: 'M57.5 72.4q6.5 4.4 13 0',
      big: 'M56 71.2q8 6.8 16 0',
      effort: 'M59 74.6q5 -3.6 10 0',
      focus: 'M59.8 73.1q4.2 1.2 8.4 0',
      exhale: 'M61.2 73.4a2.8 2.1 0 1 0 5.6 0a2.8 2.1 0 1 0-5.6 0',
      sleep: 'M61.8 73.3a2.2 1.5 0 1 0 4.4 0a2.2 1.5 0 1 0-4.4 0',
      talk1: 'M58.5 72.1q5.5 5.4 11 0',
      talk2: 'M60.6 72.9a3.4 2.3 0 1 0 6.8 0a3.4 2.3 0 1 0-6.8 0',
      talk3: 'M58.6 72.8q5.4 2.3 10.8 0'
    };

    const DURACIONES = {
      caminar: 2600,
      recuperar: 2200,
      dormir: 16500,
      despertar: 2100,
      dominadas: 5400,
      flexiones: 4400,
      sentadillas: 4200,
      curlsBiceps: 4400,
      skipping: 3600,
      boxeando: 3800,
      corriendo: 3600,
      trotar: 3200,
      poseBiceps: 3100,
      quitarsePolera: 2300,
      ponersePolera: 2100,
      saludar: 2400,
      escribir: 3400,
      estirar: 3200
    };

    // Seguimiento sutil de mirada y rotación 2.5D hacia el cursor (siempre activo)
    function onPointerMove(e) {
      if (paused || (accion && accion !== 'observando')) return;
      const rect = root.getBoundingClientRect ? root.getBoundingClientRect() : null;
      if (!rect || !rect.width) return;
      const cx = rect.left + rect.width * .5;
      const cy = rect.top + rect.height * .34;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (Math.hypot(dx, dy) < 420) {
        pointerEyeX = clamp(dx / 120, -1.6, 1.6);
        pointerEyeY = clamp(dy / 120, -1.05, 1.05);
        pointerRotY = clamp(dx / 26, -13, 13);
        pointerActiveUntil = ((global.performance && performance.now) ? performance.now() : Date.now()) + 2200;
      }
    }
    if (global.addEventListener) {
      global.addEventListener('pointermove', onPointerMove, { passive: true });
      global.addEventListener('resize', () => {
        const mx = getMaxPosX();
        if (S.posX > mx) S.posX = mx;
        if (walkTargetX > mx) walkTargetX = mx;
        updateBubblePosition();
      }, { passive: true });
    }
    if (root.addEventListener) {
      root.addEventListener('pointerenter', () => {
        hovered = true;
        const now = (global.performance && performance.now) ? performance.now() : Date.now();
        if (!paused && !accion && directorState === 'observando' && now - lastHoverGreet > 12000) {
          lastHoverGreet = now;
          if (typeof hooks.onHoverGreet === 'function') hooks.onHoverGreet();
        }
      });
      root.addEventListener('pointerleave', () => { hovered = false; });
    }

    function setPolera(visible) {
      const oShirt = visible ? 1 : 0;
      const oBare = visible ? 0 : 1;
      if (shirt) shirt.style.opacity = oShirt;
      if (sleeveL) sleeveL.style.opacity = oShirt;
      if (sleeveR) sleeveR.style.opacity = oShirt;
      if (bare) bare.style.opacity = oBare;
      sinPolera = !visible;
    }

    function resetTargets() {
      T.facingScale = 1; T.stageRotY = 0; T.hoverScale = hovered ? 1.06 : 1;
      T.bodyX = 0; T.bodyY = 0; T.bodyRot = 0; T.bodySX = 1; T.bodySY = 1;
      T.torsoSX = 1; T.torsoSY = 1; T.headY = 0; T.headRot = 0;
      T.armL = 0; T.armR = 0; T.forearmL = 0; T.forearmR = 0; T.bicepLS = 1; T.bicepRS = 1; T.dbOp = 0;
      T.legL = 0; T.legR = 0; T.legLY = 0; T.legRY = 0; T.legsSY = 1;
      T.eyeX = 0; T.eyeY = 0; T.browY = 0; T.browTilt = 0;
      T.nbRot = 0; T.penX = 0; T.penY = 0; T.penRot = 0;
      T.propsOp = 1; T.barOp = 0; T.barY = -24;
      T.floorOp = .52; T.floorPenOp = .26; T.floorSX = 1; T.floorX = 0;
      T.sweatOp = 0; T.sweatY = 0; T.fxOp = 0; T.zzzOp = 0; T.lidOverride = 0;
      mouthState = 'smile';
    }

    function computeIdle(t) {
      resetTargets();
      const now = (global.performance && performance.now) ? performance.now() : Date.now();
      // Respiración calmada y natural (cero agitación)
      const breath = Math.sin(t * 1.85);
      const sway = Math.sin(t * 0.85);
      T.bodyX = sway * 1.0;
      T.bodyY = breath * 1.1;
      T.bodyRot = sway * 0.9;
      T.torsoSY = 1 + breath * .018;
      T.torsoSX = 1 + breath * .01;
      T.headY = breath * .45;

      // Reacción al cambio de vista: mira sutilmente hacia arriba
      if (now < lookUpUntil) {
        T.headRot = -3.8 + Math.sin(t * 1.8) * 1.2;
        T.eyeY = -1.15;
        T.eyeX = Math.sin(t * 1.1) * .5;
        T.browY = -.8;
        T.stageRotY = -4;
        mouthState = 'smile';
        return;
      }

      if (hovered) {
        T.headRot = -2.8 + Math.sin(t * 2.4) * 1.4;
        T.browY = -1.1;
        T.eyeX = pointerEyeX;
        T.eyeY = pointerEyeY;
        T.stageRotY = pointerRotY * 0.75;
        T.armR = -16 + Math.sin(t * 4.5) * 4;
        T.forearmR = -14 + Math.sin(t * 4.5) * 6;
        mouthState = 'big';
        return;
      }

      // En reposo observando: calma real (mirada serena -> consulta breve libreta -> mira entorno)
      const phase = t % 11.5;
      if (phase < 4.5) {
        // Mirando tranquilo el entorno
        const look = Math.sin(t * 0.9);
        T.headRot = look * 2.4;
        T.eyeX = look * 0.95;
        T.eyeY = -.15 + Math.cos(t * 0.7) * .2;
        T.stageRotY = look * 5.5;
        T.armR = -2 + Math.sin(t * 1.4) * 1.5;
        T.forearmR = 8;
        mouthState = 'smile';
      } else if (phase < 7.8) {
        // Consulta breve en su libreta
        const w = Math.sin(t * 9.5);
        T.headRot = 4.2 + Math.sin(t * 1.6) * 1.2;
        T.armR = -5 + w * 3.8;
        T.forearmR = 14 + w * 6.5;
        T.armL = 3 + Math.sin(t * 1.8) * 1.2;
        T.forearmL = -10;
        T.nbRot = 2 + Math.sin(t * 1.8) * 1.4;
        T.penX = Math.sin(t * 9.5) * 1.5;
        T.penY = Math.cos(t * 19.0) * .8;
        T.penRot = w * 6;
        T.eyeX = -.95; T.eyeY = .85;
        T.stageRotY = -6;
        mouthState = 'focus';
      } else {
        // Observación serena hacia el usuario/página
        T.headRot = -2.2 + Math.sin(t * 1.2) * 1.2;
        T.eyeX = .65 * Math.sin(t * 0.8);
        T.eyeY = -.4;
        T.browY = -.5;
        T.stageRotY = 4;
        mouthState = 'smile';
      }

      if (now < pointerActiveUntil) {
        T.eyeX = pointerEyeX;
        T.eyeY = pointerEyeY;
        T.stageRotY = pointerRotY;
      }
    }

    const acciones = {
      caminar(p, dt) {
        resetTargets();
        T.propsOp = 0;
        const maxPos = getMaxPosX();
        const dist = walkTargetX - S.posX;
        const absDist = Math.abs(dist);
        const dir = absDist > 0.5 ? (dist > 0 ? -1 : 1) : (walkDir || 1);
        walkDir = dir;

        // Aceleración/frenado suave al arrancar y al llegar
        const rampIn = clamp(p / 0.14, 0, 1);
        const rampOut = clamp(absDist / 20, 0.22, 1);
        const speedNow = walkSpeed * easeOutCubic(rampIn) * rampOut;
        if (dt > 0 && absDist > 0.6) {
          const stepPx = Math.min(absDist, speedNow * dt);
          S.posX = clamp(S.posX + Math.sign(dist) * stepPx, 0, maxPos);
        }

        // Giro natural 2.5D hacia la dirección de marcha
        T.facingScale = dir < 0 ? -1 : 1;
        T.stageRotY = dir < 0 ? -17 : 17;

        const strideAmp = clamp(rampIn * rampOut * 1.15, 0, 1);
        walkCycle += (dt > 0 ? dt : 0.016) * 7.6;
        const s = Math.sin(walkCycle);
        const bounce = Math.abs(Math.cos(walkCycle));

        T.bodyY = -bounce * 3.4 * strideAmp;
        T.bodyRot = (4.5 + s * 2.4) * strideAmp;
        T.legL = s * 24 * strideAmp;
        T.legR = -s * 24 * strideAmp;
        T.legLY = Math.max(0, -s) * -6.5 * strideAmp;
        T.legRY = Math.max(0, s) * -6.5 * strideAmp;
        // Braceo contrario relajado
        T.armL = (-s * 22 + 4) * strideAmp;
        T.armR = (s * 22 - 4) * strideAmp;
        T.forearmL = (-14 - Math.max(0, -s) * 14) * strideAmp;
        T.forearmR = (14 + Math.max(0, s) * 14) * strideAmp;
        T.headRot = (-2.2 - s * 1.4) * strideAmp;
        T.eyeX = 0.7;
        T.floorSX = 1 - bounce * .1 * strideAmp;
        T.floorOp = .52 - bounce * .07 * strideAmp;
        mouthState = 'smile';
      },

      recuperar(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .16, .22);
        // 2 respiraciones profundas y calmadas tras esfuerzo
        const inhale = Math.sin(p * Math.PI * 4) * .5 + .5;
        T.bodyY = (2.2 - inhale * 2.8) * env;
        T.bodyRot = Math.sin(p * Math.PI * 2) * 1.6 * env;
        T.torsoSY = 1 + inhale * .055 * env;
        T.torsoSX = 1 + inhale * .035 * env;
        T.headRot = (3.5 - inhale * 4.5) * env;
        // Manos relajadas cerca de cintura/muslos
        T.armL = (18 + inhale * 6) * env;
        T.armR = (-18 - inhale * 6) * env;
        T.forearmL = -26 * env;
        T.forearmR = 26 * env;
        T.sweatOp = clamp((1 - p * 1.35) * .75, 0, .75);
        T.sweatY = (p * 12) % 6;
        T.stageRotY = Math.sin(p * Math.PI * 2) * 5 * env;
        mouthState = p < .55 ? (inhale > .55 ? 'exhale' : 'smile') : 'big';
      },

      dormir(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .06, .06);
        const breath = Math.sin(tAcc * 1.25);
        T.lidOverride = 9.7 * env;
        T.bodyY = (3.5 + breath * 1.6) * env;
        T.bodyRot = (2.2 + breath * 1.2) * env;
        T.torsoSY = 1 + breath * .028 * env;
        T.torsoSX = 1 + breath * .016 * env;
        T.headY = (1.6 + breath * .7) * env;
        T.headRot = (10.5 + breath * 2.2) * env;
        T.armL = 10 * env;
        T.armR = -10 * env;
        T.forearmL = -16 * env;
        T.forearmR = 16 * env;
        T.browY = .9 * env;
        T.stageRotY = -7 * env;
        T.zzzOp = env;
        T.floorSX = 1.06;
        mouthState = 'sleep';
      },

      despertar(p) {
        resetTargets();
        T.propsOp = 0;
        T.zzzOp = 0;
        T.lidOverride = 0;
        if (p < .24) {
          // Sobresalto simpático al abrir los ojos
          const k = Math.sin((p / .24) * Math.PI);
          T.bodyY = -7 * k;
          T.bodySX = 1 - k * .05;
          T.bodySY = 1 + k * .07;
          T.headRot = -6 * k;
          T.browY = -2.0 * k;
          T.armL = 38 * k;
          T.armR = -38 * k;
          T.fxOp = k * .9;
          mouthState = 'exhale';
        } else if (p < .72) {
          // Estiramiento / bostezo rápido y amable
          const k = Math.sin(((p - .24) / .48) * Math.PI);
          T.bodyY = -4.5 * k;
          T.armL = 148 * k;
          T.armR = -148 * k;
          T.forearmL = -18 * k;
          T.forearmR = 18 * k;
          T.headRot = -4 * k;
          T.browY = -1.0 * k;
          T.stageRotY = Math.sin(p * Math.PI * 2) * 8;
          mouthState = k > .5 ? 'exhale' : 'big';
        } else {
          // Saludo cálido tras despertar
          const k = Math.sin(((p - .72) / .28) * Math.PI);
          const wave = Math.sin(p * Math.PI * 10);
          T.armR = (-124 + wave * 12) * k;
          T.forearmR = (-22 + wave * 24) * k;
          T.headRot = 4 * k;
          T.browY = -1.0 * k;
          T.fxOp = k * .7;
          mouthState = 'big';
        }
      },

      curlsBiceps(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .11, .13);
        T.dbOp = env;

        let curlL = 0, curlR = 0;
        if (p < .56) {
          // Fase 1: Curls alternados controlados (izq -> der -> izq -> der)
          const k = clamp((p - .08) / .48, 0, 1);
          const step = k * 4;
          const idx = Math.floor(step);
          const sub = Math.sin((step % 1) * Math.PI);
          const smooth = Math.pow(Math.max(0, sub), 0.85);
          if (idx % 2 === 0) curlL = smooth;
          else curlR = smooth;
        } else {
          // Fase 2: 2 curls simultáneos con contracción fuerte
          const k = clamp((p - .56) / .36, 0, 1);
          const sub = Math.sin(((k * 2) % 1) * Math.PI);
          const smooth = Math.pow(Math.max(0, sub), 0.85);
          curlL = smooth;
          curlR = smooth;
        }

        const esfuerzo = Math.max(curlL, curlR);
        // Codos estables cerca del torso, flexión real de antebrazo + contracción de bíceps
        T.armL = (12 + curlL * 14) * env;
        T.armR = (-12 - curlR * 14) * env;
        T.forearmL = (14 + curlL * 116) * env;
        T.forearmR = (-14 - curlR * 116) * env;
        T.bicepLS = 1 + curlL * .42 * env;
        T.bicepRS = 1 + curlR * .42 * env;
        // Leve inclinación y perspectiva 2.5D acompañando cada brazo
        T.bodyRot = (curlL - curlR) * 4.2 * env;
        T.stageRotY = (curlR - curlL) * 11 * env;
        T.bodyY = esfuerzo * 1.6 * env;
        T.torsoSX = 1 + esfuerzo * .035 * env;
        T.headRot = (curlR - curlL) * 3.5 * env;
        T.browTilt = esfuerzo > .55 ? 5.5 * env : 0;
        T.sweatOp = p > .52 && esfuerzo > .45 ? .85 * env : 0;
        T.sweatY = (p * 24) % 6;
        T.fxOp = p > .62 && esfuerzo > .65 ? .8 * env : 0;
        mouthState = esfuerzo > .62 ? 'effort' : 'focus';
      },

      dominadas(p) {
        resetTargets();
        T.propsOp = 0;

        if (p < .16) {
          // Fase 1: La barra metálica 2.5D aparece suavemente desde arriba mientras mira y se acomoda
          const k = p / .16;
          const barIn = easeOutCubic(k);
          T.barOp = barIn;
          T.barY = -24 * (1 - barIn);
          T.headRot = -4.5 * barIn;
          T.eyeY = -1.3;
          T.stageRotY = -6 * Math.sin(k * Math.PI);
          T.armL = 12 * barIn;
          T.armR = -12 * barIn;
          mouthState = 'focus';
        } else if (p < .28) {
          // Fase 2: Anticipación (flexión) + salto y agarre firme de la barra
          const k = (p - .16) / .12;
          T.barOp = 1;
          T.barY = 0;
          if (k < .40) {
            const sq = Math.sin((k / .40) * Math.PI);
            T.bodyY = sq * 9.5;
            T.legsSY = 1 - sq * .24;
            T.bodySX = 1 + sq * .08;
            T.bodySY = 1 - sq * .06;
            T.armL = 26 * sq; T.armR = -26 * sq;
          } else {
            const j = easeOutCubic((k - .40) / .60);
            T.bodyY = -48 * j;
            T.bodySX = 1 - (1 - j) * .05;
            T.bodySY = 1 + (1 - j) * .07;
            T.armL = 160 * j; T.armR = -160 * j;
            T.forearmL = -10 * j; T.forearmR = 10 * j;
            T.floorOp = .52 * (1 - j * .74);
            T.floorPenOp = .26 * (1 - j * .58);
            T.floorSX = 1 - j * .38;
          }
          T.eyeY = -1.2;
          mouthState = 'focus';
        } else if (p < .84) {
          // Fase 3: 3 dominadas fluidas con flexión real de codos y sudor
          T.barOp = 1;
          T.barY = 0;
          const m = (p - .28) / .56;
          const rep = (m * 3) % 1;
          const subida = Math.pow(Math.max(0, Math.sin(rep * Math.PI)), 0.85);
          T.bodyY = -(48 + subida * 64);
          T.armL = 160 - subida * 46;
          T.armR = -160 + subida * 46;
          T.forearmL = -8 + subida * 88;
          T.forearmR = 8 - subida * 88;
          T.bicepLS = 1 + subida * .28;
          T.bicepRS = 1 + subida * .28;
          T.legL = -8 - subida * 10;
          T.legR = 7 + subida * 12;
          T.headRot = subida * -3;
          T.stageRotY = Math.sin(m * Math.PI * 3) * 5;
          T.floorOp = Math.max(.04, .14 * (1 - subida));
          T.floorPenOp = Math.max(.03, .11 * (1 - subida * .7));
          T.floorSX = .62 - subida * .30;
          T.browY = subida > .38 ? 1.0 : 0;
          T.browTilt = subida > .38 ? 7 : 0;
          T.sweatOp = subida > .40 ? 1 : 0;
          T.sweatY = subida > .40 ? (rep * 10) % 7 : 0;
          mouthState = subida > .62 ? 'exhale' : (subida > .24 ? 'effort' : 'focus');
        } else {
          // Fase 4: Aterrizaje con squash & stretch y la barra desaparece hacia arriba
          const k = (p - .84) / .16;
          const barOut = clamp((k - .15) / .85, 0, 1);
          const barFade = 1 - easeInOut(barOut);
          T.barOp = barFade;
          T.barY = -24 * (1 - barFade);

          const land = easeInOut(clamp(k / .42, 0, 1));
          const squash = k > .38 ? Math.sin(clamp((k - .38) / .48, 0, 1) * Math.PI) : 0;
          T.bodyY = -48 * (1 - land) + squash * 7.5;
          T.bodySX = 1 + squash * .13;
          T.bodySY = 1 - squash * .11;
          T.legsSY = 1 - squash * .22;
          T.armL = 160 * (1 - land);
          T.armR = -160 * (1 - land);
          T.floorOp = .14 + land * .38;
          T.floorPenOp = .10 + land * .16;
          T.floorSX = .62 + land * .38 + squash * .16;
          T.fxOp = squash * .95;
          mouthState = 'big';
        }
      },

      flexiones(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .16, .16);
        const repPhase = clamp((p - .14) / .72, 0, 1);
        const baja = (p > .14 && p < .86) ? Math.sin(((repPhase * 4) % 1) * Math.PI) : 0;

        T.bodyX = 16 * env;
        T.bodyY = env * (32 + baja * 12);
        T.bodyRot = -78 * env;
        T.headRot = 22 * env;
        T.stageRotY = 10 * env;
        T.armL = (-16 - baja * 44) * env;
        T.armR = (16 + baja * 44) * env;
        T.forearmL = (-20 - baja * 58) * env;
        T.forearmR = (20 + baja * 58) * env;
        T.bicepLS = 1 + baja * .2 * env;
        T.bicepRS = 1 + baja * .2 * env;
        T.legL = 7 * env;
        T.legR = -5 * env;
        T.floorSX = 1 + env * .48;
        T.floorOp = .52 + env * .14;
        T.floorPenOp = .26 + env * .1;
        T.browTilt = baja > .35 ? 6.5 : 0;
        T.sweatOp = baja > .50 ? 1 : 0;
        T.sweatY = (repPhase * 30) % 7;
        mouthState = baja > .5 ? 'effort' : 'focus';
      },

      sentadillas(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .12, .14);
        const m = clamp((p - .08) / .82, 0, 1);
        const baja = Math.pow(Math.max(0, Math.sin(((m * 4) % 1) * Math.PI)), 0.9) * env;

        T.legsSY = 1 - baja * .38;
        T.bodyY = baja * 15;
        T.bodySY = 1 - baja * .05;
        T.bodySX = 1 + baja * .06;
        T.legL = 10 * baja;
        T.legR = -10 * baja;
        T.armL = 82 * baja;
        T.armR = -82 * baja;
        T.forearmL = 18 * baja;
        T.forearmR = -18 * baja;
        T.headRot = 5 * baja;
        T.stageRotY = -8 * baja;
        T.floorSX = 1 + baja * .28;
        T.floorOp = .52 + baja * .12;
        T.browTilt = baja > .55 ? 5 : 0;
        T.sweatOp = baja > .60 ? 1 : 0;
        T.sweatY = (m * 26) % 6;
        mouthState = baja > .52 ? 'effort' : 'smile';
      },

      skipping(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .12, .12);
        const step = p * Math.PI * 20;
        const s = Math.sin(step);
        const bounce = Math.abs(Math.cos(step));

        T.bodyY = -bounce * 7.5 * env;
        T.bodyRot = s * 4.2 * env;
        T.stageRotY = s * 8 * env;
        T.legL = s * 32 * env;
        T.legR = -s * 32 * env;
        T.legLY = Math.max(0, -s) * -15 * env;
        T.legRY = Math.max(0, s) * -15 * env;
        T.armL = (-s * 42 + 22) * env;
        T.armR = (s * 42 - 22) * env;
        T.forearmL = -78 * env;
        T.forearmR = 78 * env;
        T.headRot = -s * 3 * env;
        T.floorSX = 1 - bounce * .18 * env;
        T.floorOp = .52 - bounce * .12 * env;
        T.fxOp = (.45 + bounce * .55) * env;
        T.sweatOp = p > .45 ? .9 * env : 0;
        T.sweatY = (p * 34) % 7;
        mouthState = p > .6 ? 'exhale' : 'big';
      },

      boxeando(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .12, .14);
        const bounce = Math.abs(Math.sin(p * Math.PI * 10));
        const combo = p * Math.PI * 12;
        const punchL = Math.pow(Math.max(0, Math.sin(combo)), 1.5);
        const punchR = Math.pow(Math.max(0, -Math.sin(combo)), 1.5);

        T.bodyX = (punchR - punchL) * 5.5 * env;
        T.bodyY = (-bounce * 3.5 + (punchL + punchR) * 1.5) * env;
        T.bodyRot = (punchR - punchL) * 11 * env;
        T.stageRotY = (punchR - punchL) * 16 * env;
        T.headRot = (punchL - punchR) * 5.5 * env;
        T.armL = (54 + punchL * 54) * env;
        T.forearmL = (96 - punchL * 78) * env;
        T.armR = (-54 - punchR * 54) * env;
        T.forearmR = (-96 + punchR * 78) * env;
        T.bicepLS = 1 + punchL * .24 * env;
        T.bicepRS = 1 + punchR * .24 * env;
        T.legL = (8 + punchL * 10) * env;
        T.legR = (-8 - punchR * 10) * env;
        T.legLY = -bounce * 3.5 * env;
        T.legRY = -(1 - bounce) * 3.5 * env;
        T.browY = .8 * env;
        T.browTilt = 7.5 * env;
        T.fxOp = Math.max(punchL, punchR) * .95 * env;
        T.sweatOp = p > .5 ? .85 * env : 0;
        T.sweatY = (p * 28) % 6;
        mouthState = (punchL > .55 || punchR > .55) ? 'effort' : 'focus';
      },

      corriendo(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .12, .14);
        const step = p * Math.PI * 18;
        const s = Math.sin(step);
        const bounce = Math.abs(Math.cos(step));

        T.bodyY = -bounce * 8 * env;
        T.bodyRot = (10 + s * 3.5) * env;
        T.stageRotY = 14 * env;
        T.bodyX = Math.sin(p * Math.PI * 2) * 3 * env;
        T.legL = s * 38 * env;
        T.legR = -s * 38 * env;
        T.legLY = Math.max(0, -s) * -11 * env;
        T.legRY = Math.max(0, s) * -11 * env;
        T.armL = (-s * 54 + 16) * env;
        T.armR = (s * 54 - 16) * env;
        T.forearmL = (-72 + s * 16) * env;
        T.forearmR = (72 + s * 16) * env;
        T.headRot = (-6 - s * 2.5) * env;
        T.floorSX = 1 - bounce * .2 * env;
        T.floorOp = .52 - bounce * .14 * env;
        T.sweatOp = p > .4 ? .95 * env : 0;
        T.sweatY = (p * 36) % 7;
        T.fxOp = p > .55 ? (.4 + bounce * .5) * env : 0;
        mouthState = p > .55 ? 'exhale' : 'focus';
      },

      poseBiceps(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .18, .20);
        const pulse = Math.sin(p * Math.PI * 4) * .5 + .5;
        const flex = env * (0.85 + pulse * 0.15);

        // Doble bíceps clásico con flexión real de codos y volumen muscular
        T.armL = 92 * env;
        T.armR = -92 * env;
        T.forearmL = 114 * flex;
        T.forearmR = -114 * flex;
        T.bicepLS = 1 + .44 * flex;
        T.bicepRS = 1 + .44 * flex;
        T.torsoSX = 1 + .065 * flex;
        T.torsoSY = 1 + .045 * flex;
        T.bodyY = -3 * env;
        T.headRot = Math.sin(p * Math.PI * 2) * 5 * env;
        T.stageRotY = Math.sin(p * Math.PI * 2) * 11 * env;
        T.browY = -1.1 * env;
        T.fxOp = (p > .22 && p < .80) ? (.5 + pulse * .5) * env : 0;
        mouthState = 'big';
      },

      trotar(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .14, .14);
        const step = p * Math.PI * 14;
        const s = Math.sin(step);
        const bounce = Math.abs(Math.cos(step));

        T.bodyY = -bounce * 6 * env;
        T.bodyRot = s * 3.5 * env;
        T.stageRotY = s * 7 * env;
        T.legL = s * 22 * env;
        T.legR = -s * 22 * env;
        T.legLY = Math.max(0, -s) * -7 * env;
        T.legRY = Math.max(0, s) * -7 * env;
        T.armL = (-s * 30 + 18) * env;
        T.armR = (s * 30 - 18) * env;
        T.forearmL = -58 * env;
        T.forearmR = 58 * env;
        T.headRot = -s * 2.5 * env;
        T.floorSX = 1 - bounce * .14 * env;
        T.sweatOp = p > .55 ? .85 * env : 0;
        T.sweatY = (p * 30) % 6;
        mouthState = 'big';
      },

      quitarsePolera(p) {
        resetTargets();
        T.propsOp = 0;
        const lift = Math.sin(p * Math.PI);
        T.armL = 158 * lift;
        T.armR = -158 * lift;
        T.forearmL = 32 * lift;
        T.forearmR = -32 * lift;
        T.bodyY = -4 * lift + Math.sin(p * Math.PI * 3) * 1.8;
        T.torsoSY = 1 + lift * .04;
        T.headRot = Math.sin(p * Math.PI * 2) * 4.5;
        T.stageRotY = Math.sin(p * Math.PI * 2) * 9;
        if (p > .48 && !sinPolera) { setPolera(false); ciclosSinPolera = 0; }
        T.fxOp = p > .52 ? Math.sin(((p - .52) / .48) * Math.PI) : 0;
        mouthState = 'big';
      },

      ponersePolera(p) {
        resetTargets();
        T.propsOp = 0;
        const lift = Math.sin(p * Math.PI);
        T.armL = 152 * lift;
        T.armR = -152 * lift;
        T.forearmL = 28 * lift;
        T.forearmR = -28 * lift;
        T.bodyY = -3 * lift;
        if (p > .48 && sinPolera) { setPolera(true); ciclosSinPolera = 0; }
        mouthState = 'smile';
      },

      saludar(p) {
        resetTargets();
        T.propsOp = 0;
        const env = envelope(p, .16, .18);
        const wave = Math.sin(p * Math.PI * 7);
        T.armR = (-132 + wave * 12) * env;
        T.forearmR = (-24 + wave * 28) * env;
        T.headRot = (4.5 + wave * 2.5) * env;
        T.stageRotY = -7 * env;
        T.bodyY = Math.sin(p * Math.PI * 4) * 1.8 * env;
        T.browY = -1.1 * env;
        T.fxOp = env * .8;
        mouthState = 'big';
      },

      escribir(p) {
        resetTargets();
        const env = envelope(p, .14, .14);
        const scribble = Math.sin(p * Math.PI * 18);
        T.armR = (-5 + scribble * 6) * env;
        T.forearmR = (16 + scribble * 10) * env;
        T.nbRot = (4 + Math.sin(p * Math.PI * 6) * 2) * env;
        T.penX = scribble * 2.4 * env;
        T.penY = Math.cos(p * Math.PI * 36) * 1.3 * env;
        T.penRot = scribble * 9 * env;
        T.headRot = (7.5 + Math.sin(p * Math.PI * 5) * 2) * env;
        T.stageRotY = -8 * env;
        T.eyeX = -1.2 * env;
        T.eyeY = 1.0 * env;
        mouthState = 'focus';
      },

      estirar(p) {
        resetTargets();
        T.propsOp = 0;
        const f = Math.sin(p * Math.PI);
        const sway = Math.sin(p * Math.PI * 2);
        T.armL = 160 * f;
        T.armR = -160 * f;
        T.forearmL = -14 * f;
        T.forearmR = 14 * f;
        T.bodyY = -6 * f;
        T.bodySY = 1 + f * .05;
        T.bodyRot = sway * 5;
        T.stageRotY = sway * 10;
        T.headRot = -sway * 6.5;
        T.browY = -.9 * f;
        T.eyeY = -.7 * f;
        mouthState = f > .55 ? 'exhale' : 'smile';
      }
    };

    function updateBlink(dt) {
      if (S.lidOverride > 0.2) {
        const lh = S.lidOverride.toFixed(2);
        lidL.setAttribute('height', lh);
        lidR.setAttribute('height', lh);
        return;
      }
      blinkTimer += dt;
      if (blinkPhase === 0 && blinkTimer >= nextBlink) {
        blinkPhase = 1;
        blinkTimer = 0;
        doubleBlink = Math.random() < 0.24;
      }
      let h = 0;
      if (blinkPhase === 1) {
        const dur = 0.13;
        const p = blinkTimer / dur;
        h = Math.sin(clamp(p, 0, 1) * Math.PI) * 9.8;
        if (p >= 1) {
          blinkTimer = 0;
          if (doubleBlink) {
            doubleBlink = false;
            blinkPhase = 2;
          } else {
            blinkPhase = 0;
            nextBlink = 2.4 + Math.random() * 3.4;
          }
        }
      } else if (blinkPhase === 2) {
        if (blinkTimer > 0.08) {
          blinkPhase = 1;
          blinkTimer = 0;
        }
      }
      lidL.setAttribute('height', h.toFixed(2));
      lidR.setAttribute('height', h.toFixed(2));
    }

    function updateBubblePosition() {
      if (!bubbleEl || !bubbleEl.style) return;
      const vw = getViewportWidth();
      const mobile = vw <= 520;
      const baseEdge = mobile ? 10 : 16;
      const mascotW = mobile ? 56 : 68;
      const bw = bubbleEl.offsetWidth || (mobile ? 168 : 198);
      const desiredRight = baseEdge + S.posX + mascotW + 6;
      const maxRight = Math.max(baseEdge, vw - bw - 12);
      const clampedRight = clamp(desiredRight, baseEdge, maxRight);
      bubbleEl.style.right = clampedRight.toFixed(1) + 'px';
    }

    function applyState() {
      // Locomoción 2.5D en viewport + giro 3D suave en .aip-stage
      root.style.transform = `translate3d(${(-S.posX).toFixed(2)}px,0,0)`;
      const safeSX = Math.abs(S.facingScale) < 0.12 ? (S.facingScale < 0 ? -0.12 : 0.12) : S.facingScale;
      const turnBoost = (1 - Math.abs(S.facingScale)) * 22;
      const rotY = clamp(S.stageRotY + (S.facingScale < 0 ? -turnBoost : turnBoost), -34, 34);
      stage.style.transform = `rotateY(${rotY.toFixed(2)}deg) scaleX(${safeSX.toFixed(3)}) scale(${S.hoverScale.toFixed(3)})`;
      updateBubblePosition();

      body.style.transform = `translate(${S.bodyX.toFixed(2)}px,${S.bodyY.toFixed(2)}px) rotate(${S.bodyRot.toFixed(2)}deg) scale(${S.bodySX.toFixed(3)},${S.bodySY.toFixed(3)})`;
      torso.style.transform = `scale(${S.torsoSX.toFixed(3)},${S.torsoSY.toFixed(3)})`;
      head.style.transform = `translateY(${S.headY.toFixed(2)}px) rotate(${S.headRot.toFixed(2)}deg)`;
      hairTuft.style.transform = `translateY(${S.hairY.toFixed(2)}px) rotate(${S.hairRot.toFixed(2)}deg)`;
      armL.style.transform = `rotate(${S.armL.toFixed(2)}deg)`;
      armR.style.transform = `rotate(${S.armR.toFixed(2)}deg)`;
      forearmL.style.transform = `rotate(${S.forearmL.toFixed(2)}deg)`;
      forearmR.style.transform = `rotate(${S.forearmR.toFixed(2)}deg)`;
      bicepL.style.transform = `scale(${S.bicepLS.toFixed(3)})`;
      bicepR.style.transform = `scale(${S.bicepRS.toFixed(3)})`;
      if (dbL) dbL.style.opacity = S.dbOp.toFixed(3);
      if (dbR) dbR.style.opacity = S.dbOp.toFixed(3);
      legs.style.transform = `scaleY(${S.legsSY.toFixed(3)})`;
      legL.style.transform = `translateY(${S.legLY.toFixed(2)}px) rotate(${S.legL.toFixed(2)}deg)`;
      legR.style.transform = `translateY(${S.legRY.toFixed(2)}px) rotate(${S.legR.toFixed(2)}deg)`;
      pupils.style.transform = `translate(${S.eyeX.toFixed(2)}px,${S.eyeY.toFixed(2)}px)`;
      browL.style.transform = `translateY(${S.browY.toFixed(2)}px) rotate(${S.browTilt.toFixed(2)}deg)`;
      browR.style.transform = `translateY(${S.browY.toFixed(2)}px) rotate(${(-S.browTilt).toFixed(2)}deg)`;
      notebook.style.transform = `rotate(${S.nbRot.toFixed(2)}deg)`;
      pencil.style.transform = `translate(${S.penX.toFixed(2)}px,${S.penY.toFixed(2)}px) rotate(${S.penRot.toFixed(2)}deg)`;
      props.style.opacity = S.propsOp.toFixed(3);
      bar.style.opacity = S.barOp.toFixed(3);
      bar.style.transform = `translateY(${S.barY.toFixed(2)}px)`;

      // Sombra de contacto 2.5D dual siguiendo altura y desplazamiento X
      const heightFactor = clamp(1 + Math.min(0, S.bodyY) / 140, 0.35, 1.15);
      const effFloorSX = clamp(S.floorSX * heightFactor, 0.28, 1.65);
      const effFloorOp = clamp(S.floorOp * heightFactor, 0.04, 0.72);
      const effPenOp = clamp(S.floorPenOp * (0.55 + heightFactor * 0.45), 0.03, 0.42);
      floorWrap.style.transform = `translateX(${(S.bodyX * 0.72).toFixed(2)}px) scaleX(${effFloorSX.toFixed(3)})`;
      floor.setAttribute('opacity', effFloorOp.toFixed(3));
      if (floorPenumbra) floorPenumbra.setAttribute('opacity', effPenOp.toFixed(3));

      sweat.style.opacity = S.sweatOp.toFixed(3);
      sweat.style.transform = `translateY(${S.sweatY.toFixed(2)}px)`;
      fx.style.opacity = S.fxOp.toFixed(3);
      fx.style.transform = `scale(${(.75 + S.fxOp * .35).toFixed(3)})`;

      // Animación suave de Z z z flotantes al dormir
      if (zzz) {
        zzz.style.opacity = S.zzzOp.toFixed(3);
        if (S.zzzOp > 0.02) {
          const cycle1 = (tAcc * 0.55) % 1;
          const cycle2 = (tAcc * 0.55 + 0.33) % 1;
          const cycle3 = (tAcc * 0.55 + 0.66) % 1;
          if (z1) {
            z1.setAttribute('transform', `translate(${(Math.sin(cycle1 * Math.PI * 2) * 2.5).toFixed(2)},${(-cycle1 * 14).toFixed(2)})`);
            z1.setAttribute('opacity', (Math.sin(cycle1 * Math.PI) * 0.95).toFixed(2));
          }
          if (z2) {
            z2.setAttribute('transform', `translate(${(Math.sin(cycle2 * Math.PI * 2) * 3.0).toFixed(2)},${(-cycle2 * 16).toFixed(2)})`);
            z2.setAttribute('opacity', (Math.sin(cycle2 * Math.PI) * 0.88).toFixed(2));
          }
          if (z3) {
            z3.setAttribute('transform', `translate(${(Math.sin(cycle3 * Math.PI * 2) * 3.5).toFixed(2)},${(-cycle3 * 18).toFixed(2)})`);
            z3.setAttribute('opacity', (Math.sin(cycle3 * Math.PI) * 0.80).toFixed(2));
          }
        }
      }

      // Boca animada hablando mientras el bocadillo #aip-bubble esté visible
      let activeMouth = mouthState;
      const hablando = Boolean(bubbleEl && bubbleEl.classList && bubbleEl.classList.contains('on'));
      if (hablando && mouthState !== 'effort' && mouthState !== 'exhale' && mouthState !== 'sleep') {
        const seq = ['talk1', 'talk2', 'talk3', 'talk2', 'smile'];
        activeMouth = seq[Math.floor(tAcc * 7.5) % seq.length];
      }
      const d = MOUTHS[activeMouth] || MOUTHS.smile;
      if (mouth.getAttribute('d') !== d) mouth.setAttribute('d', d);
    }

    function registrarAccion(nombre) {
      recientesAcc.push(nombre);
      if (recientesAcc.length > 5) recientesAcc.shift();
    }

    function elegirSiguienteAccion() {
      const ultima = recientesAcc[recientesAcc.length - 1] || null;
      if (sinPolera) {
        ciclosSinPolera += 1;
        if (ciclosSinPolera >= 2) return 'ponersePolera';
      }
      // Si ya hizo varias acciones o descansó, puede echarse una microsiesta
      if (sesionesDesdeSiesta >= 3 && Math.random() < 0.34 && !sinPolera) {
        sesionesDesdeSiesta = 0;
        return 'dormir';
      }
      // Mezcla equilibrada: nunca repite recientes, evita quitarsePolera si ya está sin polera
      const libres = ACCIONES.filter(a => !(a === 'quitarsePolera' && sinPolera) && !recientesAcc.includes(a));
      const pool = libres.length ? libres : ACCIONES.filter(a => !(a === 'quitarsePolera' && sinPolera) && a !== ultima);
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function elegirDestinoPaseo() {
      const maxPos = getMaxPosX();
      const minDelta = getViewportWidth() <= 520 ? 22 : 48;
      let candidato = Math.random() * maxPos;
      for (let i = 0; i < 6; i++) {
        if (Math.abs(candidato - S.posX) >= minDelta) break;
        candidato = Math.random() * maxPos;
      }
      return clamp(candidato, 0, maxPos);
    }

    function iniciarCaminata(destinoX) {
      const maxPos = getMaxPosX();
      walkStartX = S.posX;
      walkTargetX = clamp(Number.isFinite(destinoX) ? destinoX : elegirDestinoPaseo(), 0, maxPos);
      const dist = Math.abs(walkTargetX - S.posX);
      walkSpeed = getViewportWidth() <= 520 ? (34 + Math.random() * 10) : (44 + Math.random() * 12);
      const durMs = Math.max(900, Math.min(4800, (dist / Math.max(20, walkSpeed)) * 1000 + 350));
      accion = 'caminar';
      accionElapsed = 0;
      accionDur = durMs / 1000;
    }

    function lanzar(nombre, dur) {
      if (!acciones[nombre]) return;
      if (nombre === 'caminar') {
        iniciarCaminata(elegirDestinoPaseo());
        return;
      }
      accion = nombre;
      accionElapsed = 0;
      accionDur = Math.max(0.15, (dur || DURACIONES[nombre] || 3400) / 1000);
    }

    function tickDirector(dt) {
      if (paused) return;
      if (accion) return;

      directorTimer -= dt;
      if (directorTimer > 0) return;

      if (directorState === 'observando') {
        // Inicia una mini-historia coherente: paseo -> asentando -> acción
        pendingAction = elegirSiguienteAccion();
        if (pendingAction === 'dormir') {
          // Para dormir no hace falta caminar lejos: se acomoda y duerme tranquilo
          directorState = 'accion';
          registrarAccion('dormir');
          lanzar('dormir', DURACIONES.dormir);
          if (typeof hooks.onActionStart === 'function') hooks.onActionStart('dormir');
          return;
        }
        directorState = 'paseo';
        iniciarCaminata(elegirDestinoPaseo());
      } else if (directorState === 'asentando') {
        // Tras pausa de 0.6s mirando al frente, ejecuta una sola acción bien hecha
        const next = chainNextAction || pendingAction || elegirSiguienteAccion();
        chainNextAction = null;
        pendingAction = null;
        directorState = 'accion';
        registrarAccion(next);
        lanzar(next, DURACIONES[next] || 3400);
        if (typeof hooks.onActionStart === 'function') hooks.onActionStart(next);
      }
    }

    function onAccionTerminada(terminada) {
      setPolera(!sinPolera);

      if (terminada === 'caminar') {
        if (directorState === 'paseo') {
          // Pausa natural de asentamiento (0.6 s) mirando al frente
          directorState = 'asentando';
          directorTimer = 0.6;
        } else {
          directorState = 'observando';
          directorTimer = 6.0 + Math.random() * 4.0;
        }
        return;
      }

      if (terminada === 'quitarsePolera') {
        // Encadenamiento natural: quitarsePolera -> poseBiceps con orgullo!
        directorState = 'asentando';
        chainNextAction = 'poseBiceps';
        directorTimer = 0.35;
        return;
      }

      if (ACCIONES_INTENSAS.includes(terminada)) {
        // Recuperación obligatoria tras cualquier ejercicio intenso (nunca 2 intensos seguidos)
        sesionesDesdeSiesta += 1;
        directorState = 'recuperando';
        lanzar('recuperar', DURACIONES.recuperar);
        return;
      }

      if (terminada === 'recuperar') {
        directorState = 'observando';
        directorTimer = 6.5 + Math.random() * 3.5;
        return;
      }

      if (terminada === 'dormir' || terminada === 'despertar') {
        directorState = 'observando';
        directorTimer = 6.0 + Math.random() * 4.0;
        return;
      }

      // Acciones suaves: vuelve a observando calmado (6–10 s)
      sesionesDesdeSiesta += 0.5;
      directorState = 'observando';
      directorTimer = 6.0 + Math.random() * 4.0;
    }

    function step(dt) {
      if (!(dt > 0) || !Number.isFinite(dt)) return;
      const safeDt = Math.min(0.05, dt);
      tAcc += safeDt;
      updateBlink(safeDt);

      if (!paused) {
        tickDirector(safeDt);
      }

      if (accion) {
        accionElapsed += safeDt;
        const p = clamp(accionElapsed / Math.max(0.1, accionDur), 0, 1);
        acciones[accion](p, safeDt);
        const walkDone = accion === 'caminar' && Math.abs(walkTargetX - S.posX) < 1.2 && p > 0.25;
        if (p >= 1 || walkDone) {
          const terminada = accion;
          accion = null;
          onAccionTerminada(terminada);
        }
      } else {
        computeIdle(tAcc);
      }

      const fast = 15, med = 10.5, slow = 6.5;
      S.facingScale = damp(S.facingScale, T.facingScale, 9.5, safeDt);
      S.stageRotY = damp(S.stageRotY, T.stageRotY, 8.5, safeDt);
      S.hoverScale = damp(S.hoverScale, T.hoverScale, 11, safeDt);
      S.bodyX = damp(S.bodyX, T.bodyX, fast, safeDt);
      S.bodyY = damp(S.bodyY, T.bodyY, fast, safeDt);
      S.bodyRot = damp(S.bodyRot, T.bodyRot, med, safeDt);
      S.bodySX = damp(S.bodySX, T.bodySX, med, safeDt);
      S.bodySY = damp(S.bodySY, T.bodySY, med, safeDt);
      S.torsoSX = damp(S.torsoSX, T.torsoSX, med, safeDt);
      S.torsoSY = damp(S.torsoSY, T.torsoSY, med, safeDt);
      S.headY = damp(S.headY, T.headY, med, safeDt);
      S.headRot = damp(S.headRot, T.headRot, med, safeDt);
      // Secondary motion en los rulos superiores
      const hairTargetRot = clamp(-S.headRot * .45 - (T.bodyY - S.bodyY) * .45, -10, 10);
      const hairTargetY = clamp((S.bodyY - T.bodyY) * .18, -2.5, 2.5);
      S.hairRot = damp(S.hairRot, hairTargetRot, slow, safeDt);
      S.hairY = damp(S.hairY, hairTargetY, slow, safeDt);
      S.armL = damp(S.armL, T.armL, fast, safeDt);
      S.armR = damp(S.armR, T.armR, fast, safeDt);
      S.forearmL = damp(S.forearmL, T.forearmL, fast, safeDt);
      S.forearmR = damp(S.forearmR, T.forearmR, fast, safeDt);
      S.bicepLS = damp(S.bicepLS, T.bicepLS, med, safeDt);
      S.bicepRS = damp(S.bicepRS, T.bicepRS, med, safeDt);
      S.dbOp = damp(S.dbOp, T.dbOp, med, safeDt);
      S.legL = damp(S.legL, T.legL, fast, safeDt);
      S.legR = damp(S.legR, T.legR, fast, safeDt);
      S.legLY = damp(S.legLY, T.legLY, fast, safeDt);
      S.legRY = damp(S.legRY, T.legRY, fast, safeDt);
      S.legsSY = damp(S.legsSY, T.legsSY, fast, safeDt);
      S.eyeX = damp(S.eyeX, T.eyeX, med, safeDt);
      S.eyeY = damp(S.eyeY, T.eyeY, med, safeDt);
      S.browY = damp(S.browY, T.browY, med, safeDt);
      S.browTilt = damp(S.browTilt, T.browTilt, med, safeDt);
      S.nbRot = damp(S.nbRot, T.nbRot, med, safeDt);
      S.penX = damp(S.penX, T.penX, fast, safeDt);
      S.penY = damp(S.penY, T.penY, fast, safeDt);
      S.penRot = damp(S.penRot, T.penRot, fast, safeDt);
      S.propsOp = damp(S.propsOp, T.propsOp, med, safeDt);
      S.barOp = damp(S.barOp, T.barOp, med, safeDt);
      S.barY = damp(S.barY, T.barY, med, safeDt);
      S.floorOp = damp(S.floorOp, T.floorOp, med, safeDt);
      S.floorPenOp = damp(S.floorPenOp, T.floorPenOp, med, safeDt);
      S.floorSX = damp(S.floorSX, T.floorSX, med, safeDt);
      S.sweatOp = damp(S.sweatOp, T.sweatOp, med, safeDt);
      S.sweatY = damp(S.sweatY, T.sweatY, fast, safeDt);
      S.fxOp = damp(S.fxOp, T.fxOp, med, safeDt);
      S.zzzOp = damp(S.zzzOp, T.zzzOp, med, safeDt);
      S.lidOverride = damp(S.lidOverride, T.lidOverride, 18, safeDt);

      applyState();
    }

    function frame(now) {
      const dt = (global.document && document.hidden) ? 0 : Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      if (dt > 0) step(dt);
      if (typeof global.requestAnimationFrame === 'function') global.requestAnimationFrame(frame);
    }
    if (typeof global.requestAnimationFrame === 'function') global.requestAnimationFrame(frame);

    return {
      acciones: Object.keys(acciones),
      estaOcupada: () => Boolean(accion),
      estaHaciendoEjercicio: () => Boolean(accion && ACCIONES_INTENSAS.includes(accion)),
      estaDurmiendo: () => accion === 'dormir',
      despertar: () => {
        if (accion !== 'dormir') return false;
        accion = null;
        S.zzzOp = 0;
        S.lidOverride = 0;
        directorState = 'accion';
        lanzar('despertar', DURACIONES.despertar);
        return true;
      },
      pausar: (val) => { paused = Boolean(val); },
      reaccionarVista: () => {
        const now = (global.performance && performance.now) ? performance.now() : Date.now();
        lookUpUntil = now + 2400;
      },
      caminarHacia: (x) => {
        directorState = 'observando';
        iniciarCaminata(x);
      },
      hacer: (nombre, dur) => {
        if (nombre === 'idle') { accion = null; directorState = 'observando'; return; }
        registrarAccion(nombre);
        lanzar(nombre, dur || DURACIONES[nombre] || 3400);
      },
      aleatorio: () => {
        const a = elegirSiguienteAccion();
        registrarAccion(a);
        lanzar(a, DURACIONES[a] || 3400);
        return a;
      },
      reset: () => {
        ciclosSinPolera = 0;
        accion = null;
        directorState = 'observando';
        directorTimer = 6.0;
        setPolera(true);
      },
      _step: step,
      getState: () => ({
        posX: S.posX,
        maxPosX: getMaxPosX(),
        facingScale: S.facingScale,
        stageRotY: S.stageRotY,
        directorState,
        accion,
        sinPolera,
        snapshot: Object.assign({}, S)
      })
    };
  }

  /* --------------------------------------------------- persistencia local dual */
  const AIP_STORAGE_KEY = 'aip_chat_state_v1';
  const AIP_SESSION_KEY = 'aip_session_id_v1';

  function getSessionId() {
    try {
      let sid = global.localStorage && global.localStorage.getItem(AIP_SESSION_KEY);
      if (!sid) {
        sid = 'aip_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
        if (global.localStorage) global.localStorage.setItem(AIP_SESSION_KEY, sid);
      }
      return sid;
    } catch {
      return 'aip_mem_' + Date.now().toString(36);
    }
  }

  function createDualStore(apiBase) {
    const sessionId = getSessionId();
    const base = apiBase !== undefined
      ? apiBase
      : (global.location && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/i.test(global.location.origin) ? global.location.origin : '');
    let remoteAvailable = Boolean(base);

    function readLocal() {
      try {
        const raw = global.localStorage && global.localStorage.getItem(AIP_STORAGE_KEY);
        return raw ? JSON.parse(raw) : { perfil: null, messages: [] };
      } catch {
        return { perfil: null, messages: [] };
      }
    }

    function writeLocal(data) {
      try {
        if (global.localStorage) {
          global.localStorage.setItem(AIP_STORAGE_KEY, JSON.stringify({
            perfil: data.perfil || null,
            messages: (data.messages || []).slice(-60)
          }));
        }
      } catch { /* ignore quota errors */ }
    }

    async function postJson(path, body) {
      if (!remoteAvailable || typeof global.fetch !== 'function') return;
      try {
        const res = await global.fetch(base + path, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body)
        });
        if (!res.ok) remoteAvailable = false;
      } catch {
        remoteAvailable = false;
      }
    }

    async function hydrate() {
      const local = readLocal();
      if (!remoteAvailable || typeof global.fetch !== 'function') return local;
      try {
        const [pRes, hRes] = await Promise.all([
          global.fetch(base + '/api/profile/' + encodeURIComponent(sessionId)),
          global.fetch(base + '/api/history/' + encodeURIComponent(sessionId))
        ]);
        if (pRes.ok && hRes.ok) {
          const pData = await pRes.json();
          const hData = await hRes.json();
          const merged = {
            perfil: pData.profile || local.perfil || null,
            messages: Array.isArray(hData.messages) && hData.messages.length ? hData.messages : (local.messages || [])
          };
          writeLocal(merged);
          return merged;
        }
        remoteAvailable = false;
      } catch {
        remoteAvailable = false;
      }
      return local;
    }

    function saveMessage(entry) {
      const local = readLocal();
      local.messages = (local.messages || []).concat([{
        rol: entry.rol,
        mensaje: entry.mensaje,
        intent: entry.intent || null,
        confianza: entry.confianza ?? null,
        fuente: entry.fuente || '',
        alerta: Boolean(entry.alerta)
      }]).slice(-60);
      writeLocal(local);
      postJson('/api/messages', { sessionId, ...entry });
    }

    function saveProfile(perfil) {
      if (!perfil || typeof perfil !== 'object') return;
      const local = readLocal();
      local.perfil = perfil;
      writeLocal(local);
      postJson('/api/profile/' + encodeURIComponent(sessionId), perfil);
    }

    return { sessionId, hydrate, saveMessage, saveProfile, isRemote: () => remoteAvailable };
  }

  /* ------------------------------------------- puente con el motor de Prime OS */
  /*
   * Usa las funciones que app.js ya expone en el ámbito global (generateRoutine, trainingEngine,
   * EXERCISE_LIBRARY, state, saveState, renderAll, go). No modifica app.js: si la app no está
   * cargada, el puente se declara no disponible y el bot sigue funcionando en modo local.
   */
  const AIP_BACKUP_KEY = 'aip_rutina_previa_v1';
  const DIAS_ES = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const SALUD_APP = ['Hipertensión', 'Diabetes', 'Resistencia a la insulina', 'Colesterol/triglicéridos altos', 'Enfermedad cardiovascular', 'Enfermedad renal', 'Asma/EPOC', 'Embarazo/postparto'];
  const ZONAS_APP = ['Hombro', 'Codo/muñeca', 'Columna cervical', 'Columna lumbar', 'Cadera', 'Rodilla', 'Tobillo'];

  /* Equipamiento declarado en el chat -> etiquetas internas. */
  const TAG_EQUIPO = {
    'Mancuernas': 'M', 'Barra y discos': 'B', 'Banco': 'Bn', 'Bandas elásticas': 'Bd',
    'Barra de dominadas': 'D', 'Máquina multifunción': 'MF', 'TRX / suspensión': 'TRX'
  };

  /*
   * Alternativas para casa por patrón de movimiento. Cada una indica qué equipamiento necesita
   * (cualquiera de las combinaciones de `req`; [] = solo peso corporal o un mueble firme).
   */
  const ALTERNATIVAS_CASA = {
    rodilla: [
      ['Sentadilla goblet', 'Mancuerna o kettlebell', [['M']]],
      ['Sentadilla frontal', 'Barra', [['B']]],
      ['Sentadilla búlgara', 'Banco o silla + mancuernas', [['M']]],
      ['Zancadas', 'Peso corporal o mancuernas', [[]]],
      ['Sentadilla búlgara con peso corporal', 'Silla o banco firme', [[]]],
      ['Subida al cajón', 'Escalón o cajón firme', [[]]],
      ['Sentadilla con peso corporal', 'Peso corporal', [[]]]
    ],
    flexionRodilla: [
      ['Curl femoral con banda elástica', 'Banda elástica', [['Bd']]],
      ['Curl femoral deslizante en suelo', 'Toalla o deslizador', [[]]]
    ],
    bisagra: [
      ['Peso muerto rumano con mancuernas', 'Mancuernas', [['M']]],
      ['Peso muerto rumano', 'Barra', [['B']]],
      ['Buenos días con banda elástica', 'Banda elástica', [['Bd']]],
      ['Peso muerto rumano a una pierna', 'Peso corporal o mancuerna', [[]]]
    ],
    cadera: [
      ['Hip thrust con barra', 'Banco + barra', [['B', 'Bn']]],
      ['Hip thrust con mancuerna', 'Banco o sofá + mancuerna', [['M']]],
      ['Abducción de cadera con banda', 'Banda elástica', [['Bd']]],
      ['Puente de glúteo a una pierna', 'Peso corporal', [[]]],
      ['Puente de glúteo', 'Peso corporal', [[]]]
    ],
    empujeH: [
      ['Press con mancuernas plano', 'Banco + mancuernas', [['M', 'Bn']]],
      ['Press banca', 'Barra + banco', [['B', 'Bn']]],
      ['Press de pecho en suelo con mancuernas', 'Mancuernas', [['M']]],
      ['Press de pecho con banda elástica', 'Banda elástica', [['Bd']]],
      ['Flexiones', 'Peso corporal', [[]]]
    ],
    empujeInclinado: [
      ['Press inclinado con mancuernas', 'Banco inclinable + mancuernas', [['M', 'Bn']]],
      ['Flexiones con pies elevados', 'Peso corporal', [[]]]
    ],
    aperturas: [
      ['Aperturas con mancuernas', 'Banco + mancuernas', [['M', 'Bn']]],
      ['Aperturas con banda elástica', 'Banda elástica', [['Bd']]],
      ['Flexiones con pausa abajo', 'Peso corporal', [[]]]
    ],
    tironV: [
      ['Dominadas', 'Barra de dominadas', [['D']]],
      ['Jalón en polea de la multifunción', 'Máquina multifunción', [['MF']]],
      ['Jalón con banda elástica anclada arriba', 'Banda elástica', [['Bd']]],
      ['Remo invertido bajo mesa resistente', 'Mesa firme', [[]]],
      ['Remo con toalla en el marco de una puerta', 'Toalla + marco de puerta firme', [[]]]
    ],
    tironH: [
      ['Remo con mancuerna', 'Mancuerna + apoyo en banco o silla', [['M']]],
      ['Remo con barra', 'Barra', [['B']]],
      ['Remo en TRX', 'TRX o anillas', [['TRX']]],
      ['Remo con banda elástica', 'Banda elástica', [['Bd']]],
      ['Remo invertido bajo mesa resistente', 'Mesa firme', [[]]],
      ['Remo con toalla en el marco de una puerta', 'Toalla + marco de puerta firme', [[]]]
    ],
    hombroPosterior: [
      ['Face pull con banda elástica', 'Banda elástica', [['Bd']]],
      ['Pájaros con mancuernas', 'Mancuernas', [['M']]],
      ['Elevaciones Y-T boca abajo', 'Peso corporal', [[]]]
    ],
    empujeV: [
      ['Press hombro con mancuernas', 'Mancuernas', [['M']]],
      ['Press militar con barra', 'Barra', [['B']]],
      ['Press de hombro con banda elástica', 'Banda elástica', [['Bd']]],
      ['Flexiones pica', 'Peso corporal', [[]]]
    ],
    lateral: [
      ['Elevaciones laterales con mancuernas', 'Mancuernas', [['M']]],
      ['Elevaciones laterales con banda elástica', 'Banda elástica', [['Bd']]],
      ['Elevaciones Y-T boca abajo', 'Peso corporal', [[]]]
    ],
    biceps: [
      ['Curl bíceps con mancuernas', 'Mancuernas', [['M']]],
      ['Curl martillo', 'Mancuernas', [['M']]],
      ['Curl con barra', 'Barra', [['B']]],
      ['Curl de bíceps con banda elástica', 'Banda elástica', [['Bd']]],
      ['Remo invertido con agarre supino', 'Mesa firme', [[]]]
    ],
    triceps: [
      ['Extensión sobre cabeza con mancuerna', 'Mancuerna', [['M']]],
      ['Extensión de tríceps con banda elástica', 'Banda elástica', [['Bd']]],
      ['Fondos en silla o banco', 'Silla o banco firme', [[]]],
      ['Flexiones diamante', 'Peso corporal', [[]]]
    ],
    gemelos: [
      ['Gemelos unilateral', 'Escalón o mancuerna', [[]]],
      ['Gemelos de pie en escalón', 'Escalón', [[]]]
    ],
    core: [
      ['Pallof press con banda elástica', 'Banda elástica', [['Bd']]],
      ['Plancha', 'Colchoneta', [[]]],
      ['Dead bug', 'Colchoneta', [[]]],
      ['Crunch', 'Colchoneta', [[]]],
      ['Elevación de piernas en suelo', 'Colchoneta', [[]]]
    ]
  };

  /** Patrón de movimiento de un ejercicio de la biblioteca de Prime OS. */
  function patronDe(nombre, grupo) {
    const n = String(nombre || '').toLowerCase();
    if (grupo === 'Abdomen') return 'core';
    if (grupo === 'Gemelos') return 'gemelos';
    if (grupo === 'Bíceps') return 'biceps';
    if (grupo === 'Tríceps') return 'triceps';
    if (/face pull|pájaros|posterior/.test(n)) return 'hombroPosterior';
    if (grupo === 'Hombro') return /lateral/.test(n) ? 'lateral' : (/encogimiento/.test(n) ? 'lateral' : 'empujeV');
    if (grupo === 'Pecho') return /apertura/.test(n) ? 'aperturas' : (/inclinad/.test(n) ? 'empujeInclinado' : 'empujeH');
    if (grupo === 'Espalda') return /jalón|jalon|dominada|pullover/.test(n) ? 'tironV' : 'tironH';
    if (grupo === 'Pierna anterior') return 'rodilla';
    if (grupo === 'Pierna posterior/glúteo') {
      if (/curl femoral/.test(n)) return 'flexionRodilla';
      if (/peso muerto|rack pull/.test(n)) return 'bisagra';
      return 'cadera';
    }
    return null;
  }

  /** ¿Se puede hacer en casa con este equipamiento? Lee el texto de equipo de la biblioteca. */
  function factibleEnCasa(ex, tags) {
    const nombre = String(ex.name || '').toLowerCase();
    const equipo = String(ex.equipment || '').toLowerCase();
    if (!equipo || /a definir/.test(equipo)) return true;
    const necesitaBanco = /press banca|press con mancuernas plano|press inclinado|aperturas con mancuernas/.test(nombre);
    if (necesitaBanco && !tags.has('Bn')) return false;
    return equipo.split(/\s+o\s+/).some(alt => alt.split(/\s*\+\s*/).every(parte => {
      if (/peso corporal|sin equipo|colchoneta|escalón|escalon|cajón|cajon|silla/.test(parte)) return true;
      if (/mancuerna|kettlebell/.test(parte)) return tags.has('M');
      if (/banda/.test(parte)) return tags.has('Bd');
      if (/banco/.test(parte)) return tags.has('Bn') || /remo con mancuerna/.test(nombre);
      if (/disco|barra/.test(parte)) return tags.has('B');
      if (/polea/.test(parte)) return tags.has('MF');
      return false; // máquinas, Smith, rack, prensa, cinta, etc.
    }));
  }

  /** Reemplaza lo que no se puede hacer en casa por el mismo patrón de movimiento, sin repetir ejercicio en el día. */
  function adaptarDiaACasa(ejercicios, tags, soloNota) {
    const usados = new Set(ejercicios.filter(e => factibleEnCasa(e, tags)).map(e => e.name));
    const patronesDia = new Set(ejercicios.map(e => patronDe(e.name, e.group)));
    const resultado = ejercicios.map(e => {
      if (factibleEnCasa(e, tags)) return e;
      const patron = patronDe(e.name, e.group);
      const cumple = alt => alt[2].some(req => req.every(t => tags.has(t)));
      let elegido = null;
      for (const alt of (ALTERNATIVAS_CASA[patron] || [])) {
        if (!usados.has(alt[0]) && cumple(alt)) { elegido = alt; break; }
      }
      if (!elegido && patron === 'flexionRodilla') {
        // Sin banda ni deslizador: otro patrón de cadera que no esté ya en el día.
        for (const alt of [...ALTERNATIVAS_CASA.bisagra, ...ALTERNATIVAS_CASA.cadera]) {
          if (!usados.has(alt[0]) && cumple(alt)) { elegido = alt; break; }
        }
      }
      if (!elegido) return soloNota ? e : null;
      usados.add(elegido[0]);
      patronesDia.add(patron);
      if (soloNota) {
        return { ...e, homeAlternative: elegido[0], recommendation: `${e.recommendation || ''} En casa: ${elegido[0]} (${elegido[1].toLowerCase()}).`.trim() };
      }
      return {
        ...e,
        name: elegido[0],
        equipment: elegido[1],
        substitutedFrom: e.name,
        how: `Variante para casa del patrón de "${e.name}": mismo objetivo muscular, misma dosis y mismo RIR objetivo. Controla la técnica en todo el recorrido.`,
        objective: e.objective,
        restrictionNote: [e.restrictionNote, `Adaptado a casa (sustituye a "${e.name}").`].filter(Boolean).join(' ')
      };
    }).filter(Boolean);
    // Si un ejercicio no tuvo alternativa distinta, sus series pasan al ejercicio del mismo grupo
    // muscular ya presente en el día: se conserva el volumen semanal sin repetir el movimiento.
    const finales = new Set(resultado.map(e => e.name));
    ejercicios.forEach(e => {
      if (finales.has(e.name) || resultado.some(r => r.substitutedFrom === e.name)) return;
      const destino = resultado.find(r => r.group === e.group);
      if (destino) {
        const extra = Math.min(Number(e.sets) || 0, 2);
        const total = (Number(destino.sets) || 0) + extra;
        destino.sets = typeof destino.sets === "number" ? total : String(total);
        destino.restrictionNote = [destino.restrictionNote, `Suma ${extra} series de "${e.name}" para mantener el volumen semanal en casa.`].filter(Boolean).join(' ');
      }
    });
    return resultado;
  }

  function crearPuentePrimeOS() {
    /* global generateRoutine, trainingEngine, EXERCISE_LIBRARY, saveState, renderAll, go, evaluateRisk, validateGeneratedRoutineObject, normalizeStateShape */
    const app = () => {
      try {
        return typeof generateRoutine === 'function' && typeof trainingEngine === 'function' &&
          typeof saveState === 'function' && typeof state !== 'undefined' && state && typeof state === 'object';
      } catch { return false; }
    };

    function perfilApp(p, lugarMotor) {
      const actual = state.profile || {};
      const health = (p.health || []).filter(h => SALUD_APP.includes(h));
      return {
        ...actual,
        age: p.edad ? String(p.edad) : actual.age,
        weight: p.pesoKg ? `${p.pesoKg} kg` : actual.weight,
        height: p.alturaM ? `${p.alturaM} m` : actual.height,
        goal: p.objetivo,
        level: p.nivel,
        days: String(p.dias),
        time: p.tiempo,
        place: lugarMotor,
        focus: p.focus,
        distribution: p.distribution,
        weekdaySchedule: p.agenda.slice(),
        health: health.length ? health : ['Ninguna'],
        alarms: ['Ninguno'],
        painZone: ZONAS_APP.includes(p.painZone) ? p.painZone : 'Ninguna',
        painLevel: Number(p.painLevel) || 0
      };
    }

    function tagsDe(p) {
      return new Set((p.equipo || []).map(x => TAG_EQUIPO[x]).filter(Boolean));
    }

    function adaptarPlan(dias, p) {
      if (p.lugar !== 'Casa' && p.lugar !== 'Mixto') return dias;
      const tags = tagsDe(p);
      return dias.map(d => ({ ...d, exercises: adaptarDiaACasa(d.exercises || [], tags, p.lugar === 'Mixto') }));
    }

    return {
      disponible: app,
      tieneRutina() {
        if (!app()) return false;
        return Object.values(state.routine || {}).some(w => Object.values(w || {}).some(d => (d && d.exercises || []).length));
      },
      vistaPrevia(p) {
        if (!app()) return null;
        const prof = perfilApp(p, 'Gimnasio');
        const plan = adaptarPlan(trainingEngine(p.dias, p.nivel, p.objetivo, p.focus, prof, 0, p.distribution), p);
        const nombres = { 'Upper Focus': 'Torso', 'Lower Focus': 'Pierna' };
        return plan.map((d, i) => ({
          titulo: nombres[d.title] || d.title,
          dia: DIAS_ES[p.agenda[i]] || `Día ${i + 1}`,
          ejercicios: (d.exercises || []).map(e => ({
            nombre: e.name, grupo: e.group, series: e.sets, reps: e.reps, rir: e.targetRir, descanso: e.rest,
            nota: [e.substitutedFrom ? `en casa, en lugar de ${e.substitutedFrom}` : '', e.homeAlternative ? `en casa: ${e.homeAlternative}` : '', e.restrictionNote && !e.substitutedFrom ? e.restrictionNote : ''].filter(Boolean).join(' · ')
          }))
        }));
      },
      insertar(p) {
        if (!app()) return { ok: false, mensaje: 'Prime OS no está cargado' };
        const previo = JSON.parse(JSON.stringify({
          profile: state.profile, planMeta: state.planMeta, weeks: state.weeks, routine: state.routine,
          selectedWeek: state.selectedWeek, selectedDay: state.selectedDay, generator: state.ui && state.ui.generator
        }));
        const restaurarPrevio = () => {
          state.profile = previo.profile; state.planMeta = previo.planMeta; state.weeks = previo.weeks; state.routine = previo.routine;
          state.selectedWeek = previo.selectedWeek; state.selectedDay = previo.selectedDay;
          if (state.ui) state.ui.generator = previo.generator;
        };
        try {
          if (this.tieneRutina()) global.localStorage.setItem(AIP_BACKUP_KEY, JSON.stringify(previo));
        } catch { /* sin espacio: se continúa sin copia */ }
        // El motor genera con la biblioteca completa y después se adapta al equipamiento de casa,
        // así se conserva el reparto de volumen semanal y la trazabilidad de evidencia.
        state.profile = perfilApp(p, 'Gimnasio');
        state.ui = state.ui || {};
        state.ui.generator = { ...(state.ui.generator || {}), weekdaySchedule: p.agenda.slice(), distribution: p.distribution };
        let ok = false;
        try {
          ok = generateRoutine(p.dias, p.nivel, p.objetivo, p.focus, p.distribution, p.agenda.slice());
        } catch (err) {
          restaurarPrevio();
          return { ok: false, mensaje: err && err.message ? err.message : 'error del motor' };
        }
        if (!ok) {
          restaurarPrevio();
          saveState();
          return { ok: false, mensaje: 'generación cancelada' };
        }
        if (p.lugar === 'Casa' || p.lugar === 'Mixto') {
          for (const w of Object.keys(state.routine)) {
            for (const d of Object.keys(state.routine[w])) {
              state.routine[w][d].exercises = adaptarDiaACasa(state.routine[w][d].exercises || [], tagsDe(p), p.lugar === 'Mixto');
            }
          }
          if (typeof validateGeneratedRoutineObject === 'function' && !validateGeneratedRoutineObject(state.routine, p.dias, state.weeks)) {
            restaurarPrevio();
            saveState();
            return { ok: false, mensaje: 'la adaptación a casa no superó la validación' };
          }
        }
        state.profile.place = p.lugar;
        if (typeof evaluateRisk === 'function') state.profile.risk = evaluateRisk(state.profile).level;
        saveState();
        try { if (typeof renderAll === 'function') renderAll(); } catch (err) { if (global.console) console.warn('[ayudaAiPro] renderAll', err); }
        return { ok: true };
      },
      deshacer() {
        if (!app()) return false;
        let previo = null;
        try { previo = JSON.parse(global.localStorage.getItem(AIP_BACKUP_KEY) || 'null'); } catch { previo = null; }
        if (!previo || !previo.routine) return false;
        state.profile = previo.profile; state.planMeta = previo.planMeta; state.weeks = previo.weeks; state.routine = previo.routine;
        state.selectedWeek = previo.selectedWeek; state.selectedDay = previo.selectedDay;
        state.ui = state.ui || {};
        if (previo.generator) state.ui.generator = previo.generator;
        saveState();
        try { global.localStorage.removeItem(AIP_BACKUP_KEY); } catch { /* ignore */ }
        try { if (typeof renderAll === 'function') renderAll(); } catch { /* ignore */ }
        return true;
      },
      ir(vista) {
        try {
          if (typeof go !== 'function') return false;
          go(vista);
          if (global.AyudaAiProApi && typeof global.AyudaAiProApi.cerrar === 'function' && global.innerWidth < 760) global.AyudaAiProApi.cerrar();
          return true;
        } catch { return false; }
      }
    };
  }

  /* ------------------------------------------- conexión con el motor local */
  function resolverMotor(opts) {
    if (typeof opts.onMensaje === 'function') return { fn: opts.onMensaje, bot: null };
    if (global.IaWorkoutBot && typeof global.IaWorkoutBot.createBot === 'function') {
      try {
        const botOpts = { ...(opts.botOpts || {}) };
        if (!botOpts.bridge) botOpts.bridge = crearPuentePrimeOS();
        const bot = global.IaWorkoutBot.createBot(botOpts);
        const fn = (msg) => {
          if (typeof bot === 'function') return bot(msg);
          if (bot && typeof bot.responder === 'function') return bot.responder(msg);
          if (bot && typeof bot.reply === 'function') return bot.reply(msg);
          if (bot && typeof bot.onMensaje === 'function') return bot.onMensaje(msg);
          if (bot && typeof bot.handle === 'function') return bot.handle(msg);
          return respuestaDemo(msg);
        };
        return { fn, bot };
      } catch (err) {
        if (global.console && console.warn) console.warn('[ayudaAiPro] Error inicializando IaWorkoutBot:', err);
      }
    }
    return { fn: null, bot: null };
  }

  /* ------------------------------------------------------------------ widget */
  const AyudaAiPro = {
    init(opts = {}) {
      if (document.getElementById('aip-root')) return;
      const style = document.createElement('style');
      style.id = 'aip-style';
      style.textContent = CSS;
      document.head.appendChild(style);

      const motor = resolverMotor(opts);
      const onMensaje = motor.fn;
      const store = createDualStore(opts.apiBase);
      let historialCargado = false;
      const cerebro = crearCerebroFrases();

      /** Lectura en vivo (estrictamente solo lectura) del estado actual de Prime OS. */
      function leerPrimeState() {
        try {
          if (!global.localStorage) return null;
          const raw = global.localStorage.getItem('prime_os_publico_v2_0');
          if (!raw) return null;
          const parsed = JSON.parse(raw);
          return parsed && typeof parsed === 'object' ? parsed : null;
        } catch {
          return null;
        }
      }

      // 1. sección ayudaAiPro
      const panel = document.createElement('div');
      panel.className = 'aip-wrap';
      panel.innerHTML = `
        <div class="aip-panel">
          <h3 class="aip-title"><span class="aip-dot"></span>ayudaAiPro</h3>
          <p class="aip-sub">Asistente de planificación basado en las reglas y la evidencia de Prime OS.
          Arma tu rutina paso a paso, te propone opciones, la inserta en la app y responde dudas; antes pregunta por tu salud.</p>
          <button class="aip-launch" id="aip-open" type="button">
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#38bdf8" opacity=".18"/><rect x="8" y="10.5" width="14" height="10" rx="4" fill="none" stroke="#38bdf8" stroke-width="2"/><circle cx="12.2" cy="15.5" r="1.5" fill="#38bdf8"/><circle cx="17.8" cy="15.5" r="1.5" fill="#38bdf8"/><path d="M12 20.5v2.2l3-2.2" fill="#38bdf8"/></svg>
            <span class="aip-launch-txt">Hablar con el asistente<small>Un solo chat · funciona sin conexión</small></span>
            <span class="aip-badge">modo local</span>
          </button>
        </div>`;
      const destino = opts.montarEn ? document.querySelector(opts.montarEn) : document.body;
      if (destino) destino.appendChild(panel);

      // 2. mascota 2.5D compacta + bocadillo + chat
      const root = document.createElement('div');
      root.id = 'aip-root';
      root.innerHTML = `
        <div class="aip-mascot" id="aip-mascot" role="button" tabindex="0" aria-label="Abrir chat ayudaAiPro"><div class="aip-stage" id="aip-stage">${mascotSvg()}</div></div>
        <div class="aip-bubble" id="aip-bubble" aria-live="polite"></div>
        <div class="aip-chat" id="aip-chat" role="dialog" aria-label="ayudaAiPro">
          <div class="aip-head">
            <svg width="26" height="26" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#38bdf8" opacity=".2"/><rect x="8" y="10.5" width="14" height="10" rx="4" fill="none" stroke="#38bdf8" stroke-width="2"/><circle cx="12.2" cy="15.5" r="1.4" fill="#38bdf8"/><circle cx="17.8" cy="15.5" r="1.4" fill="#38bdf8"/></svg>
            <div><strong>ayudaAiPro</strong><small>asistente local · 18 fuentes de Prime OS</small></div>
            <button class="aip-x" id="aip-close" type="button" aria-label="Cerrar">×</button>
          </div>
          <div class="aip-log" id="aip-log"></div>
          <div class="aip-quick" id="aip-quick"></div>
          <form class="aip-form" id="aip-form" autocomplete="off">
            <input id="aip-input" placeholder="Escribe aquí o el número de una opción…" aria-label="Mensaje"/>
            <button type="submit" aria-label="Enviar">➤</button>
          </form>
        </div>`;
      document.body.appendChild(root);

      const mascotEl = root.querySelector('#aip-mascot');
      const bubble = root.querySelector('#aip-bubble');
      const chat = root.querySelector('#aip-chat');
      const log = root.querySelector('#aip-log');

      let abierto = false;
      let visitasChat = 0;
      const decir = (txt, ms = 4200) => {
        if (abierto || !txt) return;
        bubble.textContent = txt;
        bubble.classList.add('on');
        clearTimeout(decir._t);
        decir._t = setTimeout(() => bubble.classList.remove('on'), ms);
      };

      const mascota = Mascota(mascotEl, bubble, {
        onActionStart(nombre) {
          if (abierto || document.hidden) return;
          if (nombre === 'dormir') {
            if (Math.random() < 0.65) {
              setTimeout(() => decir(cerebro.paraAccion('dormir'), 3200), 400);
            }
            return;
          }
          if (nombre === 'poseBiceps' || nombre === 'quitarsePolera' || nombre === 'curlsBiceps' || Math.random() < 0.72) {
            const txt = cerebro.paraAccion(nombre);
            setTimeout(() => decir(txt, 4000), 320);
          }
        },
        onHoverGreet() {
          if (abierto || document.hidden) return;
          decir('¡Ey! ¿Revisamos tu rutina o ajustamos algo?', 3200);
        }
      });

      // Saludo inteligente inicial al cargar (1.2 s)
      setTimeout(() => {
        if (!abierto && !document.hidden) {
          mascota.hacer('saludar', 2400);
          decir(cerebro.saludoInicial(), 3800);
        }
      }, 1200);

      // Reacción inteligente a cambios de vista en Prime OS (.view.active)
      let vistaActual = detectarVistaActiva();
      let vistaTimer = null;
      function revisarCambioVista() {
        const nueva = detectarVistaActiva();
        if (!nueva || nueva === vistaActual) return;
        vistaActual = nueva;
        if (abierto || document.hidden) return;
        if (mascota.estaHaciendoEjercicio() || mascota.estaDurmiendo()) return;
        mascota.reaccionarVista();
        clearTimeout(vistaTimer);
        vistaTimer = setTimeout(() => {
          if (abierto || document.hidden || mascota.estaHaciendoEjercicio() || mascota.estaDurmiendo()) return;
          const consejo = cerebro.paraVista();
          if (consejo) decir(consejo, 4400);
        }, 1050);
      }
      if (typeof global.MutationObserver === 'function' && document.body) {
        try {
          const obs = new global.MutationObserver(revisarCambioVista);
          obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
        } catch { /* ignore observer errors */ }
      }
      setInterval(revisarCambioVista, 1800);

      const abrir = async () => {
        abierto = true;
        visitasChat += 1;
        mascota.pausar(true);
        chat.classList.add('on');
        mascotEl.style.opacity = '0';
        mascotEl.style.pointerEvents = 'none';
        bubble.classList.remove('on');
        if (!historialCargado) {
          historialCargado = true;
          const saved = await store.hydrate();
          // Recupera la memoria de la conversación (no solo el historial visible).
          if (saved && saved.perfil && motor.bot && typeof motor.bot.restaurar === 'function') {
            try { motor.bot.restaurar(saved.perfil); } catch { /* perfil dañado: se empieza de cero */ }
          }
          if (saved && Array.isArray(saved.messages) && saved.messages.length) {
            saved.messages.forEach(m => {
              pinta(m.mensaje || '', m.rol === 'user' ? 'user' : 'bot', m.fuente || '', Boolean(m.alerta));
            });
            responder({ texto: '__bienvenida__' }, false);
          } else if (!log.children.length) {
            responder({ texto: '__bienvenida__' }, false);
          }
        } else if (!log.children.length) {
          responder({ texto: '__bienvenida__' }, false);
        }
        setTimeout(() => root.querySelector('#aip-input').focus(), 120);
      };
      const cerrar = () => {
        abierto = false;
        chat.classList.remove('on');
        mascotEl.style.opacity = '1';
        mascotEl.style.pointerEvents = 'auto';
        mascota.pausar(false);
        const desp = visitasChat > 1 ? '¡A darle duro! Aquí sigo si ajustamos algo.' : '¡Aquí sigo cuando me necesites!';
        mascota.hacer('saludar', 2200);
        setTimeout(() => decir(desp, 3600), 360);
      };

      // Al tocar la mascota: si está durmiendo primero se despierta; si está despierta abre el chat
      const alTocarMascota = () => {
        if (mascota.estaDurmiendo()) {
          mascota.despertar();
          const fraseDesp = cerebro.paraAccion('despertar');
          setTimeout(() => decir(fraseDesp, 4200), 220);
          return;
        }
        abrir();
      };

      document.getElementById('aip-open').addEventListener('click', abrir);
      root.querySelector('#aip-close').addEventListener('click', cerrar);
      mascotEl.addEventListener('click', alTocarMascota);
      mascotEl.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          alTocarMascota();
        }
      });

      function pinta(texto, quien, fuente, alerta) {
        const d = document.createElement('div');
        d.className = 'aip-msg ' + quien + (alerta ? ' alert' : '');
        d.innerHTML = texto + (fuente ? `<span class="aip-src">${fuente}</span>` : '');
        log.appendChild(d);
        log.scrollTop = log.scrollHeight;
        return d;
      }

      function sugerencias(lista, enlaces) {
        const q = root.querySelector('#aip-quick');
        q.innerHTML = '';
        if (!Array.isArray(lista) || !lista.length) {
          q.style.display = 'none';
          return;
        }
        q.style.display = '';
        lista.forEach((s, i) => {
          const enlace = Array.isArray(enlaces) && enlaces.find(x => x && x.texto === s && /^https:\/\/wa\.me\//.test(x.url));
          if (enlace) {
            const a = document.createElement('a');
            a.className = 'aip-wa';
            a.href = enlace.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = `${i + 1}. 💬 ${s}`;
            q.appendChild(a);
            return;
          }
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = `${i + 1}. ${s}`;
          b.title = `Toca o escribe ${i + 1}`;
          b.addEventListener('click', () => {
            sugerencias([]);
            const input = root.querySelector('#aip-input');
            input.value = s;
            root.querySelector('#aip-form').requestSubmit();
          });
          q.appendChild(b);
        });
      }

      async function responder(msg, persist = true) {
        const pensando = pinta('<span class="aip-typing"><span></span><span></span><span></span></span>', 'bot');
        let r;
        const primeState = leerPrimeState();
        const payload = (msg && typeof msg === 'object')
          ? (primeState ? { ...msg, primeState } : msg)
          : { texto: String(msg || ''), ...(primeState ? { primeState } : {}) };
        try {
          const raw = await (onMensaje ? onMensaje(payload) : Promise.resolve(respuestaDemo(payload)));
          r = typeof raw === 'string' ? { texto: raw } : (raw || respuestaDemo(payload));
        } catch (err) {
          r = { texto: 'Hubo un problema al procesar tu consulta. Inténtalo de nuevo.', alerta: true };
        }
        pensando.remove();
        pinta(r.texto || '', 'bot', r.fuente, r.alerta);
        sugerencias(r.sugerencias, r.enlaces);
        if (persist && msg && msg.texto && msg.texto !== '__bienvenida__') {
          store.saveMessage({
            rol: 'user',
            mensaje: String(msg.texto).replace(/[<>]/g, ''),
            intent: r.intent || null,
            confianza: typeof r.confianza === 'number' ? r.confianza : null,
            fuente: '',
            alerta: false
          });
          store.saveMessage({
            rol: 'bot',
            mensaje: r.texto || '',
            intent: r.intent || null,
            confianza: typeof r.confianza === 'number' ? r.confianza : null,
            fuente: r.fuente || '',
            alerta: Boolean(r.alerta)
          });
          if (r.perfil) store.saveProfile(r.perfil);
          else if (motor.bot && typeof motor.bot.getPerfil === 'function') store.saveProfile(motor.bot.getPerfil());
        }
      }

      root.querySelector('#aip-form').addEventListener('submit', e => {
        e.preventDefault();
        const input = root.querySelector('#aip-input');
        const txt = input.value.trim();
        if (!txt) return;
        sugerencias([]);
        pinta(txt.replace(/[<>]/g, ''), 'user');
        input.value = '';
        responder({ texto: txt });
      });

      global.AyudaAiProApi = { abrir, cerrar, decir, mascota, pinta };
    }
  };

  /** Respuesta de reserva mientras no se conecta el motor real. */
  function respuestaDemo(msg) {
    if (msg.texto === '__bienvenida__') {
      return {
        texto: 'Hola 👋 Soy tu asistente de planificación. Antes de proponerte nada necesito conocerte un poco: edad, peso, días disponibles y si tienes alguna condición médica.<br><br>¿Empezamos?',
        sugerencias: ['Quiero una rutina', '¿Cuántas series hago?', '¿Qué es el RIR?', 'Tengo una lesión']
      };
    }
    return { texto: 'Motor no conectado todavía en esta demostración.', sugerencias: [] };
  }

  global.AyudaAiPro = AyudaAiPro;
})(window);
