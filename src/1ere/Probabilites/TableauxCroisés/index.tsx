import { Qr } from "@components/atoms/Qr";
import { P, S } from "@components/atoms/Texts";
import {
  EvalExercice,
  Evaluation,
  NoteLines,
} from "@components/doctype/Evaluation";
import { LaTeX, LI } from "zefpdf-lab/ui";
import { Activites } from "@components/doctype/Activites";
import "../../1ere.css";
import { Exercice, SubQuestion } from "@components/section/Exercice";

export default function () {
  return (
    <Activites title="Tableau croisé">
      <Exercice>
        <P>
          Aller sur le site :
          <a
            href="https://www.tableau-croise.zubbat.site"
            className={"border-b"}
          >
            www.tableau-croise.zubbat.site
          </a>{" "}
          et créer un tableaux aléatoires.
        </P>
        <SubQuestion mainLI="Tableau avec 2 caractères, générer des tableaux jusqu'à obtenir un tableau avec deux catégories.">
          <LI>Recopier et completer le tableau.</LI>
          <LI>Quelle est la probabilité de tirer au hasard un membre de la catégorie A.</LI>
          <LI>Quelle est la probabilité de tirer au hasard un membre appartenant aux catégorie A et B.</LI>
          <LI>Quelle est la probabilité de tirer au hasard un membre appartenant à la catégorie B  <S>parmis ceux de la categorie A</S>.</LI>
        </SubQuestion>
      </Exercice>
    </Activites>
  );
}
