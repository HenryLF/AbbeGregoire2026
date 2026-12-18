import { P } from "@components/atoms/Texts";
import { Exercice } from "@components/section/Exercice";
import type { ComponentChildren } from "preact";
import { Flex } from "zefpdf-lab/ui/Layout";
import { Reponse, type Generator } from "../shared";

/** Arêtes cachées, en pointillés. */
const Hidden = ({ children }: { children: ComponentChildren }) => (
  <g stroke-dasharray="3 2.5" stroke-width="1">
    {children}
  </g>
);

/** Solides en perspective cavalière, dans un repère 100 × 100. */
const solides: ComponentChildren[] = [
  // cône
  <>
    <path d="M 20 80 L 50 10 L 80 80 A 30 8 0 0 1 20 80" />
    <Hidden>
      <path d="M 20 80 A 30 8 0 0 1 80 80" />
    </Hidden>
  </>,
  // cylindre
  <>
    <ellipse cx="50" cy="20" rx="28" ry="8" />
    <path d="M 22 20 L 22 82 A 28 8 0 0 0 78 82 L 78 20" />
    <Hidden>
      <path d="M 22 82 A 28 8 0 0 1 78 82" />
    </Hidden>
  </>,
  // pavé droit
  <>
    <path d="M 10 40 H 68 V 85 H 10 Z M 10 40 L 30 22 H 88 L 68 40 M 88 22 V 67 L 68 85" />
    <Hidden>
      <path d="M 30 22 V 67 H 88 M 30 67 L 10 85" />
    </Hidden>
  </>,
  // cube
  <>
    <path d="M 15 35 H 65 V 85 H 15 Z M 15 35 L 35 15 H 85 L 65 35 M 85 15 V 65 L 65 85" />
    <Hidden>
      <path d="M 35 15 V 65 H 85 M 35 65 L 15 85" />
    </Hidden>
  </>,
  // pyramide à base carrée
  <>
    <path d="M 50 10 L 15 80 H 65 L 88 62 L 50 10 L 65 80" />
    <Hidden>
      <path d="M 15 80 L 38 62 H 88 M 38 62 L 50 10" />
    </Hidden>
  </>,
  // boule
  <>
    <circle cx="50" cy="50" r="36" />
    <path d="M 14 50 A 36 10 0 0 0 86 50" />
    <Hidden>
      <path d="M 14 50 A 36 10 0 0 1 86 50" />
    </Hidden>
  </>,
  // prisme droit à base triangulaire
  <>
    <path d="M 15 85 H 60 L 35 40 Z M 60 85 L 85 67 L 60 22 L 35 40" />
    <Hidden>
      <path d="M 15 85 L 40 67 H 85 M 40 67 L 60 22" />
    </Hidden>
  </>,
];

/** Nommer un solide usuel à partir de sa représentation. */
export const solidesGenerator: Generator = {
  theme: "Solides",
  generate(rand) {
    return (
      <Exercice title={this.theme}>
        <Flex align="center" justify="space-between" gap="5mm">
          <div className="grow">
            <P>Donner le nom du solide représenté ci-contre.</P>
            <Reponse />
          </div>
          <svg width="2.6cm" height="2.6cm" viewBox="0 0 100 100" className="shrink-0">
            <g fill="none" stroke="black" stroke-width="1.5" stroke-linejoin="round">
              {rand.pick(solides)}
            </g>
          </svg>
        </Flex>
      </Exercice>
    );
  },
};
