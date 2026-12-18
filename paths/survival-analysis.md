---
path: Survival analysis
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Survival analysis

The statistics of time until an event: censored data, life tables and survival curves, comparing groups with the log-rank test, hazards and proportional hazards regression, competing risks, counting processes, reliability of machines and modern machine learning for time-to-event data. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free tutorial, a free-to-audit course, a free series of journal articles, historic papers and free research papers cover the core. You need a first course in statistics; some probability, regression and free software such as R help.

# About survival analysis

Survival analysis studies how long it takes for something to happen, such as death, recovery, the failure of a machine or a customer leaving. Its special challenge is censoring: for many people or objects, the event has not happened yet when the study ends, but they still carry information.

This path starts with friendly books, a free tutorial and a course, reads early work from Bernoulli to the life-table method, studies survival curves and the log-rank test, learns hazard regression and competing risks, meets counting processes and reliability, and ends with machine learning, careful interpretation and current research.

**Trivia**
- In 1760 Daniel Bernoulli calculated how much smallpox inoculation would add to life expectancy, an early analysis of competing causes of death.
- Edward Kaplan and Paul Meier sent similar papers to the same journal; the editor, John Tukey, persuaded them to combine them.
- David Cox's 1972 paper on proportional hazards is among the most cited statistics papers ever written.
- The same methods that study patient survival are used to predict when jet engines, light bulbs and phone batteries will fail.

### Timeline
- **1760 · Daniel Bernoulli** analyses the effect of smallpox inoculation on survival.
- **1926 · Major Greenwood** gives a formula for the uncertainty of life-table survival.
- **1950 · Joseph Berkson and Robert Gage** set out the life-table method for cancer survival.
- **1951 · Waloddi Weibull** proposes a flexible distribution for failure times.
- **1958 · Edward Kaplan and Paul Meier** publish the product-limit survival estimator.
- **1966 · Nathan Mantel** proposes the test now called the log-rank test.
- **1972 · David Cox** introduces proportional hazards regression.
- **1978 · Odd Aalen** builds survival analysis on counting processes.
- **1999 · Jason Fine and Robert Gray** model competing risks with subdistribution hazards.
- **2008 · Hemant Ishwaran and colleagues** introduce random survival forests.

# What you will be able to do

At the end of this path you will know survival analysis the way a strong graduate course in biostatistics expects. You will be able to:

- **Handle censoring:** types of censoring and why ignoring it misleads.
- **Estimate survival:** life tables, Kaplan–Meier curves and Nelson–Aalen hazards.
- **Compare and model:** the log-rank test and proportional hazards regression with checks.
- **Treat complex data:** competing risks, time-varying covariates and recurrent events.
- **Use modern tools wisely:** machine learning for survival and careful interpretation of hazards.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Biostatisticians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Time until an event.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, biostatistics

Begin with a self-study textbook, a free tutorial in R, a free-to-audit course and a free series of articles for clinicians.

## Survival Analysis: A Self-Learning Text
- id: qnu1 · type: read · creator: David Kleinbaum and Mitchel Klein · year: 1996 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A gentle textbook in a two-column self-study format, with lecture notes on one side and explanations on the other.

### Quiz
**Multiple choice.** What format does Kleinbaum and Klein's textbook use?
- A two-column self-study format ✓
- A comic strip
- A crossword

**Multiple choice.** Who is Kleinbaum and Klein's textbook written for?
- Self-learners ✓
- Only professors
- Children under five

**Multiple choice.** Who wrote “Survival Analysis: A Self-Learning Text” with Mitchel Klein?
- David Kleinbaum ✓
- David Collett
- Emily Zabor

**Multiple choice.** Which year was Kleinbaum's self-learning text first published?
- 1996 ✓
- 1994
- 2003

## Survival Analysis in R
- id: qnu2 · type: read · creator: Emily Zabor · year: 2018 · length: about 4 hours
- access: free | free online

### Introduction
A free step-by-step tutorial that fits survival curves, log-rank tests and hazard models in R with real data.

### Quiz
**Multiple choice.** Which programming language does Zabor's tutorial use?
- R ✓
- Python
- C++

**Multiple choice.** Which test for comparing groups does Zabor's tutorial run?
- The log-rank test ✓
- The Turing test
- A driving test

**Multiple choice.** Who wrote the “Survival Analysis in R” tutorial?
- Emily Zabor ✓
- David Kleinbaum
- Terry Therneau

**Multiple choice.** Which year did Zabor publish her tutorial?
- 2018 ✓
- 2008
- 1996

## Survival Analysis in R for Public Health
- id: qnu3 · type: course · creator: Imperial College London on Coursera · length: about 15 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/survival-analysis-r-public-health

### Introduction
A short course using hospital data to teach survival curves, hazard models and model checking.

### Quiz
**Multiple choice.** Which university offers “Survival Analysis in R for Public Health”?
- Imperial College London ✓
- Stanford University
- University of Tokyo

**Multiple choice.** What kind of data does the Imperial survival course use?
- Hospital data ✓
- Football scores
- Weather records

**Multiple choice.** What do learners check in the Imperial course after fitting models?
- Model assumptions ✓
- Their emails
- Train times

**Multiple choice.** How can you take the Imperial survival course?
- Free to audit ✓
- Only in person
- Only with a degree

## Survival analysis part I: basic concepts and first analyses
- id: qnu4 · type: read · creator: Taane Clark, Michael Bradburn, Sharon Love and Douglas Altman, *British Journal of Cancer* · year: 2003 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC2394262/

### Introduction
The first of a free four-part series explaining censoring, survival curves and the log-rank test for clinical researchers.

### Quiz
**Multiple choice.** How many parts does the Clark and colleagues survival series have?
- Four ✓
- Two
- Ten

**Multiple choice.** Which idea about incomplete follow-up does part I explain?
- Censoring ✓
- Inflation
- Translation

**Multiple choice.** Which journal published the survival analysis series?
- *British Journal of Cancer* ✓
- *Nature Physics*
- *Econometrica*

**Multiple choice.** Which year was “Survival analysis part I” published?
- 2003 ✓
- 1996
- 2018

---

# Stage 2: Life Tables and Early Methods
level: Explorer
intent: From smallpox to cancer registries.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, demography

This stage covers Bernoulli's smallpox analysis, Greenwood's formula, the Berkson–Gage life-table method and relative survival.

## An attempt at a new analysis of the mortality caused by smallpox
- id: qnu5 · type: read · creator: Daniel Bernoulli, with free explainers · year: 1760 · length: about 2 hours
- access: free | free explainers online
- link: https://www.semel.ucla.edu/sites/default/files/publications/Bernoulli%26Blower.pdf

### Introduction
Bernoulli calculated how many years of life inoculation against smallpox would add, an early study of competing causes of death.

### Quiz
**Multiple choice.** Which disease did Bernoulli study in 1760?
- Smallpox ✓
- Malaria
- Cholera

**Multiple choice.** Which prevention method did Bernoulli weigh up?
- Inoculation ✓
- Quarantine
- Surgery

**Multiple choice.** Which modern idea did Bernoulli's analysis anticipate?
- Competing causes of death ✓
- Germ theory
- Antibiotics

**Multiple choice.** Which year did Bernoulli present his smallpox analysis?
- 1760 ✓
- 1926
- 1950

## The natural duration of cancer
- id: qnu6 · type: read · creator: Major Greenwood, with free explainers · year: 1926 · length: about 2 hours
- access: free | free explainers online

### Introduction
Greenwood's report gave the formula still used to measure the uncertainty of survival estimates from life tables.

### Quiz
**Multiple choice.** What does Greenwood's formula measure?
- The uncertainty of survival estimates ✓
- Tumour size
- Hospital costs

**Multiple choice.** Which disease was Greenwood's report about?
- Cancer ✓
- Tuberculosis
- Influenza

**Multiple choice.** Which estimates is Greenwood's formula still used with?
- Kaplan–Meier and life-table estimates ✓
- Election polls
- Weather forecasts

**Multiple choice.** Which year did Greenwood publish “The natural duration of cancer”?
- 1926 ✓
- 1950
- 1760

## Calculation of survival rates for cancer
- id: qnu7 · type: read · creator: Joseph Berkson and Robert Gage, with free explainers · year: 1950 · length: about 2 hours
- access: free | free explainers online

### Introduction
Berkson and Gage set out the life-table method for patients followed for different lengths of time at the Mayo Clinic.

### Quiz
**Multiple choice.** At which clinic did Berkson and Gage work?
- The Mayo Clinic ✓
- The Cleveland Clinic
- Great Ormond Street

**Multiple choice.** Which method did Berkson and Gage set out?
- The life-table method ✓
- The lasso
- Gene editing

**Multiple choice.** Why did patients in Berkson and Gage's data need special methods?
- They were followed for different lengths of time ✓
- They all died on one day
- They had no records

**Multiple choice.** Which year did Berkson and Gage publish their method?
- 1950 ✓
- 1958
- 1926

## Maximum utilization of the life table method in analyzing survival
- id: qnu8 · type: read · creator: Sidney Cutler and Fred Ederer, with free explainers · year: 1958 · length: about 2 hours
- access: free | free explainers online

### Introduction
Cutler and Ederer showed how to use all follow-up data in life tables and how to compare survival with that of the general population.

### Quiz
**Multiple choice.** What did Cutler and Ederer compare patient survival with?
- The general population ✓
- Laboratory mice
- Nothing

**Multiple choice.** Which data did Cutler and Ederer aim to use fully?
- All follow-up data ✓
- Only the first year
- Only deaths

**Multiple choice.** What is survival compared with the general population called?
- Relative survival ✓
- Absolute zero
- Net profit

**Multiple choice.** Which year did Cutler and Ederer publish their life-table paper?
- 1958 ✓
- 1950
- 1966

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a life table by hand from a small cohort with censoring.
2. Compute a Greenwood confidence interval for one-year survival.
3. Explain why dropping censored patients biases survival estimates.

---

# Stage 3: Curves and Comparisons
level: Reader
intent: Estimating and testing survival.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, statistical-inference

This stage covers the log-rank test, the Nelson–Aalen approach, a practical medical textbook and a classic theory book.

## Evaluation of survival data and two new rank order statistics arising in its consideration
- id: qnu9 · type: read · creator: Nathan Mantel, with free explainers · year: 1966 · length: about 2 hours
- access: free | free explainers online

### Introduction
Mantel proposed the rank test now known as the log-rank test, the standard way to compare survival curves between groups.

### Quiz
**Multiple choice.** What is Mantel's test for comparing survival curves now called?
- The log-rank test ✓
- The t-test
- The breath test

**Multiple choice.** What does the log-rank test compare?
- Survival curves between groups ✓
- Prices between shops
- Heights between parents

**Multiple choice.** Which kind of statistics did Mantel's 1966 paper propose?
- Rank order statistics ✓
- Sports statistics
- Census statistics

**Multiple choice.** Which year did Mantel propose the log-rank test?
- 1966 ✓
- 1972
- 1958

## Nonparametric inference for a family of counting processes
- id: qnu10 · type: read · creator: Odd Aalen, *Annals of Statistics* · year: 1978 · length: about 4 hours
- access: free | free online
- link: https://www.projecteuclid.org/euclid.aos/1176344247

### Introduction
Aalen built survival analysis on counting processes and martingales, giving the Nelson–Aalen estimator a solid theory.

### Quiz
**Multiple choice.** Which estimator of cumulative hazard gained a solid theory from Aalen's paper?
- The Nelson–Aalen estimator ✓
- The sample mean
- The lasso

**Multiple choice.** Which processes did Aalen build survival analysis on?
- Counting processes ✓
- Manufacturing processes
- Legal processes

**Multiple choice.** Which country was Odd Aalen from?
- Norway ✓
- Portugal
- Egypt

**Multiple choice.** Which year did Aalen publish his counting process paper?
- 1978 ✓
- 1966
- 1982

## Modelling Survival Data in Medical Research
- id: qnu11 · type: read · creator: David Collett · year: 1994 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical textbook for medical researchers covering estimation, comparison, hazard models and model checking with many examples.

### Quiz
**Multiple choice.** Which researchers is Collett's textbook written for?
- Medical researchers ✓
- Astronomers
- Lawyers

**Multiple choice.** What does Collett's textbook include many of?
- Examples ✓
- Maps
- Poems

**Multiple choice.** Who wrote “Modelling Survival Data in Medical Research”?
- David Collett ✓
- David Kleinbaum
- John Kalbfleisch

**Multiple choice.** Which year was Collett's textbook first published?
- 1994 ✓
- 1980
- 2000

## The Statistical Analysis of Failure Time Data
- id: qnu12 · type: read · creator: John Kalbfleisch and Ross Prentice · year: 1980 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic theory book on likelihood methods for censored data, hazard regression and failure times in medicine and engineering.

### Quiz
**Multiple choice.** Which methods for censored data does Kalbfleisch and Prentice develop?
- Likelihood methods ✓
- Divination
- Spelling methods

**Multiple choice.** Which two fields supply Kalbfleisch and Prentice's failure-time examples?
- Medicine and engineering ✓
- Music and dance
- Farming and fishing

**Multiple choice.** Who wrote “The Statistical Analysis of Failure Time Data” with Ross Prentice?
- John Kalbfleisch ✓
- David Collett
- Odd Aalen

**Multiple choice.** Which year was Kalbfleisch and Prentice first published?
- 1980 ✓
- 1994
- 1978

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw a Kaplan–Meier curve for two groups using free software.
2. Run a log-rank test and explain the result in plain words.
3. Estimate a cumulative hazard with the Nelson–Aalen estimator.

---

# Stage 4: Hazard Regression
level: Connoisseur
intent: Covariates, checks and competing risks.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, regression-analysis

This stage covers extending the Cox model, residuals for checking proportional hazards, competing risks and flexible parametric models.

## Modeling Survival Data: Extending the Cox Model
- id: qnu13 · type: read · creator: Terry Therneau and Patricia Grambsch · year: 2000 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical book by the author of R's survival package, covering time-varying covariates, frailty and residual checks.

### Quiz
**Multiple choice.** Which software package did Terry Therneau write?
- R's survival package ✓
- Microsoft Word
- Photoshop

**Multiple choice.** Which shared random effects does Therneau and Grambsch's book cover?
- Frailty models ✓
- Fashion models
- Clay models

**Multiple choice.** Who wrote “Modeling Survival Data: Extending the Cox Model” with Terry Therneau?
- Patricia Grambsch ✓
- David Collett
- Emily Zabor

**Multiple choice.** Which year was Therneau and Grambsch's book published?
- 2000 ✓
- 1980
- 2008

## Partial residuals for the proportional hazards regression model
- id: qnu14 · type: read · creator: David Schoenfeld, *Biometrika* · year: 1982 · length: about 2 hours
- access: free | free explainers online

### Introduction
Schoenfeld introduced residuals that reveal whether a covariate's effect changes over time, breaking the proportional hazards assumption.

### Quiz
**Multiple choice.** Which assumption do Schoenfeld residuals help check?
- Proportional hazards ✓
- Normal heights
- Equal prices

**Multiple choice.** What do Schoenfeld residuals reveal about a covariate's effect?
- Whether it changes over time ✓
- Its colour
- Its cost

**Multiple choice.** Which journal published Schoenfeld's residuals paper?
- *Biometrika* ✓
- *The Lancet*
- *Econometrica*

**Multiple choice.** Which year did Schoenfeld publish his residuals?
- 1982 ✓
- 1999
- 1972

## A proportional hazards model for the subdistribution of a competing risk
- id: qnu15 · type: read · creator: Jason Fine and Robert Gray, with free explainers · year: 1999 · length: about 3 hours
- access: free | free explainers online

### Introduction
Fine and Gray modelled the chance of one type of event when other events can get in the way, such as death before relapse.

### Quiz
**Multiple choice.** What can get in the way of the event of interest in competing risks?
- Other events, such as death ✓
- Paperwork
- Bad weather only

**Multiple choice.** Which hazard did Fine and Gray model?
- The subdistribution hazard ✓
- The fire hazard
- The road hazard

**Multiple choice.** Which journal published the Fine and Gray model?
- *Journal of the American Statistical Association* ✓
- *Biometrika*
- *Nature*

**Multiple choice.** Which year did Fine and Gray publish their model?
- 1999 ✓
- 1982
- 2002

## Flexible parametric proportional-hazards and proportional-odds models for censored survival data
- id: qnu16 · type: read · creator: Patrick Royston and Mahesh Parmar, with free explainers · year: 2002 · length: about 3 hours
- access: free | free explainers online

### Introduction
Royston and Parmar used smooth spline curves for the baseline hazard, making it easy to predict and extrapolate survival.

### Quiz
**Multiple choice.** What did Royston and Parmar use for the baseline hazard?
- Smooth spline curves ✓
- Straight lines only
- Random guesses

**Multiple choice.** What do Royston–Parmar models make easy?
- Predicting and extrapolating survival ✓
- Printing posters
- Counting votes

**Multiple choice.** Who developed flexible parametric survival models with Patrick Royston?
- Mahesh Parmar ✓
- Robert Gray
- David Schoenfeld

**Multiple choice.** Which year did Royston and Parmar publish their models?
- 2002 ✓
- 1999
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit a hazard regression model and interpret a hazard ratio.
2. Plot Schoenfeld residuals and judge the proportional hazards assumption.
3. Explain why one minus Kaplan–Meier overstates risk when there are competing risks.

---

# Stage 5: Processes and Reliability
level: Specialist
intent: The theory and the machines.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, probability-theory

This stage covers counting process theory, recurrent events, event history analysis and the reliability of products.

## Cox's regression model for counting processes: a large sample study
- id: qnu17 · type: read · creator: Per Kragh Andersen and Richard Gill, *Annals of Statistics* · year: 1982 · length: about 4 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.aos/1176345976

### Introduction
Andersen and Gill proved large-sample results for hazard regression using counting processes, also handling recurrent events.

### Quiz
**Multiple choice.** Which kind of events can the Andersen–Gill model handle?
- Recurrent events ✓
- Only single deaths
- No events

**Multiple choice.** Which processes did Andersen and Gill use for their theory?
- Counting processes ✓
- Political processes
- Printing processes

**Multiple choice.** Which journal published the Andersen–Gill paper?
- *Annals of Statistics* ✓
- *Biometrika*
- *The Lancet*

**Multiple choice.** Which year did Andersen and Gill publish their paper?
- 1982 ✓
- 1978
- 1993

## Statistical Models Based on Counting Processes
- id: qnu18 · type: read · creator: Per Kragh Andersen, Ørnulf Borgan, Richard Gill and Niels Keiding · year: 1993 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
The definitive theory book on survival analysis through counting processes and martingales, from a Scandinavian and Dutch team.

### Quiz
**Multiple choice.** Which mathematical objects underlie the theory in Andersen, Borgan, Gill and Keiding?
- Counting processes and martingales ✓
- Triangles and circles
- Words and sentences

**Multiple choice.** Which regions did the authors of “Statistical Models Based on Counting Processes” come from?
- Scandinavia and the Netherlands ✓
- South America
- East Africa

**Multiple choice.** Who led “Statistical Models Based on Counting Processes”?
- Per Kragh Andersen ✓
- Odd Aalen
- William Meeker

**Multiple choice.** Which year was “Statistical Models Based on Counting Processes” published?
- 1993 ✓
- 2008
- 1982

## Survival and Event History Analysis: A Process Point of View
- id: qnu19 · type: read · creator: Odd Aalen, Ørnulf Borgan and Håkon Gjessing · year: 2008 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A modern book that treats survival and repeated events as processes over time, with chapters on causal reasoning.

### Quiz
**Multiple choice.** How does Aalen, Borgan and Gjessing's book treat survival and repeated events?
- As processes over time ✓
- As fixed snapshots
- As poetry

**Multiple choice.** Which kind of reasoning gets chapters in Aalen, Borgan and Gjessing?
- Causal reasoning ✓
- Legal reasoning
- Moral reasoning only

**Multiple choice.** Who wrote “Survival and Event History Analysis” with Ørnulf Borgan and Håkon Gjessing?
- Odd Aalen ✓
- Per Kragh Andersen
- John Kalbfleisch

**Multiple choice.** Which year was Aalen, Borgan and Gjessing's book published?
- 2008 ✓
- 1993
- 2018

## Statistical Methods for Reliability Data
- id: qnu20 · type: read · creator: William Meeker and Luis Escobar · year: 1998 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard book on product reliability, using survival methods to analyse failure times of components and accelerated life tests.

### Quiz
**Multiple choice.** What does Meeker and Escobar's book analyse?
- Failure times of products and components ✓
- Exam marks
- Election results

**Multiple choice.** Which tests speed up failures under harsh conditions?
- Accelerated life tests ✓
- Speed-reading tests
- Blood tests

**Multiple choice.** Who wrote “Statistical Methods for Reliability Data” with Luis Escobar?
- William Meeker ✓
- Terry Therneau
- Odd Aalen

**Multiple choice.** Which year was Meeker and Escobar's book first published?
- 1998 ✓
- 1993
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a survival process as a counting process with an intensity.
2. Analyse repeated hospital admissions as recurrent events.
3. Fit a Weibull model to component failure times and estimate median life.

---

# Stage 6: Modern Methods and Research
level: Expert
intent: Machine learning and careful interpretation.
gate: Score 70% or more across this stage's quizzes.
covers: survival-analysis, machine-learning

The final stage covers random survival forests, deep learning for survival, the pitfalls of hazard ratios and current research.

## Random survival forests
- id: qnu21 · type: read · creator: Hemant Ishwaran, Udaya Kogalur, Eugene Blackstone and Michael Lauer, *Annals of Applied Statistics* · year: 2008 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1214/08-AOAS169

### Introduction
Ishwaran and colleagues adapted random forests to censored data, predicting survival without assuming proportional hazards.

### Quiz
**Multiple choice.** Which machine learning method did Ishwaran and colleagues adapt to censored data?
- Random forests ✓
- Linear programming
- Bubble sort

**Multiple choice.** Which assumption do random survival forests avoid?
- Proportional hazards ✓
- Addition
- Counting

**Multiple choice.** Which journal published “Random survival forests”?
- *Annals of Applied Statistics* ✓
- *Biometrika*
- *Nature*

**Multiple choice.** Which year was “Random survival forests” published?
- 2008 ✓
- 2018
- 1999

## DeepSurv: personalized treatment recommender system using a Cox proportional hazards deep neural network
- id: qnu22 · type: read · creator: Jared Katzman and colleagues, *BMC Medical Research Methodology* · year: 2018 · length: about 3 hours
- access: free | free online
- link: https://link.springer.com/article/10.1186/s12874-018-0482-1

### Introduction
DeepSurv replaced the linear part of a hazard model with a neural network and used it to suggest personalised treatments.

### Quiz
**Multiple choice.** What did DeepSurv replace the linear part of a hazard model with?
- A neural network ✓
- A lookup table
- A coin toss

**Multiple choice.** What did DeepSurv's authors use their model to suggest?
- Personalised treatments ✓
- Holiday destinations
- Book titles

**Multiple choice.** Which journal published DeepSurv?
- *BMC Medical Research Methodology* ✓
- *Annals of Statistics*
- *The Lancet*

**Multiple choice.** Which year was DeepSurv published in a journal?
- 2018 ✓
- 2008
- 2010

## The hazards of hazard ratios
- id: qnu23 · type: read · creator: Miguel Hernán, *Epidemiology* · year: 2010 · length: about 1 hour
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC3653612

### Introduction
Hernán warns that hazard ratios can change over time and mislead about cause and effect, and urges reporting survival curves instead.

### Quiz
**Multiple choice.** What does Hernán urge researchers to report instead of only hazard ratios?
- Survival curves ✓
- Press releases
- Sample sizes only

**Multiple choice.** Why can hazard ratios mislead, according to Hernán?
- They can change over time and hide selection ✓
- They are always zero
- They use letters

**Multiple choice.** Which journal published “The hazards of hazard ratios”?
- *Epidemiology* ✓
- *Biometrika*
- *Science*

**Multiple choice.** Which year did Hernán publish “The hazards of hazard ratios”?
- 2010 ✓
- 2018
- 2002

## Reading current research
- id: qnu24 · type: read · creator: *Lifetime Data Analysis*, *Statistics in Medicine* and arXiv stat.ME · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper on time-to-event methods, noting how censoring was handled and how results were checked.

### Quiz
**Multiple choice.** Which journal specialises in time-to-event methods?
- *Lifetime Data Analysis* ✓
- *Vogue*
- *Journal of Symbolic Logic*

**Multiple choice.** What should you note first about a survival paper's data?
- How censoring was handled ✓
- The font
- The page count

**Multiple choice.** Why compare a new survival method with Kaplan–Meier and Cox models?
- They are the standard benchmarks ✓
- They are always wrong
- Journals require it by law

**Multiple choice.** Do many survival analysis papers have free preprints?
- Yes ✓
- No
- Only before 1958

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Fit a random survival forest and compare it with a hazard regression model.
2. Rewrite a paper's hazard ratio result as survival curves and absolute risks.
3. Summarise a recent survival analysis paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of survival analysis. To earn the **Ascent Mastery: Survival analysis** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Analysis portfolio.** Carry out and report ten survival analyses on free data sets, from life tables to competing risks.
3. **Data project.** Analyse a real time-to-event data set, check every assumption and write an honest report.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can people still alive at the end of a study tell us about survival?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Biostatistics | Stage 1 | The Biostatistics path | Free + paid |
| Epidemiology | Stage 6 | The Epidemiology path | Free + paid |
| Regression analysis | Stage 4 | The Regression analysis path | Free + paid |

# Bridges to other subjects

- **Medicine:** clinical trials and prognosis.
- **Engineering:** reliability of products.
- **Demography:** life tables and mortality.
- **Economics:** unemployment spells.
- **Business:** customer churn.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by biostatisticians from more than one country
- [ ] Every worked number checked by recalculation
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
