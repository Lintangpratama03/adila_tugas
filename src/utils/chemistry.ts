export interface ElementData {
  number: number;
  symbol: string;
  name: string;
  weight: number;
  group: number;
  period: number;
  category: string;
  xpos: number;
  ypos: number;
}

export const elements: ElementData[] = [
  { number: 1, symbol: "H", name: "Hidrogen", weight: 1.008, group: 1, period: 1, category: "nonmetal", xpos: 1, ypos: 1 },
  { number: 2, symbol: "He", name: "Helium", weight: 4.0026, group: 18, period: 1, category: "noble-gas", xpos: 18, ypos: 1 },
  { number: 3, symbol: "Li", name: "Litium", weight: 6.94, group: 1, period: 2, category: "alkali-metal", xpos: 1, ypos: 2 },
  { number: 4, symbol: "Be", name: "Berilium", weight: 9.0122, group: 2, period: 2, category: "alkaline-earth", xpos: 2, ypos: 2 },
  { number: 5, symbol: "B", name: "Boron", weight: 10.81, group: 13, period: 2, category: "metalloid", xpos: 13, ypos: 2 },
  { number: 6, symbol: "C", name: "Karbon", weight: 12.011, group: 14, period: 2, category: "nonmetal", xpos: 14, ypos: 2 },
  { number: 7, symbol: "N", name: "Nitrogen", weight: 14.007, group: 15, period: 2, category: "nonmetal", xpos: 15, ypos: 2 },
  { number: 8, symbol: "O", name: "Oksigen", weight: 15.999, group: 16, period: 2, category: "nonmetal", xpos: 16, ypos: 2 },
  { number: 9, symbol: "F", name: "Fluorin", weight: 18.998, group: 17, period: 2, category: "halogen", xpos: 17, ypos: 2 },
  { number: 10, symbol: "Ne", name: "Neon", weight: 20.180, group: 18, period: 2, category: "noble-gas", xpos: 18, ypos: 2 },
  { number: 11, symbol: "Na", name: "Natrium", weight: 22.990, group: 1, period: 3, category: "alkali-metal", xpos: 1, ypos: 3 },
  { number: 12, symbol: "Mg", name: "Magnesium", weight: 24.305, group: 2, period: 3, category: "alkaline-earth", xpos: 2, ypos: 3 },
  { number: 13, symbol: "Al", name: "Aluminium", weight: 26.982, group: 13, period: 3, category: "post-transition-metal", xpos: 13, ypos: 3 },
  { number: 14, symbol: "Si", name: "Silikon", weight: 28.085, group: 14, period: 3, category: "metalloid", xpos: 14, ypos: 3 },
  { number: 15, symbol: "P", name: "Fosfor", weight: 30.974, group: 15, period: 3, category: "nonmetal", xpos: 15, ypos: 3 },
  { number: 16, symbol: "S", name: "Belerang", weight: 32.06, group: 16, period: 3, category: "nonmetal", xpos: 16, ypos: 3 },
  { number: 17, symbol: "Cl", name: "Klorin", weight: 35.45, group: 17, period: 3, category: "halogen", xpos: 17, ypos: 3 },
  { number: 18, symbol: "Ar", name: "Argon", weight: 39.948, group: 18, period: 3, category: "noble-gas", xpos: 18, ypos: 3 },
  { number: 19, symbol: "K", name: "Kalium", weight: 39.098, group: 1, period: 4, category: "alkali-metal", xpos: 1, ypos: 4 },
  { number: 20, symbol: "Ca", name: "Kalsium", weight: 40.078, group: 2, period: 4, category: "alkaline-earth", xpos: 2, ypos: 4 },
  { number: 21, symbol: "Sc", name: "Skandium", weight: 44.956, group: 3, period: 4, category: "transition-metal", xpos: 3, ypos: 4 },
  { number: 22, symbol: "Ti", name: "Titanium", weight: 47.867, group: 4, period: 4, category: "transition-metal", xpos: 4, ypos: 4 },
  { number: 23, symbol: "V", name: "Vanadium", weight: 50.942, group: 5, period: 4, category: "transition-metal", xpos: 5, ypos: 4 },
  { number: 24, symbol: "Cr", name: "Kromium", weight: 51.996, group: 6, period: 4, category: "transition-metal", xpos: 6, ypos: 4 },
  { number: 25, symbol: "Mn", name: "Mangan", weight: 54.938, group: 7, period: 4, category: "transition-metal", xpos: 7, ypos: 4 },
  { number: 26, symbol: "Fe", name: "Besi", weight: 55.845, group: 8, period: 4, category: "transition-metal", xpos: 8, ypos: 4 },
  { number: 27, symbol: "Co", name: "Kobalt", weight: 58.933, group: 9, period: 4, category: "transition-metal", xpos: 9, ypos: 4 },
  { number: 28, symbol: "Ni", name: "Nikel", weight: 58.693, group: 10, period: 4, category: "transition-metal", xpos: 10, ypos: 4 },
  { number: 29, symbol: "Cu", name: "Tembaga", weight: 63.546, group: 11, period: 4, category: "transition-metal", xpos: 11, ypos: 4 },
  { number: 30, symbol: "Zn", name: "Seng", weight: 65.38, group: 12, period: 4, category: "transition-metal", xpos: 12, ypos: 4 },
  { number: 31, symbol: "Ga", name: "Galium", weight: 69.723, group: 13, period: 4, category: "post-transition-metal", xpos: 13, ypos: 4 },
  { number: 32, symbol: "Ge", name: "Germanium", weight: 72.63, group: 14, period: 4, category: "metalloid", xpos: 14, ypos: 4 },
  { number: 33, symbol: "As", name: "Arsenik", weight: 74.922, group: 15, period: 4, category: "metalloid", xpos: 15, ypos: 4 },
  { number: 34, symbol: "Se", name: "Selenium", weight: 78.971, group: 16, period: 4, category: "nonmetal", xpos: 16, ypos: 4 },
  { number: 35, symbol: "Br", name: "Bromin", weight: 79.904, group: 17, period: 4, category: "halogen", xpos: 17, ypos: 4 },
  { number: 36, symbol: "Kr", name: "Kripton", weight: 83.798, group: 18, period: 4, category: "noble-gas", xpos: 18, ypos: 4 },
  // Adding some more key elements for the table structure
  { number: 37, symbol: "Rb", name: "Rubidium", weight: 85.468, group: 1, period: 5, category: "alkali-metal", xpos: 1, ypos: 5 },
  { number: 38, symbol: "Sr", name: "Stronsium", weight: 87.62, group: 2, period: 5, category: "alkaline-earth", xpos: 2, ypos: 5 },
  { number: 55, symbol: "Cs", name: "Sesium", weight: 132.91, group: 1, period: 6, category: "alkali-metal", xpos: 1, ypos: 6 },
  { number: 56, symbol: "Ba", name: "Barium", weight: 137.33, group: 2, period: 6, category: "alkaline-earth", xpos: 2, ypos: 6 },
  { number: 87, symbol: "Fr", name: "Fransium", weight: 223, group: 1, period: 7, category: "alkali-metal", xpos: 1, ypos: 7 },
  { number: 88, symbol: "Ra", name: "Radium", weight: 226, group: 2, period: 7, category: "alkaline-earth", xpos: 2, ypos: 7 },
  // Lanthanides and Actinides placeholders for xpos/ypos
  { number: 57, symbol: "La", name: "Lantanum", weight: 138.91, group: 3, period: 6, category: "lanthanide", xpos: 3, ypos: 9 },
  { number: 89, symbol: "Ac", name: "Aktinium", weight: 227, group: 3, period: 7, category: "actinide", xpos: 3, ypos: 10 },
  { number: 39, symbol: "Y", name: "Itrium", weight: 88.906, group: 3, period: 5, category: "transition-metal", xpos: 3, ypos: 5 },
  { number: 40, symbol: "Zr", name: "Zirkonium", weight: 91.224, group: 4, period: 5, category: "transition-metal", xpos: 4, ypos: 5 },
  { number: 41, symbol: "Nb", name: "Niobium", weight: 92.906, group: 5, period: 5, category: "transition-metal", xpos: 5, ypos: 5 },
  { number: 42, symbol: "Mo", name: "Molibden", weight: 95.95, group: 6, period: 5, category: "transition-metal", xpos: 6, ypos: 5 },
  { number: 43, symbol: "Tc", name: "Teknesium", weight: 98, group: 7, period: 5, category: "transition-metal", xpos: 7, ypos: 5 },
  { number: 44, symbol: "Ru", name: "Rutenium", weight: 101.07, group: 8, period: 5, category: "transition-metal", xpos: 8, ypos: 5 },
  { number: 45, symbol: "Rh", name: "Rodium", weight: 102.91, group: 9, period: 5, category: "transition-metal", xpos: 9, ypos: 5 },
  { number: 46, symbol: "Pd", name: "Paladium", weight: 106.42, group: 10, period: 5, category: "transition-metal", xpos: 10, ypos: 5 },
  { number: 47, symbol: "Ag", name: "Perak", weight: 107.87, group: 11, period: 5, category: "transition-metal", xpos: 11, ypos: 5 },
  { number: 48, symbol: "Cd", name: "Kadmium", weight: 112.41, group: 12, period: 5, category: "transition-metal", xpos: 12, ypos: 5 },
  { number: 50, symbol: "Sn", name: "Timah", weight: 118.71, group: 14, period: 5, category: "post-transition-metal", xpos: 14, ypos: 5 },
  { number: 53, symbol: "I", name: "Iodin", weight: 126.9, group: 17, period: 5, category: "halogen", xpos: 17, ypos: 5 },
  { number: 54, symbol: "Xe", name: "Xenon", weight: 131.29, group: 18, period: 5, category: "noble-gas", xpos: 18, ypos: 5 },
  { number: 49, symbol: "In", name: "Indium", weight: 114.82, group: 13, period: 5, category: "post-transition-metal", xpos: 13, ypos: 5 },
  { number: 51, symbol: "Sb", name: "Antimon", weight: 121.76, group: 15, period: 5, category: "metalloid", xpos: 15, ypos: 5 },
  { number: 52, symbol: "Te", name: "Telurium", weight: 127.6, group: 16, period: 5, category: "metalloid", xpos: 16, ypos: 5 },
  { number: 58, symbol: "Ce", name: "Serium", weight: 140.12, group: 3, period: 6, category: "lanthanide", xpos: 4, ypos: 9 },
  { number: 59, symbol: "Pr", name: "Praseodimium", weight: 140.91, group: 3, period: 6, category: "lanthanide", xpos: 5, ypos: 9 },
  { number: 60, symbol: "Nd", name: "Neodimium", weight: 144.24, group: 3, period: 6, category: "lanthanide", xpos: 6, ypos: 9 },
  { number: 61, symbol: "Pm", name: "Prometium", weight: 145, group: 3, period: 6, category: "lanthanide", xpos: 7, ypos: 9 },
  { number: 62, symbol: "Sm", name: "Samarium", weight: 150.36, group: 3, period: 6, category: "lanthanide", xpos: 8, ypos: 9 },
  { number: 63, symbol: "Eu", name: "Europium", weight: 151.96, group: 3, period: 6, category: "lanthanide", xpos: 9, ypos: 9 },
  { number: 64, symbol: "Gd", name: "Gadolinium", weight: 157.25, group: 3, period: 6, category: "lanthanide", xpos: 10, ypos: 9 },
  { number: 65, symbol: "Tb", name: "Terbium", weight: 158.93, group: 3, period: 6, category: "lanthanide", xpos: 11, ypos: 9 },
  { number: 66, symbol: "Dy", name: "Disprosium", weight: 162.5, group: 3, period: 6, category: "lanthanide", xpos: 12, ypos: 9 },
  { number: 67, symbol: "Ho", name: "Holmium", weight: 164.93, group: 3, period: 6, category: "lanthanide", xpos: 13, ypos: 9 },
  { number: 68, symbol: "Er", name: "Erbium", weight: 167.26, group: 3, period: 6, category: "lanthanide", xpos: 14, ypos: 9 },
  { number: 69, symbol: "Tm", name: "Tulium", weight: 168.93, group: 3, period: 6, category: "lanthanide", xpos: 15, ypos: 9 },
  { number: 70, symbol: "Yb", name: "Iterbium", weight: 173.05, group: 3, period: 6, category: "lanthanide", xpos: 16, ypos: 9 },
  { number: 71, symbol: "Lu", name: "Lutesium", weight: 174.97, group: 3, period: 6, category: "lanthanide", xpos: 17, ypos: 9 },
  { number: 72, symbol: "Hf", name: "Hafnium", weight: 178.49, group: 4, period: 6, category: "transition-metal", xpos: 4, ypos: 6 },
  { number: 73, symbol: "Ta", name: "Tantalum", weight: 180.95, group: 5, period: 6, category: "transition-metal", xpos: 5, ypos: 6 },
  { number: 74, symbol: "W", name: "Wolfram", weight: 183.84, group: 6, period: 6, category: "transition-metal", xpos: 6, ypos: 6 },
  { number: 75, symbol: "Re", name: "Renium", weight: 186.21, group: 7, period: 6, category: "transition-metal", xpos: 7, ypos: 6 },
  { number: 76, symbol: "Os", name: "Osmium", weight: 190.23, group: 8, period: 6, category: "transition-metal", xpos: 8, ypos: 6 },
  { number: 77, symbol: "Ir", name: "Iridium", weight: 192.22, group: 9, period: 6, category: "transition-metal", xpos: 9, ypos: 6 },
  { number: 78, symbol: "Pt", name: "Platina", weight: 195.08, group: 10, period: 6, category: "transition-metal", xpos: 10, ypos: 6 },
  { number: 79, symbol: "Au", name: "Emas", weight: 196.97, group: 11, period: 6, category: "transition-metal", xpos: 11, ypos: 6 },
  { number: 80, symbol: "Hg", name: "Raksa", weight: 200.59, group: 12, period: 6, category: "transition-metal", xpos: 12, ypos: 6 },
  { number: 81, symbol: "Tl", name: "Talium", weight: 204.38, group: 13, period: 6, category: "post-transition-metal", xpos: 13, ypos: 6 },
  { number: 82, symbol: "Pb", name: "Timbal", weight: 207.2, group: 14, period: 6, category: "post-transition-metal", xpos: 14, ypos: 6 },
  { number: 83, symbol: "Bi", name: "Bismut", weight: 208.98, group: 15, period: 6, category: "post-transition-metal", xpos: 15, ypos: 6 },
  { number: 84, symbol: "Po", name: "Polonium", weight: 209, group: 16, period: 6, category: "post-transition-metal", xpos: 16, ypos: 6 },
  { number: 85, symbol: "At", name: "Astatin", weight: 210, group: 17, period: 6, category: "metalloid", xpos: 17, ypos: 6 },
  { number: 86, symbol: "Rn", name: "Radon", weight: 222, group: 18, period: 6, category: "noble-gas", xpos: 18, ypos: 6 },
  { number: 90, symbol: "Th", name: "Torium", weight: 232.04, group: 3, period: 7, category: "actinide", xpos: 4, ypos: 10 },
  { number: 91, symbol: "Pa", name: "Protaktinium", weight: 231.04, group: 3, period: 7, category: "actinide", xpos: 5, ypos: 10 },
  { number: 92, symbol: "U", name: "Uranium", weight: 238.03, group: 3, period: 7, category: "actinide", xpos: 6, ypos: 10 },
  { number: 93, symbol: "Np", name: "Neptunium", weight: 237, group: 3, period: 7, category: "actinide", xpos: 7, ypos: 10 },
  { number: 94, symbol: "Pu", name: "Plutonium", weight: 244, group: 3, period: 7, category: "actinide", xpos: 8, ypos: 10 },
  { number: 95, symbol: "Am", name: "Amerisium", weight: 243, group: 3, period: 7, category: "actinide", xpos: 9, ypos: 10 },
  { number: 96, symbol: "Cm", name: "Kurium", weight: 247, group: 3, period: 7, category: "actinide", xpos: 10, ypos: 10 },
  { number: 97, symbol: "Bk", name: "Berkelium", weight: 247, group: 3, period: 7, category: "actinide", xpos: 11, ypos: 10 },
  { number: 98, symbol: "Cf", name: "Kalifornium", weight: 251, group: 3, period: 7, category: "actinide", xpos: 12, ypos: 10 },
  { number: 99, symbol: "Es", name: "Einsteinium", weight: 252, group: 3, period: 7, category: "actinide", xpos: 13, ypos: 10 },
  { number: 100, symbol: "Fm", name: "Fermium", weight: 257, group: 3, period: 7, category: "actinide", xpos: 14, ypos: 10 },
  { number: 101, symbol: "Md", name: "Mendelevium", weight: 258, group: 3, period: 7, category: "actinide", xpos: 15, ypos: 10 },
  { number: 102, symbol: "No", name: "Nobelium", weight: 259, group: 3, period: 7, category: "actinide", xpos: 16, ypos: 10 },
  { number: 103, symbol: "Lr", name: "Lawrensium", weight: 262, group: 3, period: 7, category: "actinide", xpos: 17, ypos: 10 },
];

export const getBohrConfig = (atomicNumber: number, charge: number = 0): number[] => {
  const config: number[] = [];
  let remaining = atomicNumber - charge;
  if (remaining < 0) remaining = 0;
  
  // Bohr model for Class X usually follows 2, 8, 18, 32...
  // But for main group elements (1-20), it's simpler.
  if (atomicNumber <= 20) {
    const capacities = [2, 8, 8, 2];
    for (const capacity of capacities) {
      if (remaining <= 0) break;
      const fill = Math.min(remaining, capacity);
      config.push(fill);
      remaining -= fill;
    }
  } else {
    // Basic approximation for higher elements
    const capacities = [2, 8, 18, 32, 32, 18, 8];
    for (const capacity of capacities) {
      if (remaining <= 0) break;
      const fill = Math.min(remaining, capacity);
      config.push(fill);
      remaining -= fill;
    }
  }
  return config;
};

export const getQuantumConfig = (atomicNumber: number, charge: number = 0): string => {
  const orbitals = [
    { name: "1s", capacity: 2 }, { name: "2s", capacity: 2 }, { name: "2p", capacity: 6 },
    { name: "3s", capacity: 2 }, { name: "3p", capacity: 6 }, { name: "4s", capacity: 2 },
    { name: "3d", capacity: 10 }, { name: "4p", capacity: 6 }, { name: "5s", capacity: 2 },
    { name: "4d", capacity: 10 }, { name: "5p", capacity: 6 }, { name: "6s", capacity: 2 },
    { name: "4f", capacity: 14 }, { name: "5d", capacity: 10 }, { name: "6p", capacity: 6 },
    { name: "7s", capacity: 2 }, { name: "5f", capacity: 14 }, { name: "6d", capacity: 10 },
    { name: "7p", capacity: 6 }
  ];
  
  let remaining = atomicNumber - charge;
  if (remaining < 0) remaining = 0;
  const parts: string[] = [];
  
  for (const orbital of orbitals) {
    if (remaining <= 0) break;
    const filled = Math.min(remaining, orbital.capacity);
    parts.push(`${orbital.name}<sup>${filled}</sup>`);
    remaining -= filled;
  }
  
  return parts.join(" ");
};

