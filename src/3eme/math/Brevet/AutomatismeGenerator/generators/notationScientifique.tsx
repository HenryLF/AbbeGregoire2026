import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Options } from "zefpdf-lab/ui/Inputs";
import { fr, L, Reponse, type Generator } from "../shared";
import type { Rng } from "../random";

/** Écrire un grand nombre entier en notation scientifique. */
function grandNombre(rand: Rng) {
  const mantissa = rand.pick([12, 15, 24, 35, 47, 68, 125, 302, 4, 7]);
  const value = mantissa * 10 ** rand.int(4, 6);
  return (
    <>
      <P>Écrire la notation scientifique de {fr(value)}.</P>
      <Reponse />
    </>
  );
}

/** QCM : reconnaître l'écriture scientifique d'un petit nombre décimal. */
function petitNombre(rand: Rng) {
  // chiffres c1 c2 c3, le dernier non nul : 0,00647 = 6,47 × 10⁻³
  const digits = rand.int(11, 99) * 10 + rand.int(1, 9);
  const e = rand.int(2, 4);
  const decimal = `0,${"0".repeat(e - 1)}${digits}`;
  const options = rand.shuffle([
    `${(digits / 1000).toFixed(3)} \\times 10^{-${e - 1}}`,
    `${(digits / 100).toFixed(2)} \\times 10^{-${e - 1}}`,
    `${(digits / 10).toFixed(1)} \\times 10^{-${e}}`,
    `${(digits / 100).toFixed(2)} \\times 10^{-${e}}`,
  ]);
  return (
    <>
      <P>
        Parmi les nombres suivants, lequel correspond à l’écriture scientifique
        de {decimal} ?
      </P>
      <Options>
        {options.map((tex) => (
          <L tex={tex} />
        ))}
      </Options>
    </>
  );
}

export const notationScientifique: Generator = {
  theme: "Notation scientifique",
  generate(rand) {
    const variant = rand.pick([grandNombre, petitNombre]);
    return <Exercice title={this.theme}>{variant(rand)}</Exercice>;
  },
};
