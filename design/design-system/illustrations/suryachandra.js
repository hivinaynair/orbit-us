/* OrbitUs Surya Chandra heroes: B "Together" (default) and G "Our two nakshatras".
   Pure functions that return a self-contained SVG string (inline <style>, reduced-motion safe).
   Works in the browser and in Node (module.exports). */
(function (root) {
  const SUN = "#DB6143", MOON = "#CDCEEE", INK = "#1D1C31", BLUSH = "#AC312A";
  const CRES = "M80.31 40.12 A22 22 0 1 0 100.00 62.00 A15 15 0 1 1 80.31 40.12Z";
  const STAR = "M0 -5 Q0.9 -0.9 5 0 Q0.9 0.9 0 5 Q-0.9 0.9 -5 0 Q-0.9 -0.9 0 -5Z";
  const T = {
    day:   { acc: "#F4A437", arc: "#56566B", arcOp: .55, glow: "#F4A437", glowOp: .38, spark: "#F4A437", faint: "#B9B6CC", faintOp: .7 },
    night: { acc: "#F5AE4B", arc: "#F5AE4B", arcOp: .6,  glow: MOON,      glowOp: .28, spark: "#F6EDE0", faint: "#F6EDE0", faintOp: .45 }
  };

  /* 27 nakshatras. Points sit in a 100 x 72 box. `lines` are chains of point indexes.
     `faint` are unjoined companion stars. `kind: "single"` = one bright star (cluster-with-glow).
     Shapes are stylised from each nakshatra's traditional star group and symbol, not a sky map. */
  const NAKSHATRAS = [
    { id: "ashwini", name: "Ashwini", hi: "अश्विनी", symbol: "Horse's head", stars: 3,
      pts: [[18,56],[28,44],[82,22]], lines: [[0,1,2]], faint: [[60,58],[90,48]] },
    { id: "bharani", name: "Bharani", hi: "भरणी", symbol: "Yoni", stars: 3,
      pts: [[28,52],[66,22],[78,56]], lines: [[0,1,2,0]], faint: [[14,24],[92,34]] },
    { id: "krittika", name: "Krittika", hi: "कृत्तिका", symbol: "Flame, razor", stars: 6,
      pts: [[30,30],[46,20],[58,32],[42,42],[70,46],[58,58]], lines: [[0,1,2,3,0],[2,4,5]], faint: [[84,22],[18,58]] },
    { id: "rohini", name: "Rohini", hi: "रोहिणी", symbol: "Cart", stars: 5,
      pts: [[6,14],[24,36],[40,58],[62,36],[84,12]], lines: [[0,1,2,3,4]], faint: [[50,16],[86,60]] },
    { id: "mrigashira", name: "Mrigashira", hi: "मृगशिरा", symbol: "Deer's head", stars: 3,
      pts: [[34,30],[64,20],[54,52]], lines: [[0,1,2,0]], faint: [[18,60],[84,50],[80,10]] },
    { id: "ardra", name: "Ardra", hi: "आर्द्रा", symbol: "Teardrop", stars: 1, kind: "single",
      pts: [[50,36]], lines: [], faint: [[22,20],[80,24],[30,62],[76,60]] },
    { id: "punarvasu", name: "Punarvasu", hi: "पुनर्वसु", symbol: "Quiver of arrows", stars: 4,
      pts: [[28,62],[32,38],[36,14],[60,12],[64,36],[70,60]], lines: [[0,1,2,3,4,5]], faint: [[88,30],[12,30]] },
    { id: "pushya", name: "Pushya", hi: "पुष्य", symbol: "Cow's udder, flower", stars: 3,
      pts: [[26,26],[50,44],[78,28],[48,66]], lines: [[0,1,2],[1,3]], faint: [[14,56],[88,60]] },
    { id: "ashlesha", name: "Ashlesha", hi: "आश्लेषा", symbol: "Coiled serpent", stars: 6,
      pts: [[16,28],[30,14],[46,22],[42,38],[26,40],[62,52],[86,58]], lines: [[0,1,2,3,4,0],[3,5,6]], faint: [[80,20]] },
    { id: "magha", name: "Magha", hi: "मघा", symbol: "Throne", stars: 6,
      pts: [[72,64],[68,44],[60,26],[46,18],[34,24],[36,38]], lines: [[0,1,2,3,4,5]], faint: [[16,56],[90,30]] },
    { id: "purva-phalguni", name: "Purva Phalguni", hi: "पूर्वाफाल्गुनी", symbol: "Front legs of a bed", stars: 2,
      pts: [[20,22],[20,54]], lines: [[0,1]], faint: [[80,22],[80,54]], frame: [[0,"f0"],["f0","f1"],["f1",1]] },
    { id: "uttara-phalguni", name: "Uttara Phalguni", hi: "उत्तराफाल्गुनी", symbol: "Back legs of a bed", stars: 2,
      pts: [[80,22],[80,54]], lines: [[0,1]], faint: [[20,22],[20,54]], frame: [[0,"f0"],["f0","f1"],["f1",1]] },
    { id: "hasta", name: "Hasta", hi: "हस्त", symbol: "Hand", stars: 5,
      pts: [[22,28],[58,14],[84,40],[48,56],[8,50]], lines: [[0,1,2,3,0],[0,4]], faint: [[86,64]] },
    { id: "chitra", name: "Chitra", hi: "चित्रा", symbol: "Pearl", stars: 1, kind: "single",
      pts: [[50,36]], lines: [], faint: [[18,30],[78,18],[66,62],[28,60]] },
    { id: "swati", name: "Swati", hi: "स्वाति", symbol: "Young sprout, coral", stars: 1, kind: "single",
      pts: [[50,36]], lines: [], faint: [[24,16],[84,36],[40,64],[14,46]] },
    { id: "vishakha", name: "Vishakha", hi: "विशाखा", symbol: "Triumphal arch", stars: 4,
      pts: [[12,62],[28,24],[72,24],[88,62]], lines: [[0,1,2,3]], faint: [[50,8],[50,52]] },
    { id: "anuradha", name: "Anuradha", hi: "अनुराधा", symbol: "Lotus", stars: 4,
      pts: [[64,10],[58,28],[54,46],[60,64]], lines: [[0,1,2,3]], faint: [[28,22],[84,44],[24,58]] },
    { id: "jyeshtha", name: "Jyeshtha", hi: "ज्येष्ठा", symbol: "Earring, umbrella", stars: 3,
      pts: [[24,24],[50,38],[74,52]], lines: [[0,1,2]], faint: [[80,16],[20,58]], bright: 1 },
    { id: "mula", name: "Mula", hi: "मूल", symbol: "Tied roots", stars: 9,
      pts: [[16,8],[18,24],[22,40],[32,54],[48,64],[64,64],[78,56],[82,42],[72,36]], lines: [[0,1,2,3,4,5,6,7,8]], faint: [[56,18]] },
    { id: "purva-ashadha", name: "Purva Ashadha", hi: "पूर्वाषाढ़ा", symbol: "Fan", stars: 2,
      pts: [[22,60],[44,22],[80,38]], lines: [[0,1,2]], faint: [[60,64],[86,10]] },
    { id: "uttara-ashadha", name: "Uttara Ashadha", hi: "उत्तराषाढ़ा", symbol: "Elephant's tusk", stars: 2,
      pts: [[14,14],[28,40],[52,58],[86,56]], lines: [[0,1,2,3]], faint: [[64,20],[90,28]] },
    { id: "shravana", name: "Shravana", hi: "श्रवण", symbol: "Ear, three footprints", stars: 3,
      pts: [[16,56],[50,38],[84,20]], lines: [[0,1,2]], faint: [[28,14],[76,60]], bright: 1 },
    { id: "dhanishta", name: "Dhanishta", hi: "धनिष्ठा", symbol: "Drum", stars: 4,
      pts: [[40,14],[62,22],[58,42],[36,36],[22,62]], lines: [[0,1,2,3,0],[3,4]], faint: [[84,56],[86,14]] },
    { id: "shatabhisha", name: "Shatabhisha", hi: "शतभिषा", symbol: "Empty circle, a hundred healers", stars: 1, kind: "single", ring: true,
      pts: [[50,36]], lines: [], faint: [] },
    { id: "purva-bhadrapada", name: "Purva Bhadrapada", hi: "पूर्वभाद्रपदा", symbol: "Front of a cot", stars: 2,
      pts: [[72,12],[72,62]], lines: [[0,1]], faint: [[28,12],[28,62]], frame: [[0,"f0"],["f0","f1"],["f1",1]] },
    { id: "uttara-bhadrapada", name: "Uttara Bhadrapada", hi: "उत्तरभाद्रपदा", symbol: "Back of a cot", stars: 2,
      pts: [[28,12],[28,62]], lines: [[0,1]], faint: [[72,12],[72,62]], frame: [[0,"f0"],["f0","f1"],["f1",1]] },
    { id: "revati", name: "Revati", hi: "रेवती", symbol: "Fish, drum", stars: 6,
      pts: [[8,42],[24,30],[42,34],[58,46],[74,48],[90,36]], lines: [[0,1,2,3,4,5]], faint: [[30,58],[66,18],[84,62]] }
  ];
  const BY_ID = Object.fromEntries(NAKSHATRAS.map(n => [n.id, n]));

  const f1 = v => Math.round(v * 10) / 10;
  const sun = (cx, cy, s, cls = "") =>
    `<g class="${cls}"><g transform="translate(${cx} ${cy}) scale(${s})"><circle r="26" fill="${SUN}"/><path d="M-10 0q5 5 10 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="-11" cy="9" r="3.6" fill="${BLUSH}" opacity=".35"/></g></g>`;
  const moon = (cx, cy, s, cls = "") =>
    `<g class="${cls}"><g transform="translate(${cx} ${cy}) scale(${s}) translate(-78 -62)"><path d="${CRES}" fill="${MOON}"/><path d="M63.6 64.4q3.7 3.7 7.4 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="66" cy="72" r="2.9" fill="${BLUSH}" opacity=".3"/></g></g>`;
  const glow = (t, id, cx, cy, r) =>
    `<defs><radialGradient id="${id}"><stop offset=".45" stop-color="${t.glow}" stop-opacity="${t.glowOp}"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient></defs><circle class="sc-halo" style="transform-origin:${cx}px ${cy}px" cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
  const sparkles = (t, pts) => pts.map(([x, y, s], i) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path class="sc-tw" style="animation-delay:${(i * .6).toFixed(1)}s" d="${STAR}" fill="${t.spark}"/></g>`).join("");
  const SDAY = [[44,46,.9],[276,40,1],[292,96,.7],[30,108,.7]];
  const SNIGHT = [[34,40,1],[70,22,.8],[262,30,1.1],[292,64,.8],[24,92,.7],[300,118,.9],[236,16,.7],[110,14,.6]];
  const FAINT = [[20,24],[58,12],[140,8],[200,14],[300,22],[306,140],[14,150],[96,188],[230,190],[150,180],[284,180],[12,80]];
  const faintSky = t => FAINT.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="${t.faint}" opacity="${t.faintOp}"/>`).join("");

  const CSS = `.sc-halo{animation:sc-breathe 6s ease-in-out infinite}
.sc-tw{transform-box:fill-box;transform-origin:center;animation:sc-tw 4s ease-in-out infinite}
.sc-apartL{animation:sc-apartL 8s ease-in-out infinite}.sc-apartR{animation:sc-apartR 8s ease-in-out infinite}
.sc-rip{opacity:0;transform-box:fill-box;transform-origin:center;animation:sc-rip 8s ease-out infinite}
.sc-sun{transform-box:fill-box;transform-origin:center;animation:sc-breathe2 6s ease-in-out infinite}
.sc-moon{transform-box:fill-box;transform-origin:center;animation:sc-float 7s ease-in-out infinite}
.sc-seg{stroke-dasharray:100;stroke-dashoffset:100;animation:sc-seg 10s linear infinite both}
.sc-dot{transform-box:fill-box;transform-origin:center;opacity:.22;animation:sc-dot 10s ease-out infinite both}
.sc-bridge{stroke-dasharray:100;stroke-dashoffset:100;animation:sc-bridge 10s linear infinite both}
.sc-pulse{transform-box:fill-box;transform-origin:center;animation:sc-pulse 4s ease-in-out infinite}
@keyframes sc-breathe{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.08);opacity:1}}
@keyframes sc-breathe2{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}
@keyframes sc-float{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-4deg)}}
@keyframes sc-tw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1)}}
@keyframes sc-apartL{0%,100%{transform:translateX(0)}40%,60%{transform:translateX(-18px)}}
@keyframes sc-apartR{0%,100%{transform:translateX(0)}40%,60%{transform:translateX(18px) translateY(-3px)}}
@keyframes sc-rip{0%,88%{opacity:0;transform:scale(1)}92%{opacity:.7;transform:scale(1.2)}100%{opacity:0;transform:scale(2.4)}}
@keyframes sc-seg{0%{stroke-dashoffset:100;opacity:.85}7%{stroke-dashoffset:0;opacity:.85}72%{stroke-dashoffset:0;opacity:.85}82%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes sc-dot{0%{opacity:.22;transform:scale(.6)}3%{opacity:1;transform:scale(1.5)}7%,72%{opacity:1;transform:scale(1)}82%,100%{opacity:.22;transform:scale(.6)}}
@keyframes sc-bridge{0%{stroke-dashoffset:100;opacity:.7}14%,62%{stroke-dashoffset:0;opacity:.7}72%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes sc-pulse{0%,100%{opacity:.5;transform:scale(.92)}50%{opacity:1;transform:scale(1.08)}}
@media (prefers-reduced-motion:reduce){.sc-root *{animation:none!important}.sc-root .sc-seg,.sc-root .sc-bridge{stroke-dashoffset:0}.sc-root .sc-dot{opacity:1}}`;
  const wrap = (inner, label, still) =>
    `<svg class="sc-root" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="100%" role="img" aria-label="${label}">${still ? "" : `<style>${CSS}</style>`}${inner}</svg>`;

  /* B · Together: the default hero (no partner yet, onboarding, waiting for a chart) */
  function together(theme = "day", opts = {}) {
    const t = T[theme], id = opts.id || "b" + theme, still = !!opts.still;
    const CY = 92, SX = 133.6, MX = 195.2, S = 2.2, p = "M40 150 Q160 206 280 150";
    const rip = still ? "" : [0, 1].map(i => `<circle class="sc-rip" style="animation-delay:${i * .25}s" cx="164" cy="92" r="30" fill="none" stroke="${t.acc}" stroke-width="1.5"/>`).join("");
    return wrap(sparkles(t, theme === "night" ? SNIGHT : SDAY) + glow(t, "g" + id, 160, CY, 96) + rip +
      `<path d="${p}" fill="none" stroke="${t.arc}" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="round" opacity="${t.arcOp}"/>` +
      sun(SX, CY, S, "sc-apartL") + moon(MX, CY, S, "sc-apartR"), opts.label || "The OrbitUs sun and moon, drifting apart and coming back together", still);
  }

  /* draw one nakshatra into a box; returns {svg, left, right} (left/right = bridge anchors) */
  function drawNak(n, t, bx, by, w, h, still) {
    const sx = w / 100, sy = h / 72, P = ([x, y]) => [f1(bx + x * sx), f1(by + y * sy)];
    const pts = n.pts.map(P), fpts = (n.faint || []).map(P);
    let out = "";
    // faint companions
    fpts.forEach(([x, y], i) => out += `<circle class="sc-tw" style="animation-delay:${(i * .7).toFixed(1)}s" cx="${x}" cy="${y}" r="1.6" fill="${t.faint}" opacity="${t.faintOp}"/>`);
    // bed / cot frames: dotted outline to the companion stars, so a 2-star nakshatra still reads as its symbol
    if (n.frame) {
      const g = k => typeof k === "string" ? fpts[+k.slice(1)] : pts[k];
      out += n.frame.map(([a, b]) => `<path d="M${g(a)[0]} ${g(a)[1]} L${g(b)[0]} ${g(b)[1]}" stroke="${t.faint}" stroke-width="1" stroke-dasharray="2 4" opacity="${t.faintOp}"/>`).join("");
    }
    if (n.kind === "single") {
      const [x, y] = pts[0];
      if (n.ring) {
        for (let i = 0; i < 12; i++) {
          const a = i * Math.PI / 6;
          out += `<circle class="sc-tw" style="animation-delay:${(i * .33).toFixed(2)}s" cx="${f1(x + 22 * Math.cos(a))}" cy="${f1(y + 22 * Math.sin(a))}" r="1.5" fill="${t.faint}" opacity="${t.faintOp}"/>`;
        }
      } else {
        out += `<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="${t.acc}" stroke-width="1" stroke-dasharray="1.5 4" stroke-linecap="round" opacity=".55"/>`;
      }
      out += `<circle class="${still ? "" : "sc-pulse"}" cx="${x}" cy="${y}" r="9" fill="${t.acc}" opacity=".22"/>`;
      out += `<g transform="translate(${x} ${y}) scale(1.3)"><path class="${still ? "" : "sc-pulse"}" d="${STAR}" fill="${t.acc}"/></g>`;
    } else {
      let k = 0; const lit = {};
      n.lines.forEach(ch => ch.slice(1).forEach((b, j) => {
        const a = ch[j], d = (k * .45).toFixed(2);
        out += `<path class="sc-seg" style="animation-delay:${d}s" d="M${pts[a][0]} ${pts[a][1]} L${pts[b][0]} ${pts[b][1]}" pathLength="100" stroke="${t.acc}" stroke-width="2" stroke-linecap="round"/>`;
        if (!(a in lit)) lit[a] = k * .45;
        if (!(b in lit)) lit[b] = (k + 1) * .45;
        k++;
      }));
      pts.forEach(([x, y], i) => {
        const r = i === n.bright ? 4.4 : 3.2;
        out += `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${t.acc}" opacity=".16"/><circle class="sc-dot" style="animation-delay:${(lit[i] || 0).toFixed(2)}s" cx="${x}" cy="${y}" r="${r}" fill="${t.acc}"/>`;
      });
    }
    const xs = pts.map(p => p[0]);
    const right = pts[xs.indexOf(Math.max(...xs))], left = pts[xs.indexOf(Math.min(...xs))];
    const nseg = n.lines.reduce((s, c) => s + c.length - 1, 0);
    if (n.kind === "single") return { svg: out, left: [left[0] - 16, left[1]], right: [right[0] + 16, right[1]], nseg };
    return { svg: out, left, right, nseg };
  }

  /* G · Our two nakshatras: both charts known. a, b = nakshatra ids (Moon nakshatra of each partner).
     If either is missing or unconfirmed, it falls back to B. */
  function nakshatras(a, b, theme = "day", opts = {}) {
    const A = BY_ID[a], B = BY_ID[b];
    if (!A || !B) return together(theme, opts);
    const t = T[theme], id = opts.id || `g${theme}`, still = !!opts.still;
    const L = drawNak(A, t, 18, 16, 104, 74, still), R = drawNak(B, t, 198, 16, 104, 74, still);
    const [x1, y1] = L.right, [x2, y2] = R.left, my = Math.min(y1, y2) - 30;
    const bd = (Math.max(L.nseg, R.nseg) * .45 + .4).toFixed(2);
    const bridge = `<path class="${still ? "" : "sc-bridge"}" style="animation-delay:${bd}s" d="M${x1} ${y1} Q${f1((x1 + x2) / 2)} ${f1(Math.max(my, 2))} ${x2} ${y2}" pathLength="100" fill="none" stroke="${t.acc}" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="${still ? "3 5" : "100"}" opacity=".7"/>`;
    const label = opts.label || `${A.name} and ${B.name}, your two nakshatras, joined above the sun and moon`;
    const nm = (n, x) => `<text x="${x}" y="104" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="600" font-size="10" letter-spacing="1.8" fill="${theme === "night" ? "#F6EDE0" : "#56566B"}" opacity=".85">${n.name.toUpperCase()}</text>`;
    const names = opts.names === false ? "" : nm(A, 70) + nm(B, 250);
    return wrap(faintSky(t) + glow(t, "g" + id, 160, 124, 74) + L.svg + R.svg + bridge + names +
      sun(136, 128, 1.7, "sc-sun") + moon(186, 128, 1.7, "sc-moon"), label, still);
  }

  /* one nakshatra on its own, for pickers and the Vedic lens (static) */
  function shape(id, theme = "day") {
    const n = BY_ID[id]; if (!n) return "";
    const r = drawNak(n, T[theme], 6, 6, 88, 60, true);
    return `<svg class="sc-root" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 72" width="100%" role="img" aria-label="${n.name}">${r.svg}</svg>`;
  }

  /* ---- Round 2: faces and poses ----
     Three expressions per character (closed smile, open smile, soft worry) plus "happy" eyes for celebrations.
     full=true draws both of the sun's eyes (when the moon is not covering its right side). */
  function sunF(cx, cy, s, face = "closed", full = true, cls = "", rot = 0) {
    const E = INK, eyes = { closed: x => `<path d="M${x - 4} -3q4 4 8 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      happy: x => `<path d="M${x - 4} -1q4 -5 8 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      open: x => `<circle cx="${x}" cy="-3" r="2.5" fill="${E}"/>`, worry: x => `<circle cx="${x}" cy="-2" r="2.4" fill="${E}"/>` };
    const xs = full ? [-9, 9] : [-10];
    let f = xs.map(x => eyes[face](x)).join("");
    if (face === "open" || face === "happy") f += `<path d="M${full ? -5 : -14} 8q5 ${face === "happy" ? 6 : 4} 10 0" stroke="${E}" stroke-width="2.4" fill="${face === "happy" ? E : "none"}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (face === "worry") f += (full ? `<path d="M-13 -9.5L-6 -11.5M13 -9.5L6 -11.5" stroke="${E}" stroke-width="2" stroke-linecap="round"/><path d="M-5 9q2.5 -2.5 5 0q2.5 2.5 5 0" stroke="${E}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
      : `<path d="M-14 -9.5L-7 -11.5" stroke="${E}" stroke-width="2" stroke-linecap="round"/>`);
    const bl = (full ? [-15, 15] : [-11]).map(x => `<circle cx="${x}" cy="${full ? 7 : 9}" r="3.6" fill="${BLUSH}" opacity=".35"/>`).join("");
    return `<g class="${cls}"><g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})"><circle r="26" fill="${SUN}"/>${f}${bl}</g></g>`;
  }
  function moonF(cx, cy, s, face = "closed", cls = "", rot = 0) {
    const E = INK; let f = "";
    if (face === "closed") f = `<path d="M63.6 64.4q3.7 3.7 7.4 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    if (face === "happy") f = `<path d="M63.6 64.4q3.7 -4.4 7.4 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M63.4 70.4q3.4 4.2 6.8 0" stroke="${E}" stroke-width="2.2" fill="${E}" stroke-linecap="round"/>`;
    if (face === "open") f = `<circle cx="67.4" cy="62.8" r="2.2" fill="${E}"/><path d="M63.6 69.6q3.3 3 6.6 0" stroke="${E}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    if (face === "worry") f = `<circle cx="67.4" cy="63.4" r="2.1" fill="${E}"/><path d="M63.6 57.6L69.8 56" stroke="${E}" stroke-width="1.9" stroke-linecap="round"/><path d="M63.4 70.6q1.8 -1.8 3.6 0q1.8 1.8 3.6 0" stroke="${E}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const by = face === "closed" ? 72 : 73.5, bx = face === "closed" ? 66 : 61.5;
    return `<g class="${cls}"><g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s}) translate(-78 -62)"><path d="${CRES}" fill="${MOON}"/>${f}<circle cx="${bx}" cy="${by}" r="2.9" fill="${BLUSH}" opacity=".3"/></g></g>`;
  }
  const orbit = (t, d = "M40 150 Q160 206 280 150") => `<path d="${d}" fill="none" stroke="${t.arc}" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="round" opacity="${t.arcOp}"/>`;
  const star = (x, y, s, fill, cls = "", delay = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="${cls}" style="animation-delay:${delay}s" d="${STAR}" fill="${fill}"/></g>`;

  const POSES = {
    together: { label: "The sun and moon together", hint: "Default, onboarding, no partner data yet" },
    celebrate: { label: "The sun and moon celebrating under falling stars", hint: "Orbit complete, milestones, linked" },
    cuddle: { label: "The moon resting its head on the sun", hint: "Partner joined, kind words, saved entry" },
    worried: { label: "The sun and moon looking a little worried under a cloud", hint: "Errors, low score, offline" },
    listening: { label: "The moon listening while the sun talks", hint: "Guru, practise, read aloud" },
    sleeping: { label: "The sun and moon asleep", hint: "Rest day, late night, quiet hours" },
    waving: { label: "The sun smiling beside an empty place for the moon", hint: "Invite partner, waiting for partner" },
    reading: { label: "The sun and moon reading together", hint: "Reading, journal, tarot" },
    apart: { label: "The sun and moon at opposite ends of their orbit", hint: "Missed day, gentle, not sad" },
    nakshatras: { label: "Your two nakshatras above the sun and moon", hint: "Both charts known" }
  };
  function pose(name, theme = "day", opts = {}) {
    const t = T[theme], id = opts.id || `p${name}${theme}`, still = opts.still !== false && opts.still !== undefined ? true : !!opts.still;
    const sk = theme === "night" ? SNIGHT : SDAY, lab = opts.label || (POSES[name] || {}).label || "";
    const A = c => still ? "" : c;
    let inner = "";
    switch (name) {
      case "together": return together(theme, opts);
      case "nakshatras": return nakshatras(opts.a || "rohini", opts.b || "hasta", theme, opts);
      case "celebrate": {
        const fall = [[60,30,1.2],[96,58,.8],[250,26,1.3],[282,70,.9],[128,20,.7],[204,16,.9],[38,92,.7],[300,112,.8],[160,8,.6]];
        inner = sparkles(t, sk) + glow(t, "g" + id, 160, 104, 100) +
          `<circle class="${A("sc-pulse")}" cx="160" cy="104" r="72" fill="none" stroke="${t.acc}" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round" opacity=".7"/>` +
          fall.map(([x, y, s], i) => star(x, y, s, i % 3 ? t.acc : t.spark, A("sc-tw"), (i * .35).toFixed(2))).join("") +
          orbit(t) + sunF(130, 104, 1.9, "happy", true, A("sc-sun"), -6) + moonF(198, 100, 1.9, "happy", A("sc-moon"), 8);
        break; }
      case "cuddle": {
        inner = sparkles(t, sk) + glow(t, "g" + id, 160, 100, 92) + orbit(t) +
          sunF(142, 100, 2.1, "closed", false, A("sc-sun"), 0) + moonF(186, 92, 2.0, "closed", A("sc-moon"), -18) +
          star(214, 44, 1.5, t.acc, A("sc-tw"), 0) + star(232, 60, .9, t.acc, A("sc-tw"), .8);
        break; }
      case "worried": {
        const cl = theme === "night" ? "#3A3A58" : "#E8E6EF", clo = theme === "night" ? .9 : 1;
        inner = glow(t, "g" + id, 160, 104, 86) + orbit(t) +
          sunF(124, 106, 1.8, "worry", true, "", 0) + moonF(204, 106, 1.8, "worry", "", 0) +
          `<g class="${A("sc-moon")}" opacity="${clo}"><path d="M118 54h84a16 16 0 0 0 -6 -30a22 22 0 0 0 -40 -6a18 18 0 0 0 -32 12a12 12 0 0 0 -6 24z" fill="${cl}"/></g>` +
          `<path d="M146 66l-3 8M160 68l-3 8M174 66l-3 8" stroke="${theme === "night" ? "#6B6B8C" : "#B9B6CC"}" stroke-width="2" stroke-linecap="round"/>`;
        break; }
      case "listening": {
        inner = sparkles(t, sk) + glow(t, "g" + id, 160, 104, 92) + orbit(t) +
          sunF(118, 108, 1.9, "open", true, A("sc-sun"), 6) + moonF(212, 104, 1.9, "closed", A("sc-moon"), -10) +
          [0, 1, 2].map(i => `<circle class="${A("sc-pulse")}" style="animation-delay:${i * .3}s" cx="${150 + i * 14}" cy="${58 - (i === 1 ? 6 : 0)}" r="4" fill="${t.acc}"/>`).join("");
        break; }
      case "sleeping": {
        const z = theme === "night" ? "#F6EDE0" : "#56566B";
        inner = sparkles(t, SNIGHT) + glow(t, "g" + id, 160, 112, 88) + orbit(t) +
          sunF(140, 112, 1.8, "closed", false, A("sc-sun"), 10) + moonF(190, 106, 1.8, "closed", A("sc-moon"), -6) +
          `<g fill="${z}" font-family="Fraunces, Georgia, serif" font-weight="600" opacity=".75"><text x="218" y="58" font-size="20">z</text><text x="234" y="40" font-size="15">z</text><text x="246" y="26" font-size="11">z</text></g>`;
        break; }
      case "waving": {
        inner = sparkles(t, sk) + glow(t, "g" + id, 130, 100, 86) + orbit(t) +
          sunF(130, 100, 2.1, "open", true, A("sc-sun"), -4) +
          `<g transform="translate(206 96) scale(2) translate(-78 -62)"><path d="${CRES}" fill="none" stroke="${t.acc}" stroke-width="1.1" stroke-dasharray="2 3" stroke-linecap="round" opacity=".9"/></g>` +
          `<circle class="${A("sc-pulse")}" cx="206" cy="96" r="5" fill="${t.acc}"/>`;
        break; }
      case "reading": {
        const pg = theme === "night" ? "#2A2A45" : "#FFFFFF", ln = theme === "night" ? "#5A5A7A" : "#D9D6E4", ed = theme === "night" ? "#F5AE4B" : "#26245E";
        inner = sparkles(t, sk) + glow(t, "g" + id, 160, 92, 90) +
          sunF(132, 84, 1.7, "closed", false, A("sc-sun"), 8) + moonF(184, 80, 1.7, "closed", A("sc-moon"), -8) +
          `<g transform="translate(160 150)"><path d="M0 -6C-20 -16 -46 -16 -66 -8V30C-46 22 -20 22 0 32Z" fill="${pg}" stroke="${ed}" stroke-width="2" stroke-linejoin="round"/><path d="M0 -6C20 -16 46 -16 66 -8V30C46 22 20 22 0 32Z" fill="${pg}" stroke="${ed}" stroke-width="2" stroke-linejoin="round"/>` +
          [0, 1, 2].map(i => `<path d="M-54 ${2 + i * 8}q22 -5 44 0M10 ${2 + i * 8}q22 -5 44 0" stroke="${ln}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join("") + `</g>`;
        break; }
      case "apart": {
        inner = sparkles(t, sk) + orbit(t, "M30 112 Q160 230 290 112") +
          glow(t, "g" + id, 64, 104, 54) + sunF(64, 104, 1.45, "closed", true, A("sc-sun"), 0) + moonF(258, 100, 1.45, "closed", A("sc-moon"), 0) +
          `<circle cx="160" cy="171" r="4" fill="${t.acc}"/>`;
        break; }
      default: return together(theme, opts);
    }
    return wrap(inner, lab, still);
  }
  /* MoodScale faces: the sun's five expressions, 1 (heavy) to 5 (beaming). Returns a small square SVG. */
  function mood(level, theme = "day", opts = {}) {
    const E = INK, sz = opts.size || 44, sel = !!opts.selected, t = T[theme];
    const eyes = { 1: `<circle cx="-8" cy="-2" r="2.4" fill="${E}"/><circle cx="8" cy="-2" r="2.4" fill="${E}"/><path d="M-13 -9.5L-6 -11.5M13 -9.5L6 -11.5" stroke="${E}" stroke-width="2" stroke-linecap="round"/>`,
      2: `<circle cx="-8" cy="-3" r="2.4" fill="${E}"/><circle cx="8" cy="-3" r="2.4" fill="${E}"/>`,
      3: `<path d="M-12 -3q4 4 8 0M4 -3q4 4 8 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      4: `<circle cx="-8" cy="-3" r="2.4" fill="${E}"/><circle cx="8" cy="-3" r="2.4" fill="${E}"/>`,
      5: `<path d="M-12 -1q4 -5 8 0M4 -1q4 -5 8 0" stroke="${E}" stroke-width="2.6" fill="none" stroke-linecap="round"/>` };
    const mouth = { 1: `<path d="M-6 11q6 -5 12 0" stroke="${E}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      2: `<path d="M-5 9h10" stroke="${E}" stroke-width="2.4" stroke-linecap="round"/>`,
      3: `<path d="M-4 8q4 2.5 8 0" stroke="${E}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      4: `<path d="M-6 7q6 5 12 0" stroke="${E}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
      5: `<path d="M-7 6q7 8 14 0z" stroke="${E}" stroke-width="2.2" fill="${E}" stroke-linejoin="round"/>` };
    const fill = ["", "#E4A08E", "#E88A6E", "#E2774F", "#DD6A47", SUN][level];
    const ring = sel ? `<circle r="31" fill="none" stroke="${t.acc}" stroke-width="3"/>` : "";
    const lbl = opts.label || ["", "Heavy", "Low", "Okay", "Good", "Glowing"][level];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34 -34 68 68" width="${sz}" height="${sz}" role="img" aria-label="${lbl}">${ring}<circle r="26" fill="${fill}"/>${eyes[level]}${mouth[level]}${level >= 3 ? `<circle cx="-15" cy="7" r="3.6" fill="${BLUSH}" opacity=".35"/><circle cx="15" cy="7" r="3.6" fill="${BLUSH}" opacity=".35"/>` : ""}</svg>`;
  }
  const api = { NAKSHATRAS, POSES, together, nakshatras, shape, pose, mood, CSS };
  if (typeof module !== "undefined") module.exports = api; else root.SuryaChandra = api;
})(this);
