---
path: Econometrics
status: draft
version: 1
drafted: 2026-11-26
template: humanities-social
---

# Econometrics

How economists learn cause and effect from data: regression and its pitfalls, instruments, discontinuities and synthetic controls, time series and forecasting, the credibility revolution, and machine learning for economics. About 150 to 200 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free online textbooks with code, classic papers and open data cover the core. You need school algebra and basic statistics. You will run every method yourself in free software such as R or Python.

# About econometrics

Econometrics uses statistics to measure economic relationships and test theories: does more schooling raise earnings, do minimum wages cost jobs, will inflation rise next year?

This path starts with why correlation is not causation, learns regression and its traps, studies clever designs for finding causes, explores time series and forecasting, examines how the field made its results more credible, and ends with machine learning and current research.

**Trivia**
- The first instrumental variable appeared in an appendix to a 1928 book about tariffs on animal and vegetable oils.
- A 1983 paper titled “Let's Take the Con Out of Econometrics” shook the field.
- Researchers estimated the effect of a tobacco tax in California by building a “synthetic California” from other states.
- Statistical results in economics journals bunch suspiciously just above the usual significance threshold.

### Timeline
- **1805 · Adrien-Marie Legendre** publishes the method of least squares.
- **1886 · Francis Galton** describes regression towards the mean.
- **1928 · Philip Wright** uses the first instrumental variable.
- **1944 · Trygve Haavelmo** sets out the probability approach to econometrics.
- **1960 · Thistlethwaite and Campbell** introduce regression discontinuity.
- **1970 · Box and Jenkins** publish their time series methods.
- **1976 · Robert Lucas** warns that policy changes can break estimated relationships.
- **1983 · Edward Leamer** challenges economists to take the “con” out of econometrics.
- **2003 · Alberto Abadie and Javier Gardeazabal** introduce the synthetic control method.
- **2021 · A Nobel Prize** recognises natural experiments and causal methods.

# What you will be able to do

At the end of this path you will know econometrics the way a strong undergraduate course expects. You will be able to:

- **Run and interpret regressions:** including their assumptions and failures.
- **Use causal designs:** experiments, instruments, discontinuities, differences and synthetic controls.
- **Analyse time series:** trends, forecasts and dynamic relationships.
- **Judge credibility:** robustness, specification searching and replication.
- **Connect to machine learning:** prediction versus causation.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Econometricians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Cause and effect.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, causal-inference

Begin with a book on experiments in policy, a free book on causal research, a friendly guide to the main tools, and free code to try them.

## Randomistas
- id: ec1 · type: read · creator: Andrew Leigh · year: 2018 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Stories of randomised experiments in medicine, policing, education and business, and why they convince where other evidence fails.

### Quiz
**Multiple choice.** What does the book tell stories of?
- Randomised experiments ✓
- Sports matches
- Nothing

**Multiple choice.** Which area features?
- Policing ✓
- Astronomy
- None

**Multiple choice.** Who wrote it?
- Andrew Leigh ✓
- Nick Huntington-Klein
- Jeffrey Wooldridge

**Multiple choice.** When was it published?
- 2018 ✓
- 1928
- 2003

## The Effect
- id: ec2 · type: read · creator: Nick Huntington-Klein · year: 2021 · length: about 25 hours
- access: free | free online
- link: https://theeffectbook.net/

### Introduction
A free book on research design and causality, using causal diagrams to decide what to control for.

### Quiz
**Multiple choice.** What does the book use to decide controls?
- Causal diagrams ✓
- Coin flips
- Nothing

**Multiple choice.** What is it about?
- Research design and causality ✓
- Cooking
- Nothing

**Multiple choice.** Who wrote “The Effect”?
- Nick Huntington-Klein ✓
- Andrew Leigh
- Edward Leamer

**Multiple choice.** Is it free online?
- Yes ✓
- No
- Only in print

## Mastering 'Metrics
- id: ec3 · type: read · creator: Joshua D. Angrist and Jörn-Steffen Pischke · year: 2014 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A lively introduction to five core tools: experiments, regression, instruments, discontinuities and differences-in-differences.

### Quiz
**Multiple choice.** How many core tools does it teach?
- Five ✓
- One
- Twenty

**Multiple choice.** Which tool is included?
- Instruments ✓
- Horoscopes
- None

**Multiple choice.** Who are the authors?
- Angrist and Pischke ✓
- Box and Jenkins
- Abadie and Gardeazabal

**Multiple choice.** When was “Mastering 'Metrics” published?
- 2014 ✓
- 2021
- 1970

## Introduction to Econometrics with R
- id: ec4 · type: course · creator: Christoph Hanck, Martin Arnold, Alexander Gerber and Martin Schmelzer · length: about 30 hours
- access: free | free online
- link: https://www.econometrics-with-r.org/

### Introduction
A free interactive book with code to reproduce standard econometric methods on real data.

### Quiz
**Multiple choice.** What does the book include?
- Code to reproduce methods ✓
- Only pictures
- Nothing

**Multiple choice.** Which language does it use?
- R ✓
- French
- None

**Multiple choice.** Who is the lead author?
- Christoph Hanck ✓
- Andrew Leigh
- Robert Lucas

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for students

---

# Stage 2: Regression
level: Explorer
intent: The workhorse and its traps.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, statistics

This stage covers a standard textbook, the founding probability approach, the danger of missing variables, and regression to the mean.

## Introductory Econometrics: A Modern Approach
- id: ec5 · type: read · creator: Jeffrey M. Wooldridge · year: 2000 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook covering regression, inference, panel data, instruments and time series with economic examples.

### Quiz
**Multiple choice.** What kind of book is it?
- A standard textbook ✓
- A novel
- A cookbook

**Multiple choice.** Which topic does it cover?
- Panel data ✓
- Gardening
- Nothing

**Multiple choice.** Who wrote “Introductory Econometrics: A Modern Approach”?
- Jeffrey M. Wooldridge ✓
- Nick Huntington-Klein
- Philip Wright

**Multiple choice.** When was the first edition?
- 2000 ✓
- 1944
- 2014

## The probability approach in econometrics
- id: ec6 · type: read · creator: Trygve Haavelmo, with free summaries · year: 1944 · length: about 3 hours
- access: free-and-paid | summaries are free

### Introduction
Economic data should be treated as outcomes of probability models, a foundation that earned a Nobel Prize.

### Quiz
**Multiple choice.** How should economic data be treated?
- As outcomes of probability models ✓
- As certain facts
- As opinions

**Multiple choice.** What did the work earn?
- A Nobel Prize ✓
- Nothing
- An Oscar

**Multiple choice.** Who wrote “The probability approach in econometrics”?
- Trygve Haavelmo ✓
- Robert Lucas
- Edward Leamer

**Multiple choice.** When was “The probability approach in econometrics” published?
- 1944 ✓
- 1928
- 1983

## Omitted variable bias
- id: ec7 · type: read · creator: Free university notes and *The Effect* · length: about 3 hours
- access: free | free online

### Introduction
Leaving out a variable linked to both cause and outcome biases a regression, like ability in studies of schooling and pay.

### Quiz
**Multiple choice.** What causes the bias?
- Leaving out a linked variable ✓
- Too much data
- Nothing

**Multiple choice.** Which example is classic?
- Ability in schooling and pay ✓
- Rain and umbrellas only
- None

**Multiple choice.** What must the missing variable be linked to?
- Both cause and outcome ✓
- Neither
- Only the outcome

**Multiple choice.** Are the notes free?
- Yes ✓
- No
- Only for economists

## Regression to the mean
- id: ec8 · type: read · creator: Free explainers and histories · year: 1886 · length: about 2 hours
- access: free | free online
- link: https://galton.org/bib/JournalItem.aspx_action=view_id=157

### Introduction
Extreme results tend to be followed by less extreme ones, which can fool people into seeing effects that are not there.

### Quiz
**Multiple choice.** What follows extreme results?
- Less extreme ones ✓
- More extreme ones
- Nothing

**Multiple choice.** What can it fool people into seeing?
- Effects that are not there ✓
- Colours
- Nothing

**Multiple choice.** Who described it?
- Francis Galton ✓
- Trygve Haavelmo
- Robert Lucas

**Multiple choice.** When?
- 1886 ✓
- 1944
- 2000

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run a wage regression on open data and interpret each coefficient.
2. Show omitted variable bias with a simulation.
3. Find regression to the mean in sports statistics.

---

# Stage 3: Designs for Causes
level: Reader
intent: Natural experiments.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, causal-inference

This stage covers instruments, discontinuities, synthetic controls and a recent warning about differences-in-differences.

## The first instrumental variable
- id: ec9 · type: read · creator: Philip G. Wright, with free histories · year: 1928 · length: about 2 hours
- access: free | free online
- link: https://dspace.gipe.ac.in/xmlui/handle/10973/24323

### Introduction
To separate supply from demand, Wright used factors that shifted only one side, inventing instrumental variables.

### Quiz
**Multiple choice.** What did Wright separate?
- Supply from demand ✓
- Water from oil
- Nothing

**Multiple choice.** What did his instruments shift?
- Only one side ✓
- Both sides
- Nothing

**Multiple choice.** What did he invent?
- Instrumental variables ✓
- Least squares
- Computers

**Multiple choice.** Which year goes with “The first instrumental variable”?
- 1928 ✓
- 1960
- 1886

## Regression discontinuity
- id: ec10 · type: read · creator: Donald Thistlethwaite and Donald Campbell, with free explainers · year: 1960 · length: about 3 hours
- access: free | free online

### Introduction
Comparing people just above and just below a cutoff, such as a test score for a scholarship, reveals its effect.

### Quiz
**Multiple choice.** Who is compared?
- People just above and below a cutoff ✓
- Random strangers
- Nobody

**Multiple choice.** Which cutoff is the classic example?
- A test score for a scholarship ✓
- Height for basketball
- None

**Multiple choice.** Who introduced the method?
- Thistlethwaite and Campbell ✓
- Box and Jenkins
- Angrist and Pischke

**Multiple choice.** When was it introduced?
- 1960 ✓
- 1928
- 2003

## Synthetic control
- id: ec11 · type: read · creator: Alberto Abadie and colleagues · year: 2003 · length: about 3 hours
- access: free-and-paid | summaries are free

### Introduction
Builds a weighted mix of untreated places that matches a treated place before a policy, then compares them afterwards.

### Quiz
**Multiple choice.** What does the method build?
- A weighted mix of untreated places ✓
- A new city
- Nothing

**Multiple choice.** When must the mix match the treated place?
- Before the policy ✓
- After the policy
- Never

**Multiple choice.** Who introduced it?
- Abadie and colleagues ✓
- Galton
- Haavelmo

**Multiple choice.** When was “Synthetic control” introduced?
- 2003 ✓
- 1960
- 2021

## Difference-in-differences with variation in treatment timing
- id: ec12 · type: read · creator: Andrew Goodman-Bacon · year: 2021 · length: about 3 hours
- access: free | free online
- link: https://www.nber.org/papers/w25018.pdf

### Introduction
When policies start at different times, the standard method can give misleading averages; newer estimators fix this.

### Quiz
**Multiple choice.** When does the standard method mislead?
- When policies start at different times ✓
- Never
- Always

**Multiple choice.** What fixes the problem?
- Newer estimators ✓
- Ignoring it
- Nothing

**Multiple choice.** Who wrote the paper?
- Andrew Goodman-Bacon ✓
- Philip Wright
- Edward Leamer

**Multiple choice.** When was “Difference-in-differences with variation in treatment timing” published?
- 2021 ✓
- 2003
- 1976

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find a natural experiment in a news story and design its analysis.
2. Estimate a discontinuity on open data.
3. When is a synthetic control convincing?

---

# Stage 4: Time Series
level: Connoisseur
intent: Data through time.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, time-series-analysis

This stage covers forecasting models, predictive causality, volatility and the warning about policy changes.

## Time Series Analysis: Forecasting and Control
- id: ec13 · type: read · creator: George Box and Gwilym Jenkins · year: 1970 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic method for identifying, fitting and checking ARIMA models to forecast series like sales or inflation.

### Quiz
**Multiple choice.** Which models does the book fit?
- ARIMA models ✓
- Fashion models
- None

**Multiple choice.** What are they used for?
- Forecasting ✓
- Painting
- Nothing

**Multiple choice.** Who wrote “Time Series Analysis: Forecasting and Control”?
- Box and Jenkins ✓
- Angrist and Pischke
- Thistlethwaite and Campbell

**Multiple choice.** When was “Time Series Analysis: Forecasting and Control” published?
- 1970 ✓
- 1944
- 2000

## Granger causality
- id: ec14 · type: read · creator: Clive Granger, with free explainers · year: 1969 · length: about 2 hours
- access: free | free online

### Introduction
One series helps predict another beyond its own past, a test of predictive rather than true causation.

### Quiz
**Multiple choice.** What does the test check?
- Whether one series helps predict another ✓
- True causation
- Nothing

**Multiple choice.** What kind of causation is it?
- Predictive ✓
- Proven
- None

**Multiple choice.** Who introduced “Granger causality”?
- Clive Granger ✓
- Robert Lucas
- Francis Galton

**Multiple choice.** Which year goes with “Granger causality”?
- 1969 ✓
- 1970
- 1886

## Volatility clustering and ARCH
- id: ec15 · type: read · creator: Nobel Prize 2003 popular information · year: 1982 · length: about 2 hours
- access: free | free online
- link: https://www.nobelprize.org/prizes/economic-sciences/2003/popular-information/

### Introduction
Calm and turbulent periods cluster in financial data; Robert Engle's ARCH models capture this changing risk.

### Quiz
**Multiple choice.** What clusters in financial data?
- Calm and turbulent periods ✓
- Holidays
- Nothing

**Multiple choice.** What do ARCH models capture?
- Changing risk ✓
- Fixed prices
- Nothing

**Multiple choice.** Who created ARCH?
- Robert Engle ✓
- George Box
- Philip Wright

**Multiple choice.** When was ARCH introduced?
- 1982 ✓
- 2003
- 1969

## The Lucas critique
- id: ec16 · type: read · creator: Robert Lucas, with free explainers · year: 1976 · length: about 2 hours
- access: free | free online

### Introduction
Relationships estimated from past data can break when policy changes, because people change how they behave.

### Quiz
**Multiple choice.** What can break estimated relationships?
- Policy changes ✓
- Rounding
- Nothing

**Multiple choice.** Why do they break?
- People change how they behave ✓
- Computers fail
- No reason

**Multiple choice.** Who made the critique?
- Robert Lucas ✓
- Clive Granger
- Trygve Haavelmo

**Multiple choice.** Which year goes with “The Lucas critique”?
- 1976 ✓
- 1982
- 1960

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit a forecasting model to inflation data and test it.
2. Explain why Granger causality is not true causation.
3. Give a modern example of the Lucas critique.

---

# Stage 5: Credibility
level: Specialist
intent: Trusting results.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, research-methodology

This stage covers a famous challenge, a test of methods against an experiment, the credibility revolution and evidence of p-hacking.

## Let's take the con out of econometrics
- id: ec17 · type: read · creator: Edward E. Leamer · year: 1983 · length: about 2 hours
- access: free-and-paid | summaries are free

### Introduction
Results that change with small choices of model are fragile; Leamer urged researchers to show how sensitive they are.

### Quiz
**Multiple choice.** What makes results fragile?
- Changing with small model choices ✓
- Large samples
- Nothing

**Multiple choice.** What did Leamer urge?
- Showing sensitivity ✓
- Hiding choices
- Nothing

**Multiple choice.** Who wrote “Let's take the con out of econometrics”?
- Edward E. Leamer ✓
- Robert Lucas
- Andrew Leigh

**Multiple choice.** When was “Let's take the con out of econometrics” published?
- 1983 ✓
- 1976
- 2010

## Evaluating the econometric evaluations of training programs
- id: ec18 · type: read · creator: Robert LaLonde · year: 1986 · length: about 2 hours
- access: free-and-paid | summaries are free

### Introduction
Standard non-experimental methods failed to reproduce what a randomised job training experiment found.

### Quiz
**Multiple choice.** What did non-experimental methods fail to do?
- Reproduce the experiment's result ✓
- Run quickly
- Nothing

**Multiple choice.** What was evaluated?
- A job training programme ✓
- A vaccine
- A football team

**Multiple choice.** Who wrote “Evaluating the econometric evaluations of training programs”?
- Robert LaLonde ✓
- Edward Leamer
- Clive Granger

**Multiple choice.** When was “Evaluating the econometric evaluations of training programs” published?
- 1986 ✓
- 1983
- 1970

## The credibility revolution in empirical economics
- id: ec19 · type: read · creator: Joshua D. Angrist and Jörn-Steffen Pischke, *Journal of Economic Perspectives* · year: 2010 · length: about 2 hours
- access: free | free online

### Introduction
Better research designs, not fancier models, made applied economics more convincing.

### Quiz
**Multiple choice.** What made economics more convincing?
- Better research designs ✓
- Fancier models alone
- Nothing

**Multiple choice.** Which journal published it?
- *Journal of Economic Perspectives* ✓
- *Vogue*
- *Nature*

**Multiple choice.** When was “The credibility revolution in empirical economics” published?
- 2010 ✓
- 1986
- 2021

**Multiple choice.** Is “The credibility revolution in empirical economics” free?
- Yes ✓
- No
- Only for members

## Star Wars: the empirics strike back
- id: ec20 · type: read · creator: Abel Brodeur and colleagues · year: 2016 · length: about 2 hours
- access: free-and-paid | summaries are free

### Introduction
Test statistics in top economics journals bunch just past significance thresholds, suggesting selective reporting.

### Quiz
**Multiple choice.** Where do test statistics bunch?
- Just past significance thresholds ✓
- At zero
- Nowhere

**Multiple choice.** What does this suggest?
- Selective reporting ✓
- Perfect honesty
- Nothing

**Multiple choice.** Who led “Star Wars: the empirics strike back”?
- Abel Brodeur ✓
- Robert LaLonde
- Edward Leamer

**Multiple choice.** When was “Star Wars: the empirics strike back” published?
- 2016 ✓
- 2010
- 1983

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Test how sensitive a published result is to model choices.
2. Why did LaLonde's paper matter so much?
3. Propose rules to reduce selective reporting.

---

# Stage 6: Machine Learning and Research
level: Expert
intent: Prediction meets causation.
gate: Score 70% or more across this stage's quizzes.
covers: econometrics, machine-learning

The final stage covers machine learning for economists, debiased estimation, replication packages, and current research.

## Machine learning: an applied econometric approach
- id: ec21 · type: read · creator: Sendhil Mullainathan and Jann Spiess, *Journal of Economic Perspectives* · year: 2017 · length: about 2 hours
- access: free | free online

### Introduction
Machine learning excels at prediction, not at estimating causal effects, and economists should use it accordingly.

### Quiz
**Multiple choice.** What does machine learning excel at?
- Prediction ✓
- Causal effects
- Nothing

**Multiple choice.** What should economists do?
- Use it accordingly ✓
- Ignore it
- Use it for everything

**Multiple choice.** Who wrote “Machine learning: an applied econometric approach”?
- Mullainathan and Spiess ✓
- Box and Jenkins
- Angrist and Pischke

**Multiple choice.** When was “Machine learning: an applied econometric approach” published?
- 2017 ✓
- 2016
- 2010

## Double/debiased machine learning
- id: ec22 · type: read · creator: Victor Chernozhukov and colleagues · year: 2018 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/1608.00060

### Introduction
Uses machine learning for nuisance parts of a model while keeping valid estimates of a causal effect.

### Quiz
**Multiple choice.** What is machine learning used for here?
- Nuisance parts of a model ✓
- Writing papers
- Nothing

**Multiple choice.** What stays valid?
- Estimates of a causal effect ✓
- Nothing
- Only forecasts

**Multiple choice.** Who led “Double/debiased machine learning”?
- Victor Chernozhukov ✓
- Sendhil Mullainathan
- Robert Engle

**Multiple choice.** When was “Double/debiased machine learning” published?
- 2018 ✓
- 2017
- 2003

## AEA Data and Code Availability Policy
- id: ec23 · type: read · creator: American Economic Association Data Editor · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://www.aeaweb.org/journals/data/data-code-policy

### Introduction
Journals now check that data and code reproduce published results before papers appear.

### Quiz
**Multiple choice.** What do journals now check?
- That data and code reproduce results ✓
- Spelling only
- Nothing

**Multiple choice.** When are checks done?
- Before papers appear ✓
- Never
- Decades later

**Multiple choice.** Who sets the policy?
- The American Economic Association ✓
- A bank
- A tabloid

**Multiple choice.** When was the policy introduced?
- 2019 ✓
- 2010
- 1986

## Reading current research
- id: ec24 · type: read · creator: *Econometrica*, *Journal of Econometrics* and NBER working papers · length: ongoing
- access: free-and-paid | many working papers are free

### Introduction
Choose a question from this path and read a recent paper, noting its identification strategy and robustness checks.

### Quiz
**Multiple choice.** What should you note in an econometrics paper?
- Identification strategy and robustness checks ✓
- Only the title
- Nothing

**Multiple choice.** Which journal is a leading one?
- *Econometrica* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Where are many working papers posted?
- NBER ✓
- A cookbook
- Nowhere

**Multiple choice.** Are many working papers free?
- Yes ✓
- No
- Never

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare a machine learning model and a regression on the same data.
2. Reproduce a published result from its replication package.
3. Summarise a recent econometrics paper for a policymaker.

---

# Final mastery check

Finishing all six stages makes you a capable student of econometrics. To earn the **Ascent Mastery: Econometrics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Empirical project.** Answer a causal question with open data and a clear design.
3. **Replication.** Reproduce and stress-test a published result.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can we know a policy worked without an experiment?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Statistics | Stage 2 | The Statistics path | Free + paid |
| Microeconomics | Stage 3 | The Microeconomics path | Free + paid |
| Macroeconomics | Stage 4 | The Macroeconomics path | Free + paid |

# Bridges to other subjects

- **Statistics:** inference.
- **Economics:** theory and policy.
- **Public health:** evaluating programmes.
- **Computer science:** machine learning.
- **Political science:** natural experiments.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by econometricians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
