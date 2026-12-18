import type { Generator } from "../shared";
import { aires } from "./aires";
import { calculLitteral } from "./calculLitteral";
import { conversions } from "./conversions";
import { diagrammes } from "./diagrammes";
import { diviseurs } from "./diviseurs";
import { durees } from "./durees";
import { fractions } from "./fractions";
import { lectureGraphique } from "./lectureGraphique";
import { mediane } from "./mediane";
import { moyenne } from "./moyenne";
import { notationScientifique } from "./notationScientifique";
import { perimetre } from "./perimetre";
import { pourcentages } from "./pourcentages";
import { probabilites } from "./probabilites";
import { proportionnalite } from "./proportionnalite";
import { puissances } from "./puissances";
import { vitesseMoyenne } from "./vitesseMoyenne";

/** Tous les types d'exercices disponibles : un générateur par thème. */
export const generators: Generator[] = [
  puissances,
  notationScientifique,
  moyenne,
  mediane,
  fractions,
  vitesseMoyenne,
  aires,
  conversions,
  pourcentages,
  diviseurs,
  perimetre,
  durees,
  diagrammes,
  calculLitteral,
  proportionnalite,
  lectureGraphique,
  probabilites,
];
