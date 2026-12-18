import { Details, P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Flex } from "zefpdf-lab/ui/Layout";
import type { Rng } from "../random";
import { Reponse, type Generator } from "../shared";

/** Droite d'équation y = slope × x + intercept. */
interface Droite {
  slope: number;
  intercept: number;
}

/** Repère de −3 à 3 sur chaque axe, avec la droite tracée d'un bord à l'autre. */
const Repere = ({ slope, intercept }: Droite) => {
  const u = 12; // une unité
  const ticks = [-3, -2, -1, 1, 2, 3];
  // le dessin est coupé par le cadre du svg : la droite peut déborder
  const y = (x: number) => -(slope * x + intercept) * u;
  return (
    <svg width="3.8cm" height="3.8cm" viewBox="-44 -44 88 88">
      <rect x="-44" y="-44" width="88" height="88" fill="#f6f6f6" />
      <g stroke="#555555" stroke-width="0.5">
        <line x1="-44" x2="42" y1="0" y2="0" />
        <line y1="44" y2="-42" x1="0" x2="0" />
        <path d="M 43.5 0 l -3 -1.5 v 3 Z M 0 -43.5 l -1.5 3 h 3 Z" fill="#555555" />
        {ticks.map((t) => (
          <>
            <line x1={t * u} x2={t * u} y1="-1" y2="1" />
            <line y1={-t * u} y2={-t * u} x1="-1" x2="1" />
          </>
        ))}
      </g>
      <g font-size="5" fill="#333333" text-anchor="middle">
        {ticks.map((t) => (
          <>
            <text x={t * u} y="7">
              {t < 0 ? `–${-t}` : t}
            </text>
            <text x="-5" y={-t * u + 1.8}>
              {t < 0 ? `–${-t}` : t}
            </text>
          </>
        ))}
        <text x="-4" y="7">
          0
        </text>
      </g>
      <line x1={-5 * u} y1={y(-5)} x2={5 * u} y2={y(5)} stroke="black" stroke-width="0.9" />
    </svg>
  );
};

/** Une droite passant par l'origine et trois qui n'y passent pas, mélangées. */
function droites(rand: Rng): Droite[] {
  const slopes = [-3, -2, -1, -0.5, 0.5, 1, 2, 3];
  const intercepts = [-2, -1, 1, 2];
  const [m1, m2, m3] = rand.sample(slopes, 3) as [number, number, number];
  const [p1, p2, p3] = rand.sample(intercepts, 3) as [number, number, number];
  return rand.shuffle([
    { slope: m1, intercept: 0 }, // proportionnalité
    { slope: m2, intercept: p1 }, // affines non linéaires
    { slope: m3, intercept: p2 },
    { slope: 0, intercept: p3 }, // constante
  ]);
}

/** Reconnaître, parmi quatre graphiques, celui d'une situation de proportionnalité. */
export const graphiquesProportionnalite: Generator = {
  theme: "Graphiques de proportionnalité",
  generate(rand) {
    return (
      <Exercice title={this.theme}>
        <P>
          Parmi les 4 représentations graphiques ci-dessous, choisir celle qui
          représente une situation de proportionnalité.
        </P>
        <Flex justify="space-evenly" className="my-1">
          {droites(rand).map((droite, k) => (
            <div>
              <Repere {...droite} />
              <Details align="center">Situation {k + 1}</Details>
            </div>
          ))}
        </Flex>
        <Reponse />
      </Exercice>
    );
  },
};
