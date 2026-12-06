import { equationsProblemFlower } from "@assets/index";
import { Img } from "@components/atoms/Img";
import { Details, Important, P, S } from "@components/atoms/Texts";
import {
    EvalExercice,
    Evaluation,
    NoteBox,
    NoteLines,
} from "@components/doctype/Evaluation";
import {
    DotLine,
    Flex,
    LaTeX,
    LI,
    Options,
    PageBreak,
    UL,
} from "zefpdf-lab/ui";
import "../../2nd.css";

export default function () {
  return (
    <Evaluation
      title="Résolution de problème du 1er degré"
      suffix="DM"
      hideNoteCorrection
    >
      <S color="black">
        Attention : il y a deux exercices, n'oublie pas de retourner la feuille
        !
      </S>
      <EvalExercice title="Baignoire qui fuit - un grand classique">
        <P>
          Je dispose d'une baignoire d'une capacité de <LaTeX tex="150 L" />,
          mais celle-ci a deux problèmes :
        </P>
        <UL>
          <LI>
            l'arrivée d'eau ferme mal et chaque heure <LaTeX tex="3 L" /> d'eau
            coule dans la baignoire ;
          </LI>

          <LI>
            la baignoire fuit et toutes les heures je perds{" "}
            <LaTeX tex="1.5 L" /> d'eau.
          </LI>
        </UL>
        <P>
          Dans la suite on notera <LaTeX tex="t" /> le temps écoulé en heures.
          La baignoire est d'abord remplie avec <LaTeX tex="135 L" /> d'eau. On
          cherche à répondre à la question suivante :
        </P>
        <Important className={"p-2"}>
          <S color="black">
            Au bout de combien de temps (en heures) la baignoire sera-t-elle
            remplie ?
          </S>
        </Important>

        <LI>
          Exprimer en fonction de <LaTeX tex="t" /> le volume d'eau gagné.{" "}
          <Details className="inline">
            (Si j'attends <LaTeX tex="t" /> heures, combien de litres sont
            gagnés par le robinet qui ferme mal ?){" "}
          </Details>
        </LI>
        <NoteLines lines={2} points={1} />

        <LI>
          Exprimer en fonction de <LaTeX tex="t" /> le volume d'eau perdu.{" "}
          <Details className="inline">
            (Si j'attends <LaTeX tex="t" /> heures, combien de litres sont
            perdus par la fuite de la baignoire ?){" "}
          </Details>
        </LI>
        <NoteLines lines={2} points={1} />

        <P>On peut faire un bilan de matière, et dire que :</P>
        <LaTeX
          displayMode
          tex="\text{Volume de départ} + \text{Volume gagné} (t) - \text{Volume perdu}(t) = \text{Volume d'eau dans la baignoire}"
        />
        <LI>Parmi les équations suivantes, laquelle traduit le problème ?</LI>
        <Options columns={2} className={"mx-auto w-7/9 text-center"}>
          {[
            "135  + 3t + 1.5t = 150",
            "150  + 3t - 1.5t = 135",
            "135  + 3t - 1.5t = 150",
            "150  - 3t + 1.5t = 135",
          ].map((k) => (
            <LaTeX tex={k} />
          ))}
        </Options>

        <NoteBox points={1} />

        <LI>Résoudre l'équation choisie.</LI>
        <NoteLines lines={4} points={2} />

        <LI>
          Conclure, au bout de combien d'heures la baignoire est-elle remplie ?
        </LI>
        <NoteLines lines={3} points={1} />
      </EvalExercice>
      <PageBreak />

      <EvalExercice title="Boîte de céréales" hideNoteBox>
        <LI marker={""}>
          Donner la valeur associée à chaque fleur (en justifiant un minimum).
        </LI>
        <Flex gap={"2mm"} align="center">
          <div className={"w-1/3"}>
            <Img src={equationsProblemFlower} />
          </div>
          <div className="flex-1">
            <DotLine count={7} />
          </div>
        </Flex>
        <NoteLines lines={4} points={4} />
      </EvalExercice>
    </Evaluation>
  );
}
