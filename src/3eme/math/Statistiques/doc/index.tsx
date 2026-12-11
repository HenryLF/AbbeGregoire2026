import { Details } from "@components/atoms/Texts";
import { DocSheet } from "@components/doctype/DocSheet";
import "@styles/base.css";
import { Chart, DotLine, Table, TEntry, THeader } from "zefpdf-lab/ui";
export const ObservationTable = () => (
  <div className="w-9/10 mx-auto">
    <Table className="w-full">
      <THeader
        content={["Élève n°", ...Array.from({ length: 11 }, (_, k) => k + 1)]}
      />
      <TEntry
        header="Taille (cm)"
        content={Array.from({ length: 11 }, () => (
          <DotLine width="1.1cm" />
        ))}
      />
    </Table>
    <Details align="right">Tailles des élèves - Série statistique</Details>
  </div>
);

export const BlankChart = () => (
  <div className="w-9/10 mx-auto">
    <Chart
      className="w-full"
      height={400}
      width={800}
      config={{
        type: "bar",
        data: {
          labels: Array.from({ length: 11 }, (_, k) => k + 1),
          datasets: [
            {
              data: Array.from({ length: 11 }, () => 200),
              backgroundColor: "transparent",
            },
          ],
        },
        options: {
          scales: {
            y: {
              min: 120,
              ticks: { stepSize: 5 },
              title: { display: true, text: "Taille (cm)" },
            },
            x: {
              title: { display: true, text: "Élèves" },
            },
          },
          plugins: {
            legend: { display: false },
          },
        },
      }}
    />
    <Details align="right">Tailles des élèves - Graphique en barres</Details>
  </div>
);

export const IndicatorTable = () => (
  <div className="w-9/10 mx-auto">
    <Table className="w-full">
      <THeader
        content={[
          "Indicateur",
          "Minimum",
          "Maximum",
          "Étendue",
          "Moyenne",
          "Médiane",
        ]}
      />
      <TEntry
        header="Valeur"
        content={Array.from({ length: 5 }, () => (
          <DotLine width="2.5cm" />
        ))}
      />
    </Table>
    <Details align="right">
      Tailles des élèves - Indicateurs statistiques
    </Details>
  </div>
);

export default function () {
  return (
    <DocSheet>
      <ObservationTable />
      <BlankChart />
      <IndicatorTable />
    </DocSheet>
  );
}
