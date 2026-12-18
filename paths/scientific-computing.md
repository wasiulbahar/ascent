---
path: Scientific computing
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Scientific computing

Using computers to do science: the first weather forecasts and simulations on ENIAC, the numerical building blocks of linear solvers, floating point and multigrid, supercomputers and parallel programming, reliable research software, and new methods that mix simulation with machine learning. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free lessons, a free MIT course, a free textbook on high performance computing, free standards and many open-access papers cover the core. You need school calculus and some programming; linear algebra helps from Stage 3.

# About scientific computing

Scientific computing uses mathematics, algorithms and computers to simulate and analyse the natural and engineered world, from weather and climate to galaxies, molecules, aircraft and epidemics. It sits between numerical analysis, computer science and every science that relies on simulation.

This path starts with free lessons, a free course, a textbook and a history of the first computers, reads the pioneers of numerical weather prediction and computer experiments, learns linear solvers, floating point and multigrid, studies supercomputers and parallel programming, learns how to write reliable, reproducible research software, and ends with machine learning in simulation and current research.

**Trivia**
- The first computer weather forecast, run on ENIAC in 1950, took about 24 hours to predict 24 hours ahead.
- The Fermi–Pasta–Ulam–Tsingou experiment expected energy to spread evenly between vibrations, but it kept returning almost to where it started.
- The world's fastest supercomputers now perform more than a billion billion calculations per second.
- Jon Claerbout argued that a computational paper is only advertising; the real scholarship is the code and data that made its figures.

### Timeline
- **1946 · ENIAC** is unveiled at the University of Pennsylvania.
- **1949 · Nicholas Metropolis and Stanislaw Ulam** publish “The Monte Carlo method”.
- **1950 · Jule Charney, Ragnar Fjørtoft and John von Neumann** run the first computer weather forecast.
- **1955 · Fermi, Pasta, Ulam and Tsingou** report a surprising computer experiment.
- **1977 · Achi Brandt** publishes multigrid methods.
- **1979 · Charles Lawson and colleagues** define the Basic Linear Algebra Subprograms.
- **1994 · The MPI Forum** publishes the Message Passing Interface standard.
- **2012 · Julia** is released as an open-source language for numerical computing.
- **2020 · NumPy's developers** describe array programming in *Nature*.
- **2022 · The Frontier supercomputer** passes an exaflop on the LINPACK benchmark.

# What you will be able to do

At the end of this path you will understand scientific computing the way a strong undergraduate course expects. You will be able to:

- **Model and simulate:** turn a physical problem into equations and code.
- **Use numerical building blocks:** linear solvers, floating point and multigrid.
- **Program in parallel:** measure performance and scale code across processors.
- **Write reliable research software:** testing, version control and reproducibility.
- **Weigh new methods:** where machine learning helps simulation and where it does not.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Computational scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Computers as scientific instruments.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, computational-modelling

Begin with free lessons in research programming, a free MIT course, a textbook survey of the field and a history of the computer built for scientists.

## Software Carpentry lessons
- id: hw1 · type: course · creator: The Carpentries · length: about 20 hours
- access: free | free online
- link: https://software-carpentry.org/lessons/

### Introduction
Free volunteer-taught lessons for researchers on the Unix shell, version control with Git and programming in Python or R.

### Quiz
**Multiple choice.** Which version control tool do the Software Carpentry lessons teach?
- Git ✓
- Photoshop
- Excel macros

**Multiple choice.** Who are the Software Carpentry lessons written for?
- Researchers ✓
- Pilots
- Chefs

**Multiple choice.** Which organisation runs Software Carpentry?
- The Carpentries ✓
- The Royal Society
- NASA

**Multiple choice.** Which command-line environment do the Software Carpentry lessons teach?
- The Unix shell ✓
- MS-DOS games
- A cash register

## Computational Science and Engineering I (18.085)
- id: hw2 · type: course · creator: Gilbert Strang, MIT OpenCourseWare · year: 2008 · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/

### Introduction
Video lectures on the matrices, differential equations and Fourier methods that sit behind engineering simulation.

### Quiz
**Multiple choice.** Who teaches MIT's 18.085 course on computational science and engineering?
- Gilbert Strang ✓
- Michael Heath
- Victor Eijkhout

**Multiple choice.** Which methods named after a French mathematician does 18.085 cover?
- Fourier methods ✓
- Pascal's wager
- Descartes's doubt

**Multiple choice.** What form do the 18.085 materials mainly take?
- Video lectures ✓
- Board games
- Radio plays

**Multiple choice.** Which year is the recorded version of 18.085 from?
- 2008 ✓
- 1997
- 2016

## Scientific Computing: An Introductory Survey
- id: hw3 · type: read · creator: Michael Heath · year: 1997 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A clear survey of the numerical methods every computational scientist uses, from linear systems to differential equations.

### Quiz
**Multiple choice.** What kind of book is Heath's “Scientific Computing”?
- An introductory survey ✓
- A novel
- A cookbook

**Multiple choice.** Which topic does Heath's survey begin with?
- Linear systems ✓
- Poetry
- Weather lore

**Multiple choice.** Who wrote “Scientific Computing: An Introductory Survey”?
- Michael Heath ✓
- Gilbert Strang
- George Dyson

**Multiple choice.** Which year was the first edition of Heath's survey published?
- 1997 ✓
- 2008
- 2012

## Turing's Cathedral: The Origins of the Digital Universe
- id: hw4 · type: read · creator: George Dyson · year: 2012 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of John von Neumann's computer at Princeton and the weather, bomb and biology simulations that first ran on it.

### Quiz
**Multiple choice.** Whose computer at Princeton is at the centre of Dyson's “Turing's Cathedral”?
- John von Neumann's ✓
- Charles Babbage's
- Grace Hopper's

**Multiple choice.** Which everyday science did early simulations on the machine include?
- Weather ✓
- Cooking
- Gardening

**Multiple choice.** Who wrote “Turing's Cathedral”?
- George Dyson ✓
- Freeman Dyson
- Michael Heath

**Multiple choice.** Which year was “Turing's Cathedral” published?
- 2012 ✓
- 1997
- 2016

---

# Stage 2: The First Simulations
level: Explorer
intent: ENIAC, Monte Carlo and the weather.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, numerical-analysis

This stage covers ENIAC at work, the Monte Carlo method, the first computer weather forecast and a computer experiment that surprised its authors.

## ENIAC in Action: Making and Remaking the Modern Computer
- id: hw5 · type: read · creator: Thomas Haigh, Mark Priestley and Crispin Rope · year: 2016 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of how ENIAC was really used, including the women who programmed it and the Monte Carlo simulations it ran.

### Quiz
**Multiple choice.** Which early computer does “ENIAC in Action” study?
- ENIAC ✓
- Colossus
- Z3

**Multiple choice.** Who programmed ENIAC, as Haigh and colleagues stress?
- A team of women ✓
- Robots
- Only its builders

**Multiple choice.** Who is the first author of “ENIAC in Action”?
- Thomas Haigh ✓
- George Dyson
- Nicholas Metropolis

**Multiple choice.** Which year was “ENIAC in Action” published?
- 2016 ✓
- 2012
- 1946

## The Monte Carlo method
- id: hw6 · type: read · creator: Nicholas Metropolis and Stanislaw Ulam · year: 1949 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that named a new way to solve hard problems by running many random trials on a computer, an idea Ulam had while playing solitaire.

### Quiz
**Multiple choice.** What does the Monte Carlo method use to solve problems?
- Many random trials ✓
- Exact formulas only
- Guesses by experts

**Multiple choice.** Which card game gave Ulam the idea?
- Solitaire ✓
- Poker
- Bridge

**Multiple choice.** Who wrote “The Monte Carlo method” with Stanislaw Ulam?
- Nicholas Metropolis ✓
- John von Neumann
- Enrico Fermi

**Multiple choice.** Which year did Metropolis and Ulam publish “The Monte Carlo method”?
- 1949 ✓
- 1950
- 1955

## Numerical integration of the barotropic vorticity equation
- id: hw7 · type: read · creator: Jule Charney, Ragnar Fjørtoft and John von Neumann · year: 1950 · length: about 2 hours
- access: free | free online (open access)
- link: https://tellusjournal.org/articles/10.3402/tellusa.v2i4.8607

### Introduction
Reports the first weather forecasts made by computer, run on ENIAC with a simplified model of the atmosphere.

### Quiz
**Multiple choice.** Which computer ran the forecasts reported by Charney, Fjørtoft and von Neumann?
- ENIAC ✓
- UNIVAC
- Cray-1

**Multiple choice.** What kind of model of the atmosphere did they use?
- A simplified one ✓
- A complete one with clouds
- None

**Multiple choice.** Who led the weather forecast work with Ragnar Fjørtoft and John von Neumann?
- Jule Charney ✓
- Lewis Fry Richardson
- Edward Lorenz

**Multiple choice.** Which year did the first computer weather forecast paper appear?
- 1950 ✓
- 1949
- 1955

## Studies of nonlinear problems
- id: hw8 · type: read · creator: Enrico Fermi, John Pasta, Stanislaw Ulam and Mary Tsingou · year: 1955 · length: about 2 hours
- access: free | free online (Los Alamos report)
- link: https://doi.org/10.2172/4376203

### Introduction
A computer experiment on vibrating chains that did not share energy as expected, an early sign of how simulation can surprise theory.

### Quiz
**Multiple choice.** What did the Fermi–Pasta–Ulam–Tsingou experiment simulate?
- Vibrating chains ✓
- Stock markets
- Bird flocks

**Multiple choice.** What surprised the authors?
- Energy did not spread out as expected ✓
- The computer caught fire
- Nothing happened

**Multiple choice.** Who programmed the experiment but was long left out of its name?
- Mary Tsingou ✓
- Grace Hopper
- Ada Lovelace

**Multiple choice.** Which year was “Studies of nonlinear problems” issued?
- 1955 ✓
- 1949
- 1977

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Use a Monte Carlo simulation to estimate π and study how the error shrinks.
2. Explain why the first weather forecast used a simplified model.
3. Describe what the Fermi–Pasta–Ulam–Tsingou experiment taught about simulation.

---

# Stage 3: Numerical Building Blocks
level: Reader
intent: Solvers, numbers and libraries.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, numerical-analysis

This stage covers iterative solvers, floating-point arithmetic, multigrid and the BLAS library standard.

## Templates for the Solution of Linear Systems: Building Blocks for Iterative Methods
- id: hw9 · type: read · creator: Richard Barrett and colleagues · year: 1994 · length: about 15 hours
- access: free | free online (Netlib)
- link: https://netlib.org/templates/templates.pdf

### Introduction
A free guide to iterative solvers such as conjugate gradients and GMRES, with advice on preconditioning and when each method works.

### Quiz
**Multiple choice.** Which kind of solvers does the “Templates” book describe?
- Iterative solvers ✓
- Crossword solvers
- Puzzle boxes

**Multiple choice.** What technique for speeding up iterative methods does “Templates” advise on?
- Preconditioning ✓
- Preheating
- Prepaying

**Multiple choice.** Where is the Templates book freely available?
- Netlib ✓
- A cinema
- A bank

**Multiple choice.** Which year was the Templates book published?
- 1994 ✓
- 1979
- 2001

## Numerical Computing with IEEE Floating Point Arithmetic
- id: hw10 · type: read · creator: Michael Overton · year: 2001 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A short book explaining the IEEE 754 standard for how computers store real numbers, and why rounding errors appear.

### Quiz
**Multiple choice.** Which standard for computer numbers does Overton's book explain?
- IEEE 754 ✓
- ISO 9001
- MP3

**Multiple choice.** What errors does Overton explain the origin of?
- Rounding errors ✓
- Spelling errors
- Typing errors

**Multiple choice.** Who wrote “Numerical Computing with IEEE Floating Point Arithmetic”?
- Michael Overton ✓
- Michael Heath
- Achi Brandt

**Multiple choice.** Which year was Overton's floating-point book published?
- 2001 ✓
- 1994
- 1979

## Multi-level adaptive solutions to boundary-value problems
- id: hw11 · type: read · creator: Achi Brandt · year: 1977 · length: about 4 hours
- access: free | free online

### Introduction
Brandt shows how solving on a hierarchy of coarse and fine grids removes errors of every size quickly, the multigrid method.

### Quiz
**Multiple choice.** What does the multigrid method solve on?
- A hierarchy of coarse and fine grids ✓
- One fixed grid only
- Paper maps

**Multiple choice.** Which errors does multigrid remove quickly?
- Errors of every size ✓
- Only spelling errors
- None

**Multiple choice.** Who wrote “Multi-level adaptive solutions to boundary-value problems”?
- Achi Brandt ✓
- Richard Barrett
- Charles Lawson

**Multiple choice.** Which year did Brandt publish his multigrid paper?
- 1977 ✓
- 1979
- 1994

## Basic Linear Algebra Subprograms for Fortran usage
- id: hw12 · type: read · creator: Charles Lawson, Richard Hanson, David Kincaid and Fred Krogh · year: 1979 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Defines a standard set of vector operations, the BLAS, so numerical libraries could share fast, tuned building blocks.

### Quiz
**Multiple choice.** What standard set of routines did Lawson and colleagues define?
- The BLAS ✓
- The HTTP
- The GPS

**Multiple choice.** Why did libraries share the BLAS?
- To reuse fast, tuned building blocks ✓
- To save paper
- To avoid maths

**Multiple choice.** Which programming language is named in the BLAS paper's title?
- Fortran ✓
- Python
- Java

**Multiple choice.** Which year was the BLAS paper published?
- 1979 ✓
- 1977
- 1994

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Show how rounding error grows in a simple sum and how to reduce it.
2. Compare direct and iterative methods for a large sparse system.
3. Explain why multigrid is so fast for some problems.

---

# Stage 4: Supercomputers and Parallel Code
level: Connoisseur
intent: Going big and fast.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, high-performance-computing

This stage covers a free textbook on high performance computing, Gustafson's answer to Amdahl, the MPI standard and the roofline performance model.

## Introduction to High Performance Scientific Computing
- id: hw13 · type: read · creator: Victor Eijkhout · year: 2010 · length: about 40 hours
- access: free | free online

### Introduction
A free textbook on computer architecture, parallel programming and numerical methods as they meet on supercomputers.

### Quiz
**Multiple choice.** Where do architecture, parallel programming and numerical methods meet in Eijkhout's textbook?
- On supercomputers ✓
- In kitchens
- In libraries of books

**Multiple choice.** Is Eijkhout's textbook available without charge?
- Yes, free online ✓
- No, only in shops
- Only for members

**Multiple choice.** Who wrote “Introduction to High Performance Scientific Computing”?
- Victor Eijkhout ✓
- John Gustafson
- Samuel Williams

**Multiple choice.** Which year did Eijkhout first release his HPC textbook?
- 2010 ✓
- 2001
- 2017

## Reevaluating Amdahl's law
- id: hw14 · type: read · creator: John Gustafson · year: 1988 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Argues that people use more processors to solve bigger problems, so parallel speed-up can grow far beyond Amdahl's pessimistic limit.

### Quiz
**Multiple choice.** Why can parallel speed-up grow, according to Gustafson?
- People solve bigger problems with more processors ✓
- Processors get cheaper
- Problems get smaller

**Multiple choice.** Whose law did Gustafson re-evaluate?
- Amdahl's ✓
- Moore's
- Newton's

**Multiple choice.** Who wrote “Reevaluating Amdahl's law”?
- John Gustafson ✓
- Gene Amdahl
- Victor Eijkhout

**Multiple choice.** Which year did Gustafson publish “Reevaluating Amdahl's law”?
- 1988 ✓
- 1967
- 1994

## MPI: A Message-Passing Interface Standard
- id: hw15 · type: read · creator: Message Passing Interface Forum · year: 1994 · length: about 10 hours
- access: free | free online
- link: https://library.eecs.utk.edu/files/ut-cs-94-230.pdf

### Introduction
The standard library interface that lets programs on many processors exchange messages, used by almost every large simulation.

### Quiz
**Multiple choice.** What does the MPI standard let processes exchange?
- Messages ✓
- Money
- Letters by post

**Multiple choice.** Which programs use MPI?
- Almost every large simulation ✓
- Only video games
- Only spreadsheets

**Multiple choice.** Which group wrote the MPI standard?
- The Message Passing Interface Forum ✓
- IEEE 754 committee
- The Carpentries

**Multiple choice.** Which year was MPI version 1.0 published?
- 1994 ✓
- 1988
- 2009

## Roofline: an insightful visual performance model for multicore architectures
- id: hw16 · type: read · creator: Samuel Williams, Andrew Waterman and David Patterson · year: 2009 · length: about 2 hours
- access: free | free online

### Introduction
A simple chart that shows whether a code is limited by memory bandwidth or by processor speed, and how far it is from the limit.

### Quiz
**Multiple choice.** What does the roofline chart show limits a code?
- Memory bandwidth or processor speed ✓
- Screen size
- Programmer salary

**Multiple choice.** What kind of model is the roofline?
- A visual performance model ✓
- A weather model
- A fashion model

**Multiple choice.** Who wrote the roofline paper with Andrew Waterman and David Patterson?
- Samuel Williams ✓
- John Gustafson
- Victor Eijkhout

**Multiple choice.** Which year was the roofline paper published?
- 2009 ✓
- 2010
- 1988

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Measure the speed-up of a simple parallel program and compare it with Amdahl and Gustafson.
2. Draw a roofline for your own computer and place a code on it.
3. Explain how a weather model is split across thousands of processors.

---

# Stage 5: Reliable Research Software
level: Specialist
intent: Tools, practices and reproducibility.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, software-engineering

This stage covers best practices for scientific programming, NumPy, the Julia language and the case for reproducible computational research.

## Best practices for scientific computing
- id: hw17 · type: read · creator: Greg Wilson and colleagues · year: 2014 · length: about 1 hour
- access: free | free online (open access)
- link: https://doi.org/10.1371/journal.pbio.1001745

### Introduction
Practical advice for researchers who write code: write for people, automate, use version control, test and collaborate.

### Quiz
**Multiple choice.** Which kind of control does Wilson's “Best practices” urge researchers to use for code?
- Version control ✓
- Mind control
- Remote control

**Multiple choice.** Who should code be written for, according to the paper?
- People ✓
- Only machines
- Nobody

**Multiple choice.** Who led “Best practices for scientific computing”?
- Greg Wilson ✓
- Charles Harris
- Jeff Bezanson

**Multiple choice.** Which year was “Best practices for scientific computing” published?
- 2014 ✓
- 2020
- 1995

## Array programming with NumPy
- id: hw18 · type: read · creator: Charles Harris and colleagues · year: 2020 · length: about 2 hours
- access: free | free online (open access)
- link: https://doi.org/10.1038/s41586-020-2649-2

### Introduction
Explains the array model behind NumPy, the library at the base of scientific Python, used from black hole imaging to gravitational waves.

### Quiz
**Multiple choice.** What data structure is at the heart of NumPy, according to Harris and colleagues?
- The array ✓
- The linked list
- The spreadsheet

**Multiple choice.** Which language's scientific tools rest on NumPy?
- Python ✓
- COBOL
- Fortran 66

**Multiple choice.** Which journal published “Array programming with NumPy”?
- *Nature* ✓
- *SIAM Review*
- *The Lancet*

**Multiple choice.** Which year was “Array programming with NumPy” published?
- 2020 ✓
- 2017
- 2014

## Julia: a fresh approach to numerical computing
- id: hw19 · type: read · creator: Jeff Bezanson, Alan Edelman, Stefan Karpinski and Viral Shah · year: 2017 · length: about 3 hours
- access: free | free online (arXiv)
- link: https://arxiv.org/abs/1411.1607

### Introduction
Describes a language designed to be as easy as Python and as fast as C, solving the “two-language problem” in scientific code.

### Quiz
**Multiple choice.** Which problem does the Julia language aim to solve?
- The two-language problem ✓
- The travelling salesman problem
- The halting problem

**Multiple choice.** Which language is Julia meant to match for speed?
- C ✓
- HTML
- Scratch

**Multiple choice.** Who is the first author of the Julia paper?
- Jeff Bezanson ✓
- Alan Turing
- Greg Wilson

**Multiple choice.** Which year was “Julia: a fresh approach to numerical computing” published?
- 2017 ✓
- 2012
- 2020

## WaveLab and reproducible research
- id: hw20 · type: read · creator: Jonathan Buckheit and David Donoho · year: 1995 · length: about 2 hours
- access: free | free online
- link: https://web.stanford.edu/dept/statistics/cgi-bin/donoho/wp-content/uploads/2018/08/wavelab.pdf

### Introduction
Argues, after Jon Claerbout, that computational results should come with the code and data needed to reproduce every figure.

### Quiz
**Multiple choice.** What should computational results come with, according to Buckheit and Donoho?
- The code and data to reproduce every figure ✓
- A press release
- A price tag

**Multiple choice.** Whose idea about reproducibility did Buckheit and Donoho build on?
- Jon Claerbout's ✓
- Isaac Newton's
- Gene Amdahl's

**Multiple choice.** Which software package is named in the title of Buckheit and Donoho's paper?
- WaveLab ✓
- NumPy
- MPI

**Multiple choice.** Which year was “WaveLab and reproducible research” published?
- 1995 ✓
- 2014
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Turn a messy research script into a tested, version-controlled project.
2. Explain the two-language problem and one way to solve it.
3. Argue whether all published simulations should share their code.

---

# Stage 6: Simulation Meets Machine Learning
level: Expert
intent: New methods and research.
gate: Score 70% or more across this stage's quizzes.
covers: scientific-computing, machine-learning

The final stage covers physics-informed neural networks, machine learning inside fluid simulations, the steady progress of weather prediction and current research.

## Physics-informed neural networks
- id: hw21 · type: read · creator: Maziar Raissi, Paris Perdikaris and George Karniadakis · year: 2019 · length: about 3 hours
- access: free-and-paid | a free preprint is available

### Introduction
Trains neural networks to fit data while obeying the differential equations of physics, for both solving and discovering equations.

### Quiz
**Multiple choice.** What must physics-informed neural networks obey while fitting data?
- The differential equations of physics ✓
- Traffic laws
- Grammar rules

**Multiple choice.** Which two tasks do Raissi and colleagues use the networks for?
- Solving and discovering equations ✓
- Painting and singing
- Buying and selling

**Multiple choice.** Who is the first author of the physics-informed neural networks paper?
- Maziar Raissi ✓
- Dmitrii Kochkov
- Peter Bauer

**Multiple choice.** Which year was the journal paper on physics-informed neural networks published?
- 2019 ✓
- 2021
- 2015

## Machine learning–accelerated computational fluid dynamics
- id: hw22 · type: read · creator: Dmitrii Kochkov and colleagues · year: 2021 · length: about 2 hours
- access: free | free online (open access)
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC8166023/

### Introduction
Shows that learned corrections inside a coarse fluid simulation can match a much finer one at a fraction of the cost.

### Quiz
**Multiple choice.** What do learned corrections let a coarse simulation match, according to Kochkov and colleagues?
- A much finer simulation ✓
- A cartoon
- Real weather exactly

**Multiple choice.** At what cost compared with the finer simulation?
- A fraction of the cost ✓
- Ten times the cost
- The same cost

**Multiple choice.** Who is the first author of the paper on machine learning for fluid dynamics?
- Dmitrii Kochkov ✓
- Maziar Raissi
- Victor Eijkhout

**Multiple choice.** Which year was the machine learning fluid dynamics paper published?
- 2021 ✓
- 2019
- 2015

## The quiet revolution of numerical weather prediction
- id: hw23 · type: read · creator: Peter Bauer, Alan Thorpe and Gilbert Brunet · year: 2015 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Describes how forecasts have gained about a day of accuracy each decade through better physics, data and computing.

### Quiz
**Multiple choice.** How much forecast accuracy has been gained each decade, according to Bauer and colleagues?
- About a day ✓
- About a minute
- None

**Multiple choice.** Which three things drove the gains?
- Better physics, data and computing ✓
- Luck, prayer and guessing
- Bigger offices

**Multiple choice.** Who is the first author of “The quiet revolution of numerical weather prediction”?
- Peter Bauer ✓
- Jule Charney
- Edward Lorenz

**Multiple choice.** Which year was “The quiet revolution of numerical weather prediction” published?
- 2015 ✓
- 2021
- 1950

## Reading current research
- id: hw24 · type: read · creator: *SIAM Journal on Scientific Computing*, *Journal of Computational Physics* and arXiv physics.comp-ph · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the problem simulated, how accuracy was checked and whether the code is shared.

### Quiz
**Multiple choice.** What should you check about a simulation paper's code?
- Whether it is shared ✓
- Its colour scheme
- Its file names

**Multiple choice.** Which journal named here covers computational physics?
- *Journal of Computational Physics* ✓
- *Acta Biomaterialia*
- *The Lancet*

**Multiple choice.** Which arXiv section covers computational physics?
- physics.comp-ph ✓
- cs.IR
- q-fin

**Multiple choice.** Why check how accuracy was tested?
- Simulations can look right and still be wrong ✓
- It is never needed
- To find the price

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Weigh when machine learning should replace parts of a simulation.
2. Explain why weather forecasts have steadily improved.
3. Summarise a recent scientific computing paper for a scientist in another field.

---

# Final mastery check

Finishing all six stages makes you a capable student of scientific computing. To earn the **Ascent Mastery: Scientific computing** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Simulation project.** Simulate a physical system, check convergence and share the code reproducibly.
3. **Performance study.** Parallelise a program and measure its speed-up and efficiency.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a computer forecast tomorrow's weather?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Numerical analysis | Stage 3 | The Numerical analysis path | Free + paid |
| Computer architecture | Stage 4 | The Computer architecture path | Free + paid |
| Meteorology | Stage 2 | The Meteorology path | Free + paid |

# Bridges to other subjects

- **Physics:** simulation of nature.
- **Climate:** Earth-system models.
- **Biology:** molecules and epidemics.
- **Engineering:** virtual prototypes.
- **Machine learning:** learned models.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by computational scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
