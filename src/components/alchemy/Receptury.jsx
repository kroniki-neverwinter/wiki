import { useMemo, useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import data from "@site/src/data/alchemy.json";
import { essenceName, glyph, picture } from "./essences";
import styles from "./alchemy.module.css";

const GROUPS = [
  ["all", "Wszystkie"],
  ["1", "Grupa I"],
  ["2", "Grupa II"],
  ["3", "Grupa III"],
  ["4", "Grupa IV"],
  ["5", "Runy"],
  ["6", "Wyroby specjalne"],
  ["7", "Trucizny"],
];
const POISON_CIRCLES = ["I", "II", "III"];
const ESSENCE_ORDER = [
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
];

const section = (recipe) => {
  const group = recipe.id[0];
  if (group === "7")
    return `Trucizny, ${POISON_CIRCLES[+recipe.id[1]] ?? "?"} krąg`;
  return GROUPS.find(([k]) => k === group)?.[1] ?? "Inne";
};

function Img({ src, ...props }) {
  return <img src={useBaseUrl(src)} loading="lazy" {...props} />;
}

function Rules() {
  return (
    <div className={styles.rules}>
      <div>
        <h3>Test</h3>
        <p>
          k20 + poziom Alchemii + połowa modyfikatora Inteligencji (w dół) + 2 z
          atutem Warzenie Mikstur, przeciw ST receptury. Porażka niszczy
          składniki tej sztuki.
        </p>
      </div>
      <div>
        <h3>Rozwój</h3>
        <p>
          Każdy udany wyrób daje punkt w Alchemii, dopóki poziom Alchemii jest
          niższy niż ST receptury. Łatwe receptury przestają więc uczyć. Nowy
          poziom daje 100 + 5 × poziom PD. Warzysz serię: składniki są pobierane
          z góry, jeden rzut na sekundę.
        </p>
      </div>
      <div>
        <h3>Grupy i recepty</h3>
        <p>
          Grupy I i II zna każdy. Wyższych uczą Recepty: u Alchemika, w tubach
          ze zwojami albo w nagrodę od NPC. Wyroby specjalne odblokowuje klasa
          prestiżowa (Harfiarz) albo atut, trucizny atut Używanie Trucizn.
        </p>
      </div>
      <div>
        <h3>Warzenie Mikstur</h3>
        <p>
          +2 do testu, wszystkie wyroby grup III i IV oraz Bomba Kwasowa, Bomba
          Ogniowa i Zestaw Uzdrowiciela +10.
        </p>
      </div>
      <div>
        <h3>Esencje mikstur</h3>
        <p>
          Na postaci działa jedna mikstura danej esencji. Esencje przeciwne
          rozpraszają obie mikstury. Odnowa i Neutralna nie wchodzą w reakcje.
          Więcej w zakładce Zielnik.
        </p>
      </div>
    </div>
  );
}

export default function Receptury() {
  const [group, setGroup] = useState("all");
  const [essence, setEssence] = useState(null);
  const [ingredient, setIngredient] = useState(null);
  const [query, setQuery] = useState("");

  const usedEssences = useMemo(
    () =>
      ESSENCE_ORDER.filter((c) => data.recipes.some((r) => r.essence === c)),
    [],
  );

  const q = query.trim().toLowerCase();
  const list = data.recipes.filter(
    (r) =>
      (group === "all" || r.id[0] === group) &&
      (!essence || r.essence === essence) &&
      (!ingredient || r.components.some((c) => c.name === ingredient)) &&
      (!q ||
        r.name.toLowerCase().includes(q) ||
        r.components.some((c) => c.name.toLowerCase().includes(q))),
  );
  const sections = [];
  for (const recipe of list) {
    const name = section(recipe);
    let entry = sections.find((s) => s.name === name);
    if (!entry) sections.push((entry = { name, recipes: [] }));
    entry.recipes.push(recipe);
  }

  return (
    <div className={styles.root}>
      <h2>Zasady warzenia</h2>
      <Rules />

      <h2>Receptury</h2>
      <div className={styles.groups} role="group" aria-label="Grupa">
        {GROUPS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={group === key}
            onClick={() => setGroup(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.tools}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj receptury lub składnika…"
          aria-label="Szukaj receptury lub składnika"
        />
        <div
          className={styles.essenceChips}
          role="group"
          aria-label="Esencja mikstury"
        >
          <span>Esencja:</span>
          {usedEssences.map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={essence === code}
              title={essenceName(code)}
              onClick={() => setEssence(essence === code ? null : code)}
            >
              <Img src={glyph(code)} alt={essenceName(code)} />
            </button>
          ))}
        </div>
        <span className={styles.count}>
          {list.length} z {data.recipes.length} receptur
        </span>
      </div>
      {(ingredient || essence) && (
        <div className={styles.active}>
          {ingredient && (
            <>
              <span>
                Składnik: <b>{ingredient}</b>
              </span>
              <button type="button" onClick={() => setIngredient(null)}>
                Wyczyść
              </button>
            </>
          )}
          {essence && (
            <>
              <span>
                Esencja: <b>{essenceName(essence)}</b>
              </span>
              <button type="button" onClick={() => setEssence(null)}>
                Wyczyść
              </button>
            </>
          )}
        </div>
      )}

      {sections.length === 0 && (
        <div className={styles.empty}>
          Żadna receptura nie pasuje do filtrów.
        </div>
      )}
      {sections.map((s) => (
        <div key={s.name}>
          <div className={styles.sectionHead}>
            {s.name}
            <small>{s.recipes.length}</small>
          </div>
          <div className={styles.rows}>
            {s.recipes.map((r) => (
              <div key={r.id} className={styles.row}>
                <div>
                  <b>{r.name}</b>
                  {r.effect && (
                    <span className={styles.effect}>{r.effect}</span>
                  )}
                </div>
                <div className={styles.dc}>
                  <small>ST</small> {r.dc}
                </div>
                <div className={styles.rowGlyph}>
                  {r.essence && (
                    <Img
                      src={glyph(r.essence)}
                      alt={essenceName(r.essence)}
                      title={essenceName(r.essence)}
                    />
                  )}
                </div>
                <div className={styles.ings}>
                  {r.components.map((c, i) => (
                    <button
                      key={i}
                      type="button"
                      className={ingredient === c.name ? styles.on : undefined}
                      title="Pokaż receptury z tym składnikiem"
                      onClick={() =>
                        setIngredient(ingredient === c.name ? null : c.name)
                      }
                    >
                      {c.icon ? (
                        <Img src={picture(c.icon)} alt="" />
                      ) : (
                        <span className={styles.ph} />
                      )}
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
