import {
    brevetSituation1,
    brevetSituation2,
    brevetSituation3,
    brevetSituation4,
    brevetVerreDoseur
} from "@assets/index";
import { Img } from "@components/atoms/Img";
import { Details, P } from "@components/atoms/Texts";
import { Exercice, type ExerciceProps } from "@components/section/Exercice";
import "@styles/base.css";
import type { VNode } from "preact";
import { Chart, Document, Options, Page } from "zefpdf-lab/ui";
import { LaTeX } from "zefpdf-lab/ui/LaTeX";
import { Flex } from "zefpdf-lab/ui/Layout";
import "./index.css";

const L = ({ tex }: { tex: string }) => <LaTeX tex={tex} />;

/** Série de valeurs espacées sur une ligne. */
const Serie = ({
  values,
  inline,
}: {
  values: (string | number)[];
  inline?: boolean;
}) => (
  <Flex justify="space-evenly" className="my-1" inline={inline}>
    {values.map((v) => (
      <span>{v}</span>
    ))}
  </Flex>
);

const Carrelage = () => (
  <Flex align="center" justify="space-evenly" className="my-1">
    <svg width="5cm" height="2.4cm" viewBox="0 0 100 48">
      <text x="0" y="12" font-size="7">
        Carreau de carrelage :
      </text>
      <rect x="20" y="22" width="14" height="14" fill="none" stroke="black" />
      <text x="37" y="31" font-size="6">
        10 cm
      </text>
      <text x="17" y="45" font-size="6">
        10 cm
      </text>
    </svg>
    <svg width="5cm" height="3cm" viewBox="0 0 100 60">
      <rect x="10" y="5" width="60" height="40" fill="none" stroke="black" />
      <text x="40" y="23" font-size="7" text-anchor="middle">
        Surface à
      </text>
      <text x="40" y="32" font-size="7" text-anchor="middle">
        carreler
      </text>
      <text x="74" y="27" font-size="7">
        80 cm
      </text>
      <text x="40" y="55" font-size="7" text-anchor="middle">
        90 cm
      </text>
    </svg>
  </Flex>
);

const DiagrammeAnimaux = () => (
  <div className="w-2/5 mx-auto">
    <Chart
      width={500}
      height={250}
      className="w-full"
      config={{
        type: "pie",
        data: {
          labels: ["Lycaons", "Guépards", "Crocodiles", "Girafes"],
          datasets: [
            {
              data: [10, 31, 21, 38],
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

const Situations = () => (
  <Flex justify="space-evenly" className="my-1">
    {[
      brevetSituation1,
      brevetSituation2,
      brevetSituation3,
      brevetSituation4,
    ].map((src, k) => (
      <Img src={src} width="3.8cm" align="center">
        Situation {k + 1}
      </Img>
    ))}
  </Flex>
);

type Kind = "qcm" | "direct" | "probleme";
/** Un exercice, son poids (temps / difficulté, de 1 à 4) et son type. */
interface Item {
  weight: number;
  kind: Kind;
  ex: VNode<ExerciceProps>;
}
const q = (weight: number, kind: Kind, ex: VNode<ExerciceProps>): Item => ({
  weight,
  kind,
  ex,
});

const exercices: Item[] = [
  // ——— Sujet 1 ———
  q(
    2,
    "qcm",
    <Exercice title="Puissances">
      <P>
        Écrire l’expression correspondant à <L tex="3 \times 4^5" />.
      </P>
      <Options columns={2}>
        <L tex="3 \times 4 \times 5" />
        <L tex="3 \times 4 \times 4 \times 4 \times 4 \times 4" />
        <L tex="3 \times (4 + 4 + 4 + 4 + 4)" />
        <L tex="3 \times 5 \times 5 \times 5 \times 5" />
      </Options>
    </Exercice>,
  ),
  q(
    2,
    "direct",
    <Exercice title="Notation scientifique">
      <P>Écrire la notation scientifique de 1 200 000.</P>
    </Exercice>,
  ),
  q(
    2,
    "direct",
    <Exercice title="Moyenne">
      <P>
        Écrire le calcul permettant d’obtenir la moyenne des notes suivantes :
      </P>
      <Serie values={[11, 10, 16, 9, 20]} />
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Médiane">
      <P>On donne la taille de 11 joueurs de football en mètre.</P>
      <Serie
        values={[
          "1,72",
          "1,75",
          "1,78",
          "1,84",
          "1,85",
          "1,89",
          "1,89",
          "1,90",
          "1,90",
          "1,92",
          "1,99",
        ]}
      />
      <P>Déterminer la taille médiane de ces joueurs.</P>
    </Exercice>,
  ),
  q(
    1,
    "direct",
    <Exercice title="Fractions">
      <P>Donner le quart de 20.</P>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Vitesse moyenne">
      <P>
        Une voiture parcourt 240 km en 3 heures. Calculer sa vitesse moyenne en
        km/h.
      </P>
    </Exercice>,
  ),
  q(
    4,
    "probleme",
    <Exercice title="Aires">
      <P>
        On dispose de carreaux dont les dimensions sont données ci-dessous.
        Écrire le calcul qui permet de connaître le nombre de carreaux
        nécessaires pour couvrir la surface à carreler ci-dessous :
      </P>
      <Carrelage />
      <Details align="center">Les schémas ne sont pas à l’échelle.</Details>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Conversions">
      <P>
        Dans une pièce de 2,50 m de hauteur, on place une armoire de 170 cm de
        hauteur. Calculer la distance entre le haut de l’armoire et le plafond.
      </P>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Pourcentages">
      <P>
        Le prix d’un article coûtant 20 € augmente de 40 %. Indiquer le calcul
        qui permet de trouver le nouveau prix.
      </P>
    </Exercice>,
  ),
  // ——— Sujet 2 ———
  q(
    2,
    "direct",
    <Exercice title="Diviseurs">
      <P>Recopier les quatre nombres de la liste suivante qui divisent 15.</P>
      <Serie values={[1, 2, 3, 4, 5, 7, 10, 12, 15]} />
    </Exercice>,
  ),
  q(
    1,
    "qcm",
    <Exercice title="Périmètre">
      <P>
        Recopier le calcul qui permet de déterminer le périmètre d’un carré de
        côté 3 cm.
      </P>
      <Options>
        <L tex="3 \times 3" />
        <L tex="4 + 4 + 4" />
        <L tex="3 + 3 + 3 + 3" />
        <L tex="3 \times 2" />
      </Options>
    </Exercice>,
  ),
//   q(
//     1,
//     "direct",
//     <Exercice title="Solides">
//       <Flex align="center" justify="space-between">
//         <P>Donner le nom du solide représenté ci-contre.</P>
//         <Img src={brevetCone} width="2.5cm" />
//       </Flex>
//     </Exercice>,
//   ),
  q(
    2,
    "direct",
    <Exercice title="Pourcentages">
      <P>
        Écrire la fraction <L tex="\dfrac{2}{5}" /> sous forme de pourcentage.
      </P>
    </Exercice>,
  ),
  q(
    2,
    "direct",
    <Exercice title="Durées">
      <P>Exprimer 72 minutes en heure et minute.</P>
    </Exercice>,
  ),
  //   q(
  //     2,
  //     "qcm",
  //     <Exercice title="Proportionnalité">
  //       <P>
  //         Parmi les 4 représentations graphiques ci-dessous, choisir celle qui
  //         représente une situation de proportionnalité.
  //       </P>
  //       <Situations />
  //     </Exercice>,
  //   ),
  q(
    2,
    "direct",
    <Exercice title="Médiane">
      <P>Déterminer la médiane de la série de nombres :</P>
      <Serie values={[19, 15, 8, 22, 12]} />
    </Exercice>,
  ),
//   q(
//     3,
//     "probleme",
//     <Exercice title="Équations">
//       <P>
//         Déterminer la solution de l’équation : <L tex="2x + 3 = 15" />.
//       </P>
//     </Exercice>,
//   ),
  // ——— Sujet 3 ———
  q(
    1,
    "direct",
    <Exercice title="Diagrammes">
      <P>
        Un parc naturel accueille quatre espèces d’animaux. Le diagramme
        ci-dessous représente les effectifs des quatre espèces. Déterminer
        l’espèce la moins nombreuse.
      </P>
      <DiagrammeAnimaux />
    </Exercice>,
  ),
  q(
    1,
    "direct",
    <Exercice title="Calcul littéral">
      <P>
        On considère l’expression <L tex="2x + 3" />. Déterminer la valeur de
        l’expression pour <L tex="x = 4" />.
      </P>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Proportionnalité">
      <P>
        Écrire une méthode permettant de montrer que ce tableau ne traduit pas
        une situation de proportionnalité :
      </P>
      <table className="mx-auto my-1 border-collapse text-center">
        {[
          [4, 6, 8],
          [8, 12, 15],
        ].map((row) => (
          <tr>
            {row.map((v) => (
              <td className="border border-black px-6 py-0.5">{v}</td>
            ))}
          </tr>
        ))}
      </table>
    </Exercice>,
  ),
  q(
    2,
    "direct",
    <Exercice title="Fractions">
      <P>
        On considère le nombre : <L tex="\dfrac{4}{5} \times \dfrac{2}{3}" />.
        Écrire ce nombre sous la forme d’une seule fraction.
      </P>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Médiane">
      <P>On donne une série de nombres :</P>
      <Serie values={[11, 15, 10, 14, 12, 9, 10, 18, 20]} />
      <P>Déterminer la médiane de cette série.</P>
    </Exercice>,
  ),
  q(
    3,
    "probleme",
    <Exercice title="Proportionnalité">
      <P>
        Emma prépare un gâteau au chocolat. Pour 4 personnes, il faut 200 g de
        chocolat. Déterminer la masse de chocolat nécessaire pour la préparation
        du gâteau pour 12 personnes.
      </P>
    </Exercice>,
  ),
  //   q(
  //     3,
  //     "qcm",
  //     <Exercice title="Théorème de Thalès">
  //       <Flex align="center" justify="space-between" gap="5mm">
  //         <P>
  //           Écrire la formule à utiliser pour calculer la longueur DE à l’aide du
  //           théorème de Thalès. Les droites (DE) et (AB) sont parallèles.
  //         </P>
  //         <Img src={brevetThalesDabe} width="3.5cm" />
  //       </Flex>
  //       <Options columns={4}>
  //         <L tex="DE = AB \times \dfrac{CD}{CA}" />
  //         <L tex="DE = CA \times \dfrac{CD}{AB}" />
  //         <L tex="DE = CA \times \dfrac{AB}{CD}" />
  //         <L tex="DE = AB \times \dfrac{CA}{CD}" />
  //       </Options>
  //     </Exercice>,
  //   ),
  // ——— Sujet 4 ———
  q(
    1,
    "direct",
    <Exercice title="Conversions">
      <P>Convertir 32,3 km en mètres.</P>
    </Exercice>,
  ),
  q(
    1,
    "direct",
    <Exercice title="Lecture graphique">
      <Flex align="center" justify="space-between">
        <P>
          Sur le verre doseur ci-contre, quelle graduation correspond à 0,25 L ?
        </P>
        <Img src={brevetVerreDoseur} width="3cm" />
      </Flex>
    </Exercice>,
  ),
  q(
    2,
    "qcm",
    <Exercice title="Notation scientifique">
      <P>
        Parmi les nombres suivants, lequel correspond à l’écriture scientifique
        de 0,00647 ?
      </P>
      <Options>
        <L tex="0{,}647 \times 10^{-2}" />
        <L tex="6{,}47 \times 10^{-2}" />
        <L tex="64{,}7 \times 10^{-3}" />
        <L tex="6{,}47 \times 10^{-3}" />
      </Options>
    </Exercice>,
  ),
  q(
    2,
    "direct",
    <Exercice title="Médiane">
      <P>Voici une série de nombres : <Serie values={[18 , 52 , 6 , 13 , 43]}  inline/>.</P>
      <P>Quelle est la médiane de cette série ?</P>
    </Exercice>,
  ),
  q(
    2,
    "qcm",
    <Exercice title="Probabilités">
      <P>
        Une urne contient 2 boules rouges, 1 boule blanche et 3 boules bleues
        indiscernables au toucher. On tire une boule au hasard. Quelle est la
        probabilité de tirer une boule bleue ?
      </P>
      <Options>
        <L tex="\dfrac{1}{6}" />
        <L tex="\dfrac{2}{6}" />
        <L tex="\dfrac{3}{6}" />
        <L tex="3" />
      </Options>
    </Exercice>,
  ),
//   q(
//     3,
//     "qcm",
//     <Exercice title="Trigonométrie">
//       <Flex align="center" justify="space-between">
//         <P>
//           Dans le triangle ABC rectangle en B ci-contre, le cosinus de l’angle{" "}
//           <L tex="\widehat{BCA}" /> est égal à :
//         </P>
//         <Img src={brevetTriangleAbcCos} width="4cm" />
//       </Flex>
//       <Options>
//         <L tex="\dfrac{AC}{AB}" />
//         <L tex="\dfrac{AB}{AC}" />
//         <L tex="\dfrac{BC}{AC}" />
//         <L tex="\dfrac{AC}{BC}" />
//       </Options>
//     </Exercice>,
//   ),
  q(
    1,
    "qcm",
    <Exercice title="Pourcentages">
      <P>Les 10 % de 80 valent :</P>
      <Options>
        <span>70</span>
        <span>10</span>
        <span>8</span>
        <span>0,8</span>
      </Options>
    </Exercice>,
  ),
  q(
    1,
    "direct",
    <Exercice title="Calcul littéral">
      <P>
        <L tex="A = 4x + 5" />. Calculer <L tex="A" /> pour <L tex="x = 1" />.
      </P>
    </Exercice>,
  ),
];

/** Générateur pseudo-aléatoire (mulberry32) : même graine, même tirage. */
function random(seed: number) {
  let t = seed >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Copie mélangée (Fisher–Yates). */
function shuffle<T>(items: T[], rand: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * Tire au hasard `n` exercices pour chacune des `p` pages, puis les répartit
 * pour que les pages aient une durée / difficulté équivalente. La graine
 * `seed` rend le tirage reproductible : changer la graine donne d'autres
 * sujets.
 * - Un problème (rédaction, plusieurs étapes) par page en priorité.
 * - Chaque type (QCM, problème) est plafonné par page en proportion de sa
 *   part dans la banque d'exercices (pas de page « tout QCM »).
 * - Un même thème évite de revenir deux fois sur une page.
 * - Sur chaque page : questions rapides d'abord, problème en dernier.
 */
function balance(
  items: Item[],
  p: number,
  n: number,
  seed = 1,
): VNode<ExerciceProps>[][] {
  const share = (kind: Kind) =>
    Math.max(
      1,
      Math.ceil(
        (n * items.filter((i) => i.kind == kind).length) / items.length,
      ),
    );
  const quota: Record<Kind, number> = {
    qcm: share("qcm"),
    probleme: share("probleme"),
    direct: n,
  };
  type Sheet = { items: Item[]; weight: number };
  const count = (page: Sheet, kind: Kind) =>
    page.items.filter((i) => i.kind == kind).length;

  /** Place `order` page par page ; renvoie les pages (exercices en trop ignorés). */
  const distribute = (order: Item[]) => {
    const pages: Sheet[] = Array.from({ length: p }, () => ({
      items: [],
      weight: 0,
    }));
    const place = (item: Item) => {
      const room = pages.filter((page) => page.items.length < n);
      const open = room.filter(
        (page) => count(page, item.kind) < quota[item.kind],
      );
      if (!open.length) return false;
      // de préférence une page où ce thème ne figure pas encore
      const fresh = open.filter(
        (page) =>
          !page.items.some((i) => i.ex.props.title == item.ex.props.title),
      );
      const page = (fresh.length ? fresh : open).reduce((a, b) =>
        b.weight < a.weight ||
        (b.weight == a.weight && b.items.length < a.items.length)
          ? b
          : a,
      );
      page.items.push(item);
      page.weight += item.weight;
      return true;
    };
    // un problème par page d'abord, puis tout le reste dans l'ordre donné
    const first = order.filter((i) => i.kind == "probleme").slice(0, p);
    const ordered = [...first, ...order.filter((i) => !first.includes(i))];
    const left = ordered.filter((item) => !place(item));
    return { pages, left };
  };

  // 1. tirage : ordre aléatoire, on garde ce qui trouve sa place
  const drawn = shuffle(items, random(seed));
  const picked = distribute(drawn).pages.flatMap((page) => page.items);
  // 2. équilibrage : les exercices tirés, du plus lourd au plus léger
  //    (tri stable : à poids égal, l'ordre du tirage départage)
  const byWeight = (a: Item, b: Item) => b.weight - a.weight;
  const problemsFirst = [
    ...picked.filter((i) => i.kind == "probleme").sort(byWeight),
  ];
  const { pages, left } = distribute([
    ...problemsFirst.slice(0, p),
    ...[
      ...problemsFirst.slice(p),
      ...picked.filter((i) => i.kind != "probleme"),
    ].sort(byWeight),
  ]);
  // filet de sécurité : un exercice tiré qui n'a plus de place malgré les quotas
  left.forEach((item) => {
    const page = pages
      .filter((pg) => pg.items.length < n)
      .reduce((a, b) => (b.weight < a.weight ? b : a));
    page.items.push(item);
    page.weight += item.weight;
  });

  const rank: Record<Kind, number> = { qcm: 0, direct: 1, probleme: 2 };
  return pages.map((page) =>
    page.items
      .sort((a, b) => rank[a.kind] - rank[b.kind] || a.weight - b.weight)
      .map((i) => i.ex),
  );
}

const pages = balance(exercices, 5, 4, 2026);

export default function () {
  return (
    <Document title="Brevet – Automatismes">
      {/* Un @page nommé par sujet : les marges de page ne voient pas les
          variables CSS posées sur <Page>, donc le texte doit être littéral. */}
      <style
        dangerouslySetInnerHTML={{
          __html: pages
            .map(
              (_, k) =>
                `@page sujet-${k + 1} { size: A4; @top-center { content: "Brevet – Automatismes · Sujet ${k + 1}"; } }`,
            )
            .join("\n"),
        }}
      />
      {pages.map((p, k) => (
        <Page
          page={`sujet-${k + 1}`}
          style={{ counterReset: "exercice-count" }}
        >
          {/* hauteur d'une page ; chaque exercice reçoit une part égale de la
              place restante (espace de réponse sous l'énoncé) */}
          <Flex dir="column" style={{ height: "100vh" }}>
            {p.map((ex) => (
              <div style={{ flex: "1 1 auto" }}>{ex}</div>
            ))}
          </Flex>
        </Page>
      ))}
    </Document>
  );
}
