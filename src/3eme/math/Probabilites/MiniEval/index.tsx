import { probabilityCardsSpade } from "@assets/index";
import { Img } from "@components/atoms/Img";
import { P, S } from "@components/atoms/Texts";
import { MiniEval } from "@components/doctype/MiniEval";
import { DotLine, LaTeX, LI, Options } from "zefpdf-lab/ui";

export default function () {
  return (
    <MiniEval title="Probabilité - 3PM">
      <Img src={probabilityCardsSpade} className={"w-2/7 float-right"} />
      <P>
        Un jeu de 52 cartes classique contient 13 cartes de chaque couleur,
        voici la liste des cartes de piques.{" "}
        <S> On tire au hasard une carte parmi les piques.</S>
      </P>
      <LI>
        Combien y a-t-il d'issues possibles pour ce tirage ?{" "}
        <DotLine lineHeight="1cm" inline />
      </LI>

      <LI>
        Combien y a-t-il de cartes qui portent un numéro pair (on ne compte pas le
        roi, la reine et le valet) ?
      </LI>
      <Options>
        {[4, 7, 5, 13].map((k) => (
          <>{k}</>
        ))}
      </Options>
      <LI>Quelle sera la probabilité de "tirer une carte paire" ?</LI>

      <Options>
        {[
          [13, 52],
          [5, 52],
          [5, 13],
          [7, 13],
        ].map(([n, d]) => (
          <LaTeX tex={`\\large \\frac{${n}}{${d}}`} />
        ))}
      </Options>

      <LI>Quelle sera la probabilité de "tirer une carte cœur" ?</LI>

      <Options>
        {[
          <LaTeX tex="\large \frac{1}{52}" />,
          "0%",
          <LaTeX tex="\large \frac{1}{13}" />,
          "100%",
          "50%",
        ].map((k) => (
          <>{k}</>
        ))}
      </Options>

      <LI>
        Je calcule la probabilité d'obtenir deux fois de suite la même carte et
        je trouve <LaTeX tex="p = 0.00591" />, exprimer cette probabilité en %.
      </LI>

      <Options>
        {[5.91, 59.1, 0.591, 0.0591].map((k) => (
          <>
            <LaTeX tex={`${k}`} /> %
          </>
        ))}
      </Options>
    </MiniEval>
  );
}
