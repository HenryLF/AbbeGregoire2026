import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Reponse, Serie, type Generator } from "../shared";

/** Écrire le calcul de la moyenne d'une série de notes. */
export const moyenne: Generator = {
  theme: "Moyenne",
  generate(rand) {
    const notes = Array.from({ length: rand.int(4, 6) }, () => rand.int(6, 20));
    return (
      <Exercice title={this.theme}>
        <P>
          Écrire le calcul permettant d’obtenir la moyenne des notes suivantes :
        </P>
        <Serie values={notes} />
        <Reponse />
      </Exercice>
    );
  },
};
