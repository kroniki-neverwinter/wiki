// Esencje alchemiczne: nazwy, kolory (jak w Notatniku w grze), pary przeciwne i efekty mikstur wg kręgów.
// Efekty to kopia biblioteki efektów z r2n (FormulaEngine.cs, EffectLibrary) - przy rebalansie zmień też tutaj.

export const ESSENCES = [
  {
    code: "zyw",
    name: "Żywotność",
    color: "#50963c",
    opposite: "roz",
    effects: [
      ["Regeneracja (PŻ na rundę)", [1, 2, 3, 4, 5]],
      ["Tymczasowe PŻ", [10, 15, 20, 25, 30]],
    ],
  },
  {
    code: "roz",
    name: "Rozkład",
    color: "#6e6432",
    opposite: "zyw",
    effects: [],
  },
  {
    code: "kam",
    name: "Kamień",
    color: "#8c7d69",
    opposite: "zwi",
    effects: [
      ["Pancerz naturalny", [1, 2, 3, 4, 5]],
      ["Redukcja obrażeń", ["2/+1", "4/+2", "6/+3", "8/+4", "10/+5"]],
    ],
  },
  {
    code: "zwi",
    name: "Zwinność",
    color: "#78b4dc",
    opposite: "kam",
    effects: [
      ["Zręczność", [2, 3, 4, 5, 6]],
      ["Refleks", [1, 2, 3, 4, 5]],
      ["Szybkość ruchu", ["10%", "20%", "30%", "40%", "50%"]],
    ],
  },
  {
    code: "zar",
    name: "Żar",
    color: "#dc7828",
    opposite: "szr",
    effects: [["Odporność na ogień", [5, 10, 15, 20, 25]]],
  },
  {
    code: "szr",
    name: "Szron",
    color: "#8fc4da",
    opposite: "zar",
    effects: [["Odporność na zimno", [5, 10, 15, 20, 25]]],
  },
  {
    code: "swi",
    name: "Światło",
    color: "#dcbe3c",
    opposite: "cien",
    effects: [
      ["Odporność na energię negatywną", [5, 10, 15, 20, 25]],
      ["RO przeciw strachowi", [2, 4, 6, 8, 10]],
    ],
  },
  {
    code: "cien",
    name: "Cień",
    color: "#6a4a9a",
    opposite: "swi",
    effects: [["Zasłona", ["10%", "15%", "20%", "25%", "30%"]]],
  },
  {
    code: "kwas",
    name: "Kwas",
    color: "#8cc828",
    opposite: null,
    effects: [["Odporność na kwas", [5, 10, 15, 20, 25]]],
  },
  {
    code: "grom",
    name: "Grom",
    color: "#c9b84a",
    opposite: null,
    effects: [
      ["Odporność na elektryczność", [5, 10, 15, 20, 25]],
      ["Odporność na dźwięk", [5, 10, 15, 20, 25]],
    ],
  },
  {
    code: "krz",
    name: "Krzepa",
    color: "#b42828",
    opposite: null,
    effects: [
      ["Siła, Kondycja", [2, 3, 4, 5, 6]],
      ["Wytrwałość", [1, 2, 3, 4, 5]],
    ],
  },
  {
    code: "um",
    name: "Umysł",
    color: "#4646a0",
    opposite: null,
    effects: [
      ["Int, Mdr, Cha", [2, 3, 4, 5, 6]],
      ["Wola", [1, 2, 3, 4, 5]],
      ["Spostrzegawczość i Nasłuchiwanie, Koncentracja", [2, 4, 6, 8, 10]],
    ],
  },
];

export const NARRATIVE = { odn: "Odnowa", neu: "Neutralna" };

export const ESSENCE = Object.fromEntries(ESSENCES.map((e) => [e.code, e]));

export const essenceName = (code) =>
  ESSENCE[code]?.name ?? NARRATIVE[code] ?? code;

// Kamień szlachetny jako katalizator: +1 do esencji w Pracowni.
export const GEMS = {
  zyw: "Szmaragd",
  krz: "Rubin",
  zar: "Ognisty opal",
  um: "Szafir",
  swi: "Topaz",
  cien: "Cienisty klejnot",
  szr: "Zimny kamień",
};

export const RARITIES = [
  ["pospolity", "pospolity"],
  ["rzadki", "rzadki"],
  ["bardzo_rzadki", "bardzo rzadki"],
  ["mistrzowski", "mistrzowski"],
];

export const RARITY_NAME = Object.fromEntries(RARITIES);

export const rarityRank = (r) => RARITIES.findIndex(([k]) => k === r);

export const formatMinutes = (m) => {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} h ${m % 60} min` : `${h} h`;
};

export const glyph = (code) => `/img/alchemia/kn_alc_gh_${code}.png`;

export const picture = (name) => `/img/alchemia/${name}.png`;

export const byName = (a, b) => a.name.localeCompare(b.name, "pl");
