import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import { Chart } from "zefpdf-lab/ui/Chart";
import type { Rng } from "../random";
import { Reponse, type Generator } from "../shared";

/** Diagramme circulaire en niveaux de gris, légende à droite. */
const Camembert = ({
  labels,
  data,
}: {
  labels: string[];
  data: number[];
}) => (
  <div className="w-1/3 mx-auto">
    <Chart
      width={500}
      height={250}
      className="w-full"
      config={{
        type: "pie",
        data: {
          labels,
          datasets: [
            {
              data,
              backgroundColor: ["#000000", "#f2f2f2", "#bbbbbb", "#777777"],
              borderColor: "#000000",
              borderWidth: 1,
            },
          ],
        },
        options: {
          animation: false,
          plugins: {
            legend: { position: "right", labels: { font: { size: 18 } } },
          },
        },
      }}
    />
  </div>
);

/** Quatre effectifs de somme 100, écartés d'au moins 6 pour être lisibles. */
function effectifs(rand: Rng): number[] {
  for (;;) {
    const cuts = rand
      .sample(
        Array.from({ length: 99 }, (_, k) => k + 1),
        3,
      )
      .sort((a, b) => a - b);
    const parts = [0, ...cuts].map((c, k) => (cuts[k] ?? 100) - c);
    const sorted = [...parts].sort((a, b) => a - b);
    if (sorted[0]! >= 8 && sorted.every((v, k) => !k || v - sorted[k - 1]! >= 6))
      return parts;
  }
}

/** Lire sur un diagramme circulaire la catégorie la plus / la moins représentée. */
export const diagrammes: Generator = {
  theme: "Diagrammes",
  generate(rand) {
    const context = rand.pick([
      {
        intro: "Un parc naturel accueille quatre espèces d’animaux.",
        what: "les effectifs des quatre espèces",
        ask: ["l’espèce la moins nombreuse", "l’espèce la plus nombreuse"],
        labels: ["Lycaons", "Guépards", "Crocodiles", "Girafes", "Zèbres", "Lions"],
      },
      {
        intro: "Les élèves d’un collège pratiquent chacun un sport parmi quatre.",
        what: "la répartition des élèves selon leur sport",
        ask: ["le sport le moins pratiqué", "le sport le plus pratiqué"],
        labels: ["Football", "Natation", "Judo", "Handball", "Tennis", "Danse"],
      },
      {
        intro: "Un verger est planté de quatre sortes d’arbres fruitiers.",
        what: "la répartition des arbres du verger",
        ask: ["la sorte d’arbre la moins représentée", "la sorte d’arbre la plus représentée"],
        labels: ["Pommiers", "Poiriers", "Cerisiers", "Pruniers", "Abricotiers"],
      },
    ]);
    return (
      <Exercice title={this.theme}>
        <P>
          {context.intro} Le diagramme ci-dessous représente {context.what}.
          Déterminer {rand.pick(context.ask)}.
        </P>
        <Camembert labels={rand.sample(context.labels, 4)} data={effectifs(rand)} />
        <Reponse />
      </Exercice>
    );
  },
};
