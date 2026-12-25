// Icon families (v2.2): the kit behind the large from-scratch icon catalogue (families*.js).
// A family is one drawing with parts that switch on and off. Each distinct subject (a naive B cell, a plasma cell,
// IgG, IgM…) is registered as its own icon; recolours and label variants of that subject share its `subject` id,
// so search can show one tile per subject with the variants behind it.
// The look is the house style of the user's SHMtrace figures (style review with Gemini Neon and Astra 6.3, 2026-12-24):
// matte, flat fills; a fine outline (~1 unit in a 100-unit icon) only ~20% darker than the fill; no glossy highlights
// on cells or proteins, only one faint shade band along the lower right; no badges or halos baked into the biology;
// rounded joins; no gradients, filters, masks or clip paths, so every part stays recolourable and exports as
// editable PowerPoint shapes. Every icon is built from named parts (<g data-part>). Loaded after iconfinish.js, so
// the older shading pass does not apply. All style numbers live in FAMILY_STYLE so the catalogue retunes at once.
(() => {
  const K = globalThis.RefinedKit;
  if (!K) return;
  const { f, line, tone, rng, hash, path, circ, ell, stroke, flat, dot, part, G, smooth, wob, body, speckle } = K;
  const L = (c, k) => Color.mix(c, '#ffffff', k), D = (c, k) => Color.mix(c, '#000000', k);

  const STYLE = {
    outline: 0.4,      // outline = a darker, slightly more saturated relative of the fill (Astra 6.3 sample rules)
    strokeScale: 1,    // contour ~1.2 on a ~100 box (≈1.45 on 120); interior marks stay finer
    shade: 0.13,       // one darker plane along the lower-right rim inside bodies (matte, no highlight)
    shadeOff: 2.6,
    nucleus: '#6f7fd6', // nucleus hue the cell colour is blended with (soft blue-violet)
    nucMix: 0.68,
    granule: 0.3,      // granule darkness against the cytoplasm
  };
  globalThis.FAMILY_STYLE = STYLE;

  // ---------- Registration ----------
  const subjects = new Map(); // subject id → [icon ids]
  // subject(name, cat, tags, colour, [w, h], draw(c, r, opt), variants = [{ name, tags, color, opt }])
  // The base icon and its variants share one seeded shape (the variant only changes colours, labels or small parts).
  function subject(name, cat, tags, color, vb, draw, variants = [], o = {}) {
    const seed = hash(name);
    const mk = (nm, tg, col, opt) => {
      const zoom = (svg) => (o.zoom ? G(svg, `translate(${f(vb[0] / 2)} ${f(vb[1] / 2)}) scale(${o.zoom}) translate(${f(-vb[0] / 2)} ${f(-vb[1] / 2)})`) : svg);
      const ic = K.add(nm, cat, `${tags} ${tg || ''} family`, col, vb, (c) => finish(zoom(draw(c, rng(seed), opt || {}))));
      ic.draw = (c) => finish(zoom(draw(c || col, rng(seed), opt || {})));
      // Its own library group ("Catalogue · …"), apart from the older Refined set it sits beside.
      ic.refined = false; ic.family = true; ic.cat = ic.cat.replace(/^Refined · /, 'Catalogue · '); ic.tags = ic.tags.replace(/ refined$/, ' catalogue');
      return ic;
    };
    const base = mk(name, '', color, {});
    base.subject = base.id;
    const ids = [base.id];
    for (const v of variants) {
      const ic = mk(v.name, v.tags, v.color || color, v.opt);
      ic.subject = base.id; ic.variant = v.label || v.name;
      ids.push(ic.id);
    }
    subjects.set(base.id, ids);
    return base;
  }
  // Colour variants of a subject: [['green', '#…'], …] → variant list.
  const recolours = (name, list) => list.map(([label, col]) => ({ name: `${name} (${label})`, label, color: col, tags: label }));

  // ---------- Shared parts ----------
  // Matte body: the outline shape in a slightly deeper tone, then the fill offset up-left without an outline, leaving a
  // faint shade band along the lower right (no white highlight).
  const hiBody = (pts, c, o = {}) => {
    const [cx, cy] = K.centroid(pts), k = o.k ?? 0.94, off = o.off ?? STYLE.shadeOff;
    return path(smooth(pts), D(c, STYLE.shade), { stroke: line(c) }) + flat(smooth(K.scalePts(pts, k, cx, cy, -off * 0.6, -off * 0.6)), c);
  };
  const nucColour = (c) => D(Color.mix(c, STYLE.nucleus, STYLE.nucMix), 0.1);
  // Final pass over a family icon: thinner strokes, and outlines recomputed from their own fill (about 20% darker).
  const outlineOf = (fill) => {
    const [r, g, b] = Color.hexToRgb(fill), lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const k = lum > 0.86 ? STYLE.outline * 0.9 : STYLE.outline, d = Color.hexToRgb(D(fill, k)), m = (d[0] + d[1] + d[2]) / 3;
    const sat = d.map((v) => Math.max(0, Math.min(255, Math.round(m + (v - m) * 1.25))));
    return lum > 0.93 ? Color.mix(fill, '#5f7487', 0.5) : '#' + sat.map((v) => v.toString(16).padStart(2, '0')).join('');
  };
  function finish(svg) {
    return svg
      .replace(/fill="(#[0-9a-fA-F]{6})" stroke="(#[0-9a-fA-F]{6})"/g, (m, fl) => `fill="${fl}" stroke="${outlineOf(fl)}"`)
      .replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${f(+w * STYLE.strokeScale)}"`);
  }

  // Nucleus shapes, all centred on (cx, cy) with size s.
  function nucleus(type, cx, cy, s, r, c = STYLE.nucleus) {
    const dark = D(c, 0.16);
    const o = { off: 1.2 };
    switch (type) {
      case 'kidney': return hiBody(wob(cx, cy, s, s * 0.72, r, { amp: 0.03, mod: (a) => (Math.cos(a - 4.4) > 0.75 ? -0.38 * (Math.cos(a - 4.4) - 0.75) * 4 : 0) }), c, o);
      case 'bilobed': return hiBody(wob(cx - s * 0.48, cy, s * 0.52, s * 0.6, r, { amp: 0.04 }), c, o) + hiBody(wob(cx + s * 0.48, cy, s * 0.52, s * 0.6, r, { amp: 0.04 }), c, o)
        + stroke(`M${f(cx - s * 0.1)} ${f(cy)} H${f(cx + s * 0.1)}`, line(c), 2.2);
      case 'multilobed': {
        let s1 = '', pts = [];
        for (let k = 0; k < 4; k++) { const a = -2.3 + k * 1.2; pts.push([cx + Math.cos(a) * s * 0.62, cy + Math.sin(a) * s * 0.5]); }
        s1 += stroke(smooth(pts, false), line(c), s * 0.32) + stroke(smooth(pts, false), c, s * 0.22);
        pts.forEach(([x, y]) => { s1 += hiBody(wob(x, y, s * 0.34, s * 0.3, r, { amp: 0.04 }), c, o); });
        return s1;
      }
      case 'eccentric': { // plasma-cell nucleus: chromatin clumps around the rim ("clock face")
        let s1 = hiBody(wob(cx, cy, s, s * 0.94, r, { amp: 0.015 }), c, o);
        for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3, x = cx + Math.cos(a) * s * 0.72, y = cy + Math.sin(a) * s * 0.7; s1 += ell(x, y, s * 0.2, s * 0.12, dark, { stroke: 'none', w: 0, rot: (a * 180) / Math.PI + 90 }); }
        return s1 + ell(cx, cy, s * 0.16, s * 0.13, dark, { stroke: 'none', w: 0 });
      }
      case 'condensed': return hiBody(wob(cx, cy, s * 0.7, s * 0.66, r, { amp: 0.03 }), D(c, 0.2), o);
      case 'fragmented': {
        let s1 = '';
        for (let k = 0; k < 5; k++) { const a = k * 1.25 + r(); s1 += hiBody(wob(cx + Math.cos(a) * s * 0.55, cy + Math.sin(a) * s * 0.5, s * 0.28, s * 0.26, r, { amp: 0.05 }), D(c, 0.15), o); }
        return s1;
      }
      case 'mitotic': { // chromosomes on a metaphase plate with spindle
        let s1 = stroke(`M${f(cx - s * 1.1)} ${f(cy)} L${f(cx)} ${f(cy - s * 0.9)} L${f(cx + s * 1.1)} ${f(cy)} L${f(cx)} ${f(cy + s * 0.9)} Z`, '#9fb6c9', 0.7, { op: 0.8 });
        for (let k = 0; k < 6; k++) { const y = cy - s * 0.6 + k * s * 0.24; s1 += stroke(`M${f(cx - 2.2)} ${f(y - 2)} L${f(cx + 2.2)} ${f(y + 2)} M${f(cx + 2.2)} ${f(y - 2)} L${f(cx - 2.2)} ${f(y + 2)}`, c, 2.4); }
        return s1;
      }
      case 'none': return '';
      default: { // euchromatic nucleus: a few soft heterochromatin patches and one nucleolus
        let s1 = hiBody(wob(cx, cy, s, s * 0.94, r, { amp: 0.015 }), c, o);
        for (let k = 0; k < 5; k++) { const a = r() * 6.3, d = 0.35 + r() * 0.4; s1 += ell(cx + Math.cos(a) * s * d, cy + Math.sin(a) * s * d, s * (0.1 + r() * 0.07), s * (0.07 + r() * 0.05), D(c, 0.12), { stroke: 'none', w: 0, rot: r() * 180 }); }
        return s1 + circ(cx + s * 0.2, cy - s * 0.15, s * 0.16, D(c, 0.22), { stroke: 'none', w: 0 });
      }
    }
  }

  // Ig domain (rounded bean) at (x, y), rotated by rot degrees.
  const domain = (x, y, rx, ry, c, rot = 0) => ell(x, y, rx, ry, c, { rot });

  // Antibody built from Ig domains. Drawn upright (Fc down) in a ~40 × 52 box centred on the hinge, then placed.
  // o: heavy, light colours; kind 'igg' | 'igg3' | 'ige' | 'igm' | 'hcab' | 'fab' | 'fab2' | 'fc' | 'scfv' | 'vhh';
  // label (colour of a tag at the Fc end), drug (payload colour), knob (bispecific: second arm colours).
  function antibody(x, y, sc, rot, o = {}) {
    const H = o.heavy || '#5b7fc7', Lc = o.light || L(H, 0.5), H2 = o.heavy2 || H, L2 = o.light2 || Lc;
    const dr = 5.2, kind = o.kind || 'igg';
    let s = '';
    const arm = (side, h, l, n = 2, noLight = false) => { // CH1 then VH out along the arm, light chain (CL, VL) outside
      const ux = side * 0.6, uy = -0.8, nx = side * 0.8, ny = 0.6, deg = (Math.atan2(uy, ux) * 180) / Math.PI;
      let a = '';
      for (let k = 0; k < n; k++) {
        const d = 7 + k * 10.5, px = ux * d, py = -3 + uy * d;
        a += domain(px, py, dr, dr * 0.74, k === n - 1 ? h : L(h, 0.1), deg);
        if (!noLight) a += domain(px + nx * 9.4, py + ny * 9.4, dr * 0.92, dr * 0.68, k === n - 1 ? l : L(l, 0.1), deg);
      }
      return a;
    };
    const fcStem = (n = 2, hinge = 4) => {
      let a = hinge ? stroke(`M-2.4 -4 V${f(hinge)} M2.4 -4 V${f(hinge)}`, line(H), 1.6) : '';
      for (let k = 0; k < n; k++) { const py = hinge + 3.6 + k * 9.4; a += domain(-4.5, py, dr * 0.74, dr * 0.95, H, 0) + domain(4.5, py, dr * 0.74, dr * 0.95, H2, 0); }
      return a;
    };
    if (kind === 'fab') s += arm(1, H, Lc);
    else if (kind === 'scfv') s += domain(0, 0, dr, dr * 0.72, H, 30) + stroke('M4 -3 q6 -6 10 -1', line(H), 1.2) + domain(13, 2, dr * 0.9, dr * 0.66, Lc, 30);
    else if (kind === 'vhh') s += domain(0, 0, dr * 1.1, dr * 0.8, H, 20);
    else if (kind === 'fc') s += fcStem(2, 0);
    else {
      const noL = kind === 'hcab';
      const nArm = noL ? 1 : 2;
      s += arm(-1, H, Lc, nArm, noL) + arm(1, H2, L2, nArm, noL);
      if (kind !== 'fab2') s += fcStem(kind === 'ige' || kind === 'igm' ? 3 : 2, kind === 'igg3' ? 11 : kind === 'ige' || kind === 'igm' ? 1 : 4);
      else s += stroke('M-2.6 -3 V4 M2.6 -3 V4', line(H), 1.5);
    }
    if (o.label) s += circ(0, kind === 'igg3' ? 36 : 28, 3.6, o.label, { w: 0.8 }) + dot(-1, 27, 1.1, '#ffffff', 0.7);
    if (o.drug) s += [[-9, 14], [9, 14]].map(([px, py]) => stroke(`M${px > 0 ? 5 : -5} 12 L${px} ${py}`, '#7a8691', 0.9) + K.rect(px - 2.6, py - 2.6, 5.2, 5.2, 1.4, o.drug, { w: 0.8 })).join('');
    return G(s, `translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f(sc)})`);
  }

  // Small Y-shaped antibody for cell surfaces and secreted clouds: stem at (x, y) pointing inward, arms outward.
  function simpleY(x, y, deg, c, lc, sc = 1) {
    const seg = (d, col, w) => stroke(d, line(col), w + 1.3) + stroke(d, col, w);
    const sy = seg('M0 0 V-5.5', c, 2.1) + seg('M0 -5.5 L-3.6 -10', c, 2.1) + seg('M0 -5.5 L3.6 -10', c, 2.1) + seg('M-1.9 -7 L-5.2 -10.8', lc, 1.5) + seg('M1.9 -7 L5.2 -10.8', lc, 1.5);
    return G(sy, `translate(${f(x)} ${f(y)}) rotate(${f(deg)}) scale(${f(sc)})`);
  }
  // Surface markers placed around a cell outline: kind 'ab' (BCR), 'tcr', 'lollipop', 'spike', 'villus', 'mhc'.
  function surface(kind, cx, cy, R, n, r, o = {}) {
    let s = '';
    const c = o.color || '#4d6fb3';
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + (o.phase ?? 0.35) + (r() - 0.5) * 0.12, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, deg = (a * 180) / Math.PI + 90;
      if (kind === 'ab') s += simpleY(x, y, deg, c, o.light || L(c, 0.45), o.sc ?? 1);
      else if (kind === 'tcr') s += G(K.rect(-2.6, -8, 2.4, 8, 1.2, c, { w: 0.6 }) + K.rect(0.2, -8, 2.4, 8, 1.2, L(c, 0.35), { w: 0.6 }), `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);
      else if (kind === 'lollipop') s += G(stroke('M0 0 V-5', line(c), 1.1) + circ(0, -6.8, 2.4, c, { w: 0.6 }), `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);
      else if (kind === 'spike') s += G(path('M-1.8 0 L0 -6.5 L1.8 0 Z', c, { w: 0.6 }), `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);
      else if (kind === 'villus') s += G(K.rect(-1.6, -6, 3.2, 7, 1.6, o.body || c, { w: 0.6 }), `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);
      else if (kind === 'mhc') s += G(K.rect(-3.4, -7, 3, 7, 1.2, c, { w: 0.6 }) + K.rect(0.4, -7, 3, 7, 1.2, L(c, 0.3), { w: 0.6 }) + circ(0, -8, 1.8, o.peptide || '#e3664f', { w: 0.5 }), `translate(${f(x)} ${f(y)}) rotate(${f(deg)})`);
    }
    return s;
  }

  // Generic cell: o = { cx, cy, rx, ry, shape, color, nuc, nucC, nucS, nucX, nucY, granules, granC, granR, er, mito,
  // vesicles, surf, surfN, surfC, surfLight, dendrites, ruffle, halo, pseudopods, rot }.
  function cell(c, r, o = {}) {
    const cx = o.cx ?? 50, cy = o.cy ?? 50, rx = o.rx ?? 30, ry = o.ry ?? rx * 0.94;
    let back = '', cyto = '', inner = '', surf = '';
    const shape = o.shape || 'round';
    let mod;
    if (shape === 'ruffled') { const p = [r() * 6.3, r() * 6.3, r() * 6.3]; mod = (a) => p.reduce((t, q) => t + 0.07 * Math.max(0, Math.cos(a - q)) ** 14, 0); }
    if (shape === 'amoeboid') mod = (a) => 0.16 * Math.max(0, Math.sin(2 * a + 0.6)) ** 3 + 0.1 * Math.max(0, Math.sin(3 * a + 2)) ** 4;
    if (shape === 'spindle') mod = (a) => 0.55 * Math.cos(a) ** 8 - 0.12;
    if (shape === 'flat') mod = (a) => 0.04 * Math.sin(5 * a);
    if (o.dendrites) { // long branched processes drawn behind the body
      const n = o.dendrites;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + r() * 0.5, len = rx * (0.75 + r() * 0.5), bend = (r() - 0.5) * 0.6;
        const p1 = [cx + Math.cos(a) * rx * 0.6, cy + Math.sin(a) * ry * 0.6], p2 = [cx + Math.cos(a + bend) * (rx + len * 0.55), cy + Math.sin(a + bend) * (ry + len * 0.55)], p3 = [cx + Math.cos(a + bend * 1.8) * (rx + len), cy + Math.sin(a + bend * 1.8) * (ry + len)];
        back += path(smooth(K.taper([p1, p2, p3], o.dw ?? 9, 1.2).slice(1, -2).split(' L').map((q) => q.trim().split(' ').map(Number))), c);
      }
    }
    const pts = wob(cx, cy, rx, ry, r, { amp: o.amp ?? (shape === 'round' ? 0.02 : 0.05), mod, rot: o.rot || 0, n: 40 });
    cyto += hiBody(pts, c);
        const nx = cx + (o.nucX ?? 0), ny = cy + (o.nucY ?? 0), ns = (o.nucS ?? 0.58) * Math.min(rx, ry);
    if (o.golgi) { // pale perinuclear Golgi zone (hof) on the side of the nucleus facing the cell centre
      const a = Math.atan2(cy - ny, cx - nx), gx = nx + Math.cos(a) * ns * 1.05, gy = ny + Math.sin(a) * ns * 1.05;
      inner += ell(gx, gy, ns * 0.62, ns * 0.42, L(c, 0.42), { stroke: 'none', w: 0, rot: (a * 180) / Math.PI + 90 });
      for (let k = 0; k < 3; k++) inner += stroke(`M${f(gx - ns * 0.3)} ${f(gy - ns * 0.18 + k * ns * 0.18)} q${f(ns * 0.3)} ${f(-ns * 0.08)} ${f(ns * 0.6)} 0`, D(c, 0.1), 0.8, { op: 0.8 });
    }
    if (o.er) for (let k = 0; k < o.er; k++) { // lamellar rough ER: arcs concentric around the nucleus, facing the far pole
      const R0 = ns * (1.35 + k * 0.28), a0 = Math.atan2(cy - ny, cx - nx) || Math.PI * 0.8, span = 1.1 - k * 0.08;
      const p0 = [nx + Math.cos(a0 - span) * R0, ny + Math.sin(a0 - span) * R0], p1 = [nx + Math.cos(a0 + span) * R0, ny + Math.sin(a0 + span) * R0];
      inner += stroke(`M${f(p0[0])} ${f(p0[1])} A${f(R0)} ${f(R0)} 0 0 1 ${f(p1[0])} ${f(p1[1])}`, D(c, 0.18), 1.1, { op: 0.9 });
      for (let j = 1; j < 6; j++) { const a = a0 - span + (2 * span * j) / 6; inner += dot(nx + Math.cos(a) * (R0 + 1.1), ny + Math.sin(a) * (R0 + 1.1), 0.55, D(c, 0.28)); }
    }
    if (o.mito) for (let k = 0; k < o.mito; k++) {
      const a = r() * 6.3, d = 0.45 + r() * 0.3, mx = cx + Math.cos(a) * rx * d, my = cy + Math.sin(a) * ry * d;
      inner += ell(mx, my, 4, 2.2, '#e9a07a', { rot: r() * 180, w: 0.6 }) + stroke(`M${f(mx - 2.5)} ${f(my)} h5`, '#c26d4e', 0.6);
    }
    if (o.granules) inner += speckle(cx, cy, rx * 0.85, ry * 0.85, o.granules, o.granC || D(c, STYLE.granule), r, { min: o.granR ?? 1, max: (o.granR ?? 1) * 1.8, op: 0.9 });
    if (o.vesicles) for (let k = 0; k < o.vesicles; k++) { const a = r() * 6.3, d = 0.4 + r() * 0.42; inner += circ(cx + Math.cos(a) * rx * d, cy + Math.sin(a) * ry * d, 1.8 + r() * 1.2, o.vesC || L(c, 0.55), { w: 0.6 }); }
    if (!o.er && !o.mito && !o.granules && !o.vesicles && o.plain !== true && (o.nuc || 'round') !== 'none') { // quiet default cytoplasm: two mitochondria and a few vesicles
      for (let k = 0; k < 2; k++) { const a = r() * 6.3, mx = cx + Math.cos(a) * rx * 0.78, my = cy + Math.sin(a) * ry * 0.78; inner += ell(mx, my, rx * 0.11, rx * 0.06, L('#e9a07a', 0.15), { rot: (a * 180) / Math.PI + 90, w: 0.6 }); }
      for (let k = 0; k < 3; k++) { const a = r() * 6.3; inner += circ(cx + Math.cos(a) * rx * 0.8, cy + Math.sin(a) * ry * 0.8, rx * 0.04, L(c, 0.5), { w: 0.5 }); }
    }
    const nuc = nucleus(o.nuc || 'round', nx, ny, ns, r, o.nucC || nucColour(c));
    if (o.surf) surf = surface(o.surf, cx, cy, Math.min(rx, ry) * (o.surfR ?? 0.98), o.surfN ?? 8, r, { color: o.surfC, light: o.surfLight, body: c, sc: o.surfSc });
    return part('processes', back || '') + part('membrane', cyto) + part('organelles', inner) + part('nucleus', nuc) + (surf ? part('surface', surf) : '') + (o.extra ? part('details', o.extra) : '');
  }

  // Small pictograms used as badges on a cell (dividing, dying, infected…).
  const badge = {
    plus: (x, y, c = '#d9534f') => circ(x, y, 6.5, c, { w: 0.8 }) + stroke(`M${x - 3.4} ${y} h6.8 M${x} ${y - 3.4} v6.8`, '#fff', 1.8),
    arrowUp: (x, y, c = '#4b9a5b') => circ(x, y, 6.5, c, { w: 0.8 }) + stroke(`M${x} ${y + 3.4} V${y - 3} M${x - 2.8} ${y - 0.4} L${x} ${y - 3.4} L${x + 2.8} ${y - 0.4}`, '#fff', 1.6),
    cross: (x, y, c = '#6f7880') => circ(x, y, 6.5, c, { w: 0.8 }) + stroke(`M${x - 2.8} ${y - 2.8} l5.6 5.6 M${x + 2.8} ${y - 2.8} l-5.6 5.6`, '#fff', 1.6),
  };

  // ---------- Reference drawings (the chosen house style) ----------
  // applyRefs({ name: svgBody }) swaps a subject's drawing (and its variants') for a hand-tuned 120×120 reference.
  // Recolouring rotates every colour whose hue sits near the drawing's main hue, keeping its lightness and saturation.
  const hsl = (h) => { const [r, g, b] = Color.hexToRgb(h).map((v) => v / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l]; const s1 = d / (1 - Math.abs(2 * l - 1)); let hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(hh * 60 + 360) % 360, s1, l]; };
  const hex = (h, s1, l) => { const c1 = (1 - Math.abs(2 * l - 1)) * s1, x = c1 * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c1 / 2;
    const [r, g, b] = h < 60 ? [c1, x, 0] : h < 120 ? [x, c1, 0] : h < 180 ? [0, c1, x] : h < 240 ? [0, x, c1] : h < 300 ? [x, 0, c1] : [c1, 0, x];
    return '#' + [r, g, b].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join(''); };
  const hueGap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
  function mainHue(svg) {
    const bins = new Map();
    for (const [, h] of svg.matchAll(/fill="(#[0-9a-fA-F]{6})"/g)) { const [hh, s1] = hsl(h); if (s1 < 0.15) continue; const k = Math.round(hh / 20); bins.set(k, (bins.get(k) || 0) + 1); }
    let best = null, n = 0; for (const [k, v] of bins) if (v > n) { best = k; n = v; } return best == null ? null : best * 20;
  }
  function recolourRef(svg, from, to) {
    if (!to || to.toLowerCase() === from.toLowerCase()) return svg;
    const h0 = mainHue(svg); if (h0 == null) return svg;
    const [ht, st] = hsl(to), [hf, sf] = hsl(from), dh = ht - hf, ds = sf > 0.05 ? st / sf : 1;
    const kept = []; // nucleus and chromatin keep their own colours, like the generated cells
    svg = svg.replace(/<g data-part="[^"]*(nucle|chromatin)[^"]*"/g, (m) => m + ' data-keep="1"');
    let out = '', i = 0;
    for (;;) {
      const st = svg.indexOf('data-keep="1"', i); if (st < 0) { out += svg.slice(i); break; }
      const gs = svg.lastIndexOf('<g', st); let j = st, depth = 1;
      while (depth) { const o = svg.indexOf('<g', j), c = svg.indexOf('</g>', j); if (c < 0) { j = svg.length; break; } if (o >= 0 && o < c) { depth++; j = o + 2; } else { depth--; j = c + 4; } }
      out += svg.slice(i, gs) + `@@KEEP${kept.length}@@`; kept.push(svg.slice(gs, j).split(' data-keep="1"').join('')); i = j;
    }
    svg = out;
    return svg.replace(/#[0-9a-fA-F]{6}\b/g, (h) => { const [hh, s1, l] = hsl(h); if (s1 < 0.12 || hueGap(hh, h0) > 40) return h; return hex((hh + dh + 360) % 360, Math.min(1, s1 * ds), l); }).replace(/@@KEEP(\d+)@@/g, (m, k) => kept[+k]);
  }
  const NO_RECOLOUR = /mouse|tube|centrifuge|arabidopsis|heart/i; // natural or product colours: one version only
  function applyRefs(refs) {
    for (const [name, body] of Object.entries(refs)) {
      const base = ICONS.find((i) => i.family && i.name === name && i.subject === i.id); if (!base) continue;
      if (NO_RECOLOUR.test(name)) { // drop that subject's colour variants
        for (let k = ICONS.length - 1; k >= 0; k--) { const ic = ICONS[k]; if (ic.subject === base.id && ic !== base) { ICONS.splice(k, 1); delete ICON_MAP[ic.id]; } }
        subjects.set(base.id, [base.id]);
      }
      for (const ic of ICONS.filter((i) => i.subject === base.id)) {
        const col = ic.color; ic.vb = [120, 120]; ic.reference = 'astra';
        ic.draw = (c) => recolourRef(body, base.color, ic === base ? (c || col) : (c && c !== col ? c : col));
      }
    }
  }

  // applyFit({ name: [k, dx, dy] }): frame a generated subject (and its variants) in a 120 box (scripts/build-familyfit.js).
  function applyFit(fit) {
    for (const [name, [k, dx, dy]] of Object.entries(fit)) {
      const base = ICONS.find((i) => i.family && i.name === name && i.subject === i.id && !i.reference); if (!base) continue;
      for (const ic of ICONS.filter((i) => i.subject === base.id)) {
        const draw = ic.rawDraw || ic.draw; ic.rawDraw = draw; ic.vb = [120, 120]; ic.framed = true;
        ic.draw = (c) => `<g transform="translate(${dx} ${dy}) scale(${k})">${draw(c)}</g>`;
      }
    }
  }

  globalThis.FamilyKit = { applyFit, applyRefs, recolourRef, STYLE, finish, nucColour, simpleY, subject, recolours, subjects, cell, nucleus, surface, antibody, domain, hiBody, badge, L, D };
})();
