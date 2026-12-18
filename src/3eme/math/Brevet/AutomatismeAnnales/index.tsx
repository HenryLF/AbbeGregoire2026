import {
  brevetCone,
  brevetScratchCalcul,
  brevetScratchPolygone,
  brevetSituation1,
  brevetSituation2,
  brevetSituation3,
  brevetSituation4,
  brevetThalesDabe,
  brevetTriangleAbcCos,
  brevetVerreDoseur,
} from "@assets/index";
import { Img } from "@components/atoms/Img";
import { Details, P, S } from "@components/atoms/Texts";
import { Exercice, type ExerciceProps } from "@components/section/Exercice";
import "@styles/base.css";
import type { VNode } from "preact";
import { Chart } from "zefpdf-lab/ui/Chart";
import { Document } from "zefpdf-lab/ui/Document";
import { DotLine, Options } from "zefpdf-lab/ui/Inputs";
import { LaTeX } from "zefpdf-lab/ui/LaTeX";
import { Flex } from "zefpdf-lab/ui/Layout";
import { PageBreak } from "zefpdf-lab/ui/Pages";
import { H1 } from "zefpdf-lab/ui/Titles";

const L = ({ tex }: { tex: string }) => <LaTeX tex={tex} />;

/** Lignes pointillées pour répondre sous l'énoncé. */
const Reponse = ({ lines = 1 }: { lines?: number }) => (
  <DotLine count={lines} lineStyle="dotted" />
);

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

/** Grille A–J × 1–12, le vélo en A7 tourné vers la droite. */
const GrilleVelo = () => {
  const columns = "ABCDEFGHIJ".split("");
  const rows = Array.from({ length: 12 }, (_, k) => k + 1);
  const w = 10;
  const h = 8;
  // coin haut-gauche de la case A7
  const x = w;
  const y = 7 * h;
  return (
    <svg
      width="7.4cm"
      height="7cm"
      viewBox={`-1 -1 ${11 * w + 2} ${13 * h + 2}`}
      className="shrink-0"
    >
      <g stroke="black" stroke-width="0.4">
        {Array.from({ length: 12 }, (_, k) => (
          <line x1={k * w} x2={k * w} y1="0" y2={13 * h} />
        ))}
        {Array.from({ length: 14 }, (_, k) => (
          <line y1={k * h} y2={k * h} x1="0" x2={11 * w} />
        ))}
      </g>
      <g
        font-size="4.5"
        font-weight="bold"
        font-style="italic"
        text-anchor="middle"
      >
        {columns.map((c, k) => (
          <text x={(k + 1.5) * w} y={h * 0.7}>
            {c}
          </text>
        ))}
        {rows.map((r) => (
          <text x={w / 2} y={(r + 0.7) * h}>
            {r}
          </text>
        ))}
      </g>
      {/* vélo : deux roues, cadre, guidon, selle */}
      <g fill="none" stroke="black" stroke-width="0.35" stroke-linejoin="round">
        <circle cx={x + 2.8} cy={y + 3.6} r="1.4" />
        <circle cx={x + 7.2} cy={y + 3.6} r="1.4" />
        <path
          d={`M ${x + 2.8} ${y + 3.6} L ${x + 4.2} ${y + 1.7} L ${x + 6.4} ${y + 1.7} L ${x + 5} ${y + 3.6} Z
              M ${x + 4.2} ${y + 1.7} L ${x + 3.9} ${y + 1.1} M ${x + 3.4} ${y + 1.1} L ${x + 4.5} ${y + 1.1}
              M ${x + 7.2} ${y + 3.6} L ${x + 6.2} ${y + 1} L ${x + 7} ${y + 0.9}
              M ${x + 5} ${y + 3.6} L ${x + 4.2} ${y + 1.7}`}
        />
      </g>
      {/* sens de déplacement initial */}
      <line
        x1={x + 2.5}
        x2={x + 6}
        y1={y + 6.4}
        y2={y + 6.4}
        stroke="black"
        stroke-width="0.4"
      />
      <path d={`M ${x + 7.5} ${y + 6.4} l -1.8 -0.9 v 1.8 Z`} />
    </svg>
  );
};

/** Triangle ABC rectangle en A, angle en C de 45°. */
const TriangleAngles = () => (
  <svg width="3.4cm" height="3.2cm" viewBox="0 0 100 94" className="shrink-0">
    <path
      d="M 18 78 L 18 12 L 84 78 Z"
      fill="#eeeeee"
      stroke="black"
      stroke-width="1"
      stroke-linejoin="round"
    />
    {/* angle droit en A, arc en C */}
    <path d="M 18 70 h 8 v 8" fill="none" stroke="black" stroke-width="0.8" />
    <path
      d="M 18 24 A 12 12 0 0 0 26.5 20.5"
      fill="none"
      stroke="black"
      stroke-width="0.8"
    />
    <g font-size="8">
      <text x="21" y="37">
        45°
      </text>
      <text x="28" y="68">
        90°
      </text>
      <text x="16" y="8" text-anchor="middle">
        C
      </text>
      <text x="8" y="84" text-anchor="middle">
        A
      </text>
      <text x="92" y="84" text-anchor="middle">
        B
      </text>
    </g>
  </svg>
);

/** Polygone régulier à `sides` côtés, un côté horizontal en bas. */
const Polygone = ({ sides, label }: { sides: number; label: string }) => {
  const points = Array.from({ length: sides }, (_, k) => {
    const a = Math.PI / 2 + Math.PI / sides + (2 * Math.PI * k) / sides;
    return `${50 + 40 * Math.cos(a)},${44 + 40 * Math.sin(a)}`;
  });
  return (
    <svg width="2.3cm" height="2.5cm" viewBox="0 0 100 108">
      <polygon
        points={points.join(" ")}
        fill="none"
        stroke="black"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <text x="50" y="103" font-size="11" text-anchor="middle">
        {label}
      </text>
    </svg>
  );
};

/** Un sujet d'annales : sa référence officielle et ses questions, dans l'ordre. */
interface Sujet {
  /** Code du sujet, en pied de page du document source (`sources/S<n>_*.pdf`). */
  code: string;
  exercices: VNode<ExerciceProps>[];
}

const sujets: Sujet[] = [
  // ——— Sujet 1 ———
  {
    code: "26PROMATAG1",
    exercices: [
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
      <Exercice title="Notation scientifique">
        <P>Écrire la notation scientifique de 1 200 000.</P>
        <Reponse />
      </Exercice>,
      <Exercice title="Moyenne">
        <P>
          Écrire le calcul permettant d’obtenir la moyenne des notes suivantes :
        </P>
        <Serie values={[11, 10, 16, 9, 20]} />
        <Reponse />
      </Exercice>,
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
        <Reponse />
      </Exercice>,
      <Exercice title="Fractions">
        <P>Donner le quart de 20.</P>
        <Reponse />
      </Exercice>,
      <Exercice title="Vitesse moyenne">
        <P>
          Une voiture parcourt 240 km en 3 heures. Calculer sa vitesse moyenne
          en km/h.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Aires">
        <P>
          On dispose de carreaux dont les dimensions sont données ci-dessous.
          Écrire le calcul qui permet de connaître le nombre de carreaux
          nécessaires pour couvrir la surface à carreler ci-dessous :
        </P>
        <Carrelage />
        <Details align="center">Les schémas ne sont pas à l’échelle.</Details>
        <Reponse />
      </Exercice>,
      <Exercice title="Conversions">
        <P>
          Dans une pièce de 2,50 m de hauteur, on place une armoire de 170 cm de
          hauteur. Calculer la distance entre le haut de l’armoire et le
          plafond.
        </P>
        <Reponse lines={2} />
      </Exercice>,
      <Exercice title="Pourcentages">
        <P>
          Le prix d’un article coûtant 20 € augmente de 40 %. Indiquer le calcul
          qui permet de trouver le nouveau prix.
        </P>
        <Reponse />
      </Exercice>,
    ],
  },
  // ——— Sujet 2 ———
  {
    code: "26PROMATME2",
    exercices: [
      <Exercice title="Diviseurs">
        <P>Recopier les quatre nombres de la liste suivante qui divisent 15.</P>
        <Serie values={[1, 2, 3, 4, 5, 7, 10, 12, 15]} />
        <Reponse />
      </Exercice>,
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
      <Exercice title="Solides">
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>Donner le nom du solide représenté ci-contre.</P>
            <Reponse />
          </div>
          <Img src={brevetCone} width="2.2cm" />
        </Flex>
      </Exercice>,
      <Exercice title="Pourcentages">
        <P>
          Écrire la fraction <L tex="\dfrac{2}{5}" /> sous forme de pourcentage.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Durées">
        <P>Exprimer 72 minutes en heure et minute.</P>
        <Reponse />
      </Exercice>,
      <Exercice title="Proportionnalité">
        <P>
          Parmi les 4 représentations graphiques ci-dessous, choisir celle qui
          représente une situation de proportionnalité.
        </P>
        <Situations />
        <Reponse />
      </Exercice>,
      <Exercice title="Médiane">
        <P>Déterminer la médiane de la série de nombres :</P>
        <Serie values={[19, 15, 8, 22, 12]} />
        <Reponse />
      </Exercice>,
      <Exercice title="Équations">
        <P>
          Déterminer la solution de l’équation : <L tex="2x + 3 = 15" />.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Algorithmique">
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>
              Le vélo part de la case de coordonnées A7. La flèche située sous
              le vélo indique le sens de déplacement initial. On applique le
              programme de déplacement ci-dessous.
            </P>
            <ul className="my-1 ml-8 list-disc font-bold">
              <li>Avancer de 5 cases</li>
              <li>
                Répéter 2 fois
                <div className="ml-2 border-l border-dotted border-black pl-4">
                  <div>Tourner de 90° vers la gauche</div>
                  <div>Avancer de 2 cases</div>
                </div>
              </li>
            </ul>
            <P>Indiquer les coordonnées de la case d’arrivée.</P>
            <Reponse />
          </div>
          <GrilleVelo />
        </Flex>
      </Exercice>,
    ],
  },
  // ——— Sujet 3 ———
  {
    code: "26PROMATMEAG3",
    exercices: [
      <Exercice title="Diagrammes">
        <P>
          Un parc naturel accueille quatre espèces d’animaux. Le diagramme
          ci-dessous représente les effectifs des quatre espèces. Déterminer
          l’espèce la moins nombreuse.
        </P>
        <DiagrammeAnimaux />
        <Reponse />
      </Exercice>,
      <Exercice title="Calcul littéral">
        <P>
          On considère l’expression <L tex="2x + 3" />. Déterminer la valeur de
          l’expression pour <L tex="x = 4" />.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Angles">
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>
              Déterminer la mesure de l’angle <L tex="\widehat{ABC}" />.
            </P>
            <Reponse />
          </div>
          <TriangleAngles />
        </Flex>
      </Exercice>,
      <Exercice title="Algorithmique">
        <P>
          Donner le numéro de la figure que permet de tracer le script
          ci-dessous.
        </P>
        <Flex align="center" justify="space-evenly" className="my-1">
          <Img src={brevetScratchPolygone} width="4.2cm" />
          {[5, 6, 4, 7].map((sides, k) => (
            <Polygone sides={sides} label={`Figure ${k + 1}`} />
          ))}
        </Flex>
        <Reponse />
      </Exercice>,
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
        <Reponse lines={2} />
      </Exercice>,
      <Exercice title="Fractions">
        <P>
          On considère le nombre : <L tex="\dfrac{4}{5} \times \dfrac{2}{3}" />.
          Écrire ce nombre sous la forme d’une seule fraction.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Médiane">
        <P>On donne une série de nombres :</P>
        <Serie values={[11, 15, 10, 14, 12, 9, 10, 18, 20]} />
        <P>Déterminer la médiane de cette série.</P>
        <Reponse />
      </Exercice>,
      <Exercice title="Proportionnalité">
        <P>
          Emma prépare un gâteau au chocolat. Pour 4 personnes, il faut 200 g de
          chocolat. Déterminer la masse de chocolat nécessaire pour la
          préparation du gâteau pour 12 personnes.
        </P>
        <Reponse lines={2} />
      </Exercice>,
      <Exercice title="Théorème de Thalès">
        <Flex align="center" justify="space-between" gap="5mm">
          <P>
            Écrire la formule à utiliser pour calculer la longueur DE à l’aide
            du théorème de Thalès. Les droites (DE) et (AB) sont parallèles.
          </P>
          <Img src={brevetThalesDabe} width="3.5cm" />
        </Flex>
        <Options columns={4}>
          <L tex="DE = AB \times \dfrac{CD}{CA}" />
          <L tex="DE = CA \times \dfrac{CD}{AB}" />
          <L tex="DE = CA \times \dfrac{AB}{CD}" />
          <L tex="DE = AB \times \dfrac{CA}{CD}" />
        </Options>
      </Exercice>,
    ],
  },
  // ——— Sujet 4 ———
  {
    code: "26PROMATPO1",
    exercices: [
      <Exercice title="Conversions">
        <P>Convertir 32,3 km en mètres.</P>
        <Reponse />
      </Exercice>,
      <Exercice title="Lecture graphique">
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>
              Sur le verre doseur ci-contre, quelle graduation correspond à 0,25
              L ?
            </P>
            <Reponse />
          </div>
          <Img src={brevetVerreDoseur} width="3cm" />
        </Flex>
      </Exercice>,
      <Exercice title="Notation scientifique">
        <P>
          Parmi les nombres suivants, lequel correspond à l’écriture
          scientifique de 0,00647 ?
        </P>
        <Options>
          <L tex="0{,}647 \times 10^{-2}" />
          <L tex="6{,}47 \times 10^{-2}" />
          <L tex="64{,}7 \times 10^{-3}" />
          <L tex="6{,}47 \times 10^{-3}" />
        </Options>
      </Exercice>,
      <Exercice title="Médiane">
        <P>
          Voici une série de nombres :{" "}
          <Serie values={[18, 52, 6, 13, 43]} inline />.
        </P>
        <P>Quelle est la médiane de cette série ?</P>
        <Reponse />
      </Exercice>,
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
      <Exercice title="Trigonométrie">
        <Flex align="center" justify="space-between" gap="5mm">
          <P>
            Dans le triangle ABC rectangle en B ci-contre, le cosinus de l’angle{" "}
            <L tex="\widehat{BCA}" /> est égal à :
          </P>
          <Img src={brevetTriangleAbcCos} width="4cm" />
        </Flex>
        <Options>
          <L tex="\dfrac{AC}{AB}" />
          <L tex="\dfrac{AB}{AC}" />
          <L tex="\dfrac{BC}{AC}" />
          <L tex="\dfrac{AC}{BC}" />
        </Options>
      </Exercice>,
      <Exercice title="Pourcentages">
        <P>Les 10 % de 80 valent :</P>
        <Options>
          <span>70</span>
          <span>10</span>
          <span>8</span>
          <span>0,8</span>
        </Options>
      </Exercice>,
      <Exercice title="Calcul littéral">
        <P>
          <L tex="A = 4x + 5" />. Calculer <L tex="A" /> pour <L tex="x = 1" />.
        </P>
        <Reponse />
      </Exercice>,
      <Exercice title="Algorithmique">
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>On considère le programme de calcul ci-contre.</P>
            <P>
              Quel est le résultat de ce script si on choisit le nombre 4 au
              départ ?
            </P>
            <Reponse />
          </div>
          <Img src={brevetScratchCalcul} width="5.5cm" />
        </Flex>
      </Exercice>,
    ],
  },
];

/** `true` : chaque sujet commence sur une nouvelle page ; `false` : à la suite. */
const sujetParPage = false;

export default function () {
  return (
    <Document title="Brevet – Automatismes · Annales">
      {sujets.map(({ code, exercices }, k) => (
        <>
          {k > 0 && sujetParPage && <PageBreak />}
          {/* la numérotation des exercices repart à 1 à chaque sujet */}
          <section style={{ counterReset: "exercice-count" }}>
            <H1 marker="" style={{ breakAfter: "avoid" }}>
              Sujet {k + 1}{" "}
              <S color="grey" size="10px">
                ({code})
              </S>
            </H1>
            {exercices.map((ex) => (
              <div className="break-inside-avoid">{ex}</div>
            ))}
          </section>
        </>
      ))}
    </Document>
  );
}
