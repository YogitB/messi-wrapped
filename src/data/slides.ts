/**
 * Story order. The test checks that this sequence builds:
 * World Cups, then the 2022 win, then the Ballon d'Ors, then the
 * head-to-head, then the GOAT card, then the credits.
 */
import { duels } from "./stats";

export interface Slide {
  id: string;
  duration: number;
  theme: string;
  label: string;
}

const story: Slide[] = [
  { id: "intro", duration: 9000, theme: "theme-intro", label: "Title" },
  { id: "resume", duration: 10000, theme: "theme-gold", label: "The short version" },
  { id: "world-cups", duration: 13000, theme: "theme-sky", label: "Six World Cups" },
  { id: "twenty-fourteen", duration: 10000, theme: "theme-silver", label: "2014" },
  { id: "qatar", duration: 12000, theme: "theme-champion", label: "2022" },
  { id: "twenty-six", duration: 13000, theme: "theme-bitter", label: "2026" },
  { id: "ballons", duration: 12000, theme: "theme-gold", label: "Ballon d'Or" },
  { id: "individual", duration: 12000, theme: "theme-night", label: "Individual awards" },
  { id: "barcelona", duration: 12000, theme: "theme-barca", label: "Barcelona" },
  { id: "ninety-one", duration: 11000, theme: "theme-heat", label: "91 goals" },
  { id: "records", duration: 12000, theme: "theme-barca", label: "Barcelona records" },
  { id: "argentina", duration: 12000, theme: "theme-albi", label: "Argentina" },
  { id: "clubs", duration: 13000, theme: "theme-miami", label: "PSG and Miami" },
  { id: "timeline", duration: 14000, theme: "theme-night", label: "Timeline" },
  { id: "cabinet", duration: 12000, theme: "theme-gold", label: "Trophy cabinet" },
  { id: "versus", duration: 8000, theme: "theme-split", label: "Messi vs Ronaldo" },
];

const duelsSlides: Slide[] = duels.map((duel) => ({
  id: duel.id,
  duration: 11000,
  theme: "theme-duel",
  label: duel.label,
}));

const ending: Slide[] = [
  { id: "scoreboard", duration: 11000, theme: "theme-gold", label: "Category winners" },
  { id: "goat", duration: 18000, theme: "theme-intro", label: "GOAT card" },
  { id: "credits", duration: 20000, theme: "theme-night", label: "Sources" },
];

export const slides: Slide[] = [...story, ...duelsSlides, ...ending];

export type SlideId = (typeof slides)[number]["id"];
