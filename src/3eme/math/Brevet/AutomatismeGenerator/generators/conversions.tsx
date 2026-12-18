import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import type { Rng } from "../random";
import { fr, Reponse, type Generator } from "../shared";

/** Problème : deux longueurs dans des unités différentes à soustraire. */
function armoire(rand: Rng) {
  const room = rand.int(240, 280, 10);
  const [object, size] = rand.pick([
    ["une armoire", rand.int(160, 220, 5)],
    ["une bibliothèque", rand.int(180, 230, 5)],
    ["un réfrigérateur", rand.int(150, 200, 5)],
  ] as const);
  return (
    <>
      <P>
        Dans une pièce de {fr(room / 100, 2)} m de hauteur, on place {object} de{" "}
        {size} cm de hauteur. Calculer la distance entre le haut de{" "}
        {object.replace(/^une? /, (m) => (m == "un " ? "ce " : "cette "))} et le
        plafond.
      </P>
      <Reponse lines={2} />
    </>
  );
}

/** Conversion directe d'un nombre décimal vers une unité plus petite. */
function directe(rand: Rng) {
  const [from, to] = rand.pick([
    ["km", "mètres"],
    ["m", "centimètres"],
    ["cm", "millimètres"],
    ["kg", "grammes"],
    ["L", "centilitres"],
    ["L", "millilitres"],
  ] as const);
  // un chiffre après la virgule, non nul
  const value = (rand.int(1, 99) * 10 + rand.int(1, 9)) / 10;
  return (
    <>
      <P>
        Convertir {fr(value, 1)} {from} en {to}.
      </P>
      <Reponse />
    </>
  );
}

export const conversions: Generator = {
  theme: "Conversions",
  generate(rand) {
    const variant = rand.pick([armoire, directe]);
    return <Exercice title={this.theme}>{variant(rand)}</Exercice>;
  },
};
