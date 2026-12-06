import { suitesTrinquer, suitesTrinquerGraph } from "@assets/index";
import { Img } from "@components/atoms/Img";
import { Details, Important, Note, P, S } from "@components/atoms/Texts";
import {
    EvalExercice,
    Evaluation,
    NoteLines,
} from "@components/doctype/Evaluation";
import { SubQuestion } from "@components/section/Exercice";
import { DotLine, Flex, H4, LaTeX, LI, PageBreak } from "zefpdf-lab/ui";
import "../../1ere.css";

export default function () {
  return (
    <Evaluation title="Suites arithmétiques" suffix="DM" hideNoteCorrection>
      <EvalExercice title="Problème festif" hideNoteBox>
        <Flex>
          <div className="flex-1">
            <P>
              Lors des fêtes, il est courant de trinquer : chaque convive frappe
              son verre exactement une fois contre celui de chacun des autres
              convives. Nous allons essayer de répondre à la question suivante :
            </P>
            <Important>
              <S color="black">
                Combien de fois va-t-on trinquer en fonction du nombre de
                personnes présentes ?
              </S>
            </Important>
            <H4>Pour 3 personnes</H4>
            <P>
              Trois personnes sont présentes (appelons-les A, B et C). Le graphe
              représente chacun des « trinquages ».
            </P>
          </div>
          <Img src={suitesTrinquer} className="w-[3cm]" />
        </Flex>
        <Flex align="center">
          <div className="flex-1">
            <LI>Combien de fois la personne A trinque-t-elle ?</LI>
            <NoteLines points={0.5} />
            <LI>
              Combien de nouveaux trinquages la personne B fait-elle ? Pourquoi
              n'a-t-elle pas besoin de trinquer avec A ?
            </LI>
            <DotLine count={2} />
          </div>

          <Img src={suitesTrinquerGraph} className={"w-[4cm] text-right"}>
            Graphe où chacune des flèches représente un « trinquage »
          </Img>
        </Flex>
        <NoteLines points={1} />

        <LI>Au total, combien de fois a-t-on trinqué ?</LI>
        <NoteLines lines={2} points={0.5} />

        <H4>Pour un nombre arbitraire d'invités</H4>
        <P>
          Nous noterons <LaTeX tex="K" /> le nombre de convives présents et{" "}
          <LaTeX tex="u_n" /> la suite représentant le nombre de nouveaux
          trinquages pour le n-ième invité.
        </P>
        <LI>
          Le premier convive doit trinquer avec tous les autres invités (sauf
          lui-même). Donner la valeur de <LaTeX tex="u_1" />, le nombre de fois
          où le premier convive trinque.{" "}
          <Details className={"inline"}>
            (la réponse doit dépendre de <LaTeX tex="K" /> !)
          </Details>
        </LI>
        <NoteLines lines={2} points={1} />

        <LI>
          Le deuxième convive doit trinquer avec tous les autres invités sauf le
          premier (et lui-même). Donner la valeur de <LaTeX tex="u_2" />, le
          nombre de fois où le deuxième convive trinque.{" "}
          <Details className={"inline"}>
            (la réponse doit dépendre de <LaTeX tex="K" /> !)
          </Details>
        </LI>
        <NoteLines lines={2} points={1} />

        <SubQuestion
          mainLI={
            <>
              On admet que <LaTeX tex="u_n" /> est une suite arithmétique de
              premier terme <LaTeX tex="u_1 = K -1" /> et de raison{" "}
              <LaTeX tex="r = -1" />.
            </>
          }
        >
          <LI>
            Donner la relation entre <LaTeX tex="u_{n+1}" /> et{" "}
            <LaTeX tex="u_{n}" />{" "}
            <Details className={"inline"}>
              (Autrement dit : comment calcule-t-on un terme à partir du
              précédent ?)
            </Details>
          </LI>
          <NoteLines lines={3} points={1} />

          <PageBreak />

          <LI>
            Donner la relation entre <LaTeX tex="u_{n}" /> et{" "}
            <LaTeX tex="u_{1}" />{" "}
            <Details className={"inline"}>
              (Autrement dit : comment calcule-t-on directement{" "}
              <LaTeX tex="u_n" />, sans calculer tous les termes précédents ?)
            </Details>
          </LI>
          <NoteLines lines={3} points={1} />
        </SubQuestion>

        <SubQuestion
          mainLI={
            <>
              On note <LaTeX tex="S = u_1 + u_2 + \dots + u_{K-1} + u_K" /> la
              somme des <LaTeX tex="K" /> premiers termes de la suite{" "}
              <LaTeX tex="u_n" />.
            </>
          }
        >
          <LI>
            Expliquer pourquoi <LaTeX tex="S" /> nous donne le nombre total de
            trinquages de la soirée.
          </LI>
          <NoteLines lines={3} points={1} />

          <LI>
            Donner la relation permettant de calculer <LaTeX tex="S" /> en
            fonction de <LaTeX tex="K" />.{" "}
            <Details className={"inline"}>
              On admettra (mais c'est très logique) que <LaTeX tex="u_K = 0" />.
            </Details>
          </LI>
          <NoteLines lines={3} points={1} />
        </SubQuestion>

        <H4>Conclusion</H4>
        <LI>
          Combien de fois va-t-on trinquer à Noël si 15 personnes sont présentes
          ? Et pour 25 personnes ?
        </LI>
        <NoteLines lines={5} points={2} />
        <Note>
          Les questions 6.a, 6.b et 7.b sont des questions de cours : il faut
          appliquer les formules !
        </Note>
      </EvalExercice>

      <EvalExercice
        title="Problème classique – comptera comme un QCM pour la moyenne"
        bonus
        hideNoteBox
      >
        <LI marker="">
          Calculer la somme de tous les nombres entiers de 1 à 1500.{" "}
          <Details className={"inline"}>
            On pourra étudier une suite arithmétique de raison 1 et de premier
            terme 1, puis se demander comment exprimer la somme de ses 1500
            premiers termes.
          </Details>
        </LI>
        <NoteLines lines={9} points={5} />
      </EvalExercice>
    </Evaluation>
  );
}
