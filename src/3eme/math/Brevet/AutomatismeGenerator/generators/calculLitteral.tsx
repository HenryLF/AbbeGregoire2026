import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { L, Reponse, type Generator } from "../shared";

/** Valeur d'une expression ax ± b pour une valeur de x donnée. */
export const calculLitteral: Generator = {
  theme: "Calcul littéral",
  generate(rand) {
    const a = rand.int(2, 9);
    const b = rand.int(1, 9);
    const x = rand.int(1, 6);
    // soustraction seulement si le résultat reste positif
    const sign = a * x > b ? rand.pick(["+", "-"]) : "+";
    const expression = `${a}x ${sign} ${b}`;
    return (
      <Exercice title={this.theme}>
        {rand.pick([true, false]) ? (
          <P>
            On considère l’expression <L tex={expression} />. Déterminer la
            valeur de l’expression pour <L tex={`x = ${x}`} />.
          </P>
        ) : (
          <P>
            <L tex={`A = ${expression}`} />. Calculer <L tex="A" /> pour{" "}
            <L tex={`x = ${x}`} />.
          </P>
        )}
        <Reponse />
      </Exercice>
    );
  },
};
