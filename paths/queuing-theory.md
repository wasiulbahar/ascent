---
path: Queuing theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Queuing theory

The mathematics of waiting: why lines form even when there is spare capacity, Little's law, the classic single-server formulas, networks of queues, the performance of computers and the internet, call centres and hospitals, and modern load balancing. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free lecture notes, a free MIT course, a free classic book on computer performance and many free papers cover the core. You need a first course in probability; free simulation in Python or a spreadsheet is all the software you need.

# About queuing theory

Queuing theory studies systems where customers, calls, data packets or patients arrive at random and wait for service. It explains why waiting time explodes as a server gets busy, how many servers are needed, and how to share work between them.

This path starts with the psychology of waiting and free lecture notes, learns the classic formulas and Little's law, studies networks of queues and the birth of the internet, measures computer systems, applies queues to call centres and hospitals, and ends with load balancing, scheduling and current research.

**Trivia**
- The unit of telephone traffic, the erlang, is named after Agner Krarup Erlang, who studied calls at the Copenhagen Telephone Company.
- Little's law says the average number in a system equals the arrival rate times the average time spent there, for almost any stable system.
- Leonard Kleinrock's queuing models of data networks helped shape the ARPANET, the forerunner of the internet.
- Sending each job to the shorter of just two randomly chosen queues cuts waiting dramatically compared with choosing one at random.

### Timeline
- **1909 · Agner Krarup Erlang** applies probability to telephone calls.
- **1930 · Felix Pollaczek** solves the single-server queue with general service times.
- **1953 · David Kendall** introduces the notation for queues.
- **1957 · James Jackson** shows networks of queues can have simple solutions.
- **1961 · John Little** proves Little's law.
- **1961 · John Kingman** gives a heavy-traffic formula for waiting time.
- **1964 · Leonard Kleinrock** publishes *Communication Nets*.
- **1975 · Baskett, Chandy, Muntz and Palacios** extend product-form networks to many customer classes.
- **1981 · Shlomo Halfin and Ward Whitt** describe heavy traffic with many servers.
- **2013 · Jeffrey Dean and Luiz André Barroso** describe tail latency at scale.

# What you will be able to do

At the end of this path you will know queuing theory the way a strong undergraduate course expects. You will be able to:

- **Use the basics:** Kendall notation, Little's law and utilisation.
- **Solve classic queues:** M/M/1, M/M/c and M/G/1 with the Pollaczek–Khinchine formula.
- **Analyse networks:** Jackson networks, closed networks and mean value analysis.
- **Measure systems:** throughput, response time and tail latency in computers and networks.
- **Design service:** staffing, priority, scheduling and load balancing.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and engineers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why we wait.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, probability-theory

Begin with a classic essay on how waiting feels, a short video on supermarket lines, free lecture notes and a free MIT course.

## The Psychology of Waiting Lines
- id: qii1 · type: read · creator: David Maister · year: 1985 · length: about 1 hour
- access: free | free online

### Introduction
A short, famous essay on why the same wait can feel long or short, with rules such as “occupied time feels shorter than unoccupied time”.

### Quiz
**Multiple choice.** What does Maister's essay study about waiting?
- How it feels ✓
- How to build roads
- How to cook

**Multiple choice.** According to Maister, how does occupied time feel?
- Shorter than unoccupied time ✓
- Longer than unoccupied time
- Exactly the same

**Multiple choice.** What kind of work is “The Psychology of Waiting Lines”?
- A short essay ✓
- A long novel
- A film

**Multiple choice.** Which year goes with “The Psychology of Waiting Lines”?
- 1985 ✓
- 1961
- 2010

## Why the other line is likely to move faster
- id: qii2 · type: watch · creator: Bill Hammack, engineerguy · length: about 10 minutes
- access: free | free online
- link: https://engineerguy.com/comm/4022.htm

### Introduction
A short video showing why a single line feeding several cashiers beats separate lines, and why your line so often seems slowest.

### Quiz
**Multiple choice.** Which arrangement does Hammack's video favour at the checkout?
- One line feeding several cashiers ✓
- One cashier per customer
- No lines at all

**Multiple choice.** In Hammack's video, why does your own line often seem slowest?
- With several lines, odds favour another being faster ✓
- Cashiers dislike you
- Clocks run slow

**Multiple choice.** What is Bill Hammack known as online?
- The engineer guy ✓
- The cooking guy
- The space guy

**Multiple choice.** How long is Hammack's queuing video?
- About ten minutes ✓
- About ten hours
- About ten days

## Queueing Systems
- id: qii3 · type: read · creator: Ivo Adan and Jacques Resing, Eindhoven University of Technology · year: 2015 · length: about 20 hours
- access: free | free online
- link: https://www.win.tue.nl/~iadan/4t400/queueing.pdf

### Introduction
Free lecture notes covering Little's law, the M/M/1 queue, the M/G/1 queue and priority systems, with exercises and solutions.

### Quiz
**Multiple choice.** Which Dutch university produced Adan and Resing's notes?
- Eindhoven University of Technology ✓
- Oxford University
- Seoul National University

**Multiple choice.** Which queue with exponential times do Adan and Resing's notes cover first?
- The M/M/1 queue ✓
- The bus queue
- The ticket queue

**Multiple choice.** What do Adan and Resing's notes include besides theory?
- Exercises and solutions ✓
- Recipes
- Song lyrics

**Multiple choice.** Which year goes with the 2015 version of Adan and Resing's notes?
- 2015 ✓
- 2013
- 1985

## Discrete Stochastic Processes (6.262)
- id: qii4 · type: course · creator: Robert Gallager, MIT OpenCourseWare · year: 2011 · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/

### Introduction
Free MIT lectures on Poisson processes, Markov chains and renewal theory, the probability tools behind queues.

### Quiz
**Multiple choice.** Which process models random arrivals in Gallager's course?
- The Poisson process ✓
- The legal process
- The baking process

**Multiple choice.** Which chains does MIT 6.262 teach?
- Markov chains ✓
- Gold chains
- Supply chains

**Multiple choice.** Who teaches MIT's 6.262 stochastic processes course?
- Robert Gallager ✓
- Leonard Kleinrock
- John Little

**Multiple choice.** Which year goes with the 6.262 recordings?
- 2011 ✓
- 2015
- 1999

---

# Stage 2: Classic Queues
level: Explorer
intent: The formulas behind the wait.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, probability-theory

This stage covers Pollaczek's single-server queue, Little's law fifty years on, Kingman's heavy-traffic formula and a standard textbook.

## Über eine Aufgabe der Wahrscheinlichkeitstheorie
- id: qii5 · type: read · creator: Felix Pollaczek, *Mathematische Zeitschrift* · year: 1930 · length: about 3 hours
- access: free-and-paid | free scans are available online

### Introduction
Pollaczek solved the waiting time of a single-server queue with any service-time distribution, later joined to Khinchin's name.

### Quiz
**Multiple choice.** Which formula joins Pollaczek's name with Khinchin's?
- The Pollaczek–Khinchine formula ✓
- The Black–Scholes formula
- The Erlang C formula

**Multiple choice.** How many servers does Pollaczek's 1930 queue have?
- One ✓
- Two
- Infinitely many

**Multiple choice.** Which language did Pollaczek write his 1930 paper in?
- German ✓
- Danish
- Russian

**Multiple choice.** Which year goes with Pollaczek's paper in the *Mathematische Zeitschrift*?
- 1930 ✓
- 1909
- 1953

## Little's Law as Viewed on Its 50th Anniversary
- id: qii6 · type: read · creator: John Little, *Operations Research* · year: 2011 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Little looks back on his famous law, its proof, its uses in factories, hospitals and computers, and its limits.

### Quiz
**Multiple choice.** Which anniversary of his law does John Little mark in this article?
- The 50th ✓
- The 10th
- The 100th

**Multiple choice.** Where does Little say his law is used?
- Factories, hospitals and computers ✓
- Only in theory
- Only on farms

**Multiple choice.** Which journal published Little's anniversary article?
- *Operations Research* ✓
- *Mathematische Zeitschrift*
- *Science*

**Multiple choice.** Which year goes with Little's anniversary article?
- 2011 ✓
- 1961
- 2013

## The Single Server Queue in Heavy Traffic
- id: qii7 · type: read · creator: John Kingman, *Mathematical Proceedings of the Cambridge Philosophical Society* · year: 1961 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Kingman gave a simple approximation showing waiting time grows sharply as a server's utilisation approaches one hundred per cent.

### Quiz
**Multiple choice.** What happens to waiting time as utilisation nears one hundred per cent, by Kingman's formula?
- It grows sharply ✓
- It falls to zero
- It stays the same

**Multiple choice.** What kind of result did Kingman give?
- A simple approximation ✓
- An exact census
- A legal ruling

**Multiple choice.** Which society's proceedings published Kingman's paper?
- The Cambridge Philosophical Society ✓
- The Royal Ballet
- The Geological Society

**Multiple choice.** Which year goes with Kingman's heavy-traffic paper?
- 1961 ✓
- 1930
- 1981

## Fundamentals of Queueing Theory
- id: qii8 · type: read · creator: Donald Gross and Carl Harris · year: 1974 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook, now in later editions, covering birth–death queues, priority systems, networks and simulation.

### Quiz
**Multiple choice.** Which kind of queues does Gross and Harris's textbook model with births and deaths?
- Birth–death queues ✓
- Hospital wards only
- Bird flocks

**Multiple choice.** What method does “Fundamentals of Queueing Theory” use besides formulas?
- Simulation ✓
- Astrology
- Interviews

**Multiple choice.** Is Gross and Harris's book still updated?
- Yes, in later editions ✓
- No, never reprinted
- Only as a film

**Multiple choice.** Which year goes with the first edition of “Fundamentals of Queueing Theory”?
- 1974 ✓
- 1961
- 1985

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Derive the average waiting time in an M/M/1 queue.
2. Use Little's law to estimate waiting time in a real queue you join.
3. Explain why waiting grows so fast as a server becomes nearly fully busy.

---

# Stage 3: Networks of Queues
level: Reader
intent: From telephones to the internet.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, computer-networks

This stage covers Jackson networks, Kleinrock's textbook, networks with many customer classes and Kelly's free book on reversibility.

## Networks of Waiting Lines
- id: qii9 · type: read · creator: James Jackson, *Operations Research* · year: 1957 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Jackson showed that a network of queues can behave as if each station were an independent queue, a surprising and useful result.

### Quiz
**Multiple choice.** How can each station in Jackson's network be treated?
- As an independent queue ✓
- As closed forever
- As a single customer

**Multiple choice.** What kind of result did Jackson find?
- Surprising and useful ✓
- Useless
- Impossible

**Multiple choice.** Which journal published “Networks of Waiting Lines”?
- *Operations Research* ✓
- *Biometrika*
- *Nature*

**Multiple choice.** Which year goes with “Networks of Waiting Lines”?
- 1957 ✓
- 1953
- 1975

## Queueing Systems, Volume 1: Theory
- id: qii10 · type: read · creator: Leonard Kleinrock · year: 1975 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic textbook by a pioneer of the internet, covering Markov queues, the M/G/1 queue and the tools for networks.

### Quiz
**Multiple choice.** Which network was Kleinrock a pioneer of?
- The internet ✓
- The railway
- The canal system

**Multiple choice.** Which single-server queue with general service is a highlight of Kleinrock's book?
- The M/G/1 queue ✓
- The D/D/0 queue
- The Z/Z/Z queue

**Multiple choice.** What kind of book is “Queueing Systems, Volume 1”?
- A classic textbook ✓
- A comic
- A poetry book

**Multiple choice.** Which year goes with Kleinrock's “Queueing Systems, Volume 1”?
- 1975 ✓
- 1964
- 1957

## Open, Closed, and Mixed Networks of Queues with Different Classes of Customers
- id: qii11 · type: read · creator: Forest Baskett, K. Mani Chandy, Richard Muntz and Fernando Palacios, *Journal of the ACM* · year: 1975 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The BCMP theorem extended simple product-form solutions to networks with several customer classes and service disciplines.

### Quiz
**Multiple choice.** Which theorem is named after Baskett, Chandy, Muntz and Palacios?
- The BCMP theorem ✓
- The CAP theorem
- The PCP theorem

**Multiple choice.** What form of solution did the BCMP theorem extend?
- Product form ✓
- Sonnet form
- Tax form

**Multiple choice.** What did BCMP networks allow several of?
- Customer classes ✓
- Weather systems
- Languages

**Multiple choice.** Which year goes with the BCMP paper?
- 1975 ✓
- 1957
- 1980

## Reversibility and Stochastic Networks
- id: qii12 · type: read · creator: Frank Kelly · year: 1979 · length: about 30 hours
- access: free | free online
- link: https://www.statslab.cam.ac.uk/~frank/BOOKS/kelly_book.html

### Introduction
Kelly's book explains why many networks have simple solutions using time reversal, and is now free from its author.

### Quiz
**Multiple choice.** Which idea about running a process backwards does Kelly use?
- Time reversal ✓
- Time travel
- Reverse engineering of cars

**Multiple choice.** Who makes Kelly's book available now?
- Its author, for free ✓
- Nobody
- Only one library

**Multiple choice.** Which country's university was Frank Kelly based at?
- The United Kingdom ✓
- Brazil
- India

**Multiple choice.** Which year goes with “Reversibility and Stochastic Networks”?
- 1979 ✓
- 1975
- 1957

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Solve a two-station Jackson network by hand.
2. Explain how Kleinrock's queuing ideas supported packet switching.
3. Explain why reversibility makes some networks easy to solve.

---

# Stage 4: Computer Performance
level: Connoisseur
intent: Making machines respond fast.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, computer-science

This stage covers a free classic on system performance, mean value analysis, a modern textbook and the problem of slow responses at scale.

## Quantitative System Performance
- id: qii13 · type: read · creator: Edward Lazowska, John Zahorjan, G. Scott Graham and Kenneth Sevcik · year: 1984 · length: about 30 hours
- access: free | free online
- link: https://homes.cs.washington.edu/~lazowska/qsp/

### Introduction
A classic book on modelling computer systems as queuing networks, now free from the University of Washington.

### Quiz
**Multiple choice.** How does “Quantitative System Performance” model computer systems?
- As queuing networks ✓
- As poems
- As maps

**Multiple choice.** Which university hosts the free version of Lazowska and colleagues' book?
- The University of Washington ✓
- The University of Tokyo
- Cairo University

**Multiple choice.** Who led “Quantitative System Performance”?
- Edward Lazowska ✓
- Leonard Kleinrock
- Frank Kelly

**Multiple choice.** Which year goes with “Quantitative System Performance”?
- 1984 ✓
- 1979
- 2013

## Mean-Value Analysis of Closed Multichain Queuing Networks
- id: qii14 · type: read · creator: Martin Reiser and Stephen Lavenberg, *Journal of the ACM* · year: 1980 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Reiser and Lavenberg gave a simple recursive method for average performance of closed networks, now called mean value analysis.

### Quiz
**Multiple choice.** Which method did Reiser and Lavenberg introduce?
- Mean value analysis ✓
- Fourier analysis
- Content analysis

**Multiple choice.** What kind of networks does mean value analysis handle?
- Closed networks ✓
- Social networks only
- Road networks only

**Multiple choice.** How does mean value analysis work?
- Recursively, adding one customer at a time ✓
- By drawing pictures
- By flipping coins

**Multiple choice.** Which year goes with the mean value analysis paper?
- 1980 ✓
- 1984
- 1975

## Performance Modeling and Design of Computer Systems
- id: qii15 · type: read · creator: Mor Harchol-Balter · year: 2013 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A lively textbook on queuing theory for computer scientists, with surprising results about scheduling and server farms.

### Quiz
**Multiple choice.** Who is the audience for Harchol-Balter's textbook?
- Computer scientists ✓
- Florists
- Lawyers

**Multiple choice.** Which systems with many machines does Harchol-Balter's book study?
- Server farms ✓
- Wind farms
- Fish farms

**Multiple choice.** What kind of results does the book highlight?
- Surprising results about scheduling ✓
- Sports results
- Election results

**Multiple choice.** Which year goes with “Performance Modeling and Design of Computer Systems”?
- 2013 ✓
- 1984
- 2001

## The Tail at Scale
- id: qii16 · type: read · creator: Jeffrey Dean and Luiz André Barroso, *Communications of the ACM* · year: 2013 · length: about 1 hour
- access: free | free online

### Introduction
Two Google engineers explain why rare slow responses dominate large services and how to design around them.

### Quiz
**Multiple choice.** Which company did Dean and Barroso work for?
- Google ✓
- IBM
- Toyota

**Multiple choice.** What dominates large services, according to “The Tail at Scale”?
- Rare slow responses ✓
- Fast responses
- Advertising

**Multiple choice.** Which magazine published “The Tail at Scale”?
- *Communications of the ACM* ✓
- *Operations Research*
- *Vogue*

**Multiple choice.** Which year goes with “The Tail at Scale”?
- 2013 ✓
- 1980
- 2001

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model a web server as a queue and predict response time as traffic rises.
2. Use mean value analysis on a small closed network.
3. Explain why the slowest one per cent of responses matters for large services.

---

# Stage 5: Service Systems
level: Specialist
intent: Call centres, hospitals and fairness.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, operations-research-and-decision-science

This stage covers staffing with many servers, call centres, hospital queues and fairness in waiting.

## Heavy-Traffic Limits for Queues with Many Exponential Servers
- id: qii17 · type: read · creator: Shlomo Halfin and Ward Whitt, *Operations Research* · year: 1981 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Halfin and Whitt found the regime where large systems are both busy and responsive, the basis of the square-root staffing rule.

### Quiz
**Multiple choice.** Which staffing rule rests on Halfin and Whitt's regime?
- The square-root staffing rule ✓
- The golden rule
- The one-in-ten rule

**Multiple choice.** What are large systems in the Halfin–Whitt regime?
- Both busy and responsive ✓
- Empty
- Always overloaded

**Multiple choice.** How many servers do Halfin and Whitt's queues have?
- Many ✓
- Exactly one
- None

**Multiple choice.** Which year goes with Halfin and Whitt's heavy-traffic paper?
- 1981 ✓
- 1961
- 2003

## Telephone Call Centers: Tutorial, Review, and Research Prospects
- id: qii18 · type: read · creator: Noah Gans, Ger Koole and Avishai Mandelbaum, *Manufacturing & Service Operations Management* · year: 2003 · length: about 4 hours
- access: free-and-paid | a free copy is available

### Introduction
A survey of call centre operations: forecasting calls, staffing, customers who hang up and routing calls to skilled agents.

### Quiz
**Multiple choice.** Which customers does the call-centre survey say must be modelled?
- Customers who hang up ✓
- Customers who sing
- Customers who never call

**Multiple choice.** Which topic does Gans, Koole and Mandelbaum's survey cover?
- Staffing ✓
- Painting
- Gardening

**Multiple choice.** Which journal published the call-centre survey?
- *Manufacturing & Service Operations Management* ✓
- *Journal of the ACM*
- *Biometrika*

**Multiple choice.** Which year goes with the call-centre survey?
- 2003 ✓
- 1981
- 2006

## Queueing Analysis in Healthcare
- id: qii19 · type: read · creator: Linda Green, in *Patient Flow* (Randolph Hall, editor) · year: 2006 · length: about 3 hours
- access: free | free online

### Introduction
Green shows how queuing models help size hospital beds, emergency departments and clinics, and why high occupancy causes delays.

### Quiz
**Multiple choice.** What does Green show causes delays in hospitals?
- High occupancy ✓
- Low occupancy
- Bright lights

**Multiple choice.** Which hospital resource does Green use queues to size?
- Beds ✓
- Car parks only
- Gift shops

**Multiple choice.** In which edited book does Green's chapter appear?
- *Patient Flow* ✓
- *Red Plenty*
- *Communication Nets*

**Multiple choice.** Which year goes with Green's “Queueing Analysis in Healthcare”?
- 2006 ✓
- 2003
- 2011

## Perspectives on Queues: Social Justice and the Psychology of Queueing
- id: qii20 · type: read · creator: Richard Larson, *Operations Research* · year: 1987 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Larson argues that fairness, such as first come, first served, matters to people in queues as much as the length of the wait.

### Quiz
**Multiple choice.** What does Larson argue matters as much as the length of the wait?
- Fairness ✓
- The colour of the walls
- Music

**Multiple choice.** Which rule of fairness does Larson discuss?
- First come, first served ✓
- Tallest first
- Loudest first

**Multiple choice.** Which journal published Larson's perspectives?
- *Operations Research* ✓
- *Communications of the ACM*
- *Nature*

**Multiple choice.** Which year goes with Larson's “Perspectives on Queues”?
- 1987 ✓
- 1985
- 2006

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Use the square-root rule to staff a call centre for a forecast demand.
2. Explain why hospitals at very high occupancy have long delays.
3. Discuss whether a priority queue in an emergency department is fair.

---

# Stage 6: Modern Queuing
level: Expert
intent: Load balancing, scheduling and research.
gate: Score 70% or more across this stage's quizzes.
covers: queuing-theory, stochastic-optimisation

The final stage covers the power of two choices, throughput-optimal scheduling, limit theorems for queues and current research.

## The Power of Two Choices in Randomized Load Balancing
- id: qii21 · type: read · creator: Michael Mitzenmacher, *IEEE Transactions on Parallel and Distributed Systems* · year: 2001 · length: about 3 hours
- access: free-and-paid | a free version is available
- link: https://www.eecs.harvard.edu/~michaelm/postscripts/tpds2001.pdf

### Introduction
Mitzenmacher shows that checking just two random servers and joining the shorter queue gives huge gains over random assignment.

### Quiz
**Multiple choice.** How many random servers does Mitzenmacher's rule check?
- Two ✓
- One
- All of them

**Multiple choice.** Which queue does a job join under the two-choice rule?
- The shorter one ✓
- The longer one
- A random one

**Multiple choice.** Which journal published Mitzenmacher's load-balancing paper?
- *IEEE Transactions on Parallel and Distributed Systems* ✓
- *Operations Research*
- *Science*

**Multiple choice.** Which year goes with the power-of-two-choices journal paper?
- 2001 ✓
- 1992
- 2013

## Stability Properties of Constrained Queueing Systems and Scheduling Policies for Maximum Throughput in Multihop Radio Networks
- id: qii22 · type: read · creator: Leandros Tassiulas and Anthony Ephremides, *IEEE Transactions on Automatic Control* · year: 1992 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper behind the MaxWeight policy, which serves the queues with the largest backlog-weighted rates to keep wireless networks stable.

### Quiz
**Multiple choice.** Which scheduling policy comes from Tassiulas and Ephremides?
- MaxWeight ✓
- Round robin
- Last in, first out

**Multiple choice.** Which kind of networks did the paper study?
- Multihop radio networks ✓
- Railway networks
- Social networks

**Multiple choice.** What does the policy aim to keep the network?
- Stable ✓
- Silent
- Empty

**Multiple choice.** Which year goes with Tassiulas and Ephremides's paper?
- 1992 ✓
- 2001
- 1981

## Stochastic-Process Limits
- id: qii23 · type: read · creator: Ward Whitt · year: 2002 · length: about 50 hours
- access: free | free online

### Introduction
Whitt's book on approximating queues by simpler limits such as Brownian motion, free from his Columbia University page.

### Quiz
**Multiple choice.** Which continuous process does Whitt use to approximate queues?
- Brownian motion ✓
- Photosynthesis
- Plate tectonics

**Multiple choice.** Where is Whitt's book free?
- On his Columbia University page ✓
- Only in Paris
- Nowhere

**Multiple choice.** Who wrote “Stochastic-Process Limits”?
- Ward Whitt ✓
- Leonard Kleinrock
- John Little

**Multiple choice.** Which year goes with “Stochastic-Process Limits”?
- 2002 ✓
- 1981
- 2013

## Reading current research
- id: qii24 · type: read · creator: *Queueing Systems* journal and arXiv math.PR · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, the main result and whether it was checked by simulation.

### Quiz
**Multiple choice.** What should you note in a queuing paper?
- The model, the main result and any simulation check ✓
- Only the title
- The font size

**Multiple choice.** Which journal is named here for queuing research?
- *Queueing Systems* ✓
- *Vogue*
- *Gardeners' World*

**Multiple choice.** Which arXiv section covers probability?
- math.PR ✓
- hep-ph
- cs.CL

**Multiple choice.** Are math.PR preprints free to read?
- Yes ✓
- No
- Only in libraries

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Simulate random assignment and the two-choice rule and compare waiting times.
2. Explain how MaxWeight keeps a network stable.
3. Summarise a recent queuing paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of queuing theory. To earn the **Ascent Mastery: Queuing theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve ten problems from single queues to networks and staffing.
3. **Simulation project.** Simulate a real queue, such as a clinic or a website, and compare it with theory.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why does a nearly full road jam so suddenly?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Probability | Stage 1 | The Probability path | Free + paid |
| Operations research | Stage 5 | The Operations research path | Free + paid |
| Telecommunications | Stage 3 | The Telecommunications path | Free + paid |

# Bridges to other subjects

- **Computer science:** server performance.
- **Health care:** patient flow.
- **Telecommunications:** network traffic.
- **Transport:** traffic and toll booths.
- **Manufacturing:** production lines.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians and engineers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
