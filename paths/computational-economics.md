---
path: Computational economics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Computational economics

Using computers to solve, simulate and learn about economies: numerical methods and dynamic programming, macroeconomic models, agent-based simulations, algorithms in markets and auctions, and machine learning for economic research. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free online lectures in Python and Julia, free modelling software, free courses, free textbooks and free working-paper versions of key studies cover the core. You need school algebra and some basic economics; a little programming helps but you can learn it along the way.

# About computational economics

Computational economics uses computers to answer economic questions that pen-and-paper maths cannot. It solves large models numerically, simulates economies made of many interacting agents, designs markets and auctions run by algorithms, and applies machine learning to economic data.

This path starts with free coding lectures, a course on agent-based models and a book on a new kind of economics, learns numerical methods and dynamic programming, builds and estimates macroeconomic models, simulates markets with interacting agents, studies algorithms in markets and auctions, and ends with machine learning, generative AI and current research.

**Trivia**
- In 1949 Bill Phillips built the MONIAC, a computer that modelled the British economy with flowing water.
- A famous 1987 paper modelled when one bus-company manager, Harold Zurcher, should replace bus engines, and it founded a whole method of economic estimation.
- A 2020 study found that simple learning algorithms setting prices on their own can learn to keep prices high, as if colluding.
- The same matching ideas used to assign students to schools in Boston and New York are run by computer programs every year.

### Timeline
- **1949 · Bill Phillips** builds the MONIAC hydraulic economy computer.
- **1957 · Richard Bellman** publishes *Dynamic Programming*.
- **1971 · Thomas Schelling** simulates segregation with coins on a board.
- **1982 · Finn Kydland and Edward Prescott** solve a business-cycle model by computer.
- **1987 · John Rust** estimates a dynamic model of bus engine replacement.
- **1987 · The Santa Fe Institute** holds its first meeting on the economy as a complex system.
- **1996 · Joshua Epstein and Robert Axtell** grow an artificial society called Sugarscape.
- **1998 · Kenneth Judd** publishes *Numerical Methods in Economics*.
- **2004 · Kydland and Prescott** win the Nobel prize in economics.
- **2020 · Emilio Calvano and colleagues** show pricing algorithms learning to collude.

# What you will be able to do

At the end of this path you will understand computational economics the way a strong first graduate course expects. You will be able to:

- **Use numerical methods:** root finding, optimisation, interpolation and simulation.
- **Solve dynamic models:** dynamic programming and value function iteration.
- **Work with macro models:** solve and estimate business-cycle and heterogeneous-agent models.
- **Build agent-based models:** simulate markets of interacting, learning agents.
- **Apply algorithms and machine learning:** market design, pricing algorithms and prediction.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Computational economists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Economics meets the computer.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, economics

Begin with free lectures that teach economics through code, a free course on agent-based models, a book arguing for an economics built on simulation, and a classic textbook of numerical methods.

## Quantitative Economics with Python
- id: uh1 · type: course · creator: Thomas J. Sargent and John Stachurski (QuantEcon) · length: about 40 hours (selected lectures)
- access: free | free online
- link: https://python.quantecon.org/intro.html

### Introduction
Free online lectures that teach economic modelling through Python code, from simple models of savings and jobs to dynamic programming and macroeconomics.

### Quiz
**Multiple choice.** Which programming language do the QuantEcon lectures in this course use?
- Python ✓
- COBOL
- Latin

**Multiple choice.** Who is one author of the QuantEcon lectures?
- John Stachurski ✓
- Kenneth Judd
- J. Doyne Farmer

**Multiple choice.** Which advanced method do the QuantEcon lectures reach?
- Dynamic programming ✓
- Oil painting
- Carpentry

**Multiple choice.** Are the QuantEcon lectures free online?
- Yes ✓
- No
- Only for students

## Making Sense of Chaos: A Better Economics for a Better World
- id: uh2 · type: read · creator: J. Doyne Farmer · year: 2024 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A physicist-turned-economist argues for building economic models from simulated households, firms and banks, and shows how such models handle crises and climate change.

### Quiz
**Multiple choice.** What does Farmer want economic models built from?
- Simulated households, firms and banks ✓
- Ancient myths
- Weather maps

**Multiple choice.** Which problems does Farmer say simulation models handle?
- Crises and climate change ✓
- Sports results
- Cooking

**Multiple choice.** Who wrote *Making Sense of Chaos*?
- J. Doyne Farmer ✓
- W. Brian Arthur
- Kenneth Judd

**Fill in the blank.** *Making Sense of Chaos* was published in ___. [answer: 2024]

## Introduction to Agent-Based Modeling
- id: uh3 · type: course · creator: William Rand (Santa Fe Institute Complexity Explorer) · length: about 25 hours
- access: free | free online
- link: https://www.complexityexplorer.org/courses/171-introduction-to-agent-based-modeling

### Introduction
A free course on building simulations of many interacting agents, with examples from markets, traffic and disease, using the NetLogo software.

### Quiz
**Multiple choice.** What does the Complexity Explorer course teach you to build?
- Simulations of many interacting agents ✓
- Bridges
- Websites

**Multiple choice.** Which software does Rand's agent-based course use?
- NetLogo ✓
- Photoshop
- Excel only

**Multiple choice.** Who teaches *Introduction to Agent-Based Modeling*?
- William Rand ✓
- Leigh Tesfatsion
- John Rust

**Multiple choice.** Which institute's platform hosts the agent-based course?
- The Santa Fe Institute ✓
- The Louvre
- CERN

## Numerical Methods in Economics
- id: uh4 · type: read · creator: Kenneth L. Judd · year: 1998 · length: about 40 hours (selected chapters)
- access: paid | buy, or borrow from a library

### Introduction
The classic textbook on solving economic models by computer, covering optimisation, equation solving, approximation, integration and dynamic programming.

### Quiz
**Multiple choice.** What does Judd's textbook teach?
- Solving economic models by computer ✓
- Accounting rules
- Economic history

**Multiple choice.** Which topic is covered in *Numerical Methods in Economics*?
- Approximation ✓
- Poetry
- Gardening

**Multiple choice.** Who wrote *Numerical Methods in Economics*?
- Kenneth L. Judd ✓
- Thomas Sargent
- Mario Miranda

**Fill in the blank.** *Numerical Methods in Economics* was published in ___. [answer: 1998]

---

# Stage 2: Numerical Methods and Dynamic Programming
level: Explorer
intent: Solving models step by step.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, numerical-analysis

Most economic models cannot be solved by hand. This stage reads a hands-on textbook, compares programming languages for economics, studies the famous bus-engine model, and learns Bellman's method for decisions over time.

## Applied Computational Economics and Finance
- id: uh5 · type: read · creator: Mario J. Miranda and Paul L. Fackler · year: 2002 · length: about 30 hours (selected chapters)
- access: paid | buy, or borrow from a library

### Introduction
A hands-on textbook with a free toolbox of code for solving equations, optimising and solving dynamic models in economics and finance.

### Quiz
**Multiple choice.** What comes with Miranda and Fackler's textbook?
- A toolbox of code ✓
- A board game
- A map

**Multiple choice.** Which two fields are the examples in Miranda and Fackler's textbook drawn from?
- Economics and finance ✓
- Biology and chemistry
- Music and art

**Multiple choice.** Who is one author of *Applied Computational Economics and Finance*?
- Paul L. Fackler ✓
- Kenneth Judd
- Susan Athey

**Fill in the blank.** Miranda and Fackler's textbook was published in ___. [answer: 2002]

## A comparison of programming languages in macroeconomics
- id: uh6 · type: read · creator: S. Borağan Aruoba and Jesús Fernández-Villaverde · year: 2015 · length: about 1 hour
- access: free-and-paid | a free working paper version is available
- link: https://www.nber.org/papers/w20263.pdf

### Introduction
A study solving the same growth model in many languages, finding C++ and Fortran fastest, Julia close behind, and Python and MATLAB much slower without tricks.

### Quiz
**Multiple choice.** Which languages were fastest in Aruoba and Fernández-Villaverde's test?
- C++ and Fortran ✓
- Python and R
- HTML and CSS

**Multiple choice.** Which newer language came close to the fastest in the test?
- Julia ✓
- Scratch
- BASIC

**Multiple choice.** What did Aruoba and Fernández-Villaverde solve in every language?
- The same growth model ✓
- A crossword
- A chess game

**Fill in the blank.** The comparison of programming languages appeared in ___. [answer: 2015]

## Optimal replacement of GMC bus engines: an empirical model of Harold Zurcher
- id: uh7 · type: read · creator: John Rust · year: 1987 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
A famous paper modelling one bus-company manager's choices about when to replace engines, and estimating the costs behind his decisions with dynamic programming.

### Quiz
**Multiple choice.** Whose decisions does Rust's paper model?
- A bus-company manager's ✓
- A president's
- A footballer's

**Multiple choice.** What did the manager in Rust's model decide?
- When to replace bus engines ✓
- Where to build roads
- What to cook

**Multiple choice.** Which method does Rust use to estimate the manager's costs?
- Dynamic programming ✓
- Astrology
- Coin tossing

**Fill in the blank.** Rust's bus engine paper appeared in ___. [answer: 1987]

## Dynamic Programming (Bellman)
- id: uh8 · type: read · creator: Richard Bellman · year: 1957 · length: about 10 hours (selected chapters)
- access: paid | buy, or borrow from a library

### Introduction
The book that set out the principle of optimality: a long decision problem can be solved by breaking it into a chain of simpler ones, working backwards from the end.

### Quiz
**Multiple choice.** What principle did Bellman set out in *Dynamic Programming*?
- The principle of optimality ✓
- The principle of relativity
- The uncertainty principle

**Multiple choice.** How does dynamic programming solve a long decision problem?
- By breaking it into a chain of simpler ones ✓
- By guessing once
- By ignoring the future

**Multiple choice.** Who wrote *Dynamic Programming*?
- Richard Bellman ✓
- John Rust
- Wassily Leontief

**Fill in the blank.** Bellman's *Dynamic Programming* was published in ___. [answer: 1957]

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain value function iteration in plain words with a savings example.
2. Compare programming languages for an economic model you might build.
3. Describe how Rust turned one manager's choices into estimates of costs.

---

# Stage 3: Computing the Macroeconomy
level: Reader
intent: Business cycles by computer.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, macroeconomics

Modern macroeconomics runs on computers. This stage reads the paper that started computed business-cycle models, learns free modelling software, studies an estimated model used by central banks and a newer model with many different households.

## Time to Build and Aggregate Fluctuations
- id: uh9 · type: read · creator: Finn E. Kydland and Edward C. Prescott · year: 1982 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that built a model economy, solved it by computer and asked whether shocks to technology could explain business cycles, starting real business cycle theory.

### Quiz
**Multiple choice.** What did Kydland and Prescott ask could explain business cycles?
- Shocks to technology ✓
- Sunspots only
- Football results

**Multiple choice.** Which school of thought did “Time to Build” start?
- Real business cycle theory ✓
- Marxist economics
- Mercantilism

**Multiple choice.** Who is one author of “Time to Build and Aggregate Fluctuations”?
- Edward C. Prescott ✓
- Frank Smets
- John Rust

**Fill in the blank.** “Time to Build and Aggregate Fluctuations” appeared in ___. [answer: 1982]

## Dynare
- id: uh10 · type: course · creator: Michel Juillard and the Dynare team (CEPREMAP) · length: about 15 hours (manual and examples)
- access: free | free online
- link: https://www.dynare.org/manual/

### Introduction
Free software used by central banks and researchers to solve, simulate and estimate macroeconomic models from a short description of their equations.

### Quiz
**Multiple choice.** What does Dynare do with a macroeconomic model?
- Solves, simulates and estimates it ✓
- Prints it as a poster
- Translates it into French

**Multiple choice.** Who uses Dynare, besides researchers?
- Central banks ✓
- Hairdressers
- Football clubs

**Multiple choice.** Who started the Dynare project?
- Michel Juillard ✓
- Kenneth Judd
- Finn Kydland

**Multiple choice.** Is Dynare free software?
- Yes ✓
- No
- Only for banks

## Shocks and frictions in US business cycles: a Bayesian DSGE approach
- id: uh11 · type: read · creator: Frank Smets and Rafael Wouters · year: 2007 · length: about 3 hours
- access: free-and-paid | a free working paper version is available

### Introduction
A paper estimating a detailed model of the economy with Bayesian methods, which forecast as well as statistical models and became a template for central banks.

### Quiz
**Multiple choice.** Which statistical approach did Smets and Wouters use?
- Bayesian methods ✓
- Coin tossing
- Opinion polls

**Multiple choice.** How well did the Smets and Wouters model forecast?
- As well as statistical models ✓
- Far worse than guessing
- Perfectly

**Multiple choice.** Who used the Smets and Wouters model as a template?
- Central banks ✓
- Supermarkets
- Film studios

**Fill in the blank.** Smets and Wouters's US paper appeared in ___. [answer: 2007]

## Monetary Policy According to HANK
- id: uh12 · type: read · creator: Greg Kaplan, Benjamin Moll and Giovanni L. Violante · year: 2018 · length: about 3 hours
- access: free-and-paid | a free working paper version is available
- link: https://www.nber.org/papers/w21897.pdf

### Introduction
A model with many different households, some with little cash, finding that interest rates work mainly through jobs and incomes rather than through people's choices to save.

### Quiz
**Multiple choice.** What kind of households does the HANK model include?
- Many different ones, some with little cash ✓
- One typical household
- No households

**Multiple choice.** Through what do interest rates mainly work in HANK?
- Jobs and incomes ✓
- Weather
- Holidays

**Multiple choice.** Who is one author of “Monetary Policy According to HANK”?
- Benjamin Moll ✓
- Edward Prescott
- Rafael Wouters

**Fill in the blank.** “Monetary Policy According to HANK” appeared in ___. [answer: 2018]

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how a computed model can test a theory of business cycles.
2. Describe what Bayesian estimation adds to a macroeconomic model.
3. Explain why household differences change how monetary policy works.

---

# Stage 4: Agent-Based Economies
level: Connoisseur
intent: Simulating many interacting agents.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, computer-science

Agent-based models build an economy from many simple agents. This stage reads an artificial stock market, a call for agent-based models after the 2008 crisis, a book on complexity economics and a free guide to the field.

## Asset pricing under endogenous expectations in an artificial stock market
- id: uh13 · type: read · creator: W. Brian Arthur, John Holland, Blake LeBaron, Richard Palmer and Paul Tayler · year: 1997 · length: about 3 hours
- access: free-and-paid | a free working paper version is available
- link: https://sites.santafe.edu/~wbarthur/Papers/Artif_Mkt.pdf

### Introduction
A simulated stock market of learning traders, showing that when traders learn quickly, bubbles, crashes and bursts of trading appear on their own.

### Quiz
**Multiple choice.** Who trades in the Santa Fe artificial stock market?
- Simulated learning traders ✓
- Real bankers
- Robots in a factory

**Multiple choice.** What appears when traders learn quickly in the artificial market?
- Bubbles, crashes and bursts of trading ✓
- Perfect calm
- No trading

**Multiple choice.** Who is one author of the artificial stock market paper?
- Blake LeBaron ✓
- Greg Kaplan
- Frank Smets

**Fill in the blank.** The artificial stock market paper appeared in ___. [answer: 1997]

## The economy needs agent-based modelling
- id: uh14 · type: read · creator: J. Doyne Farmer and Duncan Foley · year: 2009 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
A short comment written after the financial crisis, arguing that models built from interacting agents could capture crises that standard models missed.

### Quiz
**Multiple choice.** What do Farmer and Foley say standard models missed?
- Crises ✓
- Inflation entirely
- Trade

**Multiple choice.** What kind of models do Farmer and Foley call for?
- Models built from interacting agents ✓
- Clay models
- Fashion models

**Multiple choice.** Which event prompted Farmer and Foley's comment?
- The financial crisis ✓
- The Moon landing
- The fall of Rome

**Fill in the blank.** Farmer and Foley's comment appeared in ___. [answer: 2009]

## Complexity and the Economy
- id: uh15 · type: read · creator: W. Brian Arthur · year: 2014 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
Essays arguing that the economy is always forming and changing, with increasing returns, lock-in and learning, rather than sitting at a settled balance.

### Quiz
**Multiple choice.** What does Arthur say the economy is always doing?
- Forming and changing ✓
- Sitting at a settled balance
- Shrinking

**Multiple choice.** Which idea, where an early lead becomes hard to reverse, does Arthur stress?
- Lock-in ✓
- Gravity
- Photosynthesis

**Multiple choice.** Who wrote *Complexity and the Economy*?
- W. Brian Arthur ✓
- J. Doyne Farmer
- Leigh Tesfatsion

**Fill in the blank.** *Complexity and the Economy* was published in ___. [answer: 2014]

## Agent-based computational economics (ACE) website
- id: uh16 · type: read · creator: Leigh Tesfatsion, Iowa State University · length: about 5 hours
- access: free | free online
- link: https://www2.econ.iastate.edu/tesfatsi/ace.htm

### Introduction
A free guide to agent-based computational economics, with introductions, reading lists, software and examples from electricity markets to finance.

### Quiz
**Multiple choice.** Which example market does Tesfatsion's ACE website feature?
- Electricity markets ✓
- Flower markets only
- Fish auctions only

**Multiple choice.** What does the ACE website provide?
- Introductions, reading lists and software ✓
- Recipes
- Holiday deals

**Multiple choice.** Who runs the agent-based computational economics website?
- Leigh Tesfatsion ✓
- William Rand
- Brian Arthur

**Multiple choice.** Is the ACE website free online?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a simple agent-based market and describe what emerges.
2. Compare agent-based models with standard equilibrium models.
3. Explain lock-in with an example from technology.

---

# Stage 5: Algorithms in Markets
level: Specialist
intent: Market design, matching and pricing bots.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, game-theory

Markets are increasingly run by algorithms. This stage reads a textbook of algorithmic game theory, the design of school-choice systems, a study of pricing algorithms that learn to collude and a proposal to change how stock exchanges match orders.

## Algorithmic Game Theory
- id: uh17 · type: read · creator: Noam Nisan, Tim Roughgarden, Éva Tardos and Vijay V. Vazirani (eds) · year: 2007 · length: about 30 hours (selected chapters)
- access: free-and-paid | a free online copy is available

### Introduction
A textbook joining computer science and game theory, on computing equilibria, designing auctions and mechanisms, and measuring how much selfish behaviour costs.

### Quiz
**Multiple choice.** Which two fields does *Algorithmic Game Theory* join?
- Computer science and game theory ✓
- Biology and art
- Music and law

**Multiple choice.** What does *Algorithmic Game Theory* teach designing?
- Auctions and mechanisms ✓
- Bridges
- Clothes

**Multiple choice.** Who is one editor of *Algorithmic Game Theory*?
- Éva Tardos ✓
- Alvin Roth
- Kenneth Judd

**Fill in the blank.** *Algorithmic Game Theory* was published in ___. [answer: 2007]

## School choice: a mechanism design approach
- id: uh18 · type: read · creator: Atila Abdulkadiroğlu and Tayfun Sönmez · year: 2003 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A paper showing that the way many cities assigned pupils to schools rewarded families for gaming the system, and proposing computer algorithms that make honesty safe.

### Quiz
**Multiple choice.** What did the old school-assignment systems reward, according to Abdulkadiroğlu and Sönmez?
- Gaming the system ✓
- Honesty
- Good grades only

**Multiple choice.** What do the proposed algorithms make safe?
- Honesty about preferences ✓
- Cheating
- Skipping school

**Multiple choice.** Who is one author of “School choice: a mechanism design approach”?
- Tayfun Sönmez ✓
- Tim Roughgarden
- Emilio Calvano

**Fill in the blank.** Abdulkadiroğlu and Sönmez's school choice paper appeared in ___. [answer: 2003]

## Artificial intelligence, algorithmic pricing, and collusion
- id: uh19 · type: read · creator: Emilio Calvano, Giacomo Calzolari, Vincenzo Denicolò and Sergio Pastorello · year: 2020 · length: about 2 hours
- access: free-and-paid | a free working paper version is available
- link: https://tobin.yale.edu/research/artificial-intelligence-algorithmic-pricing-and-collusion

### Introduction
A simulation in which simple learning algorithms set prices against each other and, without being told to, learn to keep prices high and punish undercutting.

### Quiz
**Multiple choice.** What did the pricing algorithms learn in Calvano's study?
- To keep prices high and punish undercutting ✓
- To give goods away
- To stop trading

**Multiple choice.** Were Calvano's algorithms told to collude?
- No ✓
- Yes
- Only on Sundays

**Multiple choice.** Who led the study of algorithmic pricing and collusion?
- Emilio Calvano ✓
- Atila Abdulkadiroğlu
- Eric Budish

**Fill in the blank.** Calvano's algorithmic pricing study appeared in ___. [answer: 2020]

## The high-frequency trading arms race: frequent batch auctions as a market design response
- id: uh20 · type: read · creator: Eric Budish, Peter Cramton and John Shim · year: 2015 · length: about 3 hours
- access: free-and-paid | a free working paper version is available
- link: https://conference.nber.org/conf_papers/f69665.pdf

### Introduction
A study showing that continuous stock trading rewards tiny speed advantages, and proposing auctions held many times a second to end the speed race.

### Quiz
**Multiple choice.** What does continuous trading reward, according to Budish, Cramton and Shim?
- Tiny speed advantages ✓
- Patience
- Good manners

**Multiple choice.** What do Budish, Cramton and Shim propose instead?
- Frequent batch auctions ✓
- Closing all markets
- Trading by post

**Multiple choice.** Who is the first author of the high-frequency trading arms race paper?
- Eric Budish ✓
- Emilio Calvano
- Greg Kaplan

**Fill in the blank.** The high-frequency trading paper appeared in ___. [answer: 2015]

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why a strategy-proof school-choice algorithm helps families.
2. Discuss whether pricing algorithms that learn to collude break competition law.
3. Compare continuous trading with frequent batch auctions.

---

# Stage 6: Machine Learning and AI
level: Expert
intent: The field today.
gate: Score 70% or more across this stage's quizzes.
covers: computational-economics, machine-learning

The final stage covers machine learning methods economists should know, new tools for big data, the uses of generative AI in research, and current research.

## Machine Learning Methods That Economists Should Know About
- id: uh21 · type: read · creator: Susan Athey and Guido W. Imbens · year: 2019 · length: about 3 hours
- access: free-and-paid | a free preprint is available
- link: https://arxiv.org/abs/1903.10075

### Introduction
A review of prediction methods such as random forests and regularised regression, and how economists adapt them to estimate causal effects.

### Quiz
**Multiple choice.** Which prediction method do Athey and Imbens review?
- Random forests ✓
- Tea-leaf reading
- Astrology

**Multiple choice.** What do economists adapt machine learning to estimate, according to Athey and Imbens?
- Causal effects ✓
- Star positions
- Song lyrics

**Multiple choice.** Who is one author of the review of machine learning for economists?
- Susan Athey ✓
- Hal Varian
- Anton Korinek

**Fill in the blank.** Athey and Imbens's review appeared in ___. [answer: 2019]

## Big Data: New Tricks for Econometrics
- id: uh22 · type: read · creator: Hal R. Varian · year: 2014 · length: about 2 hours
- access: free | free online

### Introduction
A Google economist's guide to tools for very large data sets, such as decision trees and cross-validation, and why prediction and causation need different methods.

### Quiz
**Multiple choice.** Which tool does Varian's article explain?
- Decision trees ✓
- Abacuses
- Typewriters

**Multiple choice.** What does Varian say need different methods?
- Prediction and causation ✓
- Cats and dogs
- Summer and winter

**Multiple choice.** Which company did Varian work for when he wrote “Big Data”?
- Google ✓
- Nokia
- Toyota

**Fill in the blank.** “Big Data: New Tricks for Econometrics” appeared in ___. [answer: 2014]

## Generative AI for economic research: use cases and implications for economists
- id: uh23 · type: read · creator: Anton Korinek · year: 2023 · length: about 2 hours
- access: free-and-paid | a free working paper version is available
- link: https://www.brookings.edu/articles/generative-ai-for-economic-research-use-cases-and-implications-for-economists

### Introduction
A practical guide to using large language models for research tasks, from writing code and summarising papers to deriving equations, with warnings about their mistakes.

### Quiz
**Multiple choice.** Which research task does Korinek show language models helping with?
- Writing code ✓
- Running marathons
- Baking

**Multiple choice.** What does Korinek warn about?
- The models' mistakes ✓
- Too much rain
- Nothing

**Multiple choice.** Who wrote the guide to generative AI for economic research?
- Anton Korinek ✓
- Susan Athey
- W. Brian Arthur

**Fill in the blank.** Korinek's generative AI guide appeared in ___. [answer: 2023]

## Reading current research
- id: uh24 · type: read · creator: *Computational Economics*, *Journal of Economic Dynamics and Control* and arXiv econ · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, how it was solved or trained, and whether the code is shared so results can be checked.

### Quiz
**Multiple choice.** What should you note in a computational economics paper?
- The model, how it was solved and whether code is shared ✓
- Only the title
- The authors' laptops

**Multiple choice.** Which journal is a leading one in the field?
- *Journal of Economic Dynamics and Control* ✓
- *Vogue*
- *Wired*

**Multiple choice.** Where are economics preprints posted?
- arXiv econ ✓
- A cookbook
- Nowhere

**Multiple choice.** Why does shared code matter in computational economics?
- Others can check and repeat the results ✓
- It looks nice
- It is required for printing

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain the difference between prediction and causal inference.
2. Weigh the benefits and risks of generative AI in economic research.
3. Reproduce a simple result from a paper with shared code.

---

# Final mastery check

Finishing all six stages makes you a capable student of computational economics. To earn the **Ascent Mastery: Computational economics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Solve a model.** Write code that solves a savings problem by value function iteration and explain the results.
3. **Agent-based project.** Build a small agent-based market and report what emerges.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why do economists need computers to study the economy?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Econometrics | Stage 6 | The Econometrics path | Free + paid |
| Macroeconomics | Stage 3 | The Macroeconomics path | Free + paid |
| Game theory | Stage 5 | The Game theory path | Free + paid |

# Bridges to other subjects

- **Economics:** the questions.
- **Computer science:** algorithms and code.
- **Mathematics:** optimisation and numerical analysis.
- **Statistics:** estimation and learning.
- **Physics:** complex systems.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by computational economists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
