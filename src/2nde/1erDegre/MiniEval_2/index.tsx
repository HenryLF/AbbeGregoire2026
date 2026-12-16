import {
  equationsBookPile1,
  equationsBookPile2,
  equationsBookPile3,
} from "@assets/index";
import { Img } from "@components/atoms/Img";
import { P, S } from "@components/atoms/Texts";
import { MiniEval } from "@components/doctype/MiniEval";
import { DotLine, LaTeX, LI, Options } from "zefpdf-lab/ui";

const img = [equationsBookPile1, equationsBookPile2, equationsBookPile3];
const d = [
  [6, 90, 60],
  [9, 120, 40],
  [5, 130, 75],
];
export default function () {
  return (
    <MiniEval
      title="Résolution de problèmes du 1er degré - 2nd"
      factory={(k) => (
        <>
          <Img src={img.at(k)!} height="7cm" className={"float-right"} />
          <P indent={0}>
            J'ai posé une pile de livres de même taille sur un tabouret,{" "}
            <S color="black">
              je cherche à savoir quelle est la hauteur d'un livre
            </S>
            . Le tabouret mesure {d[k]![2]} cm et le haut de la pile est à{" "}
            {d[k]![1]} cm du sol, on notera <LaTeX tex="h" /> la hauteur d'un
            seul livre.
          </P>

          <LI>Combien de livres sont posés sur le tabouret ?</LI>
          <Options>
            <>9</>
            <>3</>
            <>7</>
            <>5</>
          </Options>

          <LI>Quelle équation traduit le problème ?</LI>
          <Options>
            <LaTeX tex={`${d[k]![0]}h + ${d[k]![1]} = ${d[k]![2]}`} />
            <LaTeX tex={`${d[k]![2]}h + ${d[k]![0]} = ${d[k]![1]}`} />
            <LaTeX tex={`${d[k]![0]}h + ${d[k]![2]} = ${d[k]![1]}`} />
            <LaTeX tex={`${d[k]![0]} + ${d[k]![1]}h =  ${d[k]![2]}`} />
          </Options>

          <LI>
            Résoudre l'équation choisie et donner la hauteur <LaTeX tex="h" />{" "}
            d'un livre.
          </LI>
          <DotLine count={3} />
          <DotLine />
        </>
      )}
    />
  );
}
