# Finance tools for marketers

Ten finance concepts a marketer actually gets asked about, one page each, and a calculator on every page that runs the numbers you type in.

Live: https://mayur.digital/finance-tools/

## Who it is for

Performance and growth marketers who have to defend a budget, a CAC or a plan in a room with a founder or a finance person, and want to do the arithmetic properly instead of guessing.

## The ten topics

| | Topic | Calculator on the page |
| --- | --- | --- |
| 1 | CAC, LTV and payback | CAC, LTV and payback |
| 2 | Contribution margin | the per-order contribution bridge |
| 3 | Reading the P&L | plan vs actual bridge |
| 4 | Building a budget | bottom-up budget builder |
| 5 | Cohorts and retention | cohort value and payback |
| 6 | Forecasting in ranges | three-case forecaster |
| 7 | Incrementality | lift, incremental CAC and break-even |
| 8 | Channel P&L and kill rules | channel P&L and marginal CAC |
| 9 | Pricing and offer economics | offer comparison and conversion floor |
| 10 | The one-page business case | the ask, the hurdle and the downside |

Every topic page has the same four parts: the concept, a tree diagram of its components where each leaf names the number to pull and where to look for it, worked examples you can check on a calculator, and then the calculator itself.

## How to use it

Open the index and pick a topic. Read the concept, then put your own numbers into the calculator at the bottom of the page. Nothing is saved and nothing leaves the browser: no login, no server, no analytics.

## What it is built from

Hand-written HTML, CSS and JavaScript. One page per topic, one shared calculator script (`calc.js`) and one stylesheet (`style.css`). No framework, no build step, no external requests apart from the fonts. Published with GitHub Pages.

## Files

- `index.html` - the topic index
- `cac.html`, `contribution-margin.html`, `reading-the-pl.html`, `building-a-budget.html`, `cohorts-and-retention.html`, `forecasting-in-ranges.html`, `incrementality.html`, `channel-pnl.html`, `pricing-and-offers.html`, `business-case.html` - one page per topic
- `calc.js` - the calculators
- `style.css` - styling
