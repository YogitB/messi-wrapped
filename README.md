# Messi Wrapped

A Spotify Wrapped-style story of Lionel Messi's career, built by Yogit Bharane.
Tap, swipe, or use the arrow keys. Hold to pause. The numbers are sourced. The tone is not neutral.

![Messi Wrapped](docs/messi-wrapped.gif)

## Screenshots

| Title | 2022 | The 91 |
| --- | --- | --- |
| ![Title](docs/intro.jpg) | ![Qatar](docs/qatar.jpg) | ![91 goals](docs/ninety-one.jpg) |

| Six World Cups | Goals, honestly | Phone |
| --- | --- | --- |
| ![World Cups](docs/world-cups.jpg) | ![Career goals](docs/goals.jpg) | ![Mobile](docs/mobile.jpg) |

The last slide before the sources downloads a GOAT card PNG.

![GOAT card](docs/goat-card.jpg)

## Features

- Full-screen story slides with a progress bar
- Count-up numbers, springy comparison bars, and short slide transitions
- Keyboard (arrows and space), tap, and swipe
- Hold to pause, the way Instagram stories work, plus a Pause button
- Photo edits done in code: duotone, halftone, glitch, grain, cutout frames, zoom, and a little parallax
- An optional synthesized pulse. It is original to this project. There is no copyrighted audio.
- A shareable GOAT card, drawn on a canvas and saved as a PNG
- A Messi vs Ronaldo section that gives a category to whoever actually leads it
- Vitest checks that every stat has a source and that the slide order builds
- GitHub Actions tests, builds, and deploys to GitHub Pages

## Slides

1. Title
2. The short version
3. All six World Cups
4. 2014, runner-up and the first Golden Ball
5. 2022, the win
6. 2026, the final loss and the records
7. Eight Ballon d'Or awards
8. The other individual awards
9. Barcelona's trophies
10. 91 goals in 2012
11. Barcelona records
12. Argentina
13. Paris Saint-Germain and Inter Miami
14. Timeline, 2004 through 2026
15. Trophy cabinet
16. Messi vs Ronaldo
17. Career goals
18. Career assists
19. Ballon d'Or awards
20. World Cups
21. Senior international titles
22. Champions Leagues
23. Senior team trophies
24. Hat-tricks
25. Category winners
26. GOAT card
27. Sources and credits

## Run it

```bash
npm install
npm test
npm run dev
```

The dev server and the production build both use the base path `/messi-wrapped/`, which is what GitHub Pages expects at `https://yogitb.github.io/messi-wrapped/`.

```bash
npm run build
npm run preview
```

Open `http://127.0.0.1:4173/messi-wrapped/`. Add `?autoplay=0` if you want to step through without the timer.

## Counting notes

A few figures in circulation do not match the sources used here. The comments in `src/data/stats.ts` record the choice.

- World Cup goals are **21**, not 13. Thirteen was the total before 2026. He is second, behind Kylian Mbappé on 22.
- World Cup titles: **1**. Spain won the 2026 final.
- World Cup appearances: **34** (3+5+7+4+7+8). FIFA and Wikipedia agree.
- Barcelona trophies he played for: **34**, including **7** Spanish Super Cups. The club also counts the 2005 Super Cup. He was not in the matchday squad, so this site leaves it out.
- Senior team trophies: **45**. Add the under-20 World Cup and the Olympic gold and Wikipedia's full official total is 47.
- Onze d'Or: **4** (2009, 2010–11, 2011–12, 2017–18).
- 2026 Campeones Cup: counted. He scored in the win. 2026 MLS Cup: not counted. Columbus eliminated Inter Miami in the first round.
- Career assists are not one ledger. Wikipedia gives Messi 428. Opta had Ronaldo at 261 in November 2026. The slide says so.
- Ronaldo's goal total is Wikipedia's 988 through 8 December 2026, plus the goal BBC Sport recorded on 12 December. That is 989.
- Dropped, because it is not a record: "Fifth Champions League-era major individual peak."

Head-to-head, same eight categories: Messi leads assists, Ballon d'Or, World Cups, senior international titles, and senior trophies. Ronaldo leads goals, Champions Leagues, and hat-tricks. Five to three.

## Sources

Every number is in [`src/data/stats.ts`](src/data/stats.ts) with a URL and an as-of date. The credits slide lists them. The main ones:

- [List of career achievements by Lionel Messi](https://en.wikipedia.org/wiki/List_of_career_achievements_by_Lionel_Messi) (10 Dec 2026)
- [Lionel Messi](https://en.wikipedia.org/wiki/Lionel_Messi) (9 Dec 2026)
- [List of international goals scored by Lionel Messi](https://en.wikipedia.org/wiki/List_of_international_goals_scored_by_Lionel_Messi)
- [FIFA, Lionel Messi's World Cup records](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/lionel-messi-argentina-stats-records) (31 Aug 2026)
- [2026 Ballon d'Or](https://en.wikipedia.org/wiki/2026_Ballon_d%27Or)
- [List of career achievements by Cristiano Ronaldo](https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo)
- [ESPN on the 2026 playoff exit](https://www.espn.com/soccer/story/_/id/50617897/columbus-eliminates-inter-miami-messi-mls-playoffs)
- [MLS on the 2025 Golden Boot and the 2026 nomination](https://www.mlssoccer.com/news/lionel-messi-nominated-ballon-dor-2026-inter-miami-argentina)

## Photographs

Downloaded into `public/images`. Nothing is hotlinked. Duotone, halftone, glitch, grain, and the cutout frames are CSS.

| Photo | Author | License | Taken |
| --- | --- | --- | --- |
| [2022 World Cup, against Mexico](https://commons.wikimedia.org/wiki/File:Lionel-Messi-Argentina-2022-FIFA-World-Cup_sharpness.jpg) | Hossein Zohrevand, Tasnim News Agency | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 26 Nov 2022 |
| [2018 World Cup, goal against Nigeria](https://commons.wikimedia.org/wiki/File:Messi_vs_Nigeria1.jpg) | Kirill Venediktov | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | 26 Jun 2018 |
| [Barcelona, 2011](https://commons.wikimedia.org/wiki/File:Lionel_Messi,_Player_of_FC_Barcelona_team.JPG) | Christopher Johnson. Background removed on Commons by CHUCAO. | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | 15 Dec 2011 |
| [Argentina, 2011](https://commons.wikimedia.org/wiki/File:Lionel_Messi,_Player_of_Argentina_national_football_team.JPG) | Fanny Schertzer. Background removed on Commons by CHUCAO. | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | 9 Feb 2011 |

The trophy and the number 10 shirt are drawn in the page. They are not club crests.

## License

The code is [MIT](LICENSE), copyright Yogit Bharane. The photographs stay under the Creative Commons licenses above.
