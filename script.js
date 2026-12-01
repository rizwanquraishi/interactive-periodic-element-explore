'use strict';

/**
 * Interactive Periodic Element Explorer
 * Pure HTML5, CSS3, and Vanilla JavaScript
 */

const CATEGORIES = [
  { id: 'all', label: 'All Elements', color: '#0f172a' },
  { id: 'alkali-metal', label: 'Alkali Metals', color: '#fca5a5' },
  { id: 'alkaline-earth', label: 'Alkaline Earth', color: '#fcd34d' },
  { id: 'transition-metal', label: 'Transition Metals', color: '#93c5fd' },
  { id: 'post-transition', label: 'Post-Transition', color: '#5eead4' },
  { id: 'metalloid', label: 'Metalloids', color: '#6ee7b7' },
  { id: 'nonmetal', label: 'Nonmetals', color: '#7dd3fc' },
  { id: 'halogen', label: 'Halogens', color: '#a5b4fc' },
  { id: 'noble-gas', label: 'Noble Gases', color: '#c4b5fd' },
  { id: 'lanthanide', label: 'Lanthanides', color: '#f9a8d4' },
  { id: 'actinide', label: 'Actinides', color: '#fdba74' },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

const SHELL_LETTERS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
const SHELL_MAX = [2, 8, 18, 32, 32, 18, 8];

/**
 * Complete dataset for all 118 elements.
 * Tuple format for compact, readable static storage:
 * [number, symbol, name, mass, category, period, group, row, col, shells, shortConfig, fullConfig, state, en, meltK, boilK, density, discovered, summary, uses]
 */
const RAW_ELEMENTS = [
  [1, 'H', 'Hydrogen', '1.008', 'nonmetal', 1, 1, 1, 1, [1], '1s¹', '1s¹', 'Gas', '2.20', '13.99', '20.27', '0.0000899', '1766', 'Lightest and most abundant chemical element in the universe, forming water and most organic compounds.', ['Ammonia fertilizer production', 'Hydrogen fuel cells', 'Hydrocracking in petroleum refining']],
  [2, 'He', 'Helium', '4.0026', 'noble-gas', 1, 18, 1, 18, [2], '1s²', '1s²', 'Gas', '—', '0.95', '4.22', '0.0001785', '1868', 'Colorless, odorless monatomic noble gas with the lowest boiling point of any known element.', ['MRI superconducting magnet cooling', 'Weather balloons and airships', 'Inert shielding gas in arc welding']],
  [3, 'Li', 'Lithium', '6.94', 'alkali-metal', 2, 1, 2, 1, [2, 1], '[He] 2s¹', '1s² 2s¹', 'Solid', '0.98', '453.65', '1603', '0.534', '1817', 'Least dense solid element and soft silvery metal that reacts vigorously with water.', ['Rechargeable lithium-ion batteries', 'Heat-resistant glass and ceramics', 'High-temperature lubricating greases']],
  [4, 'Be', 'Beryllium', '9.0122', 'alkaline-earth', 2, 2, 2, 2, [2, 2], '[He] 2s²', '1s² 2s²', 'Solid', '1.57', '1560', '2742', '1.85', '1798', 'Lightweight, stiff, high-melting alkaline earth metal transparent to X-rays.', ['X-ray tube windows', 'Aerospace structural alloys', 'Non-sparking copper-beryllium tools']],
  [5, 'B', 'Boron', '10.81', 'metalloid', 2, 13, 2, 13, [2, 3], '[He] 2s² 2p¹', '1s² 2s² 2p¹', 'Solid', '2.04', '2349', '4200', '2.34', '1808', 'Hard, refractory metalloid essential to plant cell walls and borosilicate chemistry.', ['Borosilicate laboratory glassware', 'Fiberglass insulation', 'Neodymium-iron-boron magnets']],
  [6, 'C', 'Carbon', '12.011', 'nonmetal', 2, 14, 2, 14, [2, 4], '[He] 2s² 2p²', '1s² 2s² 2p²', 'Solid', '2.55', '3823', '4098', '2.267', 'Ancient', 'Tetravalent nonmetal capable of forming vast chains and rings, serving as the chemical backbone of life.', ['Steelmaking and carbon fiber composites', 'Activated charcoal water filtration', 'Diamond cutting and grinding tools']],
  [7, 'N', 'Nitrogen', '14.007', 'nonmetal', 2, 15, 2, 15, [2, 5], '[He] 2s² 2p³', '1s² 2s² 2p³', 'Gas', '3.04', '63.15', '77.36', '0.001251', '1772', 'Diatomic gas comprising 78% of Earth’s atmosphere and a key constituent of amino acids and DNA.', ['Cryogenic freezing with liquid nitrogen', 'Modified-atmosphere food packaging', 'Industrial ammonia synthesis']],
  [8, 'O', 'Oxygen', '15.999', 'nonmetal', 2, 16, 2, 16, [2, 6], '[He] 2s² 2p⁴', '1s² 2s² 2p⁴', 'Gas', '3.44', '54.36', '90.20', '0.001429', '1774', 'Highly reactive oxidizing nonmetal vital for aerobic respiration and combustion.', ['Medical respiratory therapy', 'Basic oxygen steelmaking', 'Liquid oxidizer in rocket propulsion']],
  [9, 'F', 'Fluorine', '18.998', 'halogen', 2, 17, 2, 17, [2, 7], '[He] 2s² 2p⁵', '1s² 2s² 2p⁵', 'Gas', '3.98', '53.53', '85.03', '0.001696', '1886', 'Most electronegative and chemically reactive element, forming strong bonds with carbon and metals.', ['Fluoride toothpaste for enamel protection', 'PTFE non-stick coatings', 'Uranium enrichment via UF₆']],
  [10, 'Ne', 'Neon', '20.180', 'noble-gas', 2, 18, 2, 18, [2, 8], '[He] 2s² 2p⁶', '1s² 2s² 2p⁶', 'Gas', '—', '24.56', '27.07', '0.000900', '1898', 'Inert noble gas that emits a bright reddish-orange glow in high-voltage discharge tubes.', ['Illuminated neon signage', 'Helium-neon gas lasers', 'High-voltage surge arresters']],
  [11, 'Na', 'Sodium', '22.990', 'alkali-metal', 3, 1, 3, 1, [2, 8, 1], '[Ne] 3s¹', '1s² 2s² 2p⁶ 3s¹', 'Solid', '0.93', '370.87', '1156', '0.971', '1807', 'Soft, silvery alkali metal essential for nerve signaling and electrolyte balance in living organisms.', ['Table salt (sodium chloride) and food preservation', 'High-pressure sodium street lamps', 'Liquid metal coolant in fast reactors']],
  [12, 'Mg', 'Magnesium', '24.305', 'alkaline-earth', 3, 2, 3, 2, [2, 8, 2], '[Ne] 3s²', '1s² 2s² 2p⁶ 3s²', 'Solid', '1.31', '923', '1363', '1.738', '1755', 'Lightweight structural metal central to the chlorophyll molecule in green plants.', ['Lightweight automotive and laptop alloys', 'Antacids and laxatives (magnesia)', 'Bright white flares and pyrotechnics']],
  [13, 'Al', 'Aluminium', '26.982', 'post-transition', 3, 13, 3, 13, [2, 8, 3], '[Ne] 3s² 3p¹', '1s² 2s² 2p⁶ 3s² 3p¹', 'Solid', '1.61', '933.47', '2792', '2.70', '1825', 'Most abundant metal in Earth’s crust, prized for low density, corrosion resistance, and recyclability.', ['Aircraft fuselages and spacecraft frames', 'Beverage cans and kitchen foil', 'High-voltage overhead power lines']],
  [14, 'Si', 'Silicon', '28.085', 'metalloid', 3, 14, 3, 14, [2, 8, 4], '[Ne] 3s² 3p²', '1s² 2s² 2p⁶ 3s² 3p²', 'Solid', '1.90', '1687', '3538', '2.329', '1824', 'Crystalline semiconductor metalloid that forms the mineral foundation of rocks and modern microelectronics.', ['Microprocessors and integrated circuits', 'Photovoltaic solar panels', 'Silicone sealants and medical tubing']],
  [15, 'P', 'Phosphorus', '30.974', 'nonmetal', 3, 15, 3, 15, [2, 8, 5], '[Ne] 3s² 3p³', '1s² 2s² 2p⁶ 3s² 3p³', 'Solid', '2.19', '317.30', '553.7', '1.82', '1669', 'Reactive multivalent nonmetal vital to cellular energy (ATP), bones, and nucleic acids.', ['Phosphate agricultural fertilizers', 'Safety matchbox striking strips', 'Detergents and food acidulants']],
  [16, 'S', 'Sulfur', '32.06', 'nonmetal', 3, 16, 3, 16, [2, 8, 6], '[Ne] 3s² 3p⁴', '1s² 2s² 2p⁶ 3s² 3p⁴', 'Solid', '2.58', '388.36', '717.8', '2.07', 'Ancient', 'Bright yellow nonmetal occurring naturally near volcanic vents and essential in protein disulfide bridges.', ['Sulfuric acid industrial manufacturing', 'Vulcanization of natural rubber tires', 'Fungicides and winemaking preservatives']],
  [17, 'Cl', 'Chlorine', '35.45', 'halogen', 3, 17, 3, 17, [2, 8, 7], '[Ne] 3s² 3p⁵', '1s² 2s² 2p⁶ 3s² 3p⁵', 'Gas', '3.16', '171.6', '239.11', '0.003214', '1774', 'Yellow-green oxidizing halogen gas widely used in water purification and polymer synthesis.', ['Municipal drinking water disinfection', 'PVC piping and construction vinyl', 'Household bleach and sanitation']],
  [18, 'Ar', 'Argon', '39.948', 'noble-gas', 3, 18, 3, 18, [2, 8, 8], '[Ne] 3s² 3p⁶', '1s² 2s² 2p⁶ 3s² 3p⁶', 'Gas', '—', '83.80', '87.30', '0.001784', '1894', 'Third most abundant gas in Earth’s atmosphere, prized for complete chemical inertness.', ['Double-pane insulating window gas', 'TIG and MIG welding shielding gas', 'Incandescent and museum archive preservation']],
  [19, 'K', 'Potassium', '39.098', 'alkali-metal', 4, 1, 4, 1, [2, 8, 8, 1], '[Ar] 4s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹', 'Solid', '0.82', '336.53', '1032', '0.862', '1807', 'Highly reactive alkali metal essential to cellular ion pumps and agricultural crop nutrition.', ['Potash fertilizers for crop growth', 'Potassium hydroxide in liquid soaps', 'Low-sodium dietary salt substitutes']],
  [20, 'Ca', 'Calcium', '40.078', 'alkaline-earth', 4, 2, 4, 2, [2, 8, 8, 2], '[Ar] 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s²', 'Solid', '1.00', '1115', '1757', '1.54', '1808', 'Abundant alkaline earth metal forming mineral structures in limestone, shells, and vertebrate bones.', ['Portland cement and plaster construction', 'Dietary bone health supplements', 'Deoxidizer in steel and alloy production']],
  [21, 'Sc', 'Scandium', '44.956', 'transition-metal', 4, 3, 4, 3, [2, 8, 9, 2], '[Ar] 3d¹ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹ 4s²', 'Solid', '1.36', '1814', '3109', '2.985', '1879', 'Silvery-white transition metal that dramatically strengthens lightweight aluminum alloys.', ['Aerospace aluminum-scandium alloys', 'High-intensity stadium metal-halide lamps', 'High-performance bicycle frames and bats']],
  [22, 'Ti', 'Titanium', '47.867', 'transition-metal', 4, 4, 4, 4, [2, 8, 10, 2], '[Ar] 3d² 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d² 4s²', 'Solid', '1.54', '1941', '3560', '4.506', '1791', 'Lustrous transition metal combining steel-like strength with low weight and exceptional corrosion resistance.', ['Biocompatible orthopedic and dental implants', 'Jet engine blades and airframes', 'Titanium dioxide white paint pigment']],
  [23, 'V', 'Vanadium', '50.942', 'transition-metal', 4, 5, 4, 5, [2, 8, 11, 2], '[Ar] 3d³ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d³ 4s²', 'Solid', '1.63', '2183', '3680', '6.11', '1801', 'Ductile transition metal known for vibrant multi-colored oxidation states in solution.', ['High-strength tool and spring steels', 'Vanadium redox flow grid batteries', 'Sulfuric acid catalyst (V₂O₅)']],
  [24, 'Cr', 'Chromium', '51.996', 'transition-metal', 4, 6, 4, 6, [2, 8, 13, 1], '[Ar] 3d⁵ 4s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹', 'Solid', '1.66', '2180', '2944', '7.15', '1797', 'Hard, mirror-bright metal whose passive oxide layer protects stainless steel from rust.', ['Stainless steel alloys', 'Decorative and wear-resistant chrome plating', 'Leather tanning and pigments']],
  [25, 'Mn', 'Manganese', '54.938', 'transition-metal', 4, 7, 4, 7, [2, 8, 13, 2], '[Ar] 3d⁵ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s²', 'Solid', '1.55', '1519', '2334', '7.44', '1774', 'Brittle grey metal crucial for removing sulfur and oxygen during steel smelting.', ['Railroad tracks and heavy-duty steel', 'Alkaline battery cathodes (MnO₂)', 'Aluminum beverage can alloys']],
  [26, 'Fe', 'Iron', '55.845', 'transition-metal', 4, 8, 4, 8, [2, 8, 14, 2], '[Ar] 3d⁶ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²', 'Solid', '1.83', '1811', '3134', '7.874', 'Ancient', 'Ferromagnetic metal forming Earth’s core and the oxygen-binding center of hemoglobin.', ['Structural steel for bridges and buildings', 'Cast iron cookware and machinery', 'Permanent magnets and transformer cores']],
  [27, 'Co', 'Cobalt', '58.933', 'transition-metal', 4, 9, 4, 9, [2, 8, 15, 2], '[Ar] 3d⁷ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁷ 4s²', 'Solid', '1.88', '1768', '3200', '8.90', '1735', 'Ferromagnetic metal famed for deep cobalt-blue glass pigments and high-temperature superalloys.', ['Lithium-ion battery cathodes', 'Jet turbine superalloys', 'Cobalt blue ceramic and glass glazes']],
  [28, 'Ni', 'Nickel', '58.693', 'transition-metal', 4, 10, 4, 10, [2, 8, 16, 2], '[Ar] 3d⁸ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s²', 'Solid', '1.91', '1728', '3186', '8.908', '1751', 'Corrosion-resistant silvery metal widely alloyed with iron, chromium, and copper.', ['Stainless steel and corrosion-proof plating', 'Rechargeable NiMH and EV battery cathodes', 'Minting of durable circulation coins']],
  [29, 'Cu', 'Copper', '63.546', 'transition-metal', 4, 11, 4, 11, [2, 8, 18, 1], '[Ar] 3d¹⁰ 4s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹', 'Solid', '1.90', '1357.77', '2835', '8.96', 'Ancient', 'Reddish-orange ductile metal with exceptional electrical and thermal conductivity.', ['Electrical building wiring and motor windings', 'Potable water plumbing pipes', 'Bronze and brass architectural alloys']],
  [30, 'Zn', 'Zinc', '65.38', 'transition-metal', 4, 12, 4, 12, [2, 8, 18, 2], '[Ar] 3d¹⁰ 4s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s²', 'Solid', '1.65', '692.68', '1180', '7.134', '1746', 'Bluish-silver metal essential to enzyme catalysis and sacrificial corrosion protection.', ['Galvanized steel guardrails and roofs', 'Zinc oxide sunscreens and ointments', 'Brass alloys and die-cast hardware']],
  [31, 'Ga', 'Gallium', '69.723', 'post-transition', 4, 13, 4, 13, [2, 8, 18, 3], '[Ar] 3d¹⁰ 4s² 4p¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p¹', 'Solid', '1.81', '302.91', '2673', '5.91', '1875', 'Soft metal that melts just above room temperature in a warm hand, expanding when frozen.', ['Blue and white LEDs (gallium nitride)', 'High-speed smartphone RF chips (GaAs)', 'Non-toxic medical thermometers (galinstan)']],
  [32, 'Ge', 'Germanium', '72.630', 'metalloid', 4, 14, 4, 14, [2, 8, 18, 4], '[Ar] 3d¹⁰ 4s² 4p²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p²', 'Solid', '2.01', '1211.4', '3106', '5.323', '1886', 'Lustrous grey-white semiconductor metalloid transparent to infrared wavelengths.', ['Fiber-optic communication cores', 'Thermal imaging infrared lenses', 'High-efficiency space solar cells']],
  [33, 'As', 'Arsenic', '74.922', 'metalloid', 4, 15, 4, 15, [2, 8, 18, 5], '[Ar] 3d¹⁰ 4s² 4p³', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p³', 'Solid', '2.18', '1090', '887', '5.727', '1250', 'Toxic metalloid that sublimes upon heating and is used in trace amounts for semiconductor doping.', ['Gallium arsenide laser diodes', 'Lead-acid battery grid hardening', 'N-type silicon semiconductor doping']],
  [34, 'Se', 'Selenium', '78.971', 'nonmetal', 4, 16, 4, 16, [2, 8, 18, 6], '[Ar] 3d¹⁰ 4s² 4p⁴', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁴', 'Solid', '2.55', '494', '958', '4.809', '1817', 'Photoconductive nonmetal whose electrical conductivity increases sharply under illumination.', ['Photocopier drums and light sensors', 'Anti-dandruff shampoos (selenium sulfide)', 'Decolorizing and ruby tinting of glass']],
  [35, 'Br', 'Bromine', '79.904', 'halogen', 4, 17, 4, 17, [2, 8, 18, 7], '[Ar] 3d¹⁰ 4s² 4p⁵', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁵', 'Liquid', '2.96', '265.8', '332.0', '3.122', '1826', 'Only nonmetallic element that is liquid at room temperature, emitting dense reddish-brown vapor.', ['Brominated flame retardants in plastics', 'Hot tub and spa water sanitization', 'Oil well drilling completion fluids']],
  [36, 'Kr', 'Krypton', '83.798', 'noble-gas', 4, 18, 4, 18, [2, 8, 18, 8], '[Ar] 3d¹⁰ 4s² 4p⁶', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶', 'Gas', '3.00', '115.79', '119.93', '0.003733', '1898', 'Dense noble gas producing bright white emission spectra under electrical discharge.', ['High-speed photography flash lamps', 'Energy-efficient multipane window fills', 'Hall-effect satellite ion thrusters']],
  [37, 'Rb', 'Rubidium', '85.468', 'alkali-metal', 5, 1, 5, 1, [2, 8, 18, 8, 1], '[Kr] 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 5s¹', 'Solid', '0.82', '312.46', '961', '1.532', '1861', 'Very soft silvery-white alkali metal that ignites spontaneously in air and burns violet.', ['Precision rubidium atomic clocks', 'Laser cooling physics experiments', 'Specialty night-vision photocathodes']],
  [38, 'Sr', 'Strontium', '87.62', 'alkaline-earth', 5, 2, 5, 2, [2, 8, 18, 8, 2], '[Kr] 5s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 5s²', 'Solid', '0.95', '1050', '1655', '2.64', '1790', 'Soft silvery metal famous for imparting a brilliant crimson flame color.', ['Crimson red fireworks and road flares', 'Ferrite ceramic magnets in speakers', 'Sensitive-toothpastes (strontium chloride)']],
  [39, 'Y', 'Yttrium', '88.906', 'transition-metal', 5, 3, 5, 3, [2, 8, 18, 9, 2], '[Kr] 4d¹ 5s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹ 5s²', 'Solid', '1.22', '1799', '3609', '4.469', '1794', 'Rare-earth transition metal widely paired with lanthanides in phosphors and lasers.', ['YAG surgical and industrial lasers', 'White LED phosphor coatings', 'YBCO high-temperature superconductors']],
  [40, 'Zr', 'Zirconium', '91.224', 'transition-metal', 5, 4, 5, 4, [2, 8, 18, 10, 2], '[Kr] 4d² 5s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d² 5s²', 'Solid', '1.33', '2128', '4682', '6.506', '1789', 'Corrosion-proof transition metal with very low neutron absorption cross-section.', ['Nuclear fuel rod cladding', 'Cubic zirconia gemstone simulants', 'Zirconia ceramic dental crowns and knives']],
  [41, 'Nb', 'Niobium', '92.906', 'transition-metal', 5, 5, 5, 5, [2, 8, 18, 12, 1], '[Kr] 4d⁴ 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁴ 5s¹', 'Solid', '1.6', '2750', '5017', '8.57', '1801', 'Refractory ductile metal that becomes superconducting at cryogenic temperatures.', ['MRI and particle accelerator superconducting coils', 'High-strength pipeline micro-alloyed steel', 'Rocket thruster nozzles and camera lenses']],
  [42, 'Mo', 'Molybdenum', '95.95', 'transition-metal', 5, 6, 5, 6, [2, 8, 18, 13, 1], '[Kr] 4d⁵ 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁵ 5s¹', 'Solid', '2.16', '2896', '4912', '10.22', '1778', 'Very high-melting metal essential both in ultra-hard alloys and nitrogen-fixing enzymes.', ['High-strength armor and structural steels', 'MoS₂ dry high-pressure lubricants', 'Medical imaging Technetium-99m production']],
  [43, 'Tc', 'Technetium', '[98]', 'transition-metal', 5, 7, 5, 7, [2, 8, 18, 13, 2], '[Kr] 4d⁵ 5s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁵ 5s²', 'Solid', '1.9', '2430', '4538', '11.5', '1937', 'Lightest element with no stable isotopes; first element produced synthetically in a laboratory.', ['Hospital nuclear medicine SPECT scans', 'Industrial radiotracer flow calibration', 'Corrosion inhibition research']],
  [44, 'Ru', 'Ruthenium', '101.07', 'transition-metal', 5, 8, 5, 8, [2, 8, 18, 15, 1], '[Kr] 4d⁷ 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁷ 5s¹', 'Solid', '2.2', '2607', '4423', '12.37', '1844', 'Rare platinum-group metal resistant to acids and prized for catalysis and wear-resistant coatings.', ['Wear-resistant electrical contacts and resistors', 'Olefin metathesis chemical catalysts', 'High-density magnetic hard-drive layers']],
  [45, 'Rh', 'Rhodium', '102.91', 'transition-metal', 5, 9, 5, 9, [2, 8, 18, 16, 1], '[Kr] 4d⁸ 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d⁸ 5s¹', 'Solid', '2.28', '2237', '3968', '12.41', '1803', 'Highly reflective, corrosion-immune noble metal essential for automotive emission control.', ['Three-way automotive catalytic converters', 'Bright tarnish-free white gold jewelry plating', 'Optical mirrors and searchlight reflectors']],
  [46, 'Pd', 'Palladium', '106.42', 'transition-metal', 5, 10, 5, 10, [2, 8, 18, 18], '[Kr] 4d¹⁰', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰', 'Solid', '2.20', '1828.05', '3236', '12.02', '1803', 'Platinum-group metal capable of absorbing up to 900 times its own volume of hydrogen gas.', ['Gasoline vehicle catalytic converters', 'Multilayer ceramic capacitors in electronics', 'Hydrogen purification membranes']],
  [47, 'Ag', 'Silver', '107.87', 'transition-metal', 5, 11, 5, 11, [2, 8, 18, 18, 1], '[Kr] 4d¹⁰ 5s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s¹', 'Solid', '1.93', '1234.93', '2435', '10.501', 'Ancient', 'Precious metal exhibiting the highest electrical and thermal conductivity of all elements.', ['Solar panel conductive silver paste', 'High-frequency printed circuit contacts', 'Jewelry, tableware, and antimicrobial dressings']],
  [48, 'Cd', 'Cadmium', '112.41', 'transition-metal', 5, 12, 5, 12, [2, 8, 18, 18, 2], '[Kr] 4d¹⁰ 5s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s²', 'Solid', '1.69', '594.22', '1040', '8.69', '1817', 'Soft bluish-white metal with strong neutron-absorbing capacity and vivid sulfide pigments.', ['Cadmium telluride thin-film solar panels', 'Nuclear reactor neutron control rods', 'Quantum dots in QLED displays']],
  [49, 'In', 'Indium', '114.82', 'post-transition', 5, 13, 5, 13, [2, 8, 18, 18, 3], '[Kr] 4d¹⁰ 5s² 5p¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p¹', 'Solid', '1.78', '429.75', '2345', '7.31', '1863', 'Ultra-soft silvery metal that emits a faint crackling cry when bent and wets glass.', ['Transparent indium tin oxide touchscreens', 'Lead-free low-temperature electronics solder', 'Cryogenic vacuum seals']],
  [50, 'Sn', 'Tin', '118.71', 'post-transition', 5, 14, 5, 14, [2, 8, 18, 18, 4], '[Kr] 4d¹⁰ 5s² 5p²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p²', 'Solid', '1.96', '505.08', '2875', '7.287', 'Ancient', 'Malleable post-transition metal used since the Bronze Age for alloys and corrosion-resistant plating.', ['Lead-free circuit board solder', 'Tin-plated steel food cans', 'Bronze alloys with copper']],
  [51, 'Sb', 'Antimony', '121.76', 'metalloid', 5, 15, 5, 15, [2, 8, 18, 18, 5], '[Kr] 4d¹⁰ 5s² 5p³', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p³', 'Solid', '2.05', '903.78', '1860', '6.685', 'Ancient', 'Lustrous grey metalloid that expands slightly upon freezing and enhances flame retardancy.', ['Flame-retardant textiles and electronics plastics', 'Lead-antimony automotive starter batteries', 'Infrared detector semiconductors (InSb)']],
  [52, 'Te', 'Tellurium', '127.60', 'metalloid', 5, 16, 5, 16, [2, 8, 18, 18, 6], '[Kr] 4d¹⁰ 5s² 5p⁴', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁴', 'Solid', '2.1', '722.66', '1261', '6.232', '1782', 'Silvery-white metalloid semiconductor related to sulfur and selenium.', ['Thermoelectric Peltier cooling modules', 'CdTe utility-scale solar arrays', 'Machinability additive in steel and copper']],
  [53, 'I', 'Iodine', '126.90', 'halogen', 5, 17, 5, 17, [2, 8, 18, 18, 7], '[Kr] 4d¹⁰ 5s² 5p⁵', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁵', 'Solid', '2.66', '386.85', '457.4', '4.933', '1811', 'Dark violet crystalline halogen that sublimes into purple vapor and is vital for thyroid hormones.', ['Iodized table salt for thyroid health', 'Povidone-iodine surgical antiseptics', 'Medical CT X-ray contrast agents']],
  [54, 'Xe', 'Xenon', '131.29', 'noble-gas', 5, 18, 5, 18, [2, 8, 18, 18, 8], '[Kr] 4d¹⁰ 5s² 5p⁶', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶', 'Gas', '2.6', '161.4', '165.03', '0.005887', '1898', 'Heavy noble gas capable of forming compounds with fluorine and emitting intense blue-white light.', ['Deep-space spacecraft ion thrusters', 'Cinema projector and HID automotive lamps', 'Medical inhalation anesthesia and MRI imaging']],
  [55, 'Cs', 'Cesium', '132.91', 'alkali-metal', 6, 1, 6, 1, [2, 8, 18, 18, 8, 1], '[Xe] 6s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 6s¹', 'Solid', '0.79', '301.59', '944', '1.93', '1860', 'Pale gold alkali metal melting near room temperature whose hyperfine transition defines the SI second.', ['Primary cesium-133 atomic clocks and GPS timing', 'High-density oil drilling brines', 'Infrared vacuum photocells']],
  [56, 'Ba', 'Barium', '137.33', 'alkaline-earth', 6, 2, 6, 2, [2, 8, 18, 18, 8, 2], '[Xe] 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 6s²', 'Solid', '0.89', '1000', '2170', '3.594', '1808', 'Dense alkaline earth metal that absorbs X-rays strongly and burns with an apple-green flame.', ['Barium sulfate gastrointestinal X-ray imaging', 'Bright green pyrotechnic fireworks', 'Vacuum tube getters and drilling fluids']],
  [57, 'La', 'Lanthanum', '138.91', 'lanthanide', 6, 3, 9, 4, [2, 8, 18, 18, 9, 2], '[Xe] 5d¹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 5d¹ 6s²', 'Solid', '1.10', '1193', '3737', '6.145', '1839', 'Soft silvery metal lending its name to the lanthanide series and improving glass refractive index.', ['High-refractive-index camera and telescope lenses', 'Hybrid vehicle NiMH battery anodes', 'Petroleum fluid catalytic cracking catalysts']],
  [58, 'Ce', 'Cerium', '140.12', 'lanthanide', 6, 3, 9, 5, [2, 8, 18, 19, 9, 2], '[Xe] 4f¹ 5d¹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹ 5d¹ 6s²', 'Solid', '1.12', '1068', '3716', '6.77', '1803', 'Most abundant rare-earth element, easily sparking when struck against iron.', ['Ferrocerium lighter flints', 'Optical precision glass polishing powder', 'Self-cleaning oven and catalytic converter oxides']],
  [59, 'Pr', 'Praseodymium', '140.91', 'lanthanide', 6, 3, 9, 6, [2, 8, 18, 21, 8, 2], '[Xe] 4f³ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f³ 6s²', 'Solid', '1.13', '1208', '3793', '6.77', '1885', 'Malleable lanthanide that colors glass a crisp yellow-green and strengthens magnesium alloys.', ['Glassblower protective welding goggles', 'High-strength aircraft engine magnesium alloys', 'High-power permanent magnet additives']],
  [60, 'Nd', 'Neodymium', '144.24', 'lanthanide', 6, 3, 9, 7, [2, 8, 18, 22, 8, 2], '[Xe] 4f⁴ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁴ 6s²', 'Solid', '1.14', '1297', '3347', '7.01', '1885', 'Silvery lanthanide central to the strongest permanent magnets known.', ['Wind turbine and EV neodymium magnets', 'Headphone and smartphone speaker drivers', 'Nd:YAG industrial cutting lasers']],
  [61, 'Pm', 'Promethium', '[145]', 'lanthanide', 6, 3, 9, 8, [2, 8, 18, 23, 8, 2], '[Xe] 4f⁵ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁵ 6s²', 'Solid', '1.13', '1315', '3273', '7.26', '1945', 'Radioactive lanthanide with no stable isotopes, produced in fission reactors.', ['Miniature betavoltaic space batteries', 'Luminous dial paint phosphor excitation', 'Industrial sheet-thickness gauges']],
  [62, 'Sm', 'Samarium', '150.36', 'lanthanide', 6, 3, 9, 9, [2, 8, 18, 24, 8, 2], '[Xe] 4f⁶ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁶ 6s²', 'Solid', '1.17', '1345', '2067', '7.52', '1879', 'Moderately hard lanthanide valued for magnets that resist demagnetization at high temperatures.', ['Samarium-cobalt aerospace magnets', 'Nuclear reactor neutron absorbers', 'Targeted cancer radiotherapy (Sm-153)']],
  [63, 'Eu', 'Europium', '151.96', 'lanthanide', 6, 3, 9, 10, [2, 8, 18, 25, 8, 2], '[Xe] 4f⁷ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁷ 6s²', 'Solid', '1.2', '1099', '1802', '5.243', '1901', 'Most reactive lanthanide and premier red/blue phosphor activator in luminescence.', ['Anti-counterfeiting fluorescent Euro banknote ink', 'LED and display red phosphors', 'Biomedical fluorescence assay tags']],
  [64, 'Gd', 'Gadolinium', '157.25', 'lanthanide', 6, 3, 9, 11, [2, 8, 18, 25, 9, 2], '[Xe] 4f⁷ 5d¹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁷ 5d¹ 6s²', 'Solid', '1.20', '1585', '3546', '7.90', '1880', 'Strongly paramagnetic lanthanide with a Curie temperature near room temperature.', ['Intravenous MRI medical contrast agents', 'Magnetic refrigeration research alloys', 'Nuclear reactor emergency shutdown absorbers']],
  [65, 'Tb', 'Terbium', '158.93', 'lanthanide', 6, 3, 9, 12, [2, 8, 18, 27, 8, 2], '[Xe] 4f⁹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f⁹ 6s²', 'Solid', '1.2', '1629', '3503', '8.23', '1843', 'Malleable lanthanide producing intense emerald-green fluorescence under UV light.', ['Green phosphors in trichromatic lighting', 'Terfenol-D sonar and acoustic actuators', 'Solid-oxide fuel cell stabilizers']],
  [66, 'Dy', 'Dysprosium', '162.50', 'lanthanide', 6, 3, 9, 13, [2, 8, 18, 28, 8, 2], '[Xe] 4f¹⁰ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁰ 6s²', 'Solid', '1.22', '1680', '2840', '8.55', '1886', 'High magnetic susceptibility lanthanide that preserves magnet strength inside hot electric motors.', ['Electric vehicle traction motor magnets', 'Magnetostrictive precision transducers', 'Hard-disk magnetic data recording layers']],
  [67, 'Ho', 'Holmium', '164.93', 'lanthanide', 6, 3, 9, 14, [2, 8, 18, 29, 8, 2], '[Xe] 4f¹¹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹¹ 6s²', 'Solid', '1.23', '1734', '2993', '8.795', '1878', 'Possesses the highest magnetic permeability and magnetic moment of any naturally occurring element.', ['Magnetic flux concentrators for lab magnets', 'Ho:YAG medical urology and eye surgery lasers', 'Cubic zirconia yellow-red glass coloring']],
  [68, 'Er', 'Erbium', '167.26', 'lanthanide', 6, 3, 9, 15, [2, 8, 18, 30, 8, 2], '[Xe] 4f¹² 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹² 6s²', 'Solid', '1.24', '1802', '3141', '9.066', '1843', 'Pink-ion lanthanide critical for amplifying light signals across transoceanic fiber-optic cables.', ['Erbium-doped fiber-optic internet amplifiers', 'Dermatology laser resurfacing tools', 'Pink decorative glass and sunglasses']],
  [69, 'Tm', 'Thulium', '168.93', 'lanthanide', 6, 3, 9, 16, [2, 8, 18, 31, 8, 2], '[Xe] 4f¹³ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹³ 6s²', 'Solid', '1.25', '1818', '2223', '9.32', '1879', 'Rarest stable non-radioactive lanthanide, emitting useful soft X-rays when irradiated.', ['Portable medical and dental X-ray sources', '2-micron surgical fiber lasers', 'High-temperature superconductor ceramics']],
  [70, 'Yb', 'Ytterbium', '173.05', 'lanthanide', 6, 3, 9, 17, [2, 8, 18, 32, 8, 2], '[Xe] 4f¹⁴ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 6s²', 'Solid', '1.1', '1097', '1469', '6.90', '1878', 'Soft malleable lanthanide with a closed 4f shell used in ultra-precise optical lattice clocks.', ['Optical lattice atomic clocks', 'High-power fiber lasers for metal cutting', 'Stress gauges for seismic shockwaves']],
  [71, 'Lu', 'Lutetium', '174.97', 'lanthanide', 6, 3, 9, 18, [2, 8, 18, 32, 9, 2], '[Xe] 4f¹⁴ 5d¹ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹ 6s²', 'Solid', '1.27', '1925', '3675', '9.84', '1907', 'Densest, hardest, and highest-melting lanthanide element.', ['PET medical scanner scintillator crystals', 'Targeted radionuclide cancer therapy (Lu-177)', 'Petroleum alkylation catalysts']],
  [72, 'Hf', 'Hafnium', '178.49', 'transition-metal', 6, 4, 6, 4, [2, 8, 18, 32, 10, 2], '[Xe] 4f¹⁴ 5d² 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d² 6s²', 'Solid', '1.3', '2506', '4876', '13.31', '1923', 'High-melting metal chemically twin to zirconium, but an avid neutron absorber.', ['High-k gate insulators in modern CPUs', 'Submarine nuclear reactor control rods', 'Plasma torch cutting electrodes']],
  [73, 'Ta', 'Tantalum', '180.95', 'transition-metal', 6, 5, 6, 5, [2, 8, 18, 32, 11, 2], '[Xe] 4f¹⁴ 5d³ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d³ 6s²', 'Solid', '1.5', '3290', '5731', '16.654', '1802', 'Extraordinarily corrosion-resistant refractory metal unaffected by most acids below 150 °C.', ['Compact high-capacitance smartphone capacitors', 'Surgical plates, stents, and skull implants', 'Chemical plant acid-proof heat exchangers']],
  [74, 'W', 'Tungsten', '183.84', 'transition-metal', 6, 6, 6, 6, [2, 8, 18, 32, 12, 2], '[Xe] 4f¹⁴ 5d⁴ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d⁴ 6s²', 'Solid', '2.36', '3695', '5828', '19.25', '1783', 'Possesses the highest melting point of all pure metals and density matching gold.', ['Tungsten carbide drill bits and saw blades', 'X-ray tube target anodes', 'Incandescent and TIG welding electrodes']],
  [75, 'Re', 'Rhenium', '186.21', 'transition-metal', 6, 7, 6, 7, [2, 8, 18, 32, 13, 2], '[Xe] 4f¹⁴ 5d⁵ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d⁵ 6s²', 'Solid', '1.9', '3459', '5869', '21.02', '1925', 'Ultra-rare refractory metal capable of withstanding extreme jet-engine thermal creep.', ['Single-crystal jet turbine blades', 'High-octane catalytic reforming catalysts', 'Mass spectrometer ionization filaments']],
  [76, 'Os', 'Osmium', '190.23', 'transition-metal', 6, 8, 6, 8, [2, 8, 18, 32, 14, 2], '[Xe] 4f¹⁴ 5d⁶ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d⁶ 6s²', 'Solid', '2.2', '3306', '5285', '22.59', '1803', 'Densest naturally occurring element on Earth, forming hard bluish-white platinum alloys.', ['Fountain pen nib tips and instrument pivots', 'Electron microscopy biological staining', 'Chemical oxidation catalysts']],
  [77, 'Ir', 'Iridium', '192.22', 'transition-metal', 6, 9, 6, 9, [2, 8, 18, 32, 15, 2], '[Xe] 4f¹⁴ 5d⁷ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d⁷ 6s²', 'Solid', '2.20', '2719', '4701', '22.56', '1803', 'Most corrosion-resistant metal known and geological marker of the Cretaceous–Paleogene asteroid layer.', ['Long-life automotive iridium spark plugs', 'OLED smartphone display emitters', 'High-temperature crystal growth crucibles']],
  [78, 'Pt', 'Platinum', '195.08', 'transition-metal', 6, 10, 6, 10, [2, 8, 18, 32, 17, 1], '[Xe] 4f¹⁴ 5d⁹ 6s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d⁹ 6s¹', 'Solid', '2.28', '2041.4', '4098', '21.45', '1735', 'Ductile, non-tarnishing precious metal indispensable in industrial catalysis and medicine.', ['Hydrogen fuel cell electrocatalysts', 'Cisplatin chemotherapy medications', 'Fine jewelry and precision laboratory electrodes']],
  [79, 'Au', 'Gold', '196.97', 'transition-metal', 6, 11, 6, 11, [2, 8, 18, 32, 18, 1], '[Xe] 4f¹⁴ 5d¹⁰ 6s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s¹', 'Solid', '2.54', '1337.33', '3129', '19.30', 'Ancient', 'Most malleable and ductile metal, chemically immune to oxidation and prized across civilizations.', ['Corrosion-free microelectronic bond wires', 'Spacecraft infrared thermal shielding', 'Bullion reserves, jewelry, and dental inlays']],
  [80, 'Hg', 'Mercury', '200.59', 'transition-metal', 6, 12, 6, 12, [2, 8, 18, 32, 18, 2], '[Xe] 4f¹⁴ 5d¹⁰ 6s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s²', 'Liquid', '2.00', '234.32', '629.88', '13.534', 'Ancient', 'Only metallic element liquid at standard room temperature, capable of forming alloys called amalgams.', ['Fluorescent and UV sterilization lamps', 'Legacy barometers and tilt switches', 'Dental silver amalgams (phasing out)']],
  [81, 'Tl', 'Thallium', '204.38', 'post-transition', 6, 13, 6, 13, [2, 8, 18, 32, 18, 3], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p¹', 'Solid', '1.62', '577', '1746', '11.85', '1861', 'Soft, toxic post-transition metal discovered spectroscopically via its bright green emission line.', ['Infrared optical lenses (KRS-5)', 'Medical cardiac stress imaging (Tl-201)', 'High-index specialty optical glasses']],
  [82, 'Pb', 'Lead', '207.2', 'post-transition', 6, 14, 6, 14, [2, 8, 18, 32, 18, 4], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p²', 'Solid', '1.87', '600.61', '2022', '11.34', 'Ancient', 'Dense, malleable, corrosion-resistant metal that serves as the stable endpoint of radioactive decay chains.', ['Automotive and backup lead-acid batteries', 'Hospital X-ray and nuclear radiation shielding', 'Acoustic dampening and ballast weights']],
  [83, 'Bi', 'Bismuth', '208.98', 'post-transition', 6, 15, 6, 15, [2, 8, 18, 32, 18, 5], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p³', 'Solid', '2.02', '544.7', '1837', '9.78', '1753', 'Brittle, strongly diamagnetic heavy metal famous for iridescent hopper crystals and low toxicity.', ['Stomach remedies (bismuth subsalicylate)', 'Non-toxic lead-free plumbing and fishing weights', 'Fire sprinkler low-melting fusible alloys']],
  [84, 'Po', 'Polonium', '[209]', 'post-transition', 6, 16, 6, 16, [2, 8, 18, 32, 18, 6], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁴', 'Solid', '2.0', '527', '1235', '9.196', '1898', 'Intensely radioactive alpha-emitting element discovered by Marie and Pierre Curie in pitchblende.', ['Industrial anti-static dust brushes', 'Spacecraft compact radioisotope heat sources', 'Neutron trigger sources with beryllium']],
  [85, 'At', 'Astatine', '[210]', 'halogen', 6, 17, 6, 17, [2, 8, 18, 32, 18, 7], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁵', 'Solid', '2.2', '575', '610', '~7', '1940', 'Rarest naturally occurring element in Earth’s crust; a short-lived radioactive halogen.', ['Experimental targeted alpha cancer therapy (At-211)', 'Radiochemical halogenation research', 'Relativistic heavy-atom chemistry studies']],
  [86, 'Rn', 'Radon', '[222]', 'noble-gas', 6, 18, 6, 18, [2, 8, 18, 32, 18, 8], '[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶', 'Gas', '2.2', '202', '211.5', '0.00973', '1900', 'Dense, colorless radioactive noble gas formed naturally by radium decay inside soil and rock.', ['Basement indoor air quality monitoring', 'Geological fault and earthquake precursor tracing', 'Hydrological groundwater flow studies']],
  [87, 'Fr', 'Francium', '[223]', 'alkali-metal', 7, 1, 7, 1, [2, 8, 18, 32, 18, 8, 1], '[Rn] 7s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 7s¹', 'Solid', '0.7', '300', '950', '~1.87', '1939', 'Second rarest natural element; extremely unstable alkali metal with a 22-minute longest half-life.', ['Atomic parity-nonconservation laser spectroscopy', 'Fundamental quantum electrodynamics testing', 'Nuclear structure research at accelerators']],
  [88, 'Ra', 'Radium', '[226]', 'alkaline-earth', 7, 2, 7, 2, [2, 8, 18, 32, 18, 8, 2], '[Rn] 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 7s²', 'Solid', '0.9', '973', '2010', '5.5', '1898', 'Luminescent radioactive alkaline earth metal isolated by Marie and Pierre Curie from uranium ore.', ['Bone-metastasis cancer therapy (Ra-223)', 'Medical radon-222 generator production', 'Historical radioluminescent watch dials']],
  [89, 'Ac', 'Actinium', '[227]', 'actinide', 7, 3, 10, 4, [2, 8, 18, 32, 18, 9, 2], '[Rn] 6d¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 6d¹ 7s²', 'Solid', '1.1', '1323', '3471', '10.07', '1899', 'Silvery radioactive metal that glows pale blue in the dark due to Cherenkov/air ionization.', ['Targeted alpha cancer immunotherapy (Ac-225)', 'Neutron probe radiography sources', 'Deep-space RTG power research']],
  [90, 'Th', 'Thorium', '232.04', 'actinide', 7, 3, 10, 5, [2, 8, 18, 32, 18, 10, 2], '[Rn] 6d² 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 6d² 7s²', 'Solid', '1.3', '2023', '5061', '11.72', '1829', 'Weakly radioactive actinide roughly three times more abundant in Earth’s crust than uranium.', ['High-temperature gas lantern mantles', 'Thoriated tungsten welding electrodes', 'Next-generation molten-salt nuclear fuel']],
  [91, 'Pa', 'Protactinium', '231.04', 'actinide', 7, 3, 10, 6, [2, 8, 18, 32, 20, 9, 2], '[Rn] 5f² 6d¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f² 6d¹ 7s²', 'Solid', '1.5', '1841', '4300', '15.37', '1913', 'Dense, scarce, toxic actinide intermediate between thorium and uranium.', ['Paleoceanographic sediment radiometric dating', 'Basic actinide nuclear physics studies', 'No widespread commercial applications']],
  [92, 'U', 'Uranium', '238.03', 'actinide', 7, 3, 10, 7, [2, 8, 18, 32, 21, 9, 2], '[Rn] 5f³ 6d¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f³ 6d¹ 7s²', 'Solid', '1.38', '1405.3', '4404', '19.1', '1789', 'Dense, weakly radioactive primordial actinide capable of sustaining nuclear fission chain reactions.', ['Commercial nuclear power plant electricity', 'Nuclear naval vessel propulsion', 'Depleted uranium radiation shielding and ballast']],
  [93, 'Np', 'Neptunium', '[237]', 'actinide', 7, 3, 10, 8, [2, 8, 18, 32, 22, 9, 2], '[Rn] 5f⁴ 6d¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f⁴ 6d¹ 7s²', 'Solid', '1.36', '917', '4273', '20.45', '1940', 'First synthetic transuranium actinide element, formed as a byproduct in nuclear reactors.', ['Precursor for Pu-238 deep-space batteries', 'High-energy neutron detector sensors', 'Actinide nuclear fuel cycle research']],
  [94, 'Pu', 'Plutonium', '[244]', 'actinide', 7, 3, 10, 9, [2, 8, 18, 32, 24, 8, 2], '[Rn] 5f⁶ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f⁶ 7s²', 'Solid', '1.28', '912.5', '3501', '19.816', '1940', 'Complex, dense radioactive actinide exhibiting six distinct solid crystal allotropes.', ['Voyager and Mars rover RTG power sources', 'Mixed-oxide (MOX) nuclear reactor fuel', 'Pacemaker historical long-life batteries']],
  [95, 'Am', 'Americium', '[243]', 'actinide', 7, 3, 10, 10, [2, 8, 18, 32, 25, 8, 2], '[Rn] 5f⁷ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f⁷ 7s²', 'Solid', '1.3', '1449', '2880', '12.0', '1944', 'Synthetic transuranic actinide found in tiny, safe quantities inside everyday household smoke alarms.', ['Household ionization smoke detectors', 'Industrial glass and metal thickness gauges', 'Oil-well neutron logging instruments']],
  [96, 'Cm', 'Curium', '[247]', 'actinide', 7, 3, 10, 11, [2, 8, 18, 32, 25, 9, 2], '[Rn] 5f⁷ 6d¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f⁷ 6d¹ 7s²', 'Solid', '1.3', '1613', '3383', '13.51', '1944', 'Intensely radioactive actinide named after Marie and Pierre Curie, glowing red in the dark.', ['Mars rover Alpha Particle X-ray Spectrometers', 'Compact space thermal power research', 'Precursor for heavier transuranic synthesis']],
  [97, 'Bk', 'Berkelium', '[247]', 'actinide', 7, 3, 10, 12, [2, 8, 18, 32, 27, 8, 2], '[Rn] 5f⁹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f⁹ 7s²', 'Solid', '1.3', '1259', '2900', '14.78', '1949', 'Soft silvery synthetic actinide produced in milligram quantities in high-flux reactors.', ['Target material for synthesizing Tennessine (117)', 'Basic heavy-element f-orbital spectroscopy', 'Nuclear stability research']],
  [98, 'Cf', 'Californium', '[251]', 'actinide', 7, 3, 10, 13, [2, 8, 18, 32, 28, 8, 2], '[Rn] 5f¹⁰ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁰ 7s²', 'Solid', '1.3', '1173', '1743', '15.1', '1950', 'Synthetic actinide whose isotope Cf-252 is a remarkably compact, prolific neutron emitter.', ['Nuclear reactor cold startup neutron sources', 'Mineral and coal online elemental analyzers', 'Airport neutron baggage and weld scanners']],
  [99, 'Es', 'Einsteinium', '[252]', 'actinide', 7, 3, 10, 14, [2, 8, 18, 32, 29, 8, 2], '[Rn] 5f¹¹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹¹ 7s²', 'Solid', '1.3', '1133', '1269', '8.84', '1952', 'Soft silvery radioactive actinide first identified in 1952 thermonuclear test debris.', ['Target element for synthesizing Mendelevium', 'Actinide coordination chemistry studies', 'Nuclear decay physics research']],
  [100, 'Fm', 'Fermium', '[257]', 'actinide', 7, 3, 10, 15, [2, 8, 18, 32, 30, 8, 2], '[Rn] 5f¹² 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹² 7s²', 'Solid', '1.3', '1800', '—', '9.7 (est)', '1952', 'Heaviest element reachable by neutron bombardment of lighter elements inside reactors.', ['Scientific nuclear fission studies', 'Heavy actinide chemical separation studies', 'No commercial applications outside research']],
  [101, 'Md', 'Mendelevium', '[258]', 'actinide', 7, 3, 10, 16, [2, 8, 18, 32, 31, 8, 2], '[Rn] 5f¹³ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹³ 7s²', 'Solid', '1.3', '1100', '—', '10.3 (est)', '1955', 'Synthetic actinide named in honor of Dmitri Mendeleev, creator of the periodic table.', ['Single-atom nuclear chemistry research', 'Actinide +2 oxidation state studies', 'No commercial applications outside research']],
  [102, 'No', 'Nobelium', '[259]', 'actinide', 7, 3, 10, 17, [2, 8, 18, 32, 32, 8, 2], '[Rn] 5f¹⁴ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 7s²', 'Solid', '1.3', '1100', '—', '9.9 (est)', '1958', 'Penultimate actinide with a filled 5f shell and unusually stable +2 oxidation state in solution.', ['Laser resonance spectroscopy of heavy nuclei', 'Heavy-ion nuclear reaction studies', 'No commercial applications outside research']],
  [103, 'Lr', 'Lawrencium', '[266]', 'actinide', 7, 3, 10, 18, [2, 8, 18, 32, 32, 8, 3], '[Rn] 5f¹⁴ 7s² 7p¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 7s² 7p¹', 'Solid', '1.3', '1900', '—', '15.6 (est)', '1961', 'Final member of the actinide series, named after cyclotron inventor Ernest Lawrence.', ['First ionization potential relativistic studies', 'Gas-phase superheavy chemistry benchmarks', 'No commercial applications outside research']],
  [104, 'Rf', 'Rutherfordium', '[267]', 'transition-metal', 7, 4, 7, 4, [2, 8, 18, 32, 32, 10, 2], '[Rn] 5f¹⁴ 6d² 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d² 7s²', 'Solid', '—', '2400 (est)', '5800 (est)', '23.2 (est)', '1964', 'First transactinide superheavy element, behaving chemically as a heavier homolog of hafnium.', ['Rapid liquid-phase chromatographic experiments', 'Relativistic d-orbital chemical modeling', 'No commercial applications outside research']],
  [105, 'Db', 'Dubnium', '[268]', 'transition-metal', 7, 5, 7, 5, [2, 8, 18, 32, 32, 11, 2], '[Rn] 5f¹⁴ 6d³ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d³ 7s²', 'Solid', '—', '—', '—', '29.3 (est)', '1967', 'Synthetic transactinide named after the Joint Institute for Nuclear Research in Dubna.', ['Single-atom aqueous halide complex studies', 'Nuclear shell-closure stability research', 'No commercial applications outside research']],
  [106, 'Sg', 'Seaborgium', '[269]', 'transition-metal', 7, 6, 7, 6, [2, 8, 18, 32, 32, 12, 2], '[Rn] 5f¹⁴ 6d⁴ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁴ 7s²', 'Solid', '—', '—', '—', '35.0 (est)', '1974', 'Synthetic element named after Glenn T. Seaborg; forms volatile hexacarbonyl compounds like tungsten.', ['Gas-phase carbonyl chemistry studies', 'Superheavy group 6 periodic trend checks', 'No commercial applications outside research']],
  [107, 'Bh', 'Bohrium', '[270]', 'transition-metal', 7, 7, 7, 7, [2, 8, 18, 32, 32, 13, 2], '[Rn] 5f¹⁴ 6d⁵ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁵ 7s²', 'Solid', '—', '—', '—', '37.1 (est)', '1981', 'Synthetic transactinide named in honor of atomic physicist Niels Bohr.', ['Thermochromatographic oxychloride studies', 'Nuclear alpha-decay chain identification', 'No commercial applications outside research']],
  [108, 'Hs', 'Hassium', '[277]', 'transition-metal', 7, 8, 7, 8, [2, 8, 18, 32, 32, 14, 2], '[Rn] 5f¹⁴ 6d⁶ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁶ 7s²', 'Solid', '—', '—', '—', '40.7 (est)', '1984', 'Synthetic superheavy metal shown to form volatile tetroxide molecules like osmium.', ['Volatile tetroxide gas chromatography', 'Deformed-nucleus stability studies', 'No commercial applications outside research']],
  [109, 'Mt', 'Meitnerium', '[278]', 'transition-metal', 7, 9, 7, 9, [2, 8, 18, 32, 32, 15, 2], '[Rn] 5f¹⁴ 6d⁷ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁷ 7s²', 'Solid', '—', '—', '—', '37.4 (est)', '1982', 'Short-lived synthetic metal named after nuclear fission pioneer Lise Meitner.', ['Heavy-ion fusion cross-section studies', 'Relativistic quantum chemistry modeling', 'No commercial applications outside research']],
  [110, 'Ds', 'Darmstadtium', '[281]', 'transition-metal', 7, 10, 7, 10, [2, 8, 18, 32, 32, 17, 1], '[Rn] 5f¹⁴ 6d⁹ 7s¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁹ 7s¹', 'Solid', '—', '—', '—', '34.8 (est)', '1994', 'Synthetic group 10 element created at GSI Darmstadt via cold fusion of nickel and lead.', ['Superheavy nuclear decay chain research', 'Theoretical relativistic electron modeling', 'No commercial applications outside research']],
  [111, 'Rg', 'Roentgenium', '[282]', 'transition-metal', 7, 11, 7, 11, [2, 8, 18, 32, 32, 17, 2], '[Rn] 5f¹⁴ 6d⁹ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d⁹ 7s²', 'Solid', '—', '—', '—', '28.7 (est)', '1994', 'Synthetic element named after X-ray discoverer Wilhelm Röntgen; predicted silvery due to relativistic effects.', ['Accelerator particle-beam physics research', 'Group 11 relativistic s-orbital studies', 'No commercial applications outside research']],
  [112, 'Cn', 'Copernicium', '[285]', 'transition-metal', 7, 12, 7, 12, [2, 8, 18, 32, 32, 18, 2], '[Rn] 5f¹⁴ 6d¹⁰ 7s²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s²', 'Liquid', '—', '283 (est)', '340 (est)', '14.0 (est)', '1996', 'Volatile superheavy element named after Nicolaus Copernicus; predicted to be liquid or gas at room temperature.', ['Gas-phase adsorption experiments on gold', 'Relativistic closed-shell noble-like studies', 'No commercial applications outside research']],
  [113, 'Nh', 'Nihonium', '[286]', 'post-transition', 7, 13, 7, 13, [2, 8, 18, 32, 32, 18, 3], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p¹', 'Solid', '—', '700 (est)', '1400 (est)', '16 (est)', '2004', 'First element discovered in Asia, synthesized at RIKEN in Japan by bombarding bismuth with zinc.', ['Superheavy nuclear reaction research', '7p-orbital spin-orbit splitting models', 'No commercial applications outside research']],
  [114, 'Fl', 'Flerovium', '[289]', 'post-transition', 7, 14, 7, 14, [2, 8, 18, 32, 32, 18, 4], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p²', 'Solid', '—', '284 (est)', '380 (est)', '11.4 (est)', '1998', 'Volatile superheavy element near the predicted island of nuclear stability.', ['Cryogenic gold-surface volatility experiments', 'Magic-number proton 114 nuclear studies', 'No commercial applications outside research']],
  [115, 'Mc', 'Moscovium', '[290]', 'post-transition', 7, 15, 7, 15, [2, 8, 18, 32, 32, 18, 5], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p³', 'Solid', '—', '670 (est)', '1400 (est)', '13.5 (est)', '2003', 'Synthetic superheavy pnictogen produced by colliding calcium-48 ions with americium-243.', ['Alpha-decay spectroscopy to Nihonium', 'Nuclear shell structure verification', 'No commercial applications outside research']],
  [116, 'Lv', 'Livermorium', '[293]', 'post-transition', 7, 16, 7, 16, [2, 8, 18, 32, 32, 18, 6], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p⁴', 'Solid', '—', '709 (est)', '1085 (est)', '12.9 (est)', '2000', 'Extremely short-lived synthetic element named after Lawrence Livermore National Laboratory.', ['Heavy-ion curium-calcium fusion research', 'Superheavy chalcogen periodic studies', 'No commercial applications outside research']],
  [117, 'Ts', 'Tennessine', '[294]', 'halogen', 7, 17, 7, 17, [2, 8, 18, 32, 32, 18, 7], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p⁵', 'Solid', '—', '723 (est)', '883 (est)', '7.2 (est)', '2010', 'Second-heaviest known element; predicted to exhibit metallic character rather than typical halogen behavior.', ['Berkelium-calcium nuclear fusion studies', 'Relativistic halogen metallization models', 'No commercial applications outside research']],
  [118, 'Og', 'Oganesson', '[294]', 'noble-gas', 7, 18, 7, 18, [2, 8, 18, 32, 32, 18, 8], '[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶', '1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s² 4p⁶ 4d¹⁰ 5s² 5p⁶ 4f¹⁴ 5d¹⁰ 6s² 6p⁶ 5f¹⁴ 6d¹⁰ 7s² 7p⁶', 'Solid', '—', '325 (est)', '450 (est)', '7.2 (est)', '2002', 'Heaviest known element on the periodic table, named after nuclear physicist Yuri Oganessian.', ['Superheavy nuclear shell physics research', 'Relativistic spin-orbit reactivity theory', 'No commercial applications outside research']],
];

const ELEMENTS = RAW_ELEMENTS.map((item) => ({
  number: item[0],
  symbol: item[1],
  name: item[2],
  mass: item[3],
  category: item[4],
  period: item[5],
  group: item[6],
  row: item[7],
  col: item[8],
  shells: item[9],
  shortConfig: item[10],
  fullConfig: item[11],
  state: item[12],
  en: item[13],
  meltK: item[14],
  boilK: item[15],
  density: item[16],
  discovered: item[17],
  summary: item[18],
  uses: item[19],
}));

const ELEMENT_BY_NUMBER = new Map(ELEMENTS.map((el) => [el.number, el]));

const state = {
  selectedNumber: 14,
  activeCategory: 'all',
  searchQuery: '',
  isOrbitPlaying: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  highlightedShell: null,
  hoveredShell: null,
};

// DOM references
const tableEl = document.getElementById('periodic-table');
const categoryFiltersEl = document.getElementById('category-filters');
const categoryLegendEl = document.getElementById('category-legend');
const searchInputEl = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search-btn');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const emptyResetBtn = document.getElementById('empty-reset-btn');
const emptyStateEl = document.getElementById('empty-state');
const matchCountEl = document.getElementById('match-count');
const randomElementBtn = document.getElementById('random-element-btn');

const detailPanelEl = document.getElementById('detail-panel');
const prevElementBtn = document.getElementById('prev-element-btn');
const nextElementBtn = document.getElementById('next-element-btn');
const elementIndexEl = document.getElementById('element-index');
const detailTileEl = document.getElementById('detail-tile');
const detailTileNumberEl = document.getElementById('detail-tile-number');
const detailTileSymbolEl = document.getElementById('detail-tile-symbol');
const detailTileMassEl = document.getElementById('detail-tile-mass');
const detailNameEl = document.getElementById('detail-name');
const detailSubtitleEl = document.getElementById('detail-subtitle');
const detailConfigInlineEl = document.getElementById('detail-config-inline');
const shellSummaryEl = document.getElementById('shell-summary');
const toggleOrbitBtn = document.getElementById('toggle-orbit-btn');
const bohrCanvas = document.getElementById('bohr-canvas');
const canvasHintEl = document.getElementById('canvas-hint');
const shellReadoutEl = document.getElementById('shell-readout');

const propNumberEl = document.getElementById('prop-number');
const propMassEl = document.getElementById('prop-mass');
const propCategoryEl = document.getElementById('prop-category');
const propPeriodGroupEl = document.getElementById('prop-period-group');
const propStateEl = document.getElementById('prop-state');
const propElectronegativityEl = document.getElementById('prop-electronegativity');
const propMeltingEl = document.getElementById('prop-melting');
const propBoilingEl = document.getElementById('prop-boiling');
const propDensityEl = document.getElementById('prop-density');
const propDiscoveredEl = document.getElementById('prop-discovered');
const propConfigEl = document.getElementById('prop-config');
const detailSummaryEl = document.getElementById('detail-summary');
const detailUsesEl = document.getElementById('detail-uses');

const tileElements = new Map();

function buildCategoryControls() {
  categoryFiltersEl.innerHTML = '';
  categoryLegendEl.innerHTML = '';

  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.dataset.category = cat.id;

    if (cat.id !== 'all') {
      const swatch = document.createElement('span');
      swatch.className = 'filter-swatch';
      swatch.style.backgroundColor = cat.color;
      swatch.setAttribute('aria-hidden', 'true');
      btn.appendChild(swatch);
    }

    const text = document.createElement('span');
    text.textContent = cat.label;
    btn.appendChild(text);

    btn.addEventListener('click', () => {
      setActiveCategory(cat.id);
    });

    categoryFiltersEl.appendChild(btn);

    if (cat.id !== 'all') {
      const legendBtn = document.createElement('button');
      legendBtn.type = 'button';
      legendBtn.className = 'legend-item-btn';
      legendBtn.dataset.category = cat.id;

      const swatch = document.createElement('span');
      swatch.className = 'legend-swatch';
      swatch.dataset.category = cat.id;
      swatch.setAttribute('aria-hidden', 'true');
      legendBtn.appendChild(swatch);

      const label = document.createElement('span');
      label.textContent = cat.label;
      legendBtn.appendChild(label);

      legendBtn.addEventListener('click', () => {
        const nextCategory = state.activeCategory === cat.id ? 'all' : cat.id;
        setActiveCategory(nextCategory);
      });

      categoryLegendEl.appendChild(legendBtn);
    }
  });
}

function buildPeriodicTable() {
  tableEl.innerHTML = '';

  // Column group numbers (1..18)
  for (let g = 1; g <= 18; g += 1) {
    const label = document.createElement('div');
    label.className = 'axis-label';
    label.style.gridRow = '1';
    label.style.gridColumn = String(g + 1);
    label.textContent = String(g);
    tableEl.appendChild(label);
  }

  // Row period numbers (1..7)
  for (let p = 1; p <= 7; p += 1) {
    const label = document.createElement('div');
    label.className = 'axis-label';
    label.style.gridRow = String(p + 1);
    label.style.gridColumn = '1';
    label.textContent = String(p);
    tableEl.appendChild(label);
  }

  // f-block series placeholders in Group 3 of Periods 6 and 7
  const lanthMarker = document.createElement('button');
  lanthMarker.type = 'button';
  lanthMarker.className = 'fblock-marker';
  lanthMarker.style.gridRow = '7';
  lanthMarker.style.gridColumn = '4';
  lanthMarker.title = 'Filter Lanthanides (57–71)';
  lanthMarker.innerHTML = '<span>57–71</span><span>La–Lu</span>';
  lanthMarker.addEventListener('click', () => setActiveCategory('lanthanide'));
  tableEl.appendChild(lanthMarker);

  const actinMarker = document.createElement('button');
  actinMarker.type = 'button';
  actinMarker.className = 'fblock-marker';
  actinMarker.style.gridRow = '8';
  actinMarker.style.gridColumn = '4';
  actinMarker.title = 'Filter Actinides (89–103)';
  actinMarker.innerHTML = '<span>89–103</span><span>Ac–Lr</span>';
  actinMarker.addEventListener('click', () => setActiveCategory('actinide'));
  tableEl.appendChild(actinMarker);

  // Detached f-block row labels
  const lanthLabel = document.createElement('div');
  lanthLabel.className = 'fblock-row-label';
  lanthLabel.style.gridRow = '10';
  lanthLabel.textContent = '57–71 Lanthanides';
  tableEl.appendChild(lanthLabel);

  const actinLabel = document.createElement('div');
  actinLabel.className = 'fblock-row-label';
  actinLabel.style.gridRow = '11';
  actinLabel.textContent = '89–103 Actinides';
  tableEl.appendChild(actinLabel);

  // Render all 118 element tiles
  ELEMENTS.forEach((el) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'element-tile';
    tile.dataset.number = String(el.number);
    tile.dataset.category = el.category;
    tile.setAttribute('aria-label', `${el.number} ${el.name} (${el.symbol}), ${CATEGORY_MAP[el.category].label}`);

    // Grid row offset: row 1 is group header, row 9 is spacer gap before f-block
    const gridRow = el.row <= 7 ? el.row + 1 : el.row + 1;
    tile.style.gridRow = String(gridRow);
    tile.style.gridColumn = String(el.col + 1);

    const topRow = document.createElement('div');
    topRow.className = 'tile-top';

    const numSpan = document.createElement('span');
    numSpan.className = 'tile-number';
    numSpan.textContent = String(el.number);

    const stateSpan = document.createElement('span');
    stateSpan.className = 'tile-state';
    stateSpan.textContent = el.state[0];
    stateSpan.title = `${el.state} at 25 °C`;

    topRow.appendChild(numSpan);
    topRow.appendChild(stateSpan);

    const symbolSpan = document.createElement('span');
    symbolSpan.className = 'tile-symbol';
    symbolSpan.textContent = el.symbol;

    const nameSpan = document.createElement('span');
    nameSpan.className = 'tile-name';
    nameSpan.textContent = el.name;

    const massSpan = document.createElement('span');
    massSpan.className = 'tile-mass';
    massSpan.textContent = el.mass;

    tile.appendChild(topRow);
    tile.appendChild(symbolSpan);
    tile.appendChild(nameSpan);
    tile.appendChild(massSpan);

    tile.addEventListener('click', () => {
      selectElement(el.number, { scrollIntoViewOnCompact: true });
    });

    tableEl.appendChild(tile);
    tileElements.set(el.number, tile);
  });
}

function matchesFilter(el) {
  if (state.activeCategory !== 'all' && el.category !== state.activeCategory) {
    return false;
  }

  const query = state.searchQuery.trim().toLowerCase();
  if (!query) {
    return true;
  }

  const byNumber = String(el.number) === query || String(el.number).startsWith(query);
  const bySymbol = el.symbol.toLowerCase().includes(query);
  const byName = el.name.toLowerCase().includes(query);
  return byNumber || bySymbol || byName;
}

function applyFilters() {
  let matchCount = 0;

  ELEMENTS.forEach((el) => {
    const tile = tileElements.get(el.number);
    if (!tile) return;

    const isMatch = matchesFilter(el);
    tile.classList.toggle('is-dimmed', !isMatch);
    if (isMatch) {
      matchCount += 1;
    }
  });

  matchCountEl.textContent = `${matchCount} of ${ELEMENTS.length} elements`;
  emptyStateEl.hidden = matchCount > 0;
  clearSearchBtn.hidden = state.searchQuery.trim().length === 0;

  // Sync active filter button styling
  categoryFiltersEl.querySelectorAll('.filter-btn').forEach((btn) => {
    const active = btn.dataset.category === state.activeCategory;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  categoryLegendEl.querySelectorAll('.legend-item-btn').forEach((btn) => {
    const active = btn.dataset.category === state.activeCategory;
    btn.classList.toggle('is-active', active);
  });
}

function setActiveCategory(categoryId) {
  state.activeCategory = categoryId;
  applyFilters();

  // If the currently selected element isn't in the active filter, jump to the first match
  const current = ELEMENT_BY_NUMBER.get(state.selectedNumber);
  if (current && !matchesFilter(current)) {
    const firstMatch = ELEMENTS.find((el) => matchesFilter(el));
    if (firstMatch) {
      selectElement(firstMatch.number);
    }
  }
}

function resetAllFilters() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  searchInputEl.value = '';
  applyFilters();
}

function formatTemp(kelvinValue) {
  if (!kelvinValue || kelvinValue === '—') return '—';
  const numeric = Number.parseFloat(kelvinValue);
  if (!Number.isNaN(numeric) && !kelvinValue.includes('est')) {
    const celsius = (numeric - 273.15).toFixed(1).replace(/\.0$/, '');
    return `${kelvinValue} K (${celsius} °C)`;
  }
  return `${kelvinValue} K`;
}

function renderShellButtons(el) {
  shellReadoutEl.innerHTML = '';

  el.shells.forEach((count, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shell-btn';
    if (index === el.shells.length - 1) {
      btn.classList.add('is-valence');
    }
    if (state.highlightedShell === index) {
      btn.classList.add('is-highlighted');
    }

    const letter = SHELL_LETTERS[index] || `n${index + 1}`;
    btn.textContent = `${letter}: ${count}`;
    btn.title = `Shell ${letter} (n=${index + 1}): ${count} of ${SHELL_MAX[index]} electrons`;

    btn.addEventListener('mouseenter', () => {
      state.hoveredShell = index;
      updateCanvasHint(el, index);
    });

    btn.addEventListener('mouseleave', () => {
      state.hoveredShell = null;
      updateCanvasHint(el, state.highlightedShell);
    });

    btn.addEventListener('click', () => {
      state.highlightedShell = state.highlightedShell === index ? null : index;
      renderShellButtons(el);
      updateCanvasHint(el, state.highlightedShell);
    });

    shellReadoutEl.appendChild(btn);
  });
}

function updateCanvasHint(el, shellIndex) {
  if (shellIndex === null || shellIndex === undefined || !el.shells[shellIndex]) {
    canvasHintEl.textContent = 'Hover a ring or select a shell below to inspect orbital electrons.';
    return;
  }
  const letter = SHELL_LETTERS[shellIndex] || `n${shellIndex + 1}`;
  const count = el.shells[shellIndex];
  const max = SHELL_MAX[shellIndex];
  const isValence = shellIndex === el.shells.length - 1;
  const roleLabel = isValence ? ' · Valence shell' : '';
  canvasHintEl.textContent = `Shell ${letter} (n=${shellIndex + 1}): ${count} / ${max} electrons${roleLabel}`;
}

function selectElement(atomicNumber, options = {}) {
  const el = ELEMENT_BY_NUMBER.get(atomicNumber);
  if (!el) return;

  state.selectedNumber = el.number;
  state.highlightedShell = null;
  state.hoveredShell = null;

  // Update active tile highlight
  tileElements.forEach((tile, num) => {
    const selected = num === el.number;
    tile.classList.toggle('is-selected', selected);
    tile.setAttribute('aria-current', selected ? 'true' : 'false');
  });

  // Update navigation strip
  elementIndexEl.textContent = `${el.number} / ${ELEMENTS.length}`;
  prevElementBtn.disabled = el.number <= 1;
  nextElementBtn.disabled = el.number >= ELEMENTS.length;

  // Update detail hero
  const categoryLabel = CATEGORY_MAP[el.category]?.label || el.category;
  detailTileEl.dataset.category = el.category;
  detailTileNumberEl.textContent = String(el.number);
  detailTileSymbolEl.textContent = el.symbol;
  detailTileMassEl.textContent = el.mass;

  detailNameEl.textContent = el.name;
  const groupText = el.category === 'lanthanide' || el.category === 'actinide'
    ? 'f-block (Group 3)'
    : `Group ${el.group}`;
  detailSubtitleEl.textContent = `${categoryLabel} · Period ${el.period} · ${groupText} · ${el.state} at 25 °C`;
  detailConfigInlineEl.textContent = el.shortConfig;

  const shellCount = el.shells.length;
  shellSummaryEl.textContent = `${shellCount} ${shellCount === 1 ? 'shell' : 'shells'} · ${el.number} ${el.number === 1 ? 'electron' : 'electrons'}`;
  renderShellButtons(el);
  updateCanvasHint(el, null);

  // Update properties grid
  propNumberEl.textContent = String(el.number);
  propMassEl.textContent = el.mass.startsWith('[') ? `${el.mass} u` : `${el.mass} u`;
  propCategoryEl.textContent = categoryLabel;
  propPeriodGroupEl.textContent = `P${el.period} · G${el.group}`;
  propStateEl.textContent = el.state;
  propElectronegativityEl.textContent = el.en;
  propMeltingEl.textContent = formatTemp(el.meltK);
  propBoilingEl.textContent = formatTemp(el.boilK);
  propDensityEl.textContent = el.density === '—' ? '—' : `${el.density} g/cm³`;
  propDiscoveredEl.textContent = el.discovered;
  propConfigEl.textContent = el.fullConfig;

  // Update characteristics and uses
  detailSummaryEl.textContent = el.summary;
  detailUsesEl.innerHTML = '';
  el.uses.forEach((useText) => {
    const li = document.createElement('li');
    li.textContent = useText;
    detailUsesEl.appendChild(li);
  });

  if (options.scrollIntoViewOnCompact && window.innerWidth <= 1240) {
    detailPanelEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Bohr Electron Shell Canvas Renderer
const bohrCtx = bohrCanvas.getContext('2d');
let orbitTime = 0;
let lastFrameTime = performance.now();
let shellRadiiCache = [];

const CATEGORY_ORBIT_COLORS = {
  'alkali-metal': '#b91c1c',
  'alkaline-earth': '#b45309',
  'transition-metal': '#1d4ed8',
  'post-transition': '#0f766e',
  metalloid: '#047857',
  nonmetal: '#0369a1',
  halogen: '#4338ca',
  'noble-gas': '#6d28d9',
  lanthanide: '#be185d',
  actinide: '#c2410c',
};

function setupHiDPICanvas() {
  const size = 280;
  const dpr = window.devicePixelRatio || 1;
  bohrCanvas.width = size * dpr;
  bohrCanvas.height = size * dpr;
  bohrCanvas.style.width = `${size}px`;
  bohrCanvas.style.height = `${size}px`;
  bohrCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return size;
}

let canvasLogicalSize = setupHiDPICanvas();
window.addEventListener('resize', () => {
  canvasLogicalSize = setupHiDPICanvas();
});

function drawBohrDiagram(timestamp) {
  const dt = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
  lastFrameTime = timestamp;

  if (state.isOrbitPlaying) {
    orbitTime += dt;
  }

  const el = ELEMENT_BY_NUMBER.get(state.selectedNumber);
  if (!el) {
    requestAnimationFrame(drawBohrDiagram);
    return;
  }

  const size = canvasLogicalSize;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = size * 0.44;
  const nucleusRadius = el.shells.length >= 6 ? 18 : 21;
  const numShells = el.shells.length;
  const accentColor = CATEGORY_ORBIT_COLORS[el.category] || '#0284c7';
  const activeShellIndex = state.hoveredShell !== null ? state.hoveredShell : state.highlightedShell;

  bohrCtx.clearRect(0, 0, size, size);
  shellRadiiCache = [];

  // Subtle polar crosshair guides for scientific precision
  bohrCtx.save();
  bohrCtx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  bohrCtx.lineWidth = 1;
  bohrCtx.beginPath();
  bohrCtx.moveTo(cx, 12);
  bohrCtx.lineTo(cx, size - 12);
  bohrCtx.moveTo(12, cy);
  bohrCtx.lineTo(size - 12, cy);
  bohrCtx.stroke();
  bohrCtx.restore();

  // Compute concentric shell radii evenly between nucleus and outer bound
  const innerMargin = nucleusRadius + 14;
  const ringStep = numShells > 1 ? (maxRadius - innerMargin) / (numShells - 1) : 0;

  el.shells.forEach((electronCount, shellIndex) => {
    const radius = numShells === 1 ? maxRadius * 0.65 : innerMargin + shellIndex * ringStep;
    shellRadiiCache.push(radius);

    const isValence = shellIndex === numShells - 1;
    const isFocused = activeShellIndex === shellIndex;

    // Orbit ring
    bohrCtx.beginPath();
    bohrCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    if (isFocused) {
      bohrCtx.strokeStyle = accentColor;
      bohrCtx.lineWidth = 2.2;
    } else if (isValence) {
      bohrCtx.strokeStyle = 'rgba(15, 23, 42, 0.28)';
      bohrCtx.lineWidth = 1.4;
    } else {
      bohrCtx.strokeStyle = 'rgba(100, 116, 139, 0.26)';
      bohrCtx.lineWidth = 1;
    }
    bohrCtx.stroke();

    // Orbiting electrons along this shell
    const direction = shellIndex % 2 === 0 ? 1 : -1;
    const baseSpeed = 0.55 / (1 + shellIndex * 0.32);
    const phaseOffset = shellIndex * 0.7;

    for (let i = 0; i < electronCount; i += 1) {
      const angle =
        (i / electronCount) * Math.PI * 2 +
        orbitTime * baseSpeed * direction +
        phaseOffset;
      const ex = cx + Math.cos(angle) * radius;
      const ey = cy + Math.sin(angle) * radius;

      const dotRadius = isFocused ? 4.4 : isValence ? 4.0 : 3.2;

      bohrCtx.beginPath();
      bohrCtx.arc(ex, ey, dotRadius, 0, Math.PI * 2);
      bohrCtx.fillStyle = isValence || isFocused ? accentColor : '#334155';
      bohrCtx.fill();

      // Crisp white halo around electron for separation against rings
      bohrCtx.lineWidth = 1.2;
      bohrCtx.strokeStyle = '#ffffff';
      bohrCtx.stroke();
    }
  });

  // Nucleus circle at center
  bohrCtx.beginPath();
  bohrCtx.arc(cx, cy, nucleusRadius, 0, Math.PI * 2);
  bohrCtx.fillStyle = '#0f172a';
  bohrCtx.fill();
  bohrCtx.lineWidth = 2.5;
  bohrCtx.strokeStyle = accentColor;
  bohrCtx.stroke();

  // Nucleus symbol + proton count
  bohrCtx.fillStyle = '#ffffff';
  bohrCtx.textAlign = 'center';
  bohrCtx.textBaseline = 'middle';
  bohrCtx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  bohrCtx.fillText(el.symbol, cx, cy - 4);
  bohrCtx.font = '500 8.5px "IBM Plex Mono", monospace';
  bohrCtx.fillStyle = '#cbd5e1';
  bohrCtx.fillText(`${el.number}p⁺`, cx, cy + 7.5);

  requestAnimationFrame(drawBohrDiagram);
}

// Canvas pointer interaction to inspect individual electron shells
bohrCanvas.addEventListener('mousemove', (event) => {
  const rect = bohrCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  const dist = Math.hypot(x, y);

  let closestShell = null;
  let minDelta = 11;
  shellRadiiCache.forEach((radius, idx) => {
    const delta = Math.abs(dist - radius);
    if (delta < minDelta) {
      minDelta = delta;
      closestShell = idx;
    }
  });

  if (state.hoveredShell !== closestShell) {
    state.hoveredShell = closestShell;
    const el = ELEMENT_BY_NUMBER.get(state.selectedNumber);
    if (el) {
      updateCanvasHint(el, closestShell !== null ? closestShell : state.highlightedShell);
    }
  }
});

bohrCanvas.addEventListener('mouseleave', () => {
  state.hoveredShell = null;
  const el = ELEMENT_BY_NUMBER.get(state.selectedNumber);
  if (el) {
    updateCanvasHint(el, state.highlightedShell);
  }
});

bohrCanvas.addEventListener('click', () => {
  if (state.hoveredShell !== null) {
    state.highlightedShell =
      state.highlightedShell === state.hoveredShell ? null : state.hoveredShell;
    const el = ELEMENT_BY_NUMBER.get(state.selectedNumber);
    if (el) {
      renderShellButtons(el);
      updateCanvasHint(el, state.highlightedShell);
    }
  }
});

// Event listeners for search, controls, stepping, and orbit toggle
searchInputEl.addEventListener('input', (event) => {
  state.searchQuery = event.target.value;
  applyFilters();
});

searchInputEl.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    const query = state.searchQuery.trim().toLowerCase();
    if (!query) return;
    const exactMatch = ELEMENTS.find(
      (el) =>
        String(el.number) === query ||
        el.symbol.toLowerCase() === query ||
        el.name.toLowerCase() === query
    );
    const firstMatch = exactMatch || ELEMENTS.find((el) => matchesFilter(el));
    if (firstMatch) {
      selectElement(firstMatch.number, { scrollIntoViewOnCompact: true });
    }
  }
});

clearSearchBtn.addEventListener('click', () => {
  state.searchQuery = '';
  searchInputEl.value = '';
  applyFilters();
  searchInputEl.focus();
});

resetFiltersBtn.addEventListener('click', resetAllFilters);
emptyResetBtn.addEventListener('click', resetAllFilters);

prevElementBtn.addEventListener('click', () => {
  if (state.selectedNumber > 1) {
    selectElement(state.selectedNumber - 1);
  }
});

nextElementBtn.addEventListener('click', () => {
  if (state.selectedNumber < ELEMENTS.length) {
    selectElement(state.selectedNumber + 1);
  }
});

randomElementBtn.addEventListener('click', () => {
  const pool = ELEMENTS.filter((el) => matchesFilter(el));
  const candidates = pool.length > 1
    ? pool.filter((el) => el.number !== state.selectedNumber)
    : ELEMENTS.filter((el) => el.number !== state.selectedNumber);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  if (chosen) {
    selectElement(chosen.number, { scrollIntoViewOnCompact: true });
  }
});

function syncOrbitToggleUI() {
  toggleOrbitBtn.textContent = state.isOrbitPlaying ? 'Pause Orbit' : 'Play Orbit';
  toggleOrbitBtn.setAttribute('aria-pressed', String(state.isOrbitPlaying));
}

toggleOrbitBtn.addEventListener('click', () => {
  state.isOrbitPlaying = !state.isOrbitPlaying;
  syncOrbitToggleUI();
});

document.addEventListener('keydown', (event) => {
  const activeTag = document.activeElement?.tagName;
  const isTyping = activeTag === 'INPUT' || activeTag === 'TEXTAREA';

  if (event.key === '/' && !isTyping) {
    event.preventDefault();
    searchInputEl.focus();
    return;
  }

  if (!isTyping) {
    if (event.key === 'ArrowLeft' && state.selectedNumber > 1) {
      event.preventDefault();
      selectElement(state.selectedNumber - 1);
    } else if (event.key === 'ArrowRight' && state.selectedNumber < ELEMENTS.length) {
      event.preventDefault();
      selectElement(state.selectedNumber + 1);
    }
  }
});

// Initialize app
buildCategoryControls();
buildPeriodicTable();
syncOrbitToggleUI();
applyFilters();
selectElement(14);
requestAnimationFrame(drawBohrDiagram);
