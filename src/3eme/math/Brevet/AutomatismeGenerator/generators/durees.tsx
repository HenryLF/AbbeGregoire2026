import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Reponse, type Generator } from "../shared";

/** Conversion entre minutes et heures-minutes, dans un sens ou dans l'autre. */
export const durees: Generator = {
  theme: "Durées",
  generate(rand) {
    const hours = rand.int(1, 3);
    const minutes = rand.int(1, 59);
    return (
      <Exercice title={this.theme}>
        {rand.pick([true, false]) ? (
          <P>Exprimer {hours * 60 + minutes} minutes en heure et minute.</P>
        ) : (
          <P>
            Exprimer {hours} h {minutes} min en minutes.
          </P>
        )}
        <Reponse />
      </Exercice>
    );
  },
};
