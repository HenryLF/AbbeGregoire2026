import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Flex } from "zefpdf-lab/ui/Layout";
import { fr, Reponse, type Generator } from "../shared";

/** Verre doseur d'un litre gradué en quarts de litre. */
const VerreDoseur = () => {
  // intérieur du verre : du fond (y = 92) à la graduation 1 L (y = 20)
  const y = (quarters: number) => 92 - quarters * 18;
  return (
    <svg width="3.2cm" height="3.6cm" viewBox="0 0 100 112" className="shrink-0">
      <g fill="none" stroke="black" stroke-width="1.5" stroke-linejoin="round">
        {/* verre, bec verseur à gauche */}
        <path d="M 12 10 L 20 14 L 28 100 Q 28 104 32 104 L 68 104 Q 72 104 72 100 L 80 10 Z" />
        {/* anse */}
        <path d="M 79 22 L 94 22 Q 98 22 97 27 L 91 66 Q 90 70 86 70 L 75 70" />
      </g>
      {[1, 2, 3, 4].map((q) => (
        <>
          <line x1="52" x2="64" y1={y(q)} y2={y(q)} stroke="black" stroke-width="1.2" />
          <text x="49" y={y(q) + 2.8} font-size="8" text-anchor="end">
            {q == 4 ? "1 L" : q == 2 ? "1/2 L" : `${q}/4 L`}
          </text>
        </>
      ))}
    </svg>
  );
};

/** Associer une contenance (décimale ou convertie) à une graduation en fraction de litre. */
export const lectureGraphique: Generator = {
  theme: "Lecture graphique",
  generate(rand) {
    const quarters = rand.int(1, 3);
    const volume = rand.pick([
      `${fr(quarters / 4)} L`,
      `${quarters * 25} cL`,
      `${quarters * 250} mL`,
    ]);
    return (
      <Exercice title={this.theme}>
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>
              Sur le verre doseur ci-contre, quelle graduation correspond à{" "}
              {volume} ?
            </P>
            <Reponse />
          </div>
          <VerreDoseur />
        </Flex>
      </Exercice>
    );
  },
};
