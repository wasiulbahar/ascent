---
path: Theoretical computer science
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Theoretical computer science

The mathematics of what computers can and cannot do: Turing machines and undecidable problems, automata and formal languages, P, NP and the hardest problems, randomness, proofs and learning, and modern results from graph isomorphism to the limits of proof techniques. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free founding papers, a free course, essays and free book drafts cover the core. You need school algebra and comfort with proofs; a first course in discrete mathematics helps.

# About theoretical computer science

Theoretical computer science studies computation itself with mathematical precision. It asks which problems computers can solve at all, how much time and memory they need, what randomness and interaction add, and why some problems seem to resist every clever algorithm.

This path starts with essays and books for newcomers, reads the founding papers of Turing and Church, learns automata and formal languages, studies P, NP and NP-completeness, explores randomness, probabilistic proofs and learning, and ends with modern results, barriers to proving P ≠ NP and current research.

**Trivia**
- Alan Turing was still in his early twenties when he wrote “On computable numbers”, the paper that defined the Turing machine.
- In 1956 Kurt Gödel asked John von Neumann in a letter, in effect, whether P equals NP, 15 years before the question was formally posed.
- The Clay Mathematics Institute offers a million US dollars for a proof that settles whether P equals NP.
- Richard Karp's 1972 paper showed 21 well-known problems were all equally hard, in the sense now called NP-complete.

### Timeline
- **1936 · Alan Turing and Alonzo Church** show that some problems cannot be decided by any algorithm.
- **1946 · Emil Post** introduces his correspondence problem.
- **1953 · Henry Rice** proves that every non-trivial property of programs is undecidable.
- **1956 · Noam Chomsky** describes a hierarchy of formal grammars.
- **1959 · Michael Rabin and Dana Scott** introduce nondeterministic finite automata.
- **1965 · Juris Hartmanis and Richard Stearns** found computational complexity theory.
- **1971 · Stephen Cook** proves that satisfiability is NP-complete.
- **1972 · Richard Karp** shows 21 problems are NP-complete.
- **1998 · Sanjeev Arora and colleagues** publish the PCP theorem.
- **2015 · László Babai** announces a quasipolynomial algorithm for graph isomorphism.

# What you will be able to do

At the end of this path you will know theoretical computer science the way a strong undergraduate course expects. You will be able to:

- **Reason about computability:** Turing machines, the halting problem and reductions.
- **Use automata and grammars:** regular and context-free languages and their limits.
- **Classify problems:** P, NP, NP-completeness and reductions between problems.
- **Explain randomness and proof:** randomised algorithms, probabilistic proofs and learning theory.
- **Follow modern research:** major results and the barriers to proving P ≠ NP.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Theoretical computer scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why computation has limits.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, computer-science

Begin with an essay on why complexity matters, the official statement of the P versus NP problem, a broad modern book and a history of the ideas behind the computer.

## Why Philosophers Should Care About Computational Complexity
- id: td1 · type: read · creator: Scott Aaronson · year: 2011 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/1108.1791

### Introduction
An essay arguing that the time a computation needs, not just whether it is possible, sheds light on knowledge, proof and the mind.

### Quiz
**Multiple choice.** What does Aaronson argue matters, beyond whether a computation is possible?
- The time it needs ✓
- Its colour
- Its author

**Multiple choice.** Which readers is Aaronson's essay addressed to?
- Philosophers ✓
- Chefs
- Pilots

**Multiple choice.** Who wrote “Why Philosophers Should Care About Computational Complexity”?
- Scott Aaronson ✓
- Avi Wigderson
- Martin Davis

**Multiple choice.** Which year was Aaronson's essay on complexity for philosophers released?
- 2011 ✓
- 2000
- 2019

## The P versus NP problem
- id: td2 · type: read · creator: Stephen Cook, Clay Mathematics Institute · year: 2000 · length: about 2 hours
- access: free | free online
- link: https://www.claymath.org/wp-content/uploads/2022/06/pvsnp.pdf

### Introduction
The official description of one of the Millennium Prize Problems: is every problem whose answer can be checked quickly also quickly solvable?

### Quiz
**Multiple choice.** What does the P versus NP problem ask about problems whose answers can be checked quickly?
- Whether they can also be solved quickly ✓
- Whether they are written in English
- Whether they are old

**Multiple choice.** Which institute offers a prize for solving it?
- Clay Mathematics Institute ✓
- Nobel Foundation
- Royal Society

**Multiple choice.** Who wrote the official Clay description of the problem?
- Stephen Cook ✓
- Richard Karp
- Alan Turing

**Multiple choice.** Which year was the Clay problem description published?
- 2000 ✓
- 1971
- 2011

## The Nature of Computation
- id: td3 · type: read · creator: Cristopher Moore and Stephan Mertens · year: 2011 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A long, lively book on complexity, from NP-completeness to randomness, phase transitions and quantum computing, linking theory to physics.

### Quiz
**Multiple choice.** Which science do Moore and Mertens link complexity theory to?
- Physics ✓
- Botany
- Law

**Multiple choice.** Which kind of transition in hard problems does “The Nature of Computation” discuss?
- Phase transitions ✓
- Political transitions
- Bus transitions

**Multiple choice.** Who wrote “The Nature of Computation” with Cristopher Moore?
- Stephan Mertens ✓
- Scott Aaronson
- Sanjeev Arora

**Multiple choice.** Which year was “The Nature of Computation” published?
- 2011 ✓
- 2009
- 2000

## The Universal Computer: The Road from Leibniz to Turing
- id: td4 · type: read · creator: Martin Davis · year: 2000 · length: about 9 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of the logicians, from Leibniz and Boole to Gödel and Turing, whose ideas led to the general-purpose computer.

### Quiz
**Multiple choice.** Which thinker begins the road in Davis's “The Universal Computer”?
- Leibniz ✓
- Newton
- Darwin

**Multiple choice.** Whose work ends the road in the book?
- Turing's ✓
- Einstein's
- Edison's

**Multiple choice.** Who wrote “The Universal Computer”?
- Martin Davis ✓
- Charles Petzold
- Lance Fortnow

**Multiple choice.** Which year was “The Universal Computer” first published?
- 2000 ✓
- 2011
- 1936

---

# Stage 2: What Can Be Computed
level: Explorer
intent: Turing machines and undecidability.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, computability-theory

This stage reads Turing's and Church's founding papers, Post's correspondence problem and Rice's theorem on program properties.

## On computable numbers, with an application to the Entscheidungsproblem
- id: td5 · type: read · creator: Alan Turing · year: 1936 · length: about 6 hours
- access: free | free online

### Introduction
Turing defines the machine now named after him, shows a universal machine can imitate any other and proves that some questions no machine can decide.

### Quiz
**Multiple choice.** What did Turing show a universal machine can do?
- Imitate any other machine ✓
- Fly
- Guess every answer

**Multiple choice.** Which German word names the decision problem in the paper's title?
- Entscheidungsproblem ✓
- Zeitgeist
- Wanderlust

**Multiple choice.** What did Turing prove about some questions?
- No machine can decide them ✓
- They are all easy
- They are all false

**Multiple choice.** Which year did Turing publish “On computable numbers”?
- 1936 ✓
- 1946
- 1953

## An unsolvable problem of elementary number theory
- id: td6 · type: read · creator: Alonzo Church, with free explainers · year: 1936 · length: about 3 hours
- access: free | free explainers online

### Introduction
Using his lambda calculus, Church independently showed there is no general method to decide every mathematical question.

### Quiz
**Multiple choice.** Which formal system did Church use in his unsolvability paper?
- The lambda calculus ✓
- Roman numerals
- Musical notation

**Multiple choice.** Did Church and Turing reach their results together?
- No, independently ✓
- Yes, as co-authors
- They never published

**Multiple choice.** What thesis now carries Church's and Turing's names?
- The Church–Turing thesis ✓
- The Church–Gödel law
- The Turing–Post rule

**Multiple choice.** Which year did Church publish his unsolvable problem?
- 1936 ✓
- 1931
- 1956

## A variant of a recursively unsolvable problem
- id: td7 · type: read · creator: Emil Post · year: 1946 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Post introduces a puzzle about matching strings on dominoes that no algorithm can solve in general, now a standard tool for proofs.

### Quiz
**Multiple choice.** What objects are matched in Post's correspondence problem?
- Strings on dominoes ✓
- Coloured socks
- Phone numbers

**Multiple choice.** Can any algorithm solve Post's problem in general?
- No ✓
- Yes, quickly
- Yes, with a calculator

**Multiple choice.** Who wrote “A variant of a recursively unsolvable problem”?
- Emil Post ✓
- Henry Rice
- Alonzo Church

**Multiple choice.** Which year did Post publish his correspondence problem?
- 1946 ✓
- 1936
- 1953

## Classes of recursively enumerable sets and their decision problems
- id: td8 · type: read · creator: Henry Rice · year: 1953 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Rice proves that any non-trivial question about what a program computes cannot be decided in general.

### Quiz
**Multiple choice.** What kind of question about programs did Rice show is undecidable?
- Any non-trivial question about what they compute ✓
- Only questions about their length
- Only questions in French

**Multiple choice.** What is Rice's result now called?
- Rice's theorem ✓
- Rice's paradox
- Rice's constant

**Multiple choice.** Why does Rice's theorem matter for software tools?
- Perfect bug-finders are impossible in general ✓
- It makes programs faster
- It sets prices

**Multiple choice.** Which year did Rice publish his decision problems paper?
- 1953 ✓
- 1946
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that the halting problem is undecidable.
2. Use a reduction to show another problem is undecidable.
3. Explain what the Church–Turing thesis claims and why it is not a theorem.

---

# Stage 3: Automata and Languages
level: Reader
intent: Machines with limited memory.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, automata-theory

This stage covers finite automata, Chomsky's hierarchy of grammars, a classic textbook and a free course on automata.

## Finite automata and their decision problems
- id: td9 · type: read · creator: Michael Rabin and Dana Scott · year: 1959 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Introduces nondeterministic finite automata and shows they recognise exactly the same languages as deterministic ones.

### Quiz
**Multiple choice.** Which kind of automata did Rabin and Scott introduce?
- Nondeterministic finite automata ✓
- Steam automata
- Clockwork dolls

**Multiple choice.** Do nondeterministic finite automata recognise more languages than deterministic ones?
- No, exactly the same ✓
- Yes, many more
- They recognise none

**Multiple choice.** Which prize did Rabin and Scott later win for this work?
- The Turing Award ✓
- The Nobel Prize in Literature
- An Oscar

**Multiple choice.** Which year did Rabin and Scott publish on finite automata?
- 1959 ✓
- 1956
- 1965

## Three models for the description of language
- id: td10 · type: read · creator: Noam Chomsky · year: 1956 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Chomsky compares finite-state, phrase-structure and transformational models, laying the groundwork for the Chomsky hierarchy of grammars.

### Quiz
**Multiple choice.** Which hierarchy grew from Chomsky's “Three models”?
- The Chomsky hierarchy of grammars ✓
- The food chain
- The army ranks

**Multiple choice.** Which simplest model does Chomsky compare first?
- Finite-state ✓
- Quantum
- Neural network

**Multiple choice.** Which field besides linguistics adopted Chomsky's grammars?
- Computer science ✓
- Geology
- Cooking

**Multiple choice.** Which year did Chomsky publish “Three models for the description of language”?
- 1956 ✓
- 1959
- 1971

## Introduction to Automata Theory, Languages, and Computation
- id: td11 · type: read · creator: John Hopcroft and Jeffrey Ullman · year: 1979 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic textbook, known as the Cinderella book, on automata, grammars, Turing machines and undecidability.

### Quiz
**Multiple choice.** What nickname does the Hopcroft and Ullman textbook have?
- The Cinderella book ✓
- The Dragon book
- The Red book

**Multiple choice.** Which machines appear near the end of the Hopcroft and Ullman textbook?
- Turing machines ✓
- Washing machines
- Time machines

**Multiple choice.** Who wrote the classic automata textbook with Jeffrey Ullman?
- John Hopcroft ✓
- Michael Rabin
- Noam Chomsky

**Multiple choice.** Which year was “Introduction to Automata Theory, Languages, and Computation” first published?
- 1979 ✓
- 1959
- 2000

## Automata Theory
- id: td12 · type: course · creator: Jeffrey Ullman, Stanford University · length: about 30 hours
- access: free | free online

### Introduction
A free online course on finite automata, regular expressions, context-free grammars, Turing machines and intractable problems.

### Quiz
**Multiple choice.** Who teaches Stanford's free Automata Theory course?
- Jeffrey Ullman ✓
- Michael Sipser
- Scott Aaronson

**Multiple choice.** Which pattern notation does the Stanford automata course cover?
- Regular expressions ✓
- Musical scales
- Knitting patterns

**Multiple choice.** Which university offers Ullman's Automata Theory course?
- Stanford University ✓
- Oxford University
- IIT Kanpur

**Multiple choice.** Which grammars does Ullman's course cover?
- Context-free grammars ✓
- School grammars only
- No grammars

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Convert a nondeterministic automaton into a deterministic one.
2. Use the pumping lemma to show a language is not regular.
3. Explain where context-free grammars are used in compilers.

---

# Stage 4: P, NP and Hard Problems
level: Connoisseur
intent: Measuring difficulty.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, computational-complexity

This stage reads the paper that founded complexity theory, Cook's and Karp's papers on NP-completeness and the classic guide to intractable problems.

## On the computational complexity of algorithms
- id: td13 · type: read · creator: Juris Hartmanis and Richard Stearns · year: 1965 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Defines complexity classes by the time a Turing machine needs and proves that more time lets machines solve more problems.

### Quiz
**Multiple choice.** What did Hartmanis and Stearns use to define complexity classes?
- The time a Turing machine needs ✓
- The cost of a computer
- The size of a screen

**Multiple choice.** What does more time let machines do, by their hierarchy theorem?
- Solve more problems ✓
- Solve fewer problems
- Run cooler

**Multiple choice.** Which prize did Hartmanis and Stearns share for this work?
- The Turing Award ✓
- The Fields Medal
- The Booker Prize

**Multiple choice.** Which year did Hartmanis and Stearns publish on computational complexity?
- 1965 ✓
- 1971
- 1959

## The complexity of theorem-proving procedures
- id: td14 · type: read · creator: Stephen Cook · year: 1971 · length: about 3 hours
- access: free | free online

### Introduction
Cook shows that the satisfiability problem for logical formulas is as hard as any problem in NP, the first NP-completeness result.

### Quiz
**Multiple choice.** Which problem did Cook show is NP-complete?
- Satisfiability of logical formulas ✓
- Sorting numbers
- Adding fractions

**Multiple choice.** What was Cook's result the first of?
- NP-completeness results ✓
- Moon landings
- Computer viruses

**Multiple choice.** Which Soviet mathematician found a similar result independently?
- Leonid Levin ✓
- Andrei Kolmogorov alone
- Lev Pontryagin

**Multiple choice.** Which year did Cook publish “The complexity of theorem-proving procedures”?
- 1971 ✓
- 1972
- 1965

## Reducibility among combinatorial problems
- id: td15 · type: read · creator: Richard Karp · year: 1972 · length: about 3 hours
- access: free | free online

### Introduction
Karp shows that 21 well-known problems, including the travelling salesman and graph colouring, are all NP-complete.

### Quiz
**Multiple choice.** How many problems did Karp show to be NP-complete in his 1972 paper?
- 21 ✓
- 2
- 210

**Multiple choice.** Which route-finding problem is among Karp's examples?
- The travelling salesman problem ✓
- The bridge of Königsberg
- The shortest path problem

**Multiple choice.** Which technique links Karp's problems together?
- Reductions ✓
- Guessing
- Voting

**Multiple choice.** Which year did Karp publish “Reducibility among combinatorial problems”?
- 1972 ✓
- 1971
- 1979

## Computers and Intractability: A Guide to the Theory of NP-Completeness
- id: td16 · type: read · creator: Michael Garey and David Johnson · year: 1979 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic guide explaining NP-completeness, with a famous catalogue of over 300 hard problems.

### Quiz
**Multiple choice.** What does Garey and Johnson's guide contain a famous catalogue of?
- Hard problems ✓
- Recipes
- Stamps

**Multiple choice.** Roughly how many problems are in Garey and Johnson's catalogue?
- Over 300 ✓
- Ten
- One million

**Multiple choice.** Who wrote “Computers and Intractability” with Michael Garey?
- David Johnson ✓
- Richard Karp
- Stephen Cook

**Multiple choice.** Which year was “Computers and Intractability” published?
- 1979 ✓
- 1972
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that a problem of your choice is NP-complete by reduction.
2. Explain what would change in the world if P equalled NP.
3. Explain why NP-complete problems are still solved in practice.

---

# Stage 5: Randomness, Proofs and Learning
level: Specialist
intent: New kinds of computation.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, algorithms

This stage covers a randomised test for primes, the PCP theorem, a mathematical theory of learning and a free graduate textbook.

## A fast Monte-Carlo test for primality
- id: td17 · type: read · creator: Robert Solovay and Volker Strassen · year: 1977 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A randomised test that can tell whether a large number is prime with tiny error, showing the power of coin flips in algorithms.

### Quiz
**Multiple choice.** What does the Solovay–Strassen test decide?
- Whether a number is prime ✓
- Whether a graph is planar
- Whether a program halts

**Multiple choice.** What does the test use to gain speed?
- Random choices ✓
- Very large tables
- Human guesses

**Multiple choice.** Who devised the fast Monte-Carlo primality test with Volker Strassen?
- Robert Solovay ✓
- Michael Rabin
- Leslie Valiant

**Multiple choice.** Which year did Solovay and Strassen publish their primality test?
- 1977 ✓
- 1984
- 1959

## Proof verification and the hardness of approximation problems
- id: td18 · type: read · creator: Sanjeev Arora, Carsten Lund, Rajeev Motwani, Madhu Sudan and Mario Szegedy · year: 1998 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Proves the PCP theorem: any proof can be rewritten so a checker reading only a few random bits catches errors, which shows many problems are hard even to approximate.

### Quiz
**Multiple choice.** How many bits must a checker read under the PCP theorem?
- Only a few random bits ✓
- Every bit
- None

**Multiple choice.** What does the PCP theorem show many problems are hard to do?
- Approximate ✓
- Print
- Store

**Multiple choice.** Who is the first author of the PCP proof verification paper?
- Sanjeev Arora ✓
- Robert Solovay
- László Babai

**Multiple choice.** Which year was the journal version of the PCP theorem paper published?
- 1998 ✓
- 1992
- 2009

## A theory of the learnable
- id: td19 · type: read · creator: Leslie Valiant · year: 1984 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Valiant defines probably approximately correct (PAC) learning, a mathematical account of when a machine can learn from examples.

### Quiz
**Multiple choice.** Which kind of learning did Valiant define in “A theory of the learnable”?
- Probably approximately correct (PAC) learning ✓
- Learning by heart
- Learning to swim

**Multiple choice.** What does a machine learn from in Valiant's theory?
- Examples ✓
- Dreams
- Music only

**Multiple choice.** Who wrote “A theory of the learnable”?
- Leslie Valiant ✓
- Sanjeev Arora
- Stephen Cook

**Multiple choice.** Which year did Valiant publish his theory of learning?
- 1984 ✓
- 1977
- 1998

## Computational Complexity: A Modern Approach
- id: td20 · type: read · creator: Sanjeev Arora and Boaz Barak · year: 2009 · length: about 80 hours
- access: free-and-paid | a free draft is available online

### Introduction
A graduate textbook covering complexity classes, randomness, interactive proofs, the PCP theorem, circuit lower bounds and quantum computation.

### Quiz
**Multiple choice.** Which kind of proofs, involving a prover and a verifier talking, does Arora and Barak's textbook cover?
- Interactive proofs ✓
- Mathematical poems
- Courtroom proofs

**Multiple choice.** What can readers find online for Arora and Barak's textbook?
- A free draft ✓
- A film version
- A board game

**Multiple choice.** Who co-wrote “Computational Complexity: A Modern Approach” with Sanjeev Arora?
- Boaz Barak ✓
- Leslie Valiant
- Michael Garey

**Multiple choice.** Which year was Arora and Barak's textbook published?
- 2009 ✓
- 1998
- 2019

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how a randomised algorithm can be useful even if it may err.
2. Explain the PCP theorem to a non-specialist.
3. Explain what it means for a concept class to be PAC-learnable.

---

# Stage 6: Frontiers
level: Expert
intent: New results and barriers.
gate: Score 70% or more across this stage's quizzes.
covers: theoretical-computer-science, computational-complexity

The final stage covers a breakthrough on graph isomorphism, a barrier to proving P ≠ NP, a free survey of the whole field and current research.

## Graph isomorphism in quasipolynomial time
- id: td21 · type: read · creator: László Babai · year: 2015 · length: about 6 hours
- access: free | free online (arXiv)
- link: https://arxiv.org/abs/1512.03547

### Introduction
Babai gives a much faster algorithm to test whether two networks are the same up to relabelling, a problem long thought to sit between easy and hard.

### Quiz
**Multiple choice.** What does the graph isomorphism problem ask about two networks?
- Whether they are the same up to relabelling ✓
- Which is larger
- Which is older

**Multiple choice.** How fast is Babai's algorithm?
- Quasipolynomial time ✓
- Constant time
- Exponential time only

**Multiple choice.** Who wrote “Graph isomorphism in quasipolynomial time”?
- László Babai ✓
- Avi Wigderson
- Alexander Razborov

**Multiple choice.** Which year did Babai post his graph isomorphism paper?
- 2015 ✓
- 2019
- 1998

## Natural proofs
- id: td22 · type: read · creator: Alexander Razborov and Steven Rudich · year: 1994 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Shows that a broad family of proof methods cannot separate P from NP if secure cryptography exists, a famous barrier.

### Quiz
**Multiple choice.** What do Razborov and Rudich show “natural” proof methods cannot do, if secure cryptography exists?
- Separate P from NP ✓
- Prove anything
- Use logic

**Multiple choice.** What is their result often called?
- A barrier ✓
- A bridge
- A shortcut

**Multiple choice.** Who wrote “Natural proofs” with Steven Rudich?
- Alexander Razborov ✓
- László Babai
- Boaz Barak

**Multiple choice.** Which year was “Natural proofs” first presented?
- 1994 ✓
- 2015
- 1971

## Mathematics and Computation
- id: td23 · type: read · creator: Avi Wigderson · year: 2019 · length: about 60 hours
- access: free-and-paid | a free draft is available online

### Introduction
A survey by an Abel Prize winner of the whole field, from P versus NP to randomness, cryptography and links with other sciences.

### Quiz
**Multiple choice.** Which prize did Avi Wigderson, author of “Mathematics and Computation”, win in 2021?
- The Abel Prize ✓
- The Nobel Prize in Physics
- The Pulitzer Prize

**Multiple choice.** What can readers find online for Wigderson's book?
- A free draft ✓
- An audio drama
- A video game

**Multiple choice.** What does “Mathematics and Computation” survey?
- The whole field of complexity theory ✓
- Only cooking
- Only geography

**Multiple choice.** Which year was “Mathematics and Computation” published?
- 2019 ✓
- 2011
- 2009

## Reading current research
- id: td24 · type: read · creator: Electronic Colloquium on Computational Complexity (ECCC), arXiv cs.CC and STOC and FOCS proceedings · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the main theorem, the model of computation and the key idea of the proof.

### Quiz
**Multiple choice.** What should you note about a complexity paper besides its main theorem?
- The model of computation and the key proof idea ✓
- Only the font
- Only the page count

**Multiple choice.** Which arXiv section covers computational complexity?
- cs.CC ✓
- q-bio
- astro-ph

**Multiple choice.** Which conferences are named here for theory papers?
- STOC and FOCS ✓
- Cannes and Venice
- Glastonbury and Coachella

**Multiple choice.** What is the ECCC?
- A free archive of complexity papers ✓
- A football league
- A bank

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why proving P ≠ NP is so hard, using one known barrier.
2. Explain why graph isomorphism is thought not to be NP-complete.
3. Summarise a recent theory paper for a programmer.

---

# Final mastery check

Finishing all six stages makes you a capable student of theoretical computer science. To earn the **Ascent Mastery: Theoretical computer science** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Write ten careful proofs on undecidability, automata and NP-completeness.
3. **Reduction challenge.** Show three new problems are NP-complete with clear reductions.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't a computer check every program for bugs?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Algorithms | Stage 4 | The Algorithms path | Free + paid |
| Logic | Stage 2 | The Logic path | Free + paid |
| Cryptography | Stage 5 | The Cryptography path | Free + paid |

# Bridges to other subjects

- **Mathematics:** proof and logic.
- **Philosophy:** mind and knowledge.
- **Linguistics:** formal grammars.
- **Physics:** quantum computation.
- **Security:** hardness and cryptography.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by theoretical computer scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
