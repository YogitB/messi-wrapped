/**
 * Every number on the site lives in this file.
 *
 * Checklist audit (Yogit's draft list, verified December 2026):
 *
 * Kept, after a source check:
 * - 2022 World Cup champion; 2014 runner-up; Golden Ball in 2014 and 2022,
 *   still the only player with two.
 * - Two goals in the 2022 final, and a goal in the group, round of 16,
 *   quarterfinal, semifinal, and final.
 * - Scored in five different World Cups (2006, 2014, 2018, 2022, 2026).
 *   He did not score in 2010.
 * - 34 World Cup appearances. The draft flagged this as suspicious. FIFA and
 *   Wikipedia both give the split 3+5+7+4+7+8, so it stays.
 * - 8 Ballon d'Or awards: 2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023.
 *   Harry Kane won the 2026 award. Messi finished 5th. The record is still 8.
 * - The Best FIFA Men's Player in 2019, 2022, and 2023.
 * - Two Laureus Sportsman of the Year awards (2020, 2023).
 * - Six European Golden Shoes.
 * - Four Onze d'Or awards. The draft doubted the 4. Wikipedia lists the
 *   seasons: 2009, 2010–11, 2011–12, 2017–18.
 * - Golden Boy 2005.
 * - Barcelona: 10 league titles, 4 Champions Leagues, 7 Spanish Cups,
 *   3 UEFA Super Cups, 3 Club World Cups.
 * - 672 Barcelona goals, 778 Barcelona appearances, 50 league goals in
 *   2011–12, 73 goals that club season, 91 goals in calendar 2012
 *   (club and country), 474 Spanish-league goals, 26 Clásico goals.
 * - Argentina: 2022 World Cup, Copa América 2021 and 2024, Finalissima 2022,
 *   2008 Olympic gold, 2005 under-20 World Cup. 126 goals, 208 caps.
 *   He retired from the national team in October 2026.
 * - Inter Miami: 2023 Leagues Cup, 2024 Supporters' Shield, 2025 MLS Cup,
 *   MLS MVP in 2024 and 2025, 2025 Golden Boot.
 * - 2026 Campeones Cup is real. He played and scored in the win over Cruz Azul.
 * - PSG: league titles in 2021–22 and 2022–23, 2022 French Super Cup.
 *
 * Corrected:
 * - World Cup goals are 21, not 13. Thirteen was the total before 2026
 *   (1+4+1+7). He added 8 in 2026. He is second, behind Kylian Mbappé on 22.
 * - World Cup titles: 1. The 2026 tournament ended in a final loss to Spain.
 *   He also has the 2014 final loss. Three finals, one win.
 * - Spanish Super Cups he played in: 7, and 34 Barcelona trophies.
 *   The club, FIFA, and messi.com also count the 2005 Super Cup (8 and 35).
 *   He was not in the matchday squad, so this site does not count it.
 * - Senior team trophies: 45 on Wikipedia's list. Adding the under-20 World
 *   Cup and the Olympic gold makes 47. The range people quote (45 to 49)
 *   is this counting argument, not a hidden trophy.
 *
 * Dropped:
 * - "Fifth Champions League-era major individual peak." It is not a record.
 * - A 2026 MLS Cup. Columbus eliminated Inter Miami in the first round.
 * - A 2026 MLS MVP. He was still described as the favorite when the season
 *   ended, and no award announcement was confirmed by 13 December 2026.
 *
 * Added because the sources support it:
 * - 2026 MLS Golden Boot (ESPN: 26 goals). He already had the 2025 boot.
 * - World Cup records from 2026: 23 match wins, 12 assists, 3,064 minutes,
 *   Silver Ball, Silver Boot.
 */

export interface Source {
  sourceName: string;
  sourceUrl: string;
  asOf: string;
}

export interface SourcedNumber {
  kind: "number";
  id: string;
  value: number;
  asOf: string;
  sourceName: string;
  sourceUrl: string;
  note?: string;
}

const ACH: Source = {
  sourceName: "Wikipedia, List of career achievements by Lionel Messi",
  sourceUrl:
    "https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi",
  asOf: "2026-12-10",
};

const BIO: Source = {
  sourceName: "Wikipedia, Lionel Messi",
  sourceUrl: "https://en.wikipedia.org/wiki/Lionel_Messi",
  asOf: "2026-12-09",
};

const INTL: Source = {
  sourceName: "Wikipedia, List of international goals scored by Lionel Messi",
  sourceUrl:
    "https://en.wikipedia.org/wiki/List_of_international_goals_scored_by_Lionel_Messi",
  asOf: "2026-11-18",
};

const FIFA: Source = {
  sourceName: "FIFA, Lionel Messi's World Cup records",
  sourceUrl:
    "https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/lionel-messi-argentina-stats-records",
  asOf: "2026-08-31",
};

export const roundSource: Source = {
  sourceName: "Wikipedia, Argentina at the FIFA World Cup",
  sourceUrl: "https://en.wikipedia.org/wiki/Argentina_at_the_FIFA_World_Cup",
  asOf: "2026-10-07",
};

export const ballonSource: Source = {
  sourceName: "Wikipedia, Ballon d'Or",
  sourceUrl: "https://en.wikipedia.org/wiki/Ballon_d%27Or",
  asOf: "2026-12-07",
};

const BALLON_2026: Source = {
  sourceName: "Wikipedia, 2026 Ballon d'Or",
  sourceUrl: "https://en.wikipedia.org/wiki/2026_Ballon_d%27Or",
  asOf: "2026-12-07",
};

const HAT: Source = {
  sourceName: "Wikipedia, List of footballers who achieved hat-trick records",
  sourceUrl:
    "https://en.wikipedia.org/wiki/List_of_footballers_who_achieved_hat-trick_records",
  asOf: "2026-11-30",
};

const RON: Source = {
  sourceName: "Wikipedia, List of career achievements by Cristiano Ronaldo",
  sourceUrl:
    "https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo",
  asOf: "2026-12-08",
};

const RON_BIO: Source = {
  sourceName: "Wikipedia, Cristiano Ronaldo",
  sourceUrl: "https://en.wikipedia.org/wiki/Cristiano_Ronaldo",
  asOf: "2026-12-09",
};

const ESPN_EXIT: Source = {
  sourceName: "ESPN, Columbus eliminates Inter Miami from the 2026 playoffs",
  sourceUrl:
    "https://www.espn.com/soccer/story/_/id/50617897/columbus-eliminates-inter-miami-messi-mls-playoffs",
  asOf: "2026-11-28",
};

const MLS: Source = {
  sourceName: "MLS Soccer, Messi nominated for the 2026 Ballon d'Or",
  sourceUrl:
    "https://www.mlssoccer.com/news/lionel-messi-nominated-ballon-dor-2026-inter-miami-argentina",
  asOf: "2026-09-08",
};

const OPTA: Source = {
  sourceName: "World Soccer Talk, citing Opta",
  sourceUrl:
    "https://worldsoccertalk.com/news/cristiano-ronaldo-faces-unusual-2026-stat-as-one-part-of-his-game-suddenly-dries-up-despite-his-incredible-career-record/",
  asOf: "2026-11-03",
};

function num(
  id: string,
  value: number,
  source: Source,
  note?: string,
): SourcedNumber {
  return {
    kind: "number",
    id,
    value,
    asOf: source.asOf,
    sourceName: source.sourceName,
    sourceUrl: source.sourceUrl,
    note,
  };
}

export const stats = {
  messi: {
    careerGoals: num(
      "messi-career-goals",
      937,
      ACH,
      "English Wikipedia's official club-and-country total. The Spanish-language records annex, through the 28 Nov 2026 match, counts 936 because it leaves out the Campeones Cup goal. His last match of 2026 was 27 Nov, so this was still current on 13 Dec 2026.",
    ),
    careerAssists: num(
      "messi-career-assists",
      428,
      ACH,
      "Wikipedia calls this the record for official recorded assists. Assist definitions differ by provider. See the Ronaldo assist note before comparing the two bars.",
    ),
    ballons: num("messi-ballons", 8, ACH),
    ballonPlace2026: num(
      "messi-ballon-2026-place",
      5,
      BALLON_2026,
      "Harry Kane won the 2026 Ballon d'Or. Messi finished fifth on 612 points. The record of eight was unchanged.",
    ),
    theBest: num(
      "messi-the-best",
      3,
      ACH,
      "The Best FIFA Men's Player, the award under that name: 2019, 2022, 2023. Older FIFA world-player awards bring the combined FIFA count to eight. Those are not extra Ballon d'Or trophies.",
    ),
    goldenShoes: num("messi-golden-shoes", 6, ACH),
    laureus: num("messi-laureus", 2, ACH),
    onze: num(
      "messi-onze",
      4,
      ACH,
      "Onze d'Or seasons: 2009, 2010–11, 2011–12, 2017–18. Wikipedia lists four as the record.",
    ),
    pichichi: num("messi-pichichi", 8, ACH),
    goldenBoyYear: num("messi-golden-boy-year", 2005, ACH),
    worldCupTitles: num("messi-wc-titles", 1, ACH),
    worldCupGoals: num(
      "messi-wc-goals",
      21,
      ACH,
      "One in 2006, none in 2010, four in 2014, one in 2018, seven in 2022, eight in 2026. The pre-2026 total of 13 is out of date.",
    ),
    worldCupApps: num(
      "messi-wc-apps",
      34,
      ACH,
      "3 in 2006, 5 in 2010, 7 in 2014, 4 in 2018, 7 in 2022, 8 in 2026. FIFA's August 2026 records article gives the same total of 34.",
    ),
    worldCupWins: num("messi-wc-match-wins", 23, FIFA),
    worldCupAssists: num("messi-wc-assists", 12, ACH),
    worldCupMinutes: num("messi-wc-minutes", 3064, FIFA),
    worldCupFinals: num("messi-wc-finals", 3, ACH),
    worldCupTournaments: num(
      "messi-wc-tournaments",
      6,
      FIFA,
      "Six editions, a mark he shares with Cristiano Ronaldo.",
    ),
    worldCupFinalGoals: num(
      "messi-wc-final-goals-2022",
      2,
      INTL,
      "Goals 97 and 98 on the international list, both against France in the 2022 final. The scores after each goal were 1–0 and 3–2.",
    ),
    goldenBalls: num(
      "messi-golden-balls",
      2,
      ACH,
      "2014 and 2022. Wikipedia: the only player to win the World Cup Golden Ball twice. In 2026 he won the Silver Ball, not a third Golden Ball.",
    ),
    worldCupsScoredIn: num(
      "messi-wc-scored-in",
      5,
      INTL,
      "2006, 2014, 2018, 2022, and 2026. Not 2010.",
    ),
    barcelonaTrophies: num(
      "messi-barcelona-trophies",
      34,
      BIO,
      "10 league titles, 7 Spanish Cups, 7 Spanish Super Cups he played in, 4 Champions Leagues, 3 UEFA Super Cups, 3 Club World Cups. Barcelona, FIFA, and messi.com also count the 2005 Spanish Super Cup, which would make 35. He did not play in either leg. This site follows Wikipedia and leaves it out.",
    ),
    laLigaTitles: num("messi-laliga-titles", 10, ACH),
    spanishCups: num("messi-spanish-cups", 7, ACH),
    spanishSuperCups: num(
      "messi-spanish-super-cups",
      7,
      ACH,
      "Played: 2006, 2009, 2010, 2011, 2013, 2016, 2018. The 2005 win is the disputed extra.",
    ),
    ucl: num("messi-ucl", 4, ACH),
    uefaSuperCups: num("messi-uefa-super", 3, ACH),
    clubWorldCups: num("messi-club-world-cups", 3, ACH),
    barcelonaGoals: num("messi-barcelona-goals", 672, ACH),
    barcelonaApps: num("messi-barcelona-apps", 778, ACH),
    laLigaGoals: num("messi-laliga-goals", 474, ACH),
    clasicoGoals: num(
      "messi-clasico-goals",
      26,
      ACH,
      "Wikipedia's line is the Barcelona record: most goals in the Clásico for Barcelona. He left in 2021, so the club number has not moved.",
    ),
    uclGoals: num("messi-ucl-goals", 129, ACH),
    europeGoals: num("messi-europe-goals", 704, ACH),
    topFiveLeagueGoals: num("messi-top-five-league-goals", 496, ACH),
    seasonGoals: num(
      "messi-2011-12-goals",
      73,
      BIO,
      "2011–12, all club competitions: 50 in the league, 3 in the Spanish Cup, 14 in the Champions League, 6 in other matches, 60 games. Wikipedia's season table and the biography agree on 73.",
    ),
    leagueSeasonGoals: num("messi-2011-12-league-goals", 50, BIO),
    calendarGoals: num(
      "messi-2012-calendar-goals",
      91,
      BIO,
      "Calendar year 2012, all competitions for Barcelona and Argentina. Not a club-only figure. His club-only calendar record that year is 79, also listed by Wikipedia.",
    ),
    clubCalendarGoals: num("messi-2012-club-calendar-goals", 79, ACH),
    intlGoals: num("messi-intl-goals", 126, BIO),
    caps: num("messi-caps", 208, BIO),
    intlAssists: num("messi-intl-assists", 67, ACH),
    seniorIntlTitles: num(
      "messi-senior-intl",
      4,
      ACH,
      "World Cup 2022, Copa América 2021, Copa América 2024, Finalissima 2022. The 2005 under-20 World Cup and the 2008 Olympic gold are real and are not in this senior count.",
    ),
    seniorTrophies: num(
      "messi-senior-trophies",
      45,
      ACH,
      "Wikipedia's senior team-trophy list, including the 2026 Campeones Cup and excluding youth honors, friendlies, the 2005 Spanish Super Cup he did not play, and the MLS Eastern Conference trophy. Adding the two youth honors makes 47. Published counts from 45 to 49 are this argument.",
    ),
    trophiesWithYouth: num("messi-trophies-with-youth", 47, ACH),
    copaAmerica: num("messi-copa-america", 2, ACH),
    psgLeagues: num("messi-psg-leagues", 2, ACH),
    psgTrophies: num(
      "messi-psg-trophies",
      3,
      ACH,
      "Two league titles, 2021–22 and 2022–23, plus the 2022 French Super Cup.",
    ),
    miamiTrophies: num(
      "messi-miami-trophies",
      4,
      ACH,
      "2023 Leagues Cup, 2024 Supporters' Shield, 2025 MLS Cup, 2026 Campeones Cup.",
    ),
    psgGoals: num("messi-psg-goals", 32, ACH),
    hatTricks: num(
      "messi-hat-tricks",
      62,
      HAT,
      "Wikipedia's active-player table, matching the numbered list on the achievements page through the 29 Aug 2026 hat-trick against CF Montréal. No later hat-trick through the end of his 2026 season.",
    ),
    laLigaHatTricks: num("messi-laliga-hat-tricks", 36, ACH),
    uclHatTricks: num("messi-ucl-hat-tricks", 8, ACH),
    mlsGoals2025: num(
      "messi-mls-goals-2025",
      29,
      MLS,
      "Regular-season goals in the 2025 Golden Boot season, with 19 assists in 28 games.",
    ),
    mlsGoals2026: num(
      "messi-mls-goals-2026",
      26,
      ESPN_EXIT,
      "ESPN's season total when it reported that he won the 2026 MLS Golden Boot again. He was then shut out across the two first-round playoff games.",
    ),
    mlsAssists2026: num("messi-mls-assists-2026", 17, ESPN_EXIT),
  },
  ronaldo: {
    careerGoals: num(
      "ronaldo-career-goals",
      989,
      RON,
      "Wikipedia's achievement list totals 988 senior goals, and the club table is current through the match played 8 Dec 2026 (842 club goals + 146 international goals). BBC Sport recorded another league goal on 12 Dec 2026 against Al Shabab (https://www.bbc.com/sport/football/live/ck1wr4xv4yjdt). 988 + 1 = 989. No other goal between those dates showed up in these sources.",
    ),
    careerAssists: num(
      "ronaldo-career-assists",
      261,
      OPTA,
      "Opta's final-pass count, as cited by World Soccer Talk on 3 Nov 2026. It is not the same ledger as Wikipedia's 428 for Messi. The same reporting put broader Ronaldo counts near 290 and a stricter Messi count near 409. He also assisted Samú Costa on 12 Dec 2026, which may not be inside the 261. He leads neither ledger.",
    ),
    ballons: num("ronaldo-ballons", 5, RON),
    worldCupTitles: num("ronaldo-wc-titles", 0, RON_BIO),
    ucl: num("ronaldo-ucl", 5, RON_BIO),
    uclGoals: num("ronaldo-ucl-goals", 140, RON),
    seniorIntlTitles: num(
      "ronaldo-senior-intl",
      3,
      RON_BIO,
      "Euro 2016, Nations League 2018–19, Nations League 2024–25. He retired from Portugal in November 2026.",
    ),
    seniorTrophies: num(
      "ronaldo-senior-trophies",
      35,
      RON,
      "Wikipedia's senior total: five Champions Leagues, the Euro, two Nations Leagues, the 2025–26 Saudi league, the 2023 Arab Club Champions Cup, and the domestic honors. Friendly cups are not included. Same idea of list as Messi's 45.",
    ),
    hatTricks: num(
      "ronaldo-hat-tricks",
      67,
      HAT,
      "Wikipedia's active-player table. The rivalry page lists the 67th on 29 Oct 2026 against Al-Kholood. The 12 Dec 2026 goal was not a hat-trick.",
    ),
    intlGoals: num("ronaldo-intl-goals", 146, RON),
    caps: num("ronaldo-caps", 234, RON),
  },
  mbappe: {
    worldCupGoals: num(
      "mbappe-wc-goals",
      22,
      FIFA,
      "Messi passed Miroslav Klose during the 2026 tournament and reached 21. Mbappé scored twice in the third-place game and finished on 22.",
    ),
  },
};

export interface WorldCupStop {
  year: number;
  host: string;
  round: string;
  apps: number;
  goals: number;
  note: string;
}

/** Appearance split and goal split are the sourced totals above, broken out. */
export const worldCups: WorldCupStop[] = [
  {
    year: 2006,
    host: "Germany",
    round: "Quarterfinals",
    apps: 3,
    goals: 1,
    note: "A teenager off the bench. One goal.",
  },
  {
    year: 2010,
    host: "South Africa",
    round: "Quarterfinals",
    apps: 5,
    goals: 0,
    note: "The World Cup he did not score in.",
  },
  {
    year: 2014,
    host: "Brazil",
    round: "Runner-up",
    apps: 7,
    goals: 4,
    note: "Lost the final. Won the Golden Ball.",
  },
  {
    year: 2018,
    host: "Russia",
    round: "Round of 16",
    apps: 4,
    goals: 1,
    note: "Out against France.",
  },
  {
    year: 2022,
    host: "Qatar",
    round: "Champion",
    apps: 7,
    goals: 7,
    note: "Two goals in the final. Golden Ball again.",
  },
  {
    year: 2026,
    host: "United States, Mexico, and Canada",
    round: "Runner-up",
    apps: 8,
    goals: 8,
    note: "Lost the final to Spain. Silver Ball, Silver Boot.",
  },
];

export const ballonYears = [
  2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023,
];

export const goldenShoeSeasons = [
  "2009–10",
  "2011–12",
  "2012–13",
  "2016–17",
  "2017–18",
  "2018–19",
];

export const onzeSeasons = ["2009", "2010–11", "2011–12", "2017–18"];

export const theBestYears = [2019, 2022, 2023];

export const laureusYears = [2020, 2023];

export const messiIntlTitles = [
  "2022 World Cup",
  "2021 Copa América",
  "2024 Copa América",
  "2022 Finalissima",
];

export const ronaldoIntlTitles = [
  "2016 European Championship",
  "2018–19 Nations League",
  "2024–25 Nations League",
];

export const messiYouthHonors = [
  "2005 under-20 World Cup",
  "2008 Olympic gold",
];

export interface TimelineItem {
  year: string;
  text: string;
}

export const timeline: TimelineItem[] = [
  { year: "2004", text: "First-team debut for Barcelona, 16 October." },
  { year: "2005", text: "Under-20 World Cup, and the Golden Boy award." },
  { year: "2006", text: "First Champions League. First World Cup." },
  { year: "2008", text: "Olympic gold with Argentina." },
  { year: "2009", text: "First Ballon d'Or, at the end of the six-trophy year." },
  { year: "2012", text: "91 goals in the calendar year. The record." },
  { year: "2014", text: "World Cup final. Golden Ball. No trophy." },
  { year: "2015", text: "Champions League again. Barcelona's second treble." },
  { year: "2021", text: "Copa América at last. Then he leaves Barcelona." },
  { year: "2022", text: "World Cup champion. Two goals in the final." },
  { year: "2023", text: "Inter Miami's first trophy. Eighth Ballon d'Or." },
  { year: "2024", text: "Copa América again. Supporters' Shield. League MVP." },
  { year: "2025", text: "MLS Cup, MVP again, and the Golden Boot." },
  {
    year: "2026",
    text: "World Cup final, then the records. Campeones Cup. Another Golden Boot. A first-round playoff exit. He says goodbye to Argentina in October.",
  },
];

export const closingLine =
  "World Cup, 8 Ballon d'Ors, 4 Champions Leagues, 6 Golden Shoes. Very few athletes in any sport have a résumé like that.";

export interface Duel {
  id: string;
  label: string;
  messi: SourcedNumber;
  ronaldo: SourcedNumber;
  /** Shown under the bars. Required when the two sources do not use one ledger. */
  caveat?: string;
  line: string;
}

export const duels: Duel[] = [
  {
    id: "h2h-goals",
    label: "Career goals",
    messi: stats.messi.careerGoals,
    ronaldo: stats.ronaldo.careerGoals,
    line: "He still has the goals. Annoying, and true.",
    caveat:
      "Messi is Wikipedia's total through 10 Dec 2026. Ronaldo is Wikipedia's 988 through 8 Dec, plus the goal BBC Sport recorded on 12 Dec.",
  },
  {
    id: "h2h-assists",
    label: "Career assists",
    messi: stats.messi.careerAssists,
    ronaldo: stats.ronaldo.careerAssists,
    line: "This is the category. The ledgers disagree on the size of the lead, not on who has it.",
    caveat:
      "Not one ledger. Wikipedia's official-recorded total for Messi is 428. Opta had Ronaldo at 261 in November 2026. Broader counts put Ronaldo nearer 290, and a stricter count puts Messi nearer 409. He leads either way. Ronaldo also assisted a goal on 12 December, after that Opta snapshot.",
  },
  {
    id: "h2h-ballons",
    label: "Ballon d'Or awards",
    messi: stats.messi.ballons,
    ronaldo: stats.ronaldo.ballons,
    line: "Eight to five. The 2026 award went to Harry Kane. The record did not move.",
  },
  {
    id: "h2h-world-cups",
    label: "World Cups",
    messi: stats.messi.worldCupTitles,
    ronaldo: stats.ronaldo.worldCupTitles,
    line: "One star. Spain won the 2026 final. Portugal did not.",
  },
  {
    id: "h2h-international",
    label: "Senior international titles",
    messi: stats.messi.seniorIntlTitles,
    ronaldo: stats.ronaldo.seniorIntlTitles,
    line: "Four to three. The Olympic gold and the under-20 World Cup are real, and they are not in this bar.",
  },
  {
    id: "h2h-ucl",
    label: "Champions Leagues",
    messi: stats.messi.ucl,
    ronaldo: stats.ronaldo.ucl,
    line: "Five to four. He can have this one. He also has the Champions League goal record, 140 to 129.",
  },
  {
    id: "h2h-trophies",
    label: "Senior team trophies",
    messi: stats.messi.seniorTrophies,
    ronaldo: stats.ronaldo.seniorTrophies,
    line: "Forty-five to thirty-five, on Wikipedia's senior lists. Friendlies are out of both.",
    caveat:
      "Messi's 45 leaves out the 2005 Spanish Super Cup he did not play. Counting it, or the youth honors, is how other sites land on 46 to 49.",
  },
  {
    id: "h2h-hat-tricks",
    label: "Hat-tricks",
    messi: stats.messi.hatTricks,
    ronaldo: stats.ronaldo.hatTricks,
    line: "Sixty-seven to sixty-two. More hat-tricks for him. Messi still has the Spanish-league record, 36, and a Guinness mark of 8 in the Champions League.",
  },
];

export type Winner = "messi" | "ronaldo" | "level";

export function categoryWinner(messi: number, ronaldo: number): Winner {
  if (messi > ronaldo) return "messi";
  if (ronaldo > messi) return "ronaldo";
  return "level";
}

export function tally(rows: Duel[]): { messi: number; ronaldo: number; level: number } {
  return rows.reduce(
    (acc, row) => {
      acc[categoryWinner(row.messi.value, row.ronaldo.value)] += 1;
      return acc;
    },
    { messi: 0, ronaldo: 0, level: 0 },
  );
}

/** Walk every sourced number, including those nested on the duel rows. */
export function collectSourced(node: unknown, out: SourcedNumber[] = []): SourcedNumber[] {
  if (!node || typeof node !== "object") return out;
  if (
    "kind" in node &&
    (node as { kind?: string }).kind === "number" &&
    "value" in node
  ) {
    out.push(node as SourcedNumber);
    return out;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectSourced(item, out);
    return out;
  }
  for (const value of Object.values(node as Record<string, unknown>)) {
    collectSourced(value, out);
  }
  return out;
}
