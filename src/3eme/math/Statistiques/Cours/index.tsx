import { P, S } from "@components/atoms/Texts";
import { Cours } from "@components/doctype/Cours";
import { DotLine } from "zefpdf-lab/ui/Inputs";
import { LI, UL } from "zefpdf-lab/ui/List";
import { PageBreak } from "zefpdf-lab/ui/Pages";
import { H1, H2 } from "zefpdf-lab/ui/Titles";
import { BlankChart, IndicatorTable, ObservationTable } from "../doc";
import "./index.css";

const indicateurs: [string, string][] = [
  ["Minimum", "Le "],
  ["Maximum", "Le "],
  ["Étendue", "L'"],
  ["Moyenne", "La "],
  ["Médiane", "La "],
];

export default function Statistiques() {
  return (
    <Cours title="Statistiques" lang="fr">
      <H1>Définitions</H1>
      <P>
        La <S>statistique</S> est la science de la collecte, la visualisation
        et l'analyse de données. Elle cherche à expliquer et/ou prédire des
        phénomènes en se basant sur des observations réelles.
      </P>

      <P>Exemples d'utilisation des statistiques :</P>
      <UL>
        {Array.from({ length: 4 }, () => (
          <LI>
            <DotLine width="17.5cm" />
          </LI>
        ))}
      </UL>

      <H1>Collecte de données</H1>
      <P>Mesurons les tailles des élèves de la classe :</P>
      <ObservationTable />
      <P>
        Chaque mesure est une <S>observation</S>, l'ensemble des mesures est
        une <S>série statistique</S>.
      </P>

      <H1>Visualisation</H1>
      <P>On peut observer les résultats des mesures dans un graphique :</P>
      <BlankChart />
      <P>
        Ce type de graphique s'appelle un <S>diagramme en barres</S>.
      </P>

      <H1>Indicateurs</H1>
      <P>
        Plutôt que de regarder toute la série statistique, on peut calculer des{" "}
        <S>indicateurs statistiques</S> qui vont décrire nos données.
      </P>
      <IndicatorTable />

      <PageBreak />
      {indicateurs.map(([t, art]) => (
        <>
          <H2>{t}</H2>
          <P>
            {art}
            <S>{t.toLowerCase()}</S> représente :{" "}
            <DotLine count={2} />
          </P>
        </>
      ))}

    </Cours>
  );
}
