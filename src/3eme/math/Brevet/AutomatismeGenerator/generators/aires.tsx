import { Details, P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Flex } from "zefpdf-lab/ui/Layout";
import { Reponse, type Generator } from "../shared";

/** Schémas (pas à l'échelle) : le carreau carré et la surface rectangulaire. */
const Carrelage = ({
  side,
  width,
  height,
}: {
  side: number;
  width: number;
  height: number;
}) => (
  <Flex align="center" justify="space-evenly" className="my-1">
    <svg width="5cm" height="2.4cm" viewBox="0 0 100 48">
      <text x="0" y="12" font-size="7">
        Carreau de carrelage :
      </text>
      <rect x="20" y="22" width="14" height="14" fill="none" stroke="black" />
      <text x="37" y="31" font-size="6">
        {side} cm
      </text>
      <text x="17" y="45" font-size="6">
        {side} cm
      </text>
    </svg>
    <svg width="5cm" height="3cm" viewBox="0 0 100 60">
      <rect x="10" y="5" width="60" height="40" fill="none" stroke="black" />
      <text x="40" y="23" font-size="7" text-anchor="middle">
        Surface à
      </text>
      <text x="40" y="32" font-size="7" text-anchor="middle">
        carreler
      </text>
      <text x="74" y="27" font-size="7">
        {height} cm
      </text>
      <text x="40" y="55" font-size="7" text-anchor="middle">
        {width} cm
      </text>
    </svg>
  </Flex>
);

/** Nombre de carreaux carrés nécessaires pour couvrir un rectangle. */
export const aires: Generator = {
  theme: "Aires",
  generate(rand) {
    const side = rand.pick([5, 10, 20]);
    // dimensions multiples du côté du carreau, largeur > hauteur
    const [rows, columns] = rand
      .sample([3, 4, 5, 6, 7, 8, 9, 10, 12], 2)
      .sort((a, b) => a - b) as [number, number];
    return (
      <Exercice title={this.theme}>
        <P>
          On dispose de carreaux dont les dimensions sont données ci-dessous.
          Écrire le calcul qui permet de connaître le nombre de carreaux
          nécessaires pour couvrir la surface à carreler ci-dessous :
        </P>
        <Carrelage side={side} width={columns * side} height={rows * side} />
        <Details align="center">Les schémas ne sont pas à l’échelle.</Details>
        <Reponse />
      </Exercice>
    );
  },
};
