---
path: Proof theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Proof theory

The study of proofs as mathematical objects: formal systems, Hilbert's programme and Gödel's theorems, Gentzen's sequents and consistency proofs, proofs as programs, reverse mathematics, and computer-checked proofs of famous theorems. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free encyclopedia entries, free textbooks, free interactive courses with proof assistants and historic papers cover the core. You need a first course in logic and comfort with proofs; some programming helps in Stage 4.

# About proof theory

Proof theory treats proofs themselves as objects to study: what they look like, how long they are, what they can prove and how they can be simplified. It began with Hilbert's hope of proving mathematics consistent, and it now underlies programming languages, proof assistants and the computer checking of mathematics.

This path starts with free introductions and a proof assistant, reads Frege, Hilbert, Gödel and Gentzen, studies consistency proofs and true statements that ordinary arithmetic cannot prove, learns that proofs are programs, meets reverse mathematics and linear logic, and ends with formal proofs and current research.

**Trivia**
- Gerhard Gentzen proved arithmetic consistent in 1936 using induction up to an infinite ordinal called epsilon-zero.
- Every Goodstein sequence eventually reaches zero, but ordinary Peano arithmetic cannot prove it.
- Under the Curry–Howard correspondence, a proof of a statement is the same thing as a program of a matching type.
- The four colour theorem was checked line by line by the Coq proof assistant in 2005.

### Timeline
- **1879 · Gottlob Frege** publishes the first fully formal logic.
- **1921 · David Hilbert** launches his programme to prove mathematics consistent.
- **1931 · Kurt Gödel** proves the incompleteness theorems.
- **1935 · Gerhard Gentzen** introduces natural deduction and the sequent calculus.
- **1936 · Gerhard Gentzen** proves the consistency of arithmetic.
- **1969 · William Howard** describes formulas as types.
- **1975 · Harvey Friedman** starts reverse mathematics.
- **1977 · Jeff Paris and Leo Harrington** find a natural true statement unprovable in arithmetic.
- **1987 · Jean-Yves Girard** introduces linear logic.
- **2005 · Georges Gonthier and Benjamin Werner** complete a formal proof of the four colour theorem.

# What you will be able to do

At the end of this path you will know proof theory the way a strong graduate course expects. You will be able to:

- **Work in formal systems:** natural deduction, sequent calculus and Hilbert-style proofs.
- **Explain the limits of proof:** Gödel's incompleteness theorems and independence results.
- **Use cut elimination and ordinals:** Gentzen's methods and ordinal analysis.
- **Connect proofs and programs:** the Curry–Howard correspondence and type theory.
- **Check proofs by computer:** proof assistants and formalised mathematics.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians, logicians and computer scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What is a proof?
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, mathematical-logic

Begin with a free encyclopedia entry, a free classic on proofs and types, a standard textbook and a free course using a proof assistant.

## Proof theory (Stanford Encyclopedia of Philosophy)
- id: jka1 · type: read · creator: Michael Rathjen and Wilfried Sieg · length: about 3 hours
- access: free | free online
- link: https://plato.stanford.edu/entries/proof-theory/

### Introduction
A free overview of proof theory's history and methods, from Hilbert's programme to ordinal analysis.

### Quiz
**Multiple choice.** Which online encyclopedia hosts Rathjen and Sieg's proof theory entry?
- The Stanford Encyclopedia of Philosophy ✓
- Encyclopaedia Britannica
- Wikipedia

**Multiple choice.** Which method for measuring theories' strength does Rathjen and Sieg's entry cover?
- Ordinal analysis ✓
- Carbon dating
- Opinion polling

**Multiple choice.** Who wrote the proof theory entry with Michael Rathjen?
- Wilfried Sieg ✓
- Jean-Yves Girard
- Stephen Simpson

**Multiple choice.** How can you read Rathjen and Sieg's proof theory entry?
- Free online ✓
- Only in print
- Only by subscription

## Proofs and Types
- id: jka2 · type: read · creator: Jean-Yves Girard, Yves Lafont and Paul Taylor · year: 1989 · length: about 25 hours
- access: free | free online
- link: https://www.paultaylor.eu/stable/Proofs+Types

### Introduction
A short classic, now free online, on natural deduction, normalisation and the link between proofs and typed programs.

### Quiz
**Multiple choice.** Which link does “Proofs and Types” explain?
- Between proofs and typed programs ✓
- Between music and maths
- Between weather and moods

**Multiple choice.** Which process that simplifies proofs is central to “Proofs and Types”?
- Normalisation ✓
- Inflation
- Fermentation

**Multiple choice.** Who led “Proofs and Types” with Yves Lafont and Paul Taylor?
- Jean-Yves Girard ✓
- Gerhard Gentzen
- Kurt Gödel

**Multiple choice.** Which year was “Proofs and Types” published?
- 1989 ✓
- 1996
- 1975

## Basic Proof Theory
- id: jka3 · type: read · creator: Anne Troelstra and Helmut Schwichtenberg · year: 1996 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard graduate textbook on natural deduction, sequent calculi, cut elimination and their variants.

### Quiz
**Multiple choice.** Which theorem about removing a rule is central to Troelstra and Schwichtenberg?
- Cut elimination ✓
- The binomial theorem
- The mean value theorem

**Multiple choice.** Which calculi does “Basic Proof Theory” study alongside natural deduction?
- Sequent calculi ✓
- Lambda calculi only
- Differential calculi

**Multiple choice.** Who wrote “Basic Proof Theory” with Anne Troelstra?
- Helmut Schwichtenberg ✓
- Gaisi Takeuti
- Ulrich Kohlenbach

**Multiple choice.** Which year was “Basic Proof Theory” first published?
- 1996 ✓
- 1989
- 1975

## Logic and Proof
- id: jka4 · type: course · creator: Jeremy Avigad, Robert Lewis and Floris van Doorn · year: 2017 · length: about 30 hours
- access: free | free online
- link: https://leanprover-community.github.io/logic_and_proof/

### Introduction
A free online course that teaches logic by writing proofs both on paper and in the Lean proof assistant.

### Quiz
**Multiple choice.** Which proof assistant does the “Logic and Proof” course use?
- Lean ✓
- Excel
- Photoshop

**Multiple choice.** How are proofs written in the “Logic and Proof” course?
- On paper and in a proof assistant ✓
- Only as poems
- Only as videos

**Multiple choice.** Who led the “Logic and Proof” course?
- Jeremy Avigad ✓
- Kevin Buzzard
- Benjamin Pierce

**Multiple choice.** Which year was “Logic and Proof” first released?
- 2017 ✓
- 2013
- 2005

---

# Stage 2: Formal Systems and Their Limits
level: Explorer
intent: Frege to Gentzen.
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, foundations-and-logic

This stage covers Frege's formal logic, Hilbert's programme, Gödel's incompleteness theorems and Gentzen's natural deduction.

## Begriffsschrift
- id: jka5 · type: read · creator: Gottlob Frege · year: 1879 · length: about 6 hours
- access: free | free translations online

### Introduction
Frege's “concept script” gave the first fully formal language for logic, with quantifiers and rules of inference.

### Quiz
**Multiple choice.** What does the title “Begriffsschrift” mean in English?
- Concept script ✓
- Number book
- Proof game

**Multiple choice.** Which logical symbols did Frege's “Begriffsschrift” introduce for “all” and “some”?
- Quantifiers ✓
- Commas
- Accents

**Multiple choice.** Which country was Gottlob Frege from?
- Germany ✓
- Austria
- Poland

**Multiple choice.** Which year did Frege publish the “Begriffsschrift”?
- 1879 ✓
- 1921
- 1931

## Hilbert's program (Stanford Encyclopedia of Philosophy)
- id: jka6 · type: read · creator: Richard Zach · length: about 3 hours
- access: free | free online
- link: https://plato.stanford.edu/entries/hilbert-program/

### Introduction
A clear free account of Hilbert's plan to prove mathematics consistent by finite means, and what became of it after Gödel.

### Quiz
**Multiple choice.** What did Hilbert's programme aim to prove?
- That mathematics is consistent ✓
- That primes are finite
- That geometry is false

**Multiple choice.** By what kind of means did Hilbert want the consistency proof?
- Finite means ✓
- Experimental means
- Divine means

**Multiple choice.** Who wrote the encyclopedia entry on Hilbert's programme?
- Richard Zach ✓
- Michael Rathjen
- Kurt Gödel

**Multiple choice.** Whose theorems changed Hilbert's programme?
- Gödel's ✓
- Pythagoras's
- Newton's

## On formally undecidable propositions of Principia Mathematica and related systems
- id: jka7 · type: read · creator: Kurt Gödel, with free translations · year: 1931 · length: about 6 hours
- access: free | free translations online

### Introduction
Gödel showed that any consistent formal system strong enough for arithmetic has true statements it cannot prove, and cannot prove its own consistency.

### Quiz
**Multiple choice.** What can a consistent system for arithmetic not prove, by Gödel's second theorem?
- Its own consistency ✓
- Any statement
- That 1 + 1 = 2

**Multiple choice.** Which work by Whitehead and Russell is named in Gödel's title?
- *Principia Mathematica* ✓
- *Elements*
- *Origin of Species*

**Multiple choice.** What do Gödel's 1931 theorems say some true statements lack?
- A proof inside the system ✓
- Meaning
- Words

**Multiple choice.** Which year did Gödel publish his incompleteness theorems?
- 1931 ✓
- 1879
- 1936

## Investigations into logical deduction
- id: jka8 · type: read · creator: Gerhard Gentzen, with free explainers · year: 1935 · length: about 4 hours
- access: free | free explainers online

### Introduction
Gentzen introduced natural deduction and the sequent calculus, and proved that the cut rule can always be removed.

### Quiz
**Multiple choice.** Which rule did Gentzen prove can always be removed?
- The cut rule ✓
- The golden rule
- The slide rule

**Multiple choice.** Which two proof systems did Gentzen introduce in 1935?
- Natural deduction and the sequent calculus ✓
- Truth tables and Venn diagrams
- Abacus and slide rule

**Multiple choice.** Which country was Gerhard Gentzen from?
- Germany ✓
- Sweden
- Japan

**Multiple choice.** Which year was Gentzen's “Investigations into logical deduction” published?
- 1935 ✓
- 1931
- 1879

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a natural deduction proof of (A → B) → (¬B → ¬A).
2. Explain the idea of Gödel numbering with a small example.
3. Show how a cut can be removed from a short sequent proof.

---

# Stage 3: Consistency and Independence
level: Reader
intent: Ordinals and unprovable truths.
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, set-theory

This stage covers Gentzen's consistency proof, Takeuti's textbook, the Paris–Harrington theorem and the hydra game.

## The consistency of elementary number theory
- id: jka9 · type: read · creator: Gerhard Gentzen, with free explainers · year: 1936 · length: about 4 hours
- access: free | free explainers online

### Introduction
Gentzen proved arithmetic consistent using induction up to the ordinal epsilon-zero, the start of ordinal analysis.

### Quiz
**Multiple choice.** Up to which ordinal did Gentzen use induction?
- Epsilon-zero ✓
- Omega only
- Aleph-one

**Multiple choice.** Which field did Gentzen's consistency proof start?
- Ordinal analysis ✓
- Data analysis
- Psychoanalysis

**Multiple choice.** Which theory did Gentzen prove consistent?
- Elementary number theory ✓
- Quantum mechanics
- Plate tectonics

**Multiple choice.** Which year did Gentzen publish his consistency proof?
- 1936 ✓
- 1935
- 1975

## Proof Theory (Takeuti)
- id: jka10 · type: read · creator: Gaisi Takeuti · year: 1975 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic graduate text by a leading Japanese logician, covering the sequent calculus, consistency proofs and ordinal diagrams.

### Quiz
**Multiple choice.** Which country was Gaisi Takeuti from?
- Japan ✓
- Germany
- Brazil

**Multiple choice.** Which diagrams did Takeuti use in consistency proofs?
- Ordinal diagrams ✓
- Venn diagrams
- Bar charts

**Multiple choice.** Who wrote the 1975 “Proof Theory” for North-Holland?
- Gaisi Takeuti ✓
- Gerhard Gentzen
- Stephen Simpson

**Multiple choice.** Which year was Takeuti's “Proof Theory” first published?
- 1975 ✓
- 1996
- 1936

## A mathematical incompleteness in Peano arithmetic
- id: jka11 · type: read · creator: Jeff Paris and Leo Harrington, with free explainers · year: 1977 · length: about 3 hours
- access: free | free explainers online

### Introduction
Paris and Harrington found a natural statement about colourings, a strengthened Ramsey theorem, that is true but unprovable in Peano arithmetic.

### Quiz
**Multiple choice.** Which famous theorem did Paris and Harrington strengthen?
- Ramsey's theorem ✓
- Pythagoras's theorem
- Bayes' theorem

**Multiple choice.** In which system is the Paris–Harrington statement unprovable?
- Peano arithmetic ✓
- Set theory with large cardinals
- Euclidean geometry

**Multiple choice.** Why was the Paris–Harrington result important?
- The unprovable statement was natural ✓
- It was very short
- It used no numbers

**Multiple choice.** Which year did Paris and Harrington publish their result?
- 1977 ✓
- 1982
- 1931

## Accessible independence results for Peano arithmetic
- id: jka12 · type: read · creator: Laurie Kirby and Jeff Paris, with free explainers · year: 1982 · length: about 3 hours
- access: free | free explainers online

### Introduction
Kirby and Paris showed that Hercules always beats the hydra and that Goodstein sequences end, yet arithmetic cannot prove either.

### Quiz
**Multiple choice.** Which mythical monster gives its name to the Kirby–Paris game?
- The hydra ✓
- The minotaur
- The kraken

**Multiple choice.** Which sequences did Kirby and Paris show arithmetic cannot prove end?
- Goodstein sequences ✓
- Fibonacci sequences
- Arithmetic sequences

**Multiple choice.** Who wrote “Accessible independence results for Peano arithmetic” with Jeff Paris?
- Laurie Kirby ✓
- Leo Harrington
- Harvey Friedman

**Multiple choice.** Which year was the Kirby–Paris paper published?
- 1982 ✓
- 1977
- 1936

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute the first few terms of the Goodstein sequence starting at 4.
2. Play the hydra game on a small tree and explain why it ends.
3. Explain why Gentzen's proof does not contradict Gödel's second theorem.

---

# Stage 4: Proofs as Programs
level: Connoisseur
intent: Curry, Howard and types.
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, programming-language-theory

This stage covers Howard's formulas-as-types, Martin-Löf's type theory, a book on the Curry–Howard correspondence and a free proof assistant course.

## The formulae-as-types notion of construction
- id: jka13 · type: read · creator: William Howard, with free explainers · year: 1969 · length: about 3 hours
- access: free | free explainers online

### Introduction
Howard showed that proofs in natural deduction correspond exactly to typed lambda terms, the heart of the Curry–Howard correspondence.

### Quiz
**Multiple choice.** What do natural deduction proofs correspond to, by Howard?
- Typed lambda terms ✓
- Prime numbers
- Musical notes

**Multiple choice.** Which correspondence is Howard's note the heart of?
- The Curry–Howard correspondence ✓
- The Church–Turing thesis
- The Hardy–Weinberg principle

**Multiple choice.** When was Howard's note finally published in print?
- 1980 ✓
- 1931
- 2006

**Multiple choice.** Which year did Howard write his formulae-as-types note?
- 1969 ✓
- 1984
- 1975

## Intuitionistic Type Theory
- id: jka14 · type: read · creator: Per Martin-Löf · year: 1984 · length: about 10 hours
- access: free | free online

### Introduction
Lecture notes setting out Martin-Löf's dependent type theory, a foundation for constructive mathematics and many proof assistants.

### Quiz
**Multiple choice.** Which kind of types does Martin-Löf's theory feature?
- Dependent types ✓
- Blood types
- Font types

**Multiple choice.** Which mathematics is Martin-Löf type theory a foundation for?
- Constructive mathematics ✓
- Accounting
- Astrology

**Multiple choice.** Which country was Per Martin-Löf from?
- Sweden ✓
- Italy
- Japan

**Multiple choice.** Which year were Martin-Löf's “Intuitionistic Type Theory” notes published?
- 1984 ✓
- 1969
- 2013

## Lectures on the Curry–Howard Isomorphism
- id: jka15 · type: read · creator: Morten Heine Sørensen and Paweł Urzyczyn · year: 2006 · length: about 40 hours
- access: free-and-paid | a free draft is available online

### Introduction
A thorough graduate book matching many logics with many type systems, from simple types to dependent types.

### Quiz
**Multiple choice.** What does Sørensen and Urzyczyn's book match many logics with?
- Many type systems ✓
- Many languages
- Many countries

**Multiple choice.** Which isomorphism is the subject of Sørensen and Urzyczyn's lectures?
- The Curry–Howard isomorphism ✓
- The graph isomorphism
- The Fourier isomorphism

**Multiple choice.** Who wrote the Curry–Howard lectures with Paweł Urzyczyn?
- Morten Heine Sørensen ✓
- Per Martin-Löf
- William Howard

**Multiple choice.** Which year was the book version of the Curry–Howard lectures published?
- 2006 ✓
- 1984
- 1969

## Software Foundations
- id: jka16 · type: course · creator: Benjamin Pierce and colleagues · length: about 50 hours
- access: free | free online
- link: https://softwarefoundations.cis.upenn.edu/

### Introduction
A free series of interactive books where every exercise is a proof checked by the Rocq (formerly Coq) proof assistant.

### Quiz
**Multiple choice.** Which proof assistant checks the exercises in “Software Foundations”?
- Rocq (formerly Coq) ✓
- Word
- Paint

**Multiple choice.** What is every exercise in “Software Foundations”?
- A machine-checked proof ✓
- An essay
- A drawing

**Multiple choice.** Who leads the “Software Foundations” series?
- Benjamin Pierce ✓
- Jeremy Avigad
- Jean-Yves Girard

**Multiple choice.** How can you read “Software Foundations”?
- Free online ✓
- Only in a paid app
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write the lambda term that matches a proof of A → (B → A).
2. Prove a simple fact about lists in a proof assistant.
3. Explain why a type checker is also a proof checker.

---

# Stage 5: Strength and Resources
level: Specialist
intent: Reverse mathematics and linear logic.
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, computability-theory

This stage covers Friedman's founding talk on reverse mathematics, the standard reference, a friendly introduction and Girard's linear logic.

## Some systems of second order arithmetic and their use
- id: jka17 · type: read · creator: Harvey Friedman · year: 1975 · length: about 3 hours
- access: free | free online

### Introduction
Friedman's talk at the International Congress of Mathematicians began reverse mathematics: finding which axioms a theorem really needs.

### Quiz
**Multiple choice.** What does reverse mathematics ask about a theorem?
- Which axioms it really needs ✓
- Who proved it first
- How long it is

**Multiple choice.** Where did Friedman give his 1975 talk?
- The International Congress of Mathematicians ✓
- The United Nations
- A rock festival

**Multiple choice.** Which kind of arithmetic do Friedman's systems use?
- Second-order arithmetic ✓
- Mental arithmetic
- Clock arithmetic only

**Multiple choice.** Which year did Friedman give his founding talk?
- 1975 ✓
- 1999
- 1987

## Subsystems of Second Order Arithmetic
- id: jka18 · type: read · creator: Stephen Simpson · year: 1999 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard reference on reverse mathematics, built around five main systems that classify most ordinary theorems.

### Quiz
**Multiple choice.** How many main systems organise Simpson's reverse mathematics?
- Five ✓
- Two
- Twenty

**Multiple choice.** Which theorems do Simpson's main systems classify?
- Most ordinary theorems ✓
- Only Fermat's last theorem
- No theorems

**Multiple choice.** Who wrote “Subsystems of Second Order Arithmetic”?
- Stephen Simpson ✓
- Harvey Friedman
- John Stillwell

**Multiple choice.** Which year was Simpson's book first published?
- 1999 ✓
- 1975
- 2018

## Reverse Mathematics: Proofs from the Inside Out
- id: jka19 · type: read · creator: John Stillwell · year: 2018 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly introduction to reverse mathematics for readers who know calculus, using classic theorems of analysis as examples.

### Quiz
**Multiple choice.** Which classic theorems serve as examples in Stillwell's book?
- Theorems of analysis ✓
- Theorems of chess
- Laws of football

**Multiple choice.** What background does Stillwell's “Reverse Mathematics” expect?
- Calculus ✓
- A doctorate in logic
- Nothing at all

**Multiple choice.** Who wrote “Reverse Mathematics: Proofs from the Inside Out”?
- John Stillwell ✓
- Stephen Simpson
- Gaisi Takeuti

**Multiple choice.** Which year was Stillwell's “Reverse Mathematics” published?
- 2018 ✓
- 1999
- 2006

## Linear logic
- id: jka20 · type: read · creator: Jean-Yves Girard, *Theoretical Computer Science* · year: 1987 · length: about 5 hours
- access: free | free online

### Introduction
Girard's linear logic treats assumptions as resources that are used up, with applications to computation and concurrency.

### Quiz
**Multiple choice.** How does linear logic treat assumptions?
- As resources that are used up ✓
- As decorations
- As errors

**Multiple choice.** Which area of computing has linear logic influenced?
- Concurrency ✓
- Spreadsheet design
- Printing

**Multiple choice.** Which journal published Girard's “Linear logic”?
- *Theoretical Computer Science* ✓
- *Mind*
- *Nature*

**Multiple choice.** Which year was Girard's “Linear logic” published?
- 1987 ✓
- 1975
- 1989

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find which axioms the Bolzano–Weierstrass theorem needs, following Stillwell.
2. Explain why weak König's lemma matters in reverse mathematics.
3. Give a linear logic example where a resource cannot be used twice.

---

# Stage 6: Formal Proof Today
level: Expert
intent: Machines and research.
gate: Score 70% or more across this stage's quizzes.
covers: proof-theory, computational-logic

The final stage covers homotopy type theory, the formal proof of the four colour theorem, applied proof theory and current research.

## Homotopy Type Theory: Univalent Foundations of Mathematics
- id: jka21 · type: read · creator: The Univalent Foundations Program · year: 2013 · length: about 40 hours
- access: free | free online
- link: https://arxiv.org/pdf/1308.0729

### Introduction
A free book written collaboratively at the Institute for Advanced Study, linking type theory with homotopy and proposing new foundations.

### Quiz
**Multiple choice.** Where was the homotopy type theory book written?
- At the Institute for Advanced Study ✓
- At a lighthouse
- At CERN

**Multiple choice.** Which area of topology does homotopy type theory link with types?
- Homotopy theory ✓
- Knot tying
- Map colouring

**Multiple choice.** Which axiom proposed by Vladimir Voevodsky is central to the book?
- The univalence axiom ✓
- The parallel postulate
- The axiom of infinity

**Multiple choice.** Which year was the homotopy type theory book released?
- 2013 ✓
- 2005
- 2018

## Formal proof—the four-color theorem
- id: jka22 · type: read · creator: Georges Gonthier, *Notices of the American Mathematical Society* · year: 2008 · length: about 2 hours
- access: free | free online

### Introduction
Gonthier explains how he and Benjamin Werner checked every step of the four colour theorem in the Coq proof assistant.

### Quiz
**Multiple choice.** Which proof assistant checked the four colour theorem in Gonthier's work?
- Coq ✓
- Excel
- Lean 4

**Multiple choice.** How many colours suffice for any map, by the theorem Gonthier formalised?
- Four ✓
- Three
- Five

**Multiple choice.** Which journal published Gonthier's article?
- *Notices of the American Mathematical Society* ✓
- *Theoretical Computer Science*
- *Nature*

**Multiple choice.** Which year was Gonthier's article published?
- 2008 ✓
- 2005
- 2013

## Applied Proof Theory: Proof Interpretations and their Use in Mathematics
- id: jka23 · type: read · creator: Ulrich Kohlenbach · year: 2008 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
Kohlenbach shows how proof interpretations extract explicit bounds and new theorems from ordinary proofs in analysis.

### Quiz
**Multiple choice.** What does Kohlenbach extract from ordinary proofs?
- Explicit bounds ✓
- Signatures
- Translations

**Multiple choice.** What is Kohlenbach's programme of extracting data from proofs called?
- Proof mining ✓
- Gold mining
- Data mining

**Multiple choice.** Who wrote “Applied Proof Theory”?
- Ulrich Kohlenbach ✓
- Georges Gonthier
- Stephen Simpson

**Multiple choice.** Which year was Kohlenbach's “Applied Proof Theory” published?
- 2008 ✓
- 1999
- 2013

## Reading current research
- id: jka24 · type: read · creator: arXiv math.LO and cs.LO and the *Journal of Symbolic Logic* · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper in proof theory or formal proof, noting the system studied and the main result.

### Quiz
**Multiple choice.** Which arXiv section covers logic in computer science?
- cs.LO ✓
- cs.CV
- q-bio

**Multiple choice.** What should you identify first in a proof theory paper?
- The formal system and the main result ✓
- The font
- The page count

**Multiple choice.** Why do many formal-proof papers share their code?
- So others can check and reuse the proofs ✓
- Journals ban text
- To fill space

**Multiple choice.** Do many logic papers have free preprints?
- Yes ✓
- No
- Only before 1931

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Formalise a short proof from school mathematics in Lean or Rocq.
2. Explain why mathematicians might trust a computer-checked proof more than a referee.
3. Summarise a recent proof theory paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of proof theory. To earn the **Ascent Mastery: Proof theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Write ten careful formal proofs and meta-proofs, including a cut elimination step and an incompleteness argument.
3. **Formalisation project.** Formalise a real theorem in a proof assistant and explain each step.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Can a true statement have no proof?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Logic | Stage 2 | The Logic path | Free + paid |
| Model theory | Stage 2 | The Model theory path | Free + paid |
| Programming languages | Stage 4 | The Programming languages path | Free + paid |

# Bridges to other subjects

- **Computer science:** type systems and verification.
- **Philosophy:** the foundations of mathematics.
- **Set theory:** independence results.
- **Software engineering:** verified programs.
- **Mathematics:** computer-checked proofs.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians, logicians and computer scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
