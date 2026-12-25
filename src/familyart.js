// Library artwork for Catalogue subjects and a few other realistic icons (v2.2). The Catalogue (families*.js) is drawn in code, which suits schematic
// subjects (DNA, plasmids, membranes, pathways) but cannot reach the realism of professional illustration for real
// objects. For the subjects listed in tools/family-art-map.json (instruments, glassware, plates, cells, organelles,
// organs, animals), the default icon style shows openly licensed artwork from familyart-data.js instead: Servier
// Medical Art (CC BY 3.0), DBCLS (CC BY 4.0), Reactome (CC BY 4.0) and CC0 contributors via Bioicons.
// Each icon keeps its id, name, tags, viewBox and colour variants. It carries its licence in `credit`, so File › Credits
// cites it, and it can still be recoloured: a new colour tints the drawing and keeps its shading. The Classic icon
// style shows the code drawing. Loaded after familyfit.js, so the framing pass doesn't rescale the artwork.
(() => {
  const ART = globalThis.FAMILY_ART;
  if (!ART || typeof ICONS === 'undefined') return;
  const r2 = (n) => Math.round(n * 100) / 100;
  const tint = (svg, c) => (typeof applyTint === 'function' ? applyTint(svg, c) : svg);
  // The drawing scaled uniformly and centred in a W x H box, as one named part.
  function placed(key, W, H, pad) {
    const a = ART[key], [x0, y0, w, h] = a.vb, k = Math.min((W - 2 * pad) / w, (H - 2 * pad) / h);
    return `<g data-part="artwork" data-art="${key}" transform="translate(${r2((W - w * k) / 2 - x0 * k)} ${r2((H - h * k) / 2 - y0 * k)}) scale(${k.toFixed(5)})">${a.svg}</g>`;
  }
  const bySubject = new Map();
  for (const ic of ICONS) if (ic.family && ic.subject && ART[ic.subject]) (bySubject.get(ic.subject) || bySubject.set(ic.subject, []).get(ic.subject)).push(ic);
  // A key that names an icon outside the Catalogue (e.g. the Soft and Refined mice) swaps that icon alone.
  for (const key of Object.keys(ART)) if (!bySubject.has(key) && typeof ICON_MAP !== 'undefined' && ICON_MAP[key]) bySubject.set(key, [ICON_MAP[key]]);
  for (const [key, list] of bySubject) {
    const a = ART[key], def = a.colour.toLowerCase();
    for (const ic of list) {
      const [W, H] = ic.vb || [120, 120], prev = ic.draw, base = placed(key, W, H, Math.max(2, Math.min(W, H) * 0.04));
      // The subject's own entry takes the drawing's colours; a colour variant keeps its colour as a tint.
      const own = ic.id === key, col = own ? def : String(ic.color || def).toLowerCase();
      let tinted = null;
      ic.color = col;
      ic.art = true;
      ic.libraryArt = true;
      ic.credit = { ...a.credit };
      ic.classicDraw = prev;
      ic.draw = (c) => {
        if (globalThis.IconStyle && IconStyle.mode === 'classic') return prev(c);
        const want = String(c || col).toLowerCase();
        if (want === def) return base;
        if (want === col) return (tinted ||= tint(base, col));
        return tint(base, c);
      };
    }
  }

  // The house style (2026-12-25) keeps code drawing for schematic subjects only. Code-drawn family icons of real
  // objects, organisms and anatomy that have no library art yet are held back: they stay usable and searchable,
  // but leave the Catalogue chip and rank below library drawings.
  const REAL = new Set(['Lab equipment', 'Lab consumables', 'Anatomy & organs', 'Model organisms', 'Plants & ecology', 'Microbes & viruses', 'Clinical', 'People & places'].map((a) => `Catalogue · ${a}`));
  for (const ic of ICONS) if (ic.family && !ic.libraryArt && REAL.has(ic.cat)) ic.heldBack = true;
})();
