---
path: Multivariate statistics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Multivariate statistics

Statistics for many measurements at once: principal components, distances and discriminants, the multivariate normal, factor analysis and latent variables, clustering and maps of similarity, and the new problems of very high-dimensional data. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free online course, a visual explainer, historic papers and free research papers cover the core. You need a first course in statistics and some linear algebra, especially matrices and eigenvectors; free software such as R or Python helps.

# About multivariate statistics

Multivariate statistics studies data where each case has many measurements, such as the shape of a flower, the answers to a questionnaire or the expression of thousands of genes. It finds patterns, reduces many variables to a few, groups similar cases and tests differences across several outcomes at once.

This path starts with friendly textbooks, a visual explainer and a free course, reads Pearson, Hotelling, Mahalanobis and Fisher, studies the theory of the multivariate normal, learns factor analysis, explores clustering and scaling, and ends with high-dimensional data, modern visualisation and current research.

**Trivia**
- Ronald Fisher's 1936 paper used measurements of 150 iris flowers, still one of the most used data sets in statistics teaching.
- Prasanta Chandra Mahalanobis, who defined a distance used worldwide, founded the Indian Statistical Institute in 1931.
- Karl Pearson described principal components in 1901 as finding the lines and planes that fit a cloud of points most closely.
- When there are more variables than cases, the usual sample covariance matrix cannot even be inverted.

### Timeline
- **1901 · Karl Pearson** describes principal components as best-fitting lines and planes.
- **1928 · John Wishart** finds the distribution of sample covariance matrices.
- **1931 · Harold Hotelling** extends Student's t-test to several variables.
- **1933 · Harold Hotelling** names and develops principal component analysis.
- **1936 · Prasanta Chandra Mahalanobis** defines a distance that accounts for correlation.
- **1936 · Ronald Fisher** introduces linear discriminant analysis with the iris data.
- **1964 · Joseph Kruskal** develops nonmetric multidimensional scaling.
- **1967 · James MacQueen** names the k-means clustering method.
- **1969 · Karl Jöreskog** gives a general method for confirmatory factor analysis.
- **2008 · Laurens van der Maaten and Geoffrey Hinton** introduce t-SNE for visualising high-dimensional data.

# What you will be able to do

At the end of this path you will know multivariate statistics the way a strong undergraduate or early graduate course expects. You will be able to:

- **Describe many variables:** mean vectors, covariance matrices and distances.
- **Reduce dimension:** principal components, factor analysis and scaling.
- **Classify and test:** discriminant analysis, Hotelling's T² and MANOVA.
- **Find groups:** hierarchical and k-means clustering and their limits.
- **Handle high dimensions:** shrinkage, random matrices and modern visualisation.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Statisticians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Many measurements at once.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, statistics

Begin with a standard applied textbook, a visual explainer of principal components, a free online course and a practical book using R.

## Applied Multivariate Statistical Analysis
- id: kma1 · type: read · creator: Richard Johnson and Dean Wichern · year: 1982 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A widely used applied textbook covering the multivariate normal, principal components, factor analysis, discrimination and clustering.

### Quiz
**Multiple choice.** Which distribution is central to Johnson and Wichern's textbook?
- The multivariate normal ✓
- The Poisson distribution only
- The uniform distribution

**Multiple choice.** Which grouping method appears near the end of Johnson and Wichern?
- Clustering ✓
- Cooking
- Voting

**Multiple choice.** Who wrote “Applied Multivariate Statistical Analysis” with Dean Wichern?
- Richard Johnson ✓
- Theodore Anderson
- Brian Everitt

**Multiple choice.** Which year was Johnson and Wichern's textbook first published?
- 1982 ✓
- 1958
- 2011

## Principal Component Analysis explained visually
- id: kma2 · type: read · creator: Victor Powell and Lewis Lehe, Setosa · length: about 1 hour
- access: free | free online
- link: https://setosa.io/ev/principal-component-analysis/

### Introduction
An interactive web explainer where you rotate clouds of points and watch principal components find the directions of greatest spread.

### Quiz
**Multiple choice.** What do principal components find, in the Setosa explainer?
- Directions of greatest spread ✓
- The smallest number
- The colour of points

**Multiple choice.** What can readers rotate in the Setosa PCA explainer?
- Clouds of points ✓
- Planets
- Photographs

**Multiple choice.** Who made “Principal Component Analysis explained visually” with Lewis Lehe?
- Victor Powell ✓
- Richard Johnson
- Karl Pearson

**Multiple choice.** How can you use the Setosa PCA explainer?
- Free online ✓
- Only in a paid app
- Only in print

## STAT 505: Applied Multivariate Statistical Analysis
- id: kma3 · type: course · creator: Penn State Department of Statistics · length: about 40 hours
- access: free | free online
- link: https://online.stat.psu.edu/stat505/

### Introduction
A complete free online course on multivariate methods, with worked examples in statistical software.

### Quiz
**Multiple choice.** Which university's statistics department offers STAT 505 online?
- Penn State ✓
- Cambridge
- Seoul National University

**Multiple choice.** What does STAT 505 include alongside theory?
- Worked examples in software ✓
- Cookery lessons
- Music recordings

**Multiple choice.** Which branch of statistics is STAT 505 about?
- Applied multivariate analysis ✓
- Sports betting
- Census taking only

**Multiple choice.** How can you read STAT 505?
- Free online ✓
- Only with a paid degree
- Only on DVD

## An Introduction to Applied Multivariate Analysis with R
- id: kma4 · type: read · creator: Brian Everitt and Torsten Hothorn · year: 2011 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A short practical book that teaches multivariate methods through real data and R code.

### Quiz
**Multiple choice.** Which programming language does Everitt and Hothorn's book use?
- R ✓
- Java
- Fortran

**Multiple choice.** How does Everitt and Hothorn's book teach methods?
- Through real data and code ✓
- Through poetry
- Through drawings only

**Multiple choice.** Who wrote “An Introduction to Applied Multivariate Analysis with R” with Brian Everitt?
- Torsten Hothorn ✓
- Dean Wichern
- Kanti Mardia

**Multiple choice.** Which year was Everitt and Hothorn's book published?
- 2011 ✓
- 1982
- 1993

---

# Stage 2: Founding Ideas
level: Explorer
intent: Components, distances and discriminants.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, linear-algebra

This stage covers Pearson's best-fitting planes, Hotelling's principal components, Mahalanobis's distance and Fisher's iris data.

## On lines and planes of closest fit to systems of points in space
- id: kma5 · type: read · creator: Karl Pearson, *Philosophical Magazine* · year: 1901 · length: about 2 hours
- access: free | free online
- link: https://zenodo.org/records/1430636

### Introduction
Pearson showed how to find the line or plane that fits a cloud of points most closely, the geometric idea behind principal components.

### Quiz
**Multiple choice.** What did Pearson's 1901 paper find for a cloud of points?
- The closest-fitting line or plane ✓
- Its colour
- Its average age

**Multiple choice.** Which method grew from Pearson's 1901 idea?
- Principal component analysis ✓
- Linear programming
- Carbon dating

**Multiple choice.** Which journal published Pearson's 1901 paper?
- *Philosophical Magazine* ✓
- *Nature*
- *Psychometrika*

**Multiple choice.** Which year did Pearson publish “On lines and planes of closest fit”?
- 1901 ✓
- 1933
- 1936

## Analysis of a complex of statistical variables into principal components
- id: kma6 · type: read · creator: Harold Hotelling, with free explainers · year: 1933 · length: about 3 hours
- access: free | free explainers online

### Introduction
Hotelling named principal components and developed them as a way to summarise many correlated test scores with a few new variables.

### Quiz
**Multiple choice.** What did Hotelling summarise with a few new variables?
- Many correlated test scores ✓
- Rainfall in one town
- A single number

**Multiple choice.** What name did Hotelling give his new variables?
- Principal components ✓
- Prime factors
- Primary colours

**Multiple choice.** Which journal published Hotelling's 1933 paper?
- *Journal of Educational Psychology* ✓
- *The Lancet*
- *Econometrica*

**Multiple choice.** Which year did Hotelling publish his principal components paper?
- 1933 ✓
- 1901
- 1931

## On the generalised distance in statistics
- id: kma7 · type: read · creator: Prasanta Chandra Mahalanobis · year: 1936 · length: about 2 hours
- access: free | free online
- link: https://dspace.isical.ac.in/items/dabb573e-3ce2-4bef-add0-04efa29d0317/full

### Introduction
Mahalanobis defined a distance between groups that accounts for correlated measurements, first used to compare populations in India.

### Quiz
**Multiple choice.** What does the Mahalanobis distance account for?
- Correlated measurements ✓
- Travel time
- Exchange rates

**Multiple choice.** Which institute did Mahalanobis found in 1931?
- The Indian Statistical Institute ✓
- The Royal Statistical Society
- The Census Bureau

**Multiple choice.** Which country's populations did Mahalanobis first compare?
- India's ✓
- Brazil's
- Norway's

**Multiple choice.** Which year did Mahalanobis publish his generalised distance?
- 1936 ✓
- 1931
- 1901

## The use of multiple measurements in taxonomic problems
- id: kma8 · type: read · creator: Ronald Fisher, *Annals of Eugenics* · year: 1936 · length: about 2 hours
- access: free | free online
- link: https://repository.rothamsted.ac.uk/id/eprint/33079/

### Introduction
Fisher introduced linear discriminant analysis using measurements of 150 iris flowers from three species.

### Quiz
**Multiple choice.** Which flowers did Fisher measure for discriminant analysis?
- Irises ✓
- Roses
- Tulips

**Multiple choice.** How many flowers are in Fisher's iris data?
- 150 ✓
- 15
- 1,500

**Multiple choice.** Which method did Fisher introduce in this paper?
- Linear discriminant analysis ✓
- The lasso
- k-means

**Multiple choice.** Which year did Fisher publish the iris paper?
- 1936 ✓
- 1933
- 1928

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute the first principal component of a small data set by hand.
2. Compare Euclidean and Mahalanobis distance for two correlated variables.
3. Fit a linear discriminant to the iris data with free software.

---

# Stage 3: Theory of Many Variables
level: Reader
intent: The multivariate normal and its tests.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, statistical-inference

This stage covers the Wishart distribution, Hotelling's T², and two classic theory textbooks.

## The generalised product moment distribution in samples from a normal multivariate population
- id: kma9 · type: read · creator: John Wishart, *Biometrika* · year: 1928 · length: about 3 hours
- access: free | free explainers online
- link: https://doi.org/10.1093/biomet/20A.1-2.32

### Introduction
Wishart found the distribution of the sample covariance matrix, the multivariate version of the chi-squared distribution.

### Quiz
**Multiple choice.** Which matrix's distribution did Wishart find?
- The sample covariance matrix ✓
- The identity matrix
- The film The Matrix

**Multiple choice.** Which one-variable distribution does the Wishart distribution generalise?
- The chi-squared distribution ✓
- The uniform distribution
- The binomial distribution

**Multiple choice.** Which journal published Wishart's paper?
- *Biometrika* ✓
- *Psychometrika*
- *Science*

**Multiple choice.** Which year did Wishart publish his distribution?
- 1928 ✓
- 1931
- 1958

## The generalization of Student's ratio
- id: kma10 · type: read · creator: Harold Hotelling, *Annals of Mathematical Statistics* · year: 1931 · length: about 2 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.aoms/1177732979

### Introduction
Hotelling extended Student's t-test to compare means of several variables at once, now called Hotelling's T².

### Quiz
**Multiple choice.** Which test did Hotelling extend to several variables?
- Student's t-test ✓
- The driving test
- The Turing test

**Multiple choice.** What is Hotelling's multivariate statistic now called?
- Hotelling's T² ✓
- Hotelling's pi
- Hotelling's index

**Multiple choice.** Which journal published “The generalization of Student's ratio”?
- *Annals of Mathematical Statistics* ✓
- *Biometrika*
- *Nature*

**Multiple choice.** Which year did Hotelling publish his T² statistic?
- 1931 ✓
- 1933
- 1928

## An Introduction to Multivariate Statistical Analysis
- id: kma11 · type: read · creator: Theodore Anderson · year: 1958 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic theory text on the multivariate normal, estimation, testing and canonical correlations.

### Quiz
**Multiple choice.** Which correlations between two sets of variables does Anderson's text cover?
- Canonical correlations ✓
- Spurious correlations only
- No correlations

**Multiple choice.** Which distribution does Anderson's text centre on?
- The multivariate normal ✓
- The Cauchy distribution
- The exponential distribution only

**Multiple choice.** Who wrote “An Introduction to Multivariate Statistical Analysis”?
- Theodore Anderson ✓
- Richard Johnson
- John Wishart

**Multiple choice.** Which year was Anderson's text first published?
- 1958 ✓
- 1979
- 1928

## Multivariate Analysis (Mardia, Kent and Bibby)
- id: kma12 · type: read · creator: Kanti Mardia, John Kent and John Bibby · year: 1979 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A rigorous and wide-ranging graduate text that includes directional data, multidimensional scaling and tests of multivariate normality.

### Quiz
**Multiple choice.** Which unusual kind of data does Mardia, Kent and Bibby include?
- Directional data ✓
- Musical data
- Smell data

**Multiple choice.** Which tests are Kanti Mardia's measures known for?
- Tests of multivariate normality ✓
- Eye tests
- Driving tests

**Multiple choice.** Who led the 1979 “Multivariate Analysis” with John Kent and John Bibby?
- Kanti Mardia ✓
- Theodore Anderson
- Brian Everitt

**Multiple choice.** Which year was Mardia, Kent and Bibby published?
- 1979 ✓
- 1958
- 1993

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Test whether two groups differ on three measurements with Hotelling's T².
2. Simulate sample covariance matrices and compare them with the Wishart distribution.
3. Explain why running many separate t-tests is risky.

---

# Stage 4: Hidden Factors
level: Connoisseur
intent: Latent variables and measurement.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, psychometrics

This stage covers factor analysis as a statistical method, varimax rotation, the scree test and confirmatory factor analysis.

## Factor Analysis as a Statistical Method
- id: kma13 · type: read · creator: Derrick Lawley and Albert Maxwell · year: 1963 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A short book that put factor analysis on a firm statistical footing with maximum likelihood estimation and tests.

### Quiz
**Multiple choice.** Which estimation method did Lawley and Maxwell use for factor analysis?
- Maximum likelihood ✓
- Guessing
- Majority voting

**Multiple choice.** What did Lawley and Maxwell put factor analysis on?
- A firm statistical footing ✓
- Television
- A stage

**Multiple choice.** Who wrote “Factor Analysis as a Statistical Method” with Albert Maxwell?
- Derrick Lawley ✓
- Henry Kaiser
- Karl Jöreskog

**Multiple choice.** Which year was Lawley and Maxwell's book first published?
- 1963 ✓
- 1958
- 1969

## The varimax criterion for analytic rotation in factor analysis
- id: kma14 · type: read · creator: Henry Kaiser, *Psychometrika* · year: 1958 · length: about 2 hours
- access: free | free explainers online

### Introduction
Kaiser proposed rotating factors to make each variable load strongly on few factors, making results easier to interpret.

### Quiz
**Multiple choice.** What does varimax rotation make easier?
- Interpreting factors ✓
- Collecting data
- Printing graphs

**Multiple choice.** How should each variable load after varimax rotation?
- Strongly on few factors ✓
- Equally on all factors
- On no factors

**Multiple choice.** Which journal published Kaiser's varimax paper?
- *Psychometrika* ✓
- *Biometrika*
- *Econometrica*

**Multiple choice.** Which year did Kaiser propose varimax?
- 1958 ✓
- 1963
- 1966

## The scree test for the number of factors
- id: kma15 · type: read · creator: Raymond Cattell, with free explainers · year: 1966 · length: about 1 hour
- access: free | free explainers online

### Introduction
Cattell suggested plotting eigenvalues and keeping the factors before the curve flattens, like rocks before the scree at a cliff's foot.

### Quiz
**Multiple choice.** What does the scree test plot?
- Eigenvalues ✓
- Prices
- Temperatures

**Multiple choice.** What natural feature gives the scree test its name?
- Loose rocks at the foot of a cliff ✓
- A river delta
- A sand dune

**Multiple choice.** What question does Cattell's scree test help answer?
- How many factors to keep ✓
- Which journal to choose
- How many authors to list

**Multiple choice.** Which year did Cattell publish the scree test?
- 1966 ✓
- 1958
- 1969

## A general approach to confirmatory maximum likelihood factor analysis
- id: kma16 · type: read · creator: Karl Jöreskog, *Psychometrika* · year: 1969 · length: about 3 hours
- access: free | free explainers online

### Introduction
Jöreskog showed how to test a factor structure chosen in advance, the basis of structural equation modelling and the LISREL software.

### Quiz
**Multiple choice.** What can confirmatory factor analysis test?
- A factor structure chosen in advance ✓
- Only random guesses
- Spelling

**Multiple choice.** Which software grew from Jöreskog's work?
- LISREL ✓
- Excel
- Photoshop

**Multiple choice.** Which country was Karl Jöreskog from?
- Sweden ✓
- Kenya
- Chile

**Multiple choice.** Which year did Jöreskog publish his confirmatory factor analysis paper?
- 1969 ✓
- 1966
- 1963

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run a factor analysis on a free questionnaire data set and name the factors.
2. Draw a scree plot and decide how many factors to keep.
3. Explain the difference between principal components and factor analysis.

---

# Stage 5: Groups and Maps
level: Specialist
intent: Clustering and scaling.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, unsupervised-learning

This stage covers k-means, hierarchical clustering, multidimensional scaling and correspondence analysis.

## Some methods for classification and analysis of multivariate observations
- id: kma17 · type: read · creator: James MacQueen · year: 1967 · length: about 2 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.bsmsp/1200512992

### Introduction
MacQueen named and analysed k-means, which splits cases into k groups around moving centres.

### Quiz
**Multiple choice.** Which clustering method did MacQueen name?
- k-means ✓
- Random forests
- The lasso

**Multiple choice.** Around what does k-means group the cases?
- Moving centres ✓
- Fixed cities
- Prime numbers

**Multiple choice.** Where was MacQueen's paper presented?
- The Berkeley Symposium on Mathematical Statistics and Probability ✓
- The Olympic Games
- The UN

**Multiple choice.** Which year did MacQueen publish k-means?
- 1967 ✓
- 1963
- 1964

## Hierarchical grouping to optimize an objective function
- id: kma18 · type: read · creator: Joe Ward, *Journal of the American Statistical Association* · year: 1963 · length: about 2 hours
- access: free | free explainers online

### Introduction
Ward's method merges clusters step by step, each time choosing the merge that adds the least spread within groups.

### Quiz
**Multiple choice.** What does Ward's method choose at each merge?
- The merge adding the least spread within groups ✓
- A random merge
- The largest group

**Multiple choice.** What kind of tree shows the merges in Ward's method?
- A dendrogram ✓
- An oak
- A family tree of kings

**Multiple choice.** Which journal published Ward's method?
- *Journal of the American Statistical Association* ✓
- *Psychometrika*
- *Nature*

**Multiple choice.** Which year did Ward publish his hierarchical grouping method?
- 1963 ✓
- 1967
- 1964

## Multidimensional scaling by optimizing goodness of fit to a nonmetric hypothesis
- id: kma19 · type: read · creator: Joseph Kruskal, *Psychometrika* · year: 1964 · length: about 3 hours
- access: free | free explainers online

### Introduction
Kruskal showed how to draw a map of points whose distances match the rank order of measured dissimilarities.

### Quiz
**Multiple choice.** What does Kruskal's scaling produce?
- A map of points ✓
- A song
- A spreadsheet of names

**Multiple choice.** What must the map distances match in nonmetric scaling?
- The rank order of dissimilarities ✓
- Exact miles
- Random numbers

**Multiple choice.** What measure of misfit did Kruskal use?
- Stress ✓
- Joy
- Speed

**Multiple choice.** Which year did Kruskal publish nonmetric multidimensional scaling?
- 1964 ✓
- 1963
- 1958

## Correspondence Analysis in Practice
- id: kma20 · type: read · creator: Michael Greenacre · year: 1993 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical guide to correspondence analysis, the French-born method for mapping the rows and columns of a table of counts.

### Quiz
**Multiple choice.** What does correspondence analysis map?
- The rows and columns of a table of counts ✓
- Ocean currents
- Train timetables

**Multiple choice.** In which country did correspondence analysis grow, through Jean-Paul Benzécri?
- France ✓
- Japan
- Argentina

**Multiple choice.** Who wrote “Correspondence Analysis in Practice”?
- Michael Greenacre ✓
- Joseph Kruskal
- James MacQueen

**Multiple choice.** Which year was “Correspondence Analysis in Practice” first published?
- 1993 ✓
- 1967
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Cluster a free data set with k-means and with Ward's method and compare.
2. Draw a map of cities from a table of road distances using scaling.
3. Explain why clustering always finds groups, even in random data.

---

# Stage 6: High Dimensions
level: Expert
intent: Many variables, few cases.
gate: Score 70% or more across this stage's quizzes.
covers: multivariate-statistics, machine-learning

The final stage covers t-SNE, shrinkage of covariance matrices, random matrix theory for principal components and current research.

## Visualizing data using t-SNE
- id: kma21 · type: read · creator: Laurens van der Maaten and Geoffrey Hinton, *Journal of Machine Learning Research* · year: 2008 · length: about 3 hours
- access: free | free online
- link: https://jmlr.org/papers/v9/vandermaaten08a.html

### Introduction
t-SNE draws high-dimensional data in two dimensions by keeping close neighbours close, widely used for genes and images.

### Quiz
**Multiple choice.** What does t-SNE try to keep close in its picture?
- Close neighbours ✓
- Distant outliers
- Alphabetical order

**Multiple choice.** In how many dimensions does t-SNE usually draw data?
- Two ✓
- Ten
- One hundred

**Multiple choice.** Who wrote the t-SNE paper with Laurens van der Maaten?
- Geoffrey Hinton ✓
- Joseph Kruskal
- Olivier Ledoit

**Multiple choice.** Which year was the t-SNE paper published?
- 2008 ✓
- 2004
- 2001

## A well-conditioned estimator for large-dimensional covariance matrices
- id: kma22 · type: read · creator: Olivier Ledoit and Michael Wolf, *Journal of Multivariate Analysis* · year: 2004 · length: about 3 hours
- access: free | free online
- link: https://www.econ.uzh.ch/dam/jcr:ffffffff-961c-1dd9-ffff-ffffceb83f14/wellCond.pdf

### Introduction
Ledoit and Wolf shrink the sample covariance matrix towards a simple target, giving stable estimates when variables outnumber cases.

### Quiz
**Multiple choice.** Towards what do Ledoit and Wolf shrink the covariance matrix?
- A simple target ✓
- Zero always
- A random matrix

**Multiple choice.** When is Ledoit–Wolf shrinkage most useful?
- When variables outnumber cases ✓
- When there is one variable
- Never

**Multiple choice.** Which journal published the Ledoit–Wolf estimator?
- *Journal of Multivariate Analysis* ✓
- *Psychometrika*
- *The Lancet*

**Multiple choice.** Which year did Ledoit and Wolf publish their estimator?
- 2004 ✓
- 2008
- 2001

## On the distribution of the largest eigenvalue in principal components analysis
- id: kma23 · type: read · creator: Iain Johnstone, *Annals of Statistics* · year: 2001 · length: about 4 hours
- access: free | free online
- link: https://projecteuclid.org/euclid.aos/1009210544

### Introduction
Johnstone showed that the largest eigenvalue in high-dimensional data follows the Tracy–Widom law from random matrix theory.

### Quiz
**Multiple choice.** Which law does the largest eigenvalue follow, by Johnstone?
- The Tracy–Widom law ✓
- Ohm's law
- Moore's law

**Multiple choice.** Which theory did Johnstone bring to principal components?
- Random matrix theory ✓
- Game theory
- Music theory

**Multiple choice.** Which journal published Johnstone's paper?
- *Annals of Statistics* ✓
- *Biometrika*
- *Econometrica*

**Multiple choice.** Which year did Johnstone publish his largest-eigenvalue paper?
- 2001 ✓
- 2004
- 1964

## Reading current research
- id: kma24 · type: read · creator: arXiv stat.ME and the *Journal of Multivariate Analysis* · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper on multivariate methods, noting the data, the dimension and how results were checked.

### Quiz
**Multiple choice.** Which journal specialises in multivariate methods?
- *Journal of Multivariate Analysis* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** What should you note about the data in a multivariate paper?
- How many variables and cases it has ✓
- Its font
- Its page count

**Multiple choice.** Why check how a multivariate result was validated?
- Patterns can appear by chance in many variables ✓
- To find typos
- Journals require pictures

**Multiple choice.** Do many statistics papers have free preprints?
- Yes ✓
- No
- Only before 1936

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare a PCA plot and a t-SNE plot of the same data set.
2. Show how a shrinkage estimator stabilises a covariance matrix with few cases.
3. Summarise a recent multivariate statistics paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of multivariate statistics. To earn the **Ascent Mastery: Multivariate statistics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Analysis portfolio.** Carry out and report ten multivariate analyses on free data sets, from principal components to clustering.
3. **Data project.** Explore a real data set with many variables and explain the patterns you find and how sure you are.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a hundred measurements be summed up in two?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Statistics | Stage 1 | The Statistics path | Free + paid |
| Linear algebra | Stage 2 | The Linear algebra path | Free + paid |
| Psychometrics | Stage 4 | The Psychometrics path | Free + paid |

# Bridges to other subjects

- **Psychology:** factor analysis of tests.
- **Biology:** gene expression and taxonomy.
- **Finance:** covariance and portfolios.
- **Machine learning:** dimension reduction.
- **Ecology:** ordination of species data.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by statisticians from more than one country
- [ ] Every worked number checked by recalculation
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
