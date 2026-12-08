#!/usr/bin/env node
// Generuje src/data/alchemy.json (strona Alchemia: Receptury i Zielnik) z konfiguracji serwera
// i kopiuje ryciny do static/img/alchemia/.
//
// Źródła (ścieżki przez zmienne środowiskowe, domyślnie repozytoria obok wiki):
//   KN_SERVER_CONFIG  klon ServerConfig       → alchemy-lab/recipes.json, essences.json, classic-potions.json
//   KN_R2N            klon r2n                → r2n/src/Constants/Component.cs (polskie nazwy składników)
//   KN_ALCHEMY_ICONS  ModuleHak/src/kodeks-alchemy-hub (opcjonalnie) → kn_alc_i_*, kn_alc_e_*, kn_alc_gh_*
//
// Esencje składników poza pierwszą (jawną) NIE trafiają do pliku: gracz odkrywa je analizą w grze,
// a repozytorium wiki jest publiczne. Zostaje tylko ich liczba oraz ST i czas analizy.
//
// Użycie: npm run alchemy-data

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sibling = (name) => path.resolve(root, "..", name);
const serverConfig = process.env.KN_SERVER_CONFIG || sibling("ServerConfig");
const r2n = process.env.KN_R2N || sibling("r2n");
const icons =
  process.env.KN_ALCHEMY_ICONS ||
  path.join(sibling("ModuleHak"), "src", "kodeks-alchemy-hub");

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const lab = path.join(serverConfig, "alchemy-lab");
const recipes = readJson(path.join(lab, "recipes.json")).recipes;
const essences = readJson(path.join(lab, "essences.json"));
const classic = readJson(path.join(lab, "classic-potions.json")).potions;

// Polskie nazwy z [Description("resref", "Nazwa")] nad wartością enuma Component.
const componentSource = fs.readFileSync(
  path.join(r2n, "r2n", "src", "Constants", "Component.cs"),
  "utf8",
);
const names = {};
for (const m of componentSource.matchAll(
  /\[Description\("[^"]*",\s*"([^"]+)"\)\]\s*(\w+)/g,
)) {
  names[m[2]] = m[1];
}

// Ryciny składników spoza Zielnika (baza, katalizatory, opakowania).
const extraIcons = {
  Bottle: "kn_alc_i_butelka",
  Water: "kn_alc_i_woda",
  Jar: "kn_alc_i_sloik",
  Pouch: "kn_alc_i_sakiew",
  Dust: "kn_alc_i_popiol",
  Rope: "kn_alc_i_lina",
  RuneTablet: "kn_alc_i_tablicz",
  Gold: "kn_alc_i_zloto",
  Mithral: "kn_alc_i_mithral",
  Silver: "kn_alc_i_srebro",
  Cloth: "kn_alc_i_sukno",
  Flour: "kn_alc_i_maka",
  Rubber: "kn_alc_i_kauczuk",
  Fat: "kn_alc_i_smalec",
  Honey: "kn_alc_i_miod",
  Spirit: "kn_alc_i_spiryt",
  Mercury: "kn_alc_i_rtec",
  RockSalt: "kn_alc_i_sol",
  GemEmerald: "kn_alc_i_szmar",
  GemRuby: "kn_alc_i_rubin",
  GemFireOpal: "kn_alc_i_opal",
  GemSapphire: "kn_alc_i_szafir",
  GemTopaz: "kn_alc_i_topaz",
  GemShadow: "kn_alc_i_cienkl",
  GemCold: "kn_alc_i_zimny",
  GemDiamond: "kn_alc_i_diament",
};
const iconOf = Object.fromEntries(
  essences.ingredients.map((i) => [i.component, i.icon]),
);
Object.assign(
  iconOf,
  extraIcons,
  Object.fromEntries(essences.ingredients.map((i) => [i.component, i.icon])),
);

// Wymagana Wiedza (Natura) przy zbieraniu ziół - za stroną „Zbieranie ziół”.
const nature = {
  0: ["OakBark", "Mint", "Nettle", "Calamus"],
  5: [
    "MarshHerb",
    "ElvenHerb",
    "Mistletoe",
    "Milfoil",
    "AcidLichen",
    "FrostMoss",
    "LemonBalm",
    "CaveShroom",
    "Bindweed",
    "Sunflower",
    "Thuja",
  ],
  10: [
    "Aloe",
    "Cinquefoil",
    "Rosemary",
    "Horsetail",
    "FrostBloom",
    "PoisonIvy",
    "Clubhead",
  ],
  15: [
    "BlackLotus",
    "VeltMushrooms",
    "YalagotMushrooms",
    "Ginger",
    "KelanLeaf",
    "Orchid",
    "RoutNut",
  ],
};
const natureOf = Object.fromEntries(
  Object.entries(nature).flatMap(([lvl, list]) => list.map((c) => [c, +lvl])),
);

// Działanie wyrobów autorskich (opisy ze strony „Wyroby alchemiczne”), po nazwie receptury.
const effects = {
  "Maść Kauczukowa": "+4 Cichy chód na 1 godzinę czasu gry",
  "Zestaw do kamuflażu": "+4 Ukrywanie na 1 godzinę czasu gry",
  "Napar Trolla": "Regeneracja 10 PŻ na rundę przez 5 tur",
  Mentat: "+2 Mądrość, +4 Wola, −4 Refleks na 5 tur",
  "Księżycowy Pył": "+10 Spostrzegawczość, +10 Nasłuchiwanie, −4 Wola na 5 tur",
  "Biała Wróżka": "Broń miotana: Uśpienie (ST 26) na 10 rund",
  "Flakon Życia": "Ożywienie martwych",
  "Mikstura Oddechu Smoka": "Atak oddechowy: smocze zionięcie",
  "Mikstura Słonecznej Opończy":
    "Pochłania 10 poziomów zaklęć Nekromancji na 5 tur lub do wyczerpania",
};

const usedIcons = new Set();
const icon = (name) => {
  if (!name) return null;
  usedIcons.add(name);
  return name;
};

const an = essences.analysis;
const ingredients = essences.ingredients.map((i) => {
  const parsed = i.essences.map((s) => s.split(":"));
  const [mainCode, mainStrength] = parsed[0];
  const hidden = parsed.slice(1).map((_, k) => ({
    dc: (k === 0 ? an.dcSecond : an.dcThird) + an.dcRarityBonus[i.rarity],
    minutes:
      an.minutes[i.rarity] * (k === 1 ? an.thirdEssenceTimeMultiplier : 1),
  }));
  const large = i.icon.replace("kn_alc_i_", "kn_alc_e_");
  return {
    name: names[i.component] ?? i.component,
    rarity: i.rarity,
    icon: icon(i.icon),
    engraving: fs.existsSync(path.join(icons, `${large}.png`))
      ? icon(large)
      : null,
    essence: mainCode,
    strength: +mainStrength,
    hidden,
    nature: natureOf[i.component] ?? null,
  };
});

const recipeList = recipes.map((r) => ({
  id: r.id,
  name: r.name,
  dc: r.dc,
  essence: classic[r.resref.toLowerCase()]?.essence ?? null,
  effect: effects[r.name] ?? null,
  components: r.components.map((c) => ({
    name: names[c] ?? c,
    icon: icon(iconOf[c]),
  })),
}));

const data = {
  source:
    "ServerConfig/alchemy-lab (recipes, essences, classic-potions), r2n Component.cs",
  recipes: recipeList,
  ingredients,
  classicPotions: Object.values(classic).map((p) => ({
    name: p.name,
    essence: p.essence,
  })),
};

fs.writeFileSync(
  path.join(root, "src", "data", "alchemy.json"),
  `${JSON.stringify(data, null, 1)}\n`,
);

// Ryciny: tylko użyte w danych + glify esencji.
const out = path.join(root, "static", "img", "alchemia");
const glyphs = [
  "zyw",
  "roz",
  "kam",
  "zwi",
  "zar",
  "szr",
  "swi",
  "cien",
  "kwas",
  "grom",
  "krz",
  "um",
  "odn",
  "neu",
  "unk",
].map((c) => `kn_alc_gh_${c}`);
const wanted = [...usedIcons, ...glyphs];
if (fs.existsSync(icons)) {
  fs.mkdirSync(out, { recursive: true });
  for (const name of wanted) {
    const src = path.join(icons, `${name}.png`);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, `${name}.png`));
  }
}
const missing = wanted.filter(
  (n) => !fs.existsSync(path.join(out, `${n}.png`)),
);
const unnamed = recipes.flatMap((r) => r.components).filter((c) => !names[c]);
console.log(
  `alchemy.json: ${recipeList.length} receptur, ${ingredients.length} składników.`,
);
if (missing.length)
  console.warn(`Brak rycin w static/img/alchemia: ${missing.join(", ")}`);
const noEffect = Object.keys(effects).filter(
  (n) => !recipes.some((r) => r.name === n),
);
if (noEffect.length)
  console.warn(`Opisy bez receptury: ${noEffect.join(", ")}`);
if (unnamed.length)
  console.warn(
    `Składniki bez polskiej nazwy: ${[...new Set(unnamed)].join(", ")}`,
  );
