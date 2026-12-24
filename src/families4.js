// Icon families, batch 2a: a broad starter set across every subject area (cell biology, molecular biology,
// microbiology, anatomy, neuroscience, lab consumables and equipment, organisms, plants, clinical, people, data).
// Drawn originally in code with FamilyKit, so they share the batch 1 house style.
(() => {
  const FK = globalThis.FamilyKit, K = globalThis.RefinedKit;
  if (!FK || !K) return;
  const { subject, recolours, cell, L, D } = FK;
  const { circ, ell, stroke, dot, part, path, rect, f, poly, smooth, wob, body, helix, text } = K;
  const CB = 'Cell biology', MB = 'Molecular biology', MI = 'Microbes & viruses', AN = 'Anatomy & organs', NE = 'Neuroscience',
    LC = 'Lab consumables', LE = 'Lab equipment', OR = 'Model organisms', PL = 'Plants & ecology', CL = 'Clinical', PE = 'People & places', DA = 'Data & diagrams';
  const S1 = '#3d6fb6', S2 = '#d1584f';
  const blob = (x, y, rx, ry, c, r, o = {}) => body(wob(x, y, rx, ry, r, { amp: o.amp ?? 0.08, rot: o.rot || 0 }), c);
  const label = (x, y, s, size = 7, c = '#ffffff') => text(x, y + size * 0.36, s, size, c, { weight: 700 });
  const shape = (d, c, o) => path(d, c, o);
  const RC = (name, cols) => recolours(name, cols);
  const tri = [['blue', '#6f93cf'], ['green', '#6aa874'], ['pink', '#d68aa6']];
  const v = (name, color, list = tri) => RC(name, list.filter(([, x]) => x !== color));

  // ---- Cell biology ----
  subject('Generic animal cell', CB, 'animal cell eukaryotic cell generic', '#f1c9a8', [100, 100], (c, r) => cell(c, r, { rx: 38, er: 2, mito: 3, vesicles: 4, nucS: 0.42 }), v('Generic animal cell', '#f1c9a8'), { zoom: 1.1 });
  subject('Epithelial cell (columnar)', CB, 'columnar epithelial cell epithelium polarised microvilli', '#efc6a0', [70, 100], (c) =>
    part('membrane', shape('M14 22 Q14 14 22 14 H48 Q56 14 56 22 V86 Q56 92 50 92 H20 Q14 92 14 86 Z', c))
    + part('microvilli', [18, 24, 30, 36, 42, 48].map((x) => shape(`M${x} 15 V8 Q${x + 2} 5 ${x + 4} 8 V15`, L(c, 0.1), { w: 0.7 })).join(''))
    + part('nucleus', ell(35, 66, 11, 15, FK.nucColour(c))) + part('organelles', ell(30, 34, 6, 3, '#e8a36d', { w: 0.6 }) + ell(42, 42, 5, 2.6, '#e8a36d', { w: 0.6 })), v('Epithelial cell (columnar)', '#efc6a0'));
  subject('Fibroblast', CB, 'fibroblast stromal mesenchymal spindle cell', '#e8b99a', [110, 60], (c, r) =>
    part('membrane', body([[8, 34], [24, 24], [44, 20], [62, 24], [84, 18], [104, 22], [86, 32], [66, 38], [48, 44], [26, 40]].map(([x, y]) => [x + r() * 2, y]), c))
    + part('nucleus', ell(54, 31, 13, 6.5, FK.nucColour(c), { rot: -6 })), v('Fibroblast', '#e8b99a'));
  subject('Neuron', NE, 'neuron nerve cell axon dendrites soma', '#f0c27b', [110, 80], (c, r) => {
    const den = [[-150, 18], [-115, 20], [-200, 16], [-240, 18], [-75, 14]].map(([a, l]) => { const ra = a * Math.PI / 180; const x1 = 30 + Math.cos(ra) * l, y1 = 40 + Math.sin(ra) * l; return path(K.taper([[30, 40], [30 + Math.cos(ra) * l * 0.6, 40 + Math.sin(ra) * l * 0.6 + r() * 3], [x1, y1]], 4, 1), c); }).join('');
    return part('dendrites', den) + part('axon', K.tube([[38, 42], [60, 44], [80, 40], [100, 44]], 2.6, c, { hi: false }) + [62, 76].map((x) => rect(x, 39.5, 10, 7, 3.5, '#f7e4c3', { w: 0.7 })).join(''))
      + part('terminals', [[100, 44], [103, 38], [104, 50]].map(([x, y]) => circ(x + 2, y, 2.6, c, { w: 0.7 })).join(''))
      + part('soma', blob(30, 40, 11, 10, c, r)) + part('nucleus', circ(30, 40, 4.6, FK.nucColour(c)));
  }, v('Neuron', '#f0c27b'));
  subject('Mitochondrion', CB, 'mitochondrion mitochondria cristae organelle ATP', '#e7896a', [100, 60], (c) =>
    part('outer membrane', ell(50, 30, 44, 22, c)) + part('inner membrane', ell(50, 30, 38, 16.5, L(c, 0.28)))
    + part('cristae', stroke('M20 18 Q24 30 20 42 M32 15 Q36 30 32 45 M44 14 Q48 30 44 46 M56 14 Q60 30 56 46 M68 15 Q72 30 68 45 M80 18 Q84 30 80 42', D(c, 0.12), 2.2)), v('Mitochondrion', '#e7896a', [['green', '#7fb06f'], ['purple', '#a58bd0']]));
  subject('Golgi apparatus', CB, 'Golgi apparatus cisternae stack organelle secretory', '#e3b45a', [100, 70], (c) =>
    part('cisternae', [0, 1, 2, 3, 4].map((k) => { const y = 16 + k * 9, w = 34 - Math.abs(k - 2) * 4; return shape(`M${50 - w} ${y + 6} Q50 ${y - 4} ${50 + w} ${y + 6} Q${52 + w} ${y + 9} ${50 + w - 3} ${y + 10} Q50 ${y + 2} ${53 - w} ${y + 10} Q${48 - w} ${y + 9} ${50 - w} ${y + 6} Z`, k % 2 ? L(c, 0.12) : c, { w: 0.9 }); }).join(''))
    + part('vesicles', [[12, 30], [88, 26], [84, 58], [16, 58]].map(([x, y]) => circ(x, y, 3.6, L(c, 0.2), { w: 0.7 })).join('')), v('Golgi apparatus', '#e3b45a', [['blue', '#7ea1d6'], ['green', '#86b874']]));
  subject('Rough endoplasmic reticulum', CB, 'rough ER endoplasmic reticulum ribosomes organelle', '#9db8e0', [100, 70], (c) =>
    part('ER', [0, 1, 2].map((k) => shape(`M10 ${18 + k * 15} Q30 ${10 + k * 15} 50 ${18 + k * 15} T90 ${18 + k * 15} V${25 + k * 15} Q70 ${33 + k * 15} 50 ${25 + k * 15} T10 ${25 + k * 15} Z`, c, { w: 0.9 })).join(''))
    + part('ribosomes', [0, 1, 2].map((k) => [14, 24, 34, 44, 56, 66, 76, 86].map((x) => dot(x, 13 + k * 15 + (x % 20 ? 2 : 0), 1.3, '#4c5f8a')).join('')).join('')), v('Rough endoplasmic reticulum', '#9db8e0', [['purple', '#b19ad8'], ['teal', '#80c2b8']]));
  subject('Lipid bilayer', CB, 'lipid bilayer membrane phospholipid plasma membrane', '#f0d27a', [110, 50], () => {
    let s = ''; for (let x = 6; x <= 104; x += 7) { s += stroke(`M${x} 18 v6 M${x + 1.6} 18 v6`, '#b9a060', 1) + stroke(`M${x} 32 v-6 M${x + 1.6} 32 v-6`, '#b9a060', 1) + circ(x + 0.8, 15, 3.2, '#e88f6d', { w: 0.6 }) + circ(x + 0.8, 35, 3.2, '#e88f6d', { w: 0.6 }); }
    return part('bilayer', s);
  });
  subject('Nucleus (cutaway)', CB, 'nucleus cutaway nuclear envelope pores nucleolus chromatin', '#8c9be0', [90, 90], (c, r) =>
    part('envelope', circ(45, 45, 36, L(c, 0.1)) + circ(45, 45, 31, L(c, 0.32))) + part('pores', [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * 0.785; return circ(45 + Math.cos(a) * 33.5, 45 + Math.sin(a) * 33.5, 2.2, D(c, 0.2), { w: 0.5 }); }).join(''))
    + part('chromatin', [0, 1, 2, 3, 4, 5].map(() => stroke(`M${f(25 + r() * 40)} ${f(25 + r() * 40)} q${f(r() * 10 - 5)} ${f(r() * 10 - 5)} ${f(r() * 12 - 6)} ${f(r() * 12 - 6)}`, D(c, 0.1), 1.6)).join('')) + part('nucleolus', circ(52, 40, 8, D(c, 0.18))), v('Nucleus (cutaway)', '#8c9be0', [['purple', '#ad8fd8'], ['teal', '#7fb9c2']]));
  subject('Apoptotic cell', CB, 'apoptosis apoptotic cell blebbing apoptotic bodies cell death', '#e0b0c4', [100, 100], (c, r) =>
    part('membrane', blob(46, 48, 30, 28, c, r, { amp: 0.14 })) + part('blebs', [[76, 30, 9], [78, 64, 7], [20, 74, 8], [86, 46, 5]].map(([x, y, s]) => circ(x, y, s, c)).join(''))
    + part('fragments', [[40, 44], [52, 52], [44, 58]].map(([x, y]) => circ(x, y, 6, FK.nucColour(c))).join('')), v('Apoptotic cell', '#e0b0c4'));
  subject('Dividing cell (cytokinesis)', CB, 'cell division cytokinesis cleavage furrow mitosis daughter cells', '#a9cfe9', [110, 70], (c) =>
    part('membrane', shape('M55 18 C40 4 8 8 8 35 C8 62 40 66 55 52 C70 66 102 62 102 35 C102 8 70 4 55 18 Z', c)) + part('nuclei', circ(32, 35, 10, FK.nucColour(c)) + circ(78, 35, 10, FK.nucColour(c)))
    + part('ring', stroke('M55 19 V51', D(c, 0.2), 1.2, { dash: '2 2' })), v('Dividing cell (cytokinesis)', '#a9cfe9'));

  // ---- Molecular biology ----
  subject('Plasmid', MB, 'plasmid circular DNA vector cloning', '#4d7fc4', [80, 80], (c) =>
    part('backbone', circ(40, 40, 28, 'none', { stroke: D(c, 0.2), w: 6 }) + circ(40, 40, 28, 'none', { stroke: c, w: 4.4 }))
    + part('features', [[-60, 50, '#e3664f'], [40, 60, '#4f9e5a'], [150, 40, '#e0a23e']].map(([a0, sweep, col]) => { const a = a0 * Math.PI / 180, b = (a0 + sweep) * Math.PI / 180; return stroke(`M${f(40 + Math.cos(a) * 28)} ${f(40 + Math.sin(a) * 28)} A28 28 0 0 1 ${f(40 + Math.cos(b) * 28)} ${f(40 + Math.sin(b) * 28)}`, col, 6, { cap: 'butt' }); }).join('')), v('Plasmid', '#4d7fc4', [['purple', '#7a63c2'], ['teal', '#3f948c']]));
  subject('mRNA with cap and tail', MB, 'mRNA messenger RNA 5 prime cap poly-A tail UTR coding sequence', '#d9883e', [120, 40], (c) =>
    part('strand', K.wave(14, 20, 92, 20, 2.4, 4, c, 3, { outline: true })) + part('cap', circ(10, 20, 5, '#5b7fc7')) + part('tail', [96, 102, 108, 114].map((x) => text(x, 23.5, 'A', 8, '#6b7a8c', { weight: 700 })).join('')));
  subject('Chromosome', MB, 'chromosome metaphase sister chromatids centromere', '#8e7bd0', [70, 100], (c) =>
    part('chromatids', shape('M14 10 Q22 6 30 10 L32 44 L30 52 L32 90 Q22 96 14 90 L18 52 L16 44 Z', c) + shape('M40 10 Q48 6 56 10 L54 44 L52 52 L56 90 Q48 96 40 90 L38 52 L40 44 Z', c))
    + part('bands', [22, 32, 64, 76].map((y) => stroke(`M17 ${y} H31 M39 ${y} H54`, L(c, 0.35), 2.2)).join('')) + part('centromere', ell(35, 48, 8, 4, D(c, 0.25))), v('Chromosome', '#8e7bd0', [['blue', '#5f87cf'], ['red', '#d2675d']]));
  subject('Nucleosome', MB, 'nucleosome histone octamer DNA wrapped chromatin', '#e2a05d', [90, 70], (c) =>
    part('histones', [[34, 30], [56, 30], [34, 44], [56, 44]].map(([x, y]) => circ(x, y, 12, c)).join('')) + part('DNA', stroke('M4 56 C20 64 30 18 48 16 C70 14 80 40 64 54 C50 66 30 60 26 44 C24 30 40 22 56 24 C76 26 84 50 86 58', S1, 3.2) + stroke('M4 56 C20 64 30 18 48 16 C70 14 80 40 64 54 C50 66 30 60 26 44 C24 30 40 22 56 24 C76 26 84 50 86 58', L(S1, 0.35), 1.1)), v('Nucleosome', '#e2a05d', [['purple', '#a58bd0'], ['green', '#7fb06f']]));
  subject('CRISPR-Cas9 with guide RNA', MB, 'CRISPR Cas9 sgRNA guide RNA gene editing nuclease', '#7d9cc9', [100, 70], (c, r) =>
    part('DNA', helix(4, 96, 50, 5, 3.4, S1, S2, { w: 2.4 })) + part('Cas9', blob(50, 34, 28, 22, c, r)) + part('sgRNA', K.wave(56, 18, 88, 8, 2, 1.6, '#e0a23e', 2.2, { outline: true })), v('CRISPR-Cas9 with guide RNA', '#7d9cc9', [['green', '#6aa874'], ['purple', '#9d86cf']]));
  subject('Ribosome translating mRNA', MB, 'ribosome translation mRNA polypeptide protein synthesis', '#8bb2d8', [100, 70], (c, r) =>
    part('mRNA', K.wave(4, 50, 96, 50, 1.6, 4, '#d9883e', 2.4, { outline: true })) + part('large subunit', blob(50, 28, 22, 15, c, r)) + part('small subunit', blob(50, 50, 18, 8, L(c, 0.25), r))
    + part('peptide', [0, 1, 2, 3, 4].map((k) => circ(66 + k * 6, 16 - k * 2.4, 2.8, ['#e3664f', '#4f9e5a', '#e0a23e', '#8a6cc8', '#3f948c'][k], { w: 0.6 })).join('')), v('Ribosome translating mRNA', '#8bb2d8'));

  // ---- Microbes ----
  subject('Rod-shaped bacterium', MI, 'bacterium bacillus rod bacteria E. coli flagellum', '#7fb88a', [110, 60], (c) =>
    part('flagellum', K.wave(86, 30, 108, 30, 3, 2, D(c, 0.25), 1.2)) + part('cell wall', rect(12, 14, 76, 32, 16, c)) + part('cytoplasm', rect(16, 18, 68, 24, 12, L(c, 0.22), { w: 0 }))
    + part('nucleoid', stroke('M34 30 q6 -6 12 0 t12 0 t10 0', D(c, 0.3), 1.3)) + part('pili', [24, 40, 56, 72].map((x) => stroke(`M${x} 14 l-2 -6 M${x + 4} 46 l2 6`, D(c, 0.18), 0.9)).join('')), v('Rod-shaped bacterium', '#7fb88a', [['purple', '#a88ccf'], ['orange', '#e2a660'], ['pink', '#d98aa8']]));
  subject('Coccus bacteria (cluster)', MI, 'coccus cocci Staphylococcus cluster bacteria', '#e2a660', [90, 80], (c) =>
    part('cells', [[30, 30], [50, 26], [40, 46], [60, 44], [22, 50], [50, 62], [70, 28]].map(([x, y]) => circ(x, y, 11, c) + circ(x - 2, y - 2, 6, L(c, 0.2), { w: 0 })).join('')), v('Coccus bacteria (cluster)', '#e2a660', [['green', '#7fb88a'], ['purple', '#a88ccf']]));
  subject('Icosahedral virus', MI, 'virus icosahedral capsid adenovirus non-enveloped virion', '#d6766e', [90, 90], (c) => {
    const P = (a, rr) => [45 + Math.cos(a) * rr, 45 + Math.sin(a) * rr]; const hex = [0, 1, 2, 3, 4, 5].map((k) => P(k * 1.047 - 1.571, 30));
    return part('capsid', path(poly(hex), c) + hex.map((p, k) => path(poly([[45, 45], p, hex[(k + 1) % 6]]), k % 2 ? c : L(c, 0.16), { w: 0.8 })).join(''))
      + part('fibres', hex.map(([x, y]) => stroke(`M${f(x)} ${f(y)} L${f(45 + (x - 45) * 1.32)} ${f(45 + (y - 45) * 1.32)}`, D(c, 0.2), 1.2) + circ(45 + (x - 45) * 1.36, 45 + (y - 45) * 1.36, 2.6, L(c, 0.1), { w: 0.6 })).join(''));
  }, v('Icosahedral virus', '#d6766e', [['blue', '#6f93cf'], ['green', '#6aa874'], ['purple', '#9d86cf']]));
  subject('Enveloped virus with spikes', MI, 'enveloped virus spike coronavirus influenza HIV virion', '#c97db3', [90, 90], (c, r) =>
    part('spikes', Array.from({ length: 14 }, (_, k) => { const a = k * 0.449; return stroke(`M${f(45 + Math.cos(a) * 26)} ${f(45 + Math.sin(a) * 26)} L${f(45 + Math.cos(a) * 36)} ${f(45 + Math.sin(a) * 36)}`, D(c, 0.25), 1.6) + circ(45 + Math.cos(a) * 37, 45 + Math.sin(a) * 37, 3.4, '#e3664f', { w: 0.6 }); }).join(''))
    + part('envelope', circ(45, 45, 28, c)) + part('core', circ(45, 45, 16, L(c, 0.3)) + stroke('M36 44 q4 -6 9 0 t9 0', D(c, 0.25), 1.4)), v('Enveloped virus with spikes', '#c97db3', [['blue', '#6f93cf'], ['orange', '#e2a660'], ['teal', '#5fa89a']]));
  subject('Bacteriophage', MI, 'bacteriophage phage T4 virus head tail fibres', '#8ea0bd', [70, 110], (c) =>
    part('head', path(poly([[35, 6], [54, 17], [54, 39], [35, 50], [16, 39], [16, 17]]), c) + path(poly([[35, 6], [54, 17], [35, 28], [16, 17]]), L(c, 0.18), { w: 0.7 }))
    + part('tail', rect(31, 50, 8, 32, 1.5, D(c, 0.08)) + [56, 62, 68, 74].map((y) => stroke(`M31 ${y} H39`, D(c, 0.25), 0.8)).join('') + rect(24, 82, 22, 5, 1.5, D(c, 0.12)))
    + part('fibres', stroke('M26 86 L12 98 L8 108 M44 86 L58 98 L62 108 M30 87 L22 102 M40 87 L48 102', D(c, 0.3), 1.4)), v('Bacteriophage', '#8ea0bd', [['purple', '#9d86cf'], ['green', '#6aa874']]));
  subject('Budding yeast', MI, 'yeast Saccharomyces cerevisiae budding fungus', '#e8cf8a', [90, 80], (c) =>
    part('mother', ell(38, 44, 26, 24, c)) + part('bud', ell(70, 26, 14, 13, c)) + part('nucleus', circ(36, 44, 8, FK.nucColour(c))) + part('vacuole', circ(48, 54, 6, L(c, 0.35))), v('Budding yeast', '#e8cf8a', [['orange', '#e2a660'], ['pink', '#e0a9bd']]));

  // ---- Anatomy ----
  subject('Heart', AN, 'heart organ cardiac cardiovascular anatomy', '#d6625c', [90, 100], (c) =>
    part('vessels', path('M34 26 V8 Q34 4 39 4 Q44 4 44 8 V24 Z', '#c2536e') + path('M48 24 V12 Q48 6 54 6 H70 Q74 6 74 10 Q74 14 70 14 H58 V26 Z', '#5b7fc7') + path('M26 30 Q16 20 20 12 Q24 8 28 14 Z', '#5b7fc7'))
    + part('heart', path('M45 96 C26 80 10 64 10 46 C10 30 22 22 34 24 C40 25 44 28 46 32 C50 26 58 22 66 24 C80 27 86 40 82 54 C78 70 62 84 45 96 Z', c))
    + part('detail', stroke('M47 34 C52 50 50 66 44 84', D(c, 0.18), 1.2) + stroke('M60 40 q6 8 4 18', '#e8a36d', 1.4)), v('Heart', '#d6625c', [['pink', '#e08aa0']]));
  subject('Lungs', AN, 'lungs respiratory trachea bronchi organ anatomy', '#e7a1a6', [100, 100], (c) =>
    part('lungs', path('M44 30 C30 22 14 34 12 60 C10 80 18 92 30 90 C40 88 44 78 44 64 Z', c) + path('M56 30 C70 22 86 34 88 60 C90 80 82 92 70 90 C60 88 56 78 56 64 Z', c))
    + part('airways', stroke('M50 6 V32 M50 32 Q42 38 36 52 M50 32 Q58 38 64 52 M36 52 l-8 10 M36 52 l2 14 M64 52 l8 10 M64 52 l-2 14', '#d9c6b0', 4) + stroke('M50 6 V32 M50 32 Q42 38 36 52 M50 32 Q58 38 64 52', '#f3e6d4', 2)), v('Lungs', '#e7a1a6', [['blue', '#9db8e0']]));
  subject('Kidney', AN, 'kidney renal organ ureter nephron anatomy', '#b9645a', [80, 100], (c) =>
    part('kidney', path('M40 8 C62 6 72 30 70 52 C68 78 54 94 38 92 C22 90 14 76 22 64 C28 56 30 46 24 38 C14 26 22 10 40 8 Z', c))
    + part('pelvis', path('M30 40 C36 46 38 54 32 62 C38 60 44 54 44 48 C44 42 38 38 30 40 Z', '#f0d0a0', { w: 0.7 })) + part('ureter', stroke('M36 58 Q34 76 40 98', '#e9c48a', 3)), v('Kidney', '#b9645a', [['pink', '#d98aa0']]));
  subject('Liver', AN, 'liver hepatic organ lobes anatomy gallbladder', '#a95447', [110, 80], (c) =>
    part('liver', path('M8 26 C20 12 60 8 98 14 C106 16 104 26 96 32 C80 46 56 64 34 70 C18 74 8 60 6 44 C5 36 5 30 8 26 Z', c)) + part('lobe line', stroke('M62 14 Q56 36 44 66', D(c, 0.18), 1.2))
    + part('gallbladder', ell(58, 58, 6, 9, '#7fae5a', { rot: 20 })), v('Liver', '#a95447', [['orange', '#c97a4a']]));
  subject('Stomach', AN, 'stomach gastric digestive organ anatomy', '#e39a8f', [90, 100], (c) =>
    part('oesophagus', path('M30 4 H40 V26 H30 Z', '#e8b4a4')) + part('stomach', path('M30 24 H40 C46 30 56 30 66 34 C82 42 84 66 70 80 C58 92 40 94 30 86 C22 80 24 70 32 66 C40 62 44 58 40 50 C36 44 30 38 30 24 Z', c))
    + part('folds', stroke('M46 50 Q58 52 66 62 M44 62 Q56 66 62 76', D(c, 0.15), 1.1)) + part('duodenum', path('M30 84 Q20 88 20 96 H28 Q28 92 34 90 Z', '#e8b4a4')), v('Stomach', '#e39a8f'));
  subject('Brain (side view)', NE, 'brain cerebrum cerebellum brainstem side view lateral', '#eba8b0', [110, 90], (c) =>
    part('cerebellum', path('M74 56 C88 54 96 62 92 72 C88 80 74 80 68 72 Z', D(c, 0.08))) + part('brainstem', path('M62 64 C66 74 66 82 62 88 H54 C56 80 56 72 52 64 Z', D(c, 0.12)))
    + part('cerebrum', path('M12 48 C8 26 28 8 54 8 C80 8 100 24 98 46 C96 60 84 66 70 64 C56 62 48 70 34 68 C20 66 14 60 12 48 Z', c))
    + part('gyri', stroke('M24 30 q8 -6 14 2 q6 8 14 0 M18 46 q10 -8 18 0 q8 8 16 -2 q8 -8 16 2 M56 20 q8 4 6 12 q-2 8 8 10 M76 26 q8 2 8 12 M30 58 q8 -4 16 2', D(c, 0.16), 1.2)), v('Brain (side view)', '#eba8b0', [['grey', '#c9b8bd']]));
  subject('Intestinal villus', AN, 'villus villi small intestine enterocytes capillary lacteal', '#efb6a2', [80, 100], (c) =>
    part('villus', path('M20 96 V30 C20 10 60 10 60 30 V96 Z', c)) + part('epithelium', Array.from({ length: 9 }, (_, k) => ell(k < 4 ? 23 : k > 4 ? 57 : 40, k < 4 ? 40 + k * 14 : k > 4 ? 40 + (k - 5) * 14 : 18, 2.4, 3.6, FK.nucColour(c), { w: 0.5 })).join(''))
    + part('capillary', stroke('M32 96 V36 Q40 26 48 36 V96', '#c8504e', 2)) + part('lacteal', stroke('M40 96 V34', '#f3e6b0', 3)), v('Intestinal villus', '#efb6a2'));
  subject('Blood vessel (cross-section)', AN, 'blood vessel artery cross-section endothelium smooth muscle lumen', '#d8706a', [90, 90], (c) =>
    part('adventitia', circ(45, 45, 38, L(c, 0.38))) + part('media', circ(45, 45, 30, c)) + part('intima', circ(45, 45, 20, '#f3d7cf')) + part('lumen', circ(45, 45, 17, '#fbeeea', { w: 0.5 }))
    + part('RBC', [[40, 40], [52, 48], [44, 54]].map(([x, y]) => ell(x, y, 4.4, 3, '#d34b45', { w: 0.6 })).join('')), v('Blood vessel (cross-section)', '#d8706a', [['blue', '#6f8fd0']]));
  subject('Skin (cross-section)', AN, 'skin cross-section epidermis dermis hypodermis hair follicle', '#f0c7a6', [100, 90], (c) =>
    part('hypodermis', rect(4, 62, 92, 24, 2, '#f6e3a8') + [16, 36, 56, 76].map((x) => circ(x, 74, 6, '#fbefc6', { w: 0.6 })).join(''))
    + part('dermis', rect(4, 24, 92, 38, 0, '#f2c2b0')) + part('epidermis', path('M4 12 Q28 8 50 12 T96 12 V24 H4 Z', c) + stroke('M4 12 Q28 8 50 12 T96 12', D(c, 0.2), 1.4))
    + part('follicle', path('M58 8 L60 4 L62 8 V48 Q60 56 56 48 Z', '#9a6b4f', { w: 0.6 }) + ell(60, 50, 4, 5, '#c08a6a')) + part('gland', circ(28, 46, 5, '#e8c07a') + stroke('M28 41 V20', '#d0a060', 1)), v('Skin (cross-section)', '#f0c7a6', [['brown', '#b98564']]));

  // ---- Consumables ----
  const tubeBody = (x, w, top, bot, c) => path(`M${x} ${top} H${x + w} V${bot - w * 0.9} Q${x + w / 2} ${bot + w * 0.3} ${x} ${bot - w * 0.9} Z`, c);
  subject('Microcentrifuge tube 1.5 mL', LC, 'microcentrifuge tube Eppendorf tube 1.5 mL microtube', '#cfe3ef', [50, 100], (c) =>
    part('cap', path('M14 10 H36 V18 H14 Z', '#e8eef2') + path('M36 12 Q46 8 46 2 H40 Q40 6 36 8 Z', '#e8eef2', { w: 0.8 }))
    + part('tube', path('M13 18 H37 V48 L30 92 Q25 98 20 92 L13 48 Z', c)) + part('liquid', path('M15.5 60 H34.5 L29.5 90 Q25 95 20.5 90 Z', '#f0b46a', { w: 0.6 })) + part('grads', stroke('M17 32 h5 M17 40 h5 M17 48 h5', D(c, 0.25), 0.8)), v('Microcentrifuge tube 1.5 mL', '#cfe3ef', [['blue liquid', '#bcd8ea']]));
  subject('Conical tube 50 mL', LC, 'conical tube Falcon tube 50 mL centrifuge tube', '#dcebf3', [44, 110], (c) =>
    part('cap', rect(8, 4, 28, 12, 2, '#3d7fc4') + [12, 17, 22, 27, 32].map((x) => stroke(`M${x} 6 V14`, D('#3d7fc4', 0.25), 0.8)).join(''))
    + part('tube', path('M10 16 H34 V86 L24 104 Q22 106 20 104 L10 86 Z', c)) + part('liquid', path('M12 56 H32 V86 L23.5 101 Q22 102.5 20.5 101 L12 86 Z', '#e2735b', { w: 0.6 })) + part('label', rect(13, 26, 18, 22, 1, '#ffffff', { w: 0.6 })), v('Conical tube 50 mL', '#dcebf3', [['orange cap', '#e5eff5']]));
  subject('PCR tube 0.2 mL', LC, 'PCR tube 0.2 mL thin-walled conical tube', '#e8eef2', [44, 90], (c) =>
    part('cap', path('M12 8 H32 V14 H12 Z', '#f4d77a') + path('M32 10 Q40 8 40 2 H35 Q35 6 32 7 Z', '#f4d77a', { w: 0.8 }))
    + part('tube', path('M11 14 H33 V26 L25 80 Q22 85 19 80 L11 26 Z', c)) + part('liquid', path('M17 56 H27 L24.5 79 Q22 82 19.5 79 Z', '#6aa874', { w: 0.6 })), v('PCR tube 0.2 mL', '#e8eef2', [['blue cap', '#e3ecf2']]));
  subject('Petri dish with colonies', LC, 'Petri dish agar plate bacterial colonies culture', '#f1dc9a', [100, 70], (c, r) =>
    part('dish', ell(50, 40, 44, 22, '#e3eef3') + ell(50, 37, 40, 18.5, c)) + part('colonies', Array.from({ length: 14 }, () => ell(22 + r() * 56, 28 + r() * 18, 2 + r() * 2, 1.4 + r() * 1.2, '#f7f2df', { w: 0.6 })).join(''))
    + part('rim', stroke('M6 40 Q50 66 94 40', '#b6c9d3', 1)), v('Petri dish with colonies', '#f1dc9a', [['blood agar', '#c95a55'], ['LB clear', '#efe6c4']]));
  subject('96-well plate', LC, '96-well plate microplate multiwell plate assay', '#eaf1f5', [120, 84], (c) =>
    part('plate', rect(4, 6, 112, 74, 5, c) + path('M4 14 L12 6 H16 L4 18 Z', D(c, 0.12), { w: 0 }))
    + part('wells', Array.from({ length: 96 }, (_, k) => { const col = k % 12, row = Math.floor(k / 12); return circ(16 + col * 8.2, 16 + row * 8.2, 3.2, col < 6 && row < 4 ? '#f2b0a8' : '#ffffff', { w: 0.6 }); }).join('')), v('96-well plate', '#eaf1f5', [['black', '#5d6670'], ['white', '#f7f8f9']]));
  subject('Micropipette', LC, 'micropipette pipette single-channel P200 Gilson', '#e6ecf0', [50, 120], (c) =>
    part('plunger', rect(19, 2, 12, 8, 3, '#5b7fc7')) + part('body', path('M15 10 H35 V58 Q35 66 30 70 V84 H20 V70 Q15 66 15 58 Z', c)) + part('display', rect(19, 26, 12, 14, 1.5, '#cfe0c8', { w: 0.6 }))
    + part('ejector', rect(34, 30, 6, 26, 2, '#c4cdd4')) + part('shaft', path('M21 84 H29 L27 104 H23 Z', '#c4cdd4')) + part('tip', path('M23 104 H27 L25.5 118 H24.5 Z', '#f0e3a0', { w: 0.6 })), v('Micropipette', '#e6ecf0', [['grey', '#d5dbe0']]));
  subject('T75 cell culture flask', LC, 'T75 flask tissue culture flask cell culture', '#e3eef4', [120, 70], (c) =>
    part('flask', path('M8 14 H78 L96 26 V44 L78 56 H8 Q4 56 4 52 V18 Q4 14 8 14 Z', c)) + part('medium', path('M6 34 H88 L96 38 V44 L78 54 H8 Q6 54 6 50 Z', '#f0a6a6', { w: 0.6 }))
    + part('neck and cap', rect(96, 28, 8, 14, 1, '#e3eef4') + rect(104, 26, 12, 18, 2, '#3d7fc4')), v('T75 cell culture flask', '#e3eef4', [['yellow medium', '#e6eff4']]));
  subject('Erlenmeyer flask', LC, 'Erlenmeyer flask conical flask glassware', '#e4eff5', [70, 100], (c) =>
    part('flask', path('M27 6 H43 V34 L64 88 Q66 94 60 94 H10 Q4 94 6 88 L27 34 Z', c)) + part('liquid', path('M17 62 H53 L63 88 Q64 92 60 92 H10 Q6 92 7 88 Z', '#7fb0dd', { w: 0.6 })) + part('rim', rect(24, 4, 22, 4, 1.5, '#d6e4ec')), v('Erlenmeyer flask', '#e4eff5', [['green liquid', '#e4eff4']]));
  subject('Beaker', LC, 'beaker glassware measuring', '#e4eff5', [70, 90], (c) =>
    part('beaker', path('M10 8 H60 V80 Q60 86 54 86 H16 Q10 86 10 80 Z', c) + path('M10 8 Q6 8 6 12', 'none', { stroke: '#b6c9d3' })) + part('liquid', path('M12 46 H58 V80 Q58 84 54 84 H16 Q12 84 12 80 Z', '#e2a660', { w: 0.6 }))
    + part('grads', stroke('M14 24 h8 M14 36 h12 M14 48 h8 M14 60 h12', '#9fb4c0', 0.9)), v('Beaker', '#e4eff5', [['blue liquid', '#e3eef5']]));
  subject('Cryovial', LC, 'cryovial cryotube freezing vial storage', '#e8eef2', [40, 100], (c) =>
    part('cap', rect(8, 4, 24, 14, 2, '#d1584f') + stroke('M12 6 V16 M16 6 V16 M20 6 V16 M24 6 V16 M28 6 V16', D('#d1584f', 0.25), 0.8)) + part('tube', path('M10 18 H30 V86 Q30 94 20 94 Q10 94 10 86 Z', c))
    + part('label', rect(12, 28, 16, 30, 1, '#ffffff', { w: 0.6 })) + part('contents', path('M12 66 H28 V86 Q28 92 20 92 Q12 92 12 86 Z', '#f3d9b0', { w: 0.6 })), v('Cryovial', '#e8eef2', [['blue cap', '#e9eef3'], ['yellow cap', '#e7edf1']]));
  subject('Syringe', LC, 'syringe needle injection plunger', '#e6eef3', [120, 40], (c) =>
    part('plunger', rect(2, 17, 30, 6, 1, '#c4cdd4') + rect(2, 11, 4, 18, 1, '#c4cdd4')) + part('barrel', rect(30, 12, 54, 16, 2, c) + rect(26, 9, 4, 22, 1, '#d5dde3')) + part('liquid', rect(46, 14, 37, 12, 1, '#7fb0dd', { w: 0.5 }))
    + part('grads', [40, 48, 56, 64, 72].map((x) => stroke(`M${x} 12 v5`, '#90a5b1', 0.8)).join('')) + part('needle', rect(84, 16, 8, 8, 1, '#5b7fc7') + stroke('M92 20 H118', '#9aa7b1', 1.4)), v('Syringe', '#e6eef3', [['red liquid', '#e5edf2']]));
  subject('Agarose gel with bands', LC, 'agarose gel electrophoresis DNA bands ladder', '#cfe3e8', [100, 80], (c) =>
    part('gel', rect(6, 6, 88, 68, 3, c)) + part('wells', [14, 30, 46, 62, 78].map((x) => rect(x, 10, 10, 3, 0.8, D(c, 0.3), { w: 0 })).join(''))
    + part('bands', [[19, [22, 30, 38, 48, 60]], [35, [34]], [51, [30, 46]], [67, [34]], [83, [52]]].map(([x, ys]) => ys.map((y) => rect(x - 5, y, 10, 2.4, 1, '#f3b14b', { w: 0 })).join('')).join('')), v('Agarose gel with bands', '#cfe3e8', [['UV view', '#3e4a7a']]));

  // ---- Equipment ----
  subject('Benchtop centrifuge', LE, 'centrifuge benchtop microcentrifuge spin', '#e3e9ee', [110, 80], (c) =>
    part('base', path('M8 44 H102 V70 Q102 76 96 76 H14 Q8 76 8 70 Z', c)) + part('lid', path('M12 44 Q14 22 55 20 Q96 22 98 44 Z', '#cfd8df')) + part('window', ell(55, 33, 18, 7, '#9cc0dc', { w: 0.7 }))
    + part('panel', rect(34, 52, 42, 14, 2, '#3d4a5c') + text(48, 62, '13.2k', 7, '#9fe3b0', { weight: 600 }) + circ(68, 59, 2.6, '#4f9e5a', { w: 0.5 })), v('Benchtop centrifuge', '#e3e9ee', [['blue', '#d5e2f0']]));
  subject('Thermocycler', LE, 'thermocycler PCR machine thermal cycler', '#e1e7ec', [110, 80], (c) =>
    part('body', rect(8, 22, 94, 52, 4, c)) + part('lid', path('M8 26 Q8 12 22 12 H88 Q102 12 102 26 Z', '#c7d1d9')) + part('screen', rect(16, 34, 34, 22, 2, '#2f3b4d') + stroke('M20 50 L26 42 L32 50 L38 42 L44 50', '#7fd1a0', 1.2))
    + part('buttons', [60, 70, 80, 90].map((x) => circ(x, 46, 3, '#9aa7b1', { w: 0.6 })).join('')) + part('vent', [60, 66, 72, 78, 84, 90].map((x) => stroke(`M${x} 62 V68`, '#aab6bf', 1.2)).join('')), v('Thermocycler', '#e1e7ec', [['blue', '#d6e2ef']]));
  subject('Light microscope', LE, 'microscope light microscope compound brightfield', '#e6ebef', [80, 110], (c) =>
    part('base', rect(12, 96, 56, 10, 3, '#3d4a5c')) + part('arm', path('M50 98 V40 Q50 22 36 18 L32 26 Q42 30 42 40 V98 Z', c)) + part('stage', rect(14, 66, 40, 5, 1, '#5d6b7c'))
    + part('head', path('M20 8 L36 4 L40 16 L24 22 Z', c) + rect(18, 22, 10, 14, 2, '#c7d1d9')) + part('objectives', rect(20, 36, 6, 14, 1.5, '#d0a24a') + rect(28, 34, 5, 12, 1.5, '#c4cdd4'))
    + part('eyepiece', rect(14, 2, 8, 10, 2, '#3d4a5c', { tf: 'rotate(-18 18 7)' })) + part('focus', circ(48, 74, 6, '#9aa7b1')), v('Light microscope', '#e6ebef', [['dark', '#5d6b7c']]));
  subject('Flow cytometer', LE, 'flow cytometer cytometry FACS analyser', '#e3e9ee', [120, 80], (c) =>
    part('body', rect(6, 18, 108, 56, 5, c)) + part('panel', rect(6, 18, 108, 12, 5, '#3d7fc4')) + part('sample port', rect(18, 40, 16, 22, 2, '#c7d1d9') + rect(23, 46, 6, 14, 1, '#e8eef2', { w: 0.6 }))
    + part('lasers', [52, 62, 72].map((x, k) => circ(x, 52, 3.4, ['#e3664f', '#4f9e5a', '#7a63c2'][k], { w: 0.6 })).join('')) + part('display', rect(84, 40, 22, 20, 2, '#2f3b4d') + [0, 1, 2, 3, 4, 5].map((k) => dot(88 + (k * 7) % 16, 44 + (k * 5) % 12, 1, '#7fd1a0')).join('')), v('Flow cytometer', '#e3e9ee', [['grey', '#d9dee2']]));
  subject('DNA sequencer (benchtop)', LE, 'sequencer DNA sequencing machine benchtop NGS', '#e5eaee', [110, 90], (c) =>
    part('body', rect(10, 14, 90, 70, 6, c)) + part('screen', rect(20, 22, 44, 30, 2, '#2f3b4d') + [0, 1, 2, 3].map((k) => rect(24, 26 + k * 6, 20 + k * 4, 3, 1, ['#e3664f', '#4f9e5a', '#3d7fc4', '#e0a23e'][k], { w: 0 })).join(''))
    + part('door', rect(20, 58, 70, 18, 2, '#cfd8df') + stroke('M50 67 H60', '#8d99a6', 2)) + part('status', rect(72, 22, 18, 4, 2, '#4f9e5a', { w: 0 })), v('DNA sequencer (benchtop)', '#e5eaee', [['dark', '#4a5566']]));
  subject('CO2 incubator', LE, 'CO2 incubator cell culture incubator', '#e6ebef', [90, 110], (c) =>
    part('body', rect(8, 6, 74, 98, 4, c)) + part('door', rect(14, 12, 54, 86, 3, '#eef2f5')) + part('shelves', [36, 58, 80].map((y) => stroke(`M18 ${y} H64`, '#b6c3cc', 1.4)).join(''))
    + part('flasks', rect(22, 28, 16, 7, 1, '#f0a6a6', { w: 0.6 }) + rect(42, 50, 16, 7, 1, '#f0a6a6', { w: 0.6 })) + part('panel', rect(70, 14, 8, 24, 2, '#3d4a5c') + text(74, 22, '37', 4.6, '#9fe3b0')), v('CO2 incubator', '#e6ebef', [['grey', '#d9dee2']]));
  subject('Biosafety cabinet', LE, 'biosafety cabinet laminar flow hood tissue culture hood', '#e3e9ee', [110, 100], (c) =>
    part('body', rect(6, 6, 98, 70, 4, c)) + part('sash', rect(14, 22, 82, 38, 2, '#cfe3ef', { op: 0.9 })) + part('top', rect(6, 6, 98, 12, 4, '#cfd8df') + stroke('M20 12 H90', '#9aa7b1', 1))
    + part('work surface', rect(14, 60, 82, 8, 1, '#aab6bf')) + part('stand', rect(14, 76, 6, 20, 1, '#8d99a6') + rect(90, 76, 6, 20, 1, '#8d99a6')), v('Biosafety cabinet', '#e3e9ee', [['blue', '#d6e2ef']]));

  // ---- Organisms ----
  subject('Laboratory mouse', OR, 'mouse lab mouse rodent animal model', '#c9c3bd', [110, 70], (c) =>
    part('tail', stroke('M14 48 C4 46 2 36 10 30', '#e8b4a4', 2)) + part('body', path('M14 48 C12 32 30 20 54 22 C70 23 80 28 88 36 C96 40 104 42 104 48 C104 54 94 56 86 56 H24 C18 56 14 54 14 48 Z', c))
    + part('ear', ell(80, 28, 7, 8, '#e8b4a4')) + part('eye', dot(92, 40, 1.8, '#2b2b2b')) + part('nose', dot(104, 47, 1.6, '#e48b9b')) + part('feet', stroke('M34 56 v6 M70 56 v6', '#e8b4a4', 2.4)), v('Laboratory mouse', '#c9c3bd', [['white', '#f2eeea'], ['black', '#5a5550'], ['brown', '#a88466']]));
  subject('Zebrafish', OR, 'zebrafish Danio rerio fish model organism', '#e8d9a6', [120, 50], (c) =>
    part('tail', path('M92 25 L114 12 L110 25 L114 38 Z', L(c, 0.1))) + part('body', path('M8 26 C18 12 50 12 92 22 V28 C50 38 18 38 8 26 Z', c))
    + part('stripes', [18, 24, 30].map((y) => stroke(`M20 ${y} Q56 ${y - 2} 96 ${y < 24 ? 23 : y > 24 ? 27 : 25}`, '#4d6fb0', 1.6)).join('')) + part('eye', circ(16, 24, 2.4, '#2b2b2b', { w: 0.5 })), v('Zebrafish', '#e8d9a6', [['casper', '#f2e6d8']]));
  subject('Fruit fly (Drosophila)', OR, 'Drosophila melanogaster fruit fly insect model organism', '#d9a25d', [100, 80], (c) =>
    part('wings', ell(36, 30, 26, 10, '#e4eef5', { rot: -20, op: 0.9 }) + ell(64, 30, 26, 10, '#e4eef5', { rot: 20, op: 0.9 })) + part('legs', stroke('M42 46 L30 60 M44 50 L36 66 M58 46 L70 60 M56 50 L64 66 M46 52 L42 70 M54 52 L58 70', '#5a4632', 1.2))
    + part('abdomen', ell(50, 58, 9, 14, c) + stroke('M42 56 H58 M42 62 H58', '#5a4632', 1.4)) + part('thorax', ell(50, 42, 9, 8, D(c, 0.06))) + part('head', circ(50, 30, 6, c) + circ(45, 28, 3.2, '#c8352e', { w: 0.5 }) + circ(55, 28, 3.2, '#c8352e', { w: 0.5 })), v('Fruit fly (Drosophila)', '#d9a25d'));
  subject('C. elegans', OR, 'C. elegans Caenorhabditis nematode worm model organism', '#e6d3b4', [120, 50], (c) =>
    part('body', path(K.taper([[6, 30], [30, 20], [60, 30], [90, 22], [114, 28]], 6, 1.5), c)) + part('pharynx', ell(20, 25, 5, 2.2, D(c, 0.15), { rot: -20 })) + part('gut', stroke('M28 22 Q44 26 60 29 T92 24', D(c, 0.12), 1.4)), v('C. elegans', '#e6d3b4', [['GFP', '#bfe0a6']]));
  subject('Arabidopsis plant', PL, 'Arabidopsis thaliana plant rosette model plant', '#6aa874', [90, 100], (c) =>
    part('stem', stroke('M45 66 Q44 40 46 10 M46 32 Q54 26 60 18 M45 44 Q36 38 32 30', '#5e8f4e', 1.6)) + part('flowers', [[46, 8], [60, 16], [32, 28]].map(([x, y]) => circ(x, y, 3, '#f7f2df', { w: 0.6 })).join(''))
    + part('rosette', [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = k * 0.785 + 0.3; return ell(45 + Math.cos(a) * 14, 70 + Math.sin(a) * 7, 13, 5.5, k % 2 ? c : L(c, 0.12), { rot: a * 57.3 }); }).join(''))
    + part('pot', path('M24 78 H66 L62 98 H28 Z', '#c47a4c')), v('Arabidopsis plant', '#6aa874'));
  subject('Leaf', PL, 'leaf plant leaf veins photosynthesis', '#6fae5e', [90, 100], (c) =>
    part('leaf', path('M45 6 C70 22 80 50 60 78 C54 86 48 90 45 92 C42 90 36 86 30 78 C10 50 20 22 45 6 Z', c))
    + part('veins', stroke('M45 10 V96 M45 30 L58 22 M45 30 L32 22 M45 46 L62 36 M45 46 L28 36 M45 62 L60 54 M45 62 L30 54', L(c, 0.3), 1.2)), v('Leaf', '#6fae5e', [['autumn', '#d9883e'], ['red', '#c95a4c']]));
  subject('Seedling', PL, 'seedling germination sprout plant cotyledon', '#7bb466', [70, 100], (c) =>
    part('soil', path('M4 70 Q35 64 66 70 V96 H4 Z', '#9a6b4f')) + part('roots', stroke('M35 70 V92 M35 78 l-8 8 M35 82 l7 7', '#e9d9b8', 1.4)) + part('stem', stroke('M35 70 Q33 50 35 34', '#5e8f4e', 2.4))
    + part('cotyledons', ell(24, 32, 12, 6, c, { rot: -20 }) + ell(46, 32, 12, 6, L(c, 0.08), { rot: 20 })), v('Seedling', '#7bb466'));
  subject('Tree', PL, 'tree deciduous forest ecology', '#6aa874', [90, 110], (c, r) =>
    part('trunk', path('M40 104 L42 60 L36 48 L42 52 L45 40 L48 52 L54 48 L48 60 L50 104 Z', '#8a5a3c')) + part('canopy', [[45, 34, 24], [26, 44, 16], [64, 44, 16], [36, 22, 14], [56, 22, 14]].map(([x, y, s]) => blob(x, y, s, s * 0.9, c, r)).join('')), v('Tree', '#6aa874', [['autumn', '#d9883e'], ['pine', '#3f7f5a']]));

  // ---- Clinical and people ----
  subject('Pill capsule', CL, 'capsule pill drug medicine oral', '#e3664f', [80, 50], (c) =>
    part('capsule', path('M24 10 H40 V40 H24 Q10 40 10 25 Q10 10 24 10 Z', c) + path('M40 10 H56 Q70 10 70 25 Q70 40 56 40 H40 Z', '#f3efe8')), v('Pill capsule', '#e3664f', [['blue', '#5b7fc7'], ['green', '#4f9e5a'], ['yellow', '#e0a23e']]));
  subject('IV drip bag', CL, 'IV bag intravenous infusion drip saline', '#dcebf3', [60, 110], (c) =>
    part('hanger', stroke('M30 2 V8', '#8d99a6', 1.4)) + part('bag', path('M12 8 H48 Q52 8 52 12 V62 Q52 72 40 76 H20 Q8 72 8 62 V12 Q8 8 12 8 Z', c)) + part('fluid', path('M10 30 H50 V62 Q50 70 40 74 H20 Q10 70 10 62 Z', '#f0e3a0', { w: 0.6 }))
    + part('label', rect(18, 14, 24, 12, 1, '#ffffff', { w: 0.6 })) + part('line', rect(26, 76, 8, 10, 1, '#c4cdd4') + stroke('M30 86 Q30 100 40 108', '#b6c9d3', 1.6)), v('IV drip bag', '#dcebf3'));
  subject('Stethoscope', CL, 'stethoscope doctor clinical examination', '#4d5b6e', [90, 100], (c) =>
    part('tubing', stroke('M24 8 V30 Q24 52 45 52 Q66 52 66 30 V8 M45 52 V70 Q45 86 60 86', c, 3)) + part('earpieces', circ(24, 8, 3, '#c4cdd4') + circ(66, 8, 3, '#c4cdd4')) + part('chestpiece', circ(66, 86, 10, '#c4cdd4') + circ(66, 86, 6, '#e8eef2')), v('Stethoscope', '#4d5b6e', [['blue', '#3d6fb6']]));
  subject('Scientist', PE, 'scientist researcher person lab coat', '#f2f4f6', [70, 110], (c) =>
    part('body', path('M12 106 V70 Q12 54 35 52 Q58 54 58 70 V106 Z', c)) + part('shirt', path('M30 52 L35 70 L40 52 Z', '#5b7fc7')) + part('lapels', stroke('M30 52 L35 72 L40 52', '#c4cdd4', 1))
    + part('head', circ(35, 34, 14, '#e8b98f')) + part('hair', path('M21 32 Q22 16 35 16 Q48 16 49 30 Q44 24 35 24 Q26 24 21 32 Z', '#4a3a2e')) + part('glasses', stroke('M27 35 h6 M37 35 h6 M33 35 h4', '#3d4a5c', 1.2) + circ(30, 35, 3.4, 'none', { stroke: '#3d4a5c', w: 1 }) + circ(40, 35, 3.4, 'none', { stroke: '#3d4a5c', w: 1 })),
  v('Scientist', '#f2f4f6', [['blue coat', '#cfe0ef'], ['green scrubs', '#9fd0b8']]));
  subject('Patient in bed', PE, 'patient hospital bed clinical person', '#cfe0ef', [110, 70], (c) =>
    part('bed', rect(6, 40, 98, 10, 2, '#c4cdd4') + rect(6, 24, 6, 40, 1, '#8d99a6') + rect(98, 34, 6, 30, 1, '#8d99a6')) + part('blanket', path('M30 40 Q30 28 50 28 H96 V44 H30 Z', c)) + part('pillow', ell(22, 36, 10, 5, '#ffffff'))
    + part('head', circ(24, 28, 7, '#e8b98f')), v('Patient in bed', '#cfe0ef', [['green', '#cfe5cf']]));

  // ---- Data and diagrams ----
  const axes = (o = {}) => stroke('M12 8 V72 H92', o.c || '#5d6b7c', 1.4);
  subject('Bar chart', DA, 'bar chart graph plot data', '#5b7fc7', [100, 80], (c) => part('axes', axes()) + part('bars', [[20, 40], [36, 22], [52, 50], [68, 30]].map(([x, y], k) => rect(x, y, 11, 72 - y, 1, k % 2 ? L(c, 0.3) : c)).join('')), v('Bar chart', '#5b7fc7', [['green', '#4f9e5a'], ['orange', '#e0883e']]));
  subject('Volcano plot', DA, 'volcano plot differential expression significance fold change', '#8d99a6', [100, 80], (c, r) => part('axes', axes()) + part('points', Array.from({ length: 60 }, () => { const x = (r() - 0.5) * 2, y = Math.abs(x) * (40 + r() * 20) + r() * 10; const col = y > 30 && x > 0.3 ? '#d1584f' : y > 30 && x < -0.3 ? '#3d6fb6' : c; return dot(52 + x * 36, 70 - y, 1.6, col); }).join('')));
  subject('Kaplan–Meier curve', DA, 'Kaplan-Meier survival curve plot clinical', '#3d6fb6', [100, 80], (c) => part('axes', axes()) + part('curves', stroke('M12 12 H26 V20 H40 V28 H58 V34 H76 V40 H90', c, 1.8) + stroke('M12 12 H22 V28 H34 V42 H48 V54 H66 V60 H90', '#d1584f', 1.8)));
  subject('UMAP plot', DA, 'UMAP t-SNE single-cell clusters embedding plot', '#5b7fc7', [100, 80], (c, r) => part('axes', axes()) + part('clusters', [[34, 26, '#3d6fb6'], [64, 30, '#d1584f'], [44, 56, '#4f9e5a'], [76, 56, '#e0a23e']].map(([cx, cy, col]) => Array.from({ length: 22 }, () => dot(cx + (r() - 0.5) * 18, cy + (r() - 0.5) * 14, 1.5, col)).join('')).join('')));
  subject('Heatmap', DA, 'heatmap expression matrix clustered', '#d1584f', [90, 80], (c, r) => part('cells', Array.from({ length: 48 }, (_, k) => { const t = r(); return rect(10 + (k % 8) * 9, 10 + Math.floor(k / 8) * 10, 9, 10, 0, t > 0.5 ? L(c, 1 - (t - 0.5) * 2) : L('#3d6fb6', t * 2), { w: 0 }); }).join('')));
  subject('Phylogenetic tree', DA, 'phylogenetic tree phylogeny evolution clade dendrogram', '#5d6b7c', [100, 80], (c) => part('tree', stroke('M10 40 H22 M22 18 V62 M22 18 H44 M22 62 H40 M44 10 V26 M44 10 H88 M44 26 H66 M66 20 V32 M66 20 H88 M66 32 H88 M40 52 V72 M40 52 H88 M40 72 H88', c, 1.6)) + part('tips', [10, 20, 32, 52, 72].map((y) => circ(88, y, 2.4, '#5b7fc7', { w: 0.5 })).join('')));
  subject('Inhibition arrow', DA, 'inhibition arrow T-bar blocks inhibits diagram', '#5d6b7c', [100, 40], (c) => part('arrow', stroke('M8 20 H86', c, 2.6) + stroke('M88 8 V32', c, 3)), v('Inhibition arrow', '#5d6b7c', [['red', '#d1584f']]));
  subject('Activation arrow', DA, 'activation arrow promotes diagram pathway', '#5d6b7c', [100, 40], (c) => part('arrow', stroke('M8 20 H80', c, 2.6) + path('M78 11 L94 20 L78 29 Z', c)), v('Activation arrow', '#5d6b7c', [['green', '#4f9e5a']]));
})();
