import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import type { Rng } from "../random";
import { fr, Reponse, Serie, type Generator } from "../shared";

/** Série déjà rangée, en contexte : tailles de joueurs. */
function tailles(rand: Rng) {
  const [sport, count] = rand.pick([
    ["football", 11],
    ["handball", 7],
    ["volley-ball", 7],
    ["basket-ball", 5],
    ["rugby", 9],
  ] as const);
  const sizes = Array.from({ length: count }, () => rand.int(165, 199))
    .sort((a, b) => a - b)
    .map((cm) => fr(cm / 100, 2));
  return (
    <>
      <P>
        On donne la taille de {count} joueurs de {sport} en mètre.
      </P>
      <Serie values={sizes} />
      <P>Déterminer la taille médiane de ces joueurs.</P>
    </>
  );
}

/** Série courte de nombres distincts, dans le désordre. */
function serieCourte(rand: Rng) {
  const values = rand.sample(
    Array.from({ length: 50 }, (_, k) => k + 5),
    5,
  );
  return (
    <>
      <P>Déterminer la médiane de la série de nombres :</P>
      <Serie values={values} />
    </>
  );
}

/** Série plus longue, dans le désordre, avec des répétitions possibles. */
function serieLongue(rand: Rng) {
  const count = rand.pick([7, 9]);
  const values = Array.from({ length: count }, () => rand.int(8, 20));
  return (
    <>
      <P>On donne une série de nombres :</P>
      <Serie values={values} />
      <P>Déterminer la médiane de cette série.</P>
    </>
  );
}

export const mediane: Generator = {
  theme: "Médiane",
  generate(rand) {
    const variant = rand.pick([tailles, serieCourte, serieLongue]);
    return <Exercice title={this.theme}>
        {variant(rand)}
        <Reponse />
      </Exercice>;
  },
};
