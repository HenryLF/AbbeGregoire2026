import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import type { Rng } from "../random";
import { L, Reponse, type Generator } from "../shared";

/** Fraction simple d'un nombre : « le quart de 20 ». */
function fractionDe(rand: Rng) {
  const [name, divisor] = rand.pick([
    ["la moitié", 2],
    ["le tiers", 3],
    ["le quart", 4],
    ["le cinquième", 5],
    ["le dixième", 10],
  ] as const);
  return (
    <P>
      Donner {name} de {divisor * rand.int(2, 12)}.
    </P>
  );
}

/** Produit de deux fractions à écrire sous la forme d'une seule fraction. */
function produit(rand: Rng) {
  const digits = [2, 3, 4, 5, 7, 9];
  const [a, b] = rand.sample(digits, 2);
  const [c, d] = rand.sample(digits, 2);
  return (
    <P>
      On considère le nombre :{" "}
      <L tex={`\\dfrac{${a}}{${b}} \\times \\dfrac{${c}}{${d}}`} />. Écrire ce
      nombre sous la forme d’une seule fraction.
    </P>
  );
}

export const fractions: Generator = {
  theme: "Fractions",
  generate(rand) {
    const variant = rand.pick([fractionDe, produit]);
    return <Exercice title={this.theme}>
        {variant(rand)}
        <Reponse />
      </Exercice>;
  },
};
