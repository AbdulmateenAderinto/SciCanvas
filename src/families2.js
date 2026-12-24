// Icon families, batch 1b: antibodies and engineered formats, immune receptors and soluble immune molecules
// (FamilyKit). Antibodies are built from Ig domains; label, colour and conjugate options are variants.
(() => {
  const FK = globalThis.FamilyKit, K = globalThis.RefinedKit;
  if (!FK || !K) return;
  const { subject, recolours, antibody, domain, L, D } = FK;
  const { circ, ell, stroke, dot, part, path, rect, f, G, line, smooth, wob } = K;
  const AB = 'Antibodies & formats', RC = 'Immune receptors', SOL = 'Immune molecules';
  const LABELS = [['FITC', '#3f9e48'], ['PE', '#e8843b'], ['APC', '#c2509e'], ['biotin', '#d9a12b'], ['HRP', '#8a5a3c'], ['gold', '#e6b422']];
  const labelled = (name, kind, extra = {}) => LABELS.map(([lb, col]) => ({ name: `${name}, ${lb}-labelled`, label: lb, tags: `${lb} conjugate labelled detection`, opt: { ...extra, kind, label: col } }));
  const abIcon = (name, tags, heavy, o, variants = [], vb = [90, 90], at = [45, 47], sc = 1.75) =>
    subject(name, AB, `${tags} antibody immunoglobulin`, heavy, vb, (c, r, v) => part('antibody', antibody(at[0], at[1], sc, 0, { heavy: c, ...o, ...v })), variants);

  // ---- Isotypes and subclasses ----
  abIcon('IgG antibody', 'IgG immunoglobulin G monoclonal', '#5b7fc7', { kind: 'igg' }, [...labelled('IgG antibody', 'igg'), ...recolours('IgG antibody', [['red', '#d9625a'], ['green', '#4f9e5a'], ['purple', '#8a6cc8'], ['orange', '#e0883e']])]);
  abIcon('IgG1 antibody', 'IgG1 subclass', '#4f78c4', { kind: 'igg' });
  abIcon('IgG2 antibody', 'IgG2 subclass', '#5f86cf', { kind: 'igg' });
  abIcon('IgG3 antibody (long hinge)', 'IgG3 subclass extended hinge', '#6a8fd3', { kind: 'igg3' }, [], [90, 104], [45, 50]);
  abIcon('IgG4 antibody', 'IgG4 subclass Fab-arm exchange', '#7896d5', { kind: 'igg' });
  abIcon('IgE antibody', 'IgE immunoglobulin E allergy mast cell', '#8b5cc6', { kind: 'ige' }, recolours('IgE antibody', [['blue', '#5b7fc7']]), [90, 104], [45, 48]);
  abIcon('IgD antibody', 'IgD immunoglobulin D naive B cell', '#3f9e8f', { kind: 'igg3' }, [], [90, 104], [45, 50]);
  abIcon('IgM monomer', 'IgM monomer membrane BCR', '#c2509e', { kind: 'igm' }, [], [90, 104], [45, 48]);
  abIcon('Heavy-chain-only antibody', 'camelid heavy chain only antibody HCAb llama alpaca VHH', '#c98a3c', { kind: 'hcab' }, [], [90, 80], [45, 40]);
  abIcon('Fab fragment', 'Fab antigen-binding fragment papain', '#5b7fc7', { kind: 'fab' }, labelled('Fab fragment', 'fab'), [60, 60], [16, 50], 1.9);
  abIcon("F(ab')2 fragment", "F(ab')2 pepsin bivalent fragment", '#5b7fc7', { kind: 'fab2' }, [], [90, 64], [45, 52]);
  abIcon('Fc fragment', 'Fc crystallisable fragment effector', '#5b7fc7', { kind: 'fc' }, [], [50, 60], [25, 8], 2);
  abIcon('scFv', 'single-chain variable fragment scFv linker VH VL', '#5b7fc7', { kind: 'scfv' }, labelled('scFv', 'scfv').slice(0, 3), [60, 40], [18, 20], 1.6);
  abIcon('Nanobody (VHH)', 'nanobody VHH single domain antibody sdAb camelid', '#c98a3c', { kind: 'vhh' }, recolours('Nanobody (VHH)', [['blue', '#5b7fc7'], ['green', '#4f9e5a']]), [40, 40], [20, 20], 1.8);
  abIcon('Bispecific IgG', 'bispecific antibody knobs-into-holes two specificities', '#5b7fc7', { kind: 'igg', heavy2: '#d9625a', light2: '#f0a7a2' });
  abIcon('Antibody-drug conjugate', 'ADC antibody drug conjugate payload linker cytotoxic', '#5b7fc7', { kind: 'igg', drug: '#d9534f' }, recolours('Antibody-drug conjugate', [['green payload', '#4f9e5a']]).map((v) => ({ ...v, color: '#5b7fc7', opt: { drug: v.color } })));
  abIcon('Radiolabelled antibody', 'radioimmunoconjugate radiolabelled antibody isotope PET imaging', '#5b7fc7', { kind: 'igg', label: '#f2c94c' });

  // Multimers and engineered formats drawn from several units
  subject('IgM pentamer', AB, 'IgM pentamer J chain immunoglobulin M complement', '#c2509e', [110, 110], (c) => {
    let s = '';
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 - Math.PI / 2; s += antibody(55 + Math.cos(a) * 20, 55 + Math.sin(a) * 20, 0.82, (a * 180) / Math.PI + 270, { heavy: c, kind: 'igm' }); }
    return part('antibodies', s) + part('J chain', circ(55, 55, 4.5, '#d9a12b', { w: 0.8 }));
  }, recolours('IgM pentamer', [['blue', '#5b7fc7'], ['purple', '#8a6cc8']]));
  subject('IgM hexamer', AB, 'IgM hexamer complement activation', '#b4468f', [110, 110], (c) => {
    let s = '';
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 - Math.PI / 2; s += antibody(55 + Math.cos(a) * 21, 55 + Math.sin(a) * 21, 0.74, (a * 180) / Math.PI + 270, { heavy: c, kind: 'igm' }); }
    return part('antibodies', s);
  });
  subject('IgA dimer (secretory IgA)', AB, 'secretory IgA sIgA dimer J chain secretory component mucosal', '#2a9fd4', [110, 80], (c) => part('antibodies', antibody(34, 38, 0.95, -60, { heavy: c }) + antibody(76, 38, 0.95, 60, { heavy: c }))
    + part('J chain', circ(55, 52, 4.5, '#d9a12b', { w: 0.8 })) + part('secretory component', stroke('M30 58 C44 70 66 70 80 58', line('#f2c94c'), 4.4) + stroke('M30 58 C44 70 66 70 80 58', '#f2c94c', 3)));
  subject('IgA monomer', AB, 'IgA monomer serum', '#2a9fd4', [80, 90], (c) => part('antibody', antibody(40, 46, 1.25, 0, { heavy: c })));
  subject('BiTE (bispecific T-cell engager)', AB, 'BiTE bispecific T cell engager tandem scFv blinatumomab CD3 CD19', '#5b7fc7', [90, 40], (c) => part('anti-target scFv', antibody(14, 20, 1.3, 0, { kind: 'scfv', heavy: c })) + part('linker', stroke('M40 22 q6 -8 12 0', '#7a8691', 1.3)) + part('anti-CD3 scFv', antibody(54, 20, 1.3, 0, { kind: 'scfv', heavy: '#d9625a' })));
  subject('Diabody', AB, 'diabody bivalent scFv dimer', '#5b7fc7', [70, 50], (c) => part('diabody', antibody(14, 22, 1.3, 0, { kind: 'scfv', heavy: c }) + antibody(52, 30, 1.3, 180, { kind: 'scfv', heavy: L(c, 0.2) })));
  subject('Fc-fusion protein', AB, 'Fc fusion protein receptor-Fc etanercept abatacept decoy', '#5b7fc7', [80, 90], (c) => part('fusion partner', circ(24, 18, 9, '#4f9e5a') + circ(56, 18, 9, '#4f9e5a')) + part('Fc', antibody(40, 34, 1.4, 0, { kind: 'fc', heavy: c })) + stroke('M28 25 L35 33 M52 25 L45 33', '#7a8691', 1.3));
  subject('Antibody bound to antigen', AB, 'antibody antigen complex epitope binding immune complex', '#5b7fc7', [80, 90], (c) => part('antibody', antibody(40, 52, 1.25, 0, { heavy: c })) + part('antigen', K.body(wob(40, 14, 16, 10, K.rng(5), { amp: 0.08 }), '#e3664f')));
  subject('Immune complex', AB, 'immune complex antigen antibody lattice', '#5b7fc7', [110, 100], (c) => {
    let s = '';
    [[30, 30], [80, 30], [55, 72]].forEach(([x, y]) => { s += K.body(wob(x, y, 9, 8, K.rng(x), { amp: 0.08 }), '#e3664f'); });
    s += antibody(55, 28, 0.8, 90, { heavy: c }) + antibody(40, 52, 0.8, -30, { heavy: c }) + antibody(70, 52, 0.8, 30, { heavy: c });
    return part('complex', s);
  });

  // ---- Receptors: drawn across a membrane band (outside up) ----
  const MEM = (w = 100, y = 62) => part('membrane', rect(0, y, w, 12, 0, '#f3dfa2', { stroke: '#d8bb63', w: 0.8 }) + stroke(`M0 ${y + 6} H${w}`, '#e2c97b', 0.6, { dash: '2 2' }));
  const rc = (name, tags, color, vb, draw, variants) => subject(name, RC, `${tags} receptor membrane`, color, vb, (c, r, v) => MEM(vb[0]) + part('receptor', G(draw(c, r, v), `translate(${vb[0] / 2} 68) scale(1.25) translate(${-vb[0] / 2} -68)`)), variants);
  const stalk = (x, y0, y1, c, w = 4) => K.tube([[x, y0], [x, y1]], w * 1.3, c);
  const ig = (x, y, c, rot = 90) => domain(x, y, 7.2, 5.8, c, rot);

  rc('BCR complex', 'B cell receptor membrane IgM Ig-alpha Ig-beta CD79a CD79b ITAM', '#c2509e', [100, 100], (c) => antibody(50, 34, 1.1, 0, { heavy: c, kind: 'igm' }) + stalk(42, 58, 82, '#e3a04f', 3.4) + stalk(58, 58, 82, '#e3a04f', 3.4) + circ(42, 86, 2.6, '#e3a04f') + circ(58, 86, 2.6, '#e3a04f'));
  rc('TCR-CD3 complex', 'T cell receptor TCR alpha beta CD3 epsilon gamma delta zeta ITAM', '#3f8f86', [100, 100], (c) => ig(44, 30, c) + ig(56, 30, L(c, 0.35)) + ig(44, 44, c) + ig(56, 44, L(c, 0.35)) + stalk(44, 50, 80, c, 2.6) + stalk(56, 50, 80, L(c, 0.35), 2.6)
    + ig(26, 50, '#e3a04f') + ig(74, 50, '#e3a04f') + stalk(26, 55, 82, '#e3a04f', 2.4) + stalk(74, 55, 82, '#e3a04f', 2.4) + stalk(48, 70, 92, '#8a6cc8', 2.2) + stalk(52, 70, 92, '#8a6cc8', 2.2));
  rc('CD4 co-receptor', 'CD4 co-receptor helper T cell MHC II', '#6fb36f', [60, 100], (c) => [18, 30, 42, 54].map((y, k) => ig(30 + (k % 2 ? 3 : -3), y, k ? L(c, 0.15) : c)).join('') + stalk(30, 58, 86, c, 3));
  rc('CD8 co-receptor', 'CD8 alpha beta co-receptor cytotoxic T cell MHC I', '#4f8f4a', [60, 100], (c) => ig(24, 26, c) + ig(36, 26, L(c, 0.3)) + stalk(24, 31, 86, c, 2.6) + stalk(36, 31, 86, L(c, 0.3), 2.6));
  const pair = (name, tags, color, vb = [60, 100]) => rc(name, tags, color, vb, (c) => ig(24, 34, c) + ig(36, 34, c) + stalk(24, 39, 86, c, 2.6) + stalk(36, 39, 86, c, 2.6));
  const single = (name, tags, color, n = 1, vb = [50, 100]) => rc(name, tags, color, vb, (c) => Array.from({ length: n }, (_, k) => ig(25, 34 - k * 11, k ? L(c, 0.15 * k) : c)).join('') + stalk(25, 39, 86, c, 3));
  pair('CD28', 'CD28 costimulation B7 CD80 CD86', '#4f9e8f');
  pair('CTLA-4', 'CTLA-4 CD152 checkpoint inhibitory ipilimumab', '#d9625a');
  single('PD-1', 'PD-1 CD279 programmed death checkpoint nivolumab pembrolizumab', '#d9534f');
  single('PD-L1', 'PD-L1 CD274 ligand checkpoint tumour atezolizumab', '#e8843b', 2);
  single('LAG-3', 'LAG-3 CD223 checkpoint', '#c96bb3', 4);
  single('TIM-3', 'TIM-3 HAVCR2 checkpoint', '#b4468f');
  single('TIGIT', 'TIGIT checkpoint CD155', '#8a6cc8');
  single('ICOS', 'ICOS inducible costimulator Tfh', '#4f9e5a');
  single('CD80 / CD86 (B7)', 'B7 CD80 CD86 costimulatory ligand antigen-presenting cell', '#e0a23e', 2);
  rc('CD40', 'CD40 TNF receptor B cell activation', '#5b7fc7', [50, 100], (c) => [22, 34, 46].map((y) => K.body(wob(25, y, 6, 4.6, K.rng(y), { amp: 0.05 }), c)).join('') + stalk(25, 50, 86, c, 3));
  rc('CD40L', 'CD40 ligand CD154 T cell help trimer', '#4f9e5a', [60, 100], (c) => [22, 30, 38].map((x) => K.body(wob(x, 30, 6, 13, K.rng(x), { amp: 0.04 }), x === 30 ? L(c, 0.2) : c)).join('') + stalk(30, 44, 86, c, 3));
  rc('MHC class I with peptide', 'MHC class I HLA-A HLA-B HLA-C beta-2 microglobulin peptide CD8 antigen presentation', '#8a6cc8', [70, 100], (c) => ig(28, 50, c) + ig(28, 36, c) + K.body(wob(34, 22, 12, 6, K.rng(2), { amp: 0.04 }), c) + ig(44, 48, '#f2c94c') + K.rect(28, 15.5, 12, 3.4, 1.7, '#e3664f', { w: 0.6 }) + stalk(28, 55, 86, c, 3));
  rc('MHC class II with peptide', 'MHC class II HLA-DR DQ DP alpha beta peptide CD4 antigen presentation', '#6f61b8', [70, 100], (c) => ig(28, 46, c) + ig(42, 46, L(c, 0.3)) + K.body(wob(28, 28, 7, 8, K.rng(3), { amp: 0.04 }), c) + K.body(wob(42, 28, 7, 8, K.rng(4), { amp: 0.04 }), L(c, 0.3)) + K.rect(28, 17.5, 14, 3.4, 1.7, '#e3664f', { w: 0.6 }) + stalk(28, 51, 86, c, 2.6) + stalk(42, 51, 86, L(c, 0.3), 2.6));
  rc('CD1d with lipid', 'CD1d lipid antigen NKT presentation', '#a07ac0', [70, 100], (c) => ig(28, 50, c) + ig(28, 36, c) + K.body(wob(34, 22, 12, 6, K.rng(9), { amp: 0.04 }), c) + ig(44, 48, '#f2c94c') + stroke('M30 15 q4 -6 8 0 t8 0', '#e3a04f', 1.6) + stalk(28, 55, 86, c, 3));
  const horse = (c, x = 40, flip = 1) => { const pts = []; for (let k = 0; k <= 12; k++) { const a = Math.PI * (0.15 + 0.7 * (k / 12)); pts.push([x + Math.cos(a) * 16 * flip, 44 - Math.sin(a) * 26]); } return K.tube(pts, 7, c, { hi: true }) + [0, 3, 6, 9, 12].map((k) => dot(pts[k][0], pts[k][1], 1.2, L(c, 0.55))).join(''); };
  rc('Toll-like receptor dimer', 'TLR toll-like receptor leucine-rich repeat horseshoe dimer PAMP innate immunity TLR4 TLR2', '#e0883e', [100, 100], (c) => horse(c, 40, -1) + horse(L(c, 0.2), 60, 1) + stalk(40, 48, 84, c, 2.6) + stalk(60, 48, 84, L(c, 0.2), 2.6) + circ(40, 90, 4.6, c) + circ(60, 90, 4.6, L(c, 0.2)),
    ['TLR1', 'TLR2', 'TLR4', 'TLR5', 'TLR6'].map((t) => ({ name: `${t} dimer`, label: t, tags: t })));
  rc('Fc gamma receptor', 'Fc gamma receptor FcγR CD16 CD32 CD64 ADCC phagocytosis', '#4f9e8f', [50, 100], (c) => ig(25, 24, c) + ig(25, 36, L(c, 0.15)) + stalk(25, 40, 86, c, 3), ['CD16 (FcγRIII)', 'CD32 (FcγRII)', 'CD64 (FcγRI)'].map((t) => ({ name: t, label: t, tags: t })));
  rc('Fc epsilon receptor I with IgE', 'FcεRI high-affinity IgE receptor mast cell basophil allergy', '#8b5cc6', [80, 100], (c) => antibody(40, 14, 0.72, 0, { heavy: c, kind: 'ige' }) + ig(34, 44, '#4f9e8f') + ig(46, 44, '#4f9e8f') + stalk(40, 50, 86, '#4f9e8f', 3));
  rc('FcRn', 'neonatal Fc receptor FcRn IgG recycling half-life', '#6f61b8', [70, 100], (c) => ig(28, 50, c) + ig(28, 36, c) + K.body(wob(34, 22, 12, 6, K.rng(12), { amp: 0.04 }), c) + ig(44, 48, '#f2c94c') + stalk(28, 55, 86, c, 3));
  rc('Cytokine receptor (type I)', 'type I cytokine receptor common gamma chain IL-2R IL-7R JAK STAT', '#5b7fc7', [80, 100], (c) => ig(30, 26, c) + ig(30, 40, c) + ig(50, 26, L(c, 0.3)) + ig(50, 40, L(c, 0.3)) + stalk(30, 45, 86, c, 3) + stalk(50, 45, 86, L(c, 0.3), 3) + circ(30, 92, 4, '#e3a04f') + circ(50, 92, 4, '#e3a04f'));
  rc('TNF receptor trimer', 'TNF receptor TNFR1 TNFR2 death receptor trimer', '#d9625a', [80, 100], (c) => [26, 40, 54].map((x) => [22, 34, 46].map((y) => K.body(wob(x, y, 5.2, 4.2, K.rng(x + y), { amp: 0.05 }), c)).join('') + stalk(x, 50, 86, c, 2.6)).join(''));
  rc('Chemokine receptor (GPCR)', 'chemokine receptor CCR7 CXCR4 CXCR5 CCR5 GPCR seven transmembrane G protein', '#4f9e5a', [100, 100], (c) => Array.from({ length: 7 }, (_, k) => K.rect(18 + k * 9.6, 54, 7, 28, 3.5, k % 2 ? L(c, 0.2) : c, { w: 0.8 })).join('') + K.body(wob(50, 94, 14, 5, K.rng(1), { amp: 0.05 }), '#e3a04f'),
    ['CCR7', 'CXCR4', 'CXCR5', 'CCR5'].map((t) => ({ name: `${t} receptor`, label: t, tags: t })));
  rc('Integrin (LFA-1)', 'integrin LFA-1 alpha beta adhesion ICAM-1 VLA-4', '#5b7fc7', [70, 100], (c) => K.body(wob(28, 20, 9, 8, K.rng(2), { amp: 0.04 }), c) + K.body(wob(42, 22, 7, 7, K.rng(3), { amp: 0.04 }), L(c, 0.3)) + K.tube([[28, 28], [24, 50], [28, 86]], 3, c) + K.tube([[42, 28], [46, 50], [42, 86]], 3, L(c, 0.3)));
  rc('ICAM-1', 'ICAM-1 CD54 adhesion molecule endothelium', '#e0a23e', [50, 100], (c) => [10, 21, 32, 43, 54].map((y, k) => ig(25 + (k % 2 ? 2 : -2), y, c)).join('') + stalk(25, 58, 86, c, 3));
  rc('Selectin', 'selectin E-selectin P-selectin L-selectin CD62L leukocyte rolling', '#c96bb3', [50, 100], (c) => K.body(wob(25, 16, 8, 7, K.rng(4), { amp: 0.05 }), c) + [28, 36, 44, 52].map((y) => ell(25, y, 4, 3.2, L(c, 0.25))).join('') + stalk(25, 56, 86, c, 3));
  rc('Chimeric antigen receptor', 'CAR construct scFv hinge transmembrane CD28 4-1BB CD3 zeta', '#e07b39', [60, 110], (c) => antibody(16, 14, 1.2, 0, { kind: 'scfv', heavy: c }) + stalk(30, 24, 86, '#9aa6b2', 2.6) + circ(30, 92, 4, '#4f9e8f') + circ(30, 100, 4, '#8a6cc8') + circ(30, 108, 4, '#e3a04f'));
  rc('Complement receptor (CR2/CD21)', 'complement receptor 2 CR2 CD21 C3d B cell coreceptor', '#9a8a4a', [50, 100], (c) => Array.from({ length: 6 }, (_, k) => ell(25 + (k % 2 ? 2.5 : -2.5), 8 + k * 8, 5, 3.8, c)).join('') + stalk(25, 56, 86, c, 3));

  // ---- Soluble molecules ----
  const sol = (name, tags, color, vb, draw, variants) => subject(name, SOL, `${tags}`, color, vb, (c, r, v) => part('molecule', draw(c, r, v)), variants);
  const bundle = (c, r) => [0, 1, 2, 3].map((k) => K.tube([[18 + k * 9, 16 + (k % 2) * 4], [20 + k * 9, 44 - (k % 2) * 4]], 7, k % 2 ? L(c, 0.2) : c)).join('');
  sol('Cytokine (four-helix bundle)', 'cytokine interleukin four-helix bundle IL-2 IL-4 IL-6 IL-7 IL-21 GM-CSF', '#e8843b', [60, 60], bundle,
    ['IL-2', 'IL-4', 'IL-6', 'IL-10', 'IL-21', 'IFN-γ', 'GM-CSF'].map((t) => ({ name: `${t} (cytokine)`, label: t, tags: t })));
  sol('Chemokine', 'chemokine CCL CXCL small cytokine chemotaxis CXCL13 CCL19 CCL21 CXCL12', '#4f9e5a', [50, 50], (c, r) => K.body(wob(25, 25, 14, 11, r, { amp: 0.1 }), c) + K.tube([[14, 32], [25, 38], [36, 30]], 3.2, L(c, 0.3)),
    ['CXCL12', 'CXCL13', 'CCL19', 'CCL21', 'IL-8 (CXCL8)'].map((t) => ({ name: `${t} chemokine`, label: t, tags: t })));
  sol('TNF trimer', 'tumour necrosis factor TNF alpha trimer inflammation', '#d9534f', [60, 60], (c, r) => [[22, 34], [38, 34], [30, 20]].map(([x, y]) => K.body(wob(x, y, 11, 10, r, { amp: 0.06 }), x === 30 ? L(c, 0.2) : c)).join(''));
  sol('IL-1 (beta-trefoil)', 'interleukin 1 IL-1 beta IL-18 trefoil inflammasome', '#c96bb3', [60, 60], (c, r) => [0, 1, 2].map((k) => { const a = k * 2.09 - 1.57; return K.body(wob(30 + Math.cos(a) * 9, 30 + Math.sin(a) * 9, 10, 8, r, { amp: 0.05, rot: (a * 180) / Math.PI }), k ? L(c, 0.18 * k) : c); }).join(''));
  sol('Type I interferon', 'interferon alpha beta type I IFN antiviral', '#5b7fc7', [60, 60], (c, r) => bundle(c, r) + K.tube([[22, 50], [46, 52]], 5, L(c, 0.35)));
  sol('TGF-beta dimer', 'transforming growth factor beta TGF-β dimer', '#4f9e8f', [70, 50], (c, r) => K.body(wob(24, 25, 15, 10, r, { amp: 0.07, rot: -20 }), c) + K.body(wob(46, 25, 15, 10, r, { amp: 0.07, rot: 20 }), L(c, 0.25)));
  sol('Complement C1q', 'C1q complement classical pathway bouquet of tulips', '#e0a23e', [80, 80], (c) => { let s = ''; for (let k = 0; k < 6; k++) { const a = -2.6 + k * 0.42; s += K.tube([[40, 66], [40 + Math.cos(a) * 16, 66 + Math.sin(a) * 20], [40 + Math.cos(a) * 30, 66 + Math.sin(a) * 50]], 2.4, D(c, 0.05)) + circ(40 + Math.cos(a) * 31, 66 + Math.sin(a) * 52, 5, c); } return s + K.tube([[37, 66], [37, 78]], 3, c) + K.tube([[43, 66], [43, 78]], 3, c); });
  sol('Membrane attack complex', 'membrane attack complex MAC C5b-9 complement pore lysis', '#b4468f', [80, 70], (c) => rect(0, 34, 80, 12, 0, '#f3dfa2', { stroke: '#d8bb63', w: 0.8 }) + Array.from({ length: 7 }, (_, k) => K.rect(14 + k * 7.6, 18, 6, 40, 3, k % 2 ? L(c, 0.25) : c, { w: 0.7 })).join(''));
  sol('C3b opsonin', 'C3b complement opsonin opsonisation', '#e3a04f', [60, 50], (c, r) => K.body(wob(26, 26, 16, 12, r, { amp: 0.08 }), c) + K.body(wob(44, 20, 8, 7, r, { amp: 0.06 }), L(c, 0.25)));
  sol('Perforin pore', 'perforin pore cytotoxic granule target cell lysis', '#d9534f', [80, 70], (c) => rect(0, 34, 80, 12, 0, '#f3dfa2', { stroke: '#d8bb63', w: 0.8 }) + [18, 62].map((x) => K.body(wob(x, 40, 8, 18, K.rng(x), { amp: 0.04 }), c)).join('') + stroke('M30 40 H50', '#7a8691', 0.8, { dash: '2 2' }));
  sol('Granzyme', 'granzyme B serine protease cytotoxic apoptosis', '#c2509e', [50, 50], (c, r) => K.body(wob(25, 25, 16, 13, r, { amp: 0.09 }), c) + circ(30, 20, 3.2, L(c, 0.5), { w: 0.6 }));
  sol('Defensin', 'defensin antimicrobial peptide', '#e0883e', [50, 40], (c, r) => K.tube([[10, 20], [20, 10], [30, 26], [40, 14]], 5, c));
  sol('Peptide antigen', 'peptide antigen epitope T cell', '#e3664f', [60, 24], (c) => Array.from({ length: 9 }, (_, k) => circ(8 + k * 5.5, 12 + (k % 2 ? 2 : -2), 3, k % 3 ? c : L(c, 0.3), { w: 0.6 })).join(''));
  sol('Protein antigen', 'protein antigen immunogen epitope', '#e3664f', [60, 50], (c, r) => K.body(wob(30, 25, 22, 16, r, { amp: 0.1 }), c) + [[18, 16], [40, 14], [44, 32]].map(([x, y]) => circ(x, y, 2.6, '#f2c94c', { w: 0.6 })).join(''), recolours('Protein antigen', [['green', '#4f9e5a'], ['blue', '#5b7fc7']]));
  sol('Hapten-carrier conjugate', 'hapten carrier NP-CGG TNP conjugate immunisation', '#9aa6b2', [60, 50], (c, r) => K.body(wob(30, 28, 20, 15, r, { amp: 0.09 }), c) + [0, 1, 2, 3, 4].map((k) => { const a = k * 1.25; return path(`M${f(30 + Math.cos(a) * 22)} ${f(28 + Math.sin(a) * 17)} l3 -5 l3 5 z`, '#e8843b', { w: 0.6 }); }).join(''));
  sol('Adjuvant (alum particle)', 'alum adjuvant aluminium hydroxide vaccine depot', '#c9d1d8', [60, 50], (c, r) => [[20, 26], [36, 20], [40, 34], [26, 36]].map(([x, y]) => K.body(wob(x, y, 9, 8, r, { amp: 0.12 }), c)).join('') + [[16, 18], [44, 26]].map(([x, y]) => circ(x, y, 2.4, '#e3664f', { w: 0.5 })).join(''));
})();
