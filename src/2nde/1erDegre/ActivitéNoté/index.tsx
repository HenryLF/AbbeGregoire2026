import { Qr } from "@components/atoms/Qr";
import { P } from "@components/atoms/Texts";
import {
    EvalExercice,
    Evaluation,
    NoteLines,
} from "@components/doctype/Evaluation";
import { LaTeX } from "zefpdf-lab/ui";
import "../../2nd.css"

const eqs = [
  { tex: "x + 5 = 12", lines: 3 },
  { tex: "2x = 8", lines: 3 },
  { tex: "3x + 2 = 11", lines: 3 },
  { tex: "x + 3 = 2x - 1", lines: 4 },
  { tex: "2x + 5 = x + 10", lines: 4 },
  { tex: "3x - 4 = 2x + 8", lines: 4 },
  { tex: "\\dfrac{x}{2} + 3 = 7", lines: 4 },
  { tex: "2(x + 1) = 10", lines: 5 },
  { tex: "3(x - 2) = 2x + 4", lines: 5 },
  { tex: "\\dfrac{2x + 3}{2} = \\dfrac{x + 6}{3}", lines: 5 },
];

export default function () {
  return (
    <Evaluation
      title="Résolution d'équation"
      suffix="Activité Notée"
      hideNoteCorrection
    >
      <Qr
        href="https://www.equation.zubbat.site"
        className={"float-right"}
      />
      <EvalExercice title="Résoudre les équations suivantes" hideNoteBox>
        <P>
          On pourra s'aider du solveur à{" "}
          <a href="https://www.equation.zubbat.site" className={"border-b"}>
            www.equation.zubbat.site
          </a>{" "}
          et on écrira le détail des calculs (sinon pas de points).
        </P>
        {eqs.map(({ tex, lines }) => (
          <div className="break-inside-avoid-page mt-5">
            <div className={"mx-auto table"}>
              <LaTeX tex={tex} />
            </div>
            <NoteLines points={1} lines={lines} />
          </div>
        ))}
      </EvalExercice>
    </Evaluation>
  );
}
