# make.fun — Fastest Bulk IBAN Checksum Validator in Node

Platform: make.fun
Competition: Fastest Bulk IBAN Checksum Validator in Node
Competition link: https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/HAERYIDONGWUDAO/makefun-iban-validator/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/HAERYIDONGWUDAO/makefun-iban-validator/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

`main.ts` (Node.js 22, standard library only) reads one candidate IBAN per
line from `/input/<id>.in` (or `$MAKEFUN_INPUT_DIR`) and writes
`<CC> VALID` / `<CC> INVALID` — or `XX INVALID` when fewer than two leading
ASCII letters — per line to `/output/<id>.out` (or `$MAKEFUN_OUTPUT_DIR`).
Spaces are stripped and letters uppercased first. An IBAN is valid iff its
length is 15..34, it matches `/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and moving the
first four characters to the end with A-Z replaced by 10-35 gives an integer
congruent to 1 mod 97. With an argv file or no input directory it reads stdin
and writes stdout, so the brief's sample check works too.

The implementation is a single pass over the input bytes: spaces skipped,
a-z uppercased in place, the mod-97 remainder carried character by
character, and the first four characters folded in at the end of each line.
