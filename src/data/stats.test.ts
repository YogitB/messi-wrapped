import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { photos } from "./images";
import { slides } from "./slides";
import {
  ballonYears,
  categoryWinner,
  collectSourced,
  duels,
  goldenShoeSeasons,
  onzeSeasons,
  stats,
  tally,
  theBestYears,
  worldCups,
} from "./stats";

describe("sourced numbers", () => {
  const numbers = collectSourced(stats);

  it("gives every stat a source, a date, and a finite value", () => {
    expect(numbers.length).toBeGreaterThan(40);
    const ids = new Set<string>();
    for (const stat of numbers) {
      expect(stat.kind).toBe("number");
      expect(Number.isFinite(stat.value)).toBe(true);
      expect(stat.sourceUrl).toMatch(/^https:\/\/.+/);
      expect(stat.sourceName.length).toBeGreaterThan(3);
      expect(stat.asOf).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(ids.has(stat.id)).toBe(false);
      ids.add(stat.id);
    }
  });

  it("keeps the corrected World Cup and Barcelona totals", () => {
    expect(stats.messi.worldCupGoals.value).toBe(21);
    expect(stats.messi.worldCupTitles.value).toBe(1);
    expect(stats.messi.worldCupApps.value).toBe(34);
    expect(stats.messi.ballons.value).toBe(8);
    expect(stats.messi.onze.value).toBe(4);
    expect(stats.messi.barcelonaTrophies.value).toBe(34);
    expect(stats.messi.spanishSuperCups.value).toBe(7);
    expect(stats.messi.seniorTrophies.value).toBe(45);
    expect(stats.ronaldo.careerGoals.value).toBeGreaterThan(stats.messi.careerGoals.value);
    expect(stats.ronaldo.ucl.value).toBe(5);
    expect(stats.messi.ucl.value).toBe(4);
  });

  it("makes the World Cup rows and the trophy arithmetic add up", () => {
    expect(worldCups.reduce((sum, stop) => sum + stop.apps, 0)).toBe(stats.messi.worldCupApps.value);
    expect(worldCups.reduce((sum, stop) => sum + stop.goals, 0)).toBe(stats.messi.worldCupGoals.value);
    const barcelona =
      stats.messi.laLigaTitles.value +
      stats.messi.spanishCups.value +
      stats.messi.ucl.value +
      stats.messi.spanishSuperCups.value +
      stats.messi.uefaSuperCups.value +
      stats.messi.clubWorldCups.value;
    expect(barcelona).toBe(stats.messi.barcelonaTrophies.value);
    const senior =
      stats.messi.barcelonaTrophies.value +
      stats.messi.psgTrophies.value +
      stats.messi.miamiTrophies.value +
      stats.messi.seniorIntlTitles.value;
    expect(senior).toBe(stats.messi.seniorTrophies.value);
    expect(ballonYears).toHaveLength(stats.messi.ballons.value);
    expect(goldenShoeSeasons).toHaveLength(stats.messi.goldenShoes.value);
    expect(onzeSeasons).toHaveLength(stats.messi.onze.value);
    expect(theBestYears).toHaveLength(stats.messi.theBest.value);
  });
});

describe("slide order", () => {
  const ids = slides.map((slide) => slide.id);

  it("builds from the World Cups to the card and the credits", () => {
    const at = (id: string) => ids.indexOf(id);
    expect(ids[0]).toBe("intro");
    expect(new Set(ids).size).toBe(ids.length);
    expect(at("world-cups")).toBeLessThan(at("qatar"));
    expect(at("qatar")).toBeLessThan(at("twenty-six"));
    expect(at("twenty-six")).toBeLessThan(at("ballons"));
    expect(at("ballons")).toBeLessThan(at("barcelona"));
    expect(at("barcelona")).toBeLessThan(at("argentina"));
    expect(at("argentina")).toBeLessThan(at("versus"));
    expect(at("versus")).toBeLessThan(at("h2h-goals"));
    expect(at("h2h-goals")).toBeLessThan(at("h2h-assists"));
    expect(at("h2h-assists")).toBeLessThan(at("h2h-ballons"));
    expect(at("h2h-ballons")).toBeLessThan(at("h2h-world-cups"));
    expect(at("h2h-world-cups")).toBeLessThan(at("h2h-international"));
    expect(at("h2h-international")).toBeLessThan(at("h2h-ucl"));
    expect(at("h2h-ucl")).toBeLessThan(at("h2h-trophies"));
    expect(at("h2h-trophies")).toBeLessThan(at("h2h-hat-tricks"));
    expect(at("h2h-hat-tricks")).toBeLessThan(at("scoreboard"));
    expect(at("scoreboard")).toBeLessThan(at("goat"));
    expect(at("goat")).toBeLessThan(at("credits"));
    expect(ids.at(-1)).toBe("credits");
  });

  it("gives every head-to-head its own slide", () => {
    for (const duel of duels) expect(ids).toContain(duel.id);
  });
});

describe("category winners", () => {
  it("lets Ronaldo keep goals, Champions Leagues, and hat-tricks", () => {
    expect(categoryWinner(stats.messi.careerGoals.value, stats.ronaldo.careerGoals.value)).toBe("ronaldo");
    expect(categoryWinner(stats.messi.ucl.value, stats.ronaldo.ucl.value)).toBe("ronaldo");
    expect(categoryWinner(stats.messi.hatTricks.value, stats.ronaldo.hatTricks.value)).toBe("ronaldo");
    expect(categoryWinner(stats.messi.ballons.value, stats.ronaldo.ballons.value)).toBe("messi");
    expect(categoryWinner(stats.messi.worldCupTitles.value, stats.ronaldo.worldCupTitles.value)).toBe("messi");
    expect(categoryWinner(1, 1)).toBe("level");
  });

  it("tallies five categories to three", () => {
    expect(tally(duels)).toEqual({ messi: 5, ronaldo: 3, level: 0 });
  });

  it("does not hide the assist-ledger caveat", () => {
    const assists = duels.find((duel) => duel.id === "h2h-assists");
    expect(assists?.caveat).toMatch(/Not one ledger/);
  });
});

describe("photographs", () => {
  it("credits a free license and ships the file", () => {
    expect(photos.length).toBeGreaterThan(2);
    for (const photo of photos) {
      expect(photo.author.length).toBeGreaterThan(3);
      expect(photo.license).toMatch(/^CC BY/);
      expect(photo.licenseUrl).toMatch(/^https:\/\/creativecommons.org/);
      expect(photo.sourceUrl).toMatch(/^https:\/\/commons.wikimedia.org/);
      const path = new URL(`../../public/${photo.file}`, import.meta.url);
      expect(existsSync(path)).toBe(true);
    }
  });
});
