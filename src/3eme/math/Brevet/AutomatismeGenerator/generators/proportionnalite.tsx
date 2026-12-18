import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import type { Rng } from "../random";
import { Reponse, type Generator } from "../shared";

/** Tableau presque proportionnel : une seule valeur s'écarte du coefficient. */
function tableau(rand: Rng) {
  const top = rand
    .sample([2, 3, 4, 5, 6, 7, 8, 9, 10], 3)
    .sort((a, b) => a - b);
  const k = rand.int(2, 4);
  const wrong = rand.int(0, 2);
  const shift = rand.pick([-1, 1]);
  const bottom = top.map((v, i) => v * k + (i == wrong ? shift : 0));
  return (
    <>
      <P>
        Écrire une méthode permettant de montrer que ce tableau ne traduit pas
        une situation de proportionnalité :
      </P>
      <table className="mx-auto my-1 border-collapse text-center">
        {[top, bottom].map((row) => (
          <tr>
            {row.map((v) => (
              <td className="border border-black px-6 py-0.5">{v}</td>
            ))}
          </tr>
        ))}
      </table>
    </>
  );
}

/** Problème : adapter une quantité d'ingrédient à un nombre de personnes. */
function recette(rand: Rng) {
  const name = rand.pick(["Emma", "Lucas", "Inès", "Noé", "Jade", "Hugo"]);
  const [dish, ingredient] = rand.pick([
    ["un gâteau au chocolat", "de chocolat"],
    ["des crêpes", "de farine"],
    ["une tarte aux pommes", "de pommes"],
    ["un gâteau au yaourt", "de sucre"],
    ["un gratin", "de pommes de terre"],
  ] as const);
  const people = rand.pick([2, 4, 6]);
  const mass = rand.int(100, 400, 50);
  const target = people * rand.int(2, 4);
  return (
    <P>
      {name} prépare {dish}. Pour {people} personnes, il faut {mass} g{" "}
      {ingredient}. Déterminer la masse {ingredient} nécessaire pour{" "}
      {target} personnes.
    </P>
  );
}

export const proportionnalite: Generator = {
  theme: "Proportionnalité",
  generate(rand) {
    const variant = rand.pick([tableau, recette]);
    return <Exercice title={this.theme}>
        {variant(rand)}
        <Reponse lines={2} />
      </Exercice>;
  },
};
