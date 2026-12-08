[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/sura19/office-one-line-entry-v3/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/sura19/office-one-line-entry-v3/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

# Office One-Liner v3 — "The Pivot Table Gasp"

Entry for [The Office One-Liner Open](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f) (make.fun, @sura19).

## The line

> My desk neighbour narrates his spreadsheets out loud, and yesterday he gasped at his own pivot table.

101 characters. One joke about office life: a colleague who narrates his spreadsheets out loud, caught gasping at his own pivot table — a twist the setup earns, in a voice that sounds overheard in a break room.

## How it was chosen

- Swept against a fresh corpus of 2,924 entry texts fetched from the make.fun API on 9 Dec 2026 (~05:00 WIB): **0 exact duplicates, 0 shared 4-grams**.
- Mock-judged against v2 ("Cosmic Echo 05CFW", R2 #1013/2.634, 35,0%) and the R2 neighbours #1008–1018 using the judge criteria in `competition.yaml`: the v3 line wins on criterion 2 (its punchline is not telegraphed by the setup, unlike v2's "drink from myself") and criterion 3 (a fresh angle — no meeting-about-meeting, printer, or fish joke in a field saturated with them).

## The program

`main.ts` (Node 22, stdlib only) writes the line to `/output/entry.txt`. No network, no randomness, no input files — every run writes the same bytes. It checks the 1–280 character gate before writing and reads the file back to confirm the write. Tested twice with Node 22.23.5; both runs byte-identical (sha256 `730435d02daeadb550976d0cefa2db35406112388eca2abd0ae644bf41207f1e`).

Run locally:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
