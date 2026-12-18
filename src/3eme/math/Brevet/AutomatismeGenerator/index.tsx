import type { ExerciceProps } from "@components/section/Exercice";
import "@styles/base.css";
import type { VNode } from "preact";
import { Document } from "zefpdf-lab/ui/Document";
import { generators } from "./generators";
import "./index.css";
import { createRng } from "./random";
import type { Generator } from "./shared";

const config = {
  /** Nombre de sujets (un par page). */
  pages: 12,
  /** Nombre d'exercices par sujet, chacun d'un thème différent. */
  perPage: 6,
  /** Graine du tirage : la changer donne d'autres sujets. */
  seed: "3pmSJ 18122026",
  /**
   * `true` : tous les sujets portent sur les mêmes thèmes, dans le même ordre
   * (seules les valeurs changent). `false` : chaque sujet tire ses thèmes.
   */
  sameThemes: false,
  /**
   * Thèmes autorisés dans le tirage, par leur nom (le titre de l'exercice) ;
   * `null` : tous les générateurs de `./generators`.
   */
  include: null as string[] | null,
  /** Thèmes écartés du tirage ; l'emporte sur `include`. */
  exclude: [
    "Solides",
    "Équations",
    "Angles",
    "Graphiques de proportionnalité",
    "Théorème de Thalès",
    "Trigonométrie",
  ],
};

/** Les générateurs retenus par `include` / `exclude`, dans l'ordre de la liste. */
function selectThemes(
  all: Generator[],
  { include, exclude }: Pick<typeof config, "include" | "exclude">,
): Generator[] {
  const known = all.map((g) => g.theme);
  const unknown = [...(include ?? []), ...exclude].filter(
    (theme) => !known.includes(theme),
  );
  if (unknown.length)
    throw new Error(
      `Thème(s) inconnu(s) : ${unknown.join(", ")}. Thèmes disponibles : ${known.join(", ")}.`,
    );
  return all.filter(
    (g) => (include?.includes(g.theme) ?? true) && !exclude.includes(g.theme),
  );
}

/**
 * Choisit les thèmes de chaque sujet : `perPage` thèmes distincts par page.
 * Hors `sameThemes`, les thèmes sont distribués comme un paquet de cartes :
 * tous sortent une fois avant qu'un thème ne revienne.
 */
function drawThemes(
  all: Generator[],
  { pages, perPage, seed, sameThemes }: typeof config,
): Generator[][] {
  if (perPage > all.length)
    throw new Error(
      `${perPage} exercices par page demandés, mais seulement ${all.length} thèmes retenus.`,
    );
  const rand = createRng(seed).fork("themes");
  if (sameThemes) {
    const themes = rand.sample(all, perPage);
    return Array.from({ length: pages }, () => themes);
  }
  let deck: Generator[] = [];
  return Array.from({ length: pages }, () => {
    const page: Generator[] = [];
    while (page.length < perPage) {
      if (!deck.length) deck = rand.shuffle(all);
      // première carte dont le thème n'est pas déjà sur la page
      const k = deck.findIndex((g) => !page.includes(g));
      if (k < 0) deck = rand.shuffle(all);
      else page.push(...deck.splice(k, 1));
    }
    return page;
  });
}

/**
 * Les sujets : chaque exercice reçoit son propre générateur aléatoire, dérivé
 * de la graine, de la page et du thème. Ajouter un thème ou changer `perPage`
 * ne modifie donc pas les valeurs des autres exercices.
 */
const pages: VNode<ExerciceProps>[][] = drawThemes(
  selectThemes(generators, config),
  config,
).map(
  (themes, k) =>
    themes.map((g) =>
      g.generate(createRng(config.seed).fork(`${k + 1}/${g.theme}`)),
    ),
);

export default function () {
  return (
    <Document title="Brevet – Automatismes">
      {/* Un @page nommé par sujet : les marges de page ne voient pas les
          variables CSS posées sur <Page>, donc le texte doit être littéral. */}
      <style
        dangerouslySetInnerHTML={{
          __html: pages
            .map(
              (_, k) =>
                `@page sujet-${k + 1} { size: A4; @top-center { content: "Brevet – Automatismes · Sujet ${k + 1}"; }; @bottom-right {content :  "seed : ${config.seed}"; font-size : 10px }}`,
            )
            .join("\n"),
        }}
      />
      {pages.map((p, k) => (
        // un sujet par page ; les exercices se suivent, chacun avec ses
        // lignes de réponse
        <div
          style={{
            page: `sujet-${k + 1}`,
            breakBefore: k ? "page" : undefined,
            counterReset: "exercice-count",
          }}
        >
          {p}
        </div>
      ))}
    </Document>
  );
}
