import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { L, repeat, type Generator } from "../shared";

/** QCM : développer a × bⁿ. */
export const puissances: Generator = {
  theme: "Puissances",
  generate(rand) {
    const n = rand.int(3, 5);
    const b = rand.pick([2, 3, 4, 5].filter((v) => v != n));
    const a = rand.pick([2, 3, 5, 6, 7, 9].filter((v) => v != b && v != n));
    const options = rand.shuffle([
      `${a} \\times ${b} \\times ${n}`,
      `${a} \\times ${repeat(b, n, "\\times")}`,
      `${a} \\times (${repeat(b, n, "+")})`,
      `${a} \\times ${repeat(n, b, "\\times")}`,
    ]);
    return (
      <Exercice title={this.theme}>
        <P>
          Écrire l’expression correspondant à{" "}
          <L tex={`${a} \\times ${b}^${n}`} />.
        </P>
        <Options columns={2}>
          {options.map((tex) => (
            <L tex={tex} />
          ))}
        </Options>
      </Exercice>
    );
  },
};
