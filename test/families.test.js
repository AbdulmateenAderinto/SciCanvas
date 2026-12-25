// Icon families (src/familykit.js, families1–3.js): style rules from the 2026-12-24 review, subjects vs variants, search.
const test = require('node:test');
const assert = require('node:assert/strict');
const A = require('./load-app');

const fam = A.ICONS.filter((i) => i.subject && i.family);
const subjects = fam.filter((i) => i.subject === i.id);
// Code-drawn entries; subjects shown with library artwork (familyart.js) are checked in organs.test.js.
const drawn = fam.filter((i) => !i.libraryArt);

test('batch 1 adds distinct subjects with variants behind them', () => {
  assert.ok(subjects.length >= 200, `${subjects.length} subjects`);
  assert.ok(fam.length > subjects.length * 2, `${fam.length} entries`);
  const ids = new Set(subjects.map((i) => i.id));
  for (const v of fam) if (v.subject !== v.id) assert.ok(ids.has(v.subject), `${v.name} points at a subject`);
  for (const n of ['Naive B cell', 'Centroblast (dark zone B cell)', 'Plasma cell', 'Tfh cell', 'IgM pentamer', 'IgG antibody', 'AID (activation-induced deaminase)', 'Class switch recombination', 'Germinal centre'])
    assert.ok(subjects.some((i) => i.name === n), n);
});

test('family icons follow the house style', () => {
  for (const ic of drawn) {
    const svg = ic.draw(ic.color);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, ic.name);
    assert.match(svg, /data-part="/, `${ic.name} has named parts`);
    assert.doesNotMatch(svg, /<(linearGradient|radialGradient|filter|clipPath|mask|image)\b/, `${ic.name} stays flat and editable`);
    assert.equal(svg, ic.draw(ic.color), `${ic.name} is stable`);
    for (const [, w] of svg.matchAll(/fill="#[0-9a-fA-F]{6}" stroke="#[0-9a-fA-F]{6}" stroke-width="([\d.]+)"/g)) assert.ok(+w <= 1.6, `${ic.name}: outline ${w}`);
    const o = A.Make.icon(ic.id, 0, 0, 120);
    assert.ok([o.x, o.y, o.w, o.h].every(Number.isFinite), ic.name);
  }
});

test('outlines are a shade of their own fill, not a heavy dark line', () => {
  const lum = (h) => { const [r, g, b] = A.Color.hexToRgb(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
  for (const ic of subjects.filter((i) => !i.reference && !i.libraryArt)) for (const [, fl, st] of ic.draw(ic.color).matchAll(/fill="(#[0-9a-f]{6})" stroke="(#[0-9a-f]{6})"/gi))
    assert.ok(lum(fl) - lum(st) < 110, `${ic.name}: ${fl} vs ${st}`);
});

test('recolouring a generated cell recolours its nucleus too', () => {
  const ic = A.ICONS.find((i) => i.name === 'Classical monocyte' && i.family);
  const a = ic.draw('#b0d4f1'), b = ic.draw('#a9d6b0');
  const nuc = (s) => (s.split('data-part="nucleus"')[1].split('</g>')[0].match(/fill="#[0-9a-f]{6}"/gi) || []).join();
  assert.notEqual(nuc(a), nuc(b));
});

test('reference-style cells recolour the cytoplasm and keep the nucleus colour', () => {
  const ic = A.ICONS.find((i) => i.reference && i.family && !i.libraryArt);
  const a = ic.draw('#b0d4f1'), b = ic.draw('#a9d6b0');
  assert.notEqual(a, b);
  const nuc = (s) => s.split('data-part="nucleus"')[1].split('</g>')[0];
  assert.equal(nuc(a), nuc(b));
});

test('search shows one tile per subject; variants stay findable', () => {
  const igg = A.searchIcons('IgG antibody', { limit: 400 }).items.filter((i) => i.subject);
  const base = igg.find((i) => i.name === 'IgG antibody');
  assert.ok(base && base.variants >= 5, 'subject tile carries its variant count');
  assert.ok(!igg.some((i) => /\(red\)$/.test(i.name)), 'colour variants are folded into the subject');
  assert.ok(A.searchIcons('IgG FITC').items.some((i) => i.name === 'IgG antibody, FITC-labelled'), 'a label in the query finds the variant');
  const all = A.searchIcons(`subject:${base.id}`).items;
  assert.equal(all.length, base.variants + 1);
});

test('the Catalogue chip lists one tile per subject', () => {
  const chip = A.searchIcons('', { cat: 'Catalogue', limit: 99999 });
  // Code-drawn real objects without library art are held back from the chip (familyart.js).
  assert.equal(chip.total, subjects.filter((i) => !i.heldBack).length);
});
