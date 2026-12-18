---
path: Spatial statistics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Spatial statistics

The statistics of data that live on a map: why nearby places are alike, measuring clustering, kriging and the variogram, point patterns, disease maps, spatial regression and the modern Bayesian methods that handle millions of locations. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free online books, free software workbooks, a free course and several free classic papers cover the core. You need a first course in statistics and some comfort with matrices; free R or Python is all the software you need.

# About spatial statistics

Spatial statistics studies data tied to places: rainfall at weather stations, gold grades in a mine, cases of a disease by district, trees in a forest. Its starting point is that observations close together tend to be similar, so ordinary methods that treat every data point as independent give misleading answers.

This path starts with spatial thinking and friendly free books, measures spatial autocorrelation, learns geostatistics and kriging from the mines of South Africa and France, studies point patterns and disease mapping, builds spatial regression models, and ends with modern Bayesian methods and current research.

**Trivia**
- Kriging, the main method for predicting values between measured points, is named after Danie Krige, a South African mining engineer.
- Waldo Tobler's 1970 “first law of geography” says near things are more related than distant things.
- Brian Ripley's K function, from 1976, counts how many neighbours lie within each distance of a typical point.
- The INLA method made Bayesian maps with many thousands of areas fast enough to fit on a laptop.

### Timeline
- **1950 · Patrick Moran** publishes a test for spatial autocorrelation.
- **1951 · Danie Krige** estimates gold grades on the Witwatersrand.
- **1954 · Roy Geary** introduces the contiguity ratio.
- **1963 · Georges Matheron** sets out the principles of geostatistics.
- **1970 · Waldo Tobler** states the first law of geography.
- **1974 · Julian Besag** models spatial interaction on lattices.
- **1976 · Brian Ripley** introduces second-order analysis of point patterns.
- **1991 · Noel Cressie** publishes a unified textbook of spatial statistics.
- **1995 · Luc Anselin** introduces local indicators of spatial association.
- **2009 · Håvard Rue and colleagues** introduce INLA for fast Bayesian inference.

# What you will be able to do

At the end of this path you will know spatial statistics the way a strong graduate course expects. You will be able to:

- **Measure spatial dependence:** Moran's I, Geary's C and local cluster statistics.
- **Use geostatistics:** variograms, kriging and prediction maps with error.
- **Analyse point patterns:** intensity, the K function and tests of randomness.
- **Map areal data:** disease mapping and conditional autoregressive models.
- **Fit spatial models:** spatial regression, geographically weighted regression and Bayesian models.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Statisticians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Data that live on a map.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, spatial-analysis

Begin with a report on spatial thinking, a lively film about statistics, a free course from Korea and a free book on spatial data in R.

## Learning to Think Spatially
- id: qna1 · type: read · creator: US National Research Council · year: 2006 · length: about 8 hours
- access: free | free online

### Introduction
A report arguing that spatial thinking, using space, maps and representations to reason, is a basic skill that schools should teach.

### Quiz
**Multiple choice.** What basic skill does “Learning to Think Spatially” say schools should teach?
- Spatial thinking ✓
- Handwriting
- Typing

**Multiple choice.** Which tools does spatial thinking use, according to the National Research Council report?
- Space, maps and representations ✓
- Only words
- Only sounds

**Multiple choice.** What kind of document is “Learning to Think Spatially”?
- A report ✓
- A novel
- A film

**Multiple choice.** Which year goes with “Learning to Think Spatially”?
- 2006 ✓
- 2019
- 1970

## The Joy of Stats
- id: qna2 · type: watch · creator: Hans Rosling, BBC · year: 2010 · length: about 1 hour
- access: free | free online
- link: https://www.gapminder.org/videos/the-joy-of-stats/

### Introduction
Hans Rosling's lively documentary on why statistics matter, including maps of crime in a city and animated world data.

### Quiz
**Multiple choice.** Who presents “The Joy of Stats”?
- Hans Rosling ✓
- David Attenborough
- Brian Cox

**Multiple choice.** Which broadcaster made Rosling's statistics documentary?
- The BBC ✓
- Netflix
- Al Jazeera

**Multiple choice.** Which kind of city map appears in “The Joy of Stats”?
- Crime maps ✓
- Bus timetables
- Tourist menus

**Multiple choice.** Which year goes with “The Joy of Stats”?
- 2010 ✓
- 2006
- 2015

## Spatial Data Science and Applications
- id: qna3 · type: course · creator: Joon Heo, Yonsei University on Coursera · length: about 15 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/spatial-data-science

### Introduction
A free course from Yonsei University in Seoul that introduces spatial data, GIS, databases and spatial analysis for big data.

### Quiz
**Multiple choice.** Which university offers the Coursera course “Spatial Data Science and Applications”?
- Yonsei University ✓
- Oxford University
- Cairo University

**Multiple choice.** In which city is the university behind Joon Heo's course?
- Seoul ✓
- Tokyo
- Lagos

**Multiple choice.** Which system for handling map data does Heo's course introduce?
- GIS ✓
- ATM
- DNA sequencing

**Multiple choice.** How can learners take Heo's spatial data course at no cost?
- By auditing it ✓
- By paying in gold
- Only by winning a prize

## Spatial Statistics for Data Science: Theory and Practice with R
- id: qna4 · type: read · creator: Paula Moraga · year: 2023 · length: about 30 hours
- access: free | free online

### Introduction
A free online book that walks through areal data, geostatistical data and point patterns in R, with disease and air-pollution examples.

### Quiz
**Multiple choice.** Which programming language does Paula Moraga's book use?
- R ✓
- COBOL
- Fortran

**Multiple choice.** Where can you read Moraga's “Spatial Statistics for Data Science” for free?
- Online ✓
- Only in one library
- Nowhere

**Multiple choice.** Which kinds of examples does Moraga's book use?
- Disease and air pollution ✓
- Football scores
- Film reviews

**Multiple choice.** Which year goes with Moraga's “Spatial Statistics for Data Science”?
- 2023 ✓
- 2019
- 2006

---

# Stage 2: Spatial Dependence
level: Explorer
intent: Near things are alike.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, spatial-analysis

This stage covers the classic tests for spatial autocorrelation by Moran and Geary, local cluster statistics and a free workbook for exploring them.

## Notes on Continuous Stochastic Phenomena
- id: qna5 · type: read · creator: Patrick Moran, *Biometrika* · year: 1950 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A short paper that introduced Moran's I, still the most used measure of whether similar values cluster on a map.

### Quiz
**Multiple choice.** Which measure did Moran's 1950 paper introduce?
- Moran's I ✓
- The Gini index
- The p-value

**Multiple choice.** What does Moran's measure test?
- Whether similar values cluster in space ✓
- Whether coins are fair
- How fast light travels

**Multiple choice.** Which journal published Moran's paper?
- *Biometrika* ✓
- *Nature Geoscience*
- *The Economist*

**Multiple choice.** Which year goes with Moran's “Notes on Continuous Stochastic Phenomena”?
- 1950 ✓
- 1954
- 1963

## The Contiguity Ratio and Statistical Mapping
- id: qna6 · type: read · creator: Roy Geary, *The Incorporated Statistician* · year: 1954 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An Irish statistician's ratio comparing differences between neighbouring areas with overall variation, now called Geary's C.

### Quiz
**Multiple choice.** By what short name is Roy Geary's 1954 ratio known today?
- Geary's C ✓
- Moran's I
- Student's t

**Multiple choice.** What does Geary's C compare?
- Differences between neighbours with overall variation ✓
- Prices with wages
- Rain with sunshine

**Multiple choice.** Which country was Roy Geary from?
- Ireland ✓
- Brazil
- Japan

**Multiple choice.** Which year goes with “The Contiguity Ratio and Statistical Mapping”?
- 1954 ✓
- 1950
- 1995

## Local Indicators of Spatial Association—LISA
- id: qna7 · type: read · creator: Luc Anselin, *Geographical Analysis* · year: 1995 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Anselin broke a global measure into one value per place, so analysts can find hot spots and outliers on a map.

### Quiz
**Multiple choice.** What did Anselin's 1995 LISA paper give one of per place?
- A local statistic ✓
- A postcode
- A tax rate

**Multiple choice.** What can analysts find with LISA statistics?
- Hot spots and outliers ✓
- Lost luggage
- Fossil fuels

**Multiple choice.** Which journal published Anselin's LISA paper?
- *Geographical Analysis* ✓
- *Biometrika*
- *The Lancet*

**Multiple choice.** Which year goes with Anselin's LISA paper?
- 1995 ✓
- 1988
- 2009

## GeoDa Workbook
- id: qna8 · type: read · creator: Luc Anselin, Center for Spatial Data Science · length: about 20 hours
- access: free | free online

### Introduction
A free workbook for the free GeoDa program, guiding you through maps, spatial weights, Moran scatter plots and cluster maps.

### Quiz
**Multiple choice.** Which free program does Anselin's workbook teach?
- GeoDa ✓
- Photoshop
- AutoCAD

**Multiple choice.** Which plot does the GeoDa Workbook use to show spatial autocorrelation?
- The Moran scatter plot ✓
- The pie chart
- The bar code

**Multiple choice.** What must you define before testing for clusters in GeoDa?
- Spatial weights ✓
- A password only
- A musical key

**Multiple choice.** Who wrote the GeoDa Workbook?
- Luc Anselin ✓
- Noel Cressie
- Roy Geary

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute Moran's I by hand for a small grid of nine cells.
2. Explain why ignoring spatial autocorrelation makes confidence intervals too narrow.
3. Map a local cluster statistic for your country's regions and interpret the hot spots.

---

# Stage 3: Geostatistics and Kriging
level: Reader
intent: Prediction between the points.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, statistics

This stage covers Krige's gold-mine estimates, Matheron's theory of regionalised variables, a practical textbook and Cressie's unified treatment.

## A Statistical Approach to Some Basic Mine Valuation Problems on the Witwatersrand
- id: qna9 · type: read · creator: Danie Krige, *Journal of the Chemical, Metallurgical and Mining Society of South Africa* · year: 1951 · length: about 3 hours
- access: free-and-paid | free copies are available online

### Introduction
A South African mining engineer used nearby samples to estimate gold grades, the work that gave kriging its name.

### Quiz
**Multiple choice.** Which metal's grades did Krige estimate?
- Gold ✓
- Copper
- Iron

**Multiple choice.** Which method is named after Danie Krige?
- Kriging ✓
- Bootstrapping
- Smoothing

**Multiple choice.** In which country is the Witwatersrand?
- South Africa ✓
- Australia
- Canada

**Multiple choice.** Which year goes with Krige's mine valuation paper?
- 1951 ✓
- 1963
- 1971

## The Theory of Regionalized Variables and Its Applications
- id: qna10 · type: read · creator: Georges Matheron, École des Mines de Paris · year: 1971 · length: about 10 hours
- access: free | free online

### Introduction
Matheron's lecture notes set out the variogram and kriging as a full theory, founding the French school of geostatistics.

### Quiz
**Multiple choice.** Which tool for describing spatial variation is central to Matheron's theory?
- The variogram ✓
- The histogram
- The thermometer

**Multiple choice.** Which school did Matheron's notes found?
- The French school of geostatistics ✓
- The Chicago school of economics
- The Vienna circle

**Multiple choice.** At which institution did Matheron work?
- École des Mines de Paris ✓
- Harvard University
- University of Cape Town

**Multiple choice.** Which year goes with “The Theory of Regionalized Variables and Its Applications”?
- 1971 ✓
- 1951
- 1989

## An Introduction to Applied Geostatistics
- id: qna11 · type: read · creator: Edward Isaaks and R. Mohan Srivastava · year: 1989 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A clear, practical textbook that teaches variograms and kriging through one worked data set from a real valley.

### Quiz
**Multiple choice.** How do Isaaks and Srivastava teach geostatistics?
- Through one worked data set ✓
- Through poetry
- Without any data

**Multiple choice.** Which two methods does “An Introduction to Applied Geostatistics” teach?
- Variograms and kriging ✓
- Surgery and nursing
- Cooking and baking

**Multiple choice.** What kind of book is Isaaks and Srivastava's?
- A practical textbook ✓
- A memoir
- A comic

**Multiple choice.** Which year goes with “An Introduction to Applied Geostatistics”?
- 1989 ✓
- 1991
- 1971

## Statistics for Spatial Data
- id: qna12 · type: read · creator: Noel Cressie · year: 1991 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A large reference that brings geostatistics, lattice data and point patterns together in one statistical framework.

### Quiz
**Multiple choice.** Which three kinds of data does Cressie's book unite?
- Geostatistical, lattice and point-pattern data ✓
- Text, audio and video
- Sales, costs and profits

**Multiple choice.** What kind of work is “Statistics for Spatial Data”?
- A large reference ✓
- A short pamphlet
- A children's book

**Multiple choice.** Who wrote “Statistics for Spatial Data”?
- Noel Cressie ✓
- Luc Anselin
- Brian Ripley

**Multiple choice.** Which year goes with “Statistics for Spatial Data”?
- 1991 ✓
- 1989
- 2004

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit a variogram to rainfall data from a set of weather stations.
2. Explain why kriging gives both a prediction and its uncertainty.
3. Compare kriging with simple inverse-distance weighting for one data set.

---

# Stage 4: Point Patterns and Disease Maps
level: Connoisseur
intent: Where events happen.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, epidemiology

This stage covers Ripley's K function, Besag's models for neighbouring areas, Bayesian disease mapping and free workshop notes on point patterns.

## The Second-Order Analysis of Stationary Point Processes
- id: qna13 · type: read · creator: Brian Ripley, *Journal of Applied Probability* · year: 1976 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Ripley introduced the K function, which compares how many neighbours points have at each distance with what randomness would give.

### Quiz
**Multiple choice.** Which function did Ripley's 1976 paper introduce?
- The K function ✓
- The gamma function
- The sine function

**Multiple choice.** What does Ripley's function compare observed neighbours with?
- What randomness would give ✓
- Last year's census
- A dictionary

**Multiple choice.** Which journal published Ripley's paper?
- *Journal of Applied Probability* ✓
- *Geographical Analysis*
- *Science*

**Multiple choice.** Which year goes with Ripley's second-order analysis paper?
- 1976 ✓
- 1974
- 1991

## Spatial Interaction and the Statistical Analysis of Lattice Systems
- id: qna14 · type: read · creator: Julian Besag, *Journal of the Royal Statistical Society, Series B* · year: 1974 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Besag built models where each area depends on its neighbours, the basis of conditional autoregressive models for maps.

### Quiz
**Multiple choice.** In Besag's models, what does each area depend on?
- Its neighbours ✓
- The weather on Mars
- Nothing at all

**Multiple choice.** Which family of map models grew from Besag's 1974 paper?
- Conditional autoregressive models ✓
- Neural networks
- Decision trees

**Multiple choice.** Which society's journal published Besag's lattice paper?
- The Royal Statistical Society ✓
- The Royal Ballet
- The Geological Society

**Multiple choice.** Which year goes with Besag's lattice systems paper?
- 1974 ✓
- 1976
- 1950

## Bayesian Image Restoration, with Two Applications in Spatial Statistics
- id: qna15 · type: read · creator: Julian Besag, Jeremy York and Annie Mollié, *Annals of the Institute of Statistical Mathematics* · year: 1991 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper behind the BYM model, which smooths noisy disease rates by borrowing strength from neighbouring districts.

### Quiz
**Multiple choice.** Which model takes its name from Besag, York and Mollié?
- The BYM model ✓
- The CAPM model
- The SIR model

**Multiple choice.** How does the BYM model steady noisy disease rates?
- By borrowing strength from neighbours ✓
- By deleting small areas
- By guessing

**Multiple choice.** Which country's institute publishes the *Annals of the Institute of Statistical Mathematics*?
- Japan ✓
- Peru
- Norway

**Multiple choice.** Which year goes with the BYM paper?
- 1991 ✓
- 1974
- 2011

## Analysing Spatial Point Patterns in R
- id: qna16 · type: read · creator: Adrian Baddeley, CSIRO · year: 2010 · length: about 15 hours
- access: free | free online

### Introduction
Free workshop notes for the spatstat package, covering intensity, clustering, the K function and fitting point-process models.

### Quiz
**Multiple choice.** Which R package do Baddeley's workshop notes teach?
- spatstat ✓
- ggplot2
- dplyr

**Multiple choice.** Which property of a point pattern measures how many points per unit area?
- Intensity ✓
- Colour
- Loudness

**Multiple choice.** Which Australian organisation published Baddeley's notes?
- CSIRO ✓
- NASA
- UNESCO

**Multiple choice.** Which year goes with “Analysing Spatial Point Patterns in R”?
- 2010 ✓
- 2015
- 1976

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Test whether trees in a mapped forest plot are clustered, random or regular.
2. Explain why raw disease rates in small districts are misleading on a map.
3. Describe how a conditional autoregressive model links neighbouring areas.

---

# Stage 5: Spatial Regression
level: Specialist
intent: Models that know where they are.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, econometrics

This stage covers spatial econometrics, geographically weighted regression and two free modern books in R and Python.

## Spatial Econometrics: Methods and Models
- id: qna17 · type: read · creator: Luc Anselin · year: 1988 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
The book that set up spatial lag and spatial error models, letting regression account for neighbouring regions.

### Quiz
**Multiple choice.** Which two regression models did Anselin's 1988 book set up?
- Spatial lag and spatial error models ✓
- Logit and probit only
- Tree and forest models

**Multiple choice.** What do these models let regression account for?
- Neighbouring regions ✓
- Typing errors
- Holidays

**Multiple choice.** Who wrote “Spatial Econometrics: Methods and Models”?
- Luc Anselin ✓
- Julian Besag
- Danie Krige

**Multiple choice.** Which year goes with “Spatial Econometrics: Methods and Models”?
- 1988 ✓
- 1995
- 2002

## Geographically Weighted Regression
- id: qna18 · type: read · creator: Stewart Fotheringham, Chris Brunsdon and Martin Charlton · year: 2002 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A method that lets regression coefficients change from place to place, showing where a relationship is strong or weak.

### Quiz
**Multiple choice.** What can change from place to place in geographically weighted regression?
- The regression coefficients ✓
- The alphabet
- The units of length

**Multiple choice.** What does the method show about a relationship?
- Where it is strong or weak ✓
- Who discovered it
- How much it costs

**Multiple choice.** Who led the book “Geographically Weighted Regression”?
- Stewart Fotheringham ✓
- Noel Cressie
- Brian Ripley

**Multiple choice.** Which year goes with “Geographically Weighted Regression”?
- 2002 ✓
- 1988
- 2019

## Spatial Data Science: With Applications in R
- id: qna19 · type: read · creator: Edzer Pebesma and Roger Bivand · year: 2023 · length: about 40 hours
- access: free | free online
- link: https://r-spatial.org/book/

### Introduction
A free online book by two leading R developers covering data cubes, spatial regression, kriging and areal models.

### Quiz
**Multiple choice.** Which developers wrote “Spatial Data Science: With Applications in R”?
- Edzer Pebesma and Roger Bivand ✓
- Robin Lovelace and Jakub Nowosad
- Sergio Rey and Levi Wolf

**Multiple choice.** Which data structure for space and time does Pebesma and Bivand's book cover?
- Data cubes ✓
- Spreadsheets of recipes
- Music scores

**Multiple choice.** Where can you read Pebesma and Bivand's book at no cost?
- Online ✓
- Only in Oslo
- Nowhere

**Multiple choice.** Which year goes with Pebesma and Bivand's “Spatial Data Science”?
- 2023 ✓
- 2019
- 2010

## Geographic Data Science with Python
- id: qna20 · type: read · creator: Sergio Rey, Dani Arribas-Bel and Levi John Wolf · year: 2023 · length: about 35 hours
- access: free | free online

### Introduction
A free online book using the PySAL libraries for spatial weights, autocorrelation, clustering and spatial regression in Python.

### Quiz
**Multiple choice.** Which family of Python libraries does “Geographic Data Science with Python” use?
- PySAL ✓
- Django
- Pygame

**Multiple choice.** Which programming language does Rey, Arribas-Bel and Wolf's book use?
- Python ✓
- R
- Java

**Multiple choice.** Which topic does the Rey, Arribas-Bel and Wolf book cover?
- Spatial regression ✓
- Ballet
- Beekeeping

**Multiple choice.** Which year goes with “Geographic Data Science with Python”?
- 2023 ✓
- 2002
- 2006

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fit an ordinary and a spatial lag regression to house prices and compare them.
2. Map local coefficients from a geographically weighted regression and interpret them.
3. Explain the difference between a spatial lag and a spatial error model.

---

# Stage 6: Modern Spatial Statistics
level: Expert
intent: Big maps, Bayesian models and research.
gate: Score 70% or more across this stage's quizzes.
covers: spatial-statistics, data-science

The final stage covers hierarchical Bayesian models, the INLA method, the link between kriging and stochastic equations, and current research.

## Hierarchical Modeling and Analysis for Spatial Data
- id: qna21 · type: read · creator: Sudipto Banerjee, Bradley Carlin and Alan Gelfand · year: 2004 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard book on Bayesian hierarchical models for point-referenced, areal and point-pattern data.

### Quiz
**Multiple choice.** Which kind of models does the Banerjee, Carlin and Gelfand book teach?
- Bayesian hierarchical models ✓
- Fashion models
- Clay models

**Multiple choice.** Which data type does “Hierarchical Modeling and Analysis for Spatial Data” cover?
- Areal data ✓
- Song lyrics
- Chess openings

**Multiple choice.** Who led “Hierarchical Modeling and Analysis for Spatial Data”?
- Sudipto Banerjee ✓
- Edzer Pebesma
- Patrick Moran

**Multiple choice.** Which year goes with the first edition of Banerjee, Carlin and Gelfand?
- 2004 ✓
- 2009
- 1991

## Approximate Bayesian Inference for Latent Gaussian Models by Using Integrated Nested Laplace Approximations
- id: qna22 · type: read · creator: Håvard Rue, Sara Martino and Nicolas Chopin, *Journal of the Royal Statistical Society, Series B* · year: 2009 · length: about 4 hours
- access: free-and-paid | a free preprint is available

### Introduction
The paper that introduced INLA, a fast alternative to simulation for a large class of Bayesian spatial models.

### Quiz
**Multiple choice.** Which method did Rue, Martino and Chopin introduce?
- INLA ✓
- PCA
- ANOVA

**Multiple choice.** What slower approach does INLA replace for many Bayesian spatial models?
- Simulation ✓
- Hand drawing
- Guessing

**Multiple choice.** Which country's university did Håvard Rue work at when INLA appeared?
- Norway ✓
- Chile
- India

**Multiple choice.** Which year goes with the INLA paper?
- 2009 ✓
- 2011
- 2004

## An Explicit Link between Gaussian Fields and Gaussian Markov Random Fields: The Stochastic Partial Differential Equation Approach
- id: qna23 · type: read · creator: Finn Lindgren, Håvard Rue and Johan Lindström, *Journal of the Royal Statistical Society, Series B* · year: 2011 · length: about 4 hours
- access: free-and-paid | a free preprint is available

### Introduction
This paper showed that smooth spatial fields can be built from a stochastic equation on a mesh, making kriging-style models fast.

### Quiz
**Multiple choice.** What do Lindgren, Rue and Lindström build smooth spatial fields on?
- A mesh ✓
- A loom
- A ladder

**Multiple choice.** Which kind of equation is at the heart of the Lindgren, Rue and Lindström approach?
- A stochastic partial differential equation ✓
- A quadratic only
- A chemical equation

**Multiple choice.** What did the approach make fast?
- Kriging-style models ✓
- Train travel
- Printing

**Multiple choice.** Which year goes with the SPDE approach paper?
- 2011 ✓
- 2009
- 2023

## Reading current research
- id: qna24 · type: read · creator: *Spatial Statistics* journal and arXiv stat.ME · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the data, the spatial model and how its predictions were checked.

### Quiz
**Multiple choice.** What should you note in a spatial statistics paper?
- The data, the model and how predictions were checked ✓
- Only the title
- The font

**Multiple choice.** Which journal named here is devoted to research on spatial data?
- *Spatial Statistics* ✓
- *Vogue*
- *Gardeners' World*

**Multiple choice.** Which arXiv section covers statistical methodology?
- stat.ME ✓
- hep-th
- q-bio

**Multiple choice.** Are arXiv preprints of spatial statistics papers free to read?
- Yes ✓
- No
- Only on Sundays

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain how a Bayesian disease map borrows strength across areas.
2. Explain why INLA is faster than simulation for many spatial models.
3. Summarise a recent spatial statistics paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of spatial statistics. To earn the **Ascent Mastery: Spatial statistics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Analysis portfolio.** Analyse three data sets: one geostatistical, one areal and one point pattern.
3. **Mapping project.** Produce a prediction map with its uncertainty and explain it to a non-statistician.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't we treat nearby measurements as independent?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Statistics | Stage 1 | The Statistics path | Free + paid |
| Geographic information science | Stage 2 | The Geographic information science path | Free + paid |
| Epidemiology | Stage 4 | The Epidemiology path | Free + paid |

# Bridges to other subjects

- **Mining:** estimating ore grades.
- **Public health:** disease maps.
- **Ecology:** species distributions.
- **Climate science:** interpolating weather data.
- **Economics:** regional spillovers.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by statisticians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
