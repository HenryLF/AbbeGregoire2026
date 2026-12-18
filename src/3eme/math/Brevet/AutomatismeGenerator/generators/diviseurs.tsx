import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Reponse, Serie, type Generator } from "../shared";

/** Retrouver les quatre diviseurs d'un nombre dans une liste. */
export const diviseurs: Generator = {
  theme: "Diviseurs",
  generate(rand) {
    // nombres ayant exactement quatre diviseurs
    const n = rand.pick([6, 8, 10, 14, 15, 21, 22, 26, 27, 33, 35]);
    const range = Array.from({ length: Math.max(n, 12) }, (_, k) => k + 1);
    const divisors = range.filter((k) => n % k == 0);
    const others = rand.sample(
      range.filter((k) => n % k != 0),
      5,
    );
    return (
      <Exercice title={this.theme}>
        <P>
          Recopier les quatre nombres de la liste suivante qui divisent {n}.
        </P>
        <Serie values={[...divisors, ...others].sort((a, b) => a - b)} />
        <Reponse />
      </Exercice>
    );
  },
};
