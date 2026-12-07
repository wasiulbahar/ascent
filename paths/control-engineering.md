---
path: Control engineering
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Control engineering

How engineers make systems behave: feedback and its history, modelling dynamic systems, stability, PID control, state space and optimal control, digital, predictive and robust control, and control in society. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free tutorials, open textbooks, free university courses and classic papers cover the core. You need school algebra and some calculus; linear algebra helps from Stage 4. Free Python tools let you simulate every idea. **It is knowledge, not a professional qualification.**

# About control engineering

Control engineering designs systems that measure what is happening and act to keep things on track: thermostats, cruise control, autopilots, robot arms, chemical plants, power grids and insulin pumps. Its central idea is feedback.

This path begins with the history of feedback, teaches how to model dynamic systems, covers stability and PID control, introduces state space, estimation and optimal control, explores digital, predictive and robust control, and ends with control in society and current research.

**Trivia**
- The ancient Greek engineer Ktesibios used a float valve to regulate a water clock more than 2,000 years ago, one of the earliest known feedback devices.
- Harold Black sketched the negative feedback amplifier on a newspaper while riding a ferry to work in 1927.
- James Clerk Maxwell's 1868 paper *On Governors* was one of the first mathematical studies of feedback stability.
- The Kalman filter helped guide the Apollo spacecraft to the Moon and now runs inside almost every phone's navigation system.

### Timeline
- **c. 270 BCE · Ktesibios** regulates a water clock with a float valve.
- **1788 · James Watt** fits a centrifugal governor to a steam engine.
- **1868 · James Clerk Maxwell** analyses governors mathematically.
- **1892 · Aleksandr Lyapunov** publishes his theory of stability.
- **1927 · Harold Black** invents the negative feedback amplifier.
- **1942 · Ziegler and Nichols** publish rules for tuning controllers.
- **1948 · Norbert Wiener** publishes *Cybernetics*.
- **1960 · Rudolf Kálmán** introduces the Kalman filter.
- **1962 · Pontryagin and colleagues** publish the maximum principle in English.
- **1970s · Model predictive control** begins in oil refineries.

# What you will be able to do

At the end of this path you will know control engineering the way a strong undergraduate course expects. You will be able to:

- **Model dynamic systems:** differential equations, transfer functions and block diagrams.
- **Analyse stability and performance:** poles, root locus, Bode plots and margins.
- **Design controllers:** PID control, tuning and loop shaping.
- **Use modern methods:** state space, observers, the Kalman filter, optimal and predictive control.
- **Judge control in the world:** digital implementation, robustness, safety and human roles.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Control engineers and engineering educators from more than one country will confirm them before the path is published. Knowledge only: not a professional qualification.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: The idea of feedback.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, control-theory

Control engineering begins with a simple loop: measure, compare, act. This stage gives you the history of feedback, Maxwell's classic paper, free online tutorials and a free Python library to try ideas yourself.

## The Origins of Feedback Control
- id: bf1 · type: read · creator: Otto Mayr · year: 1970 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
A short history of feedback devices from ancient water clocks to Drebbel's thermostat and Watt's governor.

### Quiz
**Multiple choice.** Who wrote *The Origins of Feedback Control*?
- Otto Mayr ✓
- Norbert Wiener
- Rudolf Kálmán

**Multiple choice.** Which ancient device does Mayr describe as an early feedback system?
- A float-regulated water clock ✓
- A sundial
- An abacus

**Multiple choice.** What did Cornelis Drebbel regulate with feedback, according to Mayr?
- The temperature of an incubator ✓
- The speed of ships
- Radio signals

**Multiple choice.** When was Mayr's history of feedback published?
- 1970 ✓
- 1868
- 1948

## On Governors
- id: bf2 · type: read · creator: James Clerk Maxwell · year: 1868 · length: about 2 hours
- access: free | free online
- link: https://webhomes.maths.ed.ac.uk/~v1ranick/papers/maxwell1

### Introduction
Maxwell's paper on the governors that controlled steam engines was one of the first to ask, mathematically, when a feedback system is stable.

### Quiz
**Multiple choice.** Which devices did Maxwell analyse in 1868?
- Governors that regulated engines ✓
- Telescopes
- Radios

**Multiple choice.** What question did Maxwell's governor paper ask?
- When a feedback system is stable ✓
- How to make steel
- How light bends

**Multiple choice.** Who fitted a centrifugal governor to a steam engine in 1788?
- James Watt ✓
- Isaac Newton
- Harold Black

**Multiple choice.** When did Maxwell publish *On Governors*?
- 1868 ✓
- 1788
- 1927

## Control Tutorials for MATLAB and Simulink
- id: bf3 · type: course · creator: University of Michigan, Carnegie Mellon University and University of Detroit Mercy · length: about 15 hours
- access: free | free online
- link: https://ctms.engin.umich.edu/CTMS/

### Introduction
Free worked tutorials that model and control classic systems such as cruise control, a DC motor and an inverted pendulum, step by step.

### Quiz
**Multiple choice.** Which universities created the Control Tutorials for MATLAB and Simulink?
- Michigan, Carnegie Mellon and Detroit Mercy ✓
- Oxford and Cambridge
- Tokyo and Kyoto

**Multiple choice.** Which classic example appears in the Control Tutorials?
- An inverted pendulum ✓
- A cake recipe
- A poem

**Multiple choice.** What do the Control Tutorials teach you to do with each system?
- Model it and design a controller ✓
- Paint it
- Sell it

**Multiple choice.** Can you use the Control Tutorials website without paying?
- Yes ✓
- No
- Only with a licence

## Python Control Systems Library
- id: bf4 · type: course · creator: python-control developers · length: about 6 hours
- access: free | free online
- link: https://python-control.readthedocs.io/

### Introduction
A free, open-source Python library for transfer functions, step responses, Bode plots and state-space models, so you can test every idea in this path.

### Quiz
**Multiple choice.** What kind of software is the Python Control Systems Library?
- A free, open-source code library ✓
- A paid phone app
- A printed manual

**Multiple choice.** What does a step response show?
- How a system reacts to a sudden change in input ✓
- The steps of a staircase
- A dance

**Multiple choice.** Which plot can python-control draw?
- A Bode plot ✓
- A pie chart of sales
- A family tree

**Multiple choice.** Which model form can python-control handle besides transfer functions?
- State-space models ✓
- Spreadsheets
- Photographs

---

# Stage 2: Modelling and Feedback
level: Explorer
intent: Describing dynamic systems.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, control-theory

This stage teaches how to describe systems with equations, transfer functions and block diagrams, and why negative feedback is so powerful.

## Feedback Control of Dynamic Systems
- id: bf5 · type: read · creator: Gene Franklin, J. David Powell and Abbas Emami-Naeini · year: 1986 · length: about 40 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A leading textbook on modelling, dynamic response, root locus, frequency response and state-space design, with many real examples.

### Quiz
**Multiple choice.** Who wrote *Feedback Control of Dynamic Systems* with Powell and Emami-Naeini?
- Gene Franklin ✓
- Norbert Wiener
- Otto Mayr

**Multiple choice.** What is a transfer function?
- A ratio of output to input in the Laplace domain ✓
- A bank payment
- A computer file

**Multiple choice.** What does a block diagram show?
- How parts of a control system connect ✓
- A city map
- A building plan

**Multiple choice.** When was *Feedback Control of Dynamic Systems* first published?
- 1986 ✓
- 1970
- 1945

## NPTEL control engineering lectures
- id: bf6 · type: course · creator: NPTEL (Indian Institutes of Technology) · length: about 30 hours
- access: free | free online

### Introduction
Free recorded university lectures from India on modelling, time response, steady-state error and stability, with problem sets.

### Quiz
**Multiple choice.** Which country's institutes produce the NPTEL control lectures?
- India ✓
- Germany
- Brazil

**Multiple choice.** What is steady-state error?
- The difference left between output and target after the response settles ✓
- An error in spelling
- Noise in a speaker

**Multiple choice.** What does rise time measure?
- How quickly the output first approaches its target ✓
- The age of a system
- The height of a tower

**Multiple choice.** Are the NPTEL control lectures free?
- Yes ✓
- No
- Only for Indian students

## Stabilized Feedback Amplifiers
- id: bf7 · type: read · creator: Harold S. Black, *Bell System Technical Journal* · year: 1934 · length: about 2 hours
- access: free | free online

### Introduction
Black explains how feeding part of an amplifier's output back negatively trades gain for accuracy and far less distortion, an idea that made long-distance telephony possible.

### Quiz
**Multiple choice.** Who wrote *Stabilized Feedback Amplifiers*?
- Harold S. Black ✓
- Hendrik Bode
- James Watt

**Multiple choice.** What does Black's negative feedback trade gain for?
- Accuracy and less distortion ✓
- More noise
- Higher cost only

**Multiple choice.** Which industry did Black's amplifier transform?
- Long-distance telephony ✓
- Farming
- Shipbuilding

**Multiple choice.** When was Black's feedback amplifier paper published?
- 1934 ✓
- 1927
- 1960

## Network Analysis and Feedback Amplifier Design
- id: bf8 · type: read · creator: Hendrik W. Bode · year: 1945 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
Bode's book introduced the plots of gain and phase against frequency that still carry his name, and the limits on what feedback can achieve.

### Quiz
**Multiple choice.** Which plots carry Bode's name?
- Gain and phase against frequency ✓
- Pie charts
- Maps

**Multiple choice.** Where did Bode work when he developed his methods?
- Bell Labs ✓
- NASA
- Toyota

**Multiple choice.** What do gain and phase margins measure on a Bode plot?
- How far a loop is from instability ✓
- The cost of a design
- The weight of parts

**Multiple choice.** When was Bode's *Network Analysis and Feedback Amplifier Design* published?
- 1945 ✓
- 1934
- 1986

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a car's cruise control as a block diagram.
2. Why does negative feedback reduce distortion?
3. Draw and explain a Bode plot for a simple first-order system.

---

# Stage 3: Stability and PID Control
level: Reader
intent: The workhorse controller.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, control-theory

This stage covers stability tests, root locus and the PID controller, which runs most of the world's industrial control loops.

## PID Controllers: Theory, Design, and Tuning
- id: bf9 · type: read · creator: Karl Johan Åström and Tore Hägglund · year: 1995 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A practical book on proportional, integral and derivative action, integrator windup, filtering derivative noise and tuning methods.

### Quiz
**Multiple choice.** What do the letters PID stand for?
- Proportional, integral, derivative ✓
- Power, input, drive
- Pressure, inlet, drain

**Multiple choice.** What problem does anti-windup solve in Åström and Hägglund's book?
- The integral term growing while the actuator is saturated ✓
- Wind blowing on sensors
- Slow computers

**Multiple choice.** Why is derivative action often filtered?
- It amplifies measurement noise ✓
- It is too slow
- It costs more

**Multiple choice.** When was the edition of Åström and Hägglund's PID book used here published?
- 1995 ✓
- 1942
- 1970

## Optimum Settings for Automatic Controllers
- id: bf10 · type: read · creator: John G. Ziegler and Nathaniel B. Nichols · year: 1942 · length: about 2 hours
- access: free-and-paid | free summaries online

### Introduction
Ziegler and Nichols gave simple rules to tune controllers from a plant test, still taught and still used as a starting point.

### Quiz
**Multiple choice.** Who published tuning rules for controllers in 1942?
- Ziegler and Nichols ✓
- Black and Bode
- Kálmán and Bucy

**Multiple choice.** In the Ziegler–Nichols method, what gain do you look for?
- The gain at which the loop just oscillates ✓
- Zero gain
- The highest possible gain

**Multiple choice.** How are the Ziegler–Nichols rules used today?
- As a starting point for tuning ✓
- They are banned
- Only in toys

**Multiple choice.** When were the Ziegler–Nichols rules published?
- 1942 ✓
- 1934
- 1995

## Graphical Analysis of Control Systems
- id: bf11 · type: read · creator: Walter R. Evans · year: 1948 · length: about 3 hours
- access: free-and-paid | free explainers online

### Introduction
Evans introduced the root locus: a plot of how a closed loop's poles move as gain changes, showing at a glance when a system becomes unstable.

### Quiz
**Multiple choice.** Which method did Walter Evans introduce?
- The root locus ✓
- The Bode plot
- The Kalman filter

**Multiple choice.** What does a root locus plot show?
- How closed-loop poles move as gain changes ✓
- The roots of a plant
- A family tree

**Multiple choice.** Where must the poles lie for a continuous-time system to be stable?
- In the left half of the complex plane ✓
- On the right half
- Anywhere

**Multiple choice.** In which year did Evans publish his graphical method?
- 1948 ✓
- 1868
- 1960

## A Treatise on the Stability of a Given State of Motion
- id: bf12 · type: read · creator: Edward John Routh · year: 1877 · length: about 3 hours
- access: free | free online archive
- link: https://archive.org/details/atreatiseonstab00routgoog

### Introduction
Routh's prize-winning essay gave a test for stability from the coefficients of a polynomial, later matched by Adolf Hurwitz's criterion in 1895.

### Quiz
**Multiple choice.** What does the Routh test check from a polynomial's coefficients?
- Whether a system is stable ✓
- Its colour
- Its price

**Multiple choice.** Which mathematician gave a matching criterion in 1895?
- Adolf Hurwitz ✓
- Isaac Newton
- Norbert Wiener

**Multiple choice.** What prize did Routh's essay win?
- The Adams Prize ✓
- The Nobel Prize
- The Turing Award

**Multiple choice.** When did Routh publish his treatise on stability?
- 1877 ✓
- 1895
- 1948

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Tune a PID controller for a simulated motor and explain each term.
2. Sketch a root locus and say where the system becomes unstable.
3. Why is PID still so widely used?

---

# Stage 4: State Space and Optimal Control
level: Connoisseur
intent: Modern control.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, dynamical-systems

This stage introduces state-space models, controllability and observability, the Kalman filter, and optimal control.

## Control Bootcamp
- id: bf13 · type: watch · creator: Steve Brunton, University of Washington · year: 2017 · length: about 10 hours
- access: free | free online
- link: https://www.youtube.com/playlist?list=PLMrJAkhIeNNR20Mz-VpzgfQs5zrYi085m

### Introduction
A free lecture series on state-space control: eigenvalues, controllability, pole placement, the linear quadratic regulator and the Kalman filter, with code.

### Quiz
**Multiple choice.** Who teaches the *Control Bootcamp* videos?
- Steve Brunton ✓
- Stephen Boyd
- Otto Mayr

**Multiple choice.** What does controllability tell you?
- Whether inputs can steer every state ✓
- Whether a system is cheap
- Whether it is pretty

**Multiple choice.** What does LQR stand for?
- Linear quadratic regulator ✓
- Low quality response
- Long queue relay

**Multiple choice.** Are the *Control Bootcamp* videos free?
- Yes ✓
- No
- Only for students

## A New Approach to Linear Filtering and Prediction Problems
- id: bf14 · type: read · creator: Rudolf E. Kálmán · year: 1960 · length: about 4 hours
- access: free | free online

### Introduction
Kálmán's paper introduced the filter that estimates hidden states from noisy measurements, used from Apollo navigation to phone GPS.

### Quiz
**Multiple choice.** What does the Kalman filter estimate?
- Hidden states from noisy measurements ✓
- Stock prices only
- Exam marks

**Multiple choice.** Which space programme used the Kalman filter for navigation?
- Apollo ✓
- Sputnik
- Voyager only

**Multiple choice.** Which everyday device uses Kalman filtering?
- Phone navigation ✓
- A wooden chair
- A paper book

**Multiple choice.** When was Kálmán's filtering paper published?
- 1960 ✓
- 1948
- 1977

## The Mathematical Theory of Optimal Processes
- id: bf15 · type: read · creator: Lev Pontryagin, Vladimir Boltyanskii, Revaz Gamkrelidze and Evgenii Mishchenko · year: 1962 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The Soviet book that set out Pontryagin's maximum principle, a foundation of optimal control used for rockets, economics and robotics.

### Quiz
**Multiple choice.** Which principle does Pontryagin's book set out?
- The maximum principle ✓
- The uncertainty principle
- The exclusion principle

**Multiple choice.** Which country did Pontryagin and his colleagues work in?
- The Soviet Union ✓
- Japan
- Brazil

**Multiple choice.** What does optimal control seek?
- The best input over time by some measure ✓
- Any input at all
- No input

**Multiple choice.** When was the English edition of Pontryagin's book published?
- 1962 ✓
- 1942
- 1985

## Introduction to Linear Dynamical Systems (EE263)
- id: bf16 · type: course · creator: Stephen Boyd, Stanford University · year: 2008 · length: about 30 hours
- access: free | free online
- link: https://ee263.stanford.edu/archive/

### Introduction
Free Stanford lectures on the linear algebra behind state-space systems: least squares, eigenvalues, the matrix exponential and controllability.

### Quiz
**Multiple choice.** Who teaches Stanford's EE263 lectures?
- Stephen Boyd ✓
- Steve Brunton
- Walter Evans

**Multiple choice.** Which branch of mathematics underpins EE263?
- Linear algebra ✓
- Number theory
- Topology only

**Multiple choice.** What does the matrix exponential describe in EE263?
- How a linear system's state evolves ✓
- Interest rates
- Population of cities

**Multiple choice.** Are the EE263 lectures free?
- Yes ✓
- No
- Only at Stanford

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a state-feedback controller for an inverted pendulum.
2. Explain the Kalman filter without equations.
3. What does optimal mean in optimal control?

---

# Stage 5: Digital, Predictive and Robust Control
level: Specialist
intent: Control in real hardware.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, systems-engineering

This stage covers what happens when controllers run on computers, how model predictive control handles limits, why robustness matters, and Lyapunov's general theory of stability.

## Computer-Controlled Systems
- id: bf17 · type: read · creator: Karl Johan Åström and Björn Wittenmark · year: 1984 · length: about 25 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
How sampling, delays and quantisation change control design, and how to turn continuous controllers into reliable code.

### Quiz
**Multiple choice.** Who wrote *Computer-Controlled Systems* with Åström?
- Björn Wittenmark ✓
- Tore Hägglund
- Richard Murray

**Multiple choice.** What is sampling in a computer-controlled system?
- Measuring the signal at regular time steps ✓
- Tasting food
- Choosing survey people

**Multiple choice.** Which effect of computers does Åström and Wittenmark's book study?
- Delays and quantisation ✓
- Screen colour
- Keyboard layout

**Multiple choice.** When was *Computer-Controlled Systems* first published?
- 1984 ✓
- 1962
- 2017

## Model Predictive Control: Theory, Computation, and Design
- id: bf18 · type: read · creator: James Rawlings, David Mayne and Moritz Diehl · year: 2017 · length: about 25 hours for selected chapters
- access: free | free online from the authors

### Introduction
Model predictive control repeatedly solves an optimisation over a future horizon, which lets it respect limits on inputs and states. The authors give the book away free.

### Quiz
**Multiple choice.** What does model predictive control repeatedly solve?
- An optimisation over a future horizon ✓
- A crossword
- A legal case

**Multiple choice.** What can model predictive control respect that simple PID cannot easily handle?
- Limits on inputs and states ✓
- Colour
- Weather

**Multiple choice.** Where did model predictive control first spread in the 1970s?
- Oil refineries and process plants ✓
- Hospitals
- Schools

**Multiple choice.** Can you download the Rawlings, Mayne and Diehl book free?
- Yes, from the authors ✓
- No
- Only in print

## Feedback Control Theory
- id: bf19 · type: read · creator: John Doyle, Bruce Francis and Allen Tannenbaum · year: 1992 · length: about 15 hours for selected chapters
- access: free | free online

### Introduction
An introduction to robust control: designing loops that keep working when the real plant differs from the model.

### Quiz
**Multiple choice.** What does robust control aim for in *Feedback Control Theory*?
- Loops that work when the plant differs from the model ✓
- The cheapest parts
- The fastest computers

**Multiple choice.** Who co-wrote *Feedback Control Theory* with Francis and Tannenbaum?
- John Doyle ✓
- Hendrik Bode
- Otto Mayr

**Multiple choice.** Why can a controller that works in simulation fail in reality?
- The real plant differs from the model ✓
- Simulations are always perfect
- Reality has no physics

**Multiple choice.** When was *Feedback Control Theory* published?
- 1992 ✓
- 1945
- 2008

## The General Problem of the Stability of Motion
- id: bf20 · type: read · creator: Aleksandr Lyapunov · year: 1892 · length: about 10 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
Lyapunov's thesis showed how to prove stability without solving the equations, by finding an energy-like function that always decreases.

### Quiz
**Multiple choice.** What did Lyapunov show you can prove without solving the equations?
- Stability ✓
- Profit
- Colour

**Multiple choice.** What kind of function does Lyapunov's method look for?
- An energy-like function that always decreases ✓
- A random function
- A periodic function only

**Multiple choice.** Which country was Lyapunov from?
- Russia ✓
- France
- India

**Multiple choice.** When did Lyapunov publish his stability thesis?
- 1892 ✓
- 1868
- 1960

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. What goes wrong when a controller is sampled too slowly?
2. When is model predictive control worth its computing cost?
3. Find a Lyapunov function for a damped pendulum.

---

# Stage 6: Control in the World
level: Expert
intent: People, society and research.
gate: Score 70% or more across this stage's quizzes.
covers: control-engineering, systems-theory

The final stage looks at control beyond machines: cybernetics, humans and automation in spaceflight, the big challenges ahead, and reading current research.

## Cybernetics: Or Control and Communication in the Animal and the Machine
- id: bf21 · type: read · creator: Norbert Wiener · year: 1948 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
Wiener argued that feedback and information link machines, animals and societies, and gave the new field its name.

### Quiz
**Multiple choice.** Who wrote *Cybernetics*?
- Norbert Wiener ✓
- Rudolf Kálmán
- James Maxwell

**Multiple choice.** Which Greek word does the name cybernetics come from?
- The word for a steersman ✓
- The word for a robot
- The word for fire

**Multiple choice.** What did Wiener argue links machines, animals and societies?
- Feedback and information ✓
- Money
- Gravity only

**Multiple choice.** When was *Cybernetics* published?
- 1948 ✓
- 1927
- 1962

## Digital Apollo: Human and Machine in Spaceflight
- id: bf22 · type: read · creator: David A. Mindell · year: 2008 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
How engineers and astronauts argued over automation in the Apollo programme, and why the landings kept a human in the control loop.

### Quiz
**Multiple choice.** Who wrote *Digital Apollo*?
- David A. Mindell ✓
- Norbert Wiener
- Tom Vanderbilt

**Multiple choice.** What did engineers and astronauts argue about, according to *Digital Apollo*?
- How much to automate ✓
- Which songs to play
- Food on board

**Multiple choice.** Where did the Apollo landings keep the human, according to Mindell?
- In the control loop ✓
- On Earth only
- Asleep

**Multiple choice.** When was *Digital Apollo* published?
- 2008 ✓
- 1969
- 1992

## Control for Societal-scale Challenges: Road Map 2030
- id: bf23 · type: read · creator: IEEE Control Systems Society · year: 2023 · length: about 8 hours for selected chapters
- access: free | free online

### Introduction
A report on how control can help with climate change, energy, health, transport and safe autonomy, and the research needed.

### Quiz
**Multiple choice.** Which society produced *Road Map 2030*?
- The IEEE Control Systems Society ✓
- The Royal Ballet
- FIFA

**Multiple choice.** Which challenge does *Road Map 2030* address?
- Climate change and energy ✓
- Fashion trends
- Sports results

**Multiple choice.** What does *Road Map 2030* say is needed?
- New research on control for society ✓
- Nothing
- Fewer engineers

**Multiple choice.** When was *Road Map 2030* published?
- 2023 ✓
- 2008
- 1948

## Reading current research
- id: bf24 · type: read · creator: *IEEE Transactions on Automatic Control*, *Automatica* and arXiv eess.SY · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the system, the assumptions, the guarantee proved and whether it was tested on hardware.

### Quiz
**Multiple choice.** Which arXiv section covers systems and control?
- eess.SY ✓
- math.NT
- q-bio

**Multiple choice.** Why check whether a control method was tested on hardware?
- Simulations can hide real-world problems ✓
- Hardware is always wrong
- It never matters

**Multiple choice.** What should you note in a control paper?
- The assumptions and the guarantee proved ✓
- The font
- Only the title

**Multiple choice.** Do many control papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. How much should a pilot or driver be kept in the loop?
2. Choose a societal challenge and design a feedback loop to help with it.
3. Summarise a recent control paper for an engineer in another field.

---

# Final mastery check

Finishing all six stages makes you a capable student of control engineering. To earn the **Ascent Mastery: Control Engineering** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen problems on modelling, stability, Bode plots and state feedback.
3. **Design project.** Model, simulate and tune a controller for a system of your choice.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “How does cruise control keep a car at a steady speed?”

The certificate needs every stage passed, and is knowledge only: not a professional qualification.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Differential equations | Stage 2 | The Differential equations path | Free + paid |
| Linear algebra | Stage 4 | The Linear algebra path | Free + paid |
| Robotics | Stage 5 | The Robotics path | Free + paid |

# Bridges to other subjects

- **Mathematics:** differential equations and linear algebra.
- **Electrical engineering:** circuits and power.
- **Robotics:** motion and autonomy.
- **Chemical engineering:** process control.
- **Signal processing:** filters and estimation.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by control engineers and engineering educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
