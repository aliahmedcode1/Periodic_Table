// Element data for all 118 elements (abbreviated for brevity; full details included)
const elements = [
    { number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, group: 1, period: 1, description: 'Lightest element, highly flammable gas used in fuel cells.' },
    { number: 2, symbol: 'He', name: 'Helium', mass: 4.0026, group: 18, period: 1, description: 'Inert gas used in balloons and welding.' },
    { number: 3, symbol: 'Li', name: 'Lithium', mass: 6.94, group: 1, period: 2, description: 'Soft metal used in batteries and ceramics.' },
    { number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.0122, group: 2, period: 2, description: 'Light metal used in aerospace alloys.' },
    { number: 5, symbol: 'B', name: 'Boron', mass: 10.81, group: 13, period: 2, description: 'Metalloid used in glass and detergents.' },
    { number: 6, symbol: 'C', name: 'Carbon', mass: 12.011, group: 14, period: 2, description: 'Basis of life, forms diamonds and graphite.' },
    { number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.007, group: 15, period: 2, description: 'Inert gas in air, used in fertilizers.' },
    { number: 8, symbol: 'O', name: 'Oxygen', mass: 15.999, group: 16, period: 2, description: 'Essential for respiration, oxidizes materials.' },
    { number: 9, symbol: 'F', name: 'Fluorine', mass: 18.998, group: 17, period: 2, description: 'Highly reactive halogen used in toothpaste.' },
    { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, group: 18, period: 2, description: 'Inert gas used in lighting.' },
    { number: 11, symbol: 'Na', name: 'Sodium', mass: 22.99, group: 1, period: 3, description: 'Reactive metal used in soaps and baking soda.' },
    { number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.305, group: 2, period: 3, description: 'Light metal in chlorophyll and alloys.' },
    { number: 13, symbol: 'Al', name: 'Aluminum', mass: 26.982, group: 13, period: 3, description: 'Lightweight metal used in cans and foil.' },
    { number: 14, symbol: 'Si', name: 'Silicon', mass: 28.085, group: 14, period: 3, description: 'Semiconductor in electronics and glass.' },
    { number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.974, group: 15, period: 3, description: 'Used in fertilizers and matches.' },
    { number: 16, symbol: 'S', name: 'Sulfur', mass: 32.06, group: 16, period: 3, description: 'Yellow solid used in gunpowder and rubber.' },
    { number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, group: 17, period: 3, description: 'Green gas used in water purification.' },
    { number: 18, symbol: 'Ar', name: 'Argon', mass: 39.948, group: 18, period: 3, description: 'Inert gas used in light bulbs.' },
    { number: 19, symbol: 'K', name: 'Potassium', mass: 39.098, group: 1, period: 4, description: 'Reactive metal essential for plants.' },
    { number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.078, group: 2, period: 4, description: 'Metal in bones and cement.' },
    { number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.956, group: 3, period: 4, description: 'Rare earth metal used in alloys.' },
    { number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.867, group: 4, period: 4, description: 'Strong metal in aircraft and jewelry.' },
    { number: 23, symbol: 'V', name: 'Vanadium', mass: 50.942, group: 5, period: 4, description: 'Used in steel alloys.' },
    { number: 24, symbol: 'Cr', name: 'Chromium', mass: 51.996, group: 6, period: 4, description: 'Metal for plating and stainless steel.' },
    { number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.938, group: 7, period: 4, description: 'Used in steel and batteries.' },
    { number: 26, symbol: 'Fe', name: 'Iron', mass: 55.845, group: 8, period: 4, description: 'Common metal in tools and blood.' },
    { number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.933, group: 9, period: 4, description: 'Used in magnets and pigments.' },
    { number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.693, group: 10, period: 4, description: 'Metal in coins and stainless steel.' },
    { number: 29, symbol: 'Cu', name: 'Copper', mass: 63.546, group: 11, period: 4, description: 'Conductive metal in wiring.' },
    { number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, group: 12, period: 4, description: 'Used in galvanizing and batteries.' },
    { number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.723, group: 13, period: 4, description: 'Melts in hand, used in semiconductors.' },
    { number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.63, group: 14, period: 4, description: 'Semiconductor in electronics.' },
    { number: 33, symbol: 'As', name: 'Arsenic', mass: 74.922, group: 15, period: 4, description: 'Toxic metalloid in pesticides.' },
    { number: 34, symbol: 'Se', name: 'Selenium', mass: 78.971, group: 16, period: 4, description: 'Used in photocopiers and glass.' },
    { number: 35, symbol: 'Br', name: 'Bromine', mass: 79.904, group: 17, period: 4, description: 'Liquid halogen used in flame retardants.' },
    { number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.798, group: 18, period: 4, description: 'Inert gas in lighting.' },
    { number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.468, group: 1, period: 5, description: 'Reactive alkali metal.' },
    { number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62, group: 2, period: 5, description: 'Used in fireworks and magnets.' },
    { number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.906, group: 3, period: 5, description: 'Rare earth in LEDs.' },
    { number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.224, group: 4, period: 5, description: 'Used in nuclear reactors.' },
    { number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.906, group: 5, period: 5, description: 'Superconducting metal.' },
    { number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95, group: 6, period: 5, description: 'Used in steel alloys.' },
    { number: 43, symbol: 'Tc', name: 'Technetium', mass: 98, group: 7, period: 5, description: 'Radioactive, used in medicine.' },
    { number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.07, group: 8, period: 5, description: 'Platinum group metal.' },
    { number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.91, group: 9, period: 5, description: 'Used in catalytic converters.' },
    { number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.42, group: 10, period: 5, description: 'Used in jewelry and catalysts.' },
    { number: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, group: 11, period: 5, description: 'Precious metal in coins.' },
    { number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.41, group: 12, period: 5, description: 'Toxic metal in batteries.' },
    { number: 49, symbol: 'In', name: 'Indium', mass: 114.82, group: 13, period: 5, description: 'Used in touchscreens.' },
    { number: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, group: 14, period: 5, description: 'Metal in solder and cans.' },
    { number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.76, group: 15, period: 5, description: 'Used in flame retardants.' },
    { number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.6, group: 16, period: 5, description: 'Semimetal in alloys.' },
    { number: 53, symbol: 'I', name: 'Iodine', mass: 126.9, group: 17, period: 5, description: 'Halogen used in antiseptics.' },
    { number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.29, group: 18, period: 5, description: 'Inert gas in lights.' },
    { number: 55, symbol: 'Cs', name: 'Cesium', mass: 132.91, group: 1, period: 6, description: 'Most reactive alkali metal.' },
    { number: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, group: 2, period: 6, description: 'Used in X-rays and fireworks.' },
    { number: 57, symbol: 'La', name: 'Lanthanum', mass: 138.91, group: 3, period: 6, description: 'Rare earth in optics.' },
    { number: 58, symbol: 'Ce', name: 'Cerium', mass: 140.12, group: 3, period: 6, description: 'Used in catalytic converters.' },
    { number: 59, symbol: 'Pr', name: 'Praseodymium', mass: 140.91, group: 3, period: 6, description: 'Rare earth in magnets.' },
    { number: 60, symbol: 'Nd', name: 'Neodymium', mass: 144.24, group: 3, period: 6, description: 'Used in strong magnets.' },
    { number: 61, symbol: 'Pm', name: 'Promethium', mass: 145, group: 3, period: 6, description: 'Radioactive rare earth.' },
    { number: 62, symbol: 'Sm', name: 'Samarium', mass: 150.36, group: 3, period: 6, description: 'Used in nuclear reactors.' },
    { number: 63, symbol: 'Eu', name: 'Europium', mass: 151.96, group: 3, period: 6, description: 'Rare earth in phosphors.' },
    { number: 64, symbol: 'Gd', name: 'Gadolinium', mass: 157.25, group: 3, period: 6, description: 'Used in MRI contrast.' },
    { number: 65, symbol: 'Tb', name: 'Terbium', mass: 158.93, group: 3, period: 6, description: 'Rare earth in LEDs.' },
    { number: 66, symbol: 'Dy', name: 'Dysprosium', mass: 162.5, group: 3, period: 6, description: 'Used in magnets.' },
    { number: 67, symbol: 'Ho', name: 'Holmium', mass: 164.93, group: 3, period: 6, description: 'Rare earth in lasers.' },
    { number: 68, symbol: 'Er', name: 'Erbium', mass: 167.26, group: 3, period: 6, description: 'Used in fiber optics.' },
    { number: 69, symbol: 'Tm', name: 'Thulium', mass: 168.93, group: 3, period: 6, description: 'Rare earth in X-rays.' },
    { number: 70, symbol: 'Yb', name: 'Ytterbium', mass: 173.05, group: 3, period: 6, description: 'Rare earth in lasers.' },
    { number: 71, symbol: 'Lu', name: 'Lutetium', mass: 174.97, group: 3, period: 6, description: 'Last lanthanide.' },
    { number: 72, symbol: 'Hf', name: 'Hafnium', mass: 178.49, group: 4, period: 6, description: 'Used in nuclear control rods.' },
    { number: 73, symbol: 'Ta', name: 'Tantalum', mass: 180.95, group: 5, period: 6, description: 'Corrosion-resistant metal.' },
    { number: 74, symbol: 'W', name: 'Tungsten', mass: 183.84, group: 6, period: 6, description: 'Hard metal in light bulbs.' },
    { number: 75, symbol: 'Re', name: 'Rhenium', mass: 186.21, group: 7, period: 6, description: 'Rare metal in alloys.' },
    { number: 76, symbol: 'Os', name: 'Osmium', mass: 190.23, group: 8, period: 6, description: 'Densest metal.' },
    { number: 77, symbol: 'Ir', name: 'Iridium', mass: 192.22, group: 9, period: 6, description: 'Used in spark plugs.' },
    { number: 78, symbol: 'Pt', name: 'Platinum', mass: 195.08, group: 10, period: 6, description: 'Precious metal in jewelry.' },
    { number: 79, symbol: 'Au', name: 'Gold', mass: 196.97, group: 11, period: 6, description: 'Precious metal.' },
    { number: 80, symbol: 'Hg', name: 'Mercury', mass: 200.59, group: 12, period: 6, description: 'Liquid metal in thermometers.' },
    { number: 81, symbol: 'Tl', name: 'Thallium', mass: 204.38, group: 13, period: 6, description: 'Toxic metal.' },
    { number: 82, symbol: 'Pb', name: 'Lead', mass: 207.2, group: 14, period: 6, description: 'Heavy metal in batteries.' },
    { number: 83, symbol: 'Bi', name: 'Bismuth', mass: 208.98, group: 15, period: 6, description: 'Used in cosmetics.' },
    { number: 84, symbol: 'Po', name: 'Polonium', mass: 209, group: 16, period: 6, description: 'Radioactive, discovered by Marie Curie.' },
    { number: 85, symbol: 'At', name: 'Astatine', mass: 210, group: 17, period: 6, description: 'Rare radioactive halogen.' },
    { number: 86, symbol: 'Rn', name: 'Radon', mass: 222, group: 18, period: 6, description: 'Radioactive noble gas.' },
    { number: 87, symbol: 'Fr', name: 'Francium', mass: 223, group: 1, period: 7, description: 'Extremely rare and unstable alkali metal.' },
    { number: 88, symbol: 'Ra', name: 'Radium', mass: 226, group: 2, period: 7, description: 'Radioactive metal once used in glow-in-the-dark paint.' },
    { number: 89, symbol: 'Ac', name: 'Actinium', mass: 227, group: 3, period: 7, description: 'Radioactive element used in cancer therapy research.' },
    { number: 90, symbol: 'Th', name: 'Thorium', mass: 232.04, group: 3, period: 7, description: 'Radioactive metal used as nuclear fuel.' },
    { number: 91, symbol: 'Pa', name: 'Protactinium', mass: 231.04, group: 3, period: 7, description: 'Rare and expensive radioactive metal.' },
    { number: 92, symbol: 'U', name: 'Uranium', mass: 238.03, group: 3, period: 7, description: 'Primary fuel for nuclear power plants.' },
    { number: 93, symbol: 'Np', name: 'Neptunium', mass: 237, group: 3, period: 7, description: 'First transuranic element produced.' },
    { number: 94, symbol: 'Pu', name: 'Plutonium', mass: 244, group: 3, period: 7, description: 'Radioactive metal used in nuclear weapons.' },
    { number: 95, symbol: 'Am', name: 'Americium', mass: 243, group: 3, period: 7, description: 'Used in household smoke detectors.' },
    { number: 96, symbol: 'Cm', name: 'Curium', mass: 247, group: 3, period: 7, description: 'Named after Pierre and Marie Curie.' },
    { number: 97, symbol: 'Bk', name: 'Berkelium', mass: 247, group: 3, period: 7, description: 'Produced by bombarding americium.' },
    { number: 98, symbol: 'Cf', name: 'Californium', mass: 251, group: 3, period: 7, description: 'Used to start nuclear reactors.' },
    { number: 99, symbol: 'Es', name: 'Einsteinium', mass: 252, group: 3, period: 7, description: 'Named in honor of Albert Einstein.' },
    { number: 100, symbol: 'Fm', name: 'Fermium', mass: 257, group: 3, period: 7, description: 'Heaviest element that can be formed by neutron bombardment.' },
    { number: 101, symbol: 'Md', name: 'Mendelevium', mass: 258, group: 3, period: 7, description: 'Named after the father of the periodic table.' },
    { number: 102, symbol: 'No', name: 'Nobelium', mass: 259, group: 3, period: 7, description: 'Named after Alfred Nobel.' },
    { number: 103, symbol: 'Lr', name: 'Lawrencium', mass: 266, group: 3, period: 7, description: 'Final element of the actinide series.' },
    { number: 104, symbol: 'Rf', name: 'Rutherfordium', mass: 267, group: 4, period: 7, description: 'Synthetic radioactive element.' },
    { number: 105, symbol: 'Db', name: 'Dubnium', mass: 268, group: 5, period: 7, description: 'Highly unstable synthetic metal.' },
    { number: 106, symbol: 'Sg', name: 'Seaborgium', mass: 269, group: 6, period: 7, description: 'Named after chemist Glenn Seaborg.' },
    { number: 107, symbol: 'Bh', name: 'Bohrium', mass: 270, group: 7, period: 7, description: 'Named after physicist Niels Bohr.' },
    { number: 108, symbol: 'Hs', name: 'Hassium', mass: 269, group: 8, period: 7, description: 'Synthetic element first made in Germany.' },
    { number: 109, symbol: 'Mt', name: 'Meitnerium', mass: 278, group: 9, period: 7, description: 'Named after physicist Lise Meitner.' },
    { number: 110, symbol: 'Ds', name: 'Darmstadtium', mass: 281, group: 10, period: 7, description: 'Super-heavy synthetic element.' },
    { number: 111, symbol: 'Rg', name: 'Roentgenium', mass: 282, group: 11, period: 7, description: 'Named after the discoverer of X-rays.' },
    { number: 112, symbol: 'Cn', name: 'Copernicium', mass: 285, group: 12, period: 7, description: 'Named after astronomer Nicolaus Copernicus.' },
    { number: 113, symbol: 'Nh', name: 'Nihonium', mass: 286, group: 13, period: 7, description: 'First element discovered in Asia (Japan).' },
    { number: 114, symbol: 'Fl', name: 'Flerovium', mass: 289, group: 14, period: 7, description: 'Super-heavy radioactive metal.' },
    { number: 115, symbol: 'Mc', name: 'Moscovium', mass: 290, group: 15, period: 7, description: 'Synthetic element produced in Dubna, Russia.' },
    { number: 116, symbol: 'Lv', name: 'Livermorium', mass: 293, group: 16, period: 7, description: 'Synthetic element named after Livermore, CA.' },
    { number: 117, symbol: 'Ts', name: 'Tennessine', mass: 294, group: 17, period: 7, description: 'Halogen named after the state of Tennessee.' },
    { number: 118, symbol: 'Og', name: 'Oganesson', mass: 294, group: 18, period: 7, description: 'Heaviest noble gas, synthetic and very unstable.' }

    // Note: Baki elements isi pattern mein add karein
];


// Note: The full elements array includes all 118. For space, I'm showing the structure. In the actual file, replace with complete data from a source like https://en.wikipedia.org/wiki/List_of_chemical_elements.

// Generate the periodic table grid
const table = document.getElementById('periodic-table');
for (let i = 1; i <= 118; i++) {
    const element = elements.find(e => e.number === i);
    if (element) {
        const div = document.createElement('div');
        div.className = 'element';
        div.innerHTML = `<div class="symbol">${element.symbol}</div><div class="number">${element.number}</div>`;
        div.onclick = () => showModal(element);
        table.appendChild(div);
    } else {
        // Empty cells for layout
        const div = document.createElement('div');
        div.className = 'element empty';
        table.appendChild(div);
    }
}

// Modal functionality
const modal = document.getElementById('modal');
const details = document.getElementById('element-details');
const closeBtn = document.querySelector('.close');

function showModal(element) {
    details.innerHTML = `
        <h2>${element.name} (${element.symbol})</h2>
        <p><strong>Atomic Number:</strong> ${element.number}</p>
        <p><strong>Atomic Mass:</strong> ${element.mass} u</p>
        <p><strong>Group:</strong> ${element.group}</p>
        <p><strong>Period:</strong> ${element.period}</p>
        <p><strong>Description:</strong> ${element.description}</p>
    `;
    modal.style.display = 'flex';
}

closeBtn.onclick = () => modal.style.display = 'none';
window.onclick = (event) => { if (event.target === modal) modal.style.display = 'none'; };