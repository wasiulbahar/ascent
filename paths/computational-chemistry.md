---
path: Computational chemistry
status: draft
version: 1
drafted: 2026-11-26
template: natural-sciences
---

# Computational chemistry

Chemistry on the computer: building and viewing molecules, the Hartree–Fock method and electron correlation, density functional theory, Monte Carlo and molecular dynamics, force fields, docking and materials, and machine learning for molecules. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free open-source programs, free tutorials, an open data set and free histories of the classic methods cover the core; the standard textbooks are paid. You need school chemistry, calculus and some linear algebra; basic Python helps and is taught by the free tutorials.

# About computational chemistry

Computational chemistry uses computers to calculate the structures, energies, spectra and motions of molecules and materials. It ranges from quantum chemistry, which solves approximations to the Schrödinger equation, to simulations of millions of atoms using classical force fields.

This path starts with free tools for building and viewing molecules, learns the wavefunction methods behind quantum chemistry, studies density functional theory, moves to Monte Carlo and molecular dynamics, applies these to proteins, drugs and materials, and ends with machine-learned potentials, open data sets and current research.

**Trivia**
- Douglas Hartree's first self-consistent field calculations were done by hand, with his retired father helping with the arithmetic.
- Axel Becke's 1993 paper on hybrid density functionals is among the most cited scientific papers ever written.
- The first molecular dynamics simulation of a protein, in 1977, followed it for less than 10 picoseconds.
- Hartree also built a working differential analyser, an early calculating machine, out of Meccano toy parts.

### Timeline
- **1927 · Walter Heitler and Fritz London** calculate the bond in hydrogen.
- **1928 · Douglas Hartree** introduces the self-consistent field.
- **1930 · Vladimir Fock** adds exchange, giving Hartree–Fock theory.
- **1950 · S. Francis Boys** proposes Gaussian functions for molecules.
- **1953 · Metropolis and colleagues** publish the Monte Carlo method.
- **1965 · Walter Kohn and Lu Jeu Sham** publish the Kohn–Sham equations.
- **1970 · John Pople's group** releases the Gaussian program.
- **1985 · Roberto Car and Michele Parrinello** combine molecular dynamics and density functional theory.
- **1998 · Walter Kohn and John Pople** win the Nobel Prize in Chemistry.
- **2013 · Karplus, Levitt and Warshel** win the Nobel Prize for multiscale models.

# What you will be able to do

At the end of this path you will know computational chemistry the way a strong undergraduate course expects. You will be able to:

- **Build and view molecules:** coordinates, geometry optimisation and visualisation.
- **Use wavefunction methods:** basis sets, Hartree–Fock, electron correlation and their costs.
- **Use density functional theory:** functionals, their strengths and failures, and benchmarks.
- **Simulate motion:** Monte Carlo, molecular dynamics, force fields and statistical averages.
- **Apply and judge methods:** docking, materials, machine-learned potentials and how to check results.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Computational chemists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Molecules on screen.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, theoretical-chemistry

Begin with a broad textbook, a free molecule editor, free tutorials for programming in chemistry and a classic introduction to molecular modelling.

## Introduction to Computational Chemistry
- id: fu1 · type: read · creator: Frank Jensen · year: 1999 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A broad textbook covering force fields, Hartree–Fock, electron correlation, density functional theory and simulation methods.

### Quiz
**Multiple choice.** Which classical models of molecules does Jensen's textbook cover?
- Force fields ✓
- Ball games
- Weather fronts

**Multiple choice.** Which quantum method named after two physicists does Jensen cover?
- Hartree–Fock ✓
- Watson–Crick
- Lotka–Volterra

**Multiple choice.** Who wrote “Introduction to Computational Chemistry”?
- Frank Jensen ✓
- Andrew Leach
- Christopher Cramer

**Multiple choice.** Which year was Jensen's textbook first published?
- 1999 ✓
- 1979
- 2019

## Avogadro: an advanced semantic chemical editor, visualization, and analysis platform
- id: fu2 · type: course · creator: Marcus Hanwell and colleagues, *Journal of Cheminformatics* · year: 2012 · length: about 3 hours
- access: free | free online (open source)
- link: https://doi.org/10.1186/1758-2946-4-17

### Introduction
A free, open-source program for building molecules, cleaning up their shapes and preparing input for quantum chemistry programs.

### Quiz
**Multiple choice.** What kind of software is Avogadro?
- Free and open source ✓
- Paid and secret
- A phone game

**Multiple choice.** What can you build in Avogadro?
- Molecules ✓
- Houses
- Websites

**Multiple choice.** Which journal published the Avogadro paper?
- *Journal of Cheminformatics* ✓
- *The Lancet*
- *Vogue*

**Multiple choice.** Which year was the Avogadro paper published?
- 2012 ✓
- 2002
- 2022

## MolSSI education resources
- id: fu3 · type: course · creator: Molecular Sciences Software Institute · length: about 10 hours
- access: free | free online
- link: https://education.molssi.org/resources

### Introduction
Free tutorials that teach Python, data handling and good software practice for chemistry students and researchers.

### Quiz
**Multiple choice.** Which programming language do the MolSSI tutorials teach?
- Python ✓
- COBOL
- Latin

**Multiple choice.** Who are the MolSSI tutorials written for?
- Chemistry students and researchers ✓
- Pilots
- Chefs

**Multiple choice.** Which institute publishes the MolSSI tutorials?
- The Molecular Sciences Software Institute ✓
- The Royal Mint
- The Met Office

**Multiple choice.** Are the MolSSI education resources free?
- Yes ✓
- No
- Only for members

## Molecular Modelling: Principles and Applications
- id: fu4 · type: read · creator: Andrew R. Leach · year: 1996 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic introduction to modelling molecules, from quantum mechanics and force fields to conformational searching and drug design.

### Quiz
**Multiple choice.** Which application does Leach's book reach at the end?
- Drug design ✓
- Car design
- Fashion design

**Multiple choice.** Which kind of searching for molecular shapes does Leach cover?
- Conformational searching ✓
- Web searching
- Treasure hunting

**Multiple choice.** Who wrote “Molecular Modelling: Principles and Applications”?
- Andrew R. Leach ✓
- Frank Jensen
- Daan Frenkel

**Multiple choice.** Which year was “Molecular Modelling: Principles and Applications” first published?
- 1996 ✓
- 1976
- 2016

---

# Stage 2: Wavefunctions
level: Explorer
intent: Solving for electrons.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, quantum-mechanics

This stage covers the self-consistent field, the matrix form of molecular orbital theory, Gaussian basis functions and the simplest correction for electron correlation.

## The self-consistent field
- id: fu5 · type: read · creator: Douglas Hartree, with free histories · year: 1928 · length: about 2 hours
- access: free | free histories online

### Introduction
Hartree solved for each electron in the average field of the others, repeating until the field stopped changing.

### Quiz
**Multiple choice.** In what field did Hartree solve for each electron?
- The average field of the other electrons ✓
- A magnetic field only
- A football field

**Multiple choice.** When did Hartree stop repeating his calculation?
- When the field stopped changing ✓
- After one step
- Never

**Multiple choice.** Who helped Hartree with the arithmetic?
- His father ✓
- A supercomputer
- His students in China

**Multiple choice.** Which year did Hartree introduce the self-consistent field?
- 1928 ✓
- 1948
- 1908

## New developments in molecular orbital theory
- id: fu6 · type: read · creator: Clemens C. J. Roothaan, *Reviews of Modern Physics* · year: 1951 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Roothaan turned Hartree–Fock theory for molecules into matrix equations that computers could solve.

### Quiz
**Multiple choice.** What did Roothaan turn Hartree–Fock theory into?
- Matrix equations ✓
- Poems
- Pictures

**Multiple choice.** What could solve Roothaan's equations?
- Computers ✓
- Only pencils
- Telescopes

**Multiple choice.** Which journal published Roothaan's paper?
- *Reviews of Modern Physics* ✓
- *Science Advances*
- *Vogue*

**Multiple choice.** Which year did Roothaan publish his molecular orbital paper?
- 1951 ✓
- 1931
- 1971

## Gaussian basis functions
- id: fu7 · type: read · creator: S. Francis Boys, with free explainers · year: 1950 · length: about 2 hours
- access: free | free explainers online

### Introduction
Boys proposed building molecular orbitals from Gaussian functions, whose integrals are easy to compute, the basis of modern programs.

### Quiz
**Multiple choice.** Which functions did Boys propose for molecular orbitals?
- Gaussian functions ✓
- Sine waves only
- Square waves

**Multiple choice.** Why are Gaussian functions convenient?
- Their integrals are easy to compute ✓
- They are colourful
- They never change

**Multiple choice.** Who proposed Gaussian basis functions?
- S. Francis Boys ✓
- Douglas Hartree
- John Pople

**Multiple choice.** Which year did Boys propose Gaussian basis functions?
- 1950 ✓
- 1930
- 1970

## Note on an approximation treatment for many-electron systems
- id: fu8 · type: read · creator: Christian Møller and Milton Plesset, with free explainers · year: 1934 · length: about 2 hours
- access: free | free explainers online

### Introduction
Møller and Plesset treated electron correlation as a small correction to Hartree–Fock, giving the widely used MP2 method.

### Quiz
**Multiple choice.** What did Møller and Plesset treat as a small correction?
- Electron correlation ✓
- Gravity
- Temperature

**Multiple choice.** Which widely used method comes from their paper?
- MP2 ✓
- DNA sequencing
- GPS

**Multiple choice.** Which method does Møller–Plesset theory correct?
- Hartree–Fock ✓
- Molecular dynamics
- Docking

**Multiple choice.** Which year did Møller and Plesset publish their approximation?
- 1934 ✓
- 1954
- 1914

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain what a basis set is and why bigger ones cost more.
2. Explain what Hartree–Fock leaves out.
3. Run a small Hartree–Fock calculation on water and report the energy.

---

# Stage 3: Density Functional Theory
level: Reader
intent: Electrons through their density.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, physical-chemistry

This stage covers the most cited hybrid functional, a simple gradient functional for solids, a chemist's guide to DFT and a test of 200 functionals.

## Density-functional thermochemistry. III. The role of exact exchange
- id: fu9 · type: read · creator: Axel Becke, *The Journal of Chemical Physics* · year: 1993 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Becke mixed some exact exchange into density functionals, the idea behind the hugely popular B3LYP functional.

### Quiz
**Multiple choice.** What did Becke mix into density functionals?
- Some exact exchange ✓
- Salt water
- Random numbers

**Multiple choice.** Which popular functional grew from Becke's idea?
- B3LYP ✓
- HTML5
- MP3

**Multiple choice.** Which journal published Becke's paper?
- *The Journal of Chemical Physics* ✓
- *The Lancet*
- *Vogue*

**Multiple choice.** Which year did Becke publish the role of exact exchange?
- 1993 ✓
- 1973
- 2013

## Generalized gradient approximation made simple
- id: fu10 · type: read · creator: John Perdew, Kieron Burke and Matthias Ernzerhof, *Physical Review Letters* · year: 1996 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A simple functional built only from known physical rules, now the workhorse for calculations on solids and surfaces.

### Quiz
**Multiple choice.** What is the functional from this paper usually called?
- PBE ✓
- B3LYP
- MP2

**Multiple choice.** Where is the PBE functional the workhorse?
- Solids and surfaces ✓
- Stock markets
- Weather models

**Multiple choice.** What was the PBE functional built from?
- Known physical rules ✓
- Fitting to recipes
- Guesswork

**Multiple choice.** Which year did Perdew, Burke and Ernzerhof publish PBE?
- 1996 ✓
- 1986
- 2006

## A Chemist's Guide to Density Functional Theory
- id: fu11 · type: read · creator: Wolfram Koch and Max Holthausen · year: 2000 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A guide for chemists that explains how density functional theory works and how well it predicts structures, energies and spectra.

### Quiz
**Multiple choice.** Which readers is Koch and Holthausen's DFT guide written for?
- Chemists ✓
- Lawyers
- Musicians

**Multiple choice.** What does Koch and Holthausen's guide test DFT on?
- Structures, energies and spectra ✓
- Poems
- Prices

**Multiple choice.** Who wrote “A Chemist's Guide to Density Functional Theory”?
- Koch and Holthausen ✓
- Allen and Tildesley
- Frenkel and Smit

**Multiple choice.** Which year was Koch and Holthausen's guide first published?
- 2000 ✓
- 1980
- 2020

## Thirty years of density functional theory in computational chemistry
- id: fu12 · type: read · creator: Narbe Mardirossian and Martin Head-Gordon, *Molecular Physics* · year: 2017 · length: about 6 hours
- access: free-and-paid | a free preprint is available

### Introduction
A review that tests 200 density functionals on thousands of data points to show which ones can be trusted.

### Quiz
**Multiple choice.** How many functionals did Mardirossian and Head-Gordon test?
- 200 ✓
- 2
- 20,000

**Multiple choice.** What does Mardirossian and Head-Gordon's review help readers decide?
- Which functionals can be trusted ✓
- Which car to buy
- Where to travel

**Multiple choice.** Which journal published the thirty years of DFT review?
- *Molecular Physics* ✓
- *The Economist*
- *Cell*

**Multiple choice.** Which year did Mardirossian and Head-Gordon publish their review?
- 2017 ✓
- 2007
- 1997

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why density functional theory is cheaper than wavefunction methods.
2. Explain why the choice of functional matters.
3. Compare B3LYP and PBE results for one small molecule.

---

# Stage 4: Simulation
level: Connoisseur
intent: Atoms in motion.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, theoretical-chemistry

This stage covers the Monte Carlo method, the first realistic molecular dynamics of a liquid, the Verlet algorithm and the standard book on simulating liquids.

## Equation of state calculations by fast computing machines
- id: fu13 · type: read · creator: Nicholas Metropolis, Arianna and Marshall Rosenbluth, Augusta and Edward Teller, with free explainers · year: 1953 · length: about 2 hours
- access: free | free explainers online

### Introduction
Random moves accepted or rejected by an energy rule let an early computer sample the states of a system, the Metropolis Monte Carlo method.

### Quiz
**Multiple choice.** What decides whether a random move is accepted in Metropolis Monte Carlo?
- An energy rule ✓
- A coin held by a judge
- The weather

**Multiple choice.** Where did the Metropolis team work?
- Los Alamos ✓
- Bell Labs
- CERN

**Multiple choice.** What is the method from this paper called?
- Metropolis Monte Carlo ✓
- Gaussian elimination
- Newton's method

**Multiple choice.** Which year was the Metropolis Monte Carlo paper published?
- 1953 ✓
- 1973
- 1933

## Correlations in the motion of atoms in liquid argon
- id: fu14 · type: read · creator: Aneesur Rahman, with free explainers · year: 1964 · length: about 2 hours
- access: free | free explainers online

### Introduction
Rahman simulated 864 argon atoms with realistic forces, the first molecular dynamics study of a real liquid.

### Quiz
**Multiple choice.** How many argon atoms did Rahman simulate?
- 864 ✓
- 8
- 8 million

**Multiple choice.** Which liquid did Rahman simulate?
- Liquid argon ✓
- Water
- Mercury

**Multiple choice.** What kind of study was Rahman's the first of?
- Molecular dynamics of a real liquid ✓
- DNA sequencing
- Weather forecasting

**Multiple choice.** Which year did Rahman publish his liquid argon study?
- 1964 ✓
- 1984
- 1944

## Computer experiments on classical fluids
- id: fu15 · type: read · creator: Loup Verlet, with free explainers · year: 1967 · length: about 2 hours
- access: free | free explainers online

### Introduction
Verlet introduced the simple, stable time-stepping rule and the neighbour list still used in most molecular dynamics programs.

### Quiz
**Multiple choice.** Which time-stepping rule did Verlet introduce?
- The Verlet algorithm ✓
- The Euclid algorithm
- The PageRank algorithm

**Multiple choice.** Which list for speeding up simulations did Verlet introduce?
- The neighbour list ✓
- The shopping list
- The waiting list

**Multiple choice.** What kind of molecules did Verlet simulate?
- Lennard-Jones molecules ✓
- Proteins
- Polymers

**Multiple choice.** Which year did Verlet publish his computer experiments on fluids?
- 1967 ✓
- 1987
- 1947

## Computer Simulation of Liquids
- id: fu16 · type: read · creator: Michael P. Allen and Dominic J. Tildesley · year: 1987 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard book on Monte Carlo and molecular dynamics methods, with practical advice and example programs.

### Quiz
**Multiple choice.** Which two methods does “Computer Simulation of Liquids” teach?
- Monte Carlo and molecular dynamics ✓
- Painting and drawing
- Accounting and audit

**Multiple choice.** What does Allen and Tildesley's book include besides advice?
- Example programs ✓
- Recipes
- Maps

**Multiple choice.** Who wrote “Computer Simulation of Liquids”?
- Allen and Tildesley ✓
- Frenkel and Smit
- Koch and Holthausen

**Multiple choice.** Which year was “Computer Simulation of Liquids” first published?
- 1987 ✓
- 1967
- 2007

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a simple Monte Carlo program for a box of hard spheres.
2. Explain why the time step in molecular dynamics must be small.
3. Explain how to get a temperature from atomic velocities.

---

# Stage 5: Molecules of Life and Materials
level: Specialist
intent: From proteins to crystals.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, biophysics

This stage covers molecular dynamics with quantum forces, a protein force field, a free docking program and a standard book on molecular simulation.

## Unified approach for molecular dynamics and density-functional theory
- id: fu17 · type: read · creator: Roberto Car and Michele Parrinello, *Physical Review Letters* · year: 1985 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Car and Parrinello let electrons and nuclei move together, making molecular dynamics with quantum forces practical.

### Quiz
**Multiple choice.** What did Car and Parrinello let move together?
- Electrons and nuclei ✓
- Planets and moons
- Trains and buses

**Multiple choice.** Which kind of forces did their method bring to molecular dynamics?
- Quantum forces ✓
- Magnetic forces only
- Social forces

**Multiple choice.** Which journal published the Car–Parrinello paper?
- *Physical Review Letters* ✓
- *The Lancet*
- *Vogue*

**Multiple choice.** Which year did Car and Parrinello publish their unified approach?
- 1985 ✓
- 1965
- 2005

## A second generation force field for the simulation of proteins, nucleic acids, and organic molecules
- id: fu18 · type: read · creator: Wendy Cornell and colleagues, *Journal of the American Chemical Society* · year: 1995 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
A widely used AMBER force field giving the bond, angle, twist and non-bonded parameters for simulating biomolecules.

### Quiz
**Multiple choice.** Which force field family does Cornell and colleagues' paper belong to?
- AMBER ✓
- GOLD
- SILVER

**Multiple choice.** Which molecules is the Cornell force field built for?
- Proteins and nucleic acids ✓
- Rocks and minerals
- Stars

**Multiple choice.** Which journal published Cornell and colleagues' force field?
- *Journal of the American Chemical Society* ✓
- *Nature Medicine*
- *The Economist*

**Multiple choice.** Which year was the second generation AMBER force field published?
- 1995 ✓
- 1975
- 2015

## AutoDock Vina
- id: fu19 · type: course · creator: Oleg Trott and Arthur Olson, *Journal of Computational Chemistry* · year: 2010 · length: about 4 hours
- access: free | free online (open source)
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC3041641/

### Introduction
A free docking program that predicts how a small drug-like molecule fits into a protein's binding site.

### Quiz
**Multiple choice.** What does AutoDock Vina predict?
- How a molecule fits into a protein ✓
- Tomorrow's weather
- Election results

**Multiple choice.** Which kind of molecules does AutoDock Vina usually dock?
- Small drug-like molecules ✓
- Whole cells
- Planets

**Multiple choice.** Who wrote AutoDock Vina?
- Oleg Trott and Arthur Olson ✓
- Car and Parrinello
- Allen and Tildesley

**Multiple choice.** Which year was AutoDock Vina published?
- 2010 ✓
- 2000
- 2020

## Understanding Molecular Simulation
- id: fu20 · type: read · creator: Daan Frenkel and Berend Smit · year: 1996 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A rigorous book on the statistical mechanics behind simulation, free energies, rare events and advanced Monte Carlo methods.

### Quiz
**Multiple choice.** Which branch of physics underlies “Understanding Molecular Simulation”?
- Statistical mechanics ✓
- Astronomy
- Acoustics

**Multiple choice.** Which hard-to-compute quantity does Frenkel and Smit cover?
- Free energies ✓
- Taxes
- Shoe sizes

**Multiple choice.** Who wrote “Understanding Molecular Simulation”?
- Frenkel and Smit ✓
- Allen and Tildesley
- Trott and Olson

**Multiple choice.** Which year was “Understanding Molecular Simulation” first published?
- 1996 ✓
- 1976
- 2016

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Dock a small molecule into a protein with free software and explain the result.
2. Explain what a force field parameter is.
3. Explain why free energies are hard to compute.

---

# Stage 6: Machine Learning and Research
level: Expert
intent: New tools for molecules.
gate: Score 70% or more across this stage's quizzes.
covers: computational-chemistry, theoretical-chemistry

The final stage covers neural network potentials, an open data set of 134,000 molecules, a free interactive way to write quantum chemistry code and current research.

## Generalized neural-network representation of high-dimensional potential-energy surfaces
- id: fu21 · type: read · creator: Jörg Behler and Michele Parrinello, *Physical Review Letters* · year: 2007 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Behler and Parrinello trained neural networks on quantum data so that large simulations could run with near-quantum accuracy.

### Quiz
**Multiple choice.** What did Behler and Parrinello train on quantum data?
- Neural networks ✓
- Dogs
- Weather balloons

**Multiple choice.** What could large simulations reach with their method?
- Near-quantum accuracy ✓
- Infinite speed
- Zero cost

**Multiple choice.** Which element did Behler and Parrinello's first example study?
- Silicon ✓
- Gold
- Uranium

**Multiple choice.** Which year did Behler and Parrinello publish their neural network potentials?
- 2007 ✓
- 1997
- 2017

## Quantum chemistry structures and properties of 134 kilo molecules
- id: fu22 · type: read · creator: Raghunathan Ramakrishnan, Pavlo Dral, Matthias Rupp and O. Anatole von Lilienfeld, *Scientific Data* · year: 2014 · length: about 2 hours
- access: free | free online (open access)
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC4322582

### Introduction
The QM9 data set of about 134,000 small organic molecules with computed properties, a standard test for machine learning in chemistry.

### Quiz
**Multiple choice.** What is the data set from this paper usually called?
- QM9 ✓
- ImageNet
- MNIST

**Multiple choice.** About how many molecules are in QM9?
- 134,000 ✓
- 134
- 134 million

**Multiple choice.** What is QM9 a standard test for?
- Machine learning in chemistry ✓
- Car safety
- Music charts

**Multiple choice.** Which year was the QM9 data set published?
- 2014 ✓
- 2004
- 2024

## Psi4NumPy
- id: fu23 · type: course · creator: Daniel G. A. Smith and colleagues, *Journal of Chemical Theory and Computation* · year: 2018 · length: about 10 hours
- access: free | free online (open source)
- link: https://par.nsf.gov/servlets/purl/10066122

### Introduction
Free interactive notebooks that show how to write Hartree–Fock, MP2 and other methods in a few lines of Python.

### Quiz
**Multiple choice.** Which language are the Psi4NumPy notebooks written in?
- Python ✓
- Fortran 77 only
- Klingon

**Multiple choice.** Which method can you write yourself with Psi4NumPy?
- Hartree–Fock ✓
- Photosynthesis
- Plate tectonics

**Multiple choice.** Which journal published the Psi4NumPy paper?
- *Journal of Chemical Theory and Computation* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Which year was Psi4NumPy published?
- 2018 ✓
- 2008
- 2023

## Reading current research
- id: fu24 · type: read · creator: *Journal of Chemical Theory and Computation*, *The Journal of Chemical Physics* and ChemRxiv · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the method, the basis set or force field, and how results were checked against experiment.

### Quiz
**Multiple choice.** What should you note in a computational chemistry paper?
- The method, the basis or force field, and the checks ✓
- Only the title
- Nothing

**Multiple choice.** Which journal is named for computational chemistry methods?
- *Journal of Chemical Theory and Computation* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Where are computational chemistry preprints posted?
- ChemRxiv ✓
- A cookbook
- Nowhere

**Multiple choice.** Are computational chemistry preprints free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain what a machine-learned potential can and cannot do.
2. Train a simple model on part of QM9 and report its error.
3. Summarise a recent computational chemistry paper for a school student.

---

# Final mastery check

Finishing all six stages makes you a capable student of computational chemistry. To earn the **Ascent Mastery: Computational chemistry** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Calculation project.** Use free software to optimise three molecules and compare two methods against experiment.
3. **Simulation project.** Run a short molecular dynamics simulation of a liquid and compute its density and diffusion.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a computer predict a chemical reaction?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Physical chemistry | Stage 2 | The Physical chemistry path | Free + paid |
| Quantum physics | Stage 2 | The Quantum physics path | Free + paid |
| Numerical analysis | Stage 4 | The Numerical analysis path | Free + paid |

# Bridges to other subjects

- **Biology:** protein simulation.
- **Medicine:** drug design.
- **Materials science:** new materials.
- **Computing:** high-performance computing.
- **Machine learning:** models for molecules.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by computational chemists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
