// Catalogue subjects redrawn from the Astra 6.3 reference drawings (src/familyref.js), the chosen house style.
// Related cells reuse a reference's anatomy, recoloured to their own colour, with parts dropped or added to show
// what sets them apart (surface receptors, granules, lipid droplets, antigen, a larger activated body).
(() => {
  const FK = globalThis.FamilyKit, REF = globalThis.FAMILY_REF;
  if (!FK || !REF || !FK.recolourRef) return;
  const f = (n) => Math.round(n * 100) / 100;
  const D = (c, k) => Color.mix(c, '#000000', k), L = (c, k) => Color.mix(c, '#ffffff', k);
  const REF_COL = {}; // the colour each reference was drawn in (its subject's catalogue colour)
  for (const name of Object.keys(REF)) { const ic = ICONS.find((i) => i.family && i.name === name && i.subject === i.id); if (ic) REF_COL[name] = ic.color; }

  // Remove a <g data-part="…"> group (and everything nested in it).
  function drop(svg, part) {
    const start = svg.indexOf(`<g data-part="${part}"`); if (start < 0) return svg;
    let i = start + 2, depth = 1;
    while (depth && i < svg.length) { const o = svg.indexOf('<g', i), c = svg.indexOf('</g>', i); if (c < 0) break; if (o >= 0 && o < c) { depth++; i = o + 2; } else { depth--; i = c + 4; } }
    return svg.slice(0, start) + svg.slice(i);
  }
  const g = (part, s) => `<g data-part="${part}">${s}</g>`;
  const ring = (n, R, fn, a0 = -1.5) => Array.from({ length: n }, (_, k) => { const a = a0 + (k / n) * Math.PI * 2; return fn(60 + Math.cos(a) * R, 60 + Math.sin(a) * R, (a * 180) / Math.PI + 90, k); }).join('');
  // Surface receptors in the reference style (stroke tone of the receptor colour, 1–2.4 px), stem at (x, y) pointing out.
  const tcr = (c) => (x, y, rot) => `<g transform="rotate(${f(rot)} ${f(x)} ${f(y)})"><path d="M${f(x - 1.6)} ${f(y)}V${f(y - 6)}M${f(x + 1.6)} ${f(y)}V${f(y - 6)}" stroke="${D(c, 0.3)}" stroke-width="1.6"/><rect x="${f(x - 3.6)}" y="${f(y - 12)}" width="3.4" height="6.4" rx="1.7" fill="${c}" stroke="${D(c, 0.35)}" stroke-width=".9"/><rect x="${f(x + 0.2)}" y="${f(y - 12)}" width="3.4" height="6.4" rx="1.7" fill="${L(c, 0.25)}" stroke="${D(c, 0.35)}" stroke-width=".9"/></g>`;
  const knob = (c, len = 7, r = 2.6) => (x, y, rot) => `<g transform="rotate(${f(rot)} ${f(x)} ${f(y)})"><path d="M${f(x)} ${f(y)}V${f(y - len)}" stroke="${D(c, 0.3)}" stroke-width="1.5"/><circle cx="${f(x)}" cy="${f(y - len - r * 0.8)}" r="${r}" fill="${c}" stroke="${D(c, 0.35)}" stroke-width=".9"/></g>`;
  const dots = (pts, c, r = 2.2) => pts.map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="${(r * (0.8 + (k % 3) * 0.15)).toFixed(2)}" fill="${c}" stroke="${D(c, 0.3)}" stroke-width=".8"/>`).join('');
  const GRAN = [[34, 44], [40, 78], [52, 88], [78, 86], [88, 70], [86, 42], [72, 30], [44, 32], [30, 62], [66, 92], [94, 56], [56, 26]];
  const scale = (svg, k) => `<g transform="translate(60 60) scale(${k}) translate(-60 -60)">${svg}</g>`;

  // name → [reference, edit(svg, colour) ]
  const NB = 'Naive B cell', MAC = 'Macrophage', PC = 'Plasma cell', SI = 'surface-immunoglobulins';
  const T = (rec) => (s, c) => drop(s, SI) + g('surface', ring(10, 41, tcr(rec || '#4f9e8f')));
  const T2 = (rec, extra) => (s, c) => T(rec)(s, c) + g('details', extra(c));
  const B = (extra) => (s, c) => s + (extra ? g('details', extra(c)) : '');
  const bare = (extra) => (s, c) => drop(s, SI) + (extra ? g('details', extra(c)) : '');
  const DERIVE = {
    'Pro-B cell': [NB, bare()],
    'Pre-B cell': [NB, (s) => drop(s, SI) + g('surface', ring(6, 41, knob('#6f8fd0', 6, 2.2)))],
    'Immature B cell': [NB, B()], 'Transitional B cell': [NB, B()], 'Marginal zone B cell': [NB, (s) => scale(s, 1.04)],
    'B-1 B cell': [NB, B()], 'Activated B cell': [NB, (s) => scale(s, 1.08) + g('details', dots([[46, 50], [72, 72], [76, 46]], '#e0a23e', 1.6))],
    'Centroblast (dark zone B cell)': [NB, bare()], 'Centrocyte (light zone B cell)': [NB, B()],
    'Memory B cell': [NB, B()], 'Atypical memory B cell': [NB, (s) => s + g('details', ring(5, 44, knob('#d1584f', 4, 1.8), -1.1))],
    'Regulatory B cell': [NB, B((c) => dots([[38, 82], [84, 80], [90, 50]], '#e0a23e', 1.8))],
    'B cell presenting antigen': [NB, (s) => s + g('antigen', ring(5, 47, knob('#d1584f', 4, 2.4), -0.8))],
    'B cell binding antigen': [NB, (s) => s + g('antigen', ring(4, 58, (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="4" fill="#e3664f" stroke="#a8453a" stroke-width="1"/>`, -1.2))],
    'CLL cell': [NB, bare()], 'B-cell lymphoma cell': [NB, (s) => scale(s, 1.06)],
    'Plasmablast': [PC, (s) => s], 'Long-lived plasma cell': [PC, (s) => s], 'Myeloma cell': [PC, (s) => s], 'Hybridoma cell': [PC, (s) => s],
    'Naive CD4 T cell': [NB, T('#3f948c')], 'Naive CD8 T cell': [NB, T('#5e8f4e')], 'Th1 cell': [NB, T2('#3f948c', () => dots([[40, 80], [80, 82]], '#d1584f', 1.8))],
    'Th2 cell': [NB, T2('#3f948c', () => dots([[40, 80], [80, 82]], '#e0a23e', 1.8))], 'Th17 cell': [NB, T2('#3f948c', () => dots([[40, 80], [80, 82]], '#a85fb0', 1.8))],
    'Tfh cell': [NB, T('#3f948c')], 'Regulatory T cell': [NB, T('#3f948c')], 'Cytotoxic T cell': [NB, T2('#5e8f4e', () => dots(GRAN.slice(0, 6), '#c8504e', 1.9))],
    'Central memory T cell': [NB, T('#3f948c')], 'Effector memory T cell': [NB, T('#3f948c')], 'Tissue-resident memory T cell': [NB, T('#3f948c')],
    'Exhausted T cell': [NB, (s, c) => drop(s, SI) + g('surface', ring(10, 41, (x, y, r, k) => (k % 2 ? tcr('#7d8a80') : knob('#c8504e', 6, 2.2))(x, y, r)))],
    'Activated T cell': [NB, (s, c) => scale(T('#3f948c')(s, c), 1.06)], 'Gamma-delta T cell': [NB, T('#8a6cc8')], 'NKT cell': [NB, T('#b7883a')], 'MAIT cell': [NB, T('#5b7fc7')],
    'CAR T cell': [NB, (s, c) => drop(s, SI) + g('surface', ring(10, 41, (x, y, r, k) => (k % 2 ? tcr('#3f948c') : knob('#e0883e', 9, 2.8))(x, y, r)))],
    'Double-negative thymocyte': [NB, bare()], 'Double-positive thymocyte': [NB, (s) => drop(s, SI) + g('surface', ring(8, 41, knob('#3f948c', 5, 2)))],
    'NK cell': [NB, bare(() => dots(GRAN, '#9a4fa8', 2.1))], 'ILC1': [NB, bare()], 'ILC2': [NB, bare(() => dots(GRAN.slice(0, 4), '#e0a23e', 1.8))], 'ILC3': [NB, bare()],
    'Lymphoid tissue-inducer cell': [NB, bare()], 'Haematopoietic stem cell': [NB, bare()], 'Multipotent progenitor': [NB, bare()], 'Common lymphoid progenitor': [NB, bare()],
    'Common myeloid progenitor': [NB, bare()], 'Granulocyte-monocyte progenitor': [NB, bare(() => dots(GRAN.slice(0, 5), '#c88aa0', 1.5))], 'Megakaryocyte-erythroid progenitor': [NB, bare()],
    'M1 macrophage': [MAC, (s) => s + g('details', dots([[40, 70], [86, 68], [64, 84]], '#d1584f', 2.4))], 'M2 macrophage': [MAC, (s) => s + g('details', dots([[40, 70], [86, 68], [64, 84]], '#4f9e5a', 2.4))],
    'Tumour-associated macrophage': [MAC, (s) => s], 'Alveolar macrophage': [MAC, (s) => s], 'Kupffer cell': [MAC, (s) => s], 'Myeloid-derived suppressor cell': [MAC, (s) => scale(s, 0.88)],
    'Foam cell': [MAC, (s) => s + g('lipid droplets', [[38, 66, 6], [52, 80, 5], [84, 70, 6.5], [72, 44, 4.5], [30, 52, 4], [92, 52, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fbecb8" stroke="#c9a54f" stroke-width="1"/>`).join(''))],
  };

  for (const [name, [refName, edit]] of Object.entries(DERIVE)) {
    const body = REF[refName], from = REF_COL[refName];
    const base = ICONS.find((i) => i.family && i.name === name && i.subject === i.id);
    if (!body || !from || !base) continue;
    for (const ic of ICONS.filter((i) => i.subject === base.id)) {
      const col = ic.color; ic.vb = [120, 120]; ic.reference = 'astra-derived';
      ic.draw = (c) => { const cc = c || col; return edit(FK.recolourRef(body, from, cc), cc); };
    }
  }
})();
