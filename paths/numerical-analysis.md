---
path: Numerical analysis
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Numerical analysis

The mathematics of computing answers with finite machines: rounding error and stability, solving equations and huge linear systems, the fast Fourier transform, integrating functions and differential equations, simulating physics, and modern methods for supercomputers and AI. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free online textbook, a full university course, classic papers and official reports cover the core. You need calculus, some linear algebra and basic programming in Python, Julia or MATLAB. A laptop with free software is all you need.

# About numerical analysis

Numerical analysis designs and studies algorithms that compute approximate answers to mathematical problems, and asks how accurate and reliable those answers are. It powers weather forecasts, engineering design, finance, graphics and machine learning.

This path starts with the human computers of history and costly rounding errors, learns how floating-point error and stability work, solves equations and linear systems, studies interpolation, integration and differential equations, simulates physical systems, and ends with supercomputing, low-precision AI and current research.

**Trivia**
- In 1991 a tiny timing error in a Patriot missile battery's clock grew over 100 hours of operation, and it failed to stop an incoming missile.
- The Vancouver Stock Exchange index lost about half its value on paper in 1982–83 because it truncated rather than rounded after each trade.
- The fast Fourier transform turns a calculation of n² steps into about n log n, one of the most important algorithms ever.
- Before electronic computers, a “computer” was a person, often a woman, who did calculations by hand.

### Timeline
- **1690 · Joseph Raphson** publishes the iterative root-finding method now named after Newton and him.
- **1814 · Carl Friedrich Gauss** introduces Gaussian quadrature.
- **1901 · Carl Runge** shows that interpolation with many equally spaced points can fail.
- **1928 · Courant, Friedrichs and Lewy** find a stability condition for simulations.
- **1952 · Hestenes and Stiefel** publish the conjugate gradient method.
- **1957 · Alder and Wainwright** run early molecular dynamics simulations.
- **1963 · James Wilkinson** explains rounding errors with backward analysis.
- **1965 · Cooley and Tukey** publish the fast Fourier transform.
- **1985 · IEEE 754** standardises floating-point arithmetic.
- **1992 · LAPACK** is released as a standard linear algebra library.

# What you will be able to do

At the end of this path you will know numerical analysis the way a strong undergraduate course expects. You will be able to:

- **Analyse error:** floating point, conditioning and stability.
- **Solve equations:** root finding and large linear systems.
- **Approximate functions:** interpolation, quadrature and Fourier methods.
- **Solve differential equations numerically:** including stiff and partial differential equations.
- **Compute responsibly at scale:** libraries, benchmarks, mixed precision and randomised methods.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Numerical analysts from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: When computers get it wrong.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, scientific-computing

Begin with the history of human computers, a deadly rounding error, a free modern textbook and a full university course.

## When Computers Were Human
- id: nx1 · type: read · creator: David Alan Grier · year: 2005 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
The history of the people, many of them women, who computed tables, orbits and wartime calculations by hand.

### Quiz
**Multiple choice.** Who were the computers in this history?
- People calculating by hand ✓
- Electronic machines
- Robots

**Multiple choice.** What did they compute?
- Tables and orbits ✓
- Football scores
- Nothing

**Multiple choice.** Who were many of them?
- Women ✓
- Kings
- Children

**Multiple choice.** Who wrote it?
- David Alan Grier ✓
- Nicholas Higham
- James Wilkinson

## The Patriot missile failure
- id: nx2 · type: read · creator: US General Accounting Office report and free explainers · year: 1991 · length: about 2 hours
- access: free | free online

### Introduction
A small rounding error in the system clock grew over 100 hours of operation until the battery missed an incoming missile.

### Quiz
**Multiple choice.** What grew over time?
- A rounding error in the clock ✓
- The battery's size
- The crew

**Multiple choice.** How long had the system been running?
- About 100 hours ✓
- Five minutes
- Ten years

**Multiple choice.** What was the result?
- An incoming missile was missed ✓
- Nothing
- A celebration

**Multiple choice.** Which year goes with “The Patriot missile failure”?
- 1991 ✓
- 1985
- 1982

## Fundamentals of Numerical Computation
- id: nx3 · type: read · creator: Tobin Driscoll and Richard Braun · year: 2017 · length: about 50 hours
- access: free-and-paid | a free online edition is available
- link: https://fncbook.com/

### Introduction
A modern textbook with runnable code in Julia, MATLAB and Python for every method.

### Quiz
**Multiple choice.** What does the book provide for every method?
- Runnable code ✓
- A poem
- Nothing

**Multiple choice.** Which language is included?
- Python ✓
- Latin
- COBOL only

**Multiple choice.** Is there a free online edition?
- Yes ✓
- No
- Only in print

**Multiple choice.** Who are the authors?
- Driscoll and Braun ✓
- Hairer and Wanner
- Cooley and Tukey

## Introduction to Numerical Methods (MIT 18.335J)
- id: nx4 · type: course · creator: Steven G. Johnson, MIT OpenCourseWare · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/

### Introduction
Graduate-level lecture notes and problems on floating point, linear algebra, iterative methods and stability.

### Quiz
**Multiple choice.** Which topic does the course cover?
- Floating point ✓
- Gardening
- Opera

**Multiple choice.** What level is it?
- Graduate ✓
- Primary school
- Popular science

**Multiple choice.** Who teaches it?
- Steven G. Johnson ✓
- David Alan Grier
- James Wilkinson

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for MIT students

---

# Stage 2: Error and Stability
level: Explorer
intent: Trusting a computed answer.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, computer-architecture

This stage covers the standard book on accuracy, an index ruined by truncation, losing digits by subtraction and backward error analysis.

## Accuracy and Stability of Numerical Algorithms
- id: nx5 · type: read · creator: Nicholas Higham · year: 1996 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard reference on how rounding errors arise and spread in algorithms, and how to bound them.

### Quiz
**Multiple choice.** What does the book study?
- How rounding errors spread ✓
- How to cook
- How to paint

**Multiple choice.** What kind of book is it?
- A standard reference ✓
- A novel
- A travel guide

**Multiple choice.** Who wrote “Accuracy and Stability of Numerical Algorithms”?
- Nicholas Higham ✓
- David Alan Grier
- Lloyd Trefethen

**Multiple choice.** Which year goes with “Accuracy and Stability of Numerical Algorithms”?
- 1996 ✓
- 1963
- 2017

## The Vancouver Stock Exchange index
- id: nx6 · type: read · creator: Free accounts and explainers · year: 1982 · length: about 1 hour
- access: free | free online

### Introduction
A new index was truncated after every trade instead of rounded, so it drifted to about half its true value.

### Quiz
**Multiple choice.** What was done after every trade?
- Truncation ✓
- Rounding
- Nothing

**Multiple choice.** How far did the index drift?
- To about half its true value ✓
- To double
- Not at all

**Multiple choice.** What is the lesson?
- Small errors can accumulate ✓
- Indexes are always right
- Nothing

**Multiple choice.** Which year goes with “The Vancouver Stock Exchange index”?
- 1982 ✓
- 1991
- 1985

## Catastrophic cancellation
- id: nx7 · type: read · creator: Free university notes and explainers · length: about 2 hours
- access: free | free online

### Introduction
Subtracting two nearly equal numbers wipes out correct digits, and rearranging a formula can avoid it.

### Quiz
**Multiple choice.** What wipes out correct digits?
- Subtracting nearly equal numbers ✓
- Adding small numbers
- Multiplying by one

**Multiple choice.** How can it often be avoided?
- By rearranging the formula ✓
- By buying a faster computer
- It cannot

**Multiple choice.** Which formula is a classic example?
- The quadratic formula ✓
- E = mc²
- Pythagoras

**Multiple choice.** Are the notes free?
- Yes ✓
- No
- Only for members

## Backward error analysis
- id: nx8 · type: read · creator: James Wilkinson, with free summaries · year: 1963 · length: about 3 hours
- access: free | free online

### Introduction
Wilkinson showed that a computed answer is often the exact answer to a slightly changed problem, a powerful way to judge algorithms.

### Quiz
**Multiple choice.** What is a computed answer often the exact answer to?
- A slightly changed problem ✓
- No problem
- A different subject

**Multiple choice.** Who developed the idea?
- James Wilkinson ✓
- Nicholas Higham
- Carl Runge

**Multiple choice.** What does it help judge?
- Algorithms ✓
- Paintings
- Football

**Multiple choice.** Which year goes with “Backward error analysis”?
- 1963 ✓
- 1952
- 1996

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Show how 0.1 is stored inexactly in binary floating point.
2. Rewrite a formula to avoid catastrophic cancellation.
3. Explain the difference between a badly conditioned problem and an unstable algorithm.

---

# Stage 3: Equations and Linear Systems
level: Reader
intent: Solving at scale.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, linear-algebra

This stage covers Newton's method, conjugate gradients, the standard linear algebra library and the fast Fourier transform.

## Newton's method and bisection
- id: nx9 · type: read · creator: Free university notes and explainers · year: 1690 · length: about 3 hours
- access: free | free online
- link: https://www.cs.princeton.edu/courses/archive/fall12/cos323/notes/cos323_f12_lecture02_rootfinding.pdf

### Introduction
Two ways to find roots: bisection always works slowly, while Newton's method is fast near a root but can fail.

### Quiz
**Multiple choice.** Which method always works, slowly?
- Bisection ✓
- Newton's method
- Guessing

**Multiple choice.** When is Newton's method fast?
- Near a root ✓
- Far from a root
- Never

**Multiple choice.** What can Newton's method do?
- Fail ✓
- Never fail
- Make coffee

**Multiple choice.** Which year goes with “Newton's method and bisection”?
- 1690 ✓
- 1814
- 1952

## The conjugate gradient method
- id: nx10 · type: read · creator: Magnus Hestenes and Eduard Stiefel, with free notes · year: 1952 · length: about 3 hours
- access: free | free online
- link: https://nvlpubs.nist.gov/nistpubs/jres/049/6/V49.N06.A08.pdf

### Introduction
An iterative method for huge symmetric systems that improves an answer step by step without storing a full matrix.

### Quiz
**Multiple choice.** What kind of systems does it solve?
- Huge symmetric systems ✓
- Only tiny ones
- Political systems

**Multiple choice.** How does it work?
- Step by step ✓
- In one magic step
- By guessing

**Multiple choice.** What does it avoid storing?
- A full matrix ✓
- Any numbers
- The answer

**Multiple choice.** Which year goes with “The conjugate gradient method”?
- 1952 ✓
- 1965
- 1963

## LAPACK
- id: nx11 · type: read · creator: LAPACK project, with free documentation · year: 1992 · length: about 3 hours
- access: free | free online
- link: https://www.netlib.org/lapack/lug/

### Introduction
The standard library for solving linear systems and eigenvalue problems, used underneath NumPy, R and MATLAB.

### Quiz
**Multiple choice.** What does LAPACK solve?
- Linear systems and eigenvalue problems ✓
- Crosswords
- Chess

**Multiple choice.** Which tools use it underneath?
- NumPy, R and MATLAB ✓
- Word processors only
- None

**Multiple choice.** Is “LAPACK” free?
- Yes ✓
- No
- Only for governments

**Multiple choice.** Which year goes with “LAPACK”?
- 1992 ✓
- 1985
- 1965

## The fast Fourier transform
- id: nx12 · type: read · creator: James Cooley and John Tukey, with free explainers · year: 1965 · length: about 3 hours
- access: free | free online

### Introduction
An algorithm that computes a Fourier transform in about n log n steps instead of n², used in audio, images and science.

### Quiz
**Multiple choice.** How many steps does the FFT take?
- About n log n ✓
- About n³
- Exactly one

**Multiple choice.** Where is it used?
- Audio and images ✓
- Only banking
- Nowhere

**Multiple choice.** Who published it?
- Cooley and Tukey ✓
- Hestenes and Stiefel
- Courant and Lewy

**Multiple choice.** Which year goes with “The fast Fourier transform”?
- 1965 ✓
- 1952
- 1992

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare bisection and Newton's method on the same equation.
2. Explain why we rarely compute a matrix inverse to solve a system.
3. Explain how the FFT gets its speed.

---

# Stage 4: Functions and Differential Equations
level: Connoisseur
intent: Approximating change.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, differential-equations

This stage covers a warning about interpolation, Gauss's integration rule, the standard book on solving ODEs and stiff equations.

## Runge's phenomenon
- id: nx13 · type: read · creator: Carl Runge, with free explainers · year: 1901 · length: about 2 hours
- access: free | free online
- link: https://blogs.mathworks.com/cleve/2018/12/10/explore-runges-polynomial-interpolation-phenomenon/

### Introduction
Fitting a polynomial through many equally spaced points can swing wildly at the ends; better points fix it.

### Quiz
**Multiple choice.** Where do the swings appear?
- At the ends ✓
- In the middle only
- Nowhere

**Multiple choice.** What causes the problem?
- Many equally spaced points ✓
- Too few colours
- Nothing

**Multiple choice.** What fixes it?
- Better choices of points ✓
- More equally spaced points
- Nothing

**Multiple choice.** Which year goes with “Runge's phenomenon”?
- 1901 ✓
- 1814
- 1928

## Gaussian quadrature
- id: nx14 · type: read · creator: Carl Friedrich Gauss, with free notes · year: 1814 · length: about 2 hours
- access: free | free online
- link: https://web.stanford.edu/class/math114/lecture_notes/gauss_quadrature.pdf

### Introduction
Choosing both the points and the weights cleverly lets a few samples integrate polynomials exactly.

### Quiz
**Multiple choice.** What is chosen cleverly?
- Points and weights ✓
- Colours
- Fonts

**Multiple choice.** What can a few samples integrate exactly?
- Polynomials ✓
- All functions
- Nothing

**Multiple choice.** Who introduced it?
- Carl Friedrich Gauss ✓
- Carl Runge
- James Cooley

**Multiple choice.** Which year goes with “Gaussian quadrature”?
- 1814 ✓
- 1901
- 1690

## Solving Ordinary Differential Equations I
- id: nx15 · type: read · creator: Ernst Hairer, Syvert Nørsett and Gerhard Wanner · year: 1987 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard reference on Runge–Kutta and multistep methods for ordinary differential equations.

### Quiz
**Multiple choice.** Which methods does it cover?
- Runge–Kutta and multistep ✓
- Knitting
- Gardening

**Multiple choice.** What equations does it solve?
- Ordinary differential equations ✓
- Tax equations
- None

**Multiple choice.** Who wrote “Solving Ordinary Differential Equations I”?
- Hairer, Nørsett and Wanner ✓
- Cooley and Tukey
- Driscoll and Braun

**Multiple choice.** Which year goes with “Solving Ordinary Differential Equations I”?
- 1987 ✓
- 1996
- 1952

## Stiff equations
- id: nx16 · type: read · creator: Charles Curtiss and Joseph Hirschfelder, with free explainers · year: 1952 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC1063538

### Introduction
Problems mixing very fast and very slow change force simple methods to take tiny steps, so implicit methods are used.

### Quiz
**Multiple choice.** What do stiff problems mix?
- Very fast and very slow change ✓
- Hot and cold food
- Nothing

**Multiple choice.** What do simple methods have to take?
- Tiny steps ✓
- Huge steps
- No steps

**Multiple choice.** Which methods help?
- Implicit methods ✓
- Random methods
- None

**Multiple choice.** Which year goes with “Stiff equations”?
- 1952 ✓
- 1987
- 1928

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare the error of the trapezium rule and Simpson's rule.
2. Explain why stiff problems need implicit methods.
3. Choose a step size for an ODE solver and justify it.

---

# Stage 5: Simulating the World
level: Specialist
intent: From equations to models.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, scientific-computing

This stage covers a key stability condition, the finite element method, early molecular simulation and a famous practical handbook.

## The Courant–Friedrichs–Lewy condition
- id: nx17 · type: read · creator: Free explainers and university notes · year: 1928 · length: about 2 hours
- access: free | free online
- link: https://eudml.org/doc/159283

### Introduction
A simulation's time step must be small enough that information does not jump more than one grid cell per step.

### Quiz
**Multiple choice.** What must be small enough?
- The time step ✓
- The computer
- The screen

**Multiple choice.** What must not jump more than one cell?
- Information ✓
- The user
- Colour

**Multiple choice.** Who are the three authors?
- Courant, Friedrichs and Lewy ✓
- Cooley, Tukey and Gauss
- Hairer, Nørsett and Wanner

**Multiple choice.** Which year goes with “The Courant–Friedrichs–Lewy condition”?
- 1928 ✓
- 1952
- 1965

## The Finite Element Method
- id: nx18 · type: read · creator: Olgierd Zienkiewicz and colleagues · year: 1967 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic text on splitting complex shapes into small elements to simulate stress, heat and flow.

### Quiz
**Multiple choice.** What are complex shapes split into?
- Small elements ✓
- Colours
- Letters

**Multiple choice.** What can be simulated?
- Stress, heat and flow ✓
- Elections
- Music

**Multiple choice.** Who led the classic text?
- Olgierd Zienkiewicz ✓
- William Press
- Nicholas Higham

**Multiple choice.** Which year goes with “The Finite Element Method”?
- 1967 ✓
- 1928
- 1986

## Early molecular dynamics
- id: nx19 · type: read · creator: Berni Alder and Thomas Wainwright, with free histories · year: 1957 · length: about 2 hours
- access: free | free online

### Introduction
Computers followed hundreds of colliding particles step by step, showing how solids and liquids behave.

### Quiz
**Multiple choice.** What did the computers follow?
- Colliding particles ✓
- Stock prices
- Birds

**Multiple choice.** How were they followed?
- Step by step ✓
- In one jump
- Not at all

**Multiple choice.** What did the simulations show?
- How solids and liquids behave ✓
- Election results
- Nothing

**Multiple choice.** Which year goes with “Early molecular dynamics”?
- 1957 ✓
- 1967
- 1928

## Numerical Recipes
- id: nx20 · type: read · creator: William Press, Saul Teukolsky, William Vetterling and Brian Flannery · year: 1986 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A famous practical handbook of algorithms with explanations and code, used by scientists for decades.

### Quiz
**Multiple choice.** What does the handbook contain?
- Algorithms with code ✓
- Recipes for cakes
- Poems

**Multiple choice.** Who used it for decades?
- Scientists ✓
- Chefs
- Nobody

**Multiple choice.** What kind of book is “Numerical Recipes”?
- A practical handbook ✓
- A novel
- A dictionary

**Multiple choice.** Which year goes with “Numerical Recipes”?
- 1986 ✓
- 1967
- 1996

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the CFL condition with a wave simulation.
2. Describe the steps of a finite element analysis.
3. Explain why simulation results need checking against experiment.

---

# Stage 6: Modern Computing and Research
level: Expert
intent: Numbers at scale.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, parallel-computing

The final stage covers the supercomputer benchmark, low-precision arithmetic for AI, randomised algorithms and current research.

## The TOP500 list and the LINPACK benchmark
- id: nx21 · type: read · creator: TOP500 project · year: 1993 · length: about 2 hours
- access: free | free online
- link: https://top500.org/

### Introduction
A twice-yearly ranking of supercomputers by how fast they solve a huge dense linear system.

### Quiz
**Multiple choice.** How are supercomputers ranked?
- By solving a huge linear system ✓
- By size of building
- By price

**Multiple choice.** How often is the list published?
- Twice a year ✓
- Every decade
- Once only

**Multiple choice.** What is the benchmark called?
- LINPACK ✓
- FIFA
- IEEE

**Multiple choice.** Which year goes with “The TOP500 list and the LINPACK benchmark”?
- 1993 ✓
- 1992
- 1986

## Low precision for machine learning
- id: nx22 · type: read · creator: Free explainers and research summaries · year: 2018 · length: about 2 hours
- access: free | free online

### Introduction
Formats such as bfloat16 use fewer bits per number, trading accuracy for speed in training neural networks.

### Quiz
**Multiple choice.** What do the formats use fewer of?
- Bits per number ✓
- Computers
- Colours

**Multiple choice.** What do they trade accuracy for?
- Speed ✓
- Beauty
- Nothing

**Multiple choice.** Which format is named?
- bfloat16 ✓
- JPEG
- MP3

**Multiple choice.** Where are they used?
- Training neural networks ✓
- Baking
- Shipping

## Finding Structure with Randomness
- id: nx23 · type: read · creator: Nathan Halko, Per-Gunnar Martinsson and Joel Tropp · year: 2011 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/0909.4061

### Introduction
Random sampling can find the main structure of a huge matrix quickly, with provable accuracy.

### Quiz
**Multiple choice.** What can random sampling find quickly?
- The main structure of a huge matrix ✓
- Lost keys
- Nothing

**Multiple choice.** Is the accuracy provable?
- Yes ✓
- No
- Only by luck

**Multiple choice.** Who wrote “Finding Structure with Randomness”?
- Halko, Martinsson and Tropp ✓
- Press and Teukolsky
- Alder and Wainwright

**Multiple choice.** Which year goes with “Finding Structure with Randomness”?
- 2011 ✓
- 2018
- 1993

## Reading current research
- id: nx24 · type: read · creator: *SIAM Journal on Numerical Analysis* and arXiv math.NA · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the error bounds, the test problems and whether code is shared.

### Quiz
**Multiple choice.** What should you note in a numerical paper?
- Error bounds, test problems and code ✓
- Only the title
- Nothing

**Multiple choice.** Which journal is named here?
- *SIAM Journal on Numerical Analysis* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Where are preprints posted?
- arXiv math.NA ✓
- A cookbook
- Nowhere

**Multiple choice.** Are preprints free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why AI hardware favours low precision.
2. Explain how randomness can make an algorithm both fast and reliable.
3. Summarise a recent numerical analysis paper for an engineer.

---

# Final mastery check

Finishing all six stages makes you a capable student of numerical analysis. To earn the **Ascent Mastery: Numerical analysis** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Code it.** Implement and test three methods, measuring their error and speed.
3. **Simulation project.** Simulate a physical system and check convergence as the step shrinks.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't computers store 0.1 exactly?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Linear algebra | Stage 3 | The Linear algebra path | Free + paid |
| Differential equations | Stage 4 | The Differential equations path | Free + paid |
| Computer architecture | Stage 2 | The Computer architecture path | Free + paid |

# Bridges to other subjects

- **Engineering:** simulation.
- **Physics:** computational models.
- **Machine learning:** optimisation.
- **Finance:** pricing models.
- **Climate:** forecasting.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by numerical analysts from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
