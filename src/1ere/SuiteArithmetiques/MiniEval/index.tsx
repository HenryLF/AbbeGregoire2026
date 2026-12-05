import { Details, P } from "@components/atoms/Texts";
import { MiniEval } from "@components/doctype/MiniEval";
import { DotLine, Flex, LaTeX, LI, Options } from "zefpdf-lab/ui";

export default function () {
  return (
    <MiniEval title="Suites Arithmétiques - 1ère">
      <Flex>
        <P>Soit la suite arithmétique suivante :</P>
        <Flex className={"flex-1 border mx-5 p2"} justify="space-evenly">
          {Array.from({ length: 6 }, (_, k) => 3 + k * 8).map((k) => (
            <div className="flex-1 text-center font-bold">{k}</div>
          ))}
        </Flex>
      </Flex>
      <LI>Quel sera le terme suivant de la suite ?</LI>
      <Options>
        <>49</>
        <>51</>
        <>64</>
        <>47</>
      </Options>
      <LI>
        Quel nombre <LaTeX tex="r" /> ajoute-t-on pour avoir le terme suivant de
        la suite ?
      </LI>
      <Options>
        <>9</>
        <>5</>
        <>6</>
        <>8</>
      </Options>
      <LI>
        Comment nomme-t-on ce nombre <LaTeX tex="r" />
        que l'on ajoute pour avoir le terme suivant
      </LI>

      <Options>
        <>l'addition</>
        <>la raison</>
        <>le premier terme</>
        <>le terme général</>
      </Options>
      <LI>
        Comment peut-on écrire le n-ième terme de la suite (on note le premier
        terme <LaTeX tex="u_1 = 3" />
        ).
      </LI>
      <Options>
        {[
          "u_n = u_1 + (n-1) \\times r",
          "u_n = u_1 + n \\times r",
          "u_n = n \\times u_1 +  r",
          "u_n = (n-1) \\times u_1 +  r",
        ].map((k) => (
          <LaTeX tex={k} />
        ))}
      </Options>
      <LI>
        Donner la valeur de <LaTeX tex="u_{10}" />, le 10<sup>e</sup> terme de
        la suite.{" "}
        <Details className={"inline"}>
          (utilise la méthode que tu souhaites)
        </Details>
      </LI>
      <DotLine count={2} />
    </MiniEval>
  );
}
