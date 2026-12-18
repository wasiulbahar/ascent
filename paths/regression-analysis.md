---
path: Regression analysis
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Regression analysis

The workhorse of data analysis: fitting lines and curves to data, least squares and its history, checking models and spotting influential points, generalised linear models for counts and yes-or-no outcomes, regularisation and robust methods, and the debate between explaining and predicting. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free online course, a free-to-audit course, a textbook with a free PDF, historic papers and free explainers cover the core. You need school algebra and a first course in statistics; some linear algebra and free software such as R or Python help.

# About regression analysis

Regression analysis models how an outcome changes with one or more explanatory variables. It began with astronomers fitting orbits, grew through studies of heredity and economics, and is now used everywhere from medicine and economics to engineering and machine learning.

This path starts with friendly modern books and free courses, reads Legendre, Gauss and Yule, studies the linear model and its diagnostics, extends it to generalised linear models, meets ridge, lasso, quantile and robust regression, and ends with flexible models, the debate between explaining and predicting, and current research.

**Trivia**
- Legendre and Gauss argued over who invented least squares; Gauss said he had used it since 1795.
- Francis Galton coined the word regression after seeing that tall parents tend to have children closer to average height.
- Anscombe's quartet is four data sets with the same means, variances and fitted line, yet they look completely different when plotted.
- The lasso, published by Robert Tibshirani in 1996, became one of the most cited papers in statistics.

### Timeline
- **1805 · Adrien-Marie Legendre** publishes the method of least squares.
- **1809 · Carl Friedrich Gauss** links least squares to the normal distribution.
- **1897 · George Udny Yule** develops multiple regression with several variables.
- **1958 · David Cox** introduces regression for yes-or-no outcomes.
- **1964 · Peter Huber** founds robust estimation.
- **1970 · Arthur Hoerl and Robert Kennard** propose ridge regression.
- **1972 · John Nelder and Robert Wedderburn** unify models as generalised linear models.
- **1978 · Roger Koenker and Gilbert Bassett** introduce quantile regression.
- **1996 · Robert Tibshirani** introduces the lasso.
- **2010 · Galit Shmueli** separates explaining from predicting.

# What you will be able to do

At the end of this path you will know regression analysis the way a strong undergraduate or early graduate course expects. You will be able to:

- **Fit and interpret linear models:** least squares, coefficients, uncertainty and prediction.
- **Check models:** residuals, influential points, transformations and assumptions.
- **Use generalised linear models:** logistic, Poisson and other links.
- **Regularise and robustify:** ridge, lasso, quantile and robust regression.
- **Judge models wisely:** prediction versus explanation, and honest reporting.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Statisticians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Drawing lines through data.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, statistics

Begin with a modern book full of real examples, a free-to-audit course, a free online course and a standard reference textbook.

## Regression and Other Stories
- id: qgo1 · type: read · creator: Andrew Gelman, Jennifer Hill and Aki Vehtari · year: 2020 · length: about 40 hours
- access: free-and-paid | a free PDF is available from the authors
- link: https://users.aalto.fi/~ave/ROS.pdf

### Introduction
A modern, story-driven textbook on regression with real examples, simulation and honest discussion of what models can and cannot tell us.

### Quiz
**Multiple choice.** Which technique do Gelman, Hill and Vehtari use often to understand models?
- Simulation ✓
- Astrology
- Guesswork

**Multiple choice.** What style is “Regression and Other Stories” known for?
- Story-driven with real examples ✓
- Pure formulas with no data
- Poetry

**Multiple choice.** Who wrote “Regression and Other Stories” with Jennifer Hill and Aki Vehtari?
- Andrew Gelman ✓
- Leo Breiman
- Robert Tibshirani

**Multiple choice.** Which year was “Regression and Other Stories” published?
- 2020 ✓
- 2006
- 1966

## Regression Models
- id: qgo2 · type: course · creator: Brian Caffo, Johns Hopkins University on Coursera · length: about 20 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/regression-models

### Introduction
A short course on linear models, residuals, multiple regression and generalised linear models, taught with R.

### Quiz
**Multiple choice.** Which programming language is used in Caffo's “Regression Models” course?
- R ✓
- COBOL
- Fortran

**Multiple choice.** Which university offers Caffo's course?
- Johns Hopkins University ✓
- Kyoto University
- University of Cape Town

**Multiple choice.** Who teaches “Regression Models” on Coursera?
- Brian Caffo ✓
- Andrew Gelman
- John Nelder

**Multiple choice.** How can you take Caffo's course?
- Free to audit ✓
- Only with a degree
- Only in person

## STAT 501: Regression Methods
- id: qgo3 · type: course · creator: Penn State Department of Statistics · length: about 40 hours
- access: free | free online
- link: https://online.stat.psu.edu/stat501/

### Introduction
A complete free online course covering simple and multiple regression, model building, diagnostics and remedies.

### Quiz
**Multiple choice.** Which university's statistics department offers STAT 501 online?
- Penn State ✓
- Oxford
- Delhi University

**Multiple choice.** Which steps does STAT 501 include after fitting?
- Diagnostics and remedies ✓
- Cooking and cleaning
- Voting and polling

**Multiple choice.** What kind of regression follows simple regression in STAT 501?
- Multiple regression ✓
- Musical regression
- No regression

**Multiple choice.** How can you read STAT 501?
- Free online ✓
- Only on paper
- Only with a paid subscription

## Applied Linear Statistical Models
- id: qgo4 · type: read · creator: John Neter, William Wasserman and later Michael Kutner and colleagues · year: 1974 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A long-running standard textbook on regression and analysis of variance, full of worked examples from business and science.

### Quiz
**Multiple choice.** Which other topic joins regression in “Applied Linear Statistical Models”?
- Analysis of variance ✓
- Organic chemistry
- Poetry

**Multiple choice.** What is the Neter and Kutner textbook full of?
- Worked examples ✓
- Cartoons
- Maps

**Multiple choice.** Who later led new editions of “Applied Linear Statistical Models”?
- Michael Kutner ✓
- Andrew Gelman
- Peter Huber

**Multiple choice.** Which year did “Applied Linear Statistical Models” first appear?
- 1974 ✓
- 1966
- 2004

---

# Stage 2: Least Squares and Its Origins
level: Explorer
intent: Orbits, heredity and correlation.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, statistical-inference

This stage covers Legendre's least squares, Gauss's orbit theory, Yule's multiple regression and a history of statistics.

## New methods for the determination of the orbits of comets
- id: qgo5 · type: read · creator: Adrien-Marie Legendre · year: 1805 · length: about 2 hours
- access: free | free online

### Introduction
An appendix to this book on comets gave the first published account of the method of least squares.

### Quiz
**Multiple choice.** Which method did Legendre's appendix first publish?
- Least squares ✓
- Long division
- Bubble sort

**Multiple choice.** Which objects' orbits was Legendre's book about?
- Comets ✓
- Electrons
- Satellites

**Multiple choice.** Where in the book did Legendre describe least squares?
- In an appendix ✓
- On the cover
- In the index

**Multiple choice.** Which year did Legendre publish least squares?
- 1805 ✓
- 1809
- 1897

## Theory of the motion of heavenly bodies
- id: qgo6 · type: read · creator: Carl Friedrich Gauss · year: 1809 · length: about 4 hours
- access: free | free online
- link: https://archive.org/details/theoryofmotionof00gaus

### Introduction
Gauss justified least squares using the normal distribution of errors and claimed he had used the method since 1795.

### Quiz
**Multiple choice.** Which distribution of errors did Gauss use to justify least squares?
- The normal distribution ✓
- The uniform distribution
- The Poisson distribution

**Multiple choice.** Who had published least squares four years before Gauss's book?
- Adrien-Marie Legendre ✓
- Isaac Newton
- Francis Galton

**Multiple choice.** Which dwarf planet's orbit did Gauss famously predict?
- Ceres ✓
- Pluto
- Eris

**Multiple choice.** Which year did Gauss publish his theory of heavenly motion?
- 1809 ✓
- 1805
- 1886

## On the theory of correlation
- id: qgo7 · type: read · creator: George Udny Yule, *Journal of the Royal Statistical Society* · year: 1897 · length: about 2 hours
- access: free | free online
- link: https://zenodo.org/record/1449703

### Introduction
Yule linked correlation to least squares and developed regression with several explanatory variables, later used to study poverty.

### Quiz
**Multiple choice.** What did Yule develop regression with?
- Several explanatory variables ✓
- No variables
- Only time

**Multiple choice.** Which method did Yule link correlation to?
- Least squares ✓
- Dowsing
- Coin tossing

**Multiple choice.** Which social problem did Yule later study with multiple regression?
- Poverty ✓
- Traffic jams
- Opera attendance

**Multiple choice.** Which year did Yule publish “On the theory of correlation”?
- 1897 ✓
- 1886
- 1922

## The History of Statistics: The Measurement of Uncertainty before 1900
- id: qgo8 · type: read · creator: Stephen Stigler · year: 1986 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A prize-winning history of how astronomers, mathematicians and social scientists built least squares and regression.

### Quiz
**Multiple choice.** Before which year does Stigler's history end?
- 1900 ✓
- 1800
- 2000

**Multiple choice.** Which scientists first used least squares, in Stigler's account?
- Astronomers ✓
- Chefs
- Lawyers

**Multiple choice.** Who wrote “The History of Statistics: The Measurement of Uncertainty before 1900”?
- Stephen Stigler ✓
- George Yule
- David Cox

**Multiple choice.** Which year was Stigler's “The History of Statistics” published?
- 1986 ✓
- 1974
- 2001

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit a line to five points by hand using the least squares formulas.
2. Show that the least squares line passes through the point of means.
3. Explain regression to the mean with an example from sport.

---

# Stage 3: The Linear Model
level: Reader
intent: Matrices, checks and warnings.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, linear-algebra

This stage covers a classic applied textbook, Anscombe's quartet, Rao's theory of linear inference and Cook's measure of influence.

## Applied Regression Analysis
- id: qgo9 · type: read · creator: Norman Draper and Harry Smith · year: 1966 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic applied textbook on fitting, checking and choosing regression models, written in matrix form.

### Quiz
**Multiple choice.** In which form do Draper and Smith write regression models?
- Matrix form ✓
- Verse form
- Tax form

**Multiple choice.** Which tasks does Draper and Smith's textbook cover besides fitting?
- Checking and choosing models ✓
- Cooking and baking
- Singing and dancing

**Multiple choice.** Who wrote “Applied Regression Analysis” with Harry Smith?
- Norman Draper ✓
- Michael Kutner
- C. R. Rao

**Multiple choice.** Which year was Draper and Smith's book first published?
- 1966 ✓
- 1974
- 1986

## Graphs in statistical analysis
- id: qgo10 · type: read · creator: Francis Anscombe, with free explainers · year: 1973 · length: about 1 hour
- access: free | free explainers online

### Introduction
Anscombe built four data sets with identical summary statistics and fitted lines that look completely different when plotted.

### Quiz
**Multiple choice.** How many data sets are in Anscombe's quartet?
- Four ✓
- Two
- Ten

**Multiple choice.** What lesson does Anscombe's quartet teach?
- Always plot your data ✓
- Never use graphs
- Means tell you everything

**Multiple choice.** What do the data sets in Anscombe's quartet share?
- The same summary statistics and fitted line ✓
- The same shape when plotted
- Nothing at all

**Multiple choice.** Which year did Anscombe publish his quartet?
- 1973 ✓
- 1966
- 1977

## Linear Statistical Inference and Its Applications
- id: qgo11 · type: read · creator: C. R. Rao · year: 1965 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic by the Indian statistician C. R. Rao on the theory of linear models, estimation and testing.

### Quiz
**Multiple choice.** Which country was C. R. Rao from?
- India ✓
- Brazil
- Norway

**Multiple choice.** Which models are central to Rao's “Linear Statistical Inference”?
- Linear models ✓
- Fashion models
- Model trains

**Multiple choice.** Who wrote “Linear Statistical Inference and Its Applications”?
- C. R. Rao ✓
- Norman Draper
- David Cox

**Multiple choice.** Which year was Rao's “Linear Statistical Inference” first published?
- 1965 ✓
- 1973
- 1986

## Detection of influential observation in linear regression
- id: qgo12 · type: read · creator: R. Dennis Cook, with free explainers · year: 1977 · length: about 2 hours
- access: free | free explainers online

### Introduction
Cook proposed a distance that measures how much the fitted model changes when one observation is removed.

### Quiz
**Multiple choice.** What does Cook's distance measure?
- How much the fit changes without one observation ✓
- The distance between cities
- The length of a residual plot

**Multiple choice.** Which kind of observations does Cook's distance help find?
- Influential observations ✓
- Missing observations only
- Astronomical observations

**Multiple choice.** Which journal published Cook's 1977 paper?
- *Technometrics* ✓
- *The Lancet*
- *Mind*

**Multiple choice.** Which year did Cook propose his distance?
- 1977 ✓
- 1973
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write the least squares solution in matrix form and derive it.
2. Plot Anscombe's four data sets and fit a line to each.
3. Find the most influential point in a small data set using Cook's distance.

---

# Stage 4: Beyond the Straight Line
level: Connoisseur
intent: Generalised linear models.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, biostatistics

This stage covers the founding paper on generalised linear models, the standard book, Cox's logistic regression and categorical data analysis.

## Generalized linear models
- id: qgo13 · type: read · creator: John Nelder and Robert Wedderburn, with free explainers · year: 1972 · length: about 3 hours
- access: free | free explainers online

### Introduction
Nelder and Wedderburn showed that linear, logistic, Poisson and other regressions are cases of one family fitted by the same algorithm.

### Quiz
**Multiple choice.** What did Nelder and Wedderburn unify into one family?
- Linear, logistic, Poisson and other regressions ✓
- All of physics
- Musical scales

**Multiple choice.** How are all models in the Nelder–Wedderburn family fitted?
- By the same algorithm ✓
- By hand only
- By vote

**Multiple choice.** Which journal published Nelder and Wedderburn's paper?
- *Journal of the Royal Statistical Society, Series A* ✓
- *Nature*
- *Technometrics*

**Multiple choice.** Which year did Nelder and Wedderburn publish their paper?
- 1972 ✓
- 1983
- 1958

## Generalized Linear Models (McCullagh and Nelder)
- id: qgo14 · type: read · creator: Peter McCullagh and John Nelder · year: 1983 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard book on generalised linear models, covering link functions, deviance and models for counts, proportions and survival.

### Quiz
**Multiple choice.** Which functions connect the mean to the predictors in McCullagh and Nelder?
- Link functions ✓
- Chain functions
- Party functions

**Multiple choice.** Which measure of fit do McCullagh and Nelder use?
- Deviance ✓
- Elegance
- Loudness

**Multiple choice.** Who wrote the 1983 book with John Nelder?
- Peter McCullagh ✓
- Alan Agresti
- Robert Wedderburn

**Multiple choice.** Which year was McCullagh and Nelder's book first published?
- 1983 ✓
- 1972
- 1990

## The regression analysis of binary sequences
- id: qgo15 · type: read · creator: David Cox, with free explainers · year: 1958 · length: about 2 hours
- access: free | free explainers online

### Introduction
Cox developed regression for yes-or-no outcomes using the logistic function, now one of the most used methods in science.

### Quiz
**Multiple choice.** What kind of outcomes did Cox's 1958 paper model?
- Yes-or-no outcomes ✓
- Temperatures
- Distances

**Multiple choice.** Which function did Cox use for these outcomes?
- The logistic function ✓
- The sine function
- The square root

**Multiple choice.** Which country was David Cox from?
- Britain ✓
- Australia
- India

**Multiple choice.** Which year did Cox publish his paper on binary sequences?
- 1958 ✓
- 1972
- 1964

## Categorical Data Analysis
- id: qgo16 · type: read · creator: Alan Agresti · year: 1990 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard text on models for counts and categories, including logistic, multinomial and log-linear models.

### Quiz
**Multiple choice.** Which kind of data does Agresti's textbook focus on?
- Categorical data ✓
- Sound recordings
- Satellite images

**Multiple choice.** Which models for tables of counts does Agresti cover?
- Log-linear models ✓
- Clay models
- Weather models

**Multiple choice.** Who wrote “Categorical Data Analysis”?
- Alan Agresti ✓
- Peter McCullagh
- Stephen Stigler

**Multiple choice.** Which year was Agresti's “Categorical Data Analysis” first published?
- 1990 ✓
- 1983
- 2004

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit a logistic regression to a free data set and interpret an odds ratio.
2. Fit a Poisson regression to count data and check for overdispersion.
3. Explain what a link function does in plain words.

---

# Stage 5: Shrinking, Bending and Resisting
level: Specialist
intent: Modern regression tools.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, statistical-learning

This stage covers ridge regression, the lasso, quantile regression and robust estimation.

## Ridge regression: biased estimation for nonorthogonal problems
- id: qgo17 · type: read · creator: Arthur Hoerl and Robert Kennard, with free explainers · year: 1970 · length: about 2 hours
- access: free | free explainers online

### Introduction
Hoerl and Kennard added a penalty that shrinks coefficients, trading a little bias for much less variance when predictors are correlated.

### Quiz
**Multiple choice.** What does ridge regression trade a little bias for?
- Much less variance ✓
- More data
- Faster computers

**Multiple choice.** When does ridge regression help most?
- When predictors are correlated ✓
- When there is one data point
- Never

**Multiple choice.** Who proposed ridge regression with Robert Kennard?
- Arthur Hoerl ✓
- Robert Tibshirani
- Roger Koenker

**Multiple choice.** Which year did Hoerl and Kennard publish ridge regression?
- 1970 ✓
- 1996
- 1964

## Regression shrinkage and selection via the lasso
- id: qgo18 · type: read · creator: Robert Tibshirani · year: 1996 · length: about 3 hours
- access: free | free online

### Introduction
Tibshirani's lasso shrinks some coefficients exactly to zero, fitting and selecting variables at once.

### Quiz
**Multiple choice.** What does the lasso do to some coefficients?
- Shrinks them exactly to zero ✓
- Doubles them
- Makes them negative

**Multiple choice.** Which two tasks does the lasso do at once?
- Fitting and selecting variables ✓
- Sorting and printing
- Drawing and colouring

**Multiple choice.** Who introduced the lasso?
- Robert Tibshirani ✓
- Arthur Hoerl
- Leo Breiman

**Multiple choice.** Which year was the lasso paper published?
- 1996 ✓
- 1970
- 2001

## Regression quantiles
- id: qgo19 · type: read · creator: Roger Koenker and Gilbert Bassett, with free explainers · year: 1978 · length: about 3 hours
- access: free | free explainers online

### Introduction
Koenker and Bassett showed how to model medians and other quantiles of an outcome, not just its mean.

### Quiz
**Multiple choice.** What can quantile regression model besides the mean?
- Medians and other quantiles ✓
- Only the mean
- Only the maximum

**Multiple choice.** Which journal published “Regression quantiles”?
- *Econometrica* ✓
- *The Lancet*
- *Nature*

**Multiple choice.** Who wrote “Regression quantiles” with Gilbert Bassett?
- Roger Koenker ✓
- Peter Huber
- David Cox

**Multiple choice.** Which year was “Regression quantiles” published?
- 1978 ✓
- 1970
- 1996

## Robust estimation of a location parameter
- id: qgo20 · type: read · creator: Peter Huber, *Annals of Mathematical Statistics* · year: 1964 · length: about 3 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.aoms/1177703732

### Introduction
Huber founded robust statistics with estimators that stay reliable when a few data points are wild.

### Quiz
**Multiple choice.** What do Huber's estimators stay reliable against?
- A few wild data points ✓
- Power cuts
- Typing errors in the title

**Multiple choice.** Which field did Huber's 1964 paper found?
- Robust statistics ✓
- Bayesian statistics
- Official statistics

**Multiple choice.** Which journal published Huber's paper?
- *Annals of Mathematical Statistics* ✓
- *Econometrica*
- *Technometrics*

**Multiple choice.** Which year did Huber publish his robust estimation paper?
- 1964 ✓
- 1958
- 1978

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit ridge and lasso models to the same data and compare the coefficients.
2. Fit median regression to income data and compare with least squares.
3. Show how one outlier can move a least squares line.

---

# Stage 6: Flexible Models and Big Debates
level: Expert
intent: Prediction, explanation and research.
gate: Score 70% or more across this stage's quizzes.
covers: regression-analysis, machine-learning

The final stage covers generalised additive models, multilevel regression, the debate between explaining and predicting, and current research.

## Generalized additive models
- id: qgo21 · type: read · creator: Trevor Hastie and Robert Tibshirani, *Statistical Science* · year: 1986 · length: about 3 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.ss/1177013604

### Introduction
Hastie and Tibshirani replaced straight-line terms with smooth curves, letting the data show the shape of each relationship.

### Quiz
**Multiple choice.** What did generalised additive models replace straight-line terms with?
- Smooth curves ✓
- Random numbers
- Constants

**Multiple choice.** What do generalised additive models let the data show?
- The shape of each relationship ✓
- The author's name
- The sample size only

**Multiple choice.** Which journal published Hastie and Tibshirani's paper?
- *Statistical Science* ✓
- *Econometrica*
- *Science*

**Multiple choice.** Which year was “Generalized additive models” published in *Statistical Science*?
- 1986 ✓
- 1996
- 1972

## Data Analysis Using Regression and Multilevel/Hierarchical Models
- id: qgo22 · type: read · creator: Andrew Gelman and Jennifer Hill · year: 2006 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical book on regression for grouped data, such as pupils in schools, with partial pooling between groups.

### Quiz
**Multiple choice.** Which kind of data do Gelman and Hill's multilevel models handle?
- Grouped data, such as pupils in schools ✓
- Only one number
- Only images

**Multiple choice.** What do multilevel models do between groups?
- Partial pooling ✓
- Full separation
- Random deletion

**Multiple choice.** Who wrote the multilevel models book with Andrew Gelman?
- Jennifer Hill ✓
- Aki Vehtari
- Alan Agresti

**Multiple choice.** Which year was Gelman and Hill's multilevel book published?
- 2006 ✓
- 2020
- 1986

## To explain or to predict?
- id: qgo23 · type: read · creator: Galit Shmueli, *Statistical Science* · year: 2010 · length: about 2 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.ss/1294167961

### Introduction
Shmueli shows that models built to explain causes and models built to predict well need different choices, and that confusing them causes errors.

### Quiz
**Multiple choice.** Which two aims of modelling does Shmueli contrast?
- Explaining and predicting ✓
- Drawing and painting
- Buying and selling

**Multiple choice.** What does Shmueli say happens when the two aims are confused?
- Errors in choices and conclusions ✓
- Nothing at all
- Faster computers

**Multiple choice.** Which journal published “To explain or to predict?”?
- *Statistical Science* ✓
- *Econometrica*
- *Nature*

**Multiple choice.** Which year did Shmueli publish “To explain or to predict?”?
- 2010 ✓
- 2001
- 1986

## Reading current research
- id: qgo24 · type: read · creator: arXiv stat.ME and stat.ML and statistics journals · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper on regression methods, noting the model, the data and how it was checked.

### Quiz
**Multiple choice.** Which arXiv section covers statistical methodology?
- stat.ME ✓
- math.AG
- astro-ph

**Multiple choice.** What should you note about a regression paper's model?
- How it was checked ✓
- Its colour scheme
- The page count

**Multiple choice.** Why look for shared code and data in regression papers?
- So results can be checked and reproduced ✓
- To fill space
- Because journals ban text

**Multiple choice.** Do many statistics papers have free preprints?
- Yes ✓
- No
- Only before 1900

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Fit a generalised additive model and plot the smooth curves.
2. Fit a multilevel model to grouped data and explain partial pooling.
3. Summarise a recent regression paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of regression analysis. To earn the **Ascent Mastery: Regression analysis** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Analysis portfolio.** Fit, check and report ten regression models on free data sets, from straight lines to generalised linear models.
3. **Data project.** Answer a real question with regression and write an honest report of what the model can and cannot show.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Does a strong regression prove cause and effect?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Statistics | Stage 1 | The Statistics path | Free + paid |
| Econometrics | Stage 6 | The Econometrics path | Free + paid |
| Machine learning | Stage 5 | The Machine learning path | Free + paid |

# Bridges to other subjects

- **Economics:** estimating effects.
- **Medicine:** risk models.
- **Machine learning:** prediction and regularisation.
- **Engineering:** calibration and control.
- **Public policy:** evaluating programmes.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by statisticians from more than one country
- [ ] Every worked number checked by recalculation
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
