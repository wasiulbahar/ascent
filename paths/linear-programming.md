---
path: Linear programming
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Linear programming

The mathematics of making the best plan under limits: modelling with linear constraints, the simplex method, duality and its prices, the long hunt for fast algorithms, giant models broken into pieces, and the solvers that plan airlines, factories and power grids today. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Two free Nobel lectures, a free classic monograph, free courses and many free papers cover the core. You need school algebra and some linear algebra; free solvers in Python, Julia or a spreadsheet are all the software you need.

# About linear programming

Linear programming finds the best value of a linear goal, such as cost or profit, when the choices must satisfy linear limits on resources, time and demand. It grew out of wartime and Soviet planning in the 1930s and 1940s and is now one of the most used tools in applied mathematics.

This path starts with a novel about Soviet planning and friendly introductions, learns the origins and the simplex method, studies duality and the geometry of polyhedra, follows the search for provably fast algorithms, models large real problems, and ends with modern solvers and current research.

**Trivia**
- As a student in 1939, George Dantzig arrived late to class and solved two famous unsolved problems, thinking they were homework.
- Leonid Kantorovich began his work on optimal planning by helping a plywood trust in Leningrad use its machines better.
- Leonid Khachiyan's 1979 proof that linear programs can be solved in polynomial time made front-page news around the world.
- The simplex method is slow on carefully built examples yet fast on almost every real problem, a puzzle that took decades to explain.

### Timeline
- **1902 · Gyula Farkas** proves his lemma on linear inequalities.
- **1939 · Leonid Kantorovich** formulates optimal production planning.
- **1941 · Frank Hitchcock** states the transportation problem.
- **1947 · George Dantzig** invents the simplex method.
- **1951 · Tjalling Koopmans** edits the first conference volume on activity analysis.
- **1960 · Dantzig and Philip Wolfe** publish the decomposition principle.
- **1972 · Victor Klee and George Minty** show the simplex method can be slow.
- **1975 · Kantorovich and Koopmans** share the Nobel prize in economics.
- **1979 · Leonid Khachiyan** proves linear programming is solvable in polynomial time.
- **2004 · Daniel Spielman and Shang-Hua Teng** explain why the simplex method is usually fast.

# What you will be able to do

At the end of this path you will know linear programming the way a strong undergraduate course expects. You will be able to:

- **Model problems:** turn plans, diets, flows and schedules into linear programs.
- **Solve them:** the simplex method by hand and modern solvers on a computer.
- **Use duality:** shadow prices, sensitivity analysis and Farkas's lemma.
- **Judge algorithms:** simplex, ellipsoid and interior-point methods and their running times.
- **Handle large models:** decomposition, column generation and modelling languages.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and operations researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: The best plan under limits.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, mathematical-economics

Begin with a novel about Soviet planning, Kantorovich's Nobel lecture, a free course from Taiwan and a friendly modern introduction.

## Red Plenty
- id: jpi1 · type: read · creator: Francis Spufford · year: 2010 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A novel built on real history, following Kantorovich and other Soviet scientists who hoped optimal planning could make the economy rich.

### Quiz
**Multiple choice.** Which Soviet mathematician is a central figure in “Red Plenty”?
- Leonid Kantorovich ✓
- Andrey Kolmogorov
- Yuri Gagarin

**Multiple choice.** What did the scientists in Spufford's book hope optimal planning could do?
- Make the economy rich ✓
- Win the space race alone
- Replace music

**Multiple choice.** What kind of book is “Red Plenty”?
- A novel built on real history ✓
- A cookbook
- A textbook of proofs

**Multiple choice.** Which year goes with “Red Plenty”?
- 2010 ✓
- 2007
- 1975

## Mathematics in Economics: Achievements, Difficulties, Perspectives
- id: jpi2 · type: read · creator: Leonid Kantorovich, Nobel lecture · year: 1975 · length: about 1 hour
- access: free | free online
- link: https://www.nobelprize.org/prizes/economic-sciences/1975/kantorovich/lecture/

### Introduction
Kantorovich's Nobel lecture looks back on how he came to optimal planning and what it could and could not do for economies.

### Quiz
**Multiple choice.** For which prize did Kantorovich give this lecture?
- The Nobel prize in economics ✓
- The Fields Medal
- The Booker Prize

**Multiple choice.** What topic does Kantorovich's Nobel lecture look back on?
- His route to optimal planning ✓
- His football career
- His paintings

**Multiple choice.** Where can you read Kantorovich's Nobel lecture at no cost?
- Online ✓
- Only in Moscow
- Nowhere

**Multiple choice.** Which year goes with Kantorovich's Nobel lecture?
- 1975 ✓
- 1939
- 1979

## Operations Research (1): Models and Applications
- id: jpi3 · type: course · creator: Ling-Chieh Kung, National Taiwan University on Coursera · length: about 15 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/operations-research-modeling

### Introduction
A free course that teaches how to turn business problems into linear and integer programs and solve them with software.

### Quiz
**Multiple choice.** Which university offers Ling-Chieh Kung's Coursera course?
- National Taiwan University ✓
- University of Tokyo
- Stanford University

**Multiple choice.** What does Kung's course teach you to turn business problems into?
- Linear and integer programs ✓
- Songs
- Legal contracts

**Multiple choice.** How can you take Kung's operations research course without paying?
- By auditing it ✓
- By sending a postcard
- Only as a full-time student

**Multiple choice.** Who teaches “Operations Research (1): Models and Applications”?
- Ling-Chieh Kung ✓
- George Dantzig
- Robert Vanderbei

## Understanding and Using Linear Programming
- id: jpi4 · type: read · creator: Jiří Matoušek and Bernd Gärtner · year: 2007 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly, short book that moves from everyday examples to the simplex method, duality and modern algorithms.

### Quiz
**Multiple choice.** How is Matoušek and Gärtner's book often described?
- Friendly and short ✓
- Long and dull
- Written in verse

**Multiple choice.** Which method does “Understanding and Using Linear Programming” explain?
- The simplex method ✓
- The Socratic method
- The scientific method only

**Multiple choice.** Where does Matoušek and Gärtner's book start?
- Everyday examples ✓
- Advanced proofs
- Computer code only

**Multiple choice.** Which year goes with “Understanding and Using Linear Programming”?
- 2007 ✓
- 2010
- 1997

---

# Stage 2: Origins and the Simplex Method
level: Explorer
intent: Planning becomes mathematics.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, operations-research-and-decision-science

This stage covers the transportation problem, the first conference on activity analysis, Dantzig's own memories and Koopmans's Nobel lecture.

## The Distribution of a Product from Several Sources to Numerous Localities
- id: jpi5 · type: read · creator: Frank Hitchcock, *Journal of Mathematics and Physics* · year: 1941 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Hitchcock stated the transportation problem: how to ship goods from factories to towns at the lowest total cost.

### Quiz
**Multiple choice.** Which problem did Hitchcock state in 1941?
- The transportation problem ✓
- The halting problem
- The three-body problem

**Multiple choice.** What does Hitchcock's problem minimise when shipping goods?
- Total cost ✓
- Total distance walked by staff
- The number of towns

**Multiple choice.** Where do the goods travel from and to in Hitchcock's problem?
- From sources to localities ✓
- From stars to planets
- From banks to courts

**Multiple choice.** Which year goes with Hitchcock's transportation paper?
- 1941 ✓
- 1939
- 1947

## Activity Analysis of Production and Allocation
- id: jpi6 · type: read · creator: Tjalling Koopmans (editor), Cowles Commission Monograph 13 · year: 1951 · length: about 20 hours
- access: free | free online

### Introduction
The volume from the first conference on linear programming, including Dantzig's own account of the simplex method.

### Quiz
**Multiple choice.** Whose account of the simplex method appears in the Cowles Monograph 13 volume?
- George Dantzig's ✓
- Isaac Newton's
- Karl Marx's

**Multiple choice.** Which research body published “Activity Analysis of Production and Allocation”?
- The Cowles Commission ✓
- The Royal Society
- The World Bank

**Multiple choice.** Who edited the activity analysis volume?
- Tjalling Koopmans ✓
- Frank Hitchcock
- Leonid Khachiyan

**Multiple choice.** Which year goes with “Activity Analysis of Production and Allocation”?
- 1951 ✓
- 1947
- 1963

## Reminiscences about the Origins of Linear Programming
- id: jpi7 · type: read · creator: George Dantzig, *Operations Research Letters* · year: 1982 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Dantzig recalls planning work for the US Air Force, meeting von Neumann and how the simplex method was born.

### Quiz
**Multiple choice.** Which famous mathematician did Dantzig meet and describe in his reminiscences?
- John von Neumann ✓
- Srinivasa Ramanujan
- Ada Lovelace

**Multiple choice.** For which organisation did Dantzig do planning work?
- The US Air Force ✓
- A circus
- A football club

**Multiple choice.** Which method's birth does Dantzig describe?
- The simplex method ✓
- The bootstrap
- Kriging

**Multiple choice.** Which year goes with Dantzig's reminiscences?
- 1982 ✓
- 1975
- 1951

## Concepts of Optimality and Their Uses
- id: jpi8 · type: read · creator: Tjalling Koopmans, Nobel lecture · year: 1975 · length: about 1 hour
- access: free | free online
- link: https://www.nobelprize.org/prizes/economic-sciences/1975/koopmans/lecture/

### Introduction
Koopmans's Nobel lecture explains how efficient production and prices arise together in linear models of an economy.

### Quiz
**Multiple choice.** What two things arise together in Koopmans's linear models?
- Efficient production and prices ✓
- Wars and treaties
- Rain and sunshine

**Multiple choice.** Which prize lecture is “Concepts of Optimality and Their Uses”?
- Koopmans's Nobel lecture ✓
- A Turing Award talk
- An Oscar speech

**Multiple choice.** Which country was Koopmans born in?
- The Netherlands ✓
- Russia
- India

**Multiple choice.** Which year goes with Koopmans's Nobel lecture?
- 1975 ✓
- 1951
- 1982

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Solve a small production plan with the simplex method by hand.
2. Model a transportation problem for three factories and four towns.
3. Explain why Dantzig was left out of the 1975 Nobel prize and what that says about credit in science.

---

# Stage 3: Duality and Geometry
level: Reader
intent: Prices hidden in every plan.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, linear-algebra

This stage covers Farkas's lemma, a modern textbook on linear optimisation, Schrijver's reference on theory and a free MIT course.

## Theorie der einfachen Ungleichungen
- id: jpi9 · type: read · creator: Gyula Farkas, *Journal für die reine und angewandte Mathematik* · year: 1902 · length: about 3 hours
- access: free | free online
- link: https://real.mtak.hu/240042/

### Introduction
Farkas's paper on systems of linear inequalities gave the lemma that underlies the duality theorem of linear programming.

### Quiz
**Multiple choice.** Which theorem of linear programming rests on Farkas's lemma?
- The duality theorem ✓
- The four colour theorem
- Fermat's last theorem

**Multiple choice.** What kind of systems did Farkas study?
- Linear inequalities ✓
- Railway timetables
- Solar systems

**Multiple choice.** Which language is Farkas's 1902 paper written in?
- German ✓
- English
- Japanese

**Multiple choice.** Which year goes with “Theorie der einfachen Ungleichungen”?
- 1902 ✓
- 1941
- 1886

## Introduction to Linear Optimization
- id: jpi10 · type: read · creator: Dimitris Bertsimas and John Tsitsiklis · year: 1997 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A widely used graduate textbook on the geometry of polyhedra, the simplex method, duality, network flows and interior-point methods.

### Quiz
**Multiple choice.** Which shapes' geometry does Bertsimas and Tsitsiklis's textbook study?
- Polyhedra ✓
- Spirals
- Clouds

**Multiple choice.** Which flows does “Introduction to Linear Optimization” cover?
- Network flows ✓
- Lava flows
- Cash flows only

**Multiple choice.** What level is Bertsimas and Tsitsiklis's book?
- Graduate ✓
- Primary school
- Toddler

**Multiple choice.** Which year goes with “Introduction to Linear Optimization”?
- 1997 ✓
- 2007
- 1986

## Theory of Linear and Integer Programming
- id: jpi11 · type: read · creator: Alexander Schrijver · year: 1986 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A rigorous reference on polyhedra, duality and complexity, with a rich history of the subject.

### Quiz
**Multiple choice.** Which two kinds of programming does Schrijver's reference cover?
- Linear and integer ✓
- Java and Python
- Radio and television

**Multiple choice.** What does Schrijver's book include besides theory?
- A rich history of the subject ✓
- Recipes
- Song lyrics

**Multiple choice.** How is “Theory of Linear and Integer Programming” best described?
- A rigorous reference ✓
- A light novel
- A travel guide

**Multiple choice.** Which year goes with Schrijver's “Theory of Linear and Integer Programming”?
- 1986 ✓
- 1997
- 1972

## Introduction to Mathematical Programming (6.251J)
- id: jpi12 · type: course · creator: MIT OpenCourseWare · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/6-251j-introduction-to-mathematical-programming-fall-2009/

### Introduction
Free MIT lecture notes and problem sets on linear optimisation, duality, sensitivity analysis and network flows.

### Quiz
**Multiple choice.** Which institution publishes 6.251J for free?
- MIT OpenCourseWare ✓
- Khan Academy
- The BBC

**Multiple choice.** Which analysis does 6.251J use to ask how answers change when data change?
- Sensitivity analysis ✓
- Handwriting analysis
- Dream analysis

**Multiple choice.** What study materials does the MIT mathematical programming course offer?
- Lecture notes and problem sets ✓
- Only a poster
- Only podcasts

**Multiple choice.** Can anyone use the 6.251J materials at no cost?
- Yes ✓
- No
- Only MIT staff

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write the dual of a diet problem and interpret its variables as prices.
2. Prove weak duality in a few lines.
3. Explain the geometry of the simplex method as a walk along the edges of a polyhedron.

---

# Stage 4: How Fast Can We Solve?
level: Connoisseur
intent: Algorithms and their limits.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, computational-complexity

This stage covers the example that makes the simplex method slow, the ellipsoid method, smoothed analysis and interior-point methods.

## How Good Is the Simplex Algorithm?
- id: jpi13 · type: read · creator: Victor Klee and George Minty · year: 1972 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Klee and Minty built squashed cubes on which the simplex method visits every corner, taking an exponential number of steps.

### Quiz
**Multiple choice.** Which shapes did Klee and Minty squash to fool the simplex method?
- Cubes ✓
- Spheres
- Pyramids

**Multiple choice.** How many corners does the simplex method visit on the Klee–Minty examples?
- Every corner ✓
- Only one
- None

**Multiple choice.** How does the number of steps grow on these examples?
- Exponentially ✓
- Not at all
- It shrinks

**Multiple choice.** Which year goes with “How Good Is the Simplex Algorithm?”
- 1972 ✓
- 1979
- 1984

## A Polynomial Algorithm in Linear Programming
- id: jpi14 · type: read · creator: Leonid Khachiyan, *Soviet Mathematics Doklady* · year: 1979 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Khachiyan adapted the ellipsoid method to prove that linear programs can be solved in polynomial time.

### Quiz
**Multiple choice.** Which method did Khachiyan adapt for linear programming?
- The ellipsoid method ✓
- The simplex method
- The Monte Carlo method

**Multiple choice.** What did Khachiyan prove about the running time of linear programming?
- It can be polynomial ✓
- It is always infinite
- It cannot be measured

**Multiple choice.** In which journal did Khachiyan's short note appear?
- *Soviet Mathematics Doklady* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Which year goes with Khachiyan's polynomial algorithm?
- 1979 ✓
- 1972
- 2004

## Smoothed Analysis of Algorithms: Why the Simplex Algorithm Usually Takes Polynomial Time
- id: jpi15 · type: read · creator: Daniel Spielman and Shang-Hua Teng, *Journal of the ACM* · year: 2004 · length: about 4 hours
- access: free-and-paid | a free preprint is available
- link: https://arxiv.org/abs/cs/0111050

### Introduction
Spielman and Teng showed that slightly perturbing any input makes the simplex method fast, explaining its success in practice.

### Quiz
**Multiple choice.** What did Spielman and Teng add to inputs in smoothed analysis?
- Small random perturbations ✓
- Extra zeros
- Colours

**Multiple choice.** What did smoothed analysis explain about the simplex method?
- Its success in practice ✓
- Its invention date
- Its name

**Multiple choice.** Which prize did Spielman and Teng's smoothed analysis later win?
- The Gödel Prize ✓
- The Nobel Peace Prize
- The Pulitzer Prize

**Multiple choice.** Which year goes with the journal version of smoothed analysis?
- 2004 ✓
- 2001
- 1972

## Interior Point Methods 25 Years Later
- id: jpi16 · type: read · creator: Jacek Gondzio, *European Journal of Operational Research* · year: 2012 · length: about 3 hours
- access: free-and-paid | a free preprint is available
- link: https://webhomes.maths.ed.ac.uk/~gondzio/reports/ipmXXV.pdf

### Introduction
A survey of interior-point methods, which cut through the inside of the feasible region instead of walking along its edges.

### Quiz
**Multiple choice.** Where do interior-point methods travel, according to Gondzio's survey?
- Through the inside of the feasible region ✓
- Along the edges only
- Outside the region

**Multiple choice.** What kind of article is “Interior Point Methods 25 Years Later”?
- A survey ✓
- A novel
- A patent

**Multiple choice.** Which journal published Gondzio's survey?
- *European Journal of Operational Research* ✓
- *Journal of the ACM*
- *Biometrika*

**Multiple choice.** Which year goes with Gondzio's interior-point survey?
- 2012 ✓
- 2004
- 1984

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run the simplex method on a three-dimensional Klee–Minty cube.
2. Explain the difference between worst-case, average-case and smoothed analysis.
3. Compare how simplex and interior-point methods move towards an optimum.

---

# Stage 5: Large Models
level: Specialist
intent: Breaking giant problems into pieces.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, integer-programming

This stage covers decomposition, column generation for cutting paper rolls, measuring efficiency with linear programs and a modern modelling language.

## Decomposition Principle for Linear Programs
- id: jpi17 · type: read · creator: George Dantzig and Philip Wolfe, *Operations Research* · year: 1960 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Dantzig and Wolfe split huge linear programs with a block structure into a master problem and smaller subproblems.

### Quiz
**Multiple choice.** Into what did Dantzig and Wolfe split huge linear programs?
- A master problem and subproblems ✓
- Poems and songs
- Days and nights

**Multiple choice.** Which structure must the large program have for this method?
- A block structure ✓
- A circular structure
- No structure

**Multiple choice.** Which journal published the decomposition principle?
- *Operations Research* ✓
- *Biometrika*
- *Nature*

**Multiple choice.** Which year goes with the Dantzig–Wolfe decomposition principle?
- 1960 ✓
- 1961
- 1951

## A Linear Programming Approach to the Cutting-Stock Problem
- id: jpi18 · type: read · creator: Paul Gilmore and Ralph Gomory, *Operations Research* · year: 1961 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Gilmore and Gomory cut paper rolls with the least waste by generating useful cutting patterns only when needed.

### Quiz
**Multiple choice.** What material were Gilmore and Gomory cutting?
- Paper rolls ✓
- Diamonds
- Hair

**Multiple choice.** What technique generates useful patterns only when needed?
- Column generation ✓
- Row deletion
- Random guessing

**Multiple choice.** What did the cutting-stock method aim to minimise?
- Waste ✓
- Speed
- Colour

**Multiple choice.** Which year goes with Gilmore and Gomory's cutting-stock paper?
- 1961 ✓
- 1960
- 1978

## Measuring the Efficiency of Decision Making Units
- id: jpi19 · type: read · creator: Abraham Charnes, William Cooper and Edwardo Rhodes, *European Journal of Operational Research* · year: 1978 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that founded data envelopment analysis, using one linear program per unit to compare the efficiency of schools, banks or hospitals.

### Quiz
**Multiple choice.** Which method did Charnes, Cooper and Rhodes found?
- Data envelopment analysis ✓
- Principal component analysis
- Cost-benefit analysis

**Multiple choice.** How many linear programs does the method solve for each unit?
- One ✓
- None
- A million

**Multiple choice.** Which kinds of units can the method compare?
- Schools, banks or hospitals ✓
- Planets only
- Musical notes

**Multiple choice.** Which year goes with “Measuring the Efficiency of Decision Making Units”?
- 1978 ✓
- 1961
- 1984

## JuMP: A Modeling Language for Mathematical Optimization
- id: jpi20 · type: read · creator: Iain Dunning, Joey Huchette and Miles Lubin, *SIAM Review* · year: 2017 · length: about 3 hours
- access: free-and-paid | a free preprint is available
- link: https://arxiv.org/abs/1508.01982

### Introduction
The paper behind JuMP, a free modelling language in Julia that lets you write optimisation models close to the mathematics.

### Quiz
**Multiple choice.** In which programming language is JuMP written?
- Julia ✓
- Fortran
- COBOL

**Multiple choice.** What does JuMP let you write close to the mathematics?
- Optimisation models ✓
- Novels
- Music

**Multiple choice.** Which journal published the JuMP paper?
- *SIAM Review* ✓
- *Operations Research Letters*
- *Science*

**Multiple choice.** Which year goes with the JuMP paper?
- 2017 ✓
- 2012
- 2021

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a cutting-stock problem and explain column generation in words.
2. Use data envelopment analysis to compare five hospitals on made-up data.
3. Write a small production model in a modelling language and solve it.

---

# Stage 6: Modern Solvers and Research
level: Expert
intent: Faster every year.
gate: Score 70% or more across this stage's quizzes.
covers: linear-programming, optimisation

The final stage covers the history of solver speed, an open-source solver from Edinburgh, first-order methods for huge problems and current research.

## A Brief History of Linear and Mixed-Integer Programming Computation
- id: jpi21 · type: read · creator: Robert Bixby, *Documenta Mathematica* · year: 2012 · length: about 2 hours
- access: free | free online
- link: https://doi.org/10.4171/DMS/6/16

### Introduction
Bixby shows how better algorithms and faster computers together sped up linear programming solvers by millions of times.

### Quiz
**Multiple choice.** By roughly how much did solvers speed up, according to Bixby?
- Millions of times ✓
- Twice
- Not at all

**Multiple choice.** Which two things together caused the speed-up, in Bixby's history?
- Better algorithms and faster computers ✓
- Luck and weather
- More paper and ink

**Multiple choice.** Which journal published Bixby's history?
- *Documenta Mathematica* ✓
- *SIAM Review*
- *Vogue*

**Multiple choice.** Which year goes with Bixby's history of computation?
- 2012 ✓
- 2017
- 1979

## Parallelizing the Dual Revised Simplex Method
- id: jpi22 · type: read · creator: Qi Huangfu and Julian Hall, *Mathematical Programming Computation* · year: 2018 · length: about 3 hours
- access: free | free online (open access)
- link: https://link.springer.com/article/10.1007/s12532-017-0130-5

### Introduction
The paper behind the dual simplex solver in HiGHS, a fast open-source solver developed at the University of Edinburgh.

### Quiz
**Multiple choice.** Which open-source solver grew from Huangfu and Hall's work?
- HiGHS ✓
- Excel
- Photoshop

**Multiple choice.** Which version of the simplex method did Huangfu and Hall run in parallel?
- The dual revised simplex method ✓
- The primal ellipsoid method
- The bubble sort

**Multiple choice.** At which university was the solver developed?
- The University of Edinburgh ✓
- Kyoto University
- The University of Cape Town

**Multiple choice.** Which year goes with the parallel dual simplex paper?
- 2018 ✓
- 2012
- 2021

## Practical Large-Scale Linear Programming using Primal-Dual Hybrid Gradient
- id: jpi23 · type: read · creator: David Applegate and colleagues, *Advances in Neural Information Processing Systems* · year: 2021 · length: about 3 hours
- access: free | free online
- link: https://proceedings.neurips.cc/paper/2021/hash/a8fbbd3b11424ce032ba813493d95ad7-Abstract.html

### Introduction
The paper behind PDLP, a first-order method that solves very large linear programs using mainly matrix-vector products.

### Quiz
**Multiple choice.** Which solver does the primal-dual hybrid gradient paper describe?
- PDLP ✓
- GLPK
- CPLEX

**Multiple choice.** Which operation does PDLP mainly use?
- Matrix-vector products ✓
- Matrix inversion by hand
- Sorting names

**Multiple choice.** For what size of problem is PDLP designed?
- Very large ✓
- Tiny only
- Two variables only

**Multiple choice.** Which year goes with the PDLP paper?
- 2021 ✓
- 2018
- 2004

## Reading current research
- id: jpi24 · type: read · creator: *Mathematical Programming* and arXiv math.OC · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, the algorithm and how it was tested on real instances.

### Quiz
**Multiple choice.** What should you note in a linear programming paper?
- The model, the algorithm and the tests ✓
- Only the title
- The paper colour

**Multiple choice.** Which journal is named here for optimisation research?
- *Mathematical Programming* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Which arXiv section covers optimisation and control?
- math.OC ✓
- astro-ph
- cs.CL

**Multiple choice.** Are math.OC preprints free to read?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare a free solver and a spreadsheet solver on the same model.
2. Explain why first-order methods suit very large problems.
3. Summarise a recent optimisation paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of linear programming. To earn the **Ascent Mastery: Linear programming** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve ten problems by hand, from modelling to duality and sensitivity.
3. **Modelling project.** Build and solve a real planning model with a free solver and explain the answer.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “What is a shadow price?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Operations research | Stage 2 | The Operations research path | Free + paid |
| Linear algebra | Stage 3 | The Linear algebra path | Free + paid |
| Game theory | Stage 3 | The Game theory path | Free + paid |

# Bridges to other subjects

- **Economics:** prices and planning.
- **Logistics:** shipping and routing.
- **Energy:** power grid dispatch.
- **Agriculture:** least-cost feed mixes.
- **Computer science:** algorithms and complexity.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
