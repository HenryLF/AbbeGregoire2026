import { probabilityCandiesBag } from "@assets/index";
import { Img } from "@components/atoms/Img";
import { Details, It, P } from "@components/atoms/Texts";
import { Activites } from "@components/doctype/Activites";
import { Exercice, SubQuestion } from "@components/section/Exercice";
import { DotLine, LaTeX, LI, UL } from "zefpdf-lab/ui";
import { Table, TEntry, THeader } from "zefpdf-lab/ui/Table";

export default function () {
  return (
    <Activites title="Activités bonus : Noël">
      <Img src={probabilityCandiesBag} className={"float-right w-[2.5cm]"} />
      <Exercice title="Remise en jambe">
        <P>
          Un sachet contient 2 bonbons à la menthe, 3 à l'orange et 5 au citron.
          On tire un bonbon au hasard (tous les bonbons ont la même chance
          d'être tirés).
        </P>
        <LI>
          Calcule la probabilité de tirer un bonbon à la menthe{" "}
          <LaTeX tex="P(M)" />, à l'orange <LaTeX tex="P(O)" /> puis au citron{" "}
          <LaTeX tex="P(C)" />.
        </LI>
        <DotLine count={6} />
        <LI>
          Quelle est la probabilité de tirer un bonbon qui n'est pas au citron ?{" "}
          <Details inline>
            On pourra commencer par décrire cet évenement en terme de{" "}
            <LaTeX tex="M" /> , <LaTeX tex="O" /> et <LaTeX tex="C" />.
          </Details>
        </LI>
        <DotLine count={6} />
      </Exercice>

      <Exercice title="Maison de retraite">
        <P>
          <It>
            Les probabilités seront données sous forme de fraction irréductible.
          </It>
        </P>
        <P>
          L'animatrice d'une maison de retraite propose deux sorties aux 80
          résidents : la visite d'une fromagerie et la visite d'un musée. Sur
          les 80 résidents :
          <UL className={"inline-block! align-top"}>
            <LI className={"not-italic!"}>
              30 résidents se sont inscrits à la visite de la fromagerie,
            </LI>
            <LI className={"not-italic!"}>
              25 résidents se sont inscrits à la visite du musée,
            </LI>
            <LI className={"not-italic!"}>
              20 résidents se sont inscrits aux deux visites.
            </LI>
          </UL>
        </P>
        <LI>
          Compléter le tableau d'effectifs ci-dessous. Aucune justification
          n'est exigée.
        </LI>
        <Table className="w-full my-2" cellPadding="2.5mm">
          <THeader
            content={[
              "",
              "Inscrits à la visite de la fromagerie",
              "Non inscrits à la visite de la fromagerie",
              "Total",
            ]}
          />
          <TEntry
            header="Inscrits à la visite du musée"
            content={["", "", ""]}
          />
          <TEntry
            header="Non inscrits à la visite du musée"
            content={["", "", ""]}
          />
          <TEntry header="Total" content={[30, "", 80]} />
        </Table>
        <SubQuestion
          mainLI={
            <>
              On choisit un résident au hasard.
              <UL className={"inline-block align-top"}>
                <LI>
                  On note <LaTeX tex="F" /> l'évènement : « le résident est
                  inscrit à la visite de la fromagerie ».
                </LI>
                <LI>
                  On note <LaTeX tex="M" /> l'évènement : « le résident est
                  inscrit à la visite du musée ».
                </LI>
              </UL>
            </>
          }
        >
          <LI>
            Déterminer les probabilités <LaTeX tex="P(F)" /> et{" "}
            <LaTeX tex="P(M)" />.
          </LI>
          <DotLine count={4} />
          <LI>
            Définir par une phrase l'évènement <LaTeX tex="F \cap M" /> et
            calculer la probabilité de cet évènement.
          </LI>
          <DotLine count={5} />
          <LI>
            Calculer la probabilité que le résident choisi au hasard soit
            inscrit à la visite de la fromagerie ou à la visite du musée.
          </LI>
          <DotLine count={5} />
        </SubQuestion>
        <LI>
          Déterminer <LaTeX tex="P_F(M)" />. Interpréter le résultat dans le
          contexte de l'exercice.
        </LI>
        <DotLine count={6} />
        <SubQuestion>
          <LI>
            Montrer que si un résident n'est pas inscrit à la visite du musée,
            alors il y a plus de 8 chances sur 10 pour qu'il ne soit pas inscrit
            à la visite de la fromagerie.
          </LI>
          <DotLine count={6} />
          <LI>
            L'animatrice affirme que si un résident n'est pas inscrit à une des
            visites, il y a une forte probabilité qu'il ne soit pas inscrit à
            l'autre.
            <br />
            Cette affirmation est-elle correcte ? Justifier la réponse.
          </LI>
          <DotLine count={6} />
        </SubQuestion>
      </Exercice>
    </Activites>
  );
}
