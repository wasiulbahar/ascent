---
path: Expert systems
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Expert systems

Programs that capture human expertise as rules and knowledge: the first systems for chemistry, medicine, geology and computer sales, how rules and inference engines work, reasoning with uncertainty, the boom, critiques and bust, and what rules, logic and knowledge bases do today. About 90 to 130 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free MIT lecture, a free course, free classic papers, a free programming book and a free rule engine cover the core. School algebra and basic logic help; some programming helps in later stages. A laptop and free tools are all you need.

# About expert systems

Expert systems are computer programs that solve problems in a narrow field by using knowledge taken from human experts, usually written as if–then rules and applied by an inference engine. They were the first commercially successful form of artificial intelligence, and their ideas live on in business rules, decision tables and knowledge graphs.

This path starts with a lecture, a free course and two books from the boom years, studies the first expert systems, learns rules, inference and logic programming, handles uncertainty with certainty factors, evidence theory and Bayesian networks, weighs the critiques, and ends with expert systems inside modern software and current research.

**Trivia**
- XCON, an expert system at Digital Equipment Corporation, was reported to save the company tens of millions of dollars a year.
- In a 1979 test, MYCIN's antibiotic choices were rated as good as or better than those of infectious disease specialists.
- Japan's Fifth Generation project chose logic programming, as in Prolog, as the basis for its computers.
- The Cyc project has been writing down everyday common sense by hand since 1984.

### Timeline
- **1956 · The Dartmouth workshop** names the field of artificial intelligence.
- **1965 · Edward Feigenbaum, Joshua Lederberg and colleagues** begin the DENDRAL project at Stanford.
- **1972 · Alain Colmerauer and Philippe Roussel** create Prolog in Marseille.
- **1973 · James Lighthill's report** leads to cuts in AI funding in Britain.
- **1976 · Edward Shortliffe** describes MYCIN for treating blood infections.
- **1980 · Digital Equipment Corporation** puts the R1 (XCON) expert system into use.
- **1982 · Japan** launches the Fifth Generation Computer Systems project.
- **1984 · Douglas Lenat** starts the Cyc project.
- **1985 · NASA** begins developing the CLIPS expert system tool.
- **1987 · The market for Lisp machines** collapses, as the expert systems boom fades.

# What you will be able to do

At the end of this path you will understand expert systems the way a strong university course expects. You will be able to:

- **Explain the architecture:** knowledge base, inference engine and explanation facility.
- **Write rules:** forward and backward chaining in a rule engine and in Prolog.
- **Engineer knowledge:** interview experts and turn their knowledge into rules.
- **Handle uncertainty:** certainty factors, evidence theory and Bayesian networks.
- **Judge the approach:** strengths, limits and modern uses of rule-based AI.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Researchers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Expertise in a program.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, artificial-intelligence

Begin with a free MIT lecture, a book about Japan's bid to lead computing, a classic textbook and a free course on knowledge-based AI.

## Reasoning: Goal Trees and Rule-Based Expert Systems
- id: kza1 · type: watch · creator: Patrick Winston, MIT 6.034 · year: 2010 · length: about 1 hour
- access: free | free online (MIT OpenCourseWare)
- link: https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/resources/lecture-3-reasoning-goal-trees-and-rule-based-expert-systems/index.html

### Introduction
A lively lecture on goal trees and if–then rules, with a toy expert system that identifies animals.

### Quiz
**Multiple choice.** What does Winston's toy expert system identify?
- Animals ✓
- Planets
- Songs

**Multiple choice.** Which kind of trees does Winston use to explain reasoning?
- Goal trees ✓
- Oak trees
- Family trees

**Multiple choice.** Which MIT course is Winston's lecture from?
- 6.034 Artificial Intelligence ✓
- 8.01 Physics
- 21M Music

**Multiple choice.** Which year goes with Winston's recorded lecture?
- 2010 ✓
- 1985
- 2020

## The Fifth Generation: Artificial Intelligence and Japan's Computer Challenge to the World
- id: kza2 · type: read · creator: Edward Feigenbaum and Pamela McCorduck · year: 1983 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A book about Japan's plan to build knowledge-based computers and the excitement it caused around the world.

### Quiz
**Multiple choice.** Which country's computer plan is the subject of “The Fifth Generation”?
- Japan's ✓
- Britain's
- Brazil's

**Multiple choice.** What kind of computers did Japan's project aim to build?
- Knowledge-based computers ✓
- Mechanical calculators
- Typewriters

**Multiple choice.** Who co-wrote “The Fifth Generation” with Edward Feigenbaum?
- Pamela McCorduck ✓
- Peter Jackson
- Judea Pearl

**Multiple choice.** Which year goes with “The Fifth Generation”?
- 1983 ✓
- 1973
- 1993

## Introduction to Expert Systems
- id: kza3 · type: read · creator: Peter Jackson · year: 1986 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic textbook on how expert systems represent knowledge, draw inferences and explain their conclusions.

### Quiz
**Multiple choice.** Which ability of expert systems does Jackson's textbook cover besides inference?
- Explaining conclusions ✓
- Printing money
- Flying

**Multiple choice.** What kind of book is Jackson's “Introduction to Expert Systems”?
- A classic textbook ✓
- A thriller
- A cookbook

**Multiple choice.** Who wrote “Introduction to Expert Systems”?
- Peter Jackson ✓
- Patrick Winston
- John McDermott

**Multiple choice.** Which year goes with the first edition of Jackson's textbook?
- 1986 ✓
- 1999
- 1976

## Knowledge-Based AI: Cognitive Systems
- id: kza4 · type: course · creator: Ashok Goel and David Joyner, Georgia Tech on Udacity · length: about 40 hours
- access: free | free online

### Introduction
A free course on AI that reasons with knowledge, covering production systems, frames, case-based reasoning and learning.

### Quiz
**Multiple choice.** Which university made the Knowledge-Based AI course?
- Georgia Tech ✓
- Stanford
- Kyoto University

**Multiple choice.** Which kind of reasoning from past examples does Goel and Joyner's course cover?
- Case-based reasoning ✓
- Wishful thinking
- Coin flipping

**Multiple choice.** Which platform hosts Goel and Joyner's course?
- Udacity ✓
- Netflix
- Spotify

**Multiple choice.** Is the Knowledge-Based AI course free?
- Yes ✓
- No
- Only for staff

---

# Stage 2: The First Expert Systems
level: Explorer
intent: Chemistry, minerals and computers.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, knowledge-representation

This stage covers DENDRAL in chemistry, Feigenbaum's case for knowledge engineering, R1 for configuring computers and PROSPECTOR for finding minerals.

## DENDRAL: a case study of the first expert system for scientific hypothesis formation
- id: kza5 · type: read · creator: Robert Lindsay, Bruce Buchanan, Edward Feigenbaum and Joshua Lederberg · year: 1993 · length: about 3 hours
- access: free | free online

### Introduction
The story of DENDRAL, which inferred the structure of molecules from mass spectrometry data using chemists' knowledge.

### Quiz
**Multiple choice.** What did DENDRAL infer?
- The structure of molecules ✓
- The weather
- Election results

**Multiple choice.** Which kind of data did DENDRAL use?
- Mass spectrometry data ✓
- Bank records
- Song lyrics

**Multiple choice.** Which Nobel laureate in medicine helped start DENDRAL?
- Joshua Lederberg ✓
- Albert Einstein
- Marie Curie

**Multiple choice.** Which year goes with the DENDRAL case study?
- 1993 ✓
- 1965
- 1977

## The art of artificial intelligence: themes and case studies of knowledge engineering
- id: kza6 · type: read · creator: Edward Feigenbaum · year: 1977 · length: about 2 hours
- access: free | free online
- link: https://ijcai.org/proceedings/1977/231

### Introduction
Feigenbaum argues that the power of an AI program lies in its knowledge, and names the craft of capturing it knowledge engineering.

### Quiz
**Multiple choice.** Where does Feigenbaum say an AI program's power lies?
- In its knowledge ✓
- In its speed alone
- In its colour

**Multiple choice.** What craft does Feigenbaum name?
- Knowledge engineering ✓
- Software marketing
- Data entry

**Multiple choice.** At which conference did Feigenbaum present “The art of artificial intelligence”?
- IJCAI ✓
- The Olympics
- CES

**Multiple choice.** Which year goes with Feigenbaum's knowledge engineering paper?
- 1977 ✓
- 1983
- 1965

## R1: a rule-based configurer of computer systems
- id: kza7 · type: read · creator: John McDermott · year: 1982 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
R1, later called XCON, used thousands of rules to configure orders for DEC's VAX computers and saved the company large sums.

### Quiz
**Multiple choice.** What did McDermott's R1 configure?
- Orders for VAX computers ✓
- Train timetables
- Wedding menus

**Multiple choice.** What was R1 later called?
- XCON ✓
- MYCIN
- DENDRAL

**Multiple choice.** Which company used R1?
- Digital Equipment Corporation ✓
- Apple
- IBM

**Multiple choice.** Which year goes with McDermott's R1 journal paper?
- 1982 ✓
- 1977
- 1993

## Model design in the PROSPECTOR consultant system for mineral exploration
- id: kza8 · type: read · creator: Richard Duda, John Gaschnig and Peter Hart · year: 1979 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
PROSPECTOR helped geologists judge where ore might be found, and later helped point to a real molybdenum deposit.

### Quiz
**Multiple choice.** Whom did PROSPECTOR help?
- Geologists ✓
- Chefs
- Pilots

**Multiple choice.** Which metal's deposit did PROSPECTOR later help point to?
- Molybdenum ✓
- Gold
- Iron

**Multiple choice.** What kind of exploration was PROSPECTOR built for?
- Mineral exploration ✓
- Space exploration
- Ocean exploration

**Multiple choice.** Which year goes with the PROSPECTOR paper?
- 1979 ✓
- 1982
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Interview someone skilled at a task and write ten rules that capture part of their knowledge.
2. Explain why DENDRAL needed chemists' knowledge and not just fast search.
3. Compare the goals of DENDRAL, R1 and PROSPECTOR in a table.

---

# Stage 3: Rules and Inference
level: Reader
intent: How the engine works.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, computational-logic

This stage covers the Rete matching algorithm, heuristic classification, logic programming in Prolog and the free CLIPS tool from NASA.

## Rete: a fast algorithm for the many pattern/many object pattern match problem
- id: kza9 · type: read · creator: Charles Forgy · year: 1982 · length: about 3 hours
- access: free-and-paid | free copies online

### Introduction
Rete avoids rechecking every rule against every fact by remembering partial matches in a network, making rule engines fast.

### Quiz
**Multiple choice.** What does Rete remember to avoid rechecking every rule?
- Partial matches ✓
- User passwords
- Old screens

**Multiple choice.** Which kind of software does Rete make fast?
- Rule engines ✓
- Video players
- Word processors

**Multiple choice.** What structure does Rete store matches in?
- A network ✓
- A single list
- A spreadsheet

**Multiple choice.** Which year goes with Forgy's Rete paper?
- 1982 ✓
- 1979
- 1993

## Heuristic classification
- id: kza10 · type: read · creator: William Clancey · year: 1985 · length: about 3 hours
- access: free | free online

### Introduction
Clancey shows that many expert systems share one pattern: abstract the data, match it to a solution class, then refine.

### Quiz
**Multiple choice.** What does Clancey say many expert systems share?
- One problem-solving pattern ✓
- One programmer
- One computer

**Multiple choice.** What is the first step in heuristic classification?
- Abstracting the data ✓
- Printing a report
- Asking for payment

**Multiple choice.** What does Clancey's pattern match data to?
- A class of solutions ✓
- A song
- A price

**Multiple choice.** Which year goes with “Heuristic classification”?
- 1985 ✓
- 1977
- 1995

## The Art of Prolog
- id: kza11 · type: read · creator: Leon Sterling and Ehud Shapiro · year: 1986 · length: about 40 hours
- access: free-and-paid | a free online edition is available
- link: https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/1408/1408.pdf?dl=1

### Introduction
A classic on logic programming in Prolog, including how to write a small expert system shell.

### Quiz
**Multiple choice.** Which language do Sterling and Shapiro teach?
- Prolog ✓
- Fortran
- Java

**Multiple choice.** What kind of programming is Prolog?
- Logic programming ✓
- Assembly programming
- Spreadsheet macros

**Multiple choice.** What small system do Sterling and Shapiro show how to write?
- An expert system shell ✓
- A web browser
- A game console

**Multiple choice.** Which year goes with the first edition of “The Art of Prolog”?
- 1986 ✓
- 1972
- 1993

## CLIPS Basic Programming Guide
- id: kza12 · type: read · creator: NASA Johnson Space Center and the CLIPS project · length: about 10 hours
- access: free | free online
- link: https://www.clipsrules.net/Documentation.html

### Introduction
The guide to CLIPS, a free rule-based tool first built at NASA, which uses forward chaining and the Rete algorithm.

### Quiz
**Multiple choice.** Which agency first built CLIPS?
- NASA ✓
- DARPA
- ESA

**Multiple choice.** Which direction of chaining does CLIPS mainly use?
- Forward chaining ✓
- Chain mail
- No chaining

**Multiple choice.** Which matching algorithm does CLIPS use?
- Rete ✓
- Quicksort
- PageRank

**Multiple choice.** Is CLIPS free to use?
- Yes ✓
- No
- Only for astronauts

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a small rule base in CLIPS that recommends a plant for a garden.
2. Write the same knowledge in Prolog and compare forward and backward chaining.
3. Add an explanation feature that prints which rules fired.

---

# Stage 4: Reasoning with Uncertainty
level: Connoisseur
intent: Certainty, evidence and probability.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, decision-analysis

This stage covers MYCIN's certainty factors, Dempster–Shafer evidence theory, a gentle introduction to Bayesian networks and Pearl's classic book.

## A model of inexact reasoning in medicine
- id: kza13 · type: read · creator: Edward Shortliffe and Bruce Buchanan · year: 1975 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that introduced certainty factors, MYCIN's way of combining uncertain evidence about infections.

### Quiz
**Multiple choice.** What did Shortliffe and Buchanan introduce for uncertain evidence?
- Certainty factors ✓
- Credit scores
- Star ratings

**Multiple choice.** Which expert system used certainty factors?
- MYCIN ✓
- R1
- PROSPECTOR

**Multiple choice.** Which field were Shortliffe and Buchanan reasoning about?
- Medicine ✓
- Geology
- Banking

**Multiple choice.** Which year goes with “A model of inexact reasoning in medicine”?
- 1975 ✓
- 1965
- 1988

## A Mathematical Theory of Evidence
- id: kza14 · type: read · creator: Glenn Shafer · year: 1976 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Shafer's theory lets evidence support sets of possibilities and leaves room for ignorance, an alternative to plain probability.

### Quiz
**Multiple choice.** What can evidence support in Shafer's theory, instead of single answers?
- Sets of possibilities ✓
- Only one answer
- Nothing

**Multiple choice.** Which two names are joined in the theory's usual name?
- Dempster and Shafer ✓
- Bayes and Pearl
- Zadeh and Mamdani

**Multiple choice.** What does Shafer's theory leave room for?
- Ignorance ✓
- Advertising
- Colour

**Multiple choice.** Which year goes with “A Mathematical Theory of Evidence”?
- 1976 ✓
- 1965
- 1988

## Bayesian networks without tears
- id: kza15 · type: read · creator: Eugene Charniak · year: 1991 · length: about 2 hours
- access: free | free online
- link: https://ojs.aaai.org/aimagazine/index.php/aimagazine/issue/view/94

### Introduction
A gentle magazine introduction to Bayesian networks, using a family coming home to explain how evidence spreads through a graph.

### Quiz
**Multiple choice.** What does Charniak gently introduce?
- Bayesian networks ✓
- Neural networks
- Road networks

**Multiple choice.** What kind of picture links the variables in Charniak's networks?
- A graph ✓
- A photograph
- A pie chart

**Multiple choice.** Which magazine published Charniak's introduction?
- AI Magazine ✓
- Vogue
- Time

**Multiple choice.** Which year goes with “Bayesian networks without tears”?
- 1991 ✓
- 1976
- 1988

## Probabilistic Reasoning in Intelligent Systems
- id: kza16 · type: read · creator: Judea Pearl · year: 1988 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
Pearl's book on Bayesian networks, which replaced ad hoc certainty schemes with sound probability.

### Quiz
**Multiple choice.** Which kind of networks does Pearl's book develop?
- Bayesian networks ✓
- Railway networks
- Social networks

**Multiple choice.** What did Pearl's approach replace ad hoc schemes with?
- Sound probability ✓
- Guesswork
- Fuzzy feelings

**Multiple choice.** Which award did Judea Pearl later win for this work?
- The Turing Award ✓
- An Oscar
- The Booker Prize

**Multiple choice.** Which year goes with “Probabilistic Reasoning in Intelligent Systems”?
- 1988 ✓
- 1975
- 1995

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Combine three pieces of evidence with certainty factors and then with Bayes' rule, and compare.
2. Combine two witnesses' reports with Dempster's rule.
3. Build a small Bayesian network for diagnosing why a car will not start.

---

# Stage 5: Critiques and Common Sense
level: Specialist
intent: Limits of rules.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, knowledge-representation

This stage covers a report that cut AI funding, a philosophers' critique of rule-following experts, McCarthy on common sense and the Cyc project.

## Artificial Intelligence: A General Survey
- id: kza17 · type: read · creator: James Lighthill · year: 1973 · length: about 2 hours
- access: free | free online
- link: https://www.aiai.ed.ac.uk/events/lighthill1973/lighthill.pdf

### Introduction
A government-commissioned report that judged AI had failed its promises, cutting funding and helping cause an “AI winter”.

### Quiz
**Multiple choice.** What did Lighthill's report judge AI had failed to meet?
- Its promises ✓
- Its deadlines for buildings
- Its sports targets

**Multiple choice.** What did Lighthill's report help cause?
- An AI winter ✓
- An AI summer holiday
- A computer price drop

**Multiple choice.** Who commissioned Lighthill's report?
- A government research council ✓
- A film studio
- A bank

**Multiple choice.** Which year goes with the Lighthill report?
- 1973 ✓
- 1983
- 1965

## Mind over Machine
- id: kza18 · type: read · creator: Hubert Dreyfus and Stuart Dreyfus · year: 1986 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
The Dreyfus brothers describe five stages from novice to expert and argue that real experts do not follow rules.

### Quiz
**Multiple choice.** How many stages of skill do the Dreyfus brothers describe?
- Five ✓
- Two
- Ten

**Multiple choice.** What do the Dreyfus brothers say real experts do not do?
- Follow rules ✓
- Think
- Learn

**Multiple choice.** What is the first stage of skill in the Dreyfus model?
- Novice ✓
- Master
- Genius

**Multiple choice.** Which year goes with “Mind over Machine”?
- 1986 ✓
- 1973
- 1995

## Some expert systems need common sense
- id: kza19 · type: read · creator: John McCarthy · year: 1984 · length: about 1 hour
- access: free | free online
- link: https://www-formal.stanford.edu/jmc/someneed/someneed.html

### Introduction
McCarthy argues that MYCIN-like systems fail outside their narrow field because they lack everyday knowledge about the world.

### Quiz
**Multiple choice.** What does McCarthy say expert systems lack?
- Everyday common-sense knowledge ✓
- Fast processors
- Good fonts

**Multiple choice.** Which medical expert system does McCarthy discuss?
- MYCIN ✓
- PROSPECTOR
- XCON

**Multiple choice.** Where do expert systems fail, by McCarthy?
- Outside their narrow field ✓
- Only at night
- Never

**Multiple choice.** Which year goes with McCarthy's common sense paper?
- 1984 ✓
- 1977
- 1995

## Cyc: a large-scale investment in knowledge infrastructure
- id: kza20 · type: read · creator: Douglas Lenat · year: 1995 · length: about 2 hours
- access: free-and-paid | free copies online

### Introduction
Lenat describes Cyc, a huge hand-built base of everyday facts and rules meant to give programs common sense.

### Quiz
**Multiple choice.** What does Cyc try to give programs?
- Common sense ✓
- Faster graphics
- Music

**Multiple choice.** How was Cyc's knowledge mostly entered?
- By hand ✓
- By a camera
- By random guessing

**Multiple choice.** Who led the Cyc project?
- Douglas Lenat ✓
- John McCarthy
- Lotfi Zadeh

**Multiple choice.** Which year goes with Lenat's Cyc article?
- 1995 ✓
- 1984
- 1973

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find a situation where a rule-based system would fail for lack of common sense.
2. Place yourself on the Dreyfus scale for two skills and explain why.
3. Write twenty everyday facts in a simple logic form and test what they can answer.

---

# Stage 6: Rules Today
level: Expert
intent: Legacy and new directions.
gate: Score 70% or more across this stage's quizzes.
covers: expert-systems, decision-support-systems

The final stage covers a free classic on AI programming, combining neural and symbolic AI, decision tables in business software and current research.

## Paradigms of Artificial Intelligence Programming
- id: kza21 · type: read · creator: Peter Norvig · year: 1992 · length: about 50 hours
- access: free | free online
- link: https://github.com/norvig/paip-lisp

### Introduction
A classic, now free, that rebuilds famous AI programs in Common Lisp, including an expert system shell modelled on MYCIN.

### Quiz
**Multiple choice.** Which language does Norvig use in “Paradigms of AI Programming”?
- Common Lisp ✓
- Python
- COBOL

**Multiple choice.** Which expert system does Norvig model a shell on?
- MYCIN ✓
- XCON
- Cyc

**Multiple choice.** What does Norvig rebuild in the book?
- Famous AI programs ✓
- Old cars
- Ancient temples

**Multiple choice.** Which year goes with “Paradigms of Artificial Intelligence Programming”?
- 1992 ✓
- 1986
- 2010

## Neurosymbolic AI: the 3rd wave
- id: kza22 · type: read · creator: Artur d'Avila Garcez and Luís Lamb · year: 2020 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/2012.05876

### Introduction
Garcez and Lamb argue for combining neural learning with symbolic knowledge and reasoning, the tradition of expert systems.

### Quiz
**Multiple choice.** What do Garcez and Lamb want to combine with neural learning?
- Symbolic knowledge and reasoning ✓
- Cooking
- Music

**Multiple choice.** Which wave of AI does the paper's title call neurosymbolic AI?
- The third ✓
- The first
- The tenth

**Multiple choice.** Which country is Luís Lamb from?
- Brazil ✓
- Norway
- Japan

**Multiple choice.** Which year goes with “Neurosymbolic AI: the 3rd wave”?
- 2020 ✓
- 2015
- 2024

## Decision Model and Notation (DMN)
- id: kza23 · type: read · creator: Object Management Group · year: 2015 · length: about 5 hours
- access: free | free online

### Introduction
A standard for writing business decisions as decision tables and rules that people and software can both read.

### Quiz
**Multiple choice.** What does DMN write business decisions as?
- Decision tables and rules ✓
- Poems
- Videos

**Multiple choice.** Who can read DMN decisions, by the standard?
- Both people and software ✓
- Only software
- Only lawyers

**Multiple choice.** Which body publishes the DMN standard?
- The Object Management Group ✓
- FIFA
- NASA

**Multiple choice.** Which year goes with version 1.0 of DMN?
- 2015 ✓
- 2005
- 1995

## Reading current research
- id: kza24 · type: read · creator: *Expert Systems with Applications* and *Knowledge-Based Systems* · length: about 10 hours
- access: free-and-paid | many papers have free versions

### Introduction
Choose a question from this path, such as explanation or neurosymbolic AI, and read a recent paper, noting how the knowledge was built and tested.

### Quiz
**Multiple choice.** Which journal's title names expert systems directly?
- *Expert Systems with Applications* ✓
- *Nature Genetics*
- *Vogue*

**Multiple choice.** What should you note in an expert systems paper?
- How the knowledge was built and tested ✓
- Only the title
- The font

**Multiple choice.** Which Elsevier journal covers systems built on knowledge bases?
- *Knowledge-Based Systems* ✓
- *The Lancet*
- *Rolling Stone*

**Multiple choice.** Do many expert systems papers have free versions?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Write a DMN-style decision table for a school's late-homework policy.
2. Combine a small neural classifier with rules that check its output.
3. Summarise a recent expert systems paper for a manager.

---

# Final mastery check

Finishing all six stages makes you a capable student of expert systems. To earn the **Ascent Mastery: Expert systems** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Knowledge engineering project.** Interview a real expert and build a working rule base of at least fifty rules.
3. **Explanation and testing.** Add explanations to your system and test it on cases the expert checks.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why did expert systems boom and then fade?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Artificial intelligence | Stage 1 | The Artificial intelligence path | Free + paid |
| Logic | Stage 3 | The Logic path | Free + paid |
| Decision support systems | Stage 6 | The Decision support systems path | Free + paid |

# Bridges to other subjects

- **Medicine:** diagnosis and treatment advice.
- **Law:** rules and regulations.
- **Business:** decision automation.
- **Philosophy:** what expertise is.
- **Engineering:** fault diagnosis.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
