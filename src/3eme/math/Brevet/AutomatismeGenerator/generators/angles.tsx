import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Flex } from "zefpdf-lab/ui/Layout";
import type { Rng } from "../random";
import { L, Reponse, type Generator } from "../shared";

type Point = [number, number];

/** Sommets d'un triangle d'angles donnés (en degrés), ajusté dans 100 × 80. */
function vertices(angles: number[]): Point[] {
  const [a, b, c] = angles.map((d) => (d * Math.PI) / 180) as [number, number, number];
  // base de longueur 1, troisième sommet par la loi des sinus (y vers le bas)
  const side = Math.sin(b) / Math.sin(c);
  const raw: Point[] = [
    [0, 0],
    [1, 0],
    [side * Math.cos(a), -side * Math.sin(a)],
  ];
  const xs = raw.map((p) => p[0]);
  const ys = raw.map((p) => p[1]);
  const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
  const [w, h] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
  const scale = Math.min(70 / w, 52 / h);
  return raw.map(([x, y]) => [
    50 + (x - x0 - w / 2) * scale,
    40 + (y - y0 - h / 2) * scale,
  ]);
}

/** Triangle à l'échelle : deux angles codés, le troisième marqué « ? ». */
const Triangle = ({
  angles,
  names,
  asked,
}: {
  angles: number[];
  names: string[];
  asked: number;
}) => {
  const pts = vertices(angles);
  return (
    <svg width="4.4cm" height="3.5cm" viewBox="0 0 100 80" className="shrink-0">
      <polygon
        points={pts.map((p) => p.join(",")).join(" ")}
        fill="#eeeeee"
        stroke="black"
        stroke-width="1"
        stroke-linejoin="round"
      />
      {pts.map(([x, y], k) => {
        // directions unitaires vers les deux autres sommets, et bissectrice
        const unit = (p: Point): Point => {
          const d = Math.hypot(p[0] - x, p[1] - y);
          return [(p[0] - x) / d, (p[1] - y) / d];
        };
        const u = unit(pts[(k + 1) % 3]!);
        const v = unit(pts[(k + 2) % 3]!);
        const norm = Math.hypot(u[0] + v[0], u[1] + v[1]);
        const bis: Point = [(u[0] + v[0]) / norm, (u[1] + v[1]) / norm];
        const angle = angles[k]!;
        const r = 9;
        // l'étiquette s'éloigne du sommet quand l'angle est étroit
        const far = angle < 45 ? 23 : angle < 70 ? 18 : 15;
        const sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
        return (
          <g font-size="7" text-anchor="middle" dominant-baseline="middle">
            {angle == 90 && k != asked ? (
              <path
                d={`M ${x + 6 * u[0]} ${y + 6 * u[1]} l ${6 * v[0]} ${6 * v[1]} l ${-6 * u[0]} ${-6 * u[1]}`}
                fill="none"
                stroke="black"
                stroke-width="0.8"
              />
            ) : (
              <>
                <path
                  d={`M ${x + r * u[0]} ${y + r * u[1]} A ${r} ${r} 0 0 ${sweep} ${x + r * v[0]} ${y + r * v[1]}`}
                  fill="none"
                  stroke="black"
                  stroke-width="0.8"
                />
                <text x={x + far * bis[0]} y={y + far * bis[1]}>
                  {k == asked ? "?" : `${angle}°`}
                </text>
              </>
            )}
            <text x={x - 7 * bis[0]} y={y - 7 * bis[1]} font-size="8">
              {names[k]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/** Trois angles de somme 180°, multiples de 5 ; un angle droit une fois sur deux. */
function drawAngles(rand: Rng): number[] {
  if (rand.pick([true, false])) {
    const acute = rand.int(25, 65, 5);
    return rand.shuffle([90, acute, 90 - acute]);
  }
  for (;;) {
    const a = rand.int(35, 100, 5);
    const b = rand.int(35, 100, 5);
    const c = 180 - a - b;
    if (c >= 35 && ![a, b, c].includes(90)) return [a, b, c];
  }
}

/** Troisième angle d'un triangle dont deux angles sont donnés sur la figure. */
export const angles: Generator = {
  theme: "Angles",
  generate(rand) {
    const values = drawAngles(rand);
    const names = rand.pick(["ABC", "DEF", "IJK", "MNP", "RST"]).split("");
    // on ne demande jamais l'angle droit : il est codé sur la figure
    const asked = rand.pick([0, 1, 2].filter((k) => values[k] != 90));
    const name = names[(asked + 1) % 3]! + names[asked]! + names[(asked + 2) % 3]!;
    return (
      <Exercice title={this.theme}>
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>
              Déterminer la mesure de l’angle <L tex={`\\widehat{${name}}`} />.
            </P>
            <Reponse />
          </div>
          <Triangle angles={values} names={names} asked={asked} />
        </Flex>
      </Exercice>
    );
  },
};
