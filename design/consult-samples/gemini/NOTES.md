# SciCanvas Icon Library — Style Rules & Contact Sheet Review

This document describes the visual system used across the 16 reference SVGs (`01-plasma-cell.svg` through `16-arabidopsis-plant.svg`) and provides concrete recommendations for elevating the icons shown in `batch1-contact-sheet.png` and `batch2a-broad-starter.png`.

---

## 1. Style Rules Used in These 16 Samples

### Canvas, Framing, and Optical Scale
- **Fixed coordinate space**: `viewBox="0 0 120 120"`, plain standalone XML with no `<image>`, `<filter>`, `<text>`, external fonts, or gradients.
- **Safe margin & fill ratio**: Primary silhouettes sit within `x: 10..110`, `y: 10..110`, filling roughly 72–86% of their dominant axis so icons stay readable at 24–48 px in figure panels while carrying crisp anatomical detail at 120 px+.
- **Diagonal composition for elongated subjects**: Subjects with extreme aspect ratios (`07-neuron.svg`, `08-rod-bacterium.svg`, `06-mitochondrion.svg`) are angled gently (`14°–45°`) so they occupy the square canvas efficiently instead of shrinking into a thin horizontal sliver.

### Stroke Hierarchy & Outline Color Logic
- **Three-tier stroke scale** (all `stroke-linecap="round"` and `stroke-linejoin="round"`):
  1. **Primary exterior silhouette (`1.55–1.7 px`)**: Cell membranes, organ contours, mouse body, hardware chassis, labware walls.
  2. **Secondary internal structure (`1.2–1.45 px`)**: Nuclear envelopes, inner mitochondrial cristae, IgG domain capsules, major vessels, myelin segments, leaf silhouettes.
  3. **Tertiary fine detail (`0.8–1.15 px`)**: Rough ER ribbons, graduation ticks, whiskers, cartilage rings, coronary branches, pili, and internal bronchial silhouettes.
- **Hue-matched darkened strokes**: Every outline is a darkened, slightly more saturated shift of its own fill (roughly 30–40% darker in lightness)—never pure black (`#000000`) and never a single flat grey reused across unrelated biological hues. This keeps thin lines legible without looking heavy or cartoonish.

### Matte Color Logic & Depth Without Gradients
- **Muted large areas + small vivid accents**: Broad surfaces (cytoplasm, myocardium, lung parenchyma, labware polypropylene, centrifuge housing, mouse fur) use calm, desaturated mid-to-light tones so multi-icon scientific figures remain readable and balanced. Small functional features carry higher-chroma accents: BCR tips, IgG variable domains (`VH`/`VL`), lysosomes, plasmids, viral glycoprotein spikes, sample liquids, and centrifuge start/stop controls.
- **Flat matte two-tone shading (zero gradients, zero gloss)**: Volume and 3/4 cutaway depth come from a single clean shadow crescent or underside plane shifted ~10–14% darker than the base fill (e.g., lower-right cytoplasm rim, underside of the animal cell cutaway hemisphere, right-hand polypropylene wall of tubes). White specular pills and glossy glare streaks are avoided completely.
- **Cohesive semantic palette**:
  - *B-lineage / lymphocytes*: Muted periwinkle-blue (`#C5DBF0` / `#4D7199`) with cobalt receptor accents (`#2D62A6`, `#5A9AD6`).
  - *Warm cytoplasm (plasma cell, macrophage, animal cell)*: Muted peach-apricot (`#EFCFB5` / `#966547`).
  - *Nuclei & nucleic acids*: Muted plum-indigo (`#8A7DA8` / `#4E426B`) with darker condensed chromatin and nucleolus.
  - *Organelles / viscera*: Terracotta-coral (`#D97866` / `#823428`) for mitochondria and myocardium; dusty coral-rose (`#E8A5AC` / `#914E57`) for lungs; muted slate-blue (`#7BA1C7` / `#3B5B7D`) for vena cava and pulmonary trunk.
  - *Microbiology & botany*: Soft eucalyptus/sage greens (`#80B589`, `#85BC80` / `#3B6943`).
  - *Labware & benchtop hardware*: Translucent ice-grey/blue polypropylene (`#E8F1F7` / `#59738C`) and matte lab off-white (`#E4EBF1` / `#54687B`) paired with slate console panels (`#46586B`).

### Level of Detail & Semantic Grouping (`<g id="...">`)
- **Diagnostic anatomy first, noise removed**: Every icon includes the 2–4 textbook traits biologists look for immediately, and omits visual clutter that turns muddy at figure scale.
- **Recolorable named groups**: Every SVG separates logical anatomical or mechanical components into clean `<g id="...">` containers (e.g., `cytoplasm`, `nucleus`, `rough-er`, `golgi`, `surface-bcr`, `heavy-chains-variable`, `light-chains-constant`, `disulfide-bonds`, `outer-membrane`, `inner-membrane-cristae`, `mtdna`, `aorta`, `vena-cava`, `coronary-vessels`, `right-lung`, `left-lung`, `fissures`, `tube-body`, `liquid`, `graduations`, `rosette-leaves`, `siliques`, `flowers`). Because there are no gradients or filters, recoloring any part is a direct fill/stroke swap on its group.

---

## 2. What to Change in Your Contact Sheets

### Global Improvements Across Both Sheets
1. **Replace generic flat circles/ovals with subtle depth and cutaway cues**: Many cells and organelles in both sheets (e.g., *Generic animal cell*, *Mitochondrion*, *Naive B cell*, *Enveloped virus*) read as flat 2D stickers. Adding a single matte shadow crescent—and using a 3/4 cutaway hemisphere for cutaway cells and organelles—immediately moves the set into publication-grade territory without adding gradients or gloss.
2. **Eliminate embedded text and badges**: Remove unreadable micro-text such as `"13.2k"` on the benchtop centrifuge, enzyme-name badges (`AID`, `A3`, `UNG`, `SMUG1`, `LIG`, `TdT`, etc. in `batch1-contact-sheet.png` rows 8–9), and sequence letters (`A G C T A C`, `AAAA`) wherever pure geometry can represent the concept. Text inside icons breaks localization, depends on external fonts, and becomes illegible when scaled down in figures. For enzyme/protein icons, differentiate by subtle domain shapes or binding pockets rather than labeled circles.
3. **Standardize optical fill and canvas usage**: Several Batch 2a icons (*Neuron*, *Rod-shaped bacterium*, *C. elegans*, *Zebrafish*) sit in a narrow horizontal strip with 60%+ empty vertical canvas, making them appear tiny next to round cells or organs. Use diagonal framing for elongated forms so visual weight matches across the catalogue.
4. **Tighten stroke-to-fill color harmony**: In parts of Batch 1 (especially the T-cell/B-cell surface receptors and DNA schematics) and Batch 2a (*Microcentrifuge tube*, *PCR tube*), outlines either become too pale/washed out (labware) or too uniform/heavy relative to tiny details (BCR sticks). Shift consistently to hue-matched strokes anchored at `1.55–1.7 px` outer / `1.2–1.4 px` internal / `0.85–1.1 px` fine detail.
5. **Upgrade anatomical specificity**: Several icons currently read as generic pictograms rather than accurate life-science illustrations. Key examples from the 16 subjects:

### Subject-by-Subject Changes Compared to the Contact Sheets
- **Plasma cell (Batch 1, R2C1)**: Add the unmistakable **clock-face / cartwheel heterochromatin** inside the eccentric nucleus, thicken the lamellar **rough ER** into clean ribosome-studded ribbons rather than thin hairlines, keep a pale perinuclear Golgi halo with crisp cisternae, and draw miniature two-tone secreted antibodies instead of tiny wireframe Ys.
- **Naive B cell (Batch 1, R1C5)**: Give the large high-N:C nucleus subtle chromatin texture instead of a flat blue disk with a dot, soften the cytoplasm with a matte inner crescent, and refine the surface BCRs into crisp membrane-anchored Y-receptors with paired light-chain Fab bars instead of blunt stubs.
- **Macrophage (Batch 1, R4C14)**: Make the amoeboid silhouette more expressive with clear pseudopodia and a leading phagocytic cup, enlarge the kidney-shaped nucleus, and separate pale phagocytic vacuoles from small vivid accent lysosomes.
- **IgG antibody (Batch 1, R5C14)**: Already one of the strongest silhouettes in Batch 1. Elevate it by distinguishing **variable (`VH`/`VL`)** from **constant (`CH`/`CL`)** domains via saturation/hue, adding explicit amber **hinge and inter-chain disulfide bridges**, and placing subtle N-linked glycans between the `CH2` domains.
- **Generic animal cell cutaway (Batch 2a, R1C1)**: Convert the flat circle into a true **3/4 hemisphere cutaway** with a visible membrane rim, a wedge-cutaway nucleus showing nuclear pores and nucleolus, and clearly recognizable ER ribbons, stacked Golgi, detailed mini-mitochondria, centrosome centrioles, and vesicles.
- **Mitochondrion (Batch 2a, R1C5)**: Replace the uniform zigzag line inside a flat oval with a 3/4 cutaway bean shell, distinct intermembrane space rim, organic rounded finger-like **cristae** enclosing a warm matrix, plus circular **mtDNA** rings and tiny mitoribosomes.
- **Neuron (Batch 2a, R1C4)**: Rotate to a generous diagonal layout so it fills the canvas; give the stellate soma proper branching tapering dendrites, distinct rounded pill **myelin sheaths** in a contrasting cool sage-teal separated by crisp **Nodes of Ranvier**, and branching synaptic boutons.
- **Rod-shaped bacterium (Batch 2a, R2C8)**: Enlarge and angle diagonally; show a distinct outer cell wall vs inner plasma membrane, a properly folded central **nucleoid**, small circular **plasmids**, evenly spaced fine pili, and graceful multi-flagellar curves.
- **Enveloped virus with spikes (Batch 2a, R3C1)**: Replace lollipop circles and the single center squiggle with a crisp cutaway lipid envelope, sculpted trimeric club/crown spikes, small embedded membrane proteins, a dotted matrix layer, and a coiled nucleoprotein-beaded **RNA genome**.
- **Heart (Batch 2a, R3C4)**: Replace the near-symmetrical Valentine heart shape with accurate asymmetrical ventricular anatomy tilted toward the anatomical left apex, a properly arching **aorta with its three superior branches**, clearly routed **superior/inferior vena cava** and bifurcating **pulmonary trunk**, visible auricles, and epicardial **coronary vessels**.
- **Lungs (Batch 2a, R3C5)**: Replace the symmetrical pink pears and stick trachea with a C-ringed cartilaginous **trachea**, asymmetric **3-lobed right lung** (horizontal + oblique fissures) and **2-lobed left lung** (oblique fissure + **cardiac notch**), and subtle internal bronchial tree silhouettes.
- **Laboratory mouse (Batch 2a, R6C2)**: Shift from a stiff grey semicircle to a natural hunched rodent profile in warm albino-ivory (reads cleanly on white and unmistakably signals a lab mouse) with a large translucent dusty-rose pinna, tucked forepaw and elongated hindfoot, ruby-dark eye, delicate whiskers, and a gracefully tapering tail.
- **Microcentrifuge tube 1.5 mL vs PCR tube 0.2 mL (Batch 2a, R4C3 & R4C5)**: Increase polypropylene outline contrast so the tubes don't vanish on white backgrounds, add proper side **hinge straps** and thumb flip tabs, and strongly differentiate the two silhouettes: the **1.5 mL tube** is tall with a straight upper barrel, frosted writing patch, and graduation ticks; the **0.2 mL PCR tube** is noticeably shorter and wider-shouldered with an immediate steep thin-walled conical taper, no graduations, an optical flat-top cap on a slender arched hinge, and a small reaction volume droplet in the conical tip.
- **Benchtop centrifuge (Batch 2a, R5C5)**: Remove the microscopic `"13.2k"` text and give the instrument real industrial design cues—beveled hinged lid with rotor-port detail and release latch, angled dark-slate console with clean geometric readout bars, a tactile rotary dial, distinct vivid Start/Stop buttons, flank vents, and rubber feet.
- **Arabidopsis plant (Batch 2a, R6C6)**: Replace the generic potted plant with authentic *Arabidopsis thaliana* morphology: a tight ground-hugging **basal rosette** of spatulate leaves, slender branching inflorescence bolts with small sessile cauline leaves, signature upward-angled elongated **siliques** (seed pods), and tiny **4-petaled white crucifer flowers** with golden centers.
