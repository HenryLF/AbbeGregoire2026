import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { Flex } from "zefpdf-lab/ui/Layout";
import { L, type Generator } from "../shared";

/** Triangle rectangle en `right` (en bas à gauche), angle marqué en `angle`. */
const Figure = ({
  right,
  top,
  angle,
  width,
  height,
}: {
  right: string;
  top: string;
  angle: string;
  width: number;
  height: number;
}) => {
  const [x, y] = [14, 68];
  // arc de l'angle étudié, entre l'horizontale et l'hypoténuse
  const hyp = Math.hypot(width, height);
  const r = 10;
  return (
    <svg width="4.2cm" height="3.2cm" viewBox="0 0 100 78" className="shrink-0">
      <polygon
        points={`${x},${y} ${x},${y - height} ${x + width},${y}`}
        fill="#eeeeee"
        stroke="black"
        stroke-width="1"
        stroke-linejoin="round"
      />
      <g fill="none" stroke="black" stroke-width="0.8">
        <path d={`M ${x} ${y - 6} h 6 v 6`} />
        <path
          d={`M ${x + width - r} ${y} A ${r} ${r} 0 0 1 ${x + width - (r * width) / hyp} ${y - (r * height) / hyp}`}
        />
      </g>
      <g font-size="8" text-anchor="middle" dominant-baseline="middle">
        <text x={x - 6} y={y + 4}>
          {right}
        </text>
        <text x={x - 2} y={y - height - 6}>
          {top}
        </text>
        <text x={x + width + 6} y={y + 3}>
          {angle}
        </text>
      </g>
    </svg>
  );
};

/** QCM : reconnaître le rapport égal au cosinus, au sinus ou à la tangente. */
export const trigonometrie: Generator = {
  theme: "Trigonométrie",
  generate(rand) {
    // sommet de l'angle droit, sommet du haut, sommet de l'angle étudié
    const [right, top, angle] = rand.shuffle(
      rand.pick(["ABC", "DEF", "IJK", "MNP", "RST"]).split(""),
    ) as [string, string, string];
    // un côté se nomme par ses extrémités dans l'ordre alphabétique
    const side = (p: string, q: string) => [p, q].sort().join("");
    const adjacent = side(right, angle);
    const opposite = side(right, top);
    const hypotenuse = side(top, angle);
    const frac = (x: string, y: string) => `\\dfrac{${x}}{${y}}`;
    const ratios = {
      cosinus: frac(adjacent, hypotenuse),
      sinus: frac(opposite, hypotenuse),
      tangente: frac(opposite, adjacent),
    };
    const [name, article] = rand.pick([
      ["cosinus", "le"],
      ["sinus", "le"],
      ["tangente", "la"],
    ] as const);
    // les trois rapports usuels et l'inverse de la bonne réponse
    const inverse = {
      cosinus: frac(hypotenuse, adjacent),
      sinus: frac(hypotenuse, opposite),
      tangente: frac(adjacent, opposite),
    }[name];
    return (
      <Exercice title={this.theme}>
        <Flex align="center" justify="space-between" gap="5mm">
          <P>
            Dans le triangle {[right, top, angle].sort().join("")} rectangle en{" "}
            {right} ci-contre, {article} {name} de l’angle{" "}
            <L tex={`\\widehat{${right}${angle}${top}}`} /> est{" "}
            {article == "la" ? "égale" : "égal"} à :
          </P>
          <Figure
            right={right}
            top={top}
            angle={angle}
            width={rand.int(55, 72)}
            height={rand.int(30, 48)}
          />
        </Flex>
        <Options>
          {rand.shuffle([...Object.values(ratios), inverse]).map((tex) => (
            <L tex={tex} />
          ))}
        </Options>
      </Exercice>
    );
  },
};
