import type { ExerciceProps } from "@components/section/Exercice";
import type { VNode } from "preact";
import { DotLine } from "zefpdf-lab/ui/Inputs";
import { LaTeX } from "zefpdf-lab/ui/LaTeX";
import { Flex } from "zefpdf-lab/ui/Layout";
import type { Rng } from "./random";

/** Un type d'exercice : un thème et de quoi en fabriquer un énoncé au hasard. */
export interface Generator {
  /** Thème, affiché comme titre de l'exercice ; unique parmi les générateurs. */
  theme: string;
  /** Fabrique un énoncé ; tout le hasard doit venir de `rand`. */
  generate: (rand: Rng) => VNode<ExerciceProps>;
}

export const L = ({ tex }: { tex: string }) => <LaTeX tex={tex} />;

/** Lignes pointillées pour répondre sous l'énoncé (pas pour les QCM). */
export const Reponse = ({ lines = 1 }: { lines?: number }) => (
  <DotLine count={lines} lineStyle="dotted" />
);

/** Série de valeurs espacées sur une ligne. */
export const Serie = ({ values }: { values: (string | number)[] }) => (
  <Flex justify="space-evenly" className="my-1">
    {values.map((v) => (
      <span>{v}</span>
    ))}
  </Flex>
);

/** Nombre à la française : virgule décimale, milliers séparés par une espace. */
export function fr(value: number, decimals?: number) {
  const fixed = decimals == null ? String(value) : value.toFixed(decimals);
  const [int = "", dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return dec ? `${grouped},${dec}` : grouped;
}

/** Répète `term` `count` fois, séparé par `op` : `repeat(4, 3, "+")` → `4 + 4 + 4`. */
export const repeat = (term: number | string, count: number, op: string) =>
  Array(count).fill(term).join(` ${op} `);

/** Les valeurs sans doublon, dans leur ordre d'apparition. */
export const unique = <T,>(items: T[]) => [...new Set(items)];
