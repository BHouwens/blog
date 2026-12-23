---
title: "The Counterparty Question"
pubDate: 2026-12-22
description: "Part I of Building a 1-Man Hedge Fund: reframing markets around counterparties, institutional handicaps, and why staying small is an unfair advantage."
topic: "finance"
series: "Building a 1-Man Hedge Fund"
seriesSlug: "building-a-1-man-hedge-fund"
issue: 1
dropcap: true
tags: ["markets", "counterparties", "serial"]
draft: false
---

"Well, the market is always zero sum", he said matter-of-factly. Unlike the Buddhists and their cryptic koans, seeking to enlighten you spiritually, the wisdom of portfolio management is plain and only meant to keep you alive.

My friend, a lifelong commodities trader in Zug, offered this simple statement after I'd floated a radical idea: I planned to build a 1-man hedge fund, run with none of the advantages of a professional trading desk. There was no significant capital, only some of my savings. No HFT infrastructure ready to execute trades in microseconds. No idea how to even hunt for signal  [^1]. I nodded sagely at his advice. I'm a smart guy, I thought. I'd heard it many times before and was sure I understood it. 

What I hadn't realised was that my friend was handing me the ruthless, beating heart of quantitative portfolio construction. He'd wrapped it in a corner store paper bag, sure, but the benefit of building my idea out is that by the time I was done, I'd not only have unwrapped the thing but eaten it whole.

---

Most people picture trading as a solo video game against a squiggly line. You open a chart, spot a pattern, press **Buy**, and wait to see whether the universe or the gods agree with you. That mental picture is responsible for more quiet financial ruin than almost any other misconception for the modern retail trader.

In truth, every time I clicked **Buy** someone on the other side of the planet clicked **Sell**, which meant there's always someone winning or losing no matter what the Bollinger band or RSI metric whispers to you. 

Even if you know this intellectually, internalising it means realising that you are competing with everyone else in the orderbook, and most of the bigger players in it got that way for a reason. Essentially, if the person on the other side of your trade might be a multi-billion-dollar trading firm with PhDs and fiber-optic cables, why on earth would they hand you the win?

---

## The Three Boring Reasons Someone Loses to You

In movies, people make money in markets by being lone geniuses who see around corners and through walls. In reality, counterparties take the losing side of a trade for three far more mundane reasons that matter to a guy trying to set up a 1-man hedge fund:[^2]

1. **They are buying urgency or insurance:** An airline locking in fuel costs or a fund that needs cash *before 4:00 PM* is happy to pay a small fee to transfer risk right now.
2. **Their hands are tied by rules:** Institutional finance is full of mandates, calendars, and index committees that force large pools of capital to buy or sell on fixed dates regardless of price.[^3]
3. **The prize is too small for them to bend over and pick up.** A 10-billion-dollar fund cannot spend 2 million dollars of engineering salaries to harvest a small niche that tops out at 50,000 dollars a year, even if the edge is completely real.

Essentially, finding alpha means looking for situations where the flow of money is forced in some way. The ultimate example is the short seller whose position has hit a margin call: if there are too many shorts crowding around a price that the chart hits, they're forced to cover their positions. Most short sellers are terrible at what they're doing, which means they don't cover their positions, they get liquidated, and the asset enters a short squeeze that skyrockets the price upward.

Understanding this fundamental primitive led to the golden rule of the fund:


[^1]: Indeed, strictly speaking, this would not be a hedge fund: there are no outside investors, no management fees, no compliance department, and no glass tower overlooking Manhattan either.

[^2]: Notice that none of these rely on predicting the macroeconomy, guessing next quarter's earnings, or staring at candlestick shapes.

[^3]: The classic textbook example: for decades, passive funds tracking the S&P 500 were mechanically required to buy newly added stocks on the effective date, creating a well-documented price bump long before Wall Street fully crowded it out. This effect was most recently seen by the price action of Anthropic's ($ANT) inclusion in the NASDAQ 100

## The Invisible Handicaps of Big Money

Because we are used to thinking that bigger means stronger, it is easy to miss how severely scale handicaps an institution. A one-person desk escapes four structural burdens for free:

- **No capacity ceiling:** Big money moves the price simply by walking into the room. A small account enters and exits like a ghost.
- **No career risk:** A professional portfolio manager can be fired for sitting in cash for six months or looking eccentric for two quarters, even when doing nothing is the smartest move available.
- **No style prison:** Institutional funds are legally boxed into a single lane; one person can cross boundaries or step aside completely.
- **No committee politics:** When an idea stops making sense, you kill it in 5 seconds instead of defending it in a quarterly slide deck.

---

## Next Dispatch

Knowing that small accounts have a real structural lane is the easy part. The trap springs the moment you start looking for those lanes — because a clever human brain is remarkably good at inventing airtight stories that still lose money.

*Next in Issue II: Why smart stories die on contact with reality, and how an "untradeable" anomaly turns into zero-cost armor.*
