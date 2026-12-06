import { Circle } from "@components/atoms/Decorator";
import { MiniEval } from "@components/doctype/MiniEval";
import { DotLine, Flex, LaTeX, LI } from "zefpdf-lab/ui";

const latex1 = [
  //
  "2x - 4 = 8", //x = 6
  "7x + 3 = 24", // x = 3
  "4x - 8 = 32", // x = 10
];
const latex2 = [
  //
  "-3y - 6 = 2y + 9", // y = -3
  "y - 3 = -5y + 9", // y = 2
  "2y - 6 = -3y + 9", // y = 3
];

export default function () {
  return (
    <MiniEval
      title="Résolution de problèmes du 1er degré"
      factory={(k) => (
        <>
          <LI>
            Résoudre l'équation suivante : <LaTeX tex={latex1[k]} />
          </LI>
          <DotLine count={4} />
          <LI>
            Résoudre l'équation suivante : <LaTeX tex={latex2[k]} />
          </LI>
          <DotLine count={3} />
          <Flex align="end" gap={"1mm"}>
            <DotLine className={"flex-1"} />
            <Circle>{k + 1}</Circle>
          </Flex>
        </>
      )}
    />
  );
}
