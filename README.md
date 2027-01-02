# BoxSignal

**Live page: https://niyabraham.github.io/company-story/**

![The top of the page](filesure/preview.png)

One page that turns a company’s filings into a story a business owner can read in a minute.
Built for the FileSure take-home project. The company and its figures are made up.

## How it works

Each step hands its result to the next. Only the last one touches the page.

| Step | File | Job |
|---|---|---|
| Read | `filesure/js/read.js` | Check the file, read the dates, convert every amount to rupees |
| Audit | `filesure/js/audit.js` | Find problems, decide what to do, record each decision |
| Tell | `filesure/js/story.js` | Turn the checked record into sentences |
| Show | `filesure/js/view.js`, `filesure/js/player.js`, `filesure/js/pile.js` | Put the story on the page |

`filesure/js/main.js` connects them. `filesure/js/format.js` writes money and dates. `filesure/js/examples.js` holds the test inputs.
There is no framework, no build step and no dependency. All of it is in the `filesure` folder.

## Decisions

- **Correct only on strong evidence.** Every change is marked on the page, and “As filed” shows the original.
- **Never estimate.** A missing year stays a gap, because a guess would look like a filed figure.
- **Show the proof.** Each problem opens the filings it came from, and says how sure we are.
- **Checking is separate from showing.** The rules in `audit.js` know nothing about the page, so they can be tested alone.
- **Plain text only.** Filings are never inserted as HTML, so a file cannot run code on the page.

## Limits

- The rules were written for the forms in this file. An unknown form is listed, but not interpreted.
- A wrong unit in the first or last year is only flagged, because there is one neighbour to compare with.
- Filing deadlines assume the annual meeting was held by 30 September.

## Problems found in the filings

| Problem | Filing | What the page does |
|---|---|---|
| Same filing listed twice | S1081 | Counts it once |
| One date written day first | S1081 | Reads it as 29 October 2019 |
| Accounts in rupees, lakhs and crores | all accounts | Converts everything to rupees |
| 2023-24 says 8.91 lakhs, between 6.38 crore and 11.25 crore | S1239 | Reads it as crores and says so |
| Two sets of accounts for 2021-22 | S1166, S1171 | Uses the one marked “Revised” |
| No accounts for 2020-21 | none | Leaves a gap, does not estimate |
| Loan repaid before it was registered | S1102, S1190 | Keeps the repayment out of the timeline |
| 2019-20 accounts look late | S1129 | Explains the Covid extension |
| Five annual returns are not in the file | none | Lists them |
| First year was under nine months | S1014 | Warns about comparing it |
| Filing numbers out of step with dates | S1129, S1130 | Orders by date |

A unit is changed only when a year is more than 10 times away from both neighbouring years, and another
unit brings it within 3 times of both. The first and last years have one neighbour, so they only get a warning.

## The pile of boxes

The company makes packaging, so its sales are drawn as boxes you can count. One box is a round amount
(₹10 lakh here), picked so that the largest year needs no more than 120. The green part is profit.
Switch to “As filed” on 2023-24 and the pile falls to one box, which shows the wrong unit at a glance.

## Run it

```
cd filesure
npm start     # then open http://localhost:8000
npm test      # needs Node 20 or newer
```

The tests cover the figures, every problem found, and 1,500 sets of random broken filings.
To see empty, wrong and very long input, choose “Try another file” on the page.

## Credits

The colours and typeface follow filesure.in, so the page would sit naturally beside it.
Typeface: Geist by Vercel, under the SIL Open Font License (`filesure/fonts/LICENSE.txt`).
AI conversations for this project are in `ai-chats/`.
