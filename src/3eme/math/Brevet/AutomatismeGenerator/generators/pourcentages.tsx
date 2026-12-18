import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import type { Rng } from "../random";
import { fr, L, Reponse, unique, type Generator } from "../shared";

/** Problème : calcul d'un prix après une augmentation ou une réduction. */
function evolution(rand: Rng) {
  const price = rand.pick([20, 30, 40, 50, 60, 80, 120, 150, 200]);
  const rate = rand.pick([10, 20, 30, 40, 50]);
  const verb = rand.pick(["augmente", "diminue"]);
  return (
    <>
      <P>
        Le prix d’un article coûtant {price} € {verb} de {rate} %. Indiquer le
        calcul qui permet de trouver le nouveau prix.
      </P>
      <Reponse />
    </>
  );
}

/** Fraction (dénominateur diviseur de 100) à écrire en pourcentage. */
function fraction(rand: Rng) {
  const [den, nums] = rand.pick([
    [2, [1]],
    [4, [1, 3]],
    [5, [1, 2, 3, 4]],
    [10, [1, 3, 7, 9]],
    [20, [1, 3, 7, 9]],
    [25, [1, 2, 3, 4, 6]],
  ] as const);
  return (
    <>
      <P>
        Écrire la fraction <L tex={`\\dfrac{${rand.pick(nums)}}{${den}}`} />{" "}
        sous forme de pourcentage.
      </P>
      <Reponse />
    </>
  );
}

/** QCM : pourcentage simple d'un nombre. */
function proportion(rand: Rng) {
  const rate = rand.pick([10, 20, 25, 50]);
  const total = rand.pick([40, 60, 80, 120, 200, 300]);
  const answer = (rate * total) / 100;
  // erreurs classiques : soustraire le taux, répondre le taux, se tromper de rang
  const wrong = unique([
    Math.abs(total - rate),
    rate,
    answer / 10,
    answer * 10,
    total / rate,
  ]).filter((v) => v != answer);
  const options = rand.shuffle([answer, ...wrong.slice(0, 3)]);
  return (
    <>
      <P>
        Les {rate} % de {total} valent :
      </P>
      <Options>
        {options.map((v) => (
          <span>{fr(v)}</span>
        ))}
      </Options>
    </>
  );
}

export const pourcentages: Generator = {
  theme: "Pourcentages",
  generate(rand) {
    const variant = rand.pick([evolution, fraction, proportion]);
    return <Exercice title={this.theme}>{variant(rand)}</Exercice>;
  },
};
