import { P } from "@components/atoms/Texts";
import { MiniEval } from "@components/doctype/MiniEval";
import { Flex, LaTeX, LI, Options } from "zefpdf-lab/ui";

export default function () {
  return (
    <MiniEval title="Suites Arithmétiques">
      <P>Soit la suite arithmétique suivante :</P>
      <Flex className={"w-7/10 mx-auto"} justify="space-between">
        {Array.from({ length: 6 }, (_, k) => 3 + k * 8).map((k) => (
          <div className="flex-1">{k}</div>
        ))}
      </Flex>
      <LI>Quel sera le terme suivant de la suite ?</LI>
      <Options>
        <>49</>
        <>64</>
        <>47</>
        <>42</>
      </Options>
      <LI>
        Quel nombre <LaTeX tex="r" /> ajoute on pour avoir le terme suivant de
        la suite ?
      </LI>
      <Options>
        <>9</>
        <>5</>
        <>6</>
        <>8</>
      </Options>
      <LI>
        Comment peut écrire le n-ième terme de la suite , (on note le premier
        terme <LaTeX tex="u_1 = 3" />
        ).
      </LI>
      <Options>
        {[
          "u_n = u_1 + (n-1)*r",
          "u_n = u_1 + n*r",
          "u_n = u_0 + (n-1)*r",
          "u_n = u_0 + (n)*r",
        ].map((k) => (
          <LaTeX tex={k} />
        ))}
      </Options>
      <LI>
        Comment peut écrire le n-ième terme de la suite , (on note le premier
        terme <LaTeX tex="u_1 = 3" />
        ).
      </LI>
      <Options>
        {[
          "u_n = u_1 + (n-1)*r",
          "u_n = u_1 + n*r",
          "u_n = u_0 + (n-1)*r",
          "u_n = u_0 + (n)*r",
        ].map((k) => (
          <LaTeX tex={k} />
        ))}
      </Options>
    </MiniEval>
  );
}
