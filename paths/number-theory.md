---
path: Number Theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Number Theory

The study of whole numbers: divisibility and modular arithmetic, the mystery of the primes, equations in integers from Pell to Fermat, number theory at work in codes and check digits, and the people and open problems that drive the field. About 150 to 180 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free textbook, problem sites, video explainers and the online encyclopedia of sequences cover the core. You need school algebra and comfort with proofs (the Discrete mathematics path helps). Experimenting with numbers by hand and in code is part of every stage.

# About number theory

Number theory studies the integers and their properties, especially prime numbers. Once called the “queen of mathematics” for its purity, it now secures the internet.

This path starts with stories of primes and Fermat's Last Theorem, teaches divisibility, congruences and classic results, explores the distribution of primes and famous open problems, studies equations in integers, applies number theory to cryptography and everyday codes, and ends with the people of number theory and current research.

**Trivia**
- The largest known prime, found in 2024, has more than 41 million digits.
- Pierre de Fermat wrote in a margin in 1637 that he had a proof “which this margin is too small to contain”; it took until 1995 to prove.
- When Hardy called 1729 a dull taxi number, Ramanujan replied it was the smallest number expressible as a sum of two cubes in two different ways.
- In 2013 Yitang Zhang proved there are infinitely many pairs of primes less than 70 million apart.

### Timeline
- **c. 300 BCE · Euclid** proves there are infinitely many primes.
- **c. 250 · Diophantus** writes *Arithmetica*.
- **628 · Brahmagupta** studies Pell's equation.
- **1637 · Pierre de Fermat** writes his famous margin note.
- **1801 · Carl Friedrich Gauss** publishes *Disquisitiones Arithmeticae*.
- **1859 · Bernhard Riemann** links the primes to the zeta function.
- **1896 · Hadamard and de la Vallée Poussin** prove the prime number theorem.
- **1913 · Srinivasa Ramanujan** writes to G. H. Hardy.
- **1995 · Andrew Wiles** publishes his proof of Fermat's Last Theorem.
- **2013 · Yitang Zhang** proves bounded gaps between primes.

# What you will be able to do

At the end of this path you will know number theory the way a strong first university course expects. You will be able to:

- **Work with divisibility:** gcd, the Euclidean algorithm and unique factorisation.
- **Use modular arithmetic:** congruences, Fermat's little theorem and the Chinese remainder theorem.
- **Explain the primes:** the prime number theorem, famous conjectures and how primes are found.
- **Solve equations in integers:** linear Diophantine equations, Pell's equation and quadratic residues.
- **Apply number theory:** cryptography, primality tests and check digits.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and mathematics educators from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: The magic of whole numbers.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, mathematics

Begin with the story of the primes, a visual look at the zeta function, the hunt for Fermat's proof, and problems to solve with code.

## The Music of the Primes
- id: nt1 · type: read · creator: Marcus du Sautoy · year: 2003 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of the Riemann hypothesis and the mathematicians who tried to find the pattern in the primes.

### Quiz
**Multiple choice.** Which famous problem does the book follow?
- The Riemann hypothesis ✓
- The four colour theorem
- Nothing

**Multiple choice.** What are mathematicians searching for?
- A pattern in the primes ✓
- A treasure map
- A new planet

**Multiple choice.** Who wrote it?
- Marcus du Sautoy ✓
- Simon Singh
- Robert Kanigel

**Multiple choice.** When was it published?
- 2003 ✓
- 1859
- 2013

## Visualizing the Riemann zeta function
- id: nt2 · type: watch · creator: Grant Sanderson, 3Blue1Brown · year: 2016 · length: about 30 minutes
- access: free | free online
- link: https://www.3blue1brown.com/lessons/zeta

### Introduction
An animated look at the zeta function and analytic continuation, the heart of the Riemann hypothesis.

### Quiz
**Multiple choice.** Which function does the video visualise?
- The Riemann zeta function ✓
- The sine function
- None

**Multiple choice.** Which idea does it explain?
- Analytic continuation ✓
- Photosynthesis
- Nothing

**Multiple choice.** Who made it?
- Grant Sanderson ✓
- Marcus du Sautoy
- Andrew Wiles

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for members

## Fermat's Last Theorem
- id: nt3 · type: read · creator: Simon Singh · year: 1997 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
The 358-year quest to prove that xⁿ + yⁿ = zⁿ has no whole-number solutions for n greater than 2.

### Quiz
**Multiple choice.** What does Fermat's Last Theorem say?
- xⁿ + yⁿ = zⁿ has no whole-number solutions for n > 2 ✓
- All numbers are prime
- Nothing

**Multiple choice.** How long did the quest last?
- 358 years ✓
- 3 years
- 3,000 years

**Multiple choice.** Who wrote the book?
- Simon Singh ✓
- Marcus du Sautoy
- William Stein

**Multiple choice.** When was “Fermat's Last Theorem” published?
- 1997 ✓
- 1637
- 1995

## Project Euler
- id: nt4 · type: course · creator: Project Euler · length: ongoing
- access: free | free online
- link: https://projecteuler.net/

### Introduction
Hundreds of mathematical programming problems, many about number theory, to solve with clever maths and code.

### Quiz
**Multiple choice.** What does Project Euler offer?
- Mathematical programming problems ✓
- Recipes
- Films

**Multiple choice.** What do you use to solve them?
- Maths and code ✓
- Luck
- Nothing

**Multiple choice.** Which area do many problems involve?
- Number theory ✓
- Poetry
- Geography

**Multiple choice.** Is “Project Euler” free?
- Yes ✓
- No
- Only for students

---

# Stage 2: Divisibility and Congruences
level: Explorer
intent: The basic toolkit.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, discrete-mathematics

This stage covers a free textbook, the Euclidean algorithm, modular arithmetic and Fermat's little theorem, and the great classic.

## Elementary Number Theory: Primes, Congruences, and Secrets
- id: nt5 · type: read · creator: William Stein · year: 2009 · length: about 30 hours
- access: free | free online
- link: https://www.wstein.org/ent/

### Introduction
A free textbook combining number theory with computation in SageMath and applications to cryptography.

### Quiz
**Multiple choice.** Which software does the book use?
- SageMath ✓
- Photoshop
- Excel

**Multiple choice.** Which application does it cover?
- Cryptography ✓
- Gardening
- Nothing

**Multiple choice.** Who wrote “Elementary Number Theory: Primes, Congruences, and Secrets”?
- William Stein ✓
- G. H. Hardy
- Simon Singh

**Multiple choice.** Is “Elementary Number Theory: Primes, Congruences, and Secrets” free?
- Yes ✓
- No
- Only in print

## The Euclidean algorithm
- id: nt6 · type: read · creator: Free explainers and Stein, chapter 1 · year: c. 300 BCE · length: about 3 hours
- access: free | free online
- link: https://wstein.org/ent/

### Introduction
Repeatedly dividing and taking remainders finds the greatest common divisor fast, one of the oldest algorithms still used.

### Quiz
**Multiple choice.** What does the Euclidean algorithm find?
- The greatest common divisor ✓
- The largest prime
- Square roots

**Multiple choice.** How does it work?
- Repeated division with remainders ✓
- Guessing
- Adding only

**Multiple choice.** How old is it?
- Over 2,000 years ✓
- Ten years
- A century

**Multiple choice.** Are the explainers free?
- Yes ✓
- No
- Only for teachers

## Modular arithmetic and Fermat's little theorem
- id: nt7 · type: read · creator: Stein, chapter 2, and free explainers · year: 1640 · length: about 5 hours
- access: free | free online
- link: https://wstein.org/ent/

### Introduction
Clock arithmetic: if p is prime, aᵖ leaves the same remainder as a when divided by p, a fact at the heart of primality tests.

### Quiz
**Multiple choice.** What is modular arithmetic like?
- Clock arithmetic ✓
- Ordinary fractions
- Geometry

**Multiple choice.** What is Fermat's little theorem used in?
- Primality tests ✓
- Weather forecasts
- Nothing

**Multiple choice.** When did Fermat state it?
- 1640 ✓
- 1995
- 300 BCE

**Multiple choice.** Are these resources free?
- Yes ✓
- No
- Only for students

## An Introduction to the Theory of Numbers
- id: nt8 · type: read · creator: G. H. Hardy and E. M. Wright · year: 1938 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic text covering primes, congruences, continued fractions, partitions and much more.

### Quiz
**Multiple choice.** Which topic does the book cover?
- Partitions ✓
- Cooking
- Painting

**Multiple choice.** Who are the authors?
- Hardy and Wright ✓
- Stein and Singh
- du Sautoy and Kanigel

**Multiple choice.** What kind of book is it?
- A classic text ✓
- A comic
- A diary

**Multiple choice.** When was it first published?
- 1938 ✓
- 1801
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Use the Euclidean algorithm to solve a linear equation in integers.
2. Prove Fermat's little theorem for a small prime by hand.
3. Solve a puzzle using the Chinese remainder theorem.

---

# Stage 3: The Primes
level: Reader
intent: Atoms of arithmetic.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, analytic-number-theory

This stage covers how primes are distributed, hunting record primes, twin primes, and the Riemann hypothesis.

## The prime number theorem
- id: nt9 · type: read · creator: Free explainers and university notes · year: 1896 · length: about 3 hours
- access: free | free online

### Introduction
The number of primes up to n is roughly n divided by its natural logarithm, so primes thin out slowly.

### Quiz
**Multiple choice.** How many primes are there up to n, roughly?
- n divided by log n ✓
- n squared
- Exactly half

**Multiple choice.** What happens to primes as numbers grow?
- They thin out slowly ✓
- They stop
- They become more common

**Multiple choice.** When was the theorem proved?
- 1896 ✓
- 1637
- 2013

**Multiple choice.** Is “The prime number theorem” free?
- Yes ✓
- No
- Only for professors

## Great Internet Mersenne Prime Search
- id: nt10 · type: course · creator: GIMPS · year: 1996 onwards · length: ongoing
- access: free | free online
- link: https://www.mersenne.org/

### Introduction
Volunteers' computers search for primes of the form 2ᵖ − 1; the project has found every record prime since 1996.

### Quiz
**Multiple choice.** What form do Mersenne primes take?
- 2ᵖ − 1 ✓
- p + 1
- p²

**Multiple choice.** Who does the searching?
- Volunteers' computers ✓
- One supercomputer only
- Nobody

**Multiple choice.** How many digits does the 2024 record prime have?
- More than 41 million ✓
- About 100
- Ten

**Multiple choice.** Is joining free?
- Yes ✓
- No
- Only for mathematicians

## Bounded gaps between primes
- id: nt11 · type: read · creator: Quanta Magazine and free explainers · year: 2013 · length: about 2 hours
- access: free | free online
- link: https://annals.math.princeton.edu/2014/179-3/p07

### Introduction
Yitang Zhang proved infinitely many prime pairs lie within 70 million of each other; collaborators soon cut the bound to 246.

### Quiz
**Multiple choice.** What did Zhang prove?
- Infinitely many primes within a fixed gap ✓
- Riemann's hypothesis
- Fermat's theorem

**Multiple choice.** What was his original gap?
- 70 million ✓
- 2
- 1

**Multiple choice.** To what was the bound later cut?
- 246 ✓
- 0
- 1,000

**Multiple choice.** Is “Bounded gaps between primes” free?
- Yes ✓
- No
- Only for mathematicians

## The Riemann hypothesis
- id: nt12 · type: read · creator: Clay Mathematics Institute · year: 1859 · length: about 2 hours
- access: free | free online
- link: https://www.claymath.org/wp-content/uploads/2022/05/riemann.pdf

### Introduction
A conjecture about the zeros of the zeta function that would sharpen our knowledge of how primes are spread out; it carries a $1 million prize.

### Quiz
**Multiple choice.** What does the Riemann hypothesis concern?
- Zeros of the zeta function ✓
- Triangles
- Fractions

**Multiple choice.** What would it sharpen?
- Knowledge of how primes are spread ✓
- Nothing
- Weather forecasts

**Multiple choice.** What prize does it carry?
- $1 million ✓
- A medal only
- Nothing

**Multiple choice.** When did Riemann state it?
- 1859 ✓
- 1896
- 1995

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Count primes below 10,000 by computer and compare with n/log n.
2. Explain the twin prime conjecture and what Zhang proved.
3. Why would proving the Riemann hypothesis matter?

---

# Stage 4: Equations in Integers
level: Connoisseur
intent: Diophantine problems.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, algebraic-number-theory

This stage covers Pell's equation, quadratic reciprocity, continued fractions, and the proof of Fermat's Last Theorem.

## Pell's equation
- id: nt13 · type: read · creator: Free explainers and the history of Brahmagupta and Bhāskara · year: 628 · length: about 3 hours
- access: free | free online
- link: https://mathshistory.st-andrews.ac.uk/HistTopics/Pell

### Introduction
Equations like x² − 2y² = 1 have infinitely many integer solutions; Indian mathematicians solved them centuries before Europe.

### Quiz
**Multiple choice.** How many solutions does Pell's equation usually have?
- Infinitely many ✓
- None
- Exactly one

**Multiple choice.** Who studied it in 628?
- Brahmagupta ✓
- Fermat
- Wiles

**Multiple choice.** Where was the chakravala method developed?
- India ✓
- France
- Greece

**Multiple choice.** Is “Pell's equation” free?
- Yes ✓
- No
- Only for historians

## Disquisitiones Arithmeticae and quadratic reciprocity
- id: nt14 · type: read · creator: Carl Friedrich Gauss (free Latin original; English translations) · year: 1801 · length: about 4 hours
- access: free-and-paid | original free online
- link: https://archive.org/details/disquisitionesa00gaus

### Introduction
Gauss's masterpiece introduced congruence notation and proved quadratic reciprocity, which he called the “golden theorem”.

### Quiz
**Multiple choice.** What did Gauss call quadratic reciprocity?
- The golden theorem ✓
- The silver rule
- Nothing

**Multiple choice.** Which notation did the book introduce?
- Congruence notation ✓
- Calculus notation
- None

**Multiple choice.** When was “Disquisitiones Arithmeticae and quadratic reciprocity” published?
- 1801 ✓
- 1938
- 1637

**Multiple choice.** Is the Latin original free online?
- Yes ✓
- No
- Only in Germany

## Continued fractions
- id: nt15 · type: read · creator: Free explainers and Stein's textbook · length: about 3 hours
- access: free | free online
- link: https://www.wstein.org/ent/

### Introduction
Writing numbers as nested fractions gives the best rational approximations and solves Pell's equation.

### Quiz
**Multiple choice.** What do continued fractions give?
- Best rational approximations ✓
- Prime numbers
- Nothing

**Multiple choice.** Which equation do they help solve?
- Pell's equation ✓
- E = mc²
- None

**Multiple choice.** What famous number has a simple continued fraction?
- The golden ratio ✓
- Zero
- None

**Multiple choice.** Is “Continued fractions” free?
- Yes ✓
- No
- Only in print

## Andrew Wiles and Fermat's Last Theorem
- id: nt16 · type: read · creator: Abel Prize 2016 materials · year: 1995 · length: about 2 hours
- access: free | free online

### Introduction
Wiles proved a special case of the modularity conjecture linking elliptic curves and modular forms, which implied Fermat's Last Theorem.

### Quiz
**Multiple choice.** What did Wiles prove a case of?
- The modularity conjecture ✓
- The Riemann hypothesis
- Nothing

**Multiple choice.** Which objects did it link?
- Elliptic curves and modular forms ✓
- Triangles and squares
- Primes and colours

**Multiple choice.** Which prize did Wiles win in 2016?
- The Abel Prize ✓
- The Nobel Prize
- An Oscar

**Multiple choice.** Are the materials free?
- Yes ✓
- No
- Only for professors

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find the first few solutions of x² − 2y² = 1.
2. Use quadratic reciprocity to decide if a number is a square modulo a prime.
3. Explain in plain words how Fermat's Last Theorem was finally proved.

---

# Stage 5: Number Theory at Work
level: Specialist
intent: Primes in your pocket.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, cryptography

This stage covers testing primality, cryptography that resists quantum computers, check digits, and pseudo-random numbers.

## PRIMES is in P
- id: nt17 · type: read · creator: Manindra Agrawal, Neeraj Kayal and Nitin Saxena · year: 2002 · length: about 2 hours
- access: free | free online
- link: https://annals.math.princeton.edu/2004/160-2/p12

### Introduction
Three researchers from IIT Kanpur proved whether a number is prime can be decided in polynomial time, a long-open question.

### Quiz
**Multiple choice.** What did the paper prove?
- Primality can be tested in polynomial time ✓
- All numbers are prime
- Nothing

**Multiple choice.** Where were the authors based?
- IIT Kanpur ✓
- MIT
- Cambridge

**Multiple choice.** When was “PRIMES is in P” published?
- 2002 ✓
- 1801
- 2013

**Multiple choice.** Is “PRIMES is in P” free?
- Yes ✓
- No
- Only for members

## Post-quantum cryptography standards
- id: nt18 · type: read · creator: US National Institute of Standards and Technology · year: 2024 · length: about 3 hours
- access: free | free online

### Introduction
Quantum computers could break RSA; new standards use lattice and hash-based maths believed to resist them.

### Quiz
**Multiple choice.** What could quantum computers break?
- RSA ✓
- Nothing
- Calculators

**Multiple choice.** What do new standards use?
- Lattice and hash-based maths ✓
- Nothing
- Old ciphers

**Multiple choice.** Who published the standards?
- NIST ✓
- A tabloid
- FIFA

**Multiple choice.** When?
- 2024 ✓
- 1977
- 2002

## Check digits
- id: nt19 · type: read · creator: Free explainers on ISBN and the Luhn algorithm · length: about 1 hour
- access: free | free online

### Introduction
A final digit computed with modular arithmetic catches most typing errors in book numbers, bank cards and IDs.

### Quiz
**Multiple choice.** What do check digits catch?
- Typing errors ✓
- Thieves
- Nothing

**Multiple choice.** Which arithmetic computes them?
- Modular arithmetic ✓
- Calculus
- Geometry

**Multiple choice.** Where are they used?
- Book numbers and bank cards ✓
- Nowhere
- Only in maths class

**Multiple choice.** Is “Check digits” free?
- Yes ✓
- No
- Only for banks

## Pseudo-random numbers
- id: nt20 · type: read · creator: Free explainers and Stein's textbook · length: about 2 hours
- access: free | free online
- link: https://www.wstein.org/ent/

### Introduction
Computers generate “random” numbers with number-theoretic formulas; good generators matter for simulations and security.

### Quiz
**Multiple choice.** How do computers generate random-looking numbers?
- With number-theoretic formulas ✓
- By rolling dice
- They can't

**Multiple choice.** Where do good generators matter?
- Simulations and security ✓
- Nowhere
- Only games

**Multiple choice.** Are these numbers truly random?
- No, pseudo-random ✓
- Yes
- Only on Sundays

**Multiple choice.** Is “Pseudo-random numbers” free?
- Yes ✓
- No
- Only for programmers

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Implement a primality test and compare speeds.
2. Compute the check digit for an ISBN by hand.
3. Why must encryption change before large quantum computers arrive?

---

# Stage 6: People and Research
level: Expert
intent: Number theorists and open problems.
gate: Score 70% or more across this stage's quizzes.
covers: number-theory, mathematics

The final stage covers Ramanujan's life, Sophie Germain, a giant encyclopedia of sequences, and current research.

## The Man Who Knew Infinity
- id: nt21 · type: read · creator: Robert Kanigel · year: 1991 · length: about 14 hours
- access: paid | buy, or borrow from a library

### Introduction
The life of Srinivasa Ramanujan, the self-taught Indian genius whose letter to Hardy began a famous collaboration.

### Quiz
**Multiple choice.** Whose life does the book tell?
- Srinivasa Ramanujan ✓
- Andrew Wiles
- Gauss

**Multiple choice.** To whom did Ramanujan write in 1913?
- G. H. Hardy ✓
- Einstein
- Newton

**Multiple choice.** How did Ramanujan learn mathematics?
- Largely self-taught ✓
- Only at Cambridge
- Not at all

**Multiple choice.** When was the book published?
- 1991 ✓
- 1913
- 2003

## Sophie Germain
- id: nt22 · type: read · creator: MacTutor History of Mathematics · year: 1776–1831 · length: about 2 hours
- access: free | free online
- link: https://mathshistory.st-andrews.ac.uk/Biographies/Germain/

### Introduction
Barred from universities as a woman, she corresponded under a male name and made major progress on Fermat's Last Theorem.

### Quiz
**Multiple choice.** Under what name did Germain first correspond?
- A male name ✓
- Her own name
- No name

**Multiple choice.** Which problem did she make progress on?
- Fermat's Last Theorem ✓
- The Riemann hypothesis
- None

**Multiple choice.** Why was she barred from universities?
- She was a woman ✓
- She was too young
- She refused

**Multiple choice.** Is the biography free?
- Yes ✓
- No
- Only in France

## The On-Line Encyclopedia of Integer Sequences
- id: nt23 · type: read · creator: OEIS Foundation (founded by Neil Sloane) · year: 1964 onwards · length: ongoing
- access: free | free online
- link: https://oeis.org/

### Introduction
A database of over 350,000 number sequences; type in a few terms to discover what is known about them.

### Quiz
**Multiple choice.** What does the OEIS contain?
- Number sequences ✓
- Recipes
- Maps

**Multiple choice.** Who founded it?
- Neil Sloane ✓
- G. H. Hardy
- William Stein

**Multiple choice.** What can you do with a few terms?
- Find what is known about the sequence ✓
- Nothing
- Buy something

**Multiple choice.** Is “The On-Line Encyclopedia of Integer Sequences” free?
- Yes ✓
- No
- Only for mathematicians

## Reading current research
- id: nt24 · type: read · creator: arXiv (math.NT) and Quanta Magazine · length: ongoing
- access: free | free online

### Introduction
Choose a problem from this path, read a Quanta article about recent progress, then look at the abstract of the paper behind it.

### Quiz
**Multiple choice.** Where are number theory preprints posted?
- arXiv math.NT ✓
- A cookbook
- A sports site

**Multiple choice.** What should you read first?
- A Quanta article ✓
- Nothing
- Only the bibliography

**Multiple choice.** What should you look at next?
- The paper's abstract ✓
- The authors' photos
- Nothing

**Multiple choice.** Are these free?
- Yes ✓
- No
- Only for professors

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Look up a sequence you invent in the OEIS and report what you find.
2. What does Ramanujan's story teach about talent and opportunity?
3. Which open problem in number theory would you most like solved?

---

# Final mastery check

Finishing all six stages gives you a strong command of number theory. To earn the **Ascent Mastery: Number Theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Ten proofs on divisibility, congruences, primes and Diophantine equations.
3. **Computational project.** Investigate a number theory question by computer and report your findings.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why are prime numbers important for online security?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Discrete mathematics | Stage 5 | The Discrete mathematics path | Free + paid |
| Abstract algebra | Stage 3 | The Abstract algebra path | Free + paid |
| Cybersecurity | Stage 5 | The Cybersecurity path | Free + paid |

# Bridges to other subjects

- **Computer science:** algorithms and cryptography.
- **Algebra:** rings and fields.
- **Analysis:** the zeta function.
- **History:** mathematicians across cultures.
- **Physics:** random matrices and primes.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians and mathematics educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
