---
path: Ring theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Ring theory

The algebra of systems where you can add, subtract and multiply: integers and polynomials, ideals and factorisation, the commutative algebra behind geometry, quaternions and matrix rings, modules, and the rings inside modern cryptography. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, a free graduate text, historic papers and free explainers cover the core. You need a first course in abstract algebra or linear algebra and some comfort with proofs. Free computer algebra software helps with examples.

# About ring theory

Ring theory studies sets with an addition and a multiplication that behave like the integers, such as polynomials, matrices and number systems. It grew from attempts to prove Fermat's last theorem and to understand curves, and now underpins algebraic geometry, number theory and modern cryptography.

This path starts with friendly introductions and a free course, reads the papers where ideals were born, studies commutative algebra, meets quaternions and noncommutative rings, learns modules and homological tools, and ends with algorithms, lattice cryptography and current research.

**Trivia**
- Ernst Kummer invented “ideal numbers” in the 1840s to rescue unique factorisation, which fails in some number systems.
- William Rowan Hamilton carved the rules for quaternions into Broom Bridge in Dublin in 1843 when the idea struck him.
- Emmy Noether's ideas so shaped the subject that rings where every chain of ideals stops are called Noetherian rings.
- Several of the new post-quantum encryption standards rely on hard problems in polynomial rings.

### Timeline
- **1843 · William Rowan Hamilton** discovers the quaternions.
- **1847 · Ernst Kummer** introduces ideal numbers.
- **1871 · Richard Dedekind** defines ideals in rings of algebraic integers.
- **1890 · David Hilbert** proves his basis theorem for polynomial rings.
- **1908 · Joseph Wedderburn** classifies simple algebras.
- **1921 · Emmy Noether** builds the abstract theory of ideals in rings.
- **1928 · Wolfgang Krull** proves the principal ideal theorem.
- **1945 · Nathan Jacobson** defines the radical of an arbitrary ring.
- **1965 · Bruno Buchberger** gives an algorithm for Gröbner bases.
- **2010 · Lyubashevsky, Peikert and Regev** build cryptography from ideal lattices.

# What you will be able to do

At the end of this path you will know ring theory the way a strong undergraduate or early graduate course expects. You will be able to:

- **Work with rings and ideals:** quotients, homomorphisms and the isomorphism theorems.
- **Study factorisation:** unique factorisation, principal ideal and Euclidean domains.
- **Use commutative algebra:** Noetherian rings, localisation and Hilbert's basis theorem.
- **Handle noncommutative rings:** quaternions, matrix rings and the Artin–Wedderburn theorem.
- **Apply modules:** structure theorems, exact sequences and computational tools.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Adding and multiplying.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, abstract-algebra

Begin with a gentle introduction to rings and fields, a widely used textbook, a free MIT course and a free graduate text.

## Rings, Fields and Groups: An Introduction to Abstract Algebra
- id: kcu1 · type: read · creator: Reg Allenby · year: 1983 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A gentle textbook that starts with rings and fields, using the integers and polynomials as guides, before it reaches groups.

### Quiz
**Multiple choice.** Which structures does Allenby's textbook meet before groups?
- Rings and fields ✓
- Graphs and trees
- Vectors and tensors

**Multiple choice.** Which familiar examples guide Allenby's first chapters?
- Integers and polynomials ✓
- Stars and planets
- Cells and tissues

**Multiple choice.** Who wrote “Rings, Fields and Groups”?
- Reg Allenby ✓
- Joseph Gallian
- Michael Artin

**Multiple choice.** Which year was Allenby's “Rings, Fields and Groups” first published?
- 1983 ✓
- 1974
- 1996

## Contemporary Abstract Algebra
- id: kcu2 · type: read · creator: Joseph Gallian · year: 1986 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A popular undergraduate textbook whose ring chapters cover integral domains, ideals, factor rings and polynomial rings, with many examples.

### Quiz
**Multiple choice.** Which ring with no zero divisors gets its own chapter in Gallian's textbook?
- An integral domain ✓
- A matrix group
- A topological space

**Multiple choice.** Which rings does Gallian build from a ring and an ideal?
- Factor rings ✓
- Power rings
- Ring roads

**Multiple choice.** Who wrote “Contemporary Abstract Algebra”?
- Joseph Gallian ✓
- Reg Allenby
- Robert Ash

**Multiple choice.** Which year was Gallian's textbook first published?
- 1986 ✓
- 1983
- 2000

## MIT 18.702 Algebra II
- id: kcu3 · type: course · creator: Michael Artin, MIT OpenCourseWare · year: 2011 · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/18-702-algebra-ii-spring-2011/

### Introduction
Michael Artin's lectures and notes on rings, factorisation, modules and fields, recorded at MIT.

### Quiz
**Multiple choice.** Which university's OpenCourseWare offers Michael Artin's Algebra II?
- MIT ✓
- Oxford
- Tokyo

**Multiple choice.** Which topic does Artin's 18.702 cover after rings?
- Modules ✓
- Plate tectonics
- Accounting

**Multiple choice.** Who taught 18.702 Algebra II?
- Michael Artin ✓
- Emmy Noether
- Nathan Jacobson

**Multiple choice.** Which year were Artin's 18.702 lectures recorded?
- 2011 ✓
- 1991
- 2020

## Abstract Algebra: The Basic Graduate Year
- id: kcu4 · type: read · creator: Robert Ash · year: 2000 · length: about 50 hours
- access: free | free online

### Introduction
A clear graduate text, free on the author's website, covering rings, modules, fields and an introduction to commutative algebra.

### Quiz
**Multiple choice.** Where can you read Robert Ash's graduate algebra text?
- Free on the author's website ✓
- Only in one library
- Only in Latin

**Multiple choice.** Which level is Ash's “Abstract Algebra” aimed at?
- The first graduate year ✓
- Primary school
- Postdoctoral research only

**Multiple choice.** Which subject does Ash introduce near the end?
- Commutative algebra ✓
- Organic chemistry
- Ancient history

**Multiple choice.** Which year did Robert Ash release “The Basic Graduate Year”?
- 2000 ✓
- 1986
- 2011

---

# Stage 2: Ideals Are Born
level: Explorer
intent: Rescuing factorisation.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, algebraic-number-theory

This stage covers Kummer's ideal numbers, Dedekind's ideals, Hilbert's report on number fields and Krull's principal ideal theorem.

## Kummer's ideal numbers
- id: kcu5 · type: read · creator: Ernst Kummer, with free explainers · year: 1847 · length: about 3 hours
- access: free | free explainers online

### Introduction
Kummer found that unique factorisation fails in some number systems and invented ideal numbers to restore it.

### Quiz
**Multiple choice.** What did Kummer's ideal numbers restore?
- Unique factorisation ✓
- The speed of light
- The calendar

**Multiple choice.** Which famous problem drove Kummer's work?
- Fermat's last theorem ✓
- The four colour problem
- The travelling salesman problem

**Multiple choice.** What failed in some of the number systems Kummer studied?
- Unique factorisation into primes ✓
- Addition
- Counting

**Multiple choice.** Which year did Kummer introduce ideal numbers?
- 1847 ✓
- 1871
- 1843

## Dedekind's theory of ideals
- id: kcu6 · type: read · creator: Richard Dedekind, with free explainers · year: 1871 · length: about 3 hours
- access: free | free explainers online
- link: https://www.andrew.cmu.edu/user/avigad/Papers/ideals71.pdf

### Introduction
In supplements to Dirichlet's lectures, Dedekind replaced Kummer's ideal numbers with ideals: special subsets of a ring.

### Quiz
**Multiple choice.** What did Dedekind use to replace Kummer's ideal numbers?
- Ideals, special subsets of a ring ✓
- Decimal fractions
- Geometric drawings

**Multiple choice.** In whose lectures did Dedekind publish his supplements?
- Dirichlet's ✓
- Newton's
- Euler's

**Multiple choice.** Which rings did Dedekind study?
- Rings of algebraic integers ✓
- Rings of Saturn
- Boxing rings

**Multiple choice.** Which year did Dedekind first define ideals?
- 1871 ✓
- 1847
- 1890

## The Theory of Algebraic Number Fields
- id: kcu7 · type: read · creator: David Hilbert · year: 1897 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
Hilbert's great report, the Zahlbericht, gathered and simplified the theory of ideals in number fields for a generation.

### Quiz
**Multiple choice.** What is Hilbert's number-field report often called in German?
- The Zahlbericht ✓
- The Grundlagen
- The Mengenlehre

**Multiple choice.** What did Hilbert's report gather and simplify?
- The theory of number fields ✓
- The rules of chess
- European history

**Multiple choice.** Who wrote “The Theory of Algebraic Number Fields”?
- David Hilbert ✓
- Richard Dedekind
- Ernst Kummer

**Multiple choice.** Which year did Hilbert's Zahlbericht appear?
- 1897 ✓
- 1871
- 1921

## Krull's principal ideal theorem
- id: kcu8 · type: read · creator: Wolfgang Krull, with free explainers · year: 1928 · length: about 2 hours
- access: free | free explainers online

### Introduction
Krull showed that a prime ideal minimal over one element has height at most one, a key step towards the idea of dimension in rings.

### Quiz
**Multiple choice.** What does Krull's theorem bound for a prime minimal over one element?
- Its height, at most one ✓
- Its colour
- Its price

**Multiple choice.** Which idea in rings did Krull's theorem help build?
- Dimension ✓
- Temperature
- Speed

**Multiple choice.** Which kind of rings does the theorem apply to?
- Noetherian rings ✓
- Wedding rings
- Finite groups only

**Multiple choice.** Which year did Krull prove the principal ideal theorem?
- 1928 ✓
- 1921
- 1945

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Show that 6 factors in two different ways in the ring of numbers a + b√−5.
2. Explain how an ideal generalises the idea of “all multiples of a number”.
3. Prove that every Euclidean domain is a principal ideal domain.

---

# Stage 3: Commutative Algebra
level: Reader
intent: Rings behind geometry.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, algebraic-geometry

This stage covers Hilbert's basis theorem, a short classic text, a gentle undergraduate book and a large modern reference.

## Hilbert's basis theorem
- id: kcu9 · type: read · creator: David Hilbert, with free explainers · year: 1890 · length: about 2 hours
- access: free | free explainers online
- link: https://eudml.org/doc/157506

### Introduction
Hilbert proved that every ideal in a polynomial ring over a field is generated by finitely many polynomials.

### Quiz
**Multiple choice.** By how many polynomials is every ideal generated, by Hilbert's basis theorem?
- Finitely many ✓
- Exactly one
- Uncountably many

**Multiple choice.** Which rings does Hilbert's basis theorem concern?
- Polynomial rings over a field ✓
- Rings of trees
- Matrix rings only

**Multiple choice.** Which theory was Hilbert working on at the time?
- Invariant theory ✓
- Thermodynamics
- Plate tectonics

**Multiple choice.** Which year did Hilbert prove his basis theorem?
- 1890 ✓
- 1897
- 1928

## Introduction to Commutative Algebra
- id: kcu10 · type: read · creator: Michael Atiyah and Ian Macdonald · year: 1969 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A famously short and dense classic covering ideals, modules, localisation, Noetherian rings and dimension, with excellent exercises.

### Quiz
**Multiple choice.** What is Atiyah and Macdonald's book famous for being?
- Short and dense ✓
- Long and chatty
- A picture book

**Multiple choice.** Which process for inverting elements does Atiyah and Macdonald cover?
- Localisation ✓
- Distillation
- Translation

**Multiple choice.** Who co-wrote “Introduction to Commutative Algebra” with Michael Atiyah?
- Ian Macdonald ✓
- David Eisenbud
- Miles Reid

**Multiple choice.** Which year was Atiyah and Macdonald published?
- 1969 ✓
- 1995
- 1890

## Undergraduate Commutative Algebra
- id: kcu11 · type: read · creator: Miles Reid · year: 1995 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly short book that links rings to geometry, with a lively style and historical remarks.

### Quiz
**Multiple choice.** Which subject does Miles Reid's commutative algebra book link to rings?
- Geometry ✓
- Music
- Economics

**Multiple choice.** What style is Reid's book known for?
- Friendly and lively ✓
- Dry legal language
- Pure tables

**Multiple choice.** Who wrote “Undergraduate Commutative Algebra”?
- Miles Reid ✓
- Michael Atiyah
- Robert Ash

**Multiple choice.** Which year was Reid's “Undergraduate Commutative Algebra” published?
- 1995 ✓
- 1969
- 2005

## Commutative Algebra with a View Toward Algebraic Geometry
- id: kcu12 · type: read · creator: David Eisenbud · year: 1995 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A large modern reference that explains the geometric ideas behind each algebraic tool, including computational methods.

### Quiz
**Multiple choice.** Which subject does Eisenbud's commutative algebra book keep in view?
- Algebraic geometry ✓
- Marine biology
- Medieval poetry

**Multiple choice.** What kind of methods does Eisenbud include alongside theory?
- Computational methods ✓
- Cooking methods
- Legal methods

**Multiple choice.** Who wrote “Commutative Algebra with a View Toward Algebraic Geometry”?
- David Eisenbud ✓
- Miles Reid
- Michael Atiyah

**Multiple choice.** Which year was Eisenbud's book published?
- 1995 ✓
- 1969
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that a quotient of a Noetherian ring is Noetherian.
2. Localise the integers at the prime 3 and describe the result.
3. Explain how points of a curve correspond to maximal ideals.

---

# Stage 4: Beyond Commutativity
level: Connoisseur
intent: When order matters.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, linear-algebra

This stage covers Hamilton's quaternions, Wedderburn's classification, a short classic monograph and a modern textbook on noncommutative rings.

## Hamilton's quaternions
- id: kcu13 · type: read · creator: William Rowan Hamilton, with free explainers · year: 1843 · length: about 2 hours
- access: free | free explainers online
- link: https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Letters/BroomeBridge.html

### Introduction
Hamilton found a number system in four dimensions where multiplication depends on order, now used to rotate objects in games and spacecraft.

### Quiz
**Multiple choice.** Where did Hamilton carve the quaternion rules?
- On Broom Bridge in Dublin ✓
- On a pyramid
- On the Moon

**Multiple choice.** What is unusual about quaternion multiplication?
- The order matters ✓
- It is always zero
- It is the same as addition

**Multiple choice.** How many dimensions do the quaternions have?
- Four ✓
- Two
- Ten

**Multiple choice.** Which year did Hamilton discover the quaternions?
- 1843 ✓
- 1847
- 1908

## On hypercomplex numbers
- id: kcu14 · type: read · creator: Joseph Wedderburn, with free explainers · year: 1908 · length: about 3 hours
- access: free | free explainers online
- link: https://zenodo.org/records/1447798

### Introduction
Wedderburn showed that simple algebras are matrix rings over division rings, the start of the Artin–Wedderburn theorem.

### Quiz
**Multiple choice.** What did Wedderburn show simple algebras are?
- Matrix rings over division rings ✓
- Infinite sets of points
- Groups of order two

**Multiple choice.** Which theorem grew from Wedderburn's 1908 paper?
- The Artin–Wedderburn theorem ✓
- The prime number theorem
- Stokes' theorem

**Multiple choice.** Which country was Wedderburn from?
- Scotland ✓
- Brazil
- Japan

**Multiple choice.** Which year did Wedderburn publish on hypercomplex numbers?
- 1908 ✓
- 1843
- 1945

## Noncommutative Rings
- id: kcu15 · type: read · creator: I. N. Herstein · year: 1968 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A short, elegant monograph on the structure of noncommutative rings, including the Jacobson radical and density theorems.

### Quiz
**Multiple choice.** How is Herstein's “Noncommutative Rings” usually described?
- Short and elegant ✓
- Huge and encyclopaedic
- A novel

**Multiple choice.** Which radical does Herstein's monograph discuss?
- The Jacobson radical ✓
- The square root radical
- A political radical

**Multiple choice.** Who wrote “Noncommutative Rings” (1968)?
- I. N. Herstein ✓
- T. Y. Lam
- Joseph Gallian

**Multiple choice.** Which year was Herstein's “Noncommutative Rings” published?
- 1968 ✓
- 1991
- 1908

## A First Course in Noncommutative Rings
- id: kcu16 · type: read · creator: T. Y. Lam · year: 1991 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A thorough graduate textbook covering semisimple rings, the Jacobson radical, representations of groups and division rings.

### Quiz
**Multiple choice.** Which kind of rings opens Lam's course?
- Semisimple rings ✓
- Boolean rings only
- Rings of integers only

**Multiple choice.** Which topic links Lam's book to group theory?
- Representations of groups ✓
- Weather forecasting
- Graph colouring

**Multiple choice.** Who wrote “A First Course in Noncommutative Rings”?
- T. Y. Lam ✓
- I. N. Herstein
- Miles Reid

**Multiple choice.** Which year was Lam's “A First Course in Noncommutative Rings” published?
- 1991 ✓
- 1968
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Multiply two quaternions in both orders and compare the results.
2. Show that the 2 × 2 real matrices form a ring that is not commutative.
3. Explain why a division ring has no proper non-zero ideals.

---

# Stage 5: Modules and Homology
level: Specialist
intent: Rings acting on things.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, algebraic-topology

This stage covers a classic algebra textbook, Jacobson's radical, and two books on homological algebra.

## Basic Algebra I
- id: kcu17 · type: read · creator: Nathan Jacobson · year: 1974 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic textbook whose chapters on modules over principal ideal domains prove the structure theorem behind the Jordan form.

### Quiz
**Multiple choice.** Over which rings does Jacobson prove the module structure theorem?
- Principal ideal domains ✓
- Fields of flowers
- Finite groups

**Multiple choice.** Which matrix form follows from the structure theorem in Jacobson's text?
- The Jordan form ✓
- The tax form
- The sonnet form

**Multiple choice.** Who wrote “Basic Algebra I”?
- Nathan Jacobson ✓
- Charles Weibel
- Bruno Buchberger

**Multiple choice.** Which year was Jacobson's “Basic Algebra I” first published?
- 1974 ✓
- 1945
- 1956

## The radical and semi-simplicity for arbitrary rings
- id: kcu18 · type: read · creator: Nathan Jacobson, *American Journal of Mathematics* · year: 1945 · length: about 3 hours
- access: free-and-paid | free explainers online; the paper is in a paid archive

### Introduction
Jacobson defined a radical for any ring, removing the need for finiteness assumptions in the structure theory of rings.

### Quiz
**Multiple choice.** Which assumption did Jacobson's radical remove from structure theory?
- Finiteness conditions ✓
- The axiom of choice
- Addition

**Multiple choice.** Which journal published Jacobson's radical paper?
- *American Journal of Mathematics* ✓
- *Nature*
- *The Lancet*

**Multiple choice.** What is the radical named after its 1945 author called?
- The Jacobson radical ✓
- The Hilbert radical
- The Noether radical

**Multiple choice.** Which year did Jacobson define the radical?
- 1945 ✓
- 1974
- 1928

## Homological Algebra
- id: kcu19 · type: read · creator: Henri Cartan and Samuel Eilenberg · year: 1956 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The founding book of homological algebra, which introduced derived functors such as Ext and Tor for modules over rings.

### Quiz
**Multiple choice.** Which derived functors did Cartan and Eilenberg introduce?
- Ext and Tor ✓
- Sin and Cos
- Log and Exp

**Multiple choice.** What field did Cartan and Eilenberg's book found?
- Homological algebra ✓
- Number theory
- Statistics

**Multiple choice.** Who wrote “Homological Algebra” (1956) with Samuel Eilenberg?
- Henri Cartan ✓
- Nathan Jacobson
- Emmy Noether

**Multiple choice.** Which year was Cartan and Eilenberg's “Homological Algebra” published?
- 1956 ✓
- 1994
- 1945

## An Introduction to Homological Algebra
- id: kcu20 · type: read · creator: Charles Weibel · year: 1994 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard modern graduate text on chain complexes, derived functors, spectral sequences and derived categories.

### Quiz
**Multiple choice.** Which complexes open Weibel's “An Introduction to Homological Algebra”?
- Chain complexes ✓
- Apartment complexes
- Complex numbers only

**Multiple choice.** Which advanced tool does Weibel cover for computing homology?
- Spectral sequences ✓
- Microscopes
- Spreadsheets

**Multiple choice.** Who wrote “An Introduction to Homological Algebra”?
- Charles Weibel ✓
- Henri Cartan
- T. Y. Lam

**Multiple choice.** Which year was Weibel's book published?
- 1994 ✓
- 1956
- 1974

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Classify all abelian groups of order 72 using the structure theorem.
2. Compute Tor for two cyclic groups.
3. Explain what an exact sequence measures.

---

# Stage 6: Rings at Work
level: Expert
intent: Algorithms, codes and research.
gate: Score 70% or more across this stage's quizzes.
covers: ring-theory, cryptographic-theory

The final stage covers Gröbner bases, lattice cryptography from polynomial rings, error-correcting codes as ideals and current research.

## An algorithm for finding the basis elements of the residue class ring of a zero dimensional polynomial ideal
- id: kcu21 · type: read · creator: Bruno Buchberger · year: 1965 · length: about 4 hours
- access: free | a free English translation is available

### Introduction
Buchberger's PhD thesis gave the algorithm for Gröbner bases, which lets computers solve systems of polynomial equations.

### Quiz
**Multiple choice.** What did Buchberger's thesis let computers solve?
- Systems of polynomial equations ✓
- Crossword puzzles
- Traffic jams

**Multiple choice.** Which bases are computed by Buchberger's algorithm?
- Gröbner bases ✓
- Military bases
- Number bases

**Multiple choice.** What kind of work was Buchberger's 1965 text?
- A PhD thesis ✓
- A novel
- A film script

**Multiple choice.** Which year did Buchberger finish his thesis?
- 1965 ✓
- 1890
- 2010

## On ideal lattices and learning with errors over rings
- id: kcu22 · type: read · creator: Vadim Lyubashevsky, Chris Peikert and Oded Regev · year: 2010 · length: about 4 hours
- access: free | free online

### Introduction
This paper made lattice cryptography efficient by working in polynomial rings, the basis of several post-quantum standards.

### Quiz
**Multiple choice.** Which kind of attacker does ring-LWE cryptography aim to resist?
- Quantum computers ✓
- Pickpockets
- Floods

**Multiple choice.** Which rings make Lyubashevsky, Peikert and Regev's scheme efficient?
- Polynomial rings ✓
- Rings of Saturn
- Division rings only

**Multiple choice.** Who wrote “On ideal lattices and learning with errors over rings” with Lyubashevsky and Peikert?
- Oded Regev ✓
- Bruno Buchberger
- Charles Weibel

**Multiple choice.** Which year was the ring-LWE paper published?
- 2010 ✓
- 1965
- 1994

## Cyclic codes as ideals
- id: kcu23 · type: read · creator: Free coding theory notes and explainers · year: 1957 · length: about 3 hours
- access: free | free explainers online

### Introduction
Cyclic error-correcting codes, introduced by Eugene Prange in 1957, are exactly the ideals of a quotient polynomial ring.

### Quiz
**Multiple choice.** What are cyclic codes, in the language of rings?
- Ideals of a quotient polynomial ring ✓
- Random strings
- Prime numbers

**Multiple choice.** Who introduced cyclic codes in 1957?
- Eugene Prange ✓
- Bruno Buchberger
- Nathan Jacobson

**Multiple choice.** What are cyclic codes used for?
- Correcting errors in data ✓
- Painting walls
- Growing crops

**Multiple choice.** Which year were cyclic codes introduced?
- 1957 ✓
- 1965
- 1945

## Reading current research
- id: kcu24 · type: read · creator: arXiv math.RA and math.AC and survey articles · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper in ring theory or commutative algebra, noting its main theorem and examples.

### Quiz
**Multiple choice.** Which arXiv section covers commutative algebra?
- math.AC ✓
- q-bio
- cs.CL

**Multiple choice.** Which arXiv section covers rings and algebras?
- math.RA ✓
- astro-ph
- econ.EM

**Multiple choice.** What should you look for first in a ring theory paper?
- The main theorem and its examples ✓
- The font
- The page count

**Multiple choice.** Why do examples matter when reading algebra papers?
- They show what the theorem says in practice ✓
- They replace proofs
- Journals require ten

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compute a Gröbner basis by hand for two simple polynomials.
2. Explain why ring-LWE is thought to resist quantum computers.
3. Summarise a recent ring theory paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of ring theory. To earn the **Ascent Mastery: Ring theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Write ten careful proofs about ideals, factorisation, Noetherian rings and modules.
3. **Computation project.** Use free computer algebra software to explore ideals and Gröbner bases, and explain the results.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can factorisation fail to be unique?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Abstract algebra | Stage 1 | The Abstract algebra path | Free + paid |
| Algebraic geometry | Stage 3 | The Algebraic geometry path | Free + paid |
| Cryptography | Stage 6 | The Cryptography path | Free + paid |

# Bridges to other subjects

- **Number theory:** factorisation and ideals.
- **Algebraic geometry:** rings of functions.
- **Cryptography:** lattice-based encryption.
- **Coding theory:** error-correcting codes.
- **Computer graphics:** quaternion rotations.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
