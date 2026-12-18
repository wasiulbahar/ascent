---
path: Harmonic analysis
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Harmonic analysis

The mathematics of breaking functions into waves: Fourier series and transforms, convergence and its surprises, singular integrals, harmonic analysis on groups and number fields, and modern tools from wavelets to compressed sensing. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free Stanford course, an interactive essay, historic papers and many free research papers cover the core. You need calculus, linear algebra and some real analysis.

# About harmonic analysis

Harmonic analysis writes functions as sums or integrals of simple waves and studies how well this works. It began with vibrating strings and heat flow, forced mathematicians to make ideas like function and integral precise, and now runs through signal processing, number theory, physics and data science.

This path starts with friendly books, a free course and an interactive essay, reads the early debates on trigonometric series, studies convergence from Kolmogorov to Carleson, learns singular integrals, meets harmonic analysis on groups and number fields, and ends with compressed sensing, decoupling and current research.

**Trivia**
- At 19, Andrey Kolmogorov built an integrable function whose Fourier series diverges almost everywhere.
- Lennart Carleson proved in 1966 that the Fourier series of a square-integrable function converges almost everywhere, a result many expected to be false.
- Lev Pontryagin, who developed duality for topological groups, was blind from the age of 14.
- JPEG 2000 image compression uses wavelets, a tool from harmonic analysis.

### Timeline
- **1753 · Daniel Bernoulli** writes a vibrating string as a sum of sine waves.
- **1829 · Peter Gustav Lejeune Dirichlet** proves convergence of Fourier series for well-behaved functions.
- **1854 · Bernhard Riemann** defines his integral while studying trigonometric series.
- **1899 · Josiah Willard Gibbs** describes the overshoot of Fourier series at a jump.
- **1923 · Andrey Kolmogorov** builds an integrable function with a divergent Fourier series.
- **1927 · Fritz Peter and Hermann Weyl** extend Fourier series to compact groups.
- **1952 · Alberto Calderón and Antoni Zygmund** found the theory of singular integrals.
- **1966 · Lennart Carleson** proves almost-everywhere convergence for square-integrable functions.
- **2006 · Emmanuel Candès, Justin Romberg and Terence Tao** show signals can be recovered from few samples.
- **2016 · Jean Bourgain, Ciprian Demeter and Larry Guth** prove the main conjecture of Vinogradov's mean value theorem.

# What you will be able to do

At the end of this path you will know harmonic analysis the way a strong graduate course expects. You will be able to:

- **Use Fourier series and transforms:** coefficients, convolution, Plancherel and inversion.
- **Judge convergence:** pointwise, mean-square and almost-everywhere results and counterexamples.
- **Work with singular integrals:** the Hilbert transform, maximal functions and Calderón–Zygmund theory.
- **Analyse on groups:** characters, duality and Fourier analysis on finite and compact groups.
- **Apply modern tools:** wavelets, sparse recovery and decoupling.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Functions as waves.
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, signal-processing

Begin with a story-rich book, a free Stanford course, an interactive essay and a gentle Princeton textbook.

## Fourier Analysis
- id: jwu1 · type: read · creator: T. W. Körner · year: 1988 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A rich, readable book of short chapters mixing theory with stories and applications, from cables under the sea to the age of the Earth.

### Quiz
**Multiple choice.** How are the chapters of Körner's “Fourier Analysis” described?
- Short, mixing theory and stories ✓
- Long legal briefs
- Only tables

**Multiple choice.** Which undersea technology appears among Körner's applications?
- Telegraph cables ✓
- Submarine sandwiches
- Coral farming

**Multiple choice.** Who wrote the 1988 “Fourier Analysis” for Cambridge University Press?
- T. W. Körner ✓
- Elias Stein
- Brad Osgood

**Multiple choice.** Which year was Körner's “Fourier Analysis” published?
- 1988 ✓
- 2003
- 1968

## The Fourier Transform and Its Applications (EE261)
- id: jwu2 · type: course · creator: Brad Osgood, Stanford University · year: 2007 · length: about 40 hours
- access: free | free online
- link: https://podcasts.apple.com/us/podcast/the-fourier-transforms-and-its-applications/id384232849

### Introduction
Recorded Stanford lectures and free notes on Fourier series, the Fourier transform, sampling and applications in engineering.

### Quiz
**Multiple choice.** Which university recorded Brad Osgood's Fourier transform lectures?
- Stanford ✓
- Cambridge
- Tsinghua

**Multiple choice.** Which topic links Osgood's course to digital audio?
- Sampling ✓
- Knitting
- Sculpture

**Multiple choice.** Who teaches the EE261 course?
- Brad Osgood ✓
- T. W. Körner
- Lennart Carleson

**Multiple choice.** Which year were Osgood's EE261 lectures recorded?
- 2007 ✓
- 1988
- 2018

## An Interactive Introduction to Fourier Transforms
- id: jwu3 · type: read · creator: Jez Swanson · year: 2018 · length: about 1 hour
- access: free | free online
- link: https://jezzamon.com/fourier/

### Introduction
A playful web essay where you draw waves and shapes and watch them split into circles and sine waves.

### Quiz
**Multiple choice.** What can readers do in Jez Swanson's essay?
- Draw waves and watch them split into sine waves ✓
- Play chess
- Book flights

**Multiple choice.** What shapes rotate to rebuild drawings in Swanson's essay?
- Circles ✓
- Cubes
- Stars

**Multiple choice.** Who made “An Interactive Introduction to Fourier Transforms”?
- Jez Swanson ✓
- Brad Osgood
- Elias Stein

**Multiple choice.** Which year was Swanson's interactive essay published?
- 2018 ✓
- 2007
- 2003

## Fourier Analysis: An Introduction
- id: jwu4 · type: read · creator: Elias Stein and Rami Shakarchi · year: 2003 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
The first volume of the Princeton Lectures in Analysis, covering Fourier series, the Fourier transform and finite groups.

### Quiz
**Multiple choice.** Which series of lectures does Stein and Shakarchi's Fourier book open?
- The Princeton Lectures in Analysis ✓
- The Gifford Lectures
- The Reith Lectures

**Multiple choice.** Which groups get Fourier analysis near the end of Stein and Shakarchi?
- Finite abelian groups ✓
- Rock bands
- Infinite matrices

**Multiple choice.** Who co-wrote “Fourier Analysis: An Introduction” with Elias Stein?
- Rami Shakarchi ✓
- Antoni Zygmund
- Charles Fefferman

**Multiple choice.** Which year was Stein and Shakarchi's Fourier book published?
- 2003 ✓
- 1988
- 1970

---

# Stage 2: Trigonometric Series
level: Explorer
intent: How the subject began.
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, analysis

This stage covers the vibrating string debate, Dirichlet's convergence proof, Riemann's integral and the Gibbs phenomenon.

## The vibrating string controversy
- id: jwu5 · type: read · creator: Daniel Bernoulli, Leonhard Euler and Jean d'Alembert, with free explainers · year: 1753 · length: about 3 hours
- access: free | free explainers online
- link: https://www.britannica.com/science/analysis-mathematics/Trigonometric-series-solutions

### Introduction
Bernoulli claimed any string motion is a sum of sine waves; Euler and d'Alembert disagreed, starting a debate about what a function is.

### Quiz
**Multiple choice.** What did Bernoulli claim any vibrating string motion is?
- A sum of sine waves ✓
- A straight line
- A random walk

**Multiple choice.** Which big question did the vibrating string debate open?
- What a function is ✓
- How to tune a piano
- Who invented the violin

**Multiple choice.** Who argued against Bernoulli with Euler?
- Jean d'Alembert ✓
- Joseph Fourier
- Bernhard Riemann

**Multiple choice.** Which year did Bernoulli publish his sine-wave solution?
- 1753 ✓
- 1829
- 1807

## On the convergence of trigonometric series
- id: jwu6 · type: read · creator: Peter Gustav Lejeune Dirichlet, with free explainers · year: 1829 · length: about 3 hours
- access: free | free explainers online
- link: https://arxiv.org/abs/0806.1294

### Introduction
Dirichlet gave the first rigorous proof that Fourier series converge for functions with finitely many jumps and turns.

### Quiz
**Multiple choice.** What did Dirichlet first rigorously prove about Fourier series?
- That they converge for well-behaved functions ✓
- That they always diverge
- That they are finite

**Multiple choice.** Which functions did Dirichlet's 1829 proof cover?
- Those with finitely many jumps and turns ✓
- Only polynomials
- Every function

**Multiple choice.** Which country was Dirichlet working in?
- Germany ✓
- Japan
- Egypt

**Multiple choice.** Which year did Dirichlet publish his convergence proof?
- 1829 ✓
- 1753
- 1854

## On the representability of a function by a trigonometric series
- id: jwu7 · type: read · creator: Bernhard Riemann, with free translations · year: 1854 · length: about 4 hours
- access: free | free online
- link: https://www.maths.tcd.ie/pub/HistMath/People/Riemann/Trig

### Introduction
Riemann's habilitation thesis defined the Riemann integral in order to study which functions have trigonometric series.

### Quiz
**Multiple choice.** Which integral did Riemann define in his habilitation thesis?
- The Riemann integral ✓
- The Lebesgue integral
- The Ito integral

**Multiple choice.** Why did Riemann need a new integral?
- To study trigonometric series ✓
- To measure land
- To price bonds

**Multiple choice.** Who published Riemann's thesis after his death?
- Richard Dedekind ✓
- Joseph Fourier
- Andrey Kolmogorov

**Multiple choice.** Which year did Riemann write his thesis on trigonometric series?
- 1854 ✓
- 1829
- 1899

## The Gibbs phenomenon
- id: jwu8 · type: read · creator: Josiah Willard Gibbs, with free explainers · year: 1899 · length: about 2 hours
- access: free | free explainers online

### Introduction
Near a jump, partial sums of a Fourier series overshoot by about 9 per cent however many terms you take.

### Quiz
**Multiple choice.** By about how much do Fourier partial sums overshoot at a jump?
- About 9 per cent ✓
- Exactly zero
- About 90 per cent

**Multiple choice.** Does the overshoot disappear with more terms?
- No, it stays about the same size ✓
- Yes, completely
- It doubles each time

**Multiple choice.** Which journal printed Gibbs's 1899 letter?
- *Nature* ✓
- *Acta Mathematica*
- *Vogue*

**Multiple choice.** Which year did Gibbs describe the overshoot?
- 1899 ✓
- 1854
- 1923

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute the Fourier series of a square wave and plot partial sums.
2. Measure the Gibbs overshoot numerically for your square wave.
3. Explain why the vibrating string debate changed the idea of a function.

---

# Stage 3: Convergence and Its Surprises
level: Reader
intent: When do series work?
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, functional-analysis

This stage covers Zygmund's great treatise, Katznelson's textbook, Kolmogorov's divergent series and Carleson's theorem.

## Trigonometric Series
- id: jwu9 · type: read · creator: Antoni Zygmund · year: 1935 · length: about 100 hours
- access: paid | buy, or borrow from a library

### Introduction
The great treatise of classical Fourier series, used by generations of analysts and expanded in later editions.

### Quiz
**Multiple choice.** Which subject does Zygmund's treatise cover?
- Classical Fourier series ✓
- Ancient trade routes
- Organic chemistry

**Multiple choice.** Which country was Antoni Zygmund from?
- Poland ✓
- Portugal
- Peru

**Multiple choice.** Who wrote “Trigonometric Series”?
- Antoni Zygmund ✓
- Yitzhak Katznelson
- Lennart Carleson

**Multiple choice.** Which year was Zygmund's “Trigonometric Series” first published?
- 1935 ✓
- 1968
- 1899

## An Introduction to Harmonic Analysis
- id: jwu10 · type: read · creator: Yitzhak Katznelson · year: 1968 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A compact graduate text covering Fourier series, Banach algebras and harmonic analysis on locally compact abelian groups.

### Quiz
**Multiple choice.** Which algebras appear in Katznelson's harmonic analysis text?
- Banach algebras ✓
- Boolean algebras only
- School algebra only

**Multiple choice.** Which groups does Katznelson's last part cover?
- Locally compact abelian groups ✓
- Pop groups
- Finite simple groups

**Multiple choice.** Who wrote “An Introduction to Harmonic Analysis”?
- Yitzhak Katznelson ✓
- Antoni Zygmund
- Elias Stein

**Multiple choice.** Which year was Katznelson's text first published?
- 1968 ✓
- 1935
- 2003

## An integrable function with an almost everywhere divergent Fourier series
- id: jwu11 · type: read · creator: Andrey Kolmogorov, with free explainers · year: 1923 · length: about 2 hours
- access: free | free explainers online

### Introduction
At 19, Kolmogorov built an integrable function whose Fourier series fails to converge almost everywhere.

### Quiz
**Multiple choice.** How old was Kolmogorov when he built his divergent Fourier series?
- 19 ✓
- 45
- 9

**Multiple choice.** Where does the Fourier series of Kolmogorov's function fail to converge?
- Almost everywhere ✓
- At one point only
- Nowhere

**Multiple choice.** Which country did Kolmogorov work in?
- Russia (the Soviet Union) ✓
- Sweden
- Argentina

**Multiple choice.** Which year did Kolmogorov publish his example?
- 1923 ✓
- 1966
- 1935

## On convergence and growth of partial sums of Fourier series
- id: jwu12 · type: read · creator: Lennart Carleson, *Acta Mathematica* · year: 1966 · length: about 4 hours
- access: free | free online
- link: https://doi.org/10.1007/BF02392815

### Introduction
Carleson proved that Fourier series of square-integrable functions converge almost everywhere, a famously hard result.

### Quiz
**Multiple choice.** For which functions did Carleson prove almost-everywhere convergence?
- Square-integrable functions ✓
- Only continuous functions with jumps
- No functions

**Multiple choice.** Which prize did Carleson later win?
- The Abel Prize ✓
- The Turing Award
- The Nobel Prize in Physics

**Multiple choice.** Which country was Lennart Carleson from?
- Sweden ✓
- Hungary
- Brazil

**Multiple choice.** Which year did Carleson publish his convergence theorem?
- 1966 ✓
- 1923
- 1972

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that Fourier series of square-integrable functions converge in the mean-square sense.
2. Explain why mean-square and pointwise convergence are different questions.
3. Describe how Kolmogorov's and Carleson's results fit together.

---

# Stage 4: Singular Integrals
level: Connoisseur
intent: The Chicago school.
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, measure-theory

This stage covers Calderón and Zygmund's founding paper, Stein's classic book, Fefferman and Stein's Hardy spaces and a modern graduate text.

## On the existence of certain singular integrals
- id: jwu13 · type: read · creator: Alberto Calderón and Antoni Zygmund, *Acta Mathematica* · year: 1952 · length: about 4 hours
- access: free | free online
- link: https://doi.org/10.1007/BF02392130

### Introduction
Calderón and Zygmund built the theory of singular integral operators that generalise the Hilbert transform to many dimensions.

### Quiz
**Multiple choice.** Which operator do Calderón–Zygmund singular integrals generalise?
- The Hilbert transform ✓
- The Laplace transform only
- The identity matrix

**Multiple choice.** Which country was Alberto Calderón from?
- Argentina ✓
- Norway
- Japan

**Multiple choice.** Which journal published “On the existence of certain singular integrals”?
- *Acta Mathematica* ✓
- *Science*
- *Annals of Physics*

**Multiple choice.** Which year did Calderón and Zygmund publish their paper?
- 1952 ✓
- 1935
- 1970

## Singular Integrals and Differentiability Properties of Functions
- id: jwu14 · type: read · creator: Elias Stein · year: 1970 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic monograph that made Calderón–Zygmund theory accessible, with maximal functions and Sobolev spaces.

### Quiz
**Multiple choice.** Which theory did Stein's 1970 book make accessible?
- Calderón–Zygmund theory ✓
- String theory
- Game theory

**Multiple choice.** Which functions control averages in Stein's 1970 book?
- Maximal functions ✓
- Minimal wages
- Trigonometric tables

**Multiple choice.** Who wrote “Singular Integrals and Differentiability Properties of Functions”?
- Elias Stein ✓
- Charles Fefferman
- Loukas Grafakos

**Multiple choice.** Which year was Stein's book on singular integrals published?
- 1970 ✓
- 1952
- 2008

## Hp spaces of several variables
- id: jwu15 · type: read · creator: Charles Fefferman and Elias Stein, *Acta Mathematica* · year: 1972 · length: about 4 hours
- access: free | free online
- link: https://doi.org/10.1007/BF02392215

### Introduction
Fefferman and Stein gave real-variable methods for Hardy spaces and showed that BMO is the dual of H1.

### Quiz
**Multiple choice.** Which space did Fefferman and Stein show is the dual of H1?
- BMO ✓
- L2
- The real line

**Multiple choice.** Which methods did Fefferman and Stein use for Hardy spaces?
- Real-variable methods ✓
- Experimental methods
- Polling methods

**Multiple choice.** Which prize did Charles Fefferman win in 1978?
- The Fields Medal ✓
- The Booker Prize
- The Abel Prize

**Multiple choice.** Which year did Fefferman and Stein publish their Hardy space paper?
- 1972 ✓
- 1952
- 1966

## Classical Fourier Analysis
- id: jwu16 · type: read · creator: Loukas Grafakos · year: 2008 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A modern graduate textbook covering interpolation, maximal functions, singular integrals and Littlewood–Paley theory, with many exercises.

### Quiz
**Multiple choice.** Which theory of frequency pieces does Grafakos cover?
- Littlewood–Paley theory ✓
- Darwinian theory
- Queueing theory

**Multiple choice.** What does Grafakos's textbook include many of?
- Exercises ✓
- Maps
- Recipes

**Multiple choice.** Who wrote “Classical Fourier Analysis”?
- Loukas Grafakos ✓
- Elias Stein
- Yitzhak Katznelson

**Multiple choice.** Which year was the second edition of Grafakos's book published?
- 2008 ✓
- 1970
- 1988

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that the Hardy–Littlewood maximal function is weak type (1,1).
2. Compute the Hilbert transform of a simple function.
3. Explain what the Calderón–Zygmund decomposition does.

---

# Stage 5: Groups and Numbers
level: Specialist
intent: Harmonic analysis beyond the line.
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, group-theory

This stage covers the Peter–Weyl theorem, Pontryagin duality, Tate's thesis and Fourier analysis on finite groups.

## The Peter–Weyl theorem
- id: jwu17 · type: read · creator: Fritz Peter and Hermann Weyl, with free explainers · year: 1927 · length: about 3 hours
- access: free | free explainers online
- link: https://eudml.org/doc/182662

### Introduction
Peter and Weyl extended Fourier series to compact groups, using matrix entries of representations in place of sines and cosines.

### Quiz
**Multiple choice.** To which groups did Peter and Weyl extend Fourier series?
- Compact groups ✓
- Finite fields only
- Rock bands

**Multiple choice.** What replaces sines and cosines in the Peter–Weyl theorem?
- Matrix entries of representations ✓
- Prime numbers
- Random noise

**Multiple choice.** Who was Hermann Weyl's co-author on the 1927 theorem?
- Fritz Peter ✓
- Lev Pontryagin
- John Tate

**Multiple choice.** Which year did Peter and Weyl publish their theorem?
- 1927 ✓
- 1934
- 1950

## Pontryagin duality
- id: jwu18 · type: read · creator: Lev Pontryagin, with free explainers · year: 1934 · length: about 3 hours
- access: free | free explainers online

### Introduction
Pontryagin showed that every locally compact abelian group has a dual group of characters, and the dual of the dual is the original group.

### Quiz
**Multiple choice.** What is the dual of the dual group, by Pontryagin duality?
- The original group ✓
- The empty set
- The real line always

**Multiple choice.** What are the elements of a dual group called?
- Characters ✓
- Players
- Atoms

**Multiple choice.** What disability did Lev Pontryagin overcome?
- Blindness ✓
- Deafness
- Paralysis

**Multiple choice.** Which year did Pontryagin publish his duality theorem?
- 1934 ✓
- 1927
- 1952

## Fourier analysis in number fields and Hecke's zeta-functions
- id: jwu19 · type: read · creator: John Tate, with free explainers · year: 1950 · length: about 4 hours
- access: free | free explainers online

### Introduction
Tate's PhD thesis used harmonic analysis on adeles to give a clean proof of the properties of zeta functions.

### Quiz
**Multiple choice.** Which number objects did Tate's thesis use harmonic analysis on?
- Adeles ✓
- Matrices
- Graphs

**Multiple choice.** Which functions did Tate study in his thesis?
- Zeta functions ✓
- Wave functions
- Utility functions

**Multiple choice.** What kind of work was Tate's 1950 text?
- A PhD thesis ✓
- A textbook for children
- A film

**Multiple choice.** Which year did Tate complete his thesis?
- 1950 ✓
- 1934
- 1967

## Fourier Analysis on Finite Groups and Applications
- id: jwu20 · type: read · creator: Audrey Terras · year: 1999 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
An approachable book on Fourier analysis for finite groups, with applications to graphs, codes, chemistry and signal processing.

### Quiz
**Multiple choice.** Which groups does Audrey Terras's book focus on?
- Finite groups ✓
- Lie groups only
- Political groups

**Multiple choice.** Which field is among Terras's applications?
- Chemistry ✓
- Archery
- Poetry

**Multiple choice.** Who wrote “Fourier Analysis on Finite Groups and Applications”?
- Audrey Terras ✓
- Elias Stein
- John Tate

**Multiple choice.** Which year was Terras's book published?
- 1999 ✓
- 2008
- 1927

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute the characters of the cyclic group of order 6.
2. Explain how the discrete Fourier transform is Fourier analysis on a finite group.
3. Describe in plain words why Tate's thesis was so influential.

---

# Stage 6: Modern Frontiers
level: Expert
intent: Sparsity, waves and research.
gate: Score 70% or more across this stage's quizzes.
covers: harmonic-analysis, signal-processing

The final stage covers wavelets, compressed sensing, decoupling in number theory and current research.

## Wavelets: seeing the forest and the trees
- id: jwu21 · type: read · creator: Dana Mackenzie, US National Academy of Sciences · year: 2001 · length: about 1 hour
- access: free | free online

### Introduction
A clear article on how wavelets grew from pure mathematics and geophysics into tools for fingerprints, images and sound.

### Quiz
**Multiple choice.** Which police records were compressed using wavelets, as Mackenzie describes?
- Fingerprints ✓
- Car plates
- Parking tickets

**Multiple choice.** Which science helped give birth to wavelets?
- Geophysics ✓
- Astrology
- Botany

**Multiple choice.** Who wrote “Wavelets: seeing the forest and the trees”?
- Dana Mackenzie ✓
- Terence Tao
- Elias Stein

**Multiple choice.** Which year was Mackenzie's wavelets article published?
- 2001 ✓
- 2006
- 1999

## Robust uncertainty principles: exact signal reconstruction from highly incomplete frequency information
- id: jwu22 · type: read · creator: Emmanuel Candès, Justin Romberg and Terence Tao · year: 2006 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/math/0409186

### Introduction
A founding paper of compressed sensing, showing sparse signals can be recovered exactly from far fewer samples than expected.

### Quiz
**Multiple choice.** Which signals can be recovered from few samples, by Candès, Romberg and Tao?
- Sparse signals ✓
- All signals
- Only random noise

**Multiple choice.** Which field did the Candès–Romberg–Tao paper help found?
- Compressed sensing ✓
- Quantum gravity
- Linguistics

**Multiple choice.** Which medical scanner has been sped up by compressed sensing?
- MRI ✓
- Stethoscope
- Thermometer

**Multiple choice.** Which year was the robust uncertainty principles paper published?
- 2006 ✓
- 2001
- 2016

## Proof of the main conjecture in Vinogradov's mean value theorem for degrees higher than three
- id: jwu23 · type: read · creator: Jean Bourgain, Ciprian Demeter and Larry Guth · year: 2016 · length: about 5 hours
- access: free | free online
- link: https://arxiv.org/abs/1512.01565

### Introduction
Using a harmonic analysis tool called decoupling, the authors settled a century-old problem in number theory.

### Quiz
**Multiple choice.** Which harmonic analysis tool did Bourgain, Demeter and Guth use?
- Decoupling ✓
- Long division
- Bubble sort

**Multiple choice.** Which subject's problem did their decoupling paper settle?
- Number theory ✓
- Botany
- Economics

**Multiple choice.** Whose mean value theorem is in the 2016 paper's title?
- Vinogradov's ✓
- Lagrange's
- Rolle's

**Multiple choice.** Which year was the Vinogradov main conjecture paper published?
- 2016 ✓
- 2006
- 1966

## Reading current research
- id: jwu24 · type: read · creator: arXiv math.CA and harmonic analysis journals · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper in harmonic analysis, noting the main estimate and how it is proved.

### Quiz
**Multiple choice.** Which arXiv section covers classical analysis and harmonic analysis?
- math.CA ✓
- math.AG
- cs.DB

**Multiple choice.** What is often the main result in a harmonic analysis paper?
- An inequality or estimate ✓
- A poem
- A photograph

**Multiple choice.** Why compare a new estimate with older ones?
- To see what has improved ✓
- To check the spelling
- To count pages

**Multiple choice.** Do many harmonic analysis papers have free preprints?
- Yes ✓
- No
- Only before 1950

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compress a signal with the Haar wavelet and compare it with the original.
2. Recover a sparse signal from few samples with free software.
3. Summarise a recent harmonic analysis paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of harmonic analysis. To earn the **Ascent Mastery: Harmonic analysis** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Write ten careful proofs on Fourier series, the Fourier transform, maximal functions and characters.
3. **Signal project.** Analyse a real sound or image with Fourier and wavelet tools and explain what you find.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can any sound be made of pure tones?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Signal processing | Stage 6 | The Signal processing path | Free + paid |
| Number theory | Stage 5 | The Number theory path | Free + paid |
| Functional analysis | Stage 3 | The Functional analysis path | Free + paid |

# Bridges to other subjects

- **Signal processing:** filters and sampling.
- **Number theory:** zeta functions and sums.
- **Quantum mechanics:** the uncertainty principle.
- **Medical imaging:** MRI and compressed sensing.
- **Partial differential equations:** heat and wave equations.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
