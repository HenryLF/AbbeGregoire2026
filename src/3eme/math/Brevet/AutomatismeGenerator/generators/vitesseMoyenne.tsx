import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Reponse, type Generator } from "../shared";

/** Vitesse moyenne à partir d'une distance et d'une durée en heures entières. */
export const vitesseMoyenne: Generator = {
  theme: "Vitesse moyenne",
  generate(rand) {
    // [mobile, vitesse plausible en km/h]
    const [mobile, speed] = rand.pick([
      ["Une voiture", rand.int(50, 110, 10)],
      ["Un train", rand.int(120, 300, 20)],
      ["Un cycliste", rand.int(15, 30, 5)],
      ["Un randonneur", rand.int(3, 6)],
      ["Un camion", rand.int(60, 90, 10)],
    ] as const);
    const hours = rand.int(2, 5);
    return (
      <Exercice title={this.theme}>
        <P>
          {mobile} parcourt {speed * hours} km en {hours} heures. Calculer sa
          vitesse moyenne en km/h.
        </P>
        <Reponse />
      </Exercice>
    );
  },
};
