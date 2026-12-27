[![make.fun bounty](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)
[![rank](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e/86898901/new-year-ooo-reply/rank.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)
[![reward](https://make.fun/badge/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e/86898901/new-year-ooo-reply/reward.svg)](https://make.fun/bounty/u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)

# Out for New Year's Day

> I'm out for New Year's Day and I can hear your cursor blinking.

## Approach

For the make.fun bounty, I wanted the punchline to be sitting right there on the sender's screen. The cursor gets the last word.

## Run and test

Use Node.js 22 with no dependencies or network access.

```sh
OUTPUT_DIR=./output node main.ts
node --test tests/entry.test.cjs
```

The first command prints the reply and writes it to `./output/entry.txt`. Without `OUTPUT_DIR`, the destination defaults to `/output/entry.txt`.
