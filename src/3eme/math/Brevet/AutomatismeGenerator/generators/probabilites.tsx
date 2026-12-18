import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { L, type Generator } from "../shared";

/** QCM : probabilité de tirer une couleur dans une urne de trois couleurs. */
export const probabilites: Generator = {
  theme: "Probabilités",
  generate(rand) {
    const colors = rand.sample(
      [
        ["rouge", "rouges"],
        ["blanche", "blanches"],
        ["bleue", "bleues"],
        ["verte", "vertes"],
        ["noire", "noires"],
        ["jaune", "jaunes"],
      ] as const,
      3,
    );
    // effectifs distincts : chaque couleur donne une réponse différente
    const counts = rand.sample([1, 2, 3, 4, 5], 3);
    const total = counts.reduce((a, b) => a + b);
    const asked = rand.int(0, 2);
    const describe = (k: number) =>
      `${counts[k]} boule${counts[k]! > 1 ? "s" : ""} ${colors[k]![counts[k]! > 1 ? 1 : 0]}`;
    const options = rand.shuffle([
      ...counts.map((c) => `\\dfrac{${c}}{${total}}`),
      `${counts[asked]}`,
    ]);
    return (
      <Exercice title={this.theme}>
        <P>
          Une urne contient {describe(0)}, {describe(1)} et {describe(2)}{" "}
          indiscernables au toucher. On tire une boule au hasard. Quelle est la
          probabilité de tirer une boule {colors[asked]![0]} ?
        </P>
        <Options>
          {options.map((tex) => (
            <L tex={tex} />
          ))}
        </Options>
      </Exercice>
    );
  },
};
