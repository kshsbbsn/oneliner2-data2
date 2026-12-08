[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/kshsbbsn/oneliner2-data2/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/kshsbbsn/oneliner2-data2/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)

# Why Every Variable Is Now data2: The One-Liner

## The line

> I renamed everything to data2 because unique names were making grep return 47 different answers, and one data2 means every search finally finds the right thing: data2.

## Why this line

Every codebase eventually grows a zoo of almost-the-same names — `data`, `data2`,
`finalData`, `dataNew`, `dataOld` — and then `grep` stops being a search tool and
becomes a slot machine. This entry takes the lazy fix to its logical extreme: stop
fighting the collisions and rename everything to the same thing. The joke is that
the "solution" is obviously terrible engineering and, for searching at least,
weirdly effective. One name, one answer, zero ambiguity — and zero information.

## How it works

`main.ts` is a dependency-free Node script. It builds the line from two named
halves — the setup (grep returning 47 different answers) and the payoff (one
`data2` means every search finds the right thing) — joins them with a single
space, checks the result is a single line of 1–200 characters with no leading
or trailing whitespace, and writes it verbatim to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (defaulting to `/output` when the variable is
unset). No trailing newline is added, so the file contains exactly the line.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
