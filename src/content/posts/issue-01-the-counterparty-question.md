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

"Well, the market is always zero sum", he said matter-of-factly. Unlike the Buddhists and their cryptic koans, which seek to enlighten you spiritually, the wisdom of portfolio management is plain and meant only to keep you alive.

My friend, a lifelong commodities trader in Zug, offered this simple statement after I'd floated a radical idea: I planned to build a 1-man hedge fund, run with none of the advantages of a professional trading desk. There was no significant capital, only some of my savings. No HFT infrastructure ready to execute trades in microseconds. No idea how to even hunt for signal  [^1]. I nodded sagely at his advice. I'm a smart guy, I thought. I'd heard it many times before and was sure I understood it. 

What I hadn't realised was that my friend was handing me the ruthless, beating heart of quantitative portfolio construction. He'd wrapped it in a corner store paper bag, sure, but the benefit of building my idea out is that by the time I was done, I'd not only have unwrapped the thing but eaten it whole.

---

We were meeting again after my first string of losing trades. "It sounds like you don't have a strategy", he said. The autumn air was especially bitter and we walked quickly toward the Swiss supermarket around the corner. 

"What do you mean", I whined, "The technical indicators were solid, I backtested all the way to before the dotcom crash. Claude ran thousands of feature combinations before I put a dime in a trade". 

He replied, "That's not a strategy. Putting aside the statistical errors for a second, it sounds like you're trying to max out your stats on a video game. Remember what I said last time: it's always zero sum."

I huffed a little to myself. He was, of course, right. I *did* think this was a process of finding the right words to say as part of the incantation, with the right lookback windows and standard deviation values. If I got that right, all I had to do was click "Buy" and wait for the gods to tell me whether my bundle of technical indicators was the Chosen One or not. In truth, every time I clicked **Buy** someone on the other side of the planet clicked **Sell**, which meant there's always someone winning or losing.

Now, even if you know this intellectually and it sits neglectedly dormant in the back of your brain, internalising it means realising that you are competing with everyone else in the orderbook, and most of the bigger players in it got that way for a reason. Essentially, if the person on the other side of your trade might be a multi-billion-dollar trading firm with PhDs and fiber-optic cables, why on earth would they hand you the win? And given that, how could our 1-man fund hope to challenge them?

---

## The Three Boring Reasons Someone Loses to You

In movies, people make money in markets by being lone geniuses who see around corners and through walls. In reality, counterparties take the losing side of a trade for three far more mundane reasons that matter to a guy trying to set up a 1-man hedge fund:[^2]

1. **They are buying urgency or insurance:** An airline locking in fuel costs or a fund that needs cash *before 4:00 PM* is happy to pay a small fee to transfer risk right now.
2. **Their hands are tied by rules:** Institutional finance is full of mandates, calendars, and index committees that force large pools of capital to buy or sell on fixed dates regardless of price.[^3] I'd also include rules related to setting up trades-- such as covering shorts or getting margin called on leverage-- in this one, but you're unlikely to pull one over on an institutional counterparty here (it is still very much viable against other retail traders). 
3. **The prize is too small for them to bend over and pick up.** A 10-billion-dollar fund cannot spend 2 million dollars of engineering salaries to harvest a small niche that tops out at $50,000 a year, even if the edge is completely real.

Essentially, finding alpha means looking for situations where the flow of money is forced in some way, because other retail traders and even institutions cannot always avoid these situations. Understanding this fundamental primitive led to the golden rule of the fund for any signal I found: 
> If I couldn't tell who my counterparty was and **why they had to make their side of the trade**, I wasn't allowed to trade it

Still, as disciplined and serious as it made me feel, it did not hold out hope for finding comparable edge in the first place.

[^1]: Indeed, strictly speaking, this would not be a hedge fund: there are no outside investors, no management fees, no compliance department, and no glass tower overlooking Manhattan either.

[^2]: Notice that none of these rely on predicting the macroeconomy, guessing next quarter's earnings, or staring at candlestick shapes.

[^3]: The classic textbook example: for decades, passive funds tracking the S&P 500 were mechanically required to buy newly added stocks on the effective date, creating a well-documented price bump long before Wall Street fully crowded it out. This effect was most recently seen by the price action of Anthropic's ($ANT) inclusion in the NASDAQ 100

## The Invisible Handicaps of Big Money

"Your only advantage is time and, in some cases, scale", said my friend, dragging an overpriced salad off the top of the supermarket shelf, "as a retail trader, I mean". He didn't have the fortitude to entertain my schemes and actually call it a fund, but structurally he was right: I am a retail trader, with none of the institutional benefits.

That doesn't mean there aren't also advantages to being humbly retail though. While considering my structure, I realised our 1-man desk escapes 4 structural burdens for free:

- **No capacity ceiling:** Big money moves the price just by being in the room with a sack full of cash. A small account can enter and exit orderbooks while leaving very little footprint. The term "price impact" has the same practical value to me as "heat death of the universe"
- **No career risk:** A professional portfolio manager can be fired for sitting in cash for six months or looking eccentric for two quarters, even when doing nothing is the smartest move available. I paid no penalty for being patient.
- **No style prison:** Institutional funds are legally boxed into a single lane; one person can cross boundaries or step aside completely. With AI, the capacity for a multi-strategy approach was effectively unlimited.
- **No committee politics:** When an idea stops making sense, you kill it in 5 seconds instead of defending it in a quarterly slide deck. With AI this can become something close to an automated process, if I can figure out a way to design an alpha decay engine.

---

At this point, after a few account knocks, I'd felt I'd internalised what it meant to trade the counterparty. I had a pocketful of backtests that Gemini had assured me contained statistical significance and for the first time in my life, I felt like I'd pierced a hole through the dam erected by Bollinger bands and RSI. But this was tickling the edges of this hedge fund idea, snatching sweet hints of tradeable alpha like bubbles on La Rambla. 

If I wanted this thing to actually work, I needed to systematise what I was doing and actually try to trade any signal I'd happened to find.
