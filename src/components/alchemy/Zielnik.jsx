import { useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import data from "@site/src/data/alchemy.json";
import {
  ESSENCES,
  ESSENCE,
  GEMS,
  RARITIES,
  RARITY_NAME,
  byName,
  essenceName,
  formatMinutes,
  glyph,
  picture,
  rarityRank,
} from "./essences";
import styles from "./alchemy.module.css";

const CIRCLES = ["I", "II", "III", "IV", "maks."];

function Img({ src, ...props }) {
  return <img src={useBaseUrl(src)} loading="lazy" {...props} />;
}

function Dots({ count, color }) {
  return (
    <span
      className={styles.dots}
      style={{ "--c": color }}
      aria-label={`siła ${count}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}

function Detail({ item }) {
  if (!item) return <aside className={styles.detail}>Wybierz składnik.</aside>;
  const main = ESSENCE[item.essence];
  return (
    <aside className={styles.detail}>
      <div className={item.engraving ? styles.engraving : styles.bigIcon}>
        <Img src={picture(item.engraving ?? item.icon)} alt="" />
      </div>
      <h3>{item.name}</h3>
      <span className={styles[item.rarity]}>{RARITY_NAME[item.rarity]}</span>
      <table>
        <tbody>
          <tr>
            <td>
              <span className={styles.essenceName}>
                <Img src={glyph(item.essence)} alt="" />
                {main.name}
              </span>
            </td>
            <td>
              <Dots count={item.strength} color={main.color} /> jawna
            </td>
          </tr>
          {item.hidden.map((h, k) => (
            <tr key={k}>
              <td>
                <span className={styles.essenceName}>
                  <Img src={glyph("unk")} alt="" />
                  {k + 2}. esencja
                </span>
              </td>
              <td>
                ST {h.dc}, {formatMinutes(h.minutes)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {item.hidden.length > 0 && (
        <p className={styles.hint}>
          Analiza w Zielniku: k20 + poziom Alchemii + połowa rangi Wiedzy
          (Natura) przeciw ST. Porażka niszczy sztukę składnika.
        </p>
      )}
      {item.nature !== null && (
        <p className={styles.hint}>
          Zbieranie:{" "}
          {item.nature
            ? `Wiedza (Natura) ${item.nature}`
            : "roślina powszechnie znana"}
          .
        </p>
      )}
    </aside>
  );
}

export default function Zielnik() {
  const [essence, setEssence] = useState("zyw");
  const [rarity, setRarity] = useState("");
  const [sort, setSort] = useState("strength");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const current = essence ? ESSENCE[essence] : null;
  const q = query.trim().toLowerCase();
  const list = data.ingredients
    .filter(
      (i) =>
        (!essence || i.essence === essence) &&
        (!rarity || i.rarity === rarity) &&
        (!q || i.name.toLowerCase().includes(q)),
    )
    .sort((a, b) => {
      if (sort === "name") return byName(a, b);
      if (sort === "rarity")
        return rarityRank(b.rarity) - rarityRank(a.rarity) || byName(a, b);
      return (
        b.strength - a.strength ||
        rarityRank(b.rarity) - rarityRank(a.rarity) ||
        byName(a, b)
      );
    });
  const item = list.find((i) => i.name === selected) ?? list[0] ?? null;

  const pick = (code) => {
    setEssence(essence === code ? null : code);
    setSelected(null);
  };

  const chips = current
    ? [
        current.opposite
          ? `Przeciwna: ${ESSENCE[current.opposite].name}`
          : "Bez esencji przeciwnej",
        GEMS[current.code] ? `Katalizator: ${GEMS[current.code]} (+1)` : null,
        ...(current.effects.length
          ? current.effects.map(([label]) => label)
          : ["Brak efektów mikstur (trucizny w etapie 2)"]),
      ].filter(Boolean)
    : [];

  const classic = data.classicPotions.filter(
    (p) => !essence || p.essence === essence,
  );

  return (
    <div className={styles.root}>
      <p className={styles.lead}>
        Każdy składnik aktywny ma od jednej do trzech esencji. Pierwszą widać od
        razu, kolejne odkrywa się analizą w Zielniku przy stole alchemika.
        Wybierz esencję, żeby zobaczyć, z czego ją wydobyć.
      </p>
      <div className={styles.picker} role="group" aria-label="Esencje">
        {ESSENCES.map((e) => (
          <button
            key={e.code}
            type="button"
            style={{ "--c": e.color }}
            aria-pressed={essence === e.code}
            className={
              current?.opposite === e.code ? styles.opposite : undefined
            }
            title={
              current?.opposite === e.code ? "Esencja przeciwna" : undefined
            }
            onClick={() => pick(e.code)}
          >
            <Img src={glyph(e.code)} alt="" />
            <b>{e.name}</b>
            <small>
              {data.ingredients.filter((i) => i.essence === e.code).length}
            </small>
          </button>
        ))}
      </div>

      {current && (
        <div className={styles.essenceCard} style={{ "--c": current.color }}>
          <Img src={glyph(current.code)} alt="" />
          <div>
            <h3>{current.name}</h3>
            <p>
              {current.effects.length
                ? "Efekt mikstury z tą esencją główną:"
                : "Esencja szkodliwa: w miksturze podnosi niestabilność."}
            </p>
            <div className={styles.chips}>
              {chips.map((c) => (
                <span key={c} className={styles.chip}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.tools}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Szukaj składnika…"
          aria-label="Szukaj składnika"
        />
        <select
          value={rarity}
          onChange={(e) => setRarity(e.target.value)}
          aria-label="Rzadkość"
        >
          <option value="">Każda rzadkość</option>
          {RARITIES.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sortowanie"
        >
          <option value="strength">Najsilniejsze najpierw</option>
          <option value="name">Alfabetycznie</option>
          <option value="rarity">Wg rzadkości</option>
        </select>
        <span className={styles.count}>
          {list.length} z {data.ingredients.length} składników
        </span>
      </div>

      <div className={styles.body}>
        <div className={styles.grid}>
          {list.length === 0 && (
            <div className={styles.empty}>
              Żaden składnik nie pasuje. Zmień esencję albo rzadkość.
            </div>
          )}
          {list.map((i) => (
            <button
              key={i.name}
              type="button"
              className={styles.card}
              aria-pressed={item?.name === i.name}
              onClick={() => setSelected(i.name)}
            >
              <span className={styles.pic}>
                <Img src={picture(i.icon)} alt="" />
              </span>
              <b>{i.name}</b>
              <span className={styles.essenceRow}>
                <span
                  className={styles.essenceName}
                  title={essenceName(i.essence)}
                >
                  <Img src={glyph(i.essence)} alt={essenceName(i.essence)} />
                  <Dots count={i.strength} color={ESSENCE[i.essence].color} />
                </span>
                {i.hidden.length > 0 && (
                  <span className={styles.essenceName} title="Do odkrycia">
                    <Img src={glyph("unk")} alt="nieznana" />
                    {i.hidden.length > 1 && `×${i.hidden.length}`}
                  </span>
                )}
                <span className={styles[i.rarity]}>
                  {RARITY_NAME[i.rarity]}
                </span>
              </span>
            </button>
          ))}
        </div>
        <Detail item={item} />
      </div>

      <h2>Esencje w miksturach</h2>
      <p className={styles.lead}>
        Esencja główna formuły wyznacza efekt i krąg mikstury: I przy sile 3–5,
        II przy 6–8, III przy 9–11, IV od 12 (tylko ze składnikiem
        mistrzowskim). Kolumna „maks.” to krąg IV z jednym krokiem mocy.
      </p>
      <div className={styles.scroll}>
        <table className={styles.effects}>
          <thead>
            <tr>
              <th>Esencja</th>
              <th>Przeciwna</th>
              <th>Efekt</th>
              {CIRCLES.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ESSENCES.flatMap((e) => {
              const rows = e.effects.length
                ? e.effects
                : [["brak (trucizny w etapie 2)", ["—", "—", "—", "—", "—"]]];
              return rows.map(([label, values], k) => (
                <tr
                  key={`${e.code}-${k}`}
                  className={essence === e.code ? styles.highlight : undefined}
                  style={{ "--c": e.color }}
                >
                  {k === 0 && (
                    <>
                      <td rowSpan={rows.length}>
                        <span className={styles.essenceName}>
                          <Img src={glyph(e.code)} alt="" />
                          {e.name}
                        </span>
                      </td>
                      <td rowSpan={rows.length}>
                        {e.opposite ? ESSENCE[e.opposite].name : "—"}
                      </td>
                    </>
                  )}
                  <td>{label}</td>
                  {values.map((v, i) => (
                    <td key={i} className={styles.num}>
                      {v}
                    </td>
                  ))}
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>

      <h2>Mikstury z receptur</h2>
      <p className={styles.lead}>
        Klasyczne mikstury też mają esencję i biorą udział w konfliktach: na
        postaci działa jedna mikstura danej esencji, a mikstury esencji
        przeciwnych rozpraszają się nawzajem. Odnowa i Neutralna są tylko
        fabularne i nie wchodzą w reakcje.
      </p>
      <div className={styles.chips}>
        {classic.length === 0 && (
          <span className={styles.chip}>
            Brak mikstury z receptur z tą esencją
          </span>
        )}
        {classic.map((p) => (
          <span key={p.name} className={styles.chip}>
            <span className={styles.essenceName}>
              <Img src={glyph(p.essence)} alt="" />
              {p.name} · {essenceName(p.essence)}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
