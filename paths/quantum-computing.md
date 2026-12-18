---
path: Quantum computing
status: draft
version: 1
drafted: 2026-11-26
template: natural-sciences
---

# Quantum computing

Computers that use superposition and entanglement: qubits and gates, the founding ideas, Shor's and Grover's algorithms, the competing hardware, quantum error correction, and an honest look at hype, cryptography and what these machines can really do. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free interactive essay, a free online course, the original papers and free company and university reports cover the core. You need school algebra and some comfort with matrices; the linear algebra path helps. A laptop with free simulators is all you need.

# About quantum computing

Quantum computing uses the rules of quantum mechanics to process information in ways ordinary computers cannot. For some problems, such as simulating molecules or factoring large numbers, a large reliable quantum computer could be dramatically faster.

This path starts with friendly introductions and a free course, reads the founding papers by Feynman and Deutsch, learns the key algorithms, compares ion, superconducting and photonic hardware, studies how errors are corrected, and ends with the gap between claims and reality, the threat to encryption and current research.

**Trivia**
- Richard Feynman proposed in 1981 that only a quantum machine could efficiently simulate quantum physics.
- Shor's algorithm could break the RSA encryption used across the internet, if a large enough error-corrected quantum computer is built.
- The no-cloning theorem says an unknown quantum state cannot be copied, which is why quantum error correction needed new ideas.
- Several claims that quantum computers beat supercomputers were later matched by better classical methods.

### Timeline
- **1981 · Richard Feynman** proposes quantum computers to simulate physics.
- **1982 · Wootters and Zurek** prove that quantum states cannot be cloned.
- **1985 · David Deutsch** describes a universal quantum computer.
- **1993 · Bennett and colleagues** propose quantum teleportation.
- **1994 · Peter Shor** finds a quantum algorithm for factoring.
- **1995 · Cirac and Zoller** propose quantum computing with trapped ions.
- **1996 · Lov Grover** finds a quantum search algorithm.
- **1999 · Nakamura, Pashkin and Tsai** control a superconducting qubit.
- **2019 · Google** claims quantum supremacy with its Sycamore chip.
- **2024 · Google** shows error correction improving as codes grow.

# What you will be able to do

At the end of this path you will know quantum computing the way a strong undergraduate course expects. You will be able to:

- **Work with qubits:** states, gates, circuits and measurement.
- **Explain the key ideas:** superposition, entanglement, no-cloning and teleportation.
- **Understand the algorithms:** Deutsch–Jozsa, Grover, Shor and simulation.
- **Compare hardware:** trapped ions, superconducting circuits and photons.
- **Judge claims:** error correction, advantage, cryptography and hype.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Quantum information scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What is a qubit?
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, quantum-mechanics

Begin with an interactive essay that helps you remember what you read, a witty book, a gentle introduction and a free course.

## Quantum Country
- id: qn1 · type: read · creator: Andy Matuschak and Michael Nielsen · year: 2019 · length: about 6 hours
- access: free | free online
- link: https://quantum.country/

### Introduction
An essay on quantum computing with built-in review questions that return over the following weeks so you remember it.

### Quiz
**Multiple choice.** What is built into the Quantum Country essay?
- Review questions that return over weeks ✓
- Video games
- Adverts

**Multiple choice.** What is the aim of that design?
- To help you remember ✓
- To sell a product
- To confuse readers

**Multiple choice.** Who wrote it?
- Matuschak and Nielsen ✓
- Shor and Grover
- Cirac and Zoller

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only in print

## Quantum Computing Since Democritus
- id: qn2 · type: read · creator: Scott Aaronson · year: 2013 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A witty tour from ancient atoms through logic and complexity to quantum computing, based on the author's lectures.

### Quiz
**Multiple choice.** Whose ancient idea is in the title of Aaronson's book?
- Democritus's ✓
- Plato's
- Euclid's

**Multiple choice.** What is the book based on?
- The author's lectures ✓
- A film
- A novel

**Multiple choice.** Which field does it connect to quantum computing?
- Complexity theory ✓
- Botany
- Fashion

**Multiple choice.** Which year goes with the book?
- 2013 ✓
- 2019
- 1985

## Quantum Computing for Everyone
- id: qn3 · type: read · creator: Chris Bernhardt · year: 2019 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A gentle introduction that uses only basic algebra to explain qubits, entanglement, gates and the main algorithms.

### Quiz
**Multiple choice.** Which mathematics does Bernhardt's book need?
- Only basic algebra ✓
- Advanced topology
- None at all

**Multiple choice.** Which idea does it explain?
- Entanglement ✓
- Photosynthesis
- Inflation

**Multiple choice.** Who is it written for?
- Everyone ✓
- Only professors
- Only children

**Multiple choice.** Which year goes with “Quantum Computing for Everyone”?
- 2019 ✓
- 2013
- 2007

## Introduction to Quantum Computing for Everyone
- id: qn4 · type: course · creator: University of Chicago on edX · length: about 30 hours
- access: free-and-paid | free to audit

### Introduction
A course that teaches qubits, gates and simple algorithms with visual tools and no advanced physics.

### Quiz
**Multiple choice.** Which university made this edX quantum course?
- The University of Chicago ✓
- Oxford
- Delft

**Multiple choice.** Does it need advanced physics?
- No ✓
- Yes
- Only for week one

**Multiple choice.** Which topic does it cover?
- Quantum gates ✓
- Gardening
- Sculpture

**Multiple choice.** Can you audit it for free?
- Yes ✓
- No
- Only in person

---

# Stage 2: Founding Ideas
level: Explorer
intent: Feynman, Deutsch and strange rules.
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, quantum-mechanics

This stage covers Feynman's proposal, Deutsch's universal quantum computer, the no-cloning theorem and quantum teleportation.

## Simulating Physics with Computers
- id: qn5 · type: read · creator: Richard Feynman · year: 1982 · length: about 3 hours
- access: free | free online

### Introduction
Feynman argued that ordinary computers struggle to simulate quantum systems, so we should build computers that are quantum themselves.

### Quiz
**Multiple choice.** What did Feynman argue ordinary computers struggle to simulate?
- Quantum systems ✓
- Weather only
- Traffic

**Multiple choice.** What should we build instead?
- Quantum computers ✓
- Bigger calculators
- Steam engines

**Multiple choice.** Is the paper free?
- Yes ✓
- No
- Only for members

**Multiple choice.** Which year goes with Feynman's paper?
- 1982 ✓
- 1985
- 1994

## Quantum theory, the Church–Turing principle and the universal quantum computer
- id: qn6 · type: read · creator: David Deutsch · year: 1985 · length: about 4 hours
- access: free | free online
- link: https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf

### Introduction
Deutsch defined a universal quantum computer and gave the first example of a task it does faster than any classical one.

### Quiz
**Multiple choice.** What did Deutsch define in 1985?
- A universal quantum computer ✓
- The internet
- The transistor

**Multiple choice.** What first example did he give?
- A task done faster than any classical computer ✓
- A video game
- A new particle

**Multiple choice.** Which principle is in the title?
- The Church–Turing principle ✓
- The uncertainty principle
- The Peter principle

**Multiple choice.** Which year goes with Deutsch's paper?
- 1985 ✓
- 1982
- 1993

## A single quantum cannot be cloned
- id: qn7 · type: read · creator: William Wootters and Wojciech Zurek · year: 1982 · length: about 2 hours
- access: free | free online

### Introduction
A one-page proof that no machine can copy an unknown quantum state, with deep consequences for security and error correction.

### Quiz
**Multiple choice.** What can no machine do, by Wootters and Zurek's proof?
- Copy an unknown quantum state ✓
- Measure anything
- Add numbers

**Multiple choice.** How long is the paper?
- About one page ✓
- Three hundred pages
- A whole book

**Multiple choice.** Which area does the result affect?
- Error correction and security ✓
- Cooking
- Sport

**Multiple choice.** Which year goes with the no-cloning paper?
- 1982 ✓
- 1985
- 1999

## Teleporting an unknown quantum state via dual classical and EPR channels
- id: qn8 · type: read · creator: Charles Bennett and colleagues · year: 1993 · length: about 3 hours
- access: free | free online

### Introduction
Using entanglement plus two ordinary bits, a quantum state can be moved to a distant place, destroying the original.

### Quiz
**Multiple choice.** What does quantum teleportation use besides entanglement?
- Two ordinary bits ✓
- A rocket
- A mirror

**Multiple choice.** What happens to the original state?
- It is destroyed ✓
- It stays unchanged
- It is copied

**Multiple choice.** Can teleportation send matter instantly?
- No, only a quantum state ✓
- Yes, people too
- Only cats

**Multiple choice.** Which year goes with the teleportation paper?
- 1993 ✓
- 1982
- 1996

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write the state of two qubits in superposition and in entanglement.
2. Explain why the no-cloning theorem matters for copying data.
3. Step through the teleportation circuit gate by gate.

---

# Stage 3: Quantum Algorithms
level: Reader
intent: Where the speed-ups are.
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, algorithms

This stage covers Shor's factoring algorithm, Grover's search, a careful textbook for computer scientists and a catalogue of known algorithms.

## Algorithms for quantum computation: discrete logarithms and factoring
- id: qn9 · type: read · creator: Peter Shor · year: 1994 · length: about 4 hours
- access: free | free online

### Introduction
Shor showed a quantum computer could factor large numbers quickly by finding periods with a quantum Fourier transform.

### Quiz
**Multiple choice.** Which problem did Shor's 1994 algorithm solve quickly?
- Factoring large numbers ✓
- Sorting lists
- Drawing maps

**Multiple choice.** Which tool finds the period?
- The quantum Fourier transform ✓
- A ruler
- A spreadsheet

**Multiple choice.** Which encryption is threatened?
- RSA ✓
- A padlock
- Morse code

**Multiple choice.** Which year goes with Shor's paper?
- 1994 ✓
- 1996
- 1985

## A fast quantum mechanical algorithm for database search
- id: qn10 · type: read · creator: Lov Grover · year: 1996 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/quant-ph/9605043

### Introduction
Grover's algorithm finds a marked item among N in about √N steps instead of N.

### Quiz
**Multiple choice.** About how many steps does Grover's search take for N items?
- About √N ✓
- About N²
- Exactly 1

**Multiple choice.** What kind of speed-up is it?
- Quadratic ✓
- Exponential
- None

**Multiple choice.** What does it search for?
- A marked item ✓
- A lost phone
- A planet

**Multiple choice.** Which year goes with Grover's paper?
- 1996 ✓
- 1994
- 2007

## Quantum Computer Science: An Introduction
- id: qn11 · type: read · creator: N. David Mermin · year: 2007 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A short, precise textbook for computer scientists that avoids unnecessary physics.

### Quiz
**Multiple choice.** Who is Mermin's textbook written for?
- Computer scientists ✓
- Chefs
- Historians

**Multiple choice.** What does it avoid?
- Unnecessary physics ✓
- All mathematics
- Algorithms

**Multiple choice.** How is it often described?
- Short and precise ✓
- Long and vague
- A comic

**Multiple choice.** Which year goes with Mermin's textbook?
- 2007 ✓
- 2013
- 1996

## Quantum Algorithm Zoo
- id: qn12 · type: read · creator: Stephen Jordan · length: about 3 hours
- access: free | free online
- link: https://quantumalgorithmzoo.org/

### Introduction
A continually updated catalogue of known quantum algorithms and the speed-ups they offer.

### Quiz
**Multiple choice.** What does the Quantum Algorithm Zoo catalogue?
- Known quantum algorithms ✓
- Animals
- Recipes

**Multiple choice.** What does it record for each algorithm?
- The speed-up offered ✓
- Its colour
- Its price

**Multiple choice.** Is it updated?
- Yes, continually ✓
- No, never
- Once a century

**Multiple choice.** Is “Quantum Algorithm Zoo” free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run Grover's algorithm on a free simulator with four items.
2. Explain why Shor's algorithm threatens RSA.
3. Explain why quantum speed-ups exist only for some problems.

---

# Stage 4: Building the Hardware
level: Connoisseur
intent: Ions, circuits and light.
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, condensed-matter-physics

This stage covers trapped ions, superconducting qubits, the checklist for a working quantum computer and photonic quantum computing.

## Quantum Computations with Cold Trapped Ions
- id: qn13 · type: read · creator: Ignacio Cirac and Peter Zoller · year: 1995 · length: about 3 hours
- access: free | free online

### Introduction
Cirac and Zoller showed how ions held by electric fields and controlled with lasers could carry out quantum gates.

### Quiz
**Multiple choice.** What did Cirac and Zoller propose using as qubits?
- Trapped ions ✓
- Grains of sand
- Water drops

**Multiple choice.** What controls the ions?
- Lasers ✓
- Magnets on a fridge
- Sound

**Multiple choice.** What holds the ions in place?
- Electric fields ✓
- Glue
- Strings

**Multiple choice.** Which year goes with their paper?
- 1995 ✓
- 1999
- 2001

## Coherent control of macroscopic quantum states in a single-Cooper-pair box
- id: qn14 · type: read · creator: Yasunobu Nakamura, Yuri Pashkin and Jaw-Shen Tsai · year: 1999 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/cond-mat/9904003

### Introduction
The first control of a superconducting circuit as a qubit, the approach later used by Google and IBM.

### Quiz
**Multiple choice.** What kind of qubit did Nakamura, Pashkin and Tsai control first?
- A superconducting circuit ✓
- A trapped ion
- A photon

**Multiple choice.** Which companies later used this approach?
- Google and IBM ✓
- No one
- Bakeries

**Multiple choice.** What did the circuit store?
- A Cooper pair state ✓
- Rainwater
- Music

**Multiple choice.** Which year goes with the paper?
- 1999 ✓
- 1995
- 2019

## The Physical Implementation of Quantum Computation
- id: qn15 · type: read · creator: David DiVincenzo · year: 2000 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/quant-ph/0002077

### Introduction
A short checklist of what any working quantum computer needs, from scalable qubits to long coherence and reliable measurement.

### Quiz
**Multiple choice.** What does DiVincenzo's paper provide?
- A checklist for a working quantum computer ✓
- A recipe
- A history of computers

**Multiple choice.** Which need is on the list?
- Long coherence times ✓
- Bright colours
- Low price only

**Multiple choice.** Must qubits be measurable?
- Yes ✓
- No
- Only on weekends

**Multiple choice.** Which year goes with DiVincenzo's paper?
- 2000 ✓
- 2001
- 1995

## A scheme for efficient quantum computation with linear optics
- id: qn16 · type: read · creator: Emanuel Knill, Raymond Laflamme and Gerard Milburn · year: 2001 · length: about 3 hours
- access: free | free online

### Introduction
The authors showed that photons, beam splitters and detectors could in principle make a full quantum computer.

### Quiz
**Multiple choice.** What did Knill, Laflamme and Milburn show photons could make?
- A full quantum computer ✓
- A light bulb only
- Nothing useful

**Multiple choice.** Which optical part is used?
- Beam splitters ✓
- Lenses for reading
- Mirrors on cars

**Multiple choice.** What carries the qubits?
- Photons ✓
- Ions
- Electrons in wires

**Multiple choice.** Which year goes with “A scheme for efficient quantum computation with linear optics”?
- 2001 ✓
- 2000
- 1993

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare trapped-ion and superconducting qubits in a table.
2. Check one real machine against DiVincenzo's criteria.
3. Explain why qubits must be kept so cold or isolated.

---

# Stage 5: Fighting Errors
level: Specialist
intent: Making fragile qubits reliable.
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, coding-theory

This stage covers the first quantum error-correcting codes, the surface code, the 2019 supremacy claim and the 2024 below-threshold result.

## Error Correcting Codes in Quantum Theory
- id: qn17 · type: read · creator: Andrew Steane · year: 1996 · length: about 3 hours
- access: free | free online
- link: https://users.physics.ox.ac.uk/~Steane/qec/Steane_PRL95.pdf

### Introduction
Steane showed how to protect quantum information with codes that detect errors without destroying the state.

### Quiz
**Multiple choice.** What do Steane's codes avoid destroying?
- The quantum state ✓
- The computer
- The code itself

**Multiple choice.** What do they detect?
- Errors ✓
- Viruses on laptops
- Earthquakes

**Multiple choice.** Which problem did they help solve?
- Fragile quantum information ✓
- Slow internet
- Noisy neighbours

**Multiple choice.** Which year goes with Steane's paper?
- 1996 ✓
- 2012
- 1982

## Surface codes: Towards practical large-scale quantum computation
- id: qn18 · type: read · creator: Austin Fowler and colleagues · year: 2012 · length: about 5 hours
- access: free | free online
- link: https://arxiv.org/abs/1208.0928

### Introduction
A guide to the surface code, which spreads one logical qubit over a grid of physical qubits and tolerates fairly high error rates.

### Quiz
**Multiple choice.** How does the surface code spread one logical qubit?
- Over a grid of physical qubits ✓
- Over the internet
- Across many countries

**Multiple choice.** What error rates can it tolerate?
- Fairly high ones ✓
- Only zero
- None

**Multiple choice.** What is the paper's aim?
- Practical large-scale quantum computing ✓
- Faster printers
- Better phones

**Multiple choice.** Which year goes with the surface codes guide?
- 2012 ✓
- 1996
- 2024

## Quantum supremacy using a programmable superconducting processor
- id: qn19 · type: read · creator: Google AI Quantum and collaborators · year: 2019 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1038/s41586-019-1666-5

### Introduction
Google reported its 53-qubit Sycamore chip did a sampling task in minutes that it estimated would take a supercomputer 10,000 years.

### Quiz
**Multiple choice.** What was Google's chip in the 2019 supremacy paper called?
- Sycamore ✓
- Willow
- Eagle

**Multiple choice.** How long did Google estimate a supercomputer would need?
- 10,000 years ✓
- Ten seconds
- One day

**Multiple choice.** What kind of task was it?
- A sampling task ✓
- Factoring RSA
- Weather forecasting

**Multiple choice.** Which year goes with the supremacy paper?
- 2019 ✓
- 2024
- 2012

## Quantum error correction below the surface code threshold
- id: qn20 · type: read · creator: Google Quantum AI and collaborators · year: 2024 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2408.13687

### Introduction
Using its Willow chip, Google showed logical errors fall as the surface code grows, a key step toward reliable machines.

### Quiz
**Multiple choice.** What happened to logical errors as Google's surface code grew in 2024?
- They fell ✓
- They rose
- They stayed the same

**Multiple choice.** Which chip was used?
- Willow ✓
- Sycamore
- Pentium

**Multiple choice.** Why does this matter?
- It is a key step to reliable machines ✓
- It ends research
- It proves computers are useless

**Multiple choice.** Which year goes with the below-threshold paper?
- 2024 ✓
- 2019
- 2012

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the three-qubit bit-flip code.
2. Explain what a threshold means for error correction.
3. Explain why one logical qubit needs many physical qubits.

---

# Stage 6: Hype, Security and the Future
level: Expert
intent: What quantum computers can really do.
gate: Score 70% or more across this stage's quizzes.
covers: quantum-information, cryptography

The final stage covers the NISQ era, the resources needed to break RSA, a classical answer to a supremacy claim and current research.

## Quantum Computing in the NISQ era and beyond
- id: qn21 · type: read · creator: John Preskill · year: 2018 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1801.00862

### Introduction
Preskill named the era of noisy intermediate-scale quantum machines and set out what they might and might not do.

### Quiz
**Multiple choice.** What does Preskill's term NISQ stand for?
- Noisy intermediate-scale quantum ✓
- New international science quarterly
- Nearly ideal stable qubits

**Multiple choice.** What does he set out?
- What noisy machines might and might not do ✓
- A cookbook
- A travel guide

**Multiple choice.** How would you describe the tone of Preskill's NISQ paper?
- Measured and careful ✓
- Wildly excited
- Angry

**Multiple choice.** Which year goes with Preskill's paper?
- 2018 ✓
- 2019
- 2024

## How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits
- id: qn22 · type: read · creator: Craig Gidney and Martin Ekerå · year: 2019 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/1905.09749

### Introduction
A careful estimate of the machine needed to break today's RSA, far larger than any built so far.

### Quiz
**Multiple choice.** How many noisy qubits did Gidney and Ekerå estimate for RSA-2048?
- About 20 million ✓
- About 50
- About 1,000

**Multiple choice.** How long would the factoring take?
- About 8 hours ✓
- A million years
- One second

**Multiple choice.** How do today's machines compare?
- They are far smaller ✓
- They are larger
- They are the same

**Multiple choice.** Which year goes with the estimate?
- 2019 ✓
- 2018
- 1994

## Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits
- id: qn23 · type: read · creator: Edwin Pednault and colleagues, IBM · year: 2019 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1910.09534

### Introduction
IBM argued that a supercomputer using its disks could do Google's task in days, not millennia, showing how such claims are tested.

### Quiz
**Multiple choice.** How long did IBM estimate a supercomputer would take for Google's task?
- Days ✓
- 10,000 years
- One second

**Multiple choice.** What did IBM's method use?
- Secondary storage such as disks ✓
- A larger chip
- Pen and paper

**Multiple choice.** What does the episode show?
- How quantum claims are tested ✓
- That computers are useless
- Nothing

**Multiple choice.** Which year goes with IBM's response?
- 2019 ✓
- 2024
- 2018

## Reading current research
- id: qn24 · type: read · creator: arXiv quant-ph and the journal Quantum · length: about 10 hours
- access: free-and-paid | many papers are free

### Introduction
Choose a question from this path and read a recent paper, noting the hardware, the error rates and the classical comparison.

### Quiz
**Multiple choice.** Which arXiv section covers quantum computing?
- quant-ph ✓
- astro-ph
- cs.CL

**Multiple choice.** What should you note in a hardware paper?
- The error rates ✓
- The font
- The page count only

**Multiple choice.** Is the journal Quantum free to read?
- Yes ✓
- No
- Only in print

**Multiple choice.** Why check the classical comparison?
- To judge if the speed-up is real ✓
- For fun only
- It is not important

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why encryption experts are moving to post-quantum methods now.
2. Assess a recent news story about quantum advantage.
3. Summarise a recent quantum computing paper for a general reader.

---

# Final mastery check

Finishing all six stages makes you a capable student of quantum computing. To earn the **Ascent Mastery: Quantum computing** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Circuit set.** Build and run ten circuits on a free simulator, including teleportation and Grover's search.
3. **Hardware report.** Compare two real quantum machines using published error rates.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Will quantum computers replace laptops?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Quantum physics | Stage 2 | The Quantum physics path | Free + paid |
| Linear algebra | Stage 1 | The Linear algebra path | Free + paid |
| Cryptography | Stage 6 | The Cryptography path | Free + paid |

# Bridges to other subjects

- **Chemistry:** molecular simulation.
- **Security:** post-quantum encryption.
- **Physics:** entanglement.
- **Computer science:** complexity.
- **Engineering:** cryogenics and control.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by quantum information scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
