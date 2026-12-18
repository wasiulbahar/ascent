---
path: Differential Equations
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Differential Equations

The mathematics of change: first-order equations and their models, oscillations and Laplace transforms, systems and phase portraits, nonlinear dynamics and chaos, partial differential equations, and numerical methods for real models. About 200 to 250 hours over eight to ten months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free MIT lectures, free textbooks and interactive tools cover the core. You need single-variable calculus (the Calculus path) and, from Stage 3, some linear algebra. Solving equations both by hand and in code builds the deepest understanding.

# About differential equations

A differential equation relates a quantity to its rates of change. Such equations describe falling objects, cooling coffee, vibrating bridges, populations, epidemics, electric circuits, heat flow, weather and the orbits of planets.

This path begins with visual intuition, solves first-order equations and their models, studies oscillations, Laplace transforms and systems, explores nonlinear dynamics and chaos, introduces partial differential equations, and ends with numerical methods and applications in biology, climate and engineering.

**Trivia**
- Edward Lorenz discovered chaos in 1961 when rerunning a weather simulation with a number rounded from 0.506127 to 0.506 produced a completely different forecast.
- Proving that the Navier–Stokes equations of fluid flow always have smooth solutions is a $1 million Millennium Prize Problem.
- The Tacoma Narrows Bridge collapsed in 1940 from aeroelastic flutter, a self-reinforcing oscillation, not simple resonance as often claimed.
- An error in Henri Poincaré's prize-winning 1889 essay on the three-body problem led him, on correcting it, to the first glimpses of chaos.

### Timeline
- **1687 · Isaac Newton** publishes the *Principia*, with laws of motion as rates of change.
- **1739 · Leonhard Euler** solves linear equations with constant coefficients.
- **1768 · Euler** describes his step-by-step numerical method.
- **1822 · Joseph Fourier** publishes his theory of heat with Fourier series.
- **1845 · George Stokes** completes the Navier–Stokes equations of fluid flow.
- **1890 · Henri Poincaré** publishes work on the three-body problem that foreshadows chaos.
- **1901 · Runge and Kutta** complete the Runge–Kutta methods.
- **1926 · Vito Volterra** models predators and prey (also found by Lotka).
- **1927 · Kermack and McKendrick** publish the SIR epidemic model.
- **1963 · Edward Lorenz** publishes “Deterministic Nonperiodic Flow”.

# What you will be able to do

At the end of this path you will know differential equations the way a strong university course, with a taste of dynamics and PDEs, expects. You will be able to:

- **Model change:** turn situations into differential equations and interpret solutions.
- **Solve ODEs:** separable, linear, second-order and systems, including with Laplace transforms.
- **Analyse dynamics:** phase portraits, stability, bifurcations and chaos.
- **Meet PDEs:** the heat and wave equations and Fourier series.
- **Compute:** numerical solutions with Euler, Runge–Kutta and scientific software.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and applied mathematics teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Seeing change.
gate: Score 70% or more across this stage's quizzes.
covers: differential-equations, calculus

Start with pictures and stories. This stage gives you an animated introduction, free lessons, a popular history of chaos, and interactive slope fields.

## Differential equations series
- id: de1 · type: watch · creator: Grant Sanderson, 3Blue1Brown · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://www.3blue1brown.com/topics/differential-equations

### Introduction
Animated videos on what differential equations are, phase spaces, the heat equation and Fourier series.

### Quiz
**Multiple choice.** Which equation do the videos explore?
- The heat equation ✓
- The quadratic formula only
- None

**Multiple choice.** What is a phase space?
- A space of all possible states ✓
- Outer space
- A music studio

**Multiple choice.** Who made the series?
- Grant Sanderson ✓
- Arthur Mattuck
- Steven Strogatz

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for members

## Khan Academy differential equations
- id: de2 · type: course · creator: Khan Academy · length: about 15 hours
- access: free | free online

### Introduction
Lessons and exercises on first-order equations, second-order linear equations and Laplace transforms.

### Quiz
**Multiple choice.** Which topic does the course include?
- Laplace transforms ✓
- Poetry
- Geography

**Multiple choice.** What does it include besides lessons?
- Exercises ✓
- Nothing
- Recipes

**Multiple choice.** Who provides it?
- Khan Academy ✓
- A bank
- A film studio

**Multiple choice.** Is “Khan Academy differential equations” free?
- Yes ✓
- No
- Only for teachers

## Chaos: Making a New Science
- id: de3 · type: read · creator: James Gleick · year: 1987 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of the scientists who discovered chaos, from Lorenz's weather model to strange attractors and fractals.

### Quiz
**Multiple choice.** Whose weather model features in the book?
- Edward Lorenz's ✓
- Newton's
- Fourier's

**Multiple choice.** What are strange attractors?
- Shapes that chaotic systems settle onto ✓
- Magnets
- Celebrities

**Multiple choice.** Who wrote it?
- James Gleick ✓
- Steven Strogatz
- Jiří Lebl

**Multiple choice.** When was it published?
- 1987 ✓
- 1963
- 2019

## Slope fields
- id: de4 · type: course · creator: GeoGebra and Desmos interactive tools · length: about 2 hours
- access: free | free online

### Introduction
A slope field draws the direction of solutions at every point, so you can sketch solutions before solving anything.

### Quiz
**Multiple choice.** What does a slope field show?
- The direction of solutions at each point ✓
- Hills on a map
- Nothing

**Multiple choice.** Can you sketch solutions from it?
- Yes ✓
- No
- Only after solving

**Multiple choice.** Which tools draw slope fields?
- GeoGebra and Desmos ✓
- A typewriter
- A camera

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for schools

---

# Stage 2: First-Order Equations
level: Explorer
intent: Solving and modelling.
gate: Score 70% or more across this stage's quizzes.
covers: differential-equations, mathematical-modelling

This stage teaches first-order equations with MIT's classic course, two free textbooks, and numerical solutions.

## MIT 18.03 Differential Equations
- id: de5 · type: watch · creator: Arthur Mattuck, MIT OpenCourseWare · year: 2003 · length: about 30 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/video_galleries/video-lectures/

### Introduction
Lively lectures on first-order equations, oscillations, Laplace transforms, systems and nonlinear equations.

### Quiz
**Multiple choice.** Which topic does 18.03 cover?
- Oscillations ✓
- Shakespeare
- Banking

**Multiple choice.** Who gives the lectures?
- Arthur Mattuck ✓
- Grant Sanderson
- Walter Strauss

**Multiple choice.** Which university made them?
- MIT ✓
- Cornell
- Oxford

**Multiple choice.** Is “MIT 18.03 Differential Equations” free?
- Yes ✓
- No
- Only at MIT

## Notes on Diffy Qs
- id: de6 · type: read · creator: Jiří Lebl · length: about 40 hours
- access: free | free online
- link: https://jirka.org/diffyqs/

### Introduction
A free textbook covering first- and second-order equations, systems, Fourier series, PDEs and more.

### Quiz
**Multiple choice.** What does “Diffy Qs” refer to?
- Differential equations ✓
- A dance
- A drink

**Multiple choice.** Which topic does it cover?
- Fourier series ✓
- Cooking
- History

**Multiple choice.** Who wrote “Notes on Diffy Qs”?
- Jiří Lebl ✓
- James Gleick
- Boyce

**Multiple choice.** Is “Notes on Diffy Qs” free?
- Yes ✓
- No
- Only in print

## Paul's Online Math Notes
- id: de7 · type: read · creator: Paul Dawkins, Lamar University · length: about 20 hours
- access: free | free online
- link: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

### Introduction
Clear notes and worked examples on separable, linear and exact equations, and models such as mixing tanks and population growth.

### Quiz
**Multiple choice.** Which type of equation is covered?
- Separable ✓
- Musical
- Chemical only

**Multiple choice.** Which model is included?
- Mixing tanks ✓
- Fashion trends
- Recipes

**Multiple choice.** Who wrote the notes?
- Paul Dawkins ✓
- Paul Erdős
- Paul McCartney

**Multiple choice.** Is “Paul's Online Math Notes” free?
- Yes ✓
- No
- Only for students

## Euler's method
- id: de8 · type: read · creator: Lebl, *Notes on Diffy Qs*, section 1.7 · year: 1768 · length: about 3 hours
- access: free | free online
- link: https://jirka.org/diffyqs/html/numer_section.html

### Introduction
Step forward along the slope a little at a time; smaller steps give better approximations, at more computing cost.

### Quiz
**Multiple choice.** How does Euler's method move?
- Along the slope in small steps ✓
- By guessing
- Backwards only

**Multiple choice.** What do smaller steps give?
- Better approximations ✓
- Worse ones
- No change

**Multiple choice.** Who described the method?
- Leonhard Euler ✓
- Lorenz
- Fourier

**Multiple choice.** Is the section free?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a cooling cup of coffee and test your model against real measurements.
2. Solve a population model and explain its long-run behaviour.
3. Code Euler's method and see how step size changes the error.

---

# Stage 3: Oscillations and Systems
level: Reader
intent: Vibrations, transforms and phase portraits.
gate: Score 70% or more across this stage's quizzes.
covers: differential-equations, linear-algebra

This stage covers second-order equations and oscillations, Laplace transforms, linear systems and phase portraits, and a standard textbook.

## Oscillations, damping and resonance
- id: de9 · type: read · creator: Lebl, chapter 2, and MIT 18.03 · length: about 8 hours
- access: free | free online
- link: https://jirka.org/diffyqs/

### Introduction
Springs, pendulums and circuits oscillate; damping makes vibrations die out, and forcing near the natural frequency causes resonance.

### Quiz
**Multiple choice.** What does damping do?
- Makes vibrations die out ✓
- Makes them grow forever
- Nothing

**Multiple choice.** What causes resonance?
- Forcing near the natural frequency ✓
- Cold weather
- Silence

**Multiple choice.** What actually destroyed the Tacoma Narrows Bridge?
- Aeroelastic flutter ✓
- Simple resonance from marching
- An earthquake

**Multiple choice.** Are these resources free?
- Yes ✓
- No
- Only at MIT

## Laplace transforms
- id: de10 · type: watch · creator: MIT 18.03 lectures and Lebl, chapter 6 · length: about 8 hours
- access: free | free online
- link: https://www.ocw.mit.edu/courses/18-03-differential-equations-spring-2010/resources/lecture-19-introduction-to-the-laplace-transform/

### Introduction
The Laplace transform turns differential equations into algebra, making switched and impulsive inputs easy to handle.

### Quiz
**Multiple choice.** What does the Laplace transform turn equations into?
- Algebra ✓
- Poetry
- Graphs only

**Multiple choice.** Which inputs does it handle well?
- Switched and impulsive inputs ✓
- Only constant inputs
- None

**Multiple choice.** Which field uses it heavily?
- Engineering ✓
- Painting
- Law

**Multiple choice.** Is “Laplace transforms” free?
- Yes ✓
- No
- Only in print

## Systems and phase portraits
- id: de11 · type: read · creator: Lebl, chapter 3 · length: about 10 hours
- access: free | free online
- link: https://jirka.org/diffyqs/

### Introduction
Systems of linear equations are solved with eigenvalues; phase portraits show whether solutions spiral, settle or fly away.

### Quiz
**Multiple choice.** What solves linear systems?
- Eigenvalues and eigenvectors ✓
- Guessing
- Fourier only

**Multiple choice.** What do phase portraits show?
- How solutions behave over time ✓
- Portraits of mathematicians
- Nothing

**Multiple choice.** What do complex eigenvalues produce?
- Spirals or cycles ✓
- Straight lines only
- Nothing

**Multiple choice.** Is the chapter free?
- Yes ✓
- No
- Only for students

## Elementary Differential Equations and Boundary Value Problems
- id: de12 · type: read · creator: William Boyce and Richard DiPrima · year: 1965 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A long-standing standard textbook covering methods, systems, numerical methods, stability and boundary value problems.

### Quiz
**Multiple choice.** What kind of book is it?
- A standard textbook ✓
- A novel
- A cookbook

**Multiple choice.** Which topic does “Elementary Differential Equations and Boundary Value Problems” cover?
- Stability ✓
- Fashion
- Music

**Multiple choice.** Who wrote “Elementary Differential Equations and Boundary Value Problems”?
- Boyce and DiPrima ✓
- Strogatz and Gleick
- Lebl and Dawkins

**Multiple choice.** When was the first edition published?
- 1965 ✓
- 2003
- 1822

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a car's suspension as a damped oscillator.
2. Solve a circuit equation with a Laplace transform.
3. Draw phase portraits for each type of eigenvalue.

---

# Stage 4: Nonlinear Dynamics and Chaos
level: Connoisseur
intent: When equations surprise us.
gate: Score 70% or more across this stage's quizzes.
covers: dynamical-systems, mathematical-modelling

This stage explores nonlinear systems: Strogatz's classic, Lorenz's discovery, predators and prey, and epidemic models.

## Nonlinear Dynamics and Chaos
- id: de13 · type: read · creator: Steven Strogatz · year: 1994 · length: about 50 hours
- access: free-and-paid | lectures are free

### Introduction
A celebrated textbook with free recorded lectures on fixed points, bifurcations, limit cycles, chaos and fractals.

### Quiz
**Multiple choice.** What is a bifurcation?
- A sudden change in behaviour as a parameter changes ✓
- A fork in a road only
- A type of fish

**Multiple choice.** What is a limit cycle?
- An isolated closed orbit ✓
- A bicycle
- An endless loop of code

**Multiple choice.** Who wrote the book?
- Steven Strogatz ✓
- James Gleick
- Arthur Mattuck

**Multiple choice.** Are the lectures free?
- Yes ✓
- No
- Only at Cornell

## Deterministic Nonperiodic Flow
- id: de14 · type: read · creator: Edward Lorenz, *Journal of the Atmospheric Sciences* · year: 1963 · length: about 3 hours
- access: free-and-paid | widely available free

### Introduction
Lorenz's three equations showed that simple deterministic systems can be unpredictable: tiny changes grow exponentially.

### Quiz
**Multiple choice.** What did Lorenz show?
- Simple deterministic systems can be unpredictable ✓
- Weather is perfectly predictable
- Nothing

**Multiple choice.** How many equations are in his system?
- Three ✓
- One
- One hundred

**Multiple choice.** What happens to tiny changes?
- They grow exponentially ✓
- They vanish
- They stay tiny

**Multiple choice.** When was the paper published?
- 1963 ✓
- 1987
- 1890

## Predators and prey
- id: de15 · type: read · creator: Lotka–Volterra explainers and Strogatz's lectures · year: 1925–1926 · length: about 3 hours
- access: free | free online

### Introduction
The Lotka–Volterra equations make predator and prey numbers cycle, rising and falling out of step.

### Quiz
**Multiple choice.** What do predator and prey numbers do in the model?
- Cycle out of step ✓
- Stay constant
- Both grow forever

**Multiple choice.** Who developed the model?
- Lotka and Volterra ✓
- Newton and Leibniz
- Runge and Kutta

**Multiple choice.** What field uses the model?
- Ecology ✓
- Accounting
- Linguistics

**Multiple choice.** Are the explainers free?
- Yes ✓
- No
- Only for biologists

## The SIR epidemic model
- id: de16 · type: read · creator: Kermack and McKendrick (1927) and free explainers · year: 1927 · length: about 3 hours
- access: free | free online
- link: https://math.unm.edu/~sulsky/mathcamp/KermackMcKendrick1927.pdf

### Introduction
Three equations for susceptible, infected and recovered people show epidemic waves and the herd immunity threshold.

### Quiz
**Multiple choice.** What does SIR stand for?
- Susceptible, infected, recovered ✓
- Safe, ill, rested
- Slow, intense, rapid

**Multiple choice.** What threshold does the model reveal?
- Herd immunity ✓
- Boiling point
- Speed limit

**Multiple choice.** Who published the model?
- Kermack and McKendrick ✓
- Lorenz
- Fourier

**Multiple choice.** When was “The SIR epidemic model” published?
- 1927 ✓
- 1963
- 1768

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find the fixed points of a nonlinear system and classify their stability.
2. Simulate the Lorenz system and show sensitivity to initial conditions.
3. Fit an SIR model to a real outbreak and discuss its limits.

---

# Stage 5: Partial Differential Equations
level: Specialist
intent: Change in space and time.
gate: Score 70% or more across this stage's quizzes.
covers: differential-equations, mathematical-physics

This stage introduces PDEs: the heat equation and Fourier series, the wave equation, a standard textbook, and an unsolved prize problem.

## But what is a Fourier series?
- id: de17 · type: watch · creator: Grant Sanderson, 3Blue1Brown · year: 2019 · length: about 1 hour
- access: free | free online
- link: https://www.3blue1brown.com/lessons/fourier-series

### Introduction
Fourier series build any reasonable function from sines and cosines, the key to solving the heat equation.

### Quiz
**Multiple choice.** What do Fourier series build functions from?
- Sines and cosines ✓
- Squares
- Letters

**Multiple choice.** Which equation did Fourier use them for?
- The heat equation ✓
- The quadratic
- E = mc²

**Multiple choice.** When did Fourier publish his theory of heat?
- 1822 ✓
- 1687
- 1963

**Multiple choice.** Is the video free?
- Yes ✓
- No
- Only for members

## The wave equation
- id: de18 · type: read · creator: Lebl, chapter 4 · length: about 6 hours
- access: free | free online
- link: https://jirka.org/diffyqs/

### Introduction
Describes vibrating strings, sound and light; solutions are waves travelling in both directions or standing waves.

### Quiz
**Multiple choice.** What does the wave equation describe?
- Vibrating strings, sound and light ✓
- Bank balances
- Weather only

**Multiple choice.** Which solutions appear?
- Travelling and standing waves ✓
- Only straight lines
- None

**Multiple choice.** Is it a PDE?
- Yes ✓
- No
- Only sometimes

**Multiple choice.** Is “The wave equation” free?
- Yes ✓
- No
- Only in print

## Partial Differential Equations: An Introduction
- id: de19 · type: read · creator: Walter A. Strauss · year: 1992 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard first textbook on the heat, wave and Laplace equations, Fourier methods and boundary problems.

### Quiz
**Multiple choice.** Which equation is covered?
- Laplace's equation ✓
- The equation of a line only
- None

**Multiple choice.** Which methods does it use?
- Fourier methods ✓
- Astrology
- Only guessing

**Multiple choice.** Who wrote “Partial Differential Equations: An Introduction”?
- Walter A. Strauss ✓
- Boyce
- Strogatz

**Multiple choice.** When was “Partial Differential Equations: An Introduction” published?
- 1992 ✓
- 1965
- 1822

## The Navier–Stokes Millennium Problem
- id: de20 · type: read · creator: Clay Mathematics Institute · year: 2000 · length: about 2 hours
- access: free | free online
- link: https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf

### Introduction
Do the equations of fluid flow always have smooth solutions in three dimensions? Nobody knows, and the answer is worth $1 million.

### Quiz
**Multiple choice.** What do the Navier–Stokes equations describe?
- Fluid flow ✓
- Planet orbits
- Prices

**Multiple choice.** Is the smoothness problem solved?
- No ✓
- Yes
- It was never asked

**Multiple choice.** What is the prize?
- $1 million ✓
- A gold medal
- Nothing

**Multiple choice.** Who offers it?
- The Clay Mathematics Institute ✓
- FIFA
- NASA

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Solve the heat equation on a rod with Fourier series.
2. Explain why a guitar string sounds the notes it does.
3. Why are the Navier–Stokes equations so hard?

---

# Stage 6: Computation and Applications
level: Expert
intent: Equations at work.
gate: Score 70% or more across this stage's quizzes.
covers: numerical-analysis, mathematical-biology, climate-modelling

The final stage covers numerical solvers, mathematical biology, climate models and the finite element method.

## Solving ODEs with SciPy
- id: de21 · type: read · creator: SciPy documentation for solve_ivp · length: about 4 hours
- access: free | free online
- link: https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html

### Introduction
Modern solvers use adaptive Runge–Kutta methods that change step size to keep errors small.

### Quiz
**Multiple choice.** Which method family does solve_ivp use by default?
- Runge–Kutta ✓
- Bubble sort
- Guessing

**Multiple choice.** What does adaptive mean here?
- The step size changes to control error ✓
- It never changes
- It adapts colours

**Multiple choice.** Which library provides solve_ivp?
- SciPy ✓
- A cookbook
- None

**Multiple choice.** Is SciPy free?
- Yes ✓
- No
- Only for universities

## Mathematical Biology
- id: de22 · type: read · creator: James D. Murray · year: 1989 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic on differential equation models in biology, from populations and epidemics to animal coat patterns.

### Quiz
**Multiple choice.** Which pattern does Murray model?
- Animal coat patterns ✓
- Wallpaper
- Traffic lights

**Multiple choice.** What kind of models does the book use?
- Differential equations ✓
- Only words
- No models

**Multiple choice.** Who wrote “Mathematical Biology”?
- James D. Murray ✓
- Walter Strauss
- Jiří Lebl

**Multiple choice.** When was “Mathematical Biology” published?
- 1989 ✓
- 1963
- 2019

## How climate models work
- id: de23 · type: read · creator: Carbon Brief Q&A · year: 2018 · length: about 2 hours
- access: free | free online

### Introduction
Climate models solve equations for air, ocean, ice and land on a 3D grid, stepping forward in time on supercomputers.

### Quiz
**Multiple choice.** What do climate models solve equations on?
- A 3D grid ✓
- A chessboard
- Paper only

**Multiple choice.** Which parts of the Earth do they include?
- Air, ocean, ice and land ✓
- Only the air
- Only cities

**Multiple choice.** Where do they run?
- On supercomputers ✓
- On calculators
- Nowhere

**Multiple choice.** Is the Q&A free?
- Yes ✓
- No
- Only for scientists

## The FEniCS tutorial
- id: de24 · type: course · creator: FEniCS Project · length: about 10 hours
- access: free | free online
- link: https://link.springer.com/book/10.1007/978-3-319-52462-7

### Introduction
Solve PDEs such as heat flow and elasticity on complex shapes with the finite element method in Python.

### Quiz
**Multiple choice.** Which method does FEniCS use?
- The finite element method ✓
- The scientific method only
- Guessing

**Multiple choice.** Which problems can it solve?
- Heat flow and elasticity ✓
- Crosswords
- Sudoku only

**Multiple choice.** Which language does it use?
- Python ✓
- Latin
- French

**Multiple choice.** Is “The FEniCS tutorial” free?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare Euler's method with an adaptive solver on the same problem.
2. Build and simulate a model from biology or ecology.
3. What makes climate models trustworthy, and what are their limits?

---

# Final mastery check

Finishing all six stages gives you a strong command of differential equations. To earn the **Ascent Mastery: Differential Equations** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen ODEs and a simple PDE by hand.
3. **Modelling project.** Build, solve numerically and test a model of a real system.
4. **Capstone report.** 2,500 words on one of the Stage 6 questions. Strong reports are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “What is the butterfly effect, really?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Calculus | Stage 1 | The Calculus path | Free + paid |
| Linear algebra | Stage 3 | The Linear algebra path | Free + paid |
| Physics | Stage 3 | The Physics path | Free + paid |

# Bridges to other subjects

- **Physics:** motion, heat and waves.
- **Engineering:** circuits and vibrations.
- **Biology:** populations and epidemics.
- **Climate science:** Earth system models.
- **Economics:** growth models.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians and applied mathematics teachers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
