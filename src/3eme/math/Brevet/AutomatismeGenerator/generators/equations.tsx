import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { L, Reponse, type Generator } from "../shared";

/** Équation ax ± b = c à solution entière positive. */
export const equations: Generator = {
  theme: "Équations",
  generate(rand) {
    const a = rand.int(2, 9);
    const x = rand.int(2, 10);
    const b = rand.int(1, 12);
    // soustraction seulement si le second membre reste positif
    const sign = a * x > b ? rand.pick(["+", "-"]) : "+";
    const c = sign == "+" ? a * x + b : a * x - b;
    return (
      <Exercice title={this.theme}>
        <P>
          Déterminer la solution de l’équation :{" "}
          <L tex={`${a}x ${sign} ${b} = ${c}`} />.
        </P>
        <Reponse />
      </Exercice>
    );
  },
};
