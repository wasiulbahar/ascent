---
path: Operations research
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Operations research

The mathematics of better decisions: wartime origins, linear programming and the simplex method, integer programs and the travelling salesman, queues and decisions under uncertainty, heuristics and real-world software, convex optimisation and decision analysis. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free MIT course, a free classic textbook, free founding papers, free open-source software and a free book on convex optimisation cover the core. You need school algebra; some linear algebra and probability help. A spreadsheet or free solver lets you try every method yourself.

# About operations research

Operations research, also called operational research, uses mathematical models to make better decisions: how to schedule flights, route delivery vans, staff call centres, plan production or set safe heights for flood defences. Its main tools are optimisation, probability and simulation.

This path starts with the wartime scientists who founded the field and the story of the travelling salesman problem, learns linear programming and the simplex method, studies integer and combinatorial problems, examines queues and decisions under uncertainty, follows heuristics and real applications, and ends with convex optimisation, decision analysis, a famous critique and current research.

**Trivia**
- The Danish engineer Agner Krarup Erlang studied telephone calls in Copenhagen, and the unit of telephone traffic, the erlang, is named after him.
- In 1945 George Stigler tried to find the cheapest diet meeting nine nutrient needs from 77 foods; linear programming later found an even cheaper one.
- The 1954 travelling salesman tour by Dantzig, Fulkerson and Johnson visited 49 cities, one in each of the 48 US states then plus Washington, DC.
- Leonid Kantorovich shared the 1975 Nobel prize in economics for work on optimal use of resources that began with a Leningrad plywood trust.

### Timeline
- **1909 · Agner Krarup Erlang** publishes his first paper on telephone traffic.
- **1939 · Leonid Kantorovich** formulates production planning as an optimisation problem.
- **1941 · Patrick Blackett** leads operational research for RAF Coastal Command.
- **1947 · George Dantzig** invents the simplex method.
- **1954 · Dantzig, Fulkerson and Johnson** solve a 49-city travelling salesman problem.
- **1955 · Harold Kuhn** publishes the Hungarian method for assignment.
- **1960 · Ailsa Land and Alison Doig** introduce branch and bound.
- **1975 · Kantorovich and Koopmans** share the Nobel prize in economics.
- **1983 · Kirkpatrick, Gelatt and Vecchi** introduce simulated annealing.
- **1984 · Narendra Karmarkar** publishes a fast interior-point method.

# What you will be able to do

At the end of this path you will know operations research the way a strong undergraduate course expects. You will be able to:

- **Build models:** turn a messy decision into variables, constraints and an objective.
- **Solve linear programs:** the simplex method, duality and sensitivity.
- **Handle discrete choices:** integer programming, branch and bound and cutting planes.
- **Model uncertainty:** queues, Markov decisions and stochastic programming.
- **Apply in practice:** heuristics, solvers, decision analysis and honest limits.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Operations researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Science for decisions.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, operations-research-and-decision-science

Begin with the wartime scientists who founded the field, the story of the travelling salesman problem, a free MIT course and a free classic textbook.

## Blackett's War
- id: oa1 · type: read · creator: Stephen Budiansky · year: 2013 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of how physicist Patrick Blackett and other scientists used data and simple models to help defeat German U-boats in the Second World War.

### Quiz
**Multiple choice.** Which physicist leads the story in “Blackett's War”?
- Patrick Blackett ✓
- Albert Einstein
- Alan Turing

**Multiple choice.** Which enemy weapon did Blackett's team help to defeat?
- U-boats ✓
- Tanks
- Zeppelins

**Multiple choice.** What did Blackett's scientists use to improve decisions?
- Data and simple models ✓
- Astrology
- Guesswork only

**Multiple choice.** Who wrote “Blackett's War”?
- Stephen Budiansky ✓
- William Cook
- George Dantzig

## In Pursuit of the Traveling Salesman
- id: oa2 · type: read · creator: William J. Cook · year: 2012 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A lively history of the problem of finding the shortest tour through many cities, and of the methods that now solve huge cases.

### Quiz
**Multiple choice.** What does the travelling salesman problem ask for?
- The shortest tour through all the cities ✓
- The fastest car
- The cheapest hotel

**Multiple choice.** What kind of book is “In Pursuit of the Traveling Salesman”?
- A popular history ✓
- A legal code
- A novel

**Multiple choice.** Who wrote “In Pursuit of the Traveling Salesman”?
- William J. Cook ✓
- Stephen Budiansky
- Howard Raiffa

**Multiple choice.** Which year was “In Pursuit of the Traveling Salesman” published?
- 2012 ✓
- 2002
- 2020

## Optimization Methods in Management Science (15.053)
- id: oa3 · type: course · creator: MIT OpenCourseWare · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/

### Introduction
MIT's free course on linear, integer, network and nonlinear optimisation, with lecture notes, problem sets and spreadsheets.

### Quiz
**Multiple choice.** Which institution offers course 15.053 on OpenCourseWare?
- MIT ✓
- Oxford
- Tsinghua

**Multiple choice.** Which topic is covered in MIT's 15.053 course?
- Integer optimisation ✓
- Ancient poetry
- Sports medicine

**Multiple choice.** Which tool is used in MIT's 15.053 course materials?
- Spreadsheets ✓
- Telescopes
- Microscopes

**Multiple choice.** How much does MIT's 15.053 OpenCourseWare course cost?
- Nothing ✓
- A yearly fee
- Only a fee for exams

## Applied Mathematical Programming
- id: oa4 · type: read · creator: Stephen Bradley, Arnoldo Hax and Thomas Magnanti · year: 1977 · length: about 40 hours
- access: free | free online
- link: https://web.mit.edu/15.053/www/AMP.htm

### Introduction
A classic textbook on linear, integer, network and dynamic programming, with many business cases, now free online from MIT.

### Quiz
**Multiple choice.** Which kind of programming is covered in Bradley, Hax and Magnanti's textbook?
- Linear programming ✓
- Computer games
- Television scheduling

**Multiple choice.** Where is “Applied Mathematical Programming” now freely hosted?
- MIT ✓
- A music site
- Nowhere

**Multiple choice.** What does “Applied Mathematical Programming” include besides theory?
- Business cases ✓
- Recipes
- Song lyrics

**Multiple choice.** Which year was “Applied Mathematical Programming” published?
- 1977 ✓
- 1967
- 1987

---

# Stage 2: Linear Programming
level: Explorer
intent: Optimising with straight lines.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, optimisation

This stage covers a Soviet plywood problem, the cheapest possible diet, Dantzig's simplex method and a faster algorithm from Bell Labs.

## Mathematical Methods of Organizing and Planning Production
- id: oa5 · type: read · creator: Leonid Kantorovich · year: 1939 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
A Soviet mathematician showed how to allocate machines and materials for the best output, an early form of linear programming.

### Quiz
**Multiple choice.** What did Kantorovich show how to allocate?
- Machines and materials ✓
- Votes
- Prizes

**Multiple choice.** Which country did Kantorovich work in?
- The Soviet Union ✓
- The United States
- Japan

**Multiple choice.** Which prize did Kantorovich later share?
- The Nobel prize in economics ✓
- The Fields Medal
- An Oscar

**Multiple choice.** Which year did Kantorovich publish his planning methods?
- 1939 ✓
- 1947
- 1929

## The Cost of Subsistence
- id: oa6 · type: read · creator: George Stigler, *Journal of Farm Economics* · year: 1945 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Stigler searched for the cheapest diet meeting nutritional needs, a famous test problem later solved exactly by linear programming.

### Quiz
**Multiple choice.** What did Stigler try to find?
- The cheapest healthy diet ✓
- The tastiest meal
- The fastest route

**Multiple choice.** How many foods did Stigler consider?
- 77 ✓
- 7
- 770

**Multiple choice.** What later found an even cheaper diet than Stigler's?
- Linear programming ✓
- A cookbook
- A survey

**Multiple choice.** Which year did Stigler publish “The Cost of Subsistence”?
- 1945 ✓
- 1955
- 1935

## Linear Programming and Extensions
- id: oa7 · type: read · creator: George Dantzig, RAND Corporation · year: 1963 · length: about 30 hours
- access: free | free online

### Introduction
The inventor of the simplex method explains linear programming, the simplex algorithm, duality and many applications.

### Quiz
**Multiple choice.** Which algorithm did George Dantzig invent?
- The simplex method ✓
- Quicksort
- The Fourier transform

**Multiple choice.** Which organisation published “Linear Programming and Extensions”?
- The RAND Corporation ✓
- The BBC
- The World Bank

**Multiple choice.** Which idea pairs every linear program with another?
- Duality ✓
- Gravity
- Inflation

**Multiple choice.** Which year was “Linear Programming and Extensions” published?
- 1963 ✓
- 1953
- 1973

## A New Polynomial-Time Algorithm for Linear Programming
- id: oa8 · type: read · creator: Narendra Karmarkar, *Combinatorica* · year: 1984 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Karmarkar's interior-point method moves through the inside of the feasible region and runs in polynomial time, rivalling the simplex method in practice.

### Quiz
**Multiple choice.** Where does Karmarkar's method move, compared with the simplex method?
- Through the inside of the feasible region ✓
- Only along the edges
- Outside the region

**Multiple choice.** Which kind of method did Karmarkar introduce?
- An interior-point method ✓
- A sorting method
- A survey method

**Multiple choice.** At which company did Karmarkar work?
- Bell Labs ✓
- IBM
- Google

**Multiple choice.** Which year did Karmarkar publish his algorithm?
- 1984 ✓
- 1974
- 1994

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Formulate a small production problem as a linear program.
2. Solve a two-variable linear program by drawing it.
3. Explain what a shadow price tells a manager.

---

# Stage 3: Integer and Combinatorial Problems
level: Reader
intent: Whole-number choices.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, discrete-mathematics

This stage covers the first big travelling salesman tour, assigning workers to jobs, cutting planes and branch and bound.

## Solution of a Large-Scale Traveling-Salesman Problem
- id: oa9 · type: read · creator: George Dantzig, Ray Fulkerson and Selmer Johnson · year: 1954 · length: about 3 hours
- access: free | free online

### Introduction
The authors solved a 49-city tour of the United States by adding cutting planes to a linear program, a landmark in combinatorial optimisation.

### Quiz
**Multiple choice.** How many cities were in the 1954 travelling salesman tour?
- 49 ✓
- 9
- 490

**Multiple choice.** What did the authors add to the linear program to solve the tour?
- Cutting planes ✓
- Random guesses
- Extra cities

**Multiple choice.** Which country's cities were in the 1954 tour?
- The United States ✓
- France
- China

**Multiple choice.** Which year did Dantzig, Fulkerson and Johnson publish their tour?
- 1954 ✓
- 1964
- 1944

## The Hungarian Method for the Assignment Problem
- id: oa10 · type: read · creator: Harold Kuhn, *Naval Research Logistics Quarterly* · year: 1955 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An efficient algorithm for assigning workers to jobs at least cost, named in honour of the Hungarian mathematicians Kőnig and Egerváry.

### Quiz
**Multiple choice.** Which problem does the Hungarian method solve?
- Assigning workers to jobs ✓
- Sorting numbers
- Predicting weather

**Multiple choice.** Whom does the Hungarian method's name honour?
- Kőnig and Egerváry ✓
- Euler and Gauss
- Newton and Leibniz

**Multiple choice.** Who published the Hungarian method?
- Harold Kuhn ✓
- George Dantzig
- Ralph Gomory

**Multiple choice.** Which year did Kuhn publish the Hungarian method?
- 1955 ✓
- 1965
- 1945

## Outline of an Algorithm for Integer Solutions to Linear Programs
- id: oa11 · type: read · creator: Ralph Gomory, *Bulletin of the American Mathematical Society* · year: 1958 · length: about 2 hours
- access: free | free online

### Introduction
Gomory showed how to add cuts to a linear program until its solution is in whole numbers.

### Quiz
**Multiple choice.** What does Gomory's algorithm add to a linear program?
- Cuts ✓
- Random noise
- More objectives

**Multiple choice.** What kind of solutions does Gomory's algorithm seek?
- Whole-number solutions ✓
- Negative solutions
- Imaginary solutions

**Multiple choice.** Which society's bulletin published Gomory's outline?
- The American Mathematical Society ✓
- The Royal Society of Chemistry
- The Linnean Society

**Multiple choice.** Which year did Gomory publish his cutting-plane outline?
- 1958 ✓
- 1948
- 1968

## An Automatic Method of Solving Discrete Programming Problems
- id: oa12 · type: read · creator: Ailsa Land and Alison Doig, *Econometrica* · year: 1960 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Two researchers at the London School of Economics introduced branch and bound, which splits a problem into parts and discards those that cannot win.

### Quiz
**Multiple choice.** Which method did Land and Doig introduce?
- Branch and bound ✓
- The simplex method
- Simulated annealing

**Multiple choice.** Where did Land and Doig work?
- The London School of Economics ✓
- MIT
- Bell Labs

**Multiple choice.** What does branch and bound discard?
- Parts that cannot win ✓
- All whole numbers
- The objective

**Multiple choice.** Which year did Land and Doig publish branch and bound?
- 1960 ✓
- 1950
- 1970

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a school timetable as an integer program.
2. Solve a small assignment problem with the Hungarian method.
3. Trace branch and bound on a tiny knapsack problem.

---

# Stage 4: Queues and Uncertainty
level: Connoisseur
intent: Planning when things are random.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, statistics-and-probability

This stage covers the first study of telephone traffic, shorthand for describing queues, decisions over time under chance and planning with uncertain data.

## The Theory of Probabilities and Telephone Conversations
- id: oa13 · type: read · creator: Agner Krarup Erlang · year: 1909 · length: about 2 hours
- access: free | free online

### Introduction
A Danish engineer used probability to describe incoming telephone calls, founding queueing theory.

### Quiz
**Multiple choice.** Which field did Erlang's paper found?
- Queueing theory ✓
- Game theory
- Number theory

**Multiple choice.** Which company did Erlang work for?
- The Copenhagen Telephone Company ✓
- IBM
- The BBC

**Multiple choice.** What is the unit of telephone traffic named after Erlang called?
- The erlang ✓
- The hertz
- The newton

**Multiple choice.** Which year did Erlang publish his first telephone traffic paper?
- 1909 ✓
- 1919
- 1899

## Stochastic Processes Occurring in the Theory of Queues
- id: oa14 · type: read · creator: David Kendall, *Annals of Mathematical Statistics* · year: 1953 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1214/aoms/1177728975

### Introduction
Kendall analysed queues with Markov chains and introduced the A/B/c shorthand still used to describe queueing systems.

### Quiz
**Multiple choice.** Which shorthand for queues did Kendall introduce?
- A/B/c notation ✓
- E = mc²
- The Hand formula

**Multiple choice.** Which mathematical tool did Kendall use to analyse queues?
- Markov chains ✓
- Calculus of variations
- Topology

**Multiple choice.** Which journal published Kendall's queueing paper?
- *Annals of Mathematical Statistics* ✓
- *The Lancet*
- *Vogue*

**Multiple choice.** Which year did Kendall publish his queueing paper?
- 1953 ✓
- 1943
- 1963

## Dynamic Programming and Markov Processes
- id: oa15 · type: read · creator: Ronald Howard · year: 1960 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A book showing how to choose the best policy in a system that moves randomly between states, using policy iteration.

### Quiz
**Multiple choice.** Which method for finding the best policy did Howard introduce?
- Policy iteration ✓
- Bubble sort
- Least squares

**Multiple choice.** How does Howard's system move between states?
- Randomly ✓
- Never
- In a fixed loop

**Multiple choice.** Who wrote “Dynamic Programming and Markov Processes”?
- Ronald Howard ✓
- Richard Bellman
- Harold Kuhn

**Multiple choice.** Which year was “Dynamic Programming and Markov Processes” published?
- 1960 ✓
- 1950
- 1970

## Linear Programming under Uncertainty
- id: oa16 · type: read · creator: George Dantzig, *Management Science* · year: 1955 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Dantzig showed how to plan when some data are random, by making a first decision and then a recourse decision once the facts are known.

### Quiz
**Multiple choice.** What did Dantzig's 1955 paper allow for in planning?
- Random data ✓
- Only exact data
- No data

**Multiple choice.** What is the second-stage decision called in Dantzig's model?
- A recourse decision ✓
- A final verdict
- A guess

**Multiple choice.** Which field did “Linear Programming under Uncertainty” help start?
- Stochastic programming ✓
- Cryptography
- Astrophysics

**Multiple choice.** Which year did Dantzig publish “Linear Programming under Uncertainty”?
- 1955 ✓
- 1947
- 1963

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Use a simple queueing formula to staff a clinic.
2. Model a machine replacement decision as a Markov decision process.
3. Explain why planning with average demand can go wrong.

---

# Stage 5: Heuristics and Practice
level: Specialist
intent: Good answers fast.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, optimisation

This stage covers routing delivery vans, an idea borrowed from cooling metal, free open-source solvers and setting flood defence heights in the Netherlands.

## Scheduling of Vehicles from a Central Depot to a Number of Delivery Points
- id: oa17 · type: read · creator: G. Clarke and J. W. Wright, *Operations Research* · year: 1964 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The savings algorithm builds delivery routes by joining customers whose combined trip saves the most distance.

### Quiz
**Multiple choice.** What is Clarke and Wright's method called?
- The savings algorithm ✓
- The simplex method
- Branch and bound

**Multiple choice.** What problem does Clarke and Wright's method address?
- Routing delivery vehicles ✓
- Ranking web pages
- Sorting mail by name

**Multiple choice.** Where do the vehicles start in Clarke and Wright's problem?
- A central depot ✓
- Customers' homes
- An airport

**Multiple choice.** Which year did Clarke and Wright publish the savings algorithm?
- 1964 ✓
- 1954
- 1974

## Optimization by Simulated Annealing
- id: oa18 · type: read · creator: Scott Kirkpatrick, C. Daniel Gelatt and Mario Vecchi, *Science* · year: 1983 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A heuristic inspired by slowly cooling metal, which sometimes accepts worse solutions to escape local optima.

### Quiz
**Multiple choice.** What physical process inspired simulated annealing?
- Slowly cooling metal ✓
- Boiling water
- Planet orbits

**Multiple choice.** Why does simulated annealing sometimes accept worse solutions?
- To escape local optima ✓
- By mistake
- To save memory

**Multiple choice.** Which journal published “Optimization by Simulated Annealing”?
- *Science* ✓
- *Econometrica*
- *Combinatorica*

**Multiple choice.** Which year was simulated annealing published by Kirkpatrick and colleagues?
- 1983 ✓
- 1973
- 1993

## OR-Tools
- id: oa19 · type: read · creator: Google, open-source software and documentation · length: about 15 hours
- access: free | free online
- link: https://developers.google.com/optimization

### Introduction
Free open-source solvers for routing, scheduling, assignment and linear and integer programming, with worked examples in Python.

### Quiz
**Multiple choice.** Which company maintains OR-Tools?
- Google ✓
- Microsoft
- Amazon

**Multiple choice.** Which problem can OR-Tools solve?
- Vehicle routing ✓
- Translating poems
- Editing photos

**Multiple choice.** Which programming language is used in many OR-Tools examples?
- Python ✓
- COBOL
- Latin

**Multiple choice.** Is OR-Tools open source?
- Yes ✓
- No
- Only for students

## Economically Efficient Standards to Protect the Netherlands Against Flooding
- id: oa20 · type: read · creator: Carel Eijgenraam and colleagues, *Interfaces* · year: 2014 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An optimisation model set new dike safety standards for the Netherlands, saving billions of euros and winning the Franz Edelman Award.

### Quiz
**Multiple choice.** What did the Dutch flood model set standards for?
- Dikes ✓
- Bridges
- Schools

**Multiple choice.** Which award did the Dutch flood defence work win?
- The Franz Edelman Award ✓
- The Nobel prize
- The Turing Award

**Multiple choice.** Roughly how much did the Dutch flood model save?
- Billions of euros ✓
- A few euros
- Nothing

**Multiple choice.** Which year did Eijgenraam and colleagues publish their flood standards paper?
- 2014 ✓
- 2004
- 2020

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build delivery routes for ten shops using the savings algorithm.
2. Compare exact methods and heuristics for a large scheduling problem.
3. Explain how the Dutch model balanced cost against flood risk.

---

# Stage 6: Convexity, Decisions and Research
level: Expert
intent: Theory, judgement and limits.
gate: Score 70% or more across this stage's quizzes.
covers: applied-mathematics, mathematical-modelling, decision-analysis

The final stage covers convex optimisation, decision trees, a founder's critique of the field and current research.

## Convex Optimization
- id: oa21 · type: read · creator: Stephen Boyd and Lieven Vandenberghe · year: 2004 · length: about 50 hours
- access: free | free online
- link: https://web.stanford.edu/~boyd/cvxbook/

### Introduction
A free textbook showing how to recognise and solve convex problems, where any local minimum is also a global one.

### Quiz
**Multiple choice.** In a convex problem, what is any local minimum also?
- A global minimum ✓
- A maximum
- Undefined

**Multiple choice.** Who wrote “Convex Optimization”?
- Stephen Boyd and Lieven Vandenberghe ✓
- Bradley and Magnanti
- Kirkpatrick and Vecchi

**Multiple choice.** How can you read “Convex Optimization” for free?
- Online from the authors ✓
- Only in a library
- Not at all

**Multiple choice.** Which year was “Convex Optimization” published?
- 2004 ✓
- 1994
- 2014

## Decision Analysis: Introductory Lectures on Choices under Uncertainty
- id: oa22 · type: read · creator: Howard Raiffa · year: 1968 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A Harvard scholar shows how to structure hard choices with decision trees, probabilities and preferences.

### Quiz
**Multiple choice.** Which tool for structuring choices does Raiffa teach?
- Decision trees ✓
- Flowcharts for cooking
- Musical scores

**Multiple choice.** What does Raiffa combine with probabilities in decisions?
- Preferences ✓
- Horoscopes
- Colours

**Multiple choice.** At which university did Howard Raiffa teach?
- Harvard ✓
- Cambridge
- Kyoto

**Multiple choice.** Which year was Raiffa's “Decision Analysis” published?
- 1968 ✓
- 1958
- 1978

## The Future of Operational Research is Past
- id: oa23 · type: read · creator: Russell Ackoff, *Journal of the Operational Research Society* · year: 1979 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A founder of the field argued that operational research had become a set of mathematical techniques detached from the messy problems managers face.

### Quiz
**Multiple choice.** What did Ackoff say operational research had become?
- Techniques detached from real problems ✓
- Too practical
- Perfect

**Multiple choice.** What did Ackoff call the tangled problems managers face?
- Messes ✓
- Puzzles
- Games

**Multiple choice.** Which journal published Ackoff's critique?
- *Journal of the Operational Research Society* ✓
- *Science*
- *Vogue*

**Multiple choice.** Which year did Ackoff publish “The Future of Operational Research is Past”?
- 1979 ✓
- 1969
- 1989

## Reading current research
- id: oa24 · type: read · creator: arXiv math.OC, *Operations Research* and INFORMS journals · length: ongoing
- access: free-and-paid | arXiv preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, the data, how solutions were tested and whether the method was used in practice.

### Quiz
**Multiple choice.** Which arXiv section covers optimisation and control?
- math.OC ✓
- cs.CL
- q-bio

**Multiple choice.** What should you note when reading an operations research paper?
- Model, data, testing and use in practice ✓
- Only the title
- The font

**Multiple choice.** Which society publishes the journal *Operations Research*?
- INFORMS ✓
- FIFA
- The Royal Ballet

**Multiple choice.** Are arXiv preprints free to read?
- Yes ✓
- No
- Only for professors

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Decide whether a given optimisation problem is convex.
2. Draw a decision tree for a product launch under uncertainty.
3. Respond to Ackoff's critique using a recent application.

---

# Final mastery check

Finishing all six stages makes you a capable student of operations research. To earn the **Ascent Mastery: Operations research** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Modelling portfolio.** Formulate and solve five problems: a linear program, an integer program, a queue, a route and a decision tree.
3. **Real project.** Model a real decision for a local organisation with a free solver and report the result.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't computers just try every possible route?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Linear algebra | Stage 2 | The Linear algebra path | Free + paid |
| Algorithms | Stage 3 | The Algorithms path | Free + paid |
| Supply chain | Stage 5 | The Supply chain path | Free + paid |

# Bridges to other subjects

- **Economics:** allocating scarce resources.
- **Logistics:** routes, stock and schedules.
- **Engineering:** design and reliability.
- **Health care:** staffing and waiting lists.
- **Computer science:** algorithms and complexity.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by operations researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
