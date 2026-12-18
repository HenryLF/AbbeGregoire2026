import { Qr } from "@components/atoms/Qr";
import { Important, P, S } from "@components/atoms/Texts";
import {
  EvalExercice,
  Evaluation,
  NoteBox,
  NoteLines,
} from "@components/doctype/Evaluation";
import { Doc } from "@components/section/Doc";
import { Call, SubQuestion } from "@components/section/Exercice";
import { Flex, H4, LaTeX, LI } from "zefpdf-lab/ui";
import { PageBreak } from "zefpdf-lab/ui/Pages";
import "../../1ere.css"

export default function () {
  return (
    <Evaluation
      title="Suites arithmétiques"
      suffix="Activité type CCF"
      hideNoteCorrection
    >
      <EvalExercice title="Rémunération et choix de carrière." hideNoteBox>
        <P>
          À la fin de ses études, Issa a postulé auprès de deux entreprises :
          elles ont toutes les deux répondu positivement (youpi !!). Cependant,
          Issa doit maintenant choisir entre ces deux employeurs. Voici les
          échanges de mails concernant la rémunération.
        </P>
        <Important>
          Aidons Issa à choisir l'employeur qui le rémunérera le mieux sur les
          prochaines années.
        </Important>
        <Flex align="center" gap={"1mm"}>
          <Doc caption='"Mail de SmallFirm"' className={"flex-5/9"}>
            <P>Bonjour Issa,</P>
            <P>
              Nous serions ravis de pouvoir te recruter pour occuper le poste.
              Comme tu le sais, notre entreprise est toute jeune et tu seras
              notre premier personnel de gestion.
            </P>
            <P>
              Nous te proposons un salaire annuel de <LaTeX tex="27000€" />{" "}
              brut, mais à mesure que nous nous développerons et que tu
              accéderas à de nouvelles responsabilités, nous prévoyons
              d'augmenter cette somme de <LaTeX tex="300€" /> tous les ans.
            </P>
            <P align="right" indent={0}>
              Bien à toi,
            </P>
            <P align="right" indent={0}>
              Nathalie - Ressources Humaines
            </P>
          </Doc>

          <Doc caption='"Mail de BigFactory"' className={"flex-4/9"}>
            <P>Bonjour Monsieur,</P>
            <P>
              Suite à votre question concernant la rémunération pour le poste de
              chargé de gestion que nous vous proposons, vous trouverez
              ci-dessous la grille salariale en vigueur :
            </P>
            <P>
              Vous commencerez avec un traitement mensuel de{" "}
              <LaTeX tex="2500€" /> brut, lequel sera revalorisé de{" "}
              <LaTeX tex="5€" /> pour chaque année d'ancienneté.
            </P>
            <P align="right" indent={0}>
              Cordialement,
            </P>
            <P align="right" indent={0}>
              Le service RH
            </P>
          </Doc>
        </Flex>
        <SubQuestion
          mainLI={
            <>
              Lire le document 1. On notera <LaTeX tex="(u_n)" /> la
              rémunération annuelle d'Issa au bout de <LaTeX tex="n" /> années
              s'il choisit <span className={"underline"}>SmallFirm</span>.
            </>
          }
        >
          <LI>
            Quelle sera la valeur de <LaTeX tex="u_1" />, la rémunération pour
            la première année ?
          </LI>
          <NoteLines points={0.5} />
          <LI>
            De quelle valeur <LaTeX tex="r" /> la rémunération d'Issa
            augmentera-t-elle chaque année ?
          </LI>
          <NoteLines points={0.5} />
        </SubQuestion>

        <SubQuestion
          mainLI={
            <>
              Lire le document 2. On notera <LaTeX tex="(v_n)" /> la
              rémunération annuelle d'Issa au bout de <LaTeX tex="n" /> années
              s'il choisit <span className={"underline"}>BigFactory</span>.
            </>
          }
        >
          <LI>
            Quelle sera la valeur de <LaTeX tex="v_1" />, la rémunération pour
            la première année ?
          </LI>
          <NoteLines points={1.5} lines={2} />
          <LI>
            De quelle valeur <LaTeX tex="t" /> la rémunération d'Issa
            augmentera-t-elle chaque année ?
          </LI>
          <NoteLines points={1.5} lines={2} />
        </SubQuestion>

        <LI>Compléter les deux formules ci-dessous :</LI>
        <Flex justify="space-evenly">
          <div>
            <LaTeX
              className="text-[13px] border rounded p-1"
              displayMode
              tex="\begin{align*}u_n &= u_{\color{grey}{.....}} + ({\color{grey}...............}) \times r \\ &= {\color{grey}..............................} + {\color{grey}..............................} \end{align*}"
            />
            <S className={"underline mx-auto table"} color="black">
              SmallFirm
            </S>
          </div>
          <div>
            <LaTeX
              displayMode
              className="text-[13px] border rounded p-1"
              tex="\begin{align*}v_n &= v_{\color{grey}{.....}} + ({\color{grey}...............}) \times t \\ &= {\color{grey}..............................} + {\color{grey}..............................}\end{align*}"
            />

            <S className={"underline mx-auto table"} color="black">
              BigFactory
            </S>
          </div>
        </Flex>
        <Flex>
          <Call>Faire vérifier les deux formules.</Call>
          <NoteBox points={2} />
        </Flex>
        <PageBreak />
        <Qr
          href="https://drive.monlycee.net/s/aWRmMg-5Qfkofd4"
          className={"float-right"}
        >
          SuiteSalaire.ggb
        </Qr>
        <H4>Travail sur le logiciel GeoGebra</H4>
        <P>
          Ouvrir le fichier GeoGebra « SuiteSalaire.ggb ». À l'aide des
          curseurs, renseigner les valeurs des premiers termes et des raisons
          des suites <LaTeX tex="(u_n)" /> et <LaTeX tex="(v_n)" />. Les deux
          suites sont représentées sur le graphique.
        </P>
        <SubQuestion mainLI="Salaire annuel">
          <LI>
            Au bout de combien d'années la suite <LaTeX tex="(u_n)" />{" "}
            dépasse-t-elle la suite <LaTeX tex="(v_n)" /> ?
          </LI>
          <NoteLines points={1} />
          <LI>
            Qu'est-ce que cela signifie pour Issa ? À partir de combien d'années{" "}
            <span className="underline">SmallFirm</span> paiera-t-elle mieux que{" "}
            <span className="underline">BigFactory</span> ?
          </LI>
          <NoteLines points={1.5} lines={2} />
        </SubQuestion>

        <SubQuestion mainLI="Salaire annuel cumulé sur 20 ans">
          <P>
            Cocher la case « Montrer le salaire cumulé » : le graphique montre
            maintenant{" "}
            <S color="black">
              le total des salaires qu'Issa aura perçus pour chaque année
              d'ancienneté.
            </S>
          </P>
          <LI>
            Au bout de combien d'années le salaire cumulé de{" "}
            <span className="underline">SmallFirm</span> dépasse-t-il celui de{" "}
            <span className="underline">BigFactory</span> ?
          </LI>
          <NoteLines points={1} />
          <LI>
            Qu'est-ce que cela signifie pour Issa ? Quelle entreprise lui aura
            versé le plus d'argent au total sur les 20 premières années ?
          </LI>
          <NoteLines points={1.5} lines={2} />
        </SubQuestion>
        <Call>Faire vérifier le raisonnement et la démarche.</Call>

        <SubQuestion mainLI="Salaire annuel cumulé sur 30 ans">
          <P>
            On rappelle la formule permettant de calculer la somme des{" "}
            <LaTeX tex="n" /> premiers termes d'une suite arithmétique{" "}
            <LaTeX tex="(a_n)" /> :
          </P>
          <Important>
            <LaTeX tex="a_1 + a_2 + \dots + a_{n-1} + a_{n} = n\times \dfrac{a_1 + a_{n}}{2}" />
          </Important>

          <LI>
            Calculer la somme de tous les salaires perçus par Issa pendant les
            30 premières années s'il choisit{" "}
            <span className="underline">SmallFirm</span>.
          </LI>
          <NoteLines points={1} lines={3} />

          <LI>
            Calculer la somme de tous les salaires perçus par Issa pendant les
            30 premières années s'il choisit{" "}
            <span className="underline">BigFactory</span>.
          </LI>
          <NoteLines points={1} lines={3} />
        </SubQuestion>

        <LI>
          Conclure : proposer une stratégie pour Issa (c'est-à-dire : combien de
          temps doit-il rester, dans quelle entreprise, et pourquoi ?).{" "}
          <em>
            Il peut y avoir plusieurs stratégies possibles, je compterai les
            points si : ça a du sens ; c'est bien expliqué.
          </em>
        </LI>
        <NoteLines points={2} lines={4} />
      </EvalExercice>
    </Evaluation>
  );
}
