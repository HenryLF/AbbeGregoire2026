import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { L, repeat, type Generator } from "../shared";

/** QCM : calcul du périmètre d'un carré. */
export const perimetre: Generator = {
  theme: "Périmètre",
  generate(rand) {
    const side = rand.pick([3, 5, 6, 7]);
    const unit = rand.pick(["cm", "m", "dm"]);
    const options = rand.shuffle([
      `${side} \\times ${side}`,
      repeat(4, side, "+"),
      repeat(side, 4, "+"),
      `${side} \\times 2`,
    ]);
    return (
      <Exercice title={this.theme}>
        <P>
          Recopier le calcul qui permet de déterminer le périmètre d’un carré
          de côté {side} {unit}.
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
