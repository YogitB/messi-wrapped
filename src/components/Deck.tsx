import { memo, type ReactNode } from "react";
import { photos } from "../data/images";
import type { SlideId } from "../data/slides";
import { slides } from "../data/slides";
import {
  ballonYears,
  closingLine,
  ballonSource,
  collectSourced,
  duels,
  roundSource,
  goldenShoeSeasons,
  laureusYears,
  messiIntlTitles,
  messiYouthHonors,
  onzeSeasons,
  stats,
  tally,
  theBestYears,
  timeline,
  worldCups,
} from "../data/stats";
import { downloadGoatCard } from "../lib/goatCard";
import { CountUp } from "./CountUp";
import { DuelView } from "./DuelView";
import { JerseyMark, TrophyMark } from "./Marks";
import { PhotoEdit } from "./PhotoEdit";

const views: Record<string, () => ReactNode> = {
  intro: () => (
    <div className="layout-split">
      <div className="stack">
        <p className="kicker">2004 to 2026</p>
        <h1 className="display">
          Messi
          <span className="sticker">Wrapped</span>
        </h1>
        <p className="lede">
          Twenty-two years, the number 10, and a trophy case that would not close.
        </p>
        <p className="byline">A story project by Yogit Bharane</p>
        <p className="hint">Tap the right side. Arrow keys work too. Hold to pause.</p>
      </div>
      <PhotoEdit id="qatar" treatment="glitch" />
    </div>
  ),

  resume: () => (
    <div className="stack">
      <p className="kicker">The short version</p>
      <h2 className="display tight">{closingLine}</h2>
      <div className="chip-row">
        <span className="sticker">World Cup</span>
        <span className="sticker tilt-2">{stats.messi.ballons.value} Ballon d&apos;Ors</span>
        <span className="sticker tilt-3">{stats.messi.ucl.value} Champions Leagues</span>
        <span className="sticker">{stats.messi.goldenShoes.value} Golden Shoes</span>
      </div>
    </div>
  ),

  "world-cups": () => (
    <div className="stack">
      <p className="kicker">Every tournament he played</p>
      <h2 className="display">
        <CountUp value={stats.messi.worldCupTournaments.value} /> World Cups
      </h2>
      <p className="lede">A record he shares. One of them he won.</p>
      <ol className="wc-list">
        {worldCups.map((stop) => (
          <li key={stop.year}>
            <strong>{stop.year}</strong>
            <span>{stop.host}</span>
            <em>{stop.round}</em>
            <small>
              {stop.goals} {stop.goals === 1 ? "goal" : "goals"} · {stop.apps}{" "}
              {stop.apps === 1 ? "game" : "games"}
            </small>
          </li>
        ))}
      </ol>
    </div>
  ),

  "twenty-fourteen": () => (
    <div className="stack">
        <p className="kicker">Brazil, 2014</p>
        <h2 className="display">The final he lost</h2>
        <p className="lede">
          Runner-up. Golden Ball, the first of two. Argentina had the captain. Germany had the trophy.
        </p>
        <p className="stat-inline">
          <CountUp value={worldCups[2].goals} /> goals in <CountUp value={worldCups[2].apps} /> games
        </p>
        <TrophyMark />
    </div>
  ),

  qatar: () => (
    <div className="layout-split">
      <div className="stack">
        <p className="kicker">Qatar, 2022</p>
        <h2 className="display">
          Champion <TrophyMark />
        </h2>
        <p className="lede">
          <CountUp value={stats.messi.worldCupFinalGoals.value} /> goals in the final against France.
          A goal in the group, the round of 16, the quarterfinal, the semifinal, and the final.
          The only player to do that in one World Cup.
        </p>
        <p className="lede">
          Second Golden Ball. Still the only player with two.
        </p>
      </div>
      <PhotoEdit id="qatar" treatment="duotone" />
    </div>
  ),

  "twenty-six": () => (
    <div className="stack">
      <p className="kicker">2026 · runner-up</p>
      <h2 className="display">So close, then the record book</h2>
      <p className="lede">
        Spain won the final. Messi did not get a second star. He did get the Silver Ball,
        a second Silver Boot, and the all-time marks.
      </p>
      <div className="stat-grid">
        <Stat value={stats.messi.worldCupGoals.value} label="World Cup goals" />
        <Stat value={stats.mbappe.worldCupGoals.value} label="Mbappé, the record" />
        <Stat value={stats.messi.worldCupApps.value} label="Appearances" />
        <Stat value={stats.messi.worldCupWins.value} label="Match wins" />
        <Stat value={stats.messi.worldCupAssists.value} label="Assists" />
        <Stat value={stats.messi.worldCupMinutes.value} label="Minutes" />
      </div>
      <p className="note">
        He led the goal chart during the tournament, then Mbappé passed him in the third-place
        game. {stats.messi.worldCupGoals.value} is second. It is not the record.
      </p>
    </div>
  ),

  ballons: () => (
    <div className="stack">
      <p className="kicker">Ballon d&apos;Or</p>
      <h2 className="display">
        <CountUp value={stats.messi.ballons.value} />
      </h2>
      <p className="lede">The most ever. The years:</p>
      <div className="chip-row">
        {ballonYears.map((year) => (
          <span className="year-chip" key={year}>
            {year}
          </span>
        ))}
      </div>
      <p className="note">
        In 2026 he finished {stats.messi.ballonPlace2026.value}th. Harry Kane won it.
        Eight is still the record.
      </p>
    </div>
  ),

  individual: () => (
    <div className="stack">
      <p className="kicker">The rest of the shelf</p>
      <h2 className="display">Not only the golden ball</h2>
      <ul className="plain">
        <li>
          The Best FIFA Men&apos;s Player, {theBestYears.join(", ")}.
        </li>
        <li>
          European Golden Shoe, {goldenShoeSeasons.join(", ")}. Six. The record.
        </li>
        <li>Laureus Sportsman of the Year, {laureusYears.join(" and ")}.</li>
        <li>Onze d&apos;Or, {onzeSeasons.join(", ")}. Four, which is the record.</li>
        <li>Golden Boy, {stats.messi.goldenBoyYear.value}.</li>
        <li>
          Spanish league top scorer, {stats.messi.pichichi.value} times.
        </li>
      </ul>
    </div>
  ),

  barcelona: () => (
    <div className="layout-split">
      <div className="stack">
        <p className="kicker">Barcelona, 2004–2021</p>
        <h2 className="display">
          <CountUp value={stats.messi.barcelonaTrophies.value} /> trophies
        </h2>
        <ul className="plain">
          <li>{stats.messi.laLigaTitles.value} Spanish league titles</li>
          <li>{stats.messi.ucl.value} Champions Leagues</li>
          <li>{stats.messi.spanishCups.value} Spanish Cups</li>
          <li>{stats.messi.spanishSuperCups.value} Spanish Super Cups he played in</li>
          <li>{stats.messi.uefaSuperCups.value} UEFA Super Cups</li>
          <li>{stats.messi.clubWorldCups.value} Club World Cups</li>
        </ul>
        <p className="note">
          The club also counts a 2005 Spanish Super Cup he did not play. That would make 35.
          This story counts 34.
        </p>
      </div>
      <PhotoEdit id="barcelona" treatment="cutout" />
    </div>
  ),

  "ninety-one": () => (
    <div className="stack center-copy">
      <p className="kicker">Calendar year 2012</p>
      <h2 className="display giant">
        <CountUp value={stats.messi.calendarGoals.value} />
      </h2>
      <p className="lede">
        Goals for Barcelona and Argentina. The club-only calendar record is{" "}
        {stats.messi.clubCalendarGoals.value}. The 2011–12 club season was{" "}
        {stats.messi.seasonGoals.value}, with {stats.messi.leagueSeasonGoals.value} in the league.
      </p>
      <JerseyMark />
    </div>
  ),

  records: () => (
    <div className="layout-split">
      <div className="stack">
        <p className="kicker">The Barcelona numbers that stuck</p>
        <h2 className="display">Still his</h2>
        <div className="stat-grid">
          <Stat value={stats.messi.barcelonaGoals.value} label="Goals for Barcelona" />
          <Stat value={stats.messi.barcelonaApps.value} label="Games for Barcelona" />
          <Stat value={stats.messi.laLigaGoals.value} label="Spanish league goals" />
          <Stat value={stats.messi.careerAssists.value} label="Career assists" />
        </div>
        <p className="note">
          {stats.messi.clasicoGoals.value} Clásico goals, the Barcelona record.{" "}
          {stats.messi.uclGoals.value} Champions League goals.{" "}
          {stats.messi.europeGoals.value} goals in European club football.{" "}
          {stats.messi.topFiveLeagueGoals.value} in Europe&apos;s top five leagues.
        </p>
      </div>
      <PhotoEdit id="barcelona" treatment="duotone" />
    </div>
  ),

  argentina: () => (
    <div className="layout-split">
      <div className="stack">
        <p className="kicker">Captain, 2011–2026</p>
        <h2 className="display">Argentina</h2>
        <div className="stat-grid two">
          <Stat value={stats.messi.intlGoals.value} label="Goals, the record" />
          <Stat value={stats.messi.caps.value} label="Caps, the record" />
        </div>
        <ul className="plain">
          {messiIntlTitles.map((title) => (
            <li key={title}>{title}</li>
          ))}
          {messiYouthHonors.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
        <p className="note">
          {stats.messi.intlAssists.value} international assists. He retired from the national
          team in October 2026, after a second goodbye.
        </p>
      </div>
      <PhotoEdit id="nigeria" treatment="grain" />
    </div>
  ),

  clubs: () => (
    <div className="stack">
      <p className="kicker">After Barcelona</p>
      <h2 className="display">Paris, then Miami</h2>
      <div className="two-cards">
        <article>
          <h3>Paris Saint-Germain</h3>
          <p>
            {stats.messi.psgLeagues.value} league titles, 2021–22 and 2022–23. French Super Cup
            in 2022. {stats.messi.psgTrophies.value} trophies.
          </p>
          <p>{stats.messi.psgGoals.value} goals.</p>
        </article>
        <article>
          <h3>Inter Miami</h3>
          <p>2023 Leagues Cup. 2024 Supporters&apos; Shield. 2025 MLS Cup.</p>
          <p>League MVP in 2024 and 2025. Golden Boot in 2025 ({stats.messi.mlsGoals2025.value} goals) and 2026 ({stats.messi.mlsGoals2026.value} goals).</p>
          <p>2026 Campeones Cup, and he scored in the win.</p>
          <p>No 2026 MLS Cup. Columbus won the first-round series.</p>
        </article>
      </div>
    </div>
  ),

  timeline: () => (
    <div className="stack dense">
      <p className="kicker">2004 through 2026</p>
      <h2 className="display">The long way around</h2>
      <ol className="timeline">
        {timeline.map((item) => (
          <li key={item.year}>
            <strong>{item.year}</strong>
            <span>{item.text}</span>
          </li>
        ))}
      </ol>
    </div>
  ),

  cabinet: () => (
    <div className="stack">
      <p className="kicker">Senior team trophies</p>
      <h2 className="display">
        <CountUp value={stats.messi.seniorTrophies.value} />
      </h2>
      <p className="lede">
        Barcelona {stats.messi.barcelonaTrophies.value}, Paris {stats.messi.psgTrophies.value}, Miami{" "}
        {stats.messi.miamiTrophies.value}, Argentina {stats.messi.seniorIntlTitles.value}. Add the
        under-20 World Cup and the Olympic gold and Wikipedia&apos;s full official total is{" "}
        {stats.messi.trophiesWithYouth.value}.
      </p>
      <p className="note">
        Not counted: the 2005 Spanish Super Cup he did not play, the MLS Eastern Conference
        trophy, and friendly cups. That is why other lists say 46 to 49.
      </p>
    </div>
  ),

  versus: () => (
    <div className="stack center-copy">
      <p className="kicker">Head to head</p>
      <h2 className="display">
        Messi
        <span className="vs">vs</span>
        Ronaldo
      </h2>
      <p className="lede">
        Twenty categories. The jokes are free. The numbers had to survive a source check.
      </p>
      <PhotoEdit id="qatar" treatment="halftone" className="photo-slim" />
    </div>
  ),

  scoreboard: () => {
    const score = tally(duels);
    return (
      <div className="stack verdict">
        <p className="kicker">The verdict</p>
        <h2 className="display">
          <CountUp value={score.messi} />
          <span className="vs">–</span>
          <CountUp value={score.ronaldo} />
        </h2>
        <ul className="plain">
          {duels.map((duel) => {
            const winner =
              duel.messi.value === duel.ronaldo.value
                ? "Level"
                : duel.messi.value > duel.ronaldo.value
                  ? "Messi"
                  : "Ronaldo";
            return (
              <li key={duel.id}>
                {duel.label}
                <em>{winner}</em>
              </li>
            );
          })}
        </ul>
        <p className="lede">
          {score.messi} categories to {score.ronaldo}. Ronaldo keeps the raw goals, the international goals, both Champions League counts, and the hat-tricks. Messi takes the rest.
        </p>
      </div>
    );
  },

  goat: () => (
    <div className="stack goat-layout">
      <div className="goat-card" id="goat-card">
        <p className="goat-brand">Messi Wrapped</p>
        <h2>GOAT card</h2>
        <div className="goat-grid">
          <CardStat value={stats.messi.ballons.value} label="Ballon d'Or" />
          <CardStat value={stats.messi.worldCupTitles.value} label="World Cup" />
          <CardStat value={stats.messi.ucl.value} label="Champions Leagues" />
          <CardStat value={stats.messi.goldenShoes.value} label="Golden Shoes" />
          <CardStat value={stats.messi.seniorTrophies.value} label="Senior trophies" />
          <CardStat value={stats.messi.careerGoals.value} label="Career goals" />
        </div>
        <p>{closingLine}</p>
        <p className="goat-foot">
          Verdict {tally(duels).messi}–{tally(duels).ronaldo} · December 2026 · Yogit Bharane
        </p>
      </div>
      <button
        type="button"
        className="download"
        onClick={() => {
          void downloadGoatCard().catch(() => {
            window.alert("The PNG could not be saved in this browser.");
          });
        }}
      >
        Download PNG
      </button>
    </div>
  ),

  credits: () => {
    const sources = new Map<string, { name: string; url: string; asOf: string }>();
    for (const stat of collectSourced(stats)) {
      sources.set(stat.sourceUrl, {
        name: stat.sourceName,
        url: stat.sourceUrl,
        asOf: stat.asOf,
      });
    }
    for (const source of [roundSource, ballonSource]) {
      sources.set(source.sourceUrl, {
        name: source.sourceName,
        url: source.sourceUrl,
        asOf: source.asOf,
      });
    }
    return (
      <div className="stack credits">
        <p className="kicker">Sources and credits</p>
        <h2 className="display">Where the numbers live</h2>
        <p className="lede">
          Figures were checked against the pages below. When two counts disagreed, the note
          in the code says which one this site uses and why. Scroll for the photographs.
        </p>
        <ul className="source-list">
          {[...sources.values()].map((source) => (
            <li key={source.url}>
              <a href={source.url}>{source.name}</a>
              <small>As of {source.asOf}</small>
            </li>
          ))}
        </ul>
        <h3>Photographs</h3>
        <ul className="source-list">
          {photos.map((photo) => (
            <li key={photo.id}>
              <a href={photo.sourceUrl}>{photo.alt}</a>
              <small>
                {photo.author}
                {photo.editor ? `. ${photo.editor}` : ""}. {photo.license}. {photo.taken}. Resized
                to WebP for this site. Color and frame treatments are done in code.
              </small>
            </li>
          ))}
        </ul>
        <p className="note">
          Code is MIT, © Yogit Bharane. The photos stay under the Creative Commons licenses above.
          No club crest and no copyrighted audio.
        </p>
        <button type="button" className="download" onClick={() => window.dispatchEvent(new CustomEvent("messi-replay"))}>
          Play it again
        </button>
      </div>
    );
  },
};

for (const duel of duels) {
  views[duel.id] = () => <DuelView duel={duel} />;
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <p className="stat">
      <strong>
        <CountUp value={value} />
      </strong>
      <span>{label}</span>
    </p>
  );
}

function CardStat({ value, label }: { value: number; label: string }) {
  return (
    <p>
      <strong>{value.toLocaleString("en-US")}</strong>
      <span>{label}</span>
    </p>
  );
}

for (const slide of slides) {
  if (!views[slide.id]) throw new Error(`Missing slide view: ${slide.id}`);
}

export const Deck = memo(function Deck({ id }: { id: SlideId }) {
  const View = views[id];
  return <View />;
});
