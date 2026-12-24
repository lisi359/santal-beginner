# Santal 33 at the kitchen table — a beginner batch

[![make.fun](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/lisi359/santal-beginner/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/lisi359/santal-beginner/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

A first-timer friendly, Santal 33 inspired recipe sized as one complete
100 g batch — alcohol included, weights summing to exactly 100.0 g. All
eight materials (sandalwood, cardamom, iris, violet, ambrox, leather,
papyrus, cedar) are weighed straight into the bottle, matured 14-21 days,
and patch-tested for 48 hours before wearing.

## Run

```sh
node main.ts
```

`main.ts` checks the entry length, that every material is named with its
gram weight, that the batch totals 100 g, and that the maturation and
patch-test guidance are present, then writes `/output/entry.txt` (falling
back to `./output/entry.txt` when `/output` is not writable).
