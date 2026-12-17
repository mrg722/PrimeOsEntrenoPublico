/* Prime OS · Capa de UI de Evidencia (Fase 2)
 * Carga data/evidencia-resumenes.json sin modificar EVIDENCE_REGISTRY original.
 * Expone window.PrimeEvidenceUI: { renderChips, openModal, closeModal, renderView, renderChart, getMerged, getAll, setData }
 */
(function (global) {
  "use strict";

  const DATA_URL = "data/evidencia-resumenes.json?v=57";

  const TOPIC_LABELS = {
    marco: "Marco general",
    volumen: "Volumen",
    esfuerzo: "Esfuerzo / RIR",
    descanso: "Descanso",
    periodizacion: "Periodización",
    distribucion: "Distribución",
    carga: "Carga",
    orden: "Orden",
    cardio: "Cardio",
    seguridad: "Seguridad",
    autorregulacion: "Autorregulación",
    progresion: "Progresión",
    seleccion: "Selección de ejercicios"
  };

  const CERTAINTY_META = {
    "alta": { label: "Certeza alta", cls: "ev-cert-high" },
    "moderada-alta": { label: "Certeza moderada-alta", cls: "ev-cert-medhigh" },
    "moderada": { label: "Certeza moderada", cls: "ev-cert-med" }
  };

  const CONCEPTUAL_CHARTS = { "marco": true, "diagrama-decision": true };

  let rawSources = [];
  let byKey = Object.create(null);
  let loaded = false;
  let activeTopic = "todos";
  let searchQuery = "";
  let viewBound = false;
  let modalBound = false;
  let lastFocusedEl = null;

  function esc(str) {
    if (typeof global.escapeHtml === "function") return global.escapeHtml(str == null ? "" : String(str));
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function num(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  function f1(v) {
    return num(v, 0).toFixed(1);
  }

  function topicLabel(tema) {
    if (!tema) return "Evidencia";
    return TOPIC_LABELS[tema] || (tema.charAt(0).toUpperCase() + tema.slice(1));
  }

  function certaintyInfo(certeza) {
    const k = String(certeza || "moderada").toLowerCase();
    return CERTAINTY_META[k] || { label: "Certeza " + k, cls: "ev-cert-med" };
  }

  function getRegistryList() {
    if (typeof EVIDENCE_REGISTRY !== "undefined" && Array.isArray(EVIDENCE_REGISTRY)) return EVIDENCE_REGISTRY;
    if (Array.isArray(global.EVIDENCE_REGISTRY)) return global.EVIDENCE_REGISTRY;
    return [];
  }

  function getEvidenceKeysMap() {
    if (typeof EVIDENCE_KEYS !== "undefined" && EVIDENCE_KEYS && typeof EVIDENCE_KEYS === "object") return EVIDENCE_KEYS;
    if (global.EVIDENCE_KEYS && typeof global.EVIDENCE_KEYS === "object") return global.EVIDENCE_KEYS;
    return {};
  }

  function findRegistryMatch(key, pmid) {
    const reg = getRegistryList();
    const keysMap = getEvidenceKeysMap();
    const tokenFromKey = key && keysMap[key] ? String(keysMap[key]).trim() : "";
    const pmidStr = pmid ? String(pmid).trim() : "";

    for (let i = 0; i < reg.length; i++) {
      const item = reg[i];
      if (!item) continue;
      const idText = String(item.id || "");
      const urlText = String(item.url || "");
      if (pmidStr && (idText.indexOf(pmidStr) !== -1 || urlText.indexOf(pmidStr) !== -1)) {
        return item;
      }
      if (tokenFromKey && idText.indexOf(tokenFromKey) !== -1) {
        return item;
      }
    }
    return null;
  }

  function mergeSource(src) {
    if (!src) return null;
    const reg = findRegistryMatch(src.key, src.pmid);
    return {
      key: src.key,
      pmid: src.pmid || "",
      orden: src.orden || 0,
      etiqueta: src.etiqueta || src.key,
      tema: src.tema || "marco",
      icono: src.icono || "",
      queDice: src.queDice || "",
      queSignifica: src.queSignifica || "",
      comoLoUsaPrimeOS: src.comoLoUsaPrimeOS || "",
      queNoDice: src.queNoDice || "",
      certeza: src.certeza || "moderada",
      verificado: src.verificado !== false,
      grafico: src.grafico || null,
      registry: reg ? Object.assign({}, reg) : null
    };
  }

  function setData(payload) {
    const list = payload && Array.isArray(payload.fuentes)
      ? payload.fuentes
      : (Array.isArray(payload) ? payload : []);
    rawSources = list.slice().sort(function (a, b) {
      return num(a.orden, 999) - num(b.orden, 999);
    });
    byKey = Object.create(null);
    for (let i = 0; i < rawSources.length; i++) {
      const s = rawSources[i];
      if (s && s.key) byKey[s.key] = s;
    }
    loaded = true;
  }

  function getMerged(key) {
    if (!key) return null;
    if (byKey[key]) return mergeSource(byKey[key]);
    const reg = findRegistryMatch(key, "");
    if (!reg) return null;
    const keysMap = getEvidenceKeysMap();
    return {
      key: key,
      pmid: keysMap[key] || "",
      orden: 0,
      etiqueta: keysMap[key] || reg.source || key,
      tema: "marco",
      icono: "",
      queDice: reg.use || reg.title || "",
      queSignifica: "",
      comoLoUsaPrimeOS: reg.use || "",
      queNoDice: "",
      certeza: "moderada",
      verificado: true,
      grafico: null,
      registry: Object.assign({}, reg)
    };
  }

  function getAll() {
    return rawSources.map(mergeSource);
  }

  // =========================================================================
  // 1. CHIPS PULSABLES
  // =========================================================================
  function renderChips(refs) {
    if (!Array.isArray(refs) || refs.length === 0) return "";
    const seen = Object.create(null);
    const unique = [];
    for (let i = 0; i < refs.length; i++) {
      const r = refs[i];
      if (r && !seen[r]) {
        seen[r] = true;
        unique.push(r);
      }
    }
    if (unique.length === 0) return "";

    const keysMap = getEvidenceKeysMap();
    const parts = unique.map(function (ref) {
      const src = byKey[ref];
      if (src) {
        const isUnv = src.verificado === false;
        const cls = "evidence-chip" + (isUnv ? " unverified" : "");
        const dot = isUnv
          ? ' <span class="ev-unv-dot" title="Pendiente de contrastar">· pendiente</span>'
          : "";
        const title = isUnv
          ? src.etiqueta + " (Pendiente de contrastar con texto completo · pulsar para ver ficha)"
          : src.etiqueta + " (Pulsar para ver ficha y gráfico)";
        return (
          '<button type="button" class="' + cls + '" data-evidence-key="' + esc(ref) + '" title="' + esc(title) + '">' +
          esc(src.etiqueta) + dot +
          "</button>"
        );
      }
      const fallbackLabel = keysMap[ref] || ref;
      return (
        '<button type="button" class="evidence-chip" data-evidence-key="' + esc(ref) + '" title="' + esc(fallbackLabel) + '">' +
        esc(fallbackLabel) +
        "</button>"
      );
    });

    return '<span class="evidence-chips">' + parts.join("") + "</span>";
  }

  // =========================================================================
  // 2. RENDERIZADORES SVG PUROS (viewBox="0 0 420 200")
  // =========================================================================
  const SVG_OPEN = '<svg class="ev-svg" viewBox="0 0 420 200" width="100%" role="img"';
  const C_TEXT = "var(--text, #c9d1d9)";
  const C_MUTED = "var(--muted, #8b949e)";
  const C_LINE = "var(--line, #30363d)";
  const C_PRIMARY = "var(--primary, #2f81f7)";
  const C_VIOLET = "#8b5cf6";
  const C_GREEN = "var(--green, #2ea043)";
  const C_AMBER = "var(--yellow, #d29922)";

  function svgWrap(ariaLabel, body) {
    return SVG_OPEN + ' aria-label="' + esc(ariaLabel || "Gráfico ilustrativo") + '">' + body + "</svg>";
  }

  function smoothPath(coords) {
    if (!coords || coords.length === 0) return "";
    if (coords.length === 1) return "M " + f1(coords[0][0]) + " " + f1(coords[0][1]);
    let d = "M " + f1(coords[0][0]) + " " + f1(coords[0][1]);
    for (let i = 0; i < coords.length - 1; i++) {
      const p0 = coords[i === 0 ? 0 : i - 1];
      const p1 = coords[i];
      const p2 = coords[i + 1];
      const p3 = coords[i + 2 < coords.length ? i + 2 : coords.length - 1];
      const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
      const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
      const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
      const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += " C " + f1(cp1x) + " " + f1(cp1y) + ", " + f1(cp2x) + " " + f1(cp2y) + ", " + f1(p2[0]) + " " + f1(p2[1]);
    }
    return d;
  }

  function svgMarco(g, label) {
    const body = [
      // 3 anillos solapados
      '<circle cx="176" cy="84" r="56" fill="' + C_PRIMARY + '" fill-opacity="0.18" stroke="' + C_PRIMARY + '" stroke-width="2.2"/>',
      '<circle cx="244" cy="84" r="56" fill="' + C_VIOLET + '" fill-opacity="0.18" stroke="' + C_VIOLET + '" stroke-width="2.2"/>',
      '<circle cx="210" cy="134" r="56" fill="' + C_GREEN + '" fill-opacity="0.18" stroke="' + C_GREEN + '" stroke-width="2.2"/>',
      // Etiquetas exteriores
      '<text x="148" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="' + C_TEXT + '">Volumen</text>',
      '<text x="272" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="' + C_TEXT + '">Intensidad</text>',
      '<text x="210" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="' + C_TEXT + '">Frecuencia</text>',
      // Zona central de solape
      '<circle cx="210" cy="100" r="22" fill="' + C_PRIMARY + '" fill-opacity="0.28" stroke="' + C_TEXT + '" stroke-width="1.2" stroke-dasharray="3 2"/>',
      '<line x1="232" y1="100" x2="310" y2="124" stroke="' + C_MUTED + '" stroke-width="1.2" stroke-dasharray="3 2"/>',
      '<rect x="292" y="116" width="122" height="44" rx="8" fill="' + C_PRIMARY + '" fill-opacity="0.14" stroke="' + C_PRIMARY + '" stroke-width="1.2"/>',
      '<text x="353" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_TEXT + '">Donde funciona</text>',
      '<text x="353" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_TEXT + '">casi todo</text>'
    ].join("");
    return svgWrap(label || "Marco general: volumen, intensidad y frecuencia", body);
  }

  function svgCurvaDecreciente(g, label) {
    const pts = Array.isArray(g.puntos) && g.puntos.length >= 2
      ? g.puntos
      : [[0, 0], [4, 38], [8, 66], [12, 83], [16, 92], [20, 97], [24, 100]];
    const padL = 48, padR = 24, padT = 20, padB = 38;
    const W = 420 - padL - padR;
    const H = 200 - padT - padB;
    const maxX = Math.max.apply(null, pts.map(function (p) { return num(p[0], 0); })) || 24;
    const maxY = Math.max.apply(null, pts.map(function (p) { return num(p[1], 0); })) || 100;

    const coords = pts.map(function (p) {
      return [
        padL + (num(p[0], 0) / maxX) * W,
        padT + H - (num(p[1], 0) / maxY) * H
      ];
    });

    const lineD = smoothPath(coords);
    const areaD = lineD + " L " + f1(coords[coords.length - 1][0]) + " " + f1(padT + H) + " L " + f1(coords[0][0]) + " " + f1(padT + H) + " Z";

    let grid = "";
    [0.25, 0.5, 0.75, 1].forEach(function (frac) {
      const y = padT + H - frac * H;
      grid += '<line x1="' + padL + '" y1="' + f1(y) + '" x2="' + (420 - padR) + '" y2="' + f1(y) + '" stroke="' + C_LINE + '" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>';
    });

    const dots = coords.map(function (c, i) {
      const xVal = pts[i][0];
      return (
        '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="3.6" fill="' + C_PRIMARY + '" stroke="' + C_TEXT + '" stroke-width="1"/>' +
        '<text x="' + f1(c[0]) + '" y="' + f1(padT + H + 15) + '" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">' + esc(xVal) + "</text>"
      );
    }).join("");

    const body = [
      grid,
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (420 - padR) + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<path d="' + areaD + '" fill="' + C_PRIMARY + '" fill-opacity="0.16"/>',
      '<path d="' + lineD + '" fill="none" stroke="' + C_PRIMARY + '" stroke-width="2.8" stroke-linecap="round"/>',
      dots,
      '<text x="' + (padL + W / 2) + '" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">' + esc(g.x || "Series por semana") + "</text>",
      '<text x="14" y="' + (padT + H / 2) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '" transform="rotate(-90 14 ' + (padT + H / 2) + ')">' + esc(g.y || "Ganancia") + "</text>",
      '<text x="' + (420 - padR - 6) + '" y="' + (padT + 12) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="' + C_PRIMARY + '">Zona de rendimientos decrecientes</text>'
    ].join("");
    return svgWrap(label || "Curva de rendimientos decrecientes", body);
  }

  function svgDobleCurva(g, label) {
    const seriesObj = g.series && typeof g.series === "object" ? g.series : {
      "Hipertrofia": [[5, 52], [4, 63], [3, 76], [2, 87], [1, 95], [0, 100]],
      "Fuerza": [[5, 84], [4, 88], [3, 91], [2, 94], [1, 96], [0, 97]]
    };
    const names = Object.keys(seriesObj);
    const colors = [C_PRIMARY, C_AMBER, C_GREEN];
    const padL = 44, padR = 22, padT = 30, padB = 38;
    const W = 420 - padL - padR;
    const H = 200 - padT - padB;

    const firstSeries = seriesObj[names[0]] || [];
    const xCount = Math.max(2, firstSeries.length);

    let grid = "";
    [40, 60, 80, 100].forEach(function (val) {
      const y = padT + H - ((val - 40) / 65) * H;
      grid += '<line x1="' + padL + '" y1="' + f1(y) + '" x2="' + (420 - padR) + '" y2="' + f1(y) + '" stroke="' + C_LINE + '" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>';
      grid += '<text x="' + (padL - 6) + '" y="' + f1(y + 3.5) + '" text-anchor="end" font-size="9.5" fill="' + C_MUTED + '">' + val + "</text>";
    });

    let curves = "";
    let legend = "";
    names.forEach(function (name, idx) {
      const pts = Array.isArray(seriesObj[name]) ? seriesObj[name] : [];
      const col = colors[idx % colors.length];
      const coords = pts.map(function (p, i) {
        const x = padL + (i / (xCount - 1)) * W;
        const yVal = Math.max(40, Math.min(105, num(p[1], 50)));
        const y = padT + H - ((yVal - 40) / 65) * H;
        return [x, y];
      });
      curves += '<path d="' + smoothPath(coords) + '" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/>';
      coords.forEach(function (c) {
        curves += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="3.4" fill="' + col + '"/>';
      });
      const lx = padL + idx * 120;
      legend += '<rect x="' + lx + '" y="9" width="12" height="4" rx="2" fill="' + col + '"/>';
      legend += '<text x="' + (lx + 17) + '" y="14" font-size="11" font-weight="700" fill="' + C_TEXT + '">' + esc(name) + "</text>";
    });

    let xTicks = "";
    firstSeries.forEach(function (p, i) {
      const x = padL + (i / (xCount - 1)) * W;
      xTicks += '<text x="' + f1(x) + '" y="' + f1(padT + H + 15) + '" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">RIR ' + esc(p[0]) + "</text>";
    });

    const body = [
      legend,
      grid,
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (420 - padR) + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      curves,
      xTicks,
      '<text x="' + (padL + W / 2) + '" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">' + esc(g.x || "Repeticiones en reserva (RIR)") + "</text>"
    ].join("");
    return svgWrap(label || "Doble curva: hipertrofia y fuerza según RIR", body);
  }

  function svgBarrasComparativas(g, label) {
    const rows = Array.isArray(g.series) && g.series.length ? g.series : [["Opción A", 100], ["Opción B", 85]];
    const maxVal = Math.max.apply(null, rows.map(function (r) { return num(r[1], 0); })) || 100;
    const count = rows.length;
    const padL = 166, padR = 44, padT = 18, padB = 18;
    const barAreaW = 420 - padL - padR;
    const step = (200 - padT - padB) / count;
    const barH = Math.min(28, Math.max(16, step * 0.56));
    const palette = [C_PRIMARY, C_VIOLET, C_GREEN, C_AMBER];

    const items = rows.map(function (row, idx) {
      const lbl = String(row[0] || "");
      const val = num(row[1], 0);
      const yCenter = padT + step * idx + step / 2;
      const yTop = yCenter - barH / 2;
      const w = Math.max(4, (val / maxVal) * barAreaW);
      const col = palette[idx % palette.length];
      return (
        '<text x="' + (padL - 10) + '" y="' + f1(yCenter + 4) + '" text-anchor="end" font-size="11" font-weight="600" fill="' + C_TEXT + '">' + esc(lbl) + "</text>" +
        '<rect x="' + padL + '" y="' + f1(yTop) + '" width="' + barAreaW + '" height="' + f1(barH) + '" rx="6" fill="' + C_LINE + '" opacity="0.35"/>' +
        '<rect x="' + padL + '" y="' + f1(yTop) + '" width="' + f1(w) + '" height="' + f1(barH) + '" rx="6" fill="' + col + '"/>' +
        '<text x="' + f1(padL + w + 7) + '" y="' + f1(yCenter + 4) + '" font-size="11" font-weight="700" fill="' + C_MUTED + '">' + Math.round(val) + "</text>"
      );
    }).join("");

    return svgWrap(label || "Barras comparativas ilustrativas", items);
  }

  function svgBarrasOrden(g, label) {
    const rows = Array.isArray(g.series) && g.series.length
      ? g.series
      : [["1.º de la sesión", 100], ["2.º", 92], ["3.º", 85], ["Último", 76]];
    const maxVal = Math.max.apply(null, rows.map(function (r) { return num(r[1], 0); })) || 100;
    const count = rows.length;
    const padL = 122, padR = 46, padT = 18, padB = 18;
    const barAreaW = 420 - padL - padR;
    const step = (200 - padT - padB) / count;
    const barH = Math.min(26, Math.max(16, step * 0.56));

    const items = rows.map(function (row, idx) {
      const lbl = String(row[0] || "");
      const val = num(row[1], 0);
      const yCenter = padT + step * idx + step / 2;
      const yTop = yCenter - barH / 2;
      const w = Math.max(4, (val / maxVal) * barAreaW);
      const opacity = (1 - idx * 0.16).toFixed(2);
      return (
        '<text x="' + (padL - 10) + '" y="' + f1(yCenter + 4) + '" text-anchor="end" font-size="11.5" font-weight="700" fill="' + C_TEXT + '">' + esc(lbl) + "</text>" +
        '<rect x="' + padL + '" y="' + f1(yTop) + '" width="' + barAreaW + '" height="' + f1(barH) + '" rx="6" fill="' + C_LINE + '" opacity="0.32"/>' +
        '<rect x="' + padL + '" y="' + f1(yTop) + '" width="' + f1(w) + '" height="' + f1(barH) + '" rx="6" fill="' + C_PRIMARY + '" fill-opacity="' + opacity + '"/>' +
        '<text x="' + f1(padL + w + 7) + '" y="' + f1(yCenter + 4) + '" font-size="11" font-weight="700" fill="' + C_MUTED + '">' + Math.round(val) + "%</text>"
      );
    }).join("");

    return svgWrap(label || "Ganancia relativa según orden en la sesión", items);
  }

  function svgBalanza(g, label) {
    const leftLbl = g.izquierda || "Al fallo";
    const rightLbl = g.derecha || "Sin fallo";
    const tilt = Math.max(-0.2, Math.min(0.2, num(g.inclinacion, 0.05)));
    const dy = tilt * 40; // ~2px subtle tilt
    const lx = 110, ly = 86 + dy;
    const rx = 310, ry = 86 - dy;

    const body = [
      // Base y mástil
      '<path d="M 168 176 L 252 176 L 236 164 L 184 164 Z" fill="' + C_LINE + '"/>',
      '<rect x="206" y="78" width="8" height="88" rx="4" fill="' + C_LINE + '"/>',
      // Brazo
      '<line x1="' + lx + '" y1="' + f1(ly) + '" x2="' + rx + '" y2="' + f1(ry) + '" stroke="' + C_PRIMARY + '" stroke-width="4" stroke-linecap="round"/>',
      '<circle cx="210" cy="86" r="8" fill="' + C_PRIMARY + '"/>',
      // Platillo izquierdo
      '<line x1="' + lx + '" y1="' + f1(ly) + '" x2="' + (lx - 26) + '" y2="' + f1(ly + 36) + '" stroke="' + C_MUTED + '" stroke-width="1.4"/>',
      '<line x1="' + lx + '" y1="' + f1(ly) + '" x2="' + (lx + 26) + '" y2="' + f1(ly + 36) + '" stroke="' + C_MUTED + '" stroke-width="1.4"/>',
      '<path d="M ' + (lx - 34) + " " + f1(ly + 36) + " Q " + lx + " " + f1(ly + 52) + " " + (lx + 34) + " " + f1(ly + 36) + ' Z" fill="' + C_PRIMARY + '" fill-opacity="0.28" stroke="' + C_PRIMARY + '" stroke-width="1.8"/>',
      '<text x="' + lx + '" y="' + f1(ly - 14) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + C_TEXT + '">' + esc(leftLbl) + "</text>",
      // Platillo derecho
      '<line x1="' + rx + '" y1="' + f1(ry) + '" x2="' + (rx - 26) + '" y2="' + f1(ry + 36) + '" stroke="' + C_MUTED + '" stroke-width="1.4"/>',
      '<line x1="' + rx + '" y1="' + f1(ry) + '" x2="' + (rx + 26) + '" y2="' + f1(ry + 36) + '" stroke="' + C_MUTED + '" stroke-width="1.4"/>',
      '<path d="M ' + (rx - 34) + " " + f1(ry + 36) + " Q " + rx + " " + f1(ry + 52) + " " + (rx + 34) + " " + f1(ry + 36) + ' Z" fill="' + C_GREEN + '" fill-opacity="0.28" stroke="' + C_GREEN + '" stroke-width="1.8"/>',
      '<text x="' + rx + '" y="' + f1(ry - 14) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + C_TEXT + '">' + esc(rightLbl) + "</text>",
      // Etiqueta central
      '<text x="210" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="' + C_MUTED + '">Sin superioridad clara</text>'
    ].join("");
    return svgWrap(label || "Balanza comparativa", body);
  }

  function svgBanda(g, label) {
    const banda = Array.isArray(g.banda) && g.banda.length >= 2 ? g.banda : [1.5, 3];
    const minM = 0, maxM = 5;
    const padL = 36, padR = 36;
    const trackW = 420 - padL - padR;
    const trackY = 92;
    const x1 = padL + (Math.max(minM, Math.min(maxM, num(banda[0], 1.5))) / maxM) * trackW;
    const x2 = padL + (Math.max(minM, Math.min(maxM, num(banda[1], 3))) / maxM) * trackW;

    let ticks = "";
    for (let m = 0; m <= 5; m++) {
      const tx = padL + (m / maxM) * trackW;
      ticks += '<line x1="' + f1(tx) + '" y1="' + (trackY + 12) + '" x2="' + f1(tx) + '" y2="' + (trackY + 20) + '" stroke="' + C_MUTED + '" stroke-width="1.4"/>';
      ticks += '<text x="' + f1(tx) + '" y="' + (trackY + 35) + '" text-anchor="middle" font-size="11" fill="' + C_MUTED + '">' + m + " min</text>";
    }

    const body = [
      '<rect x="' + padL + '" y="' + (trackY - 12) + '" width="' + trackW + '" height="24" rx="12" fill="' + C_LINE + '" opacity="0.45"/>',
      '<rect x="' + f1(x1) + '" y="' + (trackY - 16) + '" width="' + f1(Math.max(8, x2 - x1)) + '" height="32" rx="10" fill="' + C_PRIMARY + '" fill-opacity="0.32" stroke="' + C_PRIMARY + '" stroke-width="2.2"/>',
      '<text x="' + f1((x1 + x2) / 2) + '" y="' + (trackY - 26) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + C_PRIMARY + '">Zona habitual: ' + esc(banda[0]) + " – " + esc(banda[1]) + " min</text>",
      '<text x="' + f1((x1 + x2) / 2) + '" y="' + (trackY + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_TEXT + '">Adaptable</text>',
      ticks,
      '<text x="210" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">' + esc(g.x || "Descanso entre series (min)") + "</text>"
    ].join("");
    return svgWrap(label || "Banda de descanso entre series", body);
  }

  function svgLineasSemanas(g, label) {
    const seriesObj = g.series && typeof g.series === "object" ? g.series : {
      "Serie A": [[1, 100], [2, 104], [3, 108], [4, 106], [5, 112], [6, 116]],
      "Serie B": [[1, 100], [2, 103], [3, 105], [4, 106], [5, 107], [6, 108]]
    };
    const names = Object.keys(seriesObj);
    const colors = [C_PRIMARY, C_MUTED, C_GREEN];
    const allY = [];
    names.forEach(function (n) {
      (seriesObj[n] || []).forEach(function (p) { allY.push(num(p[1], 100)); });
    });
    const minY = Math.floor((Math.min.apply(null, allY) - 4) / 5) * 5;
    const maxY = Math.ceil((Math.max.apply(null, allY) + 4) / 5) * 5;
    const spanY = Math.max(10, maxY - minY);

    const padL = 48, padR = 24, padT = 32, padB = 38;
    const W = 420 - padL - padR;
    const H = 200 - padT - padB;
    const first = seriesObj[names[0]] || [];
    const xCount = Math.max(2, first.length);

    let grid = "";
    for (let s = 0; s <= 3; s++) {
      const val = minY + (spanY * s) / 3;
      const y = padT + H - (s / 3) * H;
      grid += '<line x1="' + padL + '" y1="' + f1(y) + '" x2="' + (420 - padR) + '" y2="' + f1(y) + '" stroke="' + C_LINE + '" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>';
      grid += '<text x="' + (padL - 7) + '" y="' + f1(y + 3.5) + '" text-anchor="end" font-size="9.5" fill="' + C_MUTED + '">' + Math.round(val) + "</text>";
    }

    let lines = "";
    let legend = "";
    names.forEach(function (name, idx) {
      const pts = seriesObj[name] || [];
      const col = colors[idx % colors.length];
      const dashed = idx === 1 ? ' stroke-dasharray="6 4"' : "";
      const coords = pts.map(function (p, i) {
        return [
          padL + (i / (xCount - 1)) * W,
          padT + H - ((num(p[1], minY) - minY) / spanY) * H
        ];
      });
      const poly = coords.map(function (c) { return f1(c[0]) + "," + f1(c[1]); }).join(" ");
      lines += '<polyline points="' + poly + '" fill="none" stroke="' + col + '" stroke-width="2.6"' + dashed + ' stroke-linejoin="round" stroke-linecap="round"/>';
      coords.forEach(function (c) {
        lines += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="3.4" fill="' + col + '"/>';
      });
      const lx = padL + idx * 145;
      legend += '<line x1="' + lx + '" y1="12" x2="' + (lx + 18) + '" y2="12" stroke="' + col + '" stroke-width="3"' + dashed + "/>";
      legend += '<text x="' + (lx + 24) + '" y="16" font-size="11" font-weight="700" fill="' + C_TEXT + '">' + esc(name) + "</text>";
    });

    let xTicks = "";
    first.forEach(function (p, i) {
      const x = padL + (i / (xCount - 1)) * W;
      xTicks += '<text x="' + f1(x) + '" y="' + f1(padT + H + 15) + '" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">S' + esc(p[0]) + "</text>";
    });

    const body = [
      legend,
      grid,
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (420 - padR) + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      lines,
      xTicks,
      '<text x="' + (padL + W / 2) + '" y="194" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">' + esc(g.x || "Semana") + "</text>",
      '<text x="14" y="' + (padT + H / 2) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + C_MUTED + '" transform="rotate(-90 14 ' + (padT + H / 2) + ')">' + esc(g.y || "Evolución relativa") + "</text>"
    ].join("");
    return svgWrap(label || "Evolución comparativa por semanas", body);
  }

  function svgDobleBarraRango(g, label) {
    const rangos = g.rangos && typeof g.rangos === "object"
      ? g.rangos
      : { "Fuerza": [1, 8], "Hipertrofia": [5, 30] };
    const names = Object.keys(rangos);
    const maxRep = 30;
    const padL = 96, padR = 26, padT = 28;
    const trackW = 420 - padL - padR;
    const colors = [C_AMBER, C_PRIMARY, C_GREEN];

    let rows = "";
    names.forEach(function (name, idx) {
      const r = Array.isArray(rangos[name]) ? rangos[name] : [1, 10];
      const a = Math.max(0, Math.min(maxRep, num(r[0], 1)));
      const b = Math.max(a, Math.min(maxRep, num(r[1], 10)));
      const y = padT + idx * 54;
      const x1 = padL + (a / maxRep) * trackW;
      const x2 = padL + (b / maxRep) * trackW;
      const col = colors[idx % colors.length];
      rows += '<text x="' + (padL - 10) + '" y="' + (y + 18) + '" text-anchor="end" font-size="12" font-weight="700" fill="' + C_TEXT + '">' + esc(name) + "</text>";
      rows += '<rect x="' + padL + '" y="' + y + '" width="' + trackW + '" height="26" rx="8" fill="' + C_LINE + '" opacity="0.35"/>';
      rows += '<rect x="' + f1(x1) + '" y="' + y + '" width="' + f1(Math.max(12, x2 - x1)) + '" height="26" rx="8" fill="' + col + '" fill-opacity="0.82"/>';
      rows += '<text x="' + f1((x1 + x2) / 2) + '" y="' + (y + 17) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">' + a + "–" + b + " reps</text>";
    });

    let ticks = "";
    [1, 5, 8, 12, 15, 20, 30].forEach(function (rep) {
      const x = padL + (rep / maxRep) * trackW;
      ticks += '<line x1="' + f1(x) + '" y1="142" x2="' + f1(x) + '" y2="149" stroke="' + C_MUTED + '" stroke-width="1.2"/>';
      ticks += '<text x="' + f1(x) + '" y="164" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">' + rep + "</text>";
    });

    const body = [
      rows,
      '<line x1="' + padL + '" y1="142" x2="' + (420 - padR) + '" y2="142" stroke="' + C_LINE + '" stroke-width="1.4"/>',
      ticks,
      '<text x="' + (padL + trackW / 2) + '" y="188" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">' + esc(g.x || "Repeticiones por serie") + "</text>"
    ].join("");
    return svgWrap(label || "Rangos de repeticiones según objetivo", body);
  }

  function svgDiagramaDecision(g, label) {
    const nodos = Array.isArray(g.nodos) && g.nodos.length
      ? g.nodos.slice(0, 4)
      : ["¿Entrenas ya?", "¿Síntomas?", "¿Enfermedad?", "¿Intensidad?"];
    const salidas = Array.isArray(g.salidas) && g.salidas.length >= 2
      ? g.salidas
      : ["Puedes empezar", "Consulta antes"];

    const boxW = 90, boxH = 44, gap = 10, startX = 15, yTop = 26;
    let boxes = "";
    nodos.forEach(function (txt, i) {
      const x = startX + i * (boxW + gap);
      const shortTxt = String(txt).length > 18 ? String(txt).slice(0, 17) + "…" : String(txt);
      boxes += '<rect x="' + x + '" y="' + yTop + '" width="' + boxW + '" height="' + boxH + '" rx="9" fill="' + C_PRIMARY + '" fill-opacity="0.14" stroke="' + C_PRIMARY + '" stroke-width="1.6"/>';
      boxes += '<text x="' + (x + boxW / 2) + '" y="' + (yTop + 26) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + C_TEXT + '">' + esc(shortTxt) + "</text>";
      if (i < nodos.length - 1) {
        const ax = x + boxW;
        boxes += '<line x1="' + ax + '" y1="' + (yTop + boxH / 2) + '" x2="' + (ax + gap) + '" y2="' + (yTop + boxH / 2) + '" stroke="' + C_MUTED + '" stroke-width="1.5"/>';
      }
      // Línea vertical hacia el colector
      boxes += '<line x1="' + (x + boxW / 2) + '" y1="' + (yTop + boxH) + '" x2="' + (x + boxW / 2) + '" y2="96" stroke="' + C_LINE + '" stroke-width="1.3"/>';
    });

    const body = [
      boxes,
      '<line x1="60" y1="96" x2="360" y2="96" stroke="' + C_LINE + '" stroke-width="1.6"/>',
      '<line x1="120" y1="96" x2="120" y2="128" stroke="' + C_GREEN + '" stroke-width="2"/>',
      '<line x1="300" y1="96" x2="300" y2="128" stroke="' + C_AMBER + '" stroke-width="2"/>',
      '<text x="120" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + C_GREEN + '">Sin alertas</text>',
      '<text x="300" y="117" text-anchor="middle" font-size="9.5" font-weight="700" fill="' + C_AMBER + '">Con alertas / riesgo</text>',
      '<rect x="44" y="128" width="152" height="44" rx="12" fill="' + C_GREEN + '" fill-opacity="0.22" stroke="' + C_GREEN + '" stroke-width="2"/>',
      '<text x="120" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="' + C_TEXT + '">' + esc(salidas[0]) + "</text>",
      '<rect x="224" y="128" width="152" height="44" rx="12" fill="' + C_AMBER + '" fill-opacity="0.22" stroke="' + C_AMBER + '" stroke-width="2"/>',
      '<text x="300" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="' + C_TEXT + '">' + esc(salidas[1]) + "</text>"
    ].join("");
    return svgWrap(label || "Diagrama de cribado previo al ejercicio", body);
  }

  function svgMatriz(g, label) {
    const ejes = Array.isArray(g.ejes) && g.ejes.length >= 2
      ? g.ejes
      : ["Proximidad a fuerza", "Volumen de cardio"];
    const x0 = 76, y0 = 20, cellW = 152, cellH = 66;
    const body = [
      // Cuadrante superior izquierdo (Alto volumen + Separado) -> neutro/ámbar suave
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + cellW + '" height="' + cellH + '" rx="8" fill="' + C_PRIMARY + '" fill-opacity="0.14" stroke="' + C_LINE + '" stroke-width="1.2"/>',
      '<text x="' + (x0 + cellW / 2) + '" y="' + (y0 + 30) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_TEXT + '">Separado + Alto</text>',
      '<text x="' + (x0 + cellW / 2) + '" y="' + (y0 + 46) + '" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">Gestionar fatiga</text>',
      // Cuadrante superior derecho (Alto volumen + Pegado) -> ÁMBAR
      '<rect x="' + (x0 + cellW + 8) + '" y="' + y0 + '" width="' + cellW + '" height="' + cellH + '" rx="8" fill="' + C_AMBER + '" fill-opacity="0.26" stroke="' + C_AMBER + '" stroke-width="2"/>',
      '<text x="' + (x0 + cellW + 8 + cellW / 2) + '" y="' + (y0 + 30) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C_TEXT + '">Zona ámbar</text>',
      '<text x="' + (x0 + cellW + 8 + cellW / 2) + '" y="' + (y0 + 46) + '" text-anchor="middle" font-size="10" fill="' + C_TEXT + '">Mucho cardio pegado</text>',
      // Cuadrante inferior izquierdo (Moderado + Separado) -> VERDE
      '<rect x="' + x0 + '" y="' + (y0 + cellH + 8) + '" width="' + cellW + '" height="' + cellH + '" rx="8" fill="' + C_GREEN + '" fill-opacity="0.26" stroke="' + C_GREEN + '" stroke-width="2"/>',
      '<text x="' + (x0 + cellW / 2) + '" y="' + (y0 + cellH + 38) + '" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + C_TEXT + '">Zona verde</text>',
      '<text x="' + (x0 + cellW / 2) + '" y="' + (y0 + cellH + 54) + '" text-anchor="middle" font-size="10" fill="' + C_TEXT + '">Separado y moderado</text>',
      // Cuadrante inferior derecho (Moderado + Pegado) -> neutro
      '<rect x="' + (x0 + cellW + 8) + '" y="' + (y0 + cellH + 8) + '" width="' + cellW + '" height="' + cellH + '" rx="8" fill="' + C_PRIMARY + '" fill-opacity="0.14" stroke="' + C_LINE + '" stroke-width="1.2"/>',
      '<text x="' + (x0 + cellW + 8 + cellW / 2) + '" y="' + (y0 + cellH + 38) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_TEXT + '">Pegado + Moderado</text>',
      '<text x="' + (x0 + cellW + 8 + cellW / 2) + '" y="' + (y0 + cellH + 54) + '" text-anchor="middle" font-size="10" fill="' + C_MUTED + '">Vigilar modalidad</text>',
      // Ejes
      '<text x="' + (x0 + cellW) + '" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_MUTED + '">' + esc(ejes[0]) + " →</text>",
      '<text x="24" y="' + (y0 + cellH + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + C_MUTED + '" transform="rotate(-90 24 ' + (y0 + cellH + 4) + ')">' + esc(ejes[1]) + " →</text>"
    ].join("");
    return svgWrap(label || "Matriz de entrenamiento concurrente", body);
  }

  function svgCurvaSuave(g, label) {
    const padL = 44, padR = 24, padT = 32, padB = 34;
    const W = 420 - padL - padR;
    const H = 200 - padT - padB;
    const curvePts = [[0, 0.06], [0.2, 0.36], [0.4, 0.62], [0.6, 0.8], [0.8, 0.91], [1, 0.97]].map(function (p) {
      return [padL + p[0] * W, padT + H - p[1] * H];
    });
    // Escalera rígida
    const stepD = [
      "M", f1(padL), f1(padT + H - 0.12 * H),
      "H", f1(padL + 0.33 * W), "V", f1(padT + H - 0.50 * H),
      "H", f1(padL + 0.66 * W), "V", f1(padT + H - 0.88 * H),
      "H", f1(padL + W)
    ].join(" ");

    const body = [
      '<line x1="' + padL + '" y1="12" x2="' + (padL + 20) + '" y2="12" stroke="' + C_PRIMARY + '" stroke-width="3"/>',
      '<text x="' + (padL + 26) + '" y="16" font-size="11" font-weight="700" fill="' + C_TEXT + '">Curva continua (Prime OS)</text>',
      '<line x1="' + (padL + 190) + '" y1="12" x2="' + (padL + 210) + '" y2="12" stroke="' + C_MUTED + '" stroke-width="2.2" stroke-dasharray="5 3"/>',
      '<text x="' + (padL + 216) + '" y="16" font-size="11" font-weight="600" fill="' + C_MUTED + '">Escalones rígidos</text>',
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (420 - padR) + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<path d="' + stepD + '" fill="none" stroke="' + C_MUTED + '" stroke-width="2" stroke-dasharray="5 4"/>',
      '<path d="' + smoothPath(curvePts) + '" fill="none" stroke="' + C_PRIMARY + '" stroke-width="3" stroke-linecap="round"/>',
      '<text x="' + (padL + W / 2) + '" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">Dosis de entrenamiento (cambio gradual)</text>'
    ].join("");
    return svgWrap(label || "Curva continua frente a escalones rígidos", body);
  }

  function svgMultiCurva(g, label) {
    const names = Array.isArray(g.series) && g.series.length >= 3
      ? g.series.slice(0, 3)
      : ["Volumen", "Intensidad", "Frecuencia"];
    const padL = 44, padR = 24, padT = 34, padB = 34;
    const W = 420 - padL - padR;
    const H = 200 - padT - padB;
    const shapes = [
      { col: C_PRIMARY, pts: [[0, 0.08], [0.22, 0.44], [0.48, 0.76], [0.72, 0.90], [1, 0.95]] },
      { col: C_AMBER, pts: [[0, 0.14], [0.25, 0.36], [0.55, 0.64], [0.80, 0.86], [1, 0.96]] },
      { col: C_GREEN, pts: [[0, 0.18], [0.20, 0.60], [0.42, 0.78], [0.70, 0.82], [1, 0.83]] }
    ];

    let curves = "";
    let legend = "";
    shapes.forEach(function (sh, idx) {
      const coords = sh.pts.map(function (p) {
        return [padL + p[0] * W, padT + H - p[1] * H];
      });
      curves += '<path d="' + smoothPath(coords) + '" fill="none" stroke="' + sh.col + '" stroke-width="2.6" stroke-linecap="round"/>';
      const plateau = coords[coords.length - 2];
      curves += '<circle cx="' + f1(plateau[0]) + '" cy="' + f1(plateau[1]) + '" r="3.5" fill="' + sh.col + '"/>';
      const lx = padL + idx * 116;
      legend += '<rect x="' + lx + '" y="10" width="12" height="4" rx="2" fill="' + sh.col + '"/>';
      legend += '<text x="' + (lx + 17) + '" y="15" font-size="11" font-weight="700" fill="' + C_TEXT + '">' + esc(names[idx]) + "</text>";
    });

    const body = [
      legend,
      '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      '<line x1="' + padL + '" y1="' + (padT + H) + '" x2="' + (420 - padR) + '" y2="' + (padT + H) + '" stroke="' + C_LINE + '" stroke-width="1.5"/>',
      curves,
      '<text x="' + (padL + W / 2) + '" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="' + C_MUTED + '">Nivel relativo de cada variable</text>',
      '<text x="14" y="' + (padT + H / 2) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="' + C_MUTED + '" transform="rotate(-90 14 ' + (padT + H / 2) + ')">Respuesta</text>'
    ].join("");
    return svgWrap(label || "Mesetas distintas por variable de entrenamiento", body);
  }

  function defaultChartCaption(g) {
    const tipo = g && g.tipo ? g.tipo : "";
    switch (tipo) {
      case "lineas-semanas": return "Evolución relativa a lo largo de 6 semanas comparando ambos enfoques.";
      case "doble-barra-rango": return "Amplitud de repeticiones donde cada objetivo suele rendir mejor.";
      case "diagrama-decision": return "Preguntas clave del cribado previo para orientar si empezar o consultar.";
      case "barras-comparativas": return "Comparación relativa entre los enfoques analizados en el estudio.";
      default: return "Representación visual simplificada de la idea principal del estudio.";
    }
  }

  function renderChart(grafico, label) {
    if (!grafico || !grafico.tipo) return "";
    let svg = "";
    switch (grafico.tipo) {
      case "marco": svg = svgMarco(grafico, label); break;
      case "curva-rendimientos-decrecientes": svg = svgCurvaDecreciente(grafico, label); break;
      case "doble-curva": svg = svgDobleCurva(grafico, label); break;
      case "barras-comparativas": svg = svgBarrasComparativas(grafico, label); break;
      case "barras-orden": svg = svgBarrasOrden(grafico, label); break;
      case "balanza": svg = svgBalanza(grafico, label); break;
      case "banda": svg = svgBanda(grafico, label); break;
      case "lineas-semanas": svg = svgLineasSemanas(grafico, label); break;
      case "doble-barra-rango": svg = svgDobleBarraRango(grafico, label); break;
      case "diagrama-decision": svg = svgDiagramaDecision(grafico, label); break;
      case "matriz": svg = svgMatriz(grafico, label); break;
      case "curva-suave": svg = svgCurvaSuave(grafico, label); break;
      case "multi-curva": svg = svgMultiCurva(grafico, label); break;
      default: svg = svgMarco(grafico, label); break;
    }

    const caption = grafico.anotacion || grafico.nota || defaultChartCaption(grafico);
    const isConceptual = !!CONCEPTUAL_CHARTS[grafico.tipo];
    const fromStudy = grafico.datos === "estudio";
    const disclaimer = fromStudy
      ? "Datos del estudio: cifras reportadas por los autores (redondeadas)"
      : isConceptual
        ? "Gráfico ilustrativo: esquema conceptual, no cifras del estudio"
        : "Gráfico ilustrativo: orden relativo, no cifras exactas del estudio";

    return (
      '<div class="evidence-chart-box">' +
        '<div class="evidence-chart-svg">' + svg + "</div>" +
        '<p class="evidence-chart-caption">' + esc(caption) + "</p>" +
        '<span class="evidence-chart-disclaimer">' + esc(disclaimer) + "</span>" +
      "</div>"
    );
  }

  // =========================================================================
  // 3. FICHA EMERGENTE (MODAL) — ORDEN EXACTO OBLIGATORIO
  // =========================================================================
  function ensureModalElement() {
    if (typeof document === "undefined") return null;
    let overlay = document.getElementById("primeEvidenceModal");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "primeEvidenceModal";
      overlay.className = "evidence-modal-backdrop";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-labelledby", "primeEvModalTitle");
      overlay.setAttribute("hidden", "");
      overlay.innerHTML =
        '<div class="evidence-modal-dialog" role="document">' +
          '<button type="button" class="evidence-modal-close" data-evidence-close aria-label="Cerrar ficha">&times;</button>' +
          '<div class="evidence-modal-body" id="primeEvidenceModalBody"></div>' +
        "</div>";
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function buildModalContent(item) {
    const cert = certaintyInfo(item.certeza);
    const reg = item.registry;
    const isUnv = item.verificado === false;

    // 1. Cabecera
    const unverifiedBanner = isUnv
      ? '<div class="evidence-unverified-banner">' +
          "<strong>Pendiente de contrastar</strong>" +
          "<p>Resumen redactado desde el registro de Prime OS y el título; pendiente de contrastar contra el texto completo del artículo.</p>" +
        "</div>"
      : "";

    const headerHtml =
      '<header class="evidence-modal-header">' +
        '<div class="evidence-modal-meta-top">' +
          '<span class="evidence-topic-pill">' + esc(topicLabel(item.tema)) + "</span>" +
          (item.orden ? '<span class="evidence-order-tag">Fuente #' + String(item.orden).padStart(2, "0") + "</span>" : "") +
        "</div>" +
        '<h3 id="primeEvModalTitle">' + esc(item.etiqueta) + "</h3>" +
        unverifiedBanner +
      "</header>";

    // 2. Qué dice el estudio
    const secQueDice =
      '<section class="evidence-section">' +
        "<h4>Qué dice el estudio</h4>" +
        "<p>" + esc(item.queDice || "Sin resumen disponible.") + "</p>" +
      "</section>";

    // 3. Qué significa en el gimnasio
    const secQueSignifica = item.queSignifica
      ? '<section class="evidence-section">' +
          "<h4>Qué significa en el gimnasio</h4>" +
          "<p>" + esc(item.queSignifica) + "</p>" +
        "</section>"
      : "";

    // 4. Qué NO dice (bloque visible y destacado .evidence-section-not, NUNCA oculto)
    const secQueNoDice =
      '<section class="evidence-section evidence-section-not">' +
        "<h4>Qué NO dice</h4>" +
        "<p>" + esc(item.queNoDice || "Este estudio no establece una regla rígida ni reemplaza la evaluación individual.") + "</p>" +
      "</section>";

    // 5. Cómo lo usa Prime OS
    const secComoLoUsa =
      '<section class="evidence-section evidence-section-prime">' +
        "<h4>Cómo lo usa Prime OS</h4>" +
        "<p>" + esc(item.comoLoUsaPrimeOS || (reg && reg.use) || "Aplica como referencia orientativa del motor.") + "</p>" +
      "</section>";

    // 6. Gráfico SVG + frase guía + etiqueta de valores ilustrativos
    const secGrafico = item.grafico
      ? '<section class="evidence-section evidence-section-chart">' +
          "<h4>Resumen visual</h4>" +
          renderChart(item.grafico, item.etiqueta) +
        "</section>"
      : "";

    // 7. Nivel de certeza + metadatos del EVIDENCE_REGISTRY original
    const regMetaHtml = reg
      ? '<dl class="evidence-registry-meta">' +
          "<div><dt>Fuente</dt><dd>" + esc(reg.source || "—") + "</dd></div>" +
          "<div><dt>Tipo</dt><dd>" + esc(reg.type || "—") + "</dd></div>" +
          "<div><dt>Año</dt><dd>" + esc(reg.year || "—") + "</dd></div>" +
          '<div class="wide"><dt>Título original</dt><dd>' + esc(reg.title || "—") + "</dd></div>" +
          '<div class="wide"><dt>Identificador</dt><dd>' + esc(reg.id || item.pmid || "—") + "</dd></div>" +
        "</dl>"
      : (item.pmid ? '<p class="small-muted">Identificador: ' + esc(item.pmid) + "</p>" : "");

    const secCerteza =
      '<section class="evidence-section evidence-section-meta">' +
        '<div class="evidence-certainty-row">' +
          '<span class="evidence-certainty-badge ' + cert.cls + '">' + esc(cert.label) + "</span>" +
        "</div>" +
        regMetaHtml +
      "</section>";

    // 8. Enlace a PubMed + enlace institucional si existe
    const links = [];
    if (reg && reg.url) {
      links.push('<a class="primary" href="' + esc(reg.url) + '" target="_blank" rel="noopener">Abrir en PubMed / PMC ↗</a>');
    } else if (item.pmid) {
      const pmidUrl = String(item.pmid).indexOf("PMC") === 0
        ? "https://pmc.ncbi.nlm.nih.gov/articles/" + encodeURIComponent(item.pmid) + "/"
        : "https://pubmed.ncbi.nlm.nih.gov/" + encodeURIComponent(item.pmid) + "/";
      links.push('<a class="primary" href="' + pmidUrl + '" target="_blank" rel="noopener">Abrir en PubMed / PMC ↗</a>');
    }
    if (reg && reg.sourceUrl) {
      links.push('<a class="ghost" href="' + esc(reg.sourceUrl) + '" target="_blank" rel="noopener">Fuente institucional ↗</a>');
    }
    const secLinks = links.length
      ? '<footer class="evidence-modal-links">' + links.join("") + "</footer>"
      : "";

    return headerHtml + secQueDice + secQueSignifica + secQueNoDice + secComoLoUsa + secGrafico + secCerteza + secLinks;
  }

  function openModal(key) {
    const item = getMerged(key);
    if (!item) return false;
    const overlay = ensureModalElement();
    if (!overlay) return false;

    const body = document.getElementById("primeEvidenceModalBody");
    if (body) body.innerHTML = buildModalContent(item);

    lastFocusedEl = document.activeElement;
    overlay.removeAttribute("hidden");
    overlay.classList.add("open");
    if (document.body) document.body.classList.add("evidence-modal-open");

    const closeBtn = overlay.querySelector("[data-evidence-close]");
    if (closeBtn && typeof closeBtn.focus === "function") closeBtn.focus();
    return true;
  }

  function closeModal() {
    if (typeof document === "undefined") return;
    const overlay = document.getElementById("primeEvidenceModal");
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("hidden", "");
    if (document.body) document.body.classList.remove("evidence-modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      try { lastFocusedEl.focus(); } catch (_) {}
    }
    lastFocusedEl = null;
  }

  function bindGlobalModalEvents() {
    if (modalBound || typeof document === "undefined") return;
    modalBound = true;

    document.addEventListener("click", function (ev) {
      const target = ev.target;
      if (!target || typeof target.closest !== "function") return;

      const chip = target.closest("[data-evidence-key]");
      if (chip) {
        const key = chip.getAttribute("data-evidence-key");
        if (key) {
          ev.preventDefault();
          openModal(key);
        }
        return;
      }

      if (target.closest("[data-evidence-close]")) {
        ev.preventDefault();
        closeModal();
        return;
      }

      const overlay = document.getElementById("primeEvidenceModal");
      if (overlay && target === overlay) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        const overlay = document.getElementById("primeEvidenceModal");
        if (overlay && overlay.classList.contains("open")) {
          closeModal();
        }
      }
    });
  }

  // =========================================================================
  // 4. VISTA «EVIDENCIA» (Buscador + 12 filtros de tema + Catálogo)
  // =========================================================================
  function getUniqueTopics() {
    const seen = Object.create(null);
    const list = [];
    for (let i = 0; i < rawSources.length; i++) {
      const t = rawSources[i].tema;
      if (t && !seen[t]) {
        seen[t] = true;
        list.push(t);
      }
    }
    return list;
  }

  function matchesFilters(item) {
    if (activeTopic !== "todos" && item.tema !== activeTopic) return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const haystack = [
      item.etiqueta,
      item.queDice,
      item.queSignifica,
      item.queNoDice,
      item.comoLoUsaPrimeOS,
      item.tema,
      topicLabel(item.tema),
      item.pmid,
      item.registry ? item.registry.title : "",
      item.registry ? item.registry.source : ""
    ].join(" ").toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function renderTopicFilters(container) {
    if (!container) return;
    const topics = getUniqueTopics();
    const buttons = [
      '<button type="button" class="evidence-filter-btn' + (activeTopic === "todos" ? " active" : "") + '" data-evidence-topic="todos">Todos (' + rawSources.length + ")</button>"
    ];
    topics.forEach(function (t) {
      const isAct = activeTopic === t;
      buttons.push(
        '<button type="button" class="evidence-filter-btn' + (isAct ? " active" : "") + '" data-evidence-topic="' + esc(t) + '">' +
        esc(topicLabel(t)) +
        "</button>"
      );
    });
    container.innerHTML = buttons.join("");
  }

  function renderCatalogCard(item) {
    const cert = certaintyInfo(item.certeza);
    const isUnv = item.verificado === false;
    const orderStr = item.orden ? "#" + String(item.orden).padStart(2, "0") : "";
    const excerpt = item.queDice.length > 165 ? item.queDice.slice(0, 162).trim() + "…" : item.queDice;

    return (
      '<article class="evidence-catalog-card' + (isUnv ? " unverified" : "") + '">' +
        '<div class="evidence-card-top">' +
          '<span class="evidence-order-tag">' + esc(orderStr) + "</span>" +
          '<span class="evidence-topic-pill">' + esc(topicLabel(item.tema)) + "</span>" +
          '<span class="evidence-certainty-badge ' + cert.cls + '">' + esc(cert.label) + "</span>" +
        "</div>" +
        '<h4 class="evidence-card-title">' + esc(item.etiqueta) + "</h4>" +
        (isUnv ? '<span class="evidence-unverified-pill">Pendiente de contrastar</span>' : "") +
        '<p class="evidence-card-excerpt">' + esc(excerpt) + "</p>" +
        '<div class="evidence-card-actions">' +
          '<button type="button" class="ghost evidence-card-btn" data-evidence-key="' + esc(item.key) + '">Ver ficha y gráfico →</button>' +
        "</div>" +
      "</article>"
    );
  }

  function bindViewControls() {
    if (viewBound || typeof document === "undefined") return;
    const searchEl = document.getElementById("evidenceSearch");
    const filtersEl = document.getElementById("evidenceTopicFilters");
    if (!searchEl && !filtersEl) return;
    viewBound = true;

    if (searchEl) {
      searchEl.addEventListener("input", function () {
        searchQuery = String(searchEl.value || "").trim();
        renderView();
      });
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", function (ev) {
        const btn = ev.target && typeof ev.target.closest === "function"
          ? ev.target.closest("[data-evidence-topic]")
          : null;
        if (!btn) return;
        activeTopic = btn.getAttribute("data-evidence-topic") || "todos";
        renderView();
      });
    }
  }

  function renderView() {
    if (typeof document === "undefined") return;
    bindViewControls();

    const filtersEl = document.getElementById("evidenceTopicFilters");
    const countEl = document.getElementById("evidenceCount");
    const catalogEl = document.getElementById("evidenceCatalog");
    if (!filtersEl && !countEl && !catalogEl) return;

    const all = getAll();
    renderTopicFilters(filtersEl);

    const filtered = all.filter(matchesFilters);
    if (countEl) {
      countEl.textContent = loaded
        ? "Mostrando " + filtered.length + " de " + all.length + " fuentes"
        : "Cargando fuentes de evidencia…";
    }

    if (catalogEl) {
      if (!loaded) {
        catalogEl.innerHTML = '<p class="small-muted">Cargando catálogo de evidencia…</p>';
      } else if (filtered.length === 0) {
        catalogEl.innerHTML = '<p class="small-muted">No hay fuentes que coincidan con tu búsqueda o filtro actual.</p>';
      } else {
        catalogEl.innerHTML = filtered.map(renderCatalogCard).join("");
      }
    }
  }

  // =========================================================================
  // 5. CARGA AUTOMÁTICA E INICIALIZACIÓN
  // =========================================================================
  function loadFromServer() {
    if (typeof fetch !== "function") return;
    fetch(DATA_URL)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (json) {
        setData(json);
        renderView();
        if (typeof global.renderAll === "function") {
          global.renderAll();
        }
      })
      .catch(function (err) {
        if (typeof console !== "undefined" && console.warn) {
          console.warn("[PrimeEvidenceUI] No se pudo cargar " + DATA_URL + ":", err);
        }
      });
  }

  global.PrimeEvidenceUI = {
    renderChips: renderChips,
    openModal: openModal,
    closeModal: closeModal,
    renderView: renderView,
    renderChart: renderChart,
    getMerged: getMerged,
    getAll: getAll,
    setData: setData,
    isLoaded: function () { return loaded; }
  };

  if (typeof document !== "undefined") {
    bindGlobalModalEvents();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        renderView();
        loadFromServer();
      });
    } else {
      renderView();
      loadFromServer();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
