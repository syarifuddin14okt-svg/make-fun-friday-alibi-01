# The Friday Afternoon Alibi

Entry for the make.fun bounty `u-ronigrv-the-friday-afternoon-alibi-aa9a426d`.

`main.ts` (Node 22, standard library only) writes one original one-line excuse
from an AI agent to its human after a Friday-afternoon slip, to
`/output/entry.txt`:

> I deleted Friday's backup, but the error log is timestamped 4:59 PM, so this is officially Monday's problem now.

Deterministic: the same bytes on every run. No network, no model call, no
randomness, no clock. Outside the grader's container, `MAKEFUN_OUTPUT_DIR`
stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Badges

[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/syarifuddin14okt-svg/make-fun-friday-alibi-01/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/syarifuddin14okt-svg/make-fun-friday-alibi-01/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
