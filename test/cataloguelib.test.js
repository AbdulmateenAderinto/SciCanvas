// Reviewed library drawings in the Catalogue (src/cataloguelib.js, applyCatalogueLibrary in src/packs.js), and the
// code-drawn realistic subjects held back from the Catalogue chip (src/familyart.js).
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('./load-app');
const G = A.globals;
const L = G.CATALOGUE_LIBRARY;

test('the catalogue library list is well formed and free of non-commercial art', () => {
  const rows = Object.entries(L.packs).flatMap(([p, r]) => r.map((x) => [p, ...x]));
  assert.ok(rows.length > 3000, `${rows.length} drawings`);
  assert.ok(L.names.length > 1200, `${L.names.length} subjects`);
  const seen = new Set();
  for (const [pack, file, a, n, v] of rows) {
    assert.ok(['bioicons', 'bioart', 'reactome'].includes(pack), pack);
    assert.match(file, /\.svg$/);
    assert.doesNotMatch(file, /-nc/i);
    assert.ok(L.areas[a] && L.names[n], file);
    assert.equal(typeof v, 'string');
    assert.ok(!seen.has(pack + file), 'duplicate ' + file);
    seen.add(pack + file);
  }
  for (const a of L.areas) assert.ok(!/[<>]/.test(a));
});

test('library drawings show under the Catalogue chip with colour versions folded into one tile', () => {
  const { Packs } = A;
  const saved = { list: Packs.list, all: Packs.all, byKey: Packs.byKey };
  const [, a, n] = L.packs.bioart[0];
  const same = L.packs.bioart.filter((r) => r[1] === a && r[2] === n);
  assert.ok(same.length > 1, 'first bioart subject has variants');
  const mk = (f, name) => ({ file: f, kb: 5, name, category: 'BioArt · Other', license: 'pd', author: 'NIAID', tags: 'zzlibtest', pack: 'bioart', key: `pack:bioart/${f}`, url: `file:///x/${f}` });
  try {
    Packs.all = [...same.map((r, i) => mk(r[0], `Raw name ${i}`)), mk('not-listed.svg', 'zzlibtest other')];
    G.applyCatalogueLibrary(Packs.all);
    G.relabelIcons();
    Packs.byKey = new Map(Packs.all.map((i) => [i.key, i]));
    const head = Packs.all[0];
    assert.equal(head.category, `Catalogue · ${L.areas[a]}`);
    assert.equal(head.name, L.names[n] + (same[0][3] ? ` (${same[0][3]})` : ''));
    assert.equal(head.subject, head.key);
    assert.equal(head.variants, same.length - 1);
    assert.equal(head.license, 'pd');
    assert.ok(Packs.all.slice(1, same.length).every((e) => e.subject === head.key));
    assert.equal(Packs.all.at(-1).category, 'BioArt · Other');
    const cat = G.searchIcons('zzlibtest', { cat: 'Catalogue' });
    assert.equal(JSON.stringify(cat.items.map((i) => i.key)), JSON.stringify([head.key]));
    const vars = G.searchIcons(`subject:${head.key}`);
    assert.equal(vars.total, same.length);
  } finally { Packs.list = saved.list; Packs.all = saved.all; Packs.byKey = saved.byKey; G.relabelIcons(); }
});

test('code-drawn real objects without library art leave the Catalogue chip but stay searchable', () => {
  const held = A.ICONS.filter((i) => i.heldBack);
  assert.ok(held.length > 100);
  assert.ok(held.every((i) => i.family && !i.libraryArt));
  assert.ok(!A.ICONS.some((i) => i.heldBack && /Immune|Molecular|Cell biology/.test(i.cat)));
  const one = held[0];
  const cat = G.searchIcons('', { cat: 'Catalogue', limit: 100000 });
  assert.ok(!cat.items.some((i) => i.key === one.id));
  assert.ok(G.searchIcons(one.name, { limit: 100000 }).items.some((i) => i.subject === one.subject));
});
