// Mukesh Tools — Grounded Catalogue, Studio Tool Passage & Hero Chapter Data

export const HERO_STILL_1 = './assets/images/hero/v5_hero_carbide.jpg';
export const HERO_STILL_2 = './assets/images/hero/v5_milling_editorial.jpg';

export const CHAPTERS = [
  { step: '01 / MACRO GEOMETRY', text: 'TiN-coated triangular carbide insert clamped flush in a hardened graphite turning shank.' },
  { step: '02 / EDGE & CHIPBREAKER', text: 'Honed cutting radius and precision Torx seat hold 0.003 mm repeatability under load.' },
  { step: '03 / PRECISION CUTTING', text: 'Controlled axial feed shears clean alloy surfaces across turning, milling, and boring.' },
  { step: '04 / FULL LINEUP', text: 'Flowing seamlessly into our six core cutting geometries and eight stocked divisions.' }
];

export const PASSAGE_TOOLS = [
  { id: 'holders', name: 'Turning Toolholder', desc: 'Rigid external clamping shank engineered for negative triangular inserts and stable chip evacuation.', img: './assets/images/tools/v5_tool_0.png', c1: 'TiN Insert Seat', c2: 'Hardened Shank' },
  { id: 'end-mills', name: 'Solid Carbide End Mill', desc: 'Helical TiN-coated carbide flutes ground for high-feed steel and die-mold finishing.', img: './assets/images/tools/v5_tool_1.png', c1: '4-Flute Geometry', c2: 'h6 Ground Shank' },
  { id: 'drilling-tools', name: 'Indexable U-Drill', desc: 'Coolant-through fluted body pairing SPMG/WCMX carbide inserts for rapid holemaking.', img: './assets/images/tools/v5_tool_2.png', c1: 'Dual Insert Pockets', c2: 'Helical Chip Channel' },
  { id: 'carbide-inserts', name: 'ISO Carbide Inserts', desc: 'CVD & PVD coated turning, profiling, and high-feed milling inserts with precision chipbreakers.', img: './assets/images/tools/v5_tool_3.png', c1: 'Molded Chipbreaker', c2: 'Honed Cutting Edge' },
  { id: 'boring-bars', name: 'Internal Boring Bar', desc: 'Slender anti-vibration internal bar for deep-reach threading and precision bore finishing.', img: './assets/images/tools/v5_tool_4.png', c1: 'Internal Nose', c2: 'Precision Reach Bar' },
  { id: 'inserted-cutters', name: 'SNMX12 Face Mill', desc: '4-flute double-sided indexable face milling body for flat, mirror-grade VMC surfacing.', img: './assets/images/tools/v5_tool_5.png', c1: '4-Pocket Body', c2: '22 mm Arbor Bore' }
];

export const DIVISIONS = [
  { id: 'carbide-inserts', num: '01', name: 'Carbide Inserts', desc: 'Turning, threading, grooving, and high-feed milling grades stocked across ISO shapes and chipbreakers.', img: './assets/images/divisions/opt_carbide-inserts.jpg' },
  { id: 'holders', num: '02', name: 'Tool Holders', desc: 'Rigid external turning, threading, and parting CNC shanks with precision pocket seating.', img: './assets/images/divisions/opt_holders.jpg' },
  { id: 'drilling-tools', num: '03', name: 'Drilling Tools', desc: 'Indexable U-drills, SPMG/WCMX drill bodies, and solid carbide drills for steel and cast iron.', img: './assets/images/divisions/opt_drilling-tools.jpg' },
  { id: 'boring-bars', num: '04', name: 'Boring Bars & Kits', desc: 'Internal threading bars, anti-vibration steel shanks, and precision adjustable boring kits.', img: './assets/images/divisions/opt_boring-bars.jpg' },
  { id: 'end-mills', num: '05', name: 'End Mills & Ball Noses', desc: '4-flute flat, corner-radius, and ball-nose solid carbide mills for high-speed VMC finishing.', img: './assets/images/divisions/opt_end-mills.jpg' },
  { id: 'inserted-cutters', num: '06', name: 'Inserted Cutters', desc: 'Double-sided face mills, 90° shoulder cutters, and high-feed indexable milling bodies.', img: './assets/images/divisions/opt_inserted-cutters.jpg' },
  { id: 'machine-tools', num: '07', name: 'Machine Accessories', desc: 'BT40/BT50 arbors, ER32 collet chucks, MAS 403 pull studs, and balanced spindle clamping.', img: './assets/images/divisions/opt_machine-tools.jpg' },
  { id: 'spare-parts', num: '08', name: 'Spare Parts', desc: 'Torx insert screws, carbide shims, clamps, wedges, and precision service wrenches.', img: './assets/images/divisions/opt_spare-parts.jpg' }
];

export const DEFAULT_SKUS = [
  { id: 'sku-1', code: 'TNMG 160408-MT', name: 'Negative Triangular Turning Insert', category: 'carbide-inserts', ops: ['turning'], mats: ['steel', 'cast-iron'], spec: 'Medium steel turning · CVD coated', price: 105 },
  { id: 'sku-2', code: 'SPMG 060204 DG', name: 'Indexable U-Drill Carbide Insert', category: 'drilling-tools', ops: ['drilling'], mats: ['steel', 'stainless'], spec: 'U-drill series · 6 mm IC geometry', price: 120 },
  { id: 'sku-3', code: 'WCMX 06T308-CM', name: 'Trigon U-Drill Insert', category: 'drilling-tools', ops: ['drilling'], mats: ['steel', 'cast-iron'], spec: 'High-feed steel & cast iron drilling', price: 90 },
  { id: 'sku-4', code: 'SPMG 090408 DG', name: 'Heavy U-Drill Carbide Insert', category: 'drilling-tools', ops: ['drilling'], mats: ['steel', 'stainless'], spec: 'Large diameter U-drill body', price: 150 },
  { id: 'sku-5', code: 'LNMU 0303-CM', name: 'High-Feed Milling Insert', category: 'carbide-inserts', ops: ['milling'], mats: ['steel', 'hardened'], spec: 'Double-sided 4-edge roughing', price: 165 },
  { id: 'sku-6', code: 'RPMT 1204MO-JS', name: 'Round Profiling Milling Insert', category: 'carbide-inserts', ops: ['milling'], mats: ['hardened', 'stainless'], spec: 'Die & mold copy milling', price: 105 },
  { id: 'sku-7', code: 'TDR 3-CD', name: 'Grooving & Parting Insert', category: 'carbide-inserts', ops: ['grooving', 'turning'], mats: ['steel', 'stainless'], spec: '3 mm cut-off chipbreaker', price: 200 },
  { id: 'sku-8', code: 'AX15', name: 'Precision Indexable Tool Holder', category: 'holders', ops: ['turning'], mats: ['steel', 'cast-iron'], spec: 'Rigid clamping CNC shank', price: 1500 },
  { id: 'sku-9', code: 'IRM 14BSPT', name: 'Internal BSPT Threading Insert', category: 'carbide-inserts', ops: ['threading', 'boring'], mats: ['steel', 'stainless'], spec: '14 TPI BSPT full-profile', price: 200 },
  { id: 'sku-10', code: '14N-14NPT', name: 'NPT Pipe Threading Tooling', category: 'holders', ops: ['threading'], mats: ['steel', 'cast-iron'], spec: '14 TPI tapered pipe thread', price: 1500 },
  { id: 'sku-11', code: 'TTTER 2525', name: 'External Threading Holder 25×25', category: 'holders', ops: ['threading', 'turning'], mats: ['steel', 'stainless'], spec: 'Right-hand 25 mm square shank', price: 1200 },
  { id: 'sku-12', code: 'Threading Boring Bars 16/20/25', name: 'Internal Threading Boring Bar', category: 'boring-bars', ops: ['boring', 'threading'], mats: ['steel', 'stainless'], spec: '16, 20 & 25 mm shank options', price: 2000 },
  { id: 'sku-13', code: 'JDMT07', name: '90° Shoulder Milling Cutter', category: 'inserted-cutters', ops: ['milling'], mats: ['steel', 'hardened'], spec: 'Compact indexable end mill body', price: 1500 },
  { id: 'sku-14', code: '5063', name: 'Heavy Face Milling Arbor / Cutter', category: 'machine-tools', ops: ['milling'], mats: ['steel', 'cast-iron'], spec: 'VMC spindle face milling series', price: 1500 },
  { id: 'sku-15', code: 'SNMX12-50-22-4T', name: '4-Flute Double-Sided Face Mill', category: 'inserted-cutters', ops: ['milling'], mats: ['steel', 'cast-iron', 'hardened'], spec: '50 mm dia · 22 mm bore · 4T', price: 3500 }
];

export const DEFAULT_HERO = {
  headline: 'Precision in every cut.',
  subcopy: 'Genuine carbide inserts, rigid toolholders, drills, and boring systems stocked in Navi Mumbai & Vasai East.'
};

export const OPS = [
  { id: 'all', label: 'All Operations' },
  { id: 'turning', label: 'Turning' },
  { id: 'milling', label: 'Milling' },
  { id: 'drilling', label: 'Drilling' },
  { id: 'threading', label: 'Threading' },
  { id: 'boring', label: 'Boring' },
  { id: 'grooving', label: 'Grooving' }
];

export const MATS = [
  { id: 'all', label: 'All Materials' },
  { id: 'steel', label: 'Carbon / Alloy Steel (P)' },
  { id: 'stainless', label: 'Stainless Steel (M)' },
  { id: 'cast-iron', label: 'Cast Iron (K)' },
  { id: 'hardened', label: 'Hardened / Die Steel (H)' }
];

export const divMap = Object.fromEntries(DIVISIONS.map((d) => [d.id, d]));
