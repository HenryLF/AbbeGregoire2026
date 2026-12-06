import { Details, Note, P, S } from "@components/atoms/Texts";
import {
    EvalExercice,
    Evaluation,
    NoteBox,
    NoteLines,
} from "@components/doctype/Evaluation";
import { SubQuestion } from "@components/section/Exercice";
import {
    Flex,
    LaTeX,
    LI,
    PageBreak,
    Table,
    TEntry,
    THeader,
    UL,
} from "zefpdf-lab/ui";
import "../../1ere.css";

/** Empty two-way table (« tableau croisé ») to fill in: rows A / not A, columns B / not B, plus totals. */
function TableauCroise({ row, col }: { row: string; col: string }) {
  const empty = ["", "", ""];
  return (
    <Table className="table-fixed w-[12cm] [&_td]:h-[1cm]">
      <THeader
        content={[
          "",
          <LaTeX tex={col} />,
          <LaTeX tex={`\\overline{${col}}`} />,
          "Total",
        ]}
      />
      <TEntry header={<LaTeX tex={row} />} content={empty} />
      <TEntry header={<LaTeX tex={`\\overline{${row}}`} />} content={empty} />
      <TEntry header="Total" content={empty} />
    </Table>
  );
}

export default function () {
  return (
    <Evaluation title="Probabilités" suffix="DM" hideNoteCorrection>
      <EvalExercice title="Options sportives">
        <P>
          Dans un lycée, il y a 100 élèves en 2nde, à qui l'on propose deux
          options, natation et basket, toutes deux facultatives. On sait que 12
          élèves sont inscrits en natation, 24 en basket, et 6 aux deux options.
        </P>
        <P>
          <S color="black">On choisit au hasard un élève de 2nde.</S> On note{" "}
          <LaTeX tex="N" /> l'événement « Il pratique la natation » et{" "}
          <LaTeX tex="B" /> l'événement « Il pratique le basket ».
        </P>
        <LI>Compléter le tableau croisé des effectifs ci-dessous.</LI>
        <Flex align="end">
          <div className="flex-1 flex justify-center">
            <TableauCroise row="N" col="B" />
          </div>
          <NoteBox points={1.5} />
        </Flex>
        <SubQuestion
          mainLI={"En déduire la probabilité des événements suivants."}
        >
          <LI>
            <LaTeX tex="N" /> : « Il pratique la natation ».
          </LI>
          <NoteLines lines={3} points={1} />
          <LI>
            <LaTeX tex="B" /> : « Il pratique le basket ».
          </LI>
          <NoteLines lines={3} points={1} />
          <LI>
            <LaTeX tex="N \cap B" />.{" "}
            <Details className="inline">
              Commencer par traduire cet événement par une phrase (1 pt).
            </Details>
          </LI>
          <NoteLines lines={4} points={2} />
          <LI>
            <LaTeX tex="N \cup B" />.{" "}
            <Details className="inline">
              Commencer par traduire cet événement par une phrase (1 pt).
              Attention à ne pas compter deux fois les personnes qui
              s'intéressent aux deux.
            </Details>
          </LI>
          <NoteLines lines={4} points={2} />
        </SubQuestion>
      </EvalExercice>
      <PageBreak />

      <EvalExercice title="Loisirs">
        <P>
          Dans un groupe de 20 personnes, 10 personnes s'intéressent à la pêche,
          8 à la lecture et 3 à la fois aux deux.{" "}
          <S color="black">On choisit au hasard une personne du groupe</S>. On
          note <LaTeX tex="P" /> l'événement « Elle s'intéresse à la pêche » et{" "}
          <LaTeX tex="L" /> l'événement « Elle s'intéresse à la lecture ».
        </P>
        <LI>Compléter le tableau croisé des effectifs ci-dessous.</LI>
        <Flex align="end">
          <div className="flex-1 flex justify-center">
            <TableauCroise row="P" col="L" />
          </div>
          <NoteBox points={1.5} />
        </Flex>
        <LI>
          Combien de personnes s'intéressent à la lecture ? Calculer la
          probabilité de <LaTeX tex="L" />.{" "}
        </LI>
        <NoteLines lines={5} points={2} />
        <LI>
          Combien de personnes s'intéressent à la lecture{" "}
          <S color="black">mais pas</S> à la pêche ? Calculer la probabilité de{" "}
          <LaTeX tex="\overline{P}\cap L" />.
        </LI>
        <NoteLines lines={5} points={2} />
        <LI>
          Calculer la probabilité <LaTeX tex="p_L(\overline{P})" /> qu'elle ne
          s'intéresse pas à la pêche{" "}
          <S color="black"> sachant qu'elle s'intéresse à la lecture</S>.
        </LI>
        <NoteLines lines={5} points={2} />
      </EvalExercice>

      <Note>
        Pour les dernières questions de chaque exercice (2.d et 4) j'attends que
        vous utilisiez les formules du cours :
        <UL>
          <LI className={"mb-2"}>
            Probabilité d'une union :
            <LaTeX
              noFormatNumber
              style={{ fontSize: "16px" }}
              tex="p(A\cup B) = p(A) + p(B) - p(A\cap B)"
            />
          </LI>

          <LI>
            Probabilité conditionnelle :
            <LaTeX
              noFormatNumber
              style={{ fontSize: "16px" }}
              tex="p_A(B) = \Large \frac{p(A\cap B)}{p(A)}"
            />
          </LI>
        </UL>
        <P>
          Je vous rappelle aussi que :
          <LaTeX tex="\cup = \text{OU}" />
          et
          <LaTeX tex="\cap = \text{ET}" />
        </P>
      </Note>
    </Evaluation>
  );
}
