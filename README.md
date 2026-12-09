[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/Hendr1010/describe-cat-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)
[![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/Hendr1010/describe-cat-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

# Describe Your Cat in One Line

An entry for [make.fun](https://make.fun)'s "Describe Your Cat in One Line" bounty: one line of plain text describing a cat — looks, behaviour, and crime — specific enough that no other cat could wear it.

## The line

> Noodle, my ginger cat with half a left ear, pours herself under the door at 4 a.m., steals my pillow while I'm still on it, and has killed the same basil plant three times.

172 characters, one line. Four exact details do the work: the name Noodle, the half left ear, the 4 a.m. door ritual ending in pillow theft while her human is still on it, and the same basil plant killed three times. Looks, behaviour, and crime in a single sentence — a cat you can picture in one second, not a generic cute cat.

## How it works

`main.ts` (Node, stdlib only) checks the line against the bounty gate (UTF-8, 1–200 characters, single line, not only whitespace, no leading/trailing whitespace or doubled space, ends with a full stop) and against the judge's criteria (the exact look, the timed behaviour, and the named crime must all be present; all four specific details must be present), writes it to `/output/entry.txt` with no trailing newline, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
