// Icon families, batch 1a: immune and blood cells (FamilyKit). Cell types follow the Cell Ontology's haematopoietic
// branch; each is a distinct subject, with colour variants behind it. Drawn from scratch in the house style.
(() => {
  const FK = globalThis.FamilyKit, K = globalThis.RefinedKit;
  if (!FK || !K) return;
  const { subject, recolours, cell, antibody, L, D } = FK;
  const { circ, ell, stroke, dot, part, path, f } = K;
  const CAT = 'Immune cells';
  const VB = [100, 100];
  const BCOL = [['blue', '#9cc6ea'], ['green', '#a9d6b0'], ['purple', '#c3b2e3'], ['peach', '#f3c6a8'], ['grey', '#c9d1d8']];
  // Cell spec: [name, tags, colour, cell options, extra svg(c, r) | null]
  const add = (name, tags, color, o, extra, variants = recolours(name, BCOL.filter(([, c]) => c !== color).slice(0, 3))) =>
    subject(name, CAT, `${tags} immune cell`, color, VB, (c, r) => cell(c, r, { ...o, extra: extra ? extra(c, r) : o.extra }), variants, { zoom: 1.22 });

  const ABS = (n, c = '#e8915a') => (cc, r) => { let s = ''; for (let k = 0; k < n; k++) { const a = -2.6 + k * (2.2 / Math.max(1, n - 1)); s += FK.simpleY(50 + Math.cos(a) * 36, 50 + Math.sin(a) * 36, (a * 180) / Math.PI + 90, c, L(c, 0.45), 0.9); } return s; };
  const BCR = { surf: 'ab', surfN: 9, surfC: '#4d6fb3' };
  const TCR = { surf: 'tcr', surfN: 10, surfC: '#3f8f86' };

  // ---- B lineage ----
  add('Pro-B cell', 'B cell precursor bone marrow progenitor CD19 CD34 VDJ RAG', '#c9d1d8', { rx: 26, nuc: 'round', nucS: 0.72 });
  add('Pre-B cell', 'pre-BCR surrogate light chain VpreB lambda5 bone marrow', '#bcd4ea', { rx: 27, nucS: 0.68, surf: 'lollipop', surfN: 6, surfC: '#7d8fc4' });
  add('Immature B cell', 'immature B cell IgM bone marrow central tolerance', '#acd0ee', { rx: 27, nucS: 0.66, ...BCR, surfN: 6 });
  add('Transitional B cell', 'transitional T1 T2 B cell spleen IgM IgD', '#a3cbee', { rx: 28, nucS: 0.64, ...BCR, surfN: 7 });
  add('Naive B cell', 'naive mature follicular B cell IgM IgD B2 resting', '#b0d4f1', { rx: 27, nucS: 0.78, ...BCR });
  add('Marginal zone B cell', 'marginal zone MZ B cell spleen CD21 high IgM T-independent', '#8fc0e6', { rx: 30, nucS: 0.6, ...BCR, surfN: 11, surf: 'ab' });
  add('B-1 B cell', 'B1 B cell B-1a CD5 peritoneal natural antibody innate-like', '#b2d6ea', { rx: 27, nucS: 0.62, ...BCR, surfN: 7, granules: 6 });
  add('Activated B cell', 'activated B cell blast antigen stimulated CD69 CD86', '#86b9e6', { rx: 32, shape: 'ruffled', nucS: 0.56, ...BCR, surfN: 12, mito: 3 });
  add('Centroblast (dark zone B cell)', 'centroblast germinal centre dark zone proliferating B cell CXCR4 somatic hypermutation AID', '#b9a7dd', { rx: 31, nucS: 0.7, surf: 'ab', surfN: 4 }, (c) => K.dot(46, 46, 2.6, FK.D(FK.nucColour(c), 0.25)) + K.dot(55, 54, 2, FK.D(FK.nucColour(c), 0.25)));
  add('Centrocyte (light zone B cell)', 'centrocyte germinal centre light zone selection B cell CD86 affinity', '#c7b6e6', { rx: 28, nuc: 'kidney', nucS: 0.6, ...BCR, surfN: 9 });
  add('Germinal-centre B cell, dividing', 'germinal centre B cell mitosis division cell cycle', '#b9a7dd', { rx: 31, nuc: 'mitotic', nucS: 0.7 });
  add('Memory B cell', 'memory B cell class-switched IgG CD27 long-lived recall', '#7fb0de', { rx: 27, nucS: 0.66, ...BCR, halo: '#d9a12b' });
  add('Atypical memory B cell', 'atypical memory age-associated ABC CD11c T-bet FcRL5 double negative DN2', '#94a8d8', { rx: 28, nucS: 0.62, ...BCR, surfN: 7, granules: 8 });
  add('Plasmablast', 'plasmablast antibody-secreting cell ASC dividing CD138', '#f0b8a0', { rx: 30, nuc: 'eccentric', nucS: 0.44, nucX: 10, nucY: -6, er: 3, golgi: true, mito: 2 }, ABS(4));
  add('Plasma cell', 'plasma cell antibody-secreting cell ASC CD138 BLIMP1 rough ER', '#f2c5b0', { rx: 32, ry: 27, nuc: 'eccentric', nucS: 0.46, nucX: 12, nucY: -6, er: 4, golgi: true, vesicles: 3 }, ABS(6));
  add('Long-lived plasma cell', 'long-lived plasma cell bone marrow niche survival BCMA', '#ebb8a3', { rx: 32, ry: 27, nuc: 'eccentric', nucS: 0.46, nucX: 12, nucY: -6, er: 4, golgi: true, vesicles: 3 }, ABS(3));
  add('Regulatory B cell', 'regulatory B cell Breg IL-10 CD1d CD5 suppression', '#a7d8cf', { rx: 28, nucS: 0.62, ...BCR, surfN: 7, vesicles: 5, vesC: '#6fbf9f' });
  add('B cell presenting antigen', 'antigen presentation MHC class II B cell T cell help', '#9cc6ea', { rx: 29, nucS: 0.6, surf: 'mhc', surfN: 9, surfC: '#8a74c2' });
  add('B cell binding antigen', 'antigen binding BCR crosslinking B cell activation', '#9cc6ea', { rx: 29, nucS: 0.62, ...BCR }, (c, r) => { let s = ''; for (let k = 0; k < 4; k++) { const a = -2.4 + k * 0.6; s += circ(50 + Math.cos(a) * 46, 50 + Math.sin(a) * 46, 4.2, '#e3664f', { w: 0.8 }); } return s; });
  add('Hybridoma cell', 'hybridoma B cell myeloma fusion monoclonal antibody production', '#f3d39c', { rx: 33, nuc: 'bilobed', nucS: 0.5, er: 3, vesicles: 3 }, ABS(4, '#d98c3a'));
  add('Myeloma cell', 'myeloma multiple myeloma malignant plasma cell cancer', '#e7a7a0', { rx: 31, shape: 'ruffled', nuc: 'eccentric', nucS: 0.5, nucX: 10, er: 3 });
  add('B-cell lymphoma cell', 'lymphoma DLBCL follicular lymphoma malignant B cell cancer', '#d9a3c7', { rx: 32, shape: 'ruffled', nuc: 'kidney', nucS: 0.68, ...BCR, surfN: 6 });
  add('CLL cell', 'chronic lymphocytic leukaemia CLL B cell CD5 smudge', '#b7c3dc', { rx: 26, nuc: 'condensed', nucS: 0.8, ...BCR, surfN: 5 });

  // ---- T lineage ----
  add('Double-negative thymocyte', 'thymocyte DN CD4- CD8- thymus T cell development', '#c9d6cf', { rx: 26, nucS: 0.72 });
  add('Double-positive thymocyte', 'thymocyte DP CD4+ CD8+ thymus positive selection', '#b8d9c4', { rx: 26, nucS: 0.7, ...TCR, surfN: 7 });
  add('Naive CD4 T cell', 'naive CD4 helper T cell Th0 CD45RA CCR7', '#a9d6b0', { rx: 28, nucS: 0.66, ...TCR });
  add('Naive CD8 T cell', 'naive CD8 cytotoxic T cell CD45RA CCR7', '#b4d8a2', { rx: 28, nucS: 0.66, ...TCR, surfC: '#4f8f4a' });
  add('Th1 cell', 'Th1 helper T cell IFN-gamma T-bet CXCR3', '#9fd1a6', { rx: 29, nucS: 0.6, ...TCR, vesicles: 5, vesC: '#d9534f' });
  add('Th2 cell', 'Th2 helper T cell IL-4 IL-5 IL-13 GATA3', '#a8d7c2', { rx: 29, nucS: 0.6, ...TCR, vesicles: 5, vesC: '#e8b33c' });
  add('Th17 cell', 'Th17 helper T cell IL-17 RORgt', '#b4d49c', { rx: 29, nucS: 0.6, ...TCR, vesicles: 5, vesC: '#c96bb3' });
  add('Tfh cell', 'T follicular helper Tfh CXCR5 PD-1 IL-21 BCL6 germinal centre help', '#a1d3b8', { rx: 29, nucS: 0.6, ...TCR, surfN: 8, vesicles: 4, vesC: '#5f8fe0' }, () => FK.surface('lollipop', 50, 50, 29, 4, K.rng(7), { color: '#5f8fe0', phase: 1 }));
  add('Regulatory T cell', 'regulatory T cell Treg FOXP3 CD25 suppression IL-10 TGF-beta', '#a7d8cf', { rx: 28, nucS: 0.62, ...TCR, halo: '#6aa8a0' });
  add('Cytotoxic T cell', 'cytotoxic T lymphocyte CTL CD8 killer granzyme perforin', '#b4d8a2', { rx: 30, nucS: 0.56, ...TCR, surfC: '#4f8f4a', granules: 12, granC: '#d9534f', granR: 1.4 });
  add('Central memory T cell', 'central memory T cell Tcm CCR7 CD62L', '#97c99f', { rx: 27, nucS: 0.66, ...TCR, halo: '#d9a12b' });
  add('Effector memory T cell', 'effector memory T cell Tem CD45RO', '#8fc398', { rx: 28, nucS: 0.62, ...TCR, granules: 6, granC: '#d9534f', halo: '#d9a12b' });
  add('Tissue-resident memory T cell', 'tissue-resident memory Trm CD69 CD103', '#9cc8a7', { rx: 28, shape: 'flat', nucS: 0.62, ...TCR, surfN: 7 });
  add('Exhausted T cell', 'exhausted T cell PD-1 TIM-3 LAG-3 TOX chronic infection tumour', '#c2cdb8', { rx: 27, nuc: 'condensed', nucS: 0.7, ...TCR, surfC: '#8a9a86', surfN: 6 }, (c) => FK.surface('lollipop', 50, 50, 27, 5, K.rng(3), { color: '#d9534f', phase: 0.9 }));
  add('Activated T cell', 'activated T cell blast CD69 CD25 proliferation', '#8ccf96', { rx: 32, shape: 'ruffled', nucS: 0.56, ...TCR, surfN: 12, mito: 3 });
  add('Gamma-delta T cell', 'gamma delta T cell γδ TCR innate-like', '#b7dcc0', { rx: 28, nucS: 0.62, ...TCR, surfC: '#b0784a' });
  add('NKT cell', 'natural killer T cell NKT iNKT CD1d invariant TCR', '#c3d9a9', { rx: 29, nucS: 0.6, ...TCR, granules: 8, granC: '#9a6fc0' });
  add('MAIT cell', 'mucosal-associated invariant T cell MAIT MR1', '#bdd8b3', { rx: 28, nucS: 0.62, ...TCR, surfC: '#6a8fb5' });
  add('CAR T cell', 'chimeric antigen receptor CAR-T engineered T cell immunotherapy', '#a9d6b0', { rx: 29, nucS: 0.62, surf: 'ab', surfN: 8, surfC: '#e07b39', surfLight: '#f5b98c' });

  // ---- Innate lymphoid ----
  add('NK cell', 'natural killer NK cell CD56 cytotoxic granules perforin', '#d7c4e8', { rx: 31, nucS: 0.52, nuc: 'kidney', granules: 16, granC: '#9a4fb0', granR: 1.5, surf: 'lollipop', surfN: 7, surfC: '#8f6fc0' });
  add('ILC1', 'innate lymphoid cell group 1 ILC1 IFN-gamma T-bet', '#cfd9b8', { rx: 27, nucS: 0.64, vesicles: 4, vesC: '#d9534f' });
  add('ILC2', 'innate lymphoid cell group 2 ILC2 IL-5 IL-13 GATA3', '#d6dcc0', { rx: 27, nucS: 0.64, vesicles: 4, vesC: '#e8b33c' });
  add('ILC3', 'innate lymphoid cell group 3 ILC3 IL-22 RORgt', '#d2d8b0', { rx: 27, nucS: 0.64, vesicles: 4, vesC: '#c96bb3' });
  add('Lymphoid tissue-inducer cell', 'LTi cell lymphoid tissue inducer ILC3 lymph node development', '#d9d4b4', { rx: 27, nucS: 0.62, surf: 'lollipop', surfN: 6, surfC: '#a0904a' });

  // ---- Progenitors ----
  add('Haematopoietic stem cell', 'hematopoietic stem cell HSC CD34 bone marrow self-renewal', '#e6d4f0', { rx: 30, nucS: 0.62, halo: '#b38fd0' });
  add('Multipotent progenitor', 'multipotent progenitor MPP haematopoiesis', '#dfd0ec', { rx: 29, nucS: 0.64 });
  add('Common lymphoid progenitor', 'common lymphoid progenitor CLP', '#d0dbef', { rx: 28, nucS: 0.66 });
  add('Common myeloid progenitor', 'common myeloid progenitor CMP', '#efd6cc', { rx: 28, nucS: 0.66 });
  add('Granulocyte-monocyte progenitor', 'granulocyte monocyte progenitor GMP', '#f0dacb', { rx: 28, nucS: 0.62, granules: 6 });
  add('Megakaryocyte-erythroid progenitor', 'megakaryocyte erythroid progenitor MEP', '#f1d2d2', { rx: 28, nucS: 0.64 });

  // ---- Myeloid ----
  add('Classical monocyte', 'classical monocyte CD14 high inflammatory blood', '#f2d1b3', { rx: 30, nuc: 'kidney', nucS: 0.6, vesicles: 4 });
  add('Non-classical monocyte', 'non-classical monocyte CD16 patrolling', '#efd6bd', { rx: 29, shape: 'ruffled', nuc: 'kidney', nucS: 0.58, vesicles: 3 });
  add('Macrophage', 'macrophage M0 phagocyte tissue', '#f0c9a6', { rx: 34, shape: 'amoeboid', nuc: 'kidney', nucS: 0.5, vesicles: 7, granules: 6 });
  add('M1 macrophage', 'M1 classically activated macrophage inflammatory iNOS TNF IL-12', '#efb59f', { rx: 34, shape: 'amoeboid', nuc: 'kidney', nucS: 0.48, vesicles: 8, vesC: '#d9534f', granules: 6 });
  add('M2 macrophage', 'M2 alternatively activated macrophage repair Arg1 CD206 IL-10', '#d9c9a2', { rx: 34, shape: 'amoeboid', nuc: 'kidney', nucS: 0.48, vesicles: 8, vesC: '#6fbf9f', granules: 6 });
  add('Foam cell', 'foam cell lipid-laden macrophage atherosclerosis plaque', '#f3dfb0', { rx: 34, shape: 'amoeboid', nuc: 'kidney', nucS: 0.42, nucX: -8, vesicles: 14, vesC: '#fff3c4' });
  add('Tumour-associated macrophage', 'tumor-associated macrophage TAM immunosuppressive', '#e6bfa8', { rx: 34, shape: 'amoeboid', nuc: 'kidney', nucS: 0.48, vesicles: 6, granules: 8, granC: '#8d5f9c' });
  add('Alveolar macrophage', 'alveolar macrophage lung surfactant', '#f1d0b0', { rx: 33, shape: 'ruffled', nuc: 'round', nucS: 0.44, vesicles: 9, vesC: '#f7ead2' });
  add('Kupffer cell', 'Kupffer cell liver macrophage sinusoid', '#e9c3a4', { rx: 34, ry: 24, shape: 'spindle', nuc: 'kidney', nucS: 0.5, vesicles: 5 });
  add('Microglia', 'microglia brain macrophage CNS ramified', '#e4cfb7', { rx: 18, nuc: 'kidney', nucS: 0.62, dendrites: 6, dw: 5 });
  add('Osteoclast', 'osteoclast bone resorption multinucleated', '#e8c4a8', { rx: 38, ry: 28, shape: 'flat', nuc: 'none', vesicles: 6 }, (c, r) => [[-14, -6], [0, -9], [14, -5], [-6, 6], [9, 7]].map(([x, y]) => FK.nucleus('round', 50 + x, 50 + y, 6.4, r)).join(''));
  add('Conventional dendritic cell type 1', 'cDC1 dendritic cell XCR1 CD141 cross-presentation', '#f3d8a6', { rx: 22, nuc: 'kidney', nucS: 0.6, dendrites: 7, dw: 8 });
  add('Conventional dendritic cell type 2', 'cDC2 dendritic cell CD1c SIRPa', '#f1cf9c', { rx: 22, nuc: 'kidney', nucS: 0.6, dendrites: 6, dw: 9 });
  add('Plasmacytoid dendritic cell', 'plasmacytoid dendritic cell pDC type I interferon', '#e9c7c2', { rx: 28, nuc: 'eccentric', nucS: 0.5, nucX: 7, er: 2 });
  add('Langerhans cell', 'Langerhans cell epidermis skin dendritic cell langerin Birbeck', '#f0ddb0', { rx: 20, nuc: 'kidney', nucS: 0.62, dendrites: 5, dw: 6, vesicles: 3 });
  add('Follicular dendritic cell', 'follicular dendritic cell FDC immune complex antigen germinal centre CD21 CD35', '#e0d4a8', { rx: 19, nuc: 'bilobed', nucS: 0.56, dendrites: 8, dw: 6 }, (c, r) => { let s = ''; for (let k = 0; k < 7; k++) { const a = k * 0.9; s += circ(50 + Math.cos(a) * 31, 50 + Math.sin(a) * 31, 2.8, '#e3664f', { w: 0.6 }); } return s; });
  add('Neutrophil', 'neutrophil polymorphonuclear PMN granulocyte multilobed nucleus', '#f5dccb', { rx: 30, nuc: 'multilobed', nucS: 0.62, granules: 22, granC: '#e3b7a0', granR: 0.9 });
  add('Neutrophil releasing NET', 'neutrophil extracellular trap NETosis NET chromatin', '#f5dccb', { rx: 26, nuc: 'none', granules: 10 }, (c, r) => { let s = ''; for (let k = 0; k < 7; k++) { const a = k * 0.9 + r(), x = 50 + Math.cos(a) * 26, y = 50 + Math.sin(a) * 26; s += stroke(`M${f(x)} ${f(y)} q${f(Math.cos(a + 1) * 9)} ${f(Math.sin(a + 1) * 9)} ${f(Math.cos(a) * 20)} ${f(Math.sin(a) * 20)}`, '#6a63c9', 1.4); s += dot(x + Math.cos(a) * 14, y + Math.sin(a) * 14, 1.6, '#e3664f'); } return s; });
  add('Eosinophil', 'eosinophil granulocyte bilobed nucleus eosin granules allergy parasite MBP', '#f6d6cf', { rx: 30, nuc: 'bilobed', nucS: 0.56, granules: 26, granC: '#e8736a', granR: 1.4 });
  add('Basophil', 'basophil granulocyte histamine allergy', '#d9d0ea', { rx: 29, nuc: 'bilobed', nucS: 0.54, granules: 22, granC: '#5c4a9e', granR: 1.6 });
  add('Mast cell', 'mast cell histamine granules IgE FcεRI allergy tissue', '#e8d0e6', { rx: 32, ry: 28, nuc: 'round', nucS: 0.4, granules: 34, granC: '#9a4fb0', granR: 1.6 });
  add('Degranulating mast cell', 'mast cell degranulation histamine release allergy anaphylaxis', '#e8d0e6', { rx: 30, ry: 27, nuc: 'round', nucS: 0.42, granules: 16, granC: '#9a4fb0', granR: 1.5 }, (c, r) => { let s = ''; for (let k = 0; k < 14; k++) { const a = -2.8 + r() * 2.4, d = 35 + r() * 12; s += circ(50 + Math.cos(a) * d, 50 + Math.sin(a) * d, 1.6 + r(), '#9a4fb0', { w: 0.5 }); } return s; });
  add('Myeloid-derived suppressor cell', 'MDSC myeloid-derived suppressor cell immunosuppression tumour', '#e5d2c2', { rx: 28, nuc: 'kidney', nucS: 0.56, granules: 10, granC: '#9a7a6a' });
  add('Megakaryocyte', 'megakaryocyte platelet production bone marrow polyploid', '#eacfe0', { rx: 38, ry: 34, shape: 'ruffled', nuc: 'multilobed', nucS: 0.62, granules: 30, granC: '#b77fb0', granR: 0.8 });

  // ---- Blood cells (non-nucleated) ----
  const rbc = (c) => part('membrane', ell(50, 50, 34, 30, c) + ell(50, 52, 17, 13, D(c, 0.12), { stroke: 'none', w: 0, op: 0.85 }));
  subject('Red blood cell', CAT, 'erythrocyte red blood cell RBC haemoglobin biconcave disc', '#e2574c', VB, (c) => rbc(c), recolours('Red blood cell', [['dark red', '#b93a35'], ['pink', '#ef8d8a']]));
  subject('Red blood cell (side view)', CAT, 'erythrocyte side profile biconcave', '#e2574c', [100, 50], (c) => part('membrane', path('M10 25 C10 8 30 6 50 14 C70 6 90 8 90 25 C90 42 70 44 50 36 C30 44 10 42 10 25 Z', c) + path('M24 20 C34 14 44 16 50 20', 'none', { stroke: L(c, 0.4), w: 3 })));
  subject('Sickle red blood cell', CAT, 'sickle cell anaemia HbS crescent erythrocyte', '#d9534f', VB, (c) => part('membrane', path('M14 66 C22 30 56 14 86 22 C66 30 44 46 40 78 C30 78 20 74 14 66 Z', c) + path('M26 58 C34 40 50 30 66 28', 'none', { stroke: L(c, 0.35), w: 3 })));
  subject('Reticulocyte', CAT, 'reticulocyte immature red blood cell reticulum RNA', '#e7746a', VB, (c) => rbc(c) + part('reticulum', [0, 1, 2, 3].map((k) => stroke(`M${32 + k * 9} ${40 + (k % 2) * 6} q4 6 9 0`, '#6a63c9', 1.1, { op: 0.8 })).join('')));
  subject('Platelet', CAT, 'platelet thrombocyte resting disc clotting', '#e9b3cf', [100, 70], (c, r) => part('membrane', FK.hiBody(K.wob(50, 35, 34, 20, r, { amp: 0.04 }), c)) + part('granules', K.speckle(50, 35, 26, 13, 12, '#a3557f', r, { min: 1, max: 2 })));
  subject('Activated platelet', CAT, 'activated platelet pseudopods aggregation clotting thrombosis', '#e9b3cf', VB, (c, r) => cell(c, r, { rx: 22, nuc: 'none', granules: 10, granC: '#a3557f', dendrites: 8, dw: 4 }));
})();
