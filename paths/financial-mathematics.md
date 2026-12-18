---
path: Financial mathematics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Financial mathematics

The mathematics of prices, risk and time: random walks and Brownian motion, Itô's calculus, pricing options by hedging and by trees, arbitrage and martingales, interest-rate and volatility models, risk measurement, and modern research on rough volatility and machine-learned hedging. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free classic papers, two free Nobel and research classics, a free course and many free preprints cover the core. You need calculus, linear algebra and a first course in probability; free Python is all the software you need.

# About financial mathematics

Financial mathematics uses probability, calculus and computation to price financial contracts, manage risk and understand markets. Its central idea is that a contract's fair price is the cost of a trading strategy that copies it, so pricing needs no guess about investors' tastes.

This path starts with lively histories of quants and markets, learns random walks and stochastic calculus, prices options with formulas and trees, studies arbitrage and martingales, models interest rates, volatility and risk, and ends with modern research on rough volatility, order books and deep hedging.

**Trivia**
- Louis Bachelier modelled Paris stock prices as a random walk in 1900, five years before Einstein's paper on Brownian motion.
- Kiyosi Itô built his stochastic calculus while working at Japan's statistics bureau during the Second World War.
- Fischer Black died in 1995, so only Robert Merton and Myron Scholes received the 1997 Nobel prize for option pricing.
- The hedge fund Long-Term Capital Management, with Merton and Scholes as partners, collapsed in 1998 and needed a rescue organised by the US Federal Reserve.

### Timeline
- **1900 · Louis Bachelier** models stock prices as a random walk.
- **1944 · Kiyosi Itô** defines the stochastic integral.
- **1959 · M. F. M. Osborne** finds Brownian motion in the stock market.
- **1973 · Black, Scholes and Merton** publish the option-pricing formula.
- **1979 · Cox, Ross and Rubinstein** price options with a binomial tree.
- **1981 · Harrison and Pliska** link arbitrage pricing to martingales.
- **1992 · Heath, Jarrow and Morton** model the whole yield curve.
- **1993 · Steven Heston** solves a stochastic volatility model.
- **1997 · Merton and Scholes** receive the Nobel prize in economics.
- **2018 · Gatheral, Jaisson and Rosenbaum** argue that volatility is rough.

# What you will be able to do

At the end of this path you will know financial mathematics the way a strong graduate course expects. You will be able to:

- **Model randomness:** random walks, Brownian motion and Itô's formula.
- **Price derivatives:** binomial trees, the Black–Scholes model and hedging.
- **Use arbitrage theory:** martingale measures and the fundamental theorem of asset pricing.
- **Model rates and volatility:** term-structure, stochastic and local volatility models.
- **Measure risk:** value at risk, Monte Carlo simulation and model limits.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Physicists, formulas and markets.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, finance

Begin with a history of physicists in finance, a quant's memoir, a documentary about a famous formula and a free course from Columbia.

## The Physics of Wall Street
- id: jne1 · type: read · creator: James Owen Weatherall · year: 2013 · length: about 9 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of the physicists and mathematicians who brought random walks, fat tails and models to finance, and of when models fail.

### Quiz
**Multiple choice.** Which scientists does “The Physics of Wall Street” mainly follow into finance?
- Physicists and mathematicians ✓
- Chefs
- Poets

**Multiple choice.** Which idea about price changes does Weatherall's book trace back to Bachelier?
- Random walks ✓
- Fixed prices
- Lucky numbers

**Multiple choice.** Besides successes, what does Weatherall discuss?
- When models fail ✓
- Football tactics
- Gardening

**Multiple choice.** Which year goes with “The Physics of Wall Street”?
- 2013 ✓
- 2004
- 2000

## My Life as a Quant
- id: jne2 · type: read · creator: Emanuel Derman · year: 2004 · length: about 9 hours
- access: paid | buy, or borrow from a library

### Introduction
A memoir by a particle physicist who moved to Goldman Sachs and helped build models for interest rates and volatility.

### Quiz
**Multiple choice.** What was Derman's first career?
- Particle physics ✓
- Professional football
- Opera

**Multiple choice.** Which bank did Derman join?
- Goldman Sachs ✓
- The World Bank
- The Bank of Japan

**Multiple choice.** What kind of book is “My Life as a Quant”?
- A memoir ✓
- A textbook of proofs
- A novel

**Multiple choice.** Which year goes with “My Life as a Quant”?
- 2004 ✓
- 2013
- 1996

## The Trillion Dollar Bet
- id: jne3 · type: watch · creator: NOVA, PBS · year: 2000 · length: about 1 hour
- access: free-and-paid | free on some services
- link: https://www.pbs.org/wgbh/nova/stockmarket/

### Introduction
A documentary about the option-pricing formula, the Nobel prize it won and the hedge fund whose losses shook markets in 1998.

### Quiz
**Multiple choice.** Which fund's losses in 1998 does “The Trillion Dollar Bet” describe?
- Long-Term Capital Management ✓
- The IMF
- A pension fund in Chile

**Multiple choice.** Which prize did the option-pricing formula win?
- The Nobel prize in economics ✓
- An Oscar
- The Fields Medal

**Multiple choice.** Which television series made “The Trillion Dollar Bet”?
- NOVA ✓
- Blue Planet
- Top Gear

**Multiple choice.** Which year goes with “The Trillion Dollar Bet”?
- 2000 ✓
- 1998
- 2004

## Financial Engineering and Risk Management
- id: jne4 · type: course · creator: Martin Haugh and Garud Iyengar, Columbia University on Coursera · length: about 30 hours
- access: free | free to audit
- link: https://www.coursera.org/specializations/financialengineering

### Introduction
A free course on binomial trees, term structure, credit and portfolio models, taught with spreadsheets.

### Quiz
**Multiple choice.** Which university's teachers made “Financial Engineering and Risk Management”?
- Columbia University ✓
- Yonsei University
- University of Lagos

**Multiple choice.** Which tree model does the Haugh and Iyengar course use for pricing?
- Binomial trees ✓
- Family trees
- Decision trees for gardening

**Multiple choice.** Which everyday tool does the course use for calculations?
- Spreadsheets ✓
- An abacus only
- A slide rule

**Multiple choice.** How can learners take Haugh and Iyengar's course without paying?
- By auditing it ✓
- By trading shares
- Only by invitation

---

# Stage 2: Random Walks and Stochastic Calculus
level: Explorer
intent: The mathematics of jagged paths.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, probability-theory

This stage covers Bachelier's thesis, Itô's stochastic integral, Brownian motion in stock prices and a gentle textbook on the binomial model.

## Théorie de la spéculation
- id: jne5 · type: read · creator: Louis Bachelier · year: 1900 · length: about 4 hours
- access: free | free online
- link: https://www.numdam.org/articles/10.24033/asens.476/

### Introduction
Bachelier's doctoral thesis, examined by Poincaré, modelled Paris Bourse prices as a random walk and priced options.

### Quiz
**Multiple choice.** Which stock exchange's prices did Bachelier model?
- The Paris Bourse ✓
- The New York Stock Exchange
- The Tokyo Stock Exchange

**Multiple choice.** What kind of document is “Théorie de la spéculation”?
- A doctoral thesis ✓
- A newspaper column
- A novel

**Multiple choice.** Which famous mathematician reported on Bachelier's thesis?
- Henri Poincaré ✓
- Isaac Newton
- Emmy Noether

**Multiple choice.** Which year goes with “Théorie de la spéculation”?
- 1900 ✓
- 1944
- 1905

## Stochastic Integral
- id: jne6 · type: read · creator: Kiyosi Itô, *Proceedings of the Imperial Academy* · year: 1944 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.3792/pia/1195572786

### Introduction
Itô's short paper defined integration against Brownian motion, the foundation of the calculus used to price options.

### Quiz
**Multiple choice.** Against which random process did Itô define integration?
- Brownian motion ✓
- The Poisson process
- The business cycle

**Multiple choice.** Which country's academy published Itô's paper?
- Japan ✓
- France
- Germany

**Multiple choice.** What later use made Itô's calculus famous in finance?
- Pricing options ✓
- Counting votes
- Designing bridges

**Multiple choice.** Which year goes with Itô's “Stochastic Integral”?
- 1944 ✓
- 1900
- 1959

## Brownian Motion in the Stock Market
- id: jne7 · type: read · creator: M. F. M. Osborne, *Operations Research* · year: 1959 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A physicist at the US Naval Research Laboratory argued that the logarithms of stock prices follow Brownian motion.

### Quiz
**Multiple choice.** According to Osborne, what follows Brownian motion?
- The logarithms of stock prices ✓
- Bank opening hours
- Tax rates

**Multiple choice.** Where did Osborne work?
- The US Naval Research Laboratory ✓
- A stock exchange
- A university farm

**Multiple choice.** Which journal published Osborne's paper?
- *Operations Research* ✓
- *Proceedings of the Imperial Academy*
- *Risk*

**Multiple choice.** Which year goes with Osborne's stock-market paper?
- 1959 ✓
- 1944
- 1965

## Stochastic Calculus for Finance I: The Binomial Asset Pricing Model
- id: jne8 · type: read · creator: Steven Shreve · year: 2004 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A gentle first volume that teaches arbitrage, hedging and martingales in the simple binomial model before any calculus.

### Quiz
**Multiple choice.** Which simple model does Shreve's first volume use?
- The binomial asset pricing model ✓
- The solar system model
- The supply and demand model

**Multiple choice.** What does Shreve's first volume teach before any calculus?
- Arbitrage, hedging and martingales ✓
- Cooking
- Accounting law

**Multiple choice.** Who wrote “Stochastic Calculus for Finance I”?
- Steven Shreve ✓
- John Hull
- Emanuel Derman

**Multiple choice.** Which year goes with Shreve's “Stochastic Calculus for Finance I”?
- 2004 ✓
- 1996
- 1979

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Simulate a random walk and show it looks like Brownian motion as steps shrink.
2. Explain Itô's formula and why it has an extra term compared with ordinary calculus.
3. Explain why log prices, not prices, are modelled as Brownian motion.

---

# Stage 3: Pricing Options
level: Reader
intent: Hedging makes the price.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, derivatives

This stage covers the binomial tree, Merton's Nobel lecture, the standard practitioner textbook and a short introduction to derivative pricing.

## Option Pricing: A Simplified Approach
- id: jne9 · type: read · creator: John Cox, Stephen Ross and Mark Rubinstein, *Journal of Financial Economics* · year: 1979 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that priced options on a binomial tree, where each step the price moves up or down, now used everywhere in teaching and practice.

### Quiz
**Multiple choice.** On what kind of tree did Cox, Ross and Rubinstein price options?
- A binomial tree ✓
- An oak tree
- A search tree

**Multiple choice.** What can the price do at each step of the tree?
- Move up or down ✓
- Stay fixed forever
- Vanish

**Multiple choice.** Which journal published the binomial tree paper?
- *Journal of Financial Economics* ✓
- *Operations Research*
- *Science*

**Multiple choice.** Which year goes with “Option Pricing: A Simplified Approach”?
- 1979 ✓
- 1973
- 1981

## Applications of Option-Pricing Theory: Twenty-Five Years Later
- id: jne10 · type: read · creator: Robert Merton, Nobel lecture · year: 1997 · length: about 2 hours
- access: free | free online
- link: https://www.nobelprize.org/prizes/economic-sciences/1997/merton/lecture/

### Introduction
Merton's Nobel lecture explains how option-pricing ideas spread to corporate debt, insurance, pensions and project decisions.

### Quiz
**Multiple choice.** Which prize did Merton receive in 1997?
- The Nobel prize in economics ✓
- The Abel Prize
- A Grammy

**Multiple choice.** Where did option-pricing ideas spread, according to Merton's lecture?
- Corporate debt, insurance and pensions ✓
- Only to sport
- Nowhere

**Multiple choice.** How many years after the formula did Merton give the lecture?
- About twenty-five ✓
- About five
- About a hundred

**Multiple choice.** Which year goes with Merton's Nobel lecture?
- 1997 ✓
- 1973
- 2000

## Options, Futures, and Other Derivatives
- id: jne11 · type: read · creator: John Hull · year: 1989 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard practitioner textbook from the University of Toronto, covering futures, swaps, options, the Greeks and numerical methods.

### Quiz
**Multiple choice.** At which university did John Hull teach?
- The University of Toronto ✓
- The University of Tokyo
- Cairo University

**Multiple choice.** Which sensitivity measures of option prices does Hull's textbook cover?
- The Greeks ✓
- The Romans
- The Vikings

**Multiple choice.** Who is the main audience for Hull's textbook?
- Students and practitioners ✓
- Young children
- Farmers only

**Multiple choice.** Which year goes with the first edition of Hull's textbook?
- 1989 ✓
- 1996
- 2004

## Financial Calculus: An Introduction to Derivative Pricing
- id: jne12 · type: read · creator: Martin Baxter and Andrew Rennie · year: 1996 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A short book that explains derivative pricing through martingales and changes of measure rather than differential equations.

### Quiz
**Multiple choice.** Through which idea do Baxter and Rennie explain pricing?
- Martingales and changes of measure ✓
- Supply and demand
- Astrology

**Multiple choice.** What does Baxter and Rennie's book avoid leaning on?
- Differential equations ✓
- Probability
- Numbers

**Multiple choice.** How long is “Financial Calculus” compared with most textbooks?
- Short ✓
- Very long
- It has no pages

**Multiple choice.** Which year goes with “Financial Calculus: An Introduction to Derivative Pricing”?
- 1996 ✓
- 1989
- 2004

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Price a European call option on a three-step binomial tree.
2. Derive the Black–Scholes equation from a hedging argument.
3. Explain why the expected return of the stock does not appear in the option price.

---

# Stage 4: Arbitrage and Martingales
level: Connoisseur
intent: No free lunch.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, mathematical-finance

This stage covers the papers that linked arbitrage to martingales and the general theorem that ties prices to probability.

## Martingales and Arbitrage in Multiperiod Securities Markets
- id: jne13 · type: read · creator: J. Michael Harrison and David Kreps, *Journal of Economic Theory* · year: 1979 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Harrison and Kreps showed that the absence of arbitrage is linked to a probability measure under which prices are martingales.

### Quiz
**Multiple choice.** Under the measure found by Harrison and Kreps, what are prices?
- Martingales ✓
- Constants
- Random words

**Multiple choice.** What is the absence of arbitrage linked to in Harrison and Kreps's paper?
- A probability measure ✓
- A tax law
- A weather pattern

**Multiple choice.** Which journal published Harrison and Kreps's paper?
- *Journal of Economic Theory* ✓
- *Journal of Financial Economics*
- *Nature*

**Multiple choice.** Which year goes with Harrison and Kreps's martingale paper?
- 1979 ✓
- 1981
- 1994

## Martingales and Stochastic Integrals in the Theory of Continuous Trading
- id: jne14 · type: read · creator: J. Michael Harrison and Stanley Pliska, *Stochastic Processes and their Applications* · year: 1981 · length: about 4 hours
- access: free | free online (open archive)
- link: https://doi.org/10.1016/0304-4149(81)90026-0

### Introduction
Harrison and Pliska gave the continuous-time theory of arbitrage pricing using stochastic integrals, and linked completeness to hedging.

### Quiz
**Multiple choice.** Which tool did Harrison and Pliska use for continuous trading?
- Stochastic integrals ✓
- Fourier series
- Pie charts

**Multiple choice.** In Harrison and Pliska's theory, what is market completeness linked to?
- Hedging every claim ✓
- Opening hours
- The number of banks

**Multiple choice.** Which journal published Harrison and Pliska's paper?
- *Stochastic Processes and their Applications* ✓
- *Risk*
- *Journal of Economic Theory*

**Multiple choice.** Which year goes with Harrison and Pliska's continuous trading paper?
- 1981 ✓
- 1979
- 1992

## A General Version of the Fundamental Theorem of Asset Pricing
- id: jne15 · type: read · creator: Freddy Delbaen and Walter Schachermayer, *Mathematische Annalen* · year: 1994 · length: about 6 hours
- access: free-and-paid | a free copy is available

### Introduction
Delbaen and Schachermayer proved the most general form of the link between no free lunch and martingale measures.

### Quiz
**Multiple choice.** Which theorem did Delbaen and Schachermayer prove in general form?
- The fundamental theorem of asset pricing ✓
- The prime number theorem
- Pythagoras's theorem

**Multiple choice.** Which phrase sums up the condition in their theorem?
- No free lunch ✓
- Buy low, sell high
- Time is money

**Multiple choice.** Which journal published Delbaen and Schachermayer's theorem?
- *Mathematische Annalen* ✓
- *Operations Research*
- *Science*

**Multiple choice.** Which year goes with Delbaen and Schachermayer's theorem?
- 1994 ✓
- 1981
- 2004

## Arbitrage pricing in the classroom: risk-neutral valuation
- id: jne16 · type: read · creator: Free university lecture notes, such as Columbia's IEOR notes by Martin Haugh · length: about 10 hours
- access: free | free online
- link: https://martin-haugh.github.io/files/FoundationsFE/MartingalePricing-Slides.pdf

### Introduction
Free notes that walk through risk-neutral valuation step by step, from one-period models to continuous time.

### Quiz
**Multiple choice.** Which kind of valuation do Haugh's free notes walk through?
- Risk-neutral valuation ✓
- House valuation
- Art valuation

**Multiple choice.** Where do Haugh's risk-neutral notes start?
- One-period models ✓
- Continuous time
- Real estate

**Multiple choice.** Whose notes from Columbia are named here?
- Martin Haugh's ✓
- John Hull's
- Louis Bachelier's

**Multiple choice.** Are the classroom notes on arbitrage pricing free?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Show in a one-period model that no arbitrage implies a risk-neutral probability exists.
2. Explain in plain words what a martingale is.
3. Explain why an incomplete market can have many arbitrage-free prices.

---

# Stage 5: Rates, Volatility and Risk
level: Specialist
intent: Beyond the simplest model.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, financial-risk-modelling

This stage covers modelling the whole yield curve, stochastic and local volatility, and the document that made value at risk standard.

## Bond Pricing and the Term Structure of Interest Rates: A New Methodology for Contingent Claims Valuation
- id: jne17 · type: read · creator: David Heath, Robert Jarrow and Andrew Morton, *Econometrica* · year: 1992 · length: about 5 hours
- access: paid | buy, or borrow from a library

### Introduction
The HJM framework models how the whole curve of forward interest rates moves, with a condition that rules out arbitrage.

### Quiz
**Multiple choice.** Which framework is named after Heath, Jarrow and Morton?
- HJM ✓
- CAPM
- VaR

**Multiple choice.** Which rates does the HJM framework model the whole curve of?
- Forward interest rates ✓
- Exchange rates only
- Birth rates

**Multiple choice.** Which journal published the HJM paper?
- *Econometrica* ✓
- *Risk*
- *Mathematische Annalen*

**Multiple choice.** Which year goes with the HJM paper?
- 1992 ✓
- 1993
- 1977

## A Closed-Form Solution for Options with Stochastic Volatility with Applications to Bond and Currency Options
- id: jne18 · type: read · creator: Steven Heston, *Review of Financial Studies* · year: 1993 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Heston let volatility itself move randomly and still found a near-closed formula for option prices, widely used today.

### Quiz
**Multiple choice.** What did Heston allow to move randomly?
- Volatility ✓
- Interest on savings accounts only
- The calendar

**Multiple choice.** What kind of formula did Heston find?
- A near-closed formula ✓
- No formula at all
- A chemical formula

**Multiple choice.** Which journal published Heston's model?
- *Review of Financial Studies* ✓
- *Econometrica*
- *Biometrika*

**Multiple choice.** Which year goes with Heston's stochastic volatility paper?
- 1993 ✓
- 1994
- 1992

## Pricing with a Smile
- id: jne19 · type: read · creator: Bruno Dupire, *Risk* · year: 1994 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Dupire showed how to build a local volatility model that exactly fits the market's volatility smile.

### Quiz
**Multiple choice.** What shape in market data does Dupire's model fit?
- The volatility smile ✓
- The yield frown
- The price circle

**Multiple choice.** What kind of volatility model did Dupire build?
- Local volatility ✓
- Zero volatility
- Political volatility

**Multiple choice.** In which magazine did Dupire publish?
- *Risk* ✓
- *Vogue*
- *Econometrica*

**Multiple choice.** Which year goes with “Pricing with a Smile”?
- 1994 ✓
- 1993
- 1997

## RiskMetrics Technical Document
- id: jne20 · type: read · creator: J. P. Morgan and Reuters · year: 1996 · length: about 10 hours
- access: free | free online
- link: https://www.msci.com/research-and-insights/paper/1996-riskmetrics-technical-document

### Introduction
The document that made value at risk a market standard, with methods and data for estimating how much a portfolio could lose.

### Quiz
**Multiple choice.** Which risk measure did the RiskMetrics document make standard?
- Value at risk ✓
- Credit score
- Body mass index

**Multiple choice.** Which two firms produced the RiskMetrics Technical Document?
- J. P. Morgan and Reuters ✓
- Google and Apple
- Toyota and Sony

**Multiple choice.** What does value at risk estimate?
- How much a portfolio could lose ✓
- How fast a train goes
- How tall a building is

**Multiple choice.** Which year goes with the 1996 RiskMetrics Technical Document?
- 1996 ✓
- 1994
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Calibrate a simple volatility smile from option prices you find online.
2. Explain what value at risk measures and what it misses.
3. Compare local volatility and stochastic volatility models in plain words.

---

# Stage 6: Modern Financial Mathematics
level: Expert
intent: Rough paths, order books and research.
gate: Score 70% or more across this stage's quizzes.
covers: financial-mathematics, financial-econometrics

The final stage covers market making in limit order books, rough volatility, hedging with deep learning and current research.

## High-Frequency Trading in a Limit Order Book
- id: jne21 · type: read · creator: Marco Avellaneda and Sasha Stoikov, *Quantitative Finance* · year: 2008 · length: about 3 hours
- access: free-and-paid | a free preprint is available
- link: https://math.nyu.edu/~avellane/HighFrequencyTrading.pdf

### Introduction
Avellaneda and Stoikov work out how a market maker should set buy and sell quotes to balance profit against inventory risk.

### Quiz
**Multiple choice.** Who sets the buy and sell quotes in Avellaneda and Stoikov's model?
- A market maker ✓
- A central bank
- A regulator

**Multiple choice.** What risk does the market maker balance against profit?
- Inventory risk ✓
- Flood risk
- Fire risk

**Multiple choice.** Which journal published Avellaneda and Stoikov's paper?
- *Quantitative Finance* ✓
- *Econometrica*
- *Risk*

**Multiple choice.** Which year goes with Avellaneda and Stoikov's order-book paper?
- 2008 ✓
- 2018
- 2019

## Volatility Is Rough
- id: jne22 · type: read · creator: Jim Gatheral, Thibault Jaisson and Mathieu Rosenbaum, *Quantitative Finance* · year: 2018 · length: about 4 hours
- access: free-and-paid | a free preprint is available
- link: https://arxiv.org/abs/1410.3394

### Introduction
Using high-frequency data, the authors show volatility moves far more roughly than Brownian motion, giving new models.

### Quiz
**Multiple choice.** Compared with Brownian motion, how does volatility move in this paper?
- Far more roughly ✓
- More smoothly
- Not at all

**Multiple choice.** What kind of data did Gatheral, Jaisson and Rosenbaum use?
- High-frequency data ✓
- Census data
- Weather data

**Multiple choice.** Who led “Volatility Is Rough”?
- Jim Gatheral ✓
- Steven Heston
- Bruno Dupire

**Multiple choice.** Which year goes with the journal version of “Volatility Is Rough”?
- 2018 ✓
- 2008
- 2014

## Deep Hedging
- id: jne23 · type: read · creator: Hans Buehler, Lukas Gonon, Josef Teichmann and Ben Wood, *Quantitative Finance* · year: 2019 · length: about 4 hours
- access: free-and-paid | a free preprint is available
- link: https://arxiv.org/abs/1802.03042

### Introduction
The authors train neural networks to hedge derivatives with trading costs and other real-world frictions that classic formulas ignore.

### Quiz
**Multiple choice.** What do Buehler and colleagues train to hedge derivatives?
- Neural networks ✓
- Carrier pigeons
- Spreadsheets only

**Multiple choice.** Which real-world friction does the deep hedging paper include?
- Trading costs ✓
- Gravity
- Daylight saving time

**Multiple choice.** Which journal published the deep hedging paper?
- *Quantitative Finance* ✓
- *Econometrica*
- *Review of Financial Studies*

**Multiple choice.** Which year goes with the journal version of the deep hedging paper?
- 2019 ✓
- 2018
- 2008

## Reading current research
- id: jne24 · type: read · creator: *Mathematical Finance* and arXiv q-fin · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, its assumptions and how it was tested on data.

### Quiz
**Multiple choice.** What should you note in a financial mathematics paper?
- The model, its assumptions and the tests ✓
- Only the title
- The paper colour

**Multiple choice.** Which journal is named here for research in the field?
- *Mathematical Finance* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Which arXiv section covers quantitative finance?
- q-fin ✓
- hep-th
- cs.CL

**Multiple choice.** Are q-fin preprints free to read?
- Yes ✓
- No
- Only for traders

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Simulate a market maker's quotes and inventory with a simple model.
2. Explain what it means for volatility to be rough and why it matters.
3. Summarise a recent financial mathematics paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of financial mathematics. To earn the **Ascent Mastery: Financial mathematics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve ten problems from binomial trees to Itô's formula and risk measures.
3. **Pricing project.** Write code to price and hedge an option by trees, formula and Monte Carlo, and compare them.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can an option be priced without knowing where the stock will go?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Probability | Stage 2 | The Probability path | Free + paid |
| Portfolio theory | Stage 3 | The Portfolio theory path | Free + paid |
| Fixed income securities | Stage 5 | The Fixed income securities path | Free + paid |

# Bridges to other subjects

- **Physics:** Brownian motion.
- **Economics:** asset prices.
- **Insurance:** pricing risk.
- **Computer science:** machine learning and simulation.
- **Statistics:** estimating volatility.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
