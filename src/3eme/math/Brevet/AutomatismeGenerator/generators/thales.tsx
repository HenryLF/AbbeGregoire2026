import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { Flex } from "zefpdf-lab/ui/Layout";
import { L, type Generator } from "../shared";

/**
 * Triangle de sommet `apex` et de base [`a` `b`], coupé par [`d` `e`]
 * parallèle à la base (`d` sur le côté de `a`, `e` sur celui de `b`).
 */
const Figure = ({
  names: [a, b, apex, d, e],
  top,
  ratio,
}: {
  names: string[];
  /** abscisse du sommet */
  top: number;
  /** position de la parallèle, du sommet (0) à la base (1) */
  ratio: number;
}) => {
  const A = [12, 82] as const;
  const B = [88, 82] as const;
  const C = [top, 12] as const;
  const D = [C[0] + ratio * (A[0] - C[0]), C[1] + ratio * (A[1] - C[1])] as const;
  const E = [C[0] + ratio * (B[0] - C[0]), C[1] + ratio * (B[1] - C[1])] as const;
  const labels = [
    [a, A[0] - 6, A[1] + 3],
    [b, B[0] + 6, B[1] + 3],
    [apex, C[0], C[1] - 5],
    [d, D[0] - 7, D[1]],
    [e, E[0] + 7, E[1]],
  ] as const;
  return (
    <svg width="3.8cm" height="3.5cm" viewBox="0 0 100 92" className="shrink-0">
      <g fill="none" stroke="black" stroke-width="1" stroke-linejoin="round">
        <polygon points={[A, B, C].map((p) => p.join(",")).join(" ")} />
        <line x1={D[0]} y1={D[1]} x2={E[0]} y2={E[1]} />
      </g>
      {[A, B, C, D, E].map(([x, y]) => (
        <circle cx={x} cy={y} r="1.5" />
      ))}
      <g font-size="8" text-anchor="middle" dominant-baseline="middle">
        {labels.map(([name, x, y]) => (
          <text x={x} y={y}>
            {name}
          </text>
        ))}
      </g>
    </svg>
  );
};

/** QCM : choisir la bonne égalité de Thalès pour calculer une longueur. */
export const thales: Generator = {
  theme: "Théorème de Thalès",
  generate(rand) {
    const names = rand
      .pick(["ABCDE", "MNOPR", "RSTUV", "EFGHK", "IJKLM"])
      .split("");
    const [a, b, apex, d, e] = names as [string, string, string, string, string];
    const big = a + b;
    const small = d + e;
    // rapport pris sur l'un ou l'autre côté : petit côté / grand côté
    const [part, whole] = rand.pick([
      [apex + d, apex + a],
      [apex + e, apex + b],
    ]);
    const frac = (x: string, y: string) => `\\dfrac{${x}}{${y}}`;
    // on cherche soit la parallèle, soit la base ; la bonne réponse est en tête
    const [asked, formulas] = rand.pick([
      [
        small,
        [
          `${big} \\times ${frac(part!, whole!)}`,
          `${whole} \\times ${frac(part!, big)}`,
          `${whole} \\times ${frac(big, part!)}`,
          `${big} \\times ${frac(whole!, part!)}`,
        ],
      ],
      [
        big,
        [
          `${small} \\times ${frac(whole!, part!)}`,
          `${whole} \\times ${frac(part!, small)}`,
          `${whole} \\times ${frac(small, part!)}`,
          `${small} \\times ${frac(part!, whole!)}`,
        ],
      ],
    ] as const);
    return (
      <Exercice title={this.theme}>
        <Flex align="center" justify="space-between" gap="5mm">
          <P>
            Écrire la formule à utiliser pour calculer la longueur {asked} à
            l’aide du théorème de Thalès. Les droites ({small}) et ({big}) sont
            parallèles.
          </P>
          <Figure
            names={names}
            top={rand.int(35, 75, 5)}
            ratio={rand.pick([0.4, 0.5, 0.6])}
          />
        </Flex>
        <Options columns={4}>
          {rand.shuffle(formulas).map((tex) => (
            <L tex={`${asked} = ${tex}`} />
          ))}
        </Options>
      </Exercice>
    );
  },
};
