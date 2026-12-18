---
path: Requirements engineering
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Requirements engineering

The craft of finding out what a system must do before it is built: listening to stakeholders, writing use cases and user stories, specifying behaviour precisely, judging quality and safety, and keeping requirements alive in agile and AI projects. About 90 to 130 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free papers, a free book on product shaping, a free certification syllabus and free explainers cover the core. No programming is needed to begin, though some experience of software projects helps.

# About requirements engineering

Requirements engineering is the work of discovering, writing down, checking and managing what a system should do and how well it should do it. It sits between the people who need a system and the people who build it, and many failed projects can be traced back to it.

This path starts with friendly books and practical guides, learns what a requirement is, practises elicitation with use cases, stories and the Kano model, writes precise specifications, studies quality, safety and validation, and ends with participatory design, sustainability and current research.

**Trivia**
- Use cases came from Swedish engineer Ivar Jacobson's work on Ericsson telephone switches.
- Barry Boehm reported in 1981 that fixing a requirements error late can cost many times more than fixing it early.
- The Kano model, from Japan, explains why features nobody asks for can delight people most.
- The EARS way of writing requirements was first developed at Rolls-Royce for jet engine control software.

### Timeline
- **1968 · A NATO conference** gives software engineering its name.
- **1970 · Winston Royce** describes a staged process that begins with requirements.
- **1976 · Thomas Bell and Thomas Thayer** show that requirements problems are common in large projects.
- **1977 · Douglas Ross** introduces structured analysis for requirements definition.
- **1984 · Noriaki Kano** publishes a model of attractive and must-be quality.
- **1987 · Ivar Jacobson** presents use cases at the OOPSLA conference.
- **1993 · The IEEE** holds the first international symposium on requirements engineering.
- **1998 · The IEEE** publishes its recommended practice for software requirements specifications.
- **2001 · The Agile Manifesto** values working software over comprehensive documentation.
- **2009 · Alistair Mavin and colleagues** introduce the Easy Approach to Requirements Syntax.

# What you will be able to do

At the end of this path you will know requirements engineering the way a strong university course expects. You will be able to:

- **Elicit needs:** interviews, workshops, use cases, user stories and story maps.
- **Write clear requirements:** functional and quality requirements that can be tested.
- **Model problems:** goals, problem frames and the world outside the machine.
- **Validate and prioritise:** reviews, examples, the Kano model and trade-offs.
- **Manage change:** agile practice, traceability and requirements for AI systems.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Requirements engineers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why requirements matter.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, software-engineering

Begin with a playful classic on ambiguity, a famous essay on writing specs, a free book on shaping product work and a free certification syllabus.

## Exploring Requirements: Quality Before Design
- id: qei1 · type: read · creator: Donald Gause and Gerald Weinberg · year: 1989 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly classic on how to find out what people really want, full of exercises on ambiguity in everyday sentences.

### Quiz
**Multiple choice.** Which nursery rhyme do Gause and Weinberg use to show ambiguity?
- Mary had a little lamb ✓
- Humpty Dumpty
- Twinkle, twinkle, little star

**Multiple choice.** What main problem does “Exploring Requirements” teach readers to spot?
- Ambiguity ✓
- Slow computers
- Bad spelling

**Multiple choice.** What should come before design, by the book's subtitle?
- Quality ✓
- Marketing
- Testing tools

**Multiple choice.** Which year goes with “Exploring Requirements”?
- 1989 ✓
- 1999
- 2004

## Painless Functional Specifications
- id: qei2 · type: read · creator: Joel Spolsky · year: 2000 · length: about 2 hours
- access: free | free online

### Introduction
A four-part blog essay arguing that writing a spec saves time, with advice on scenarios, non-goals and keeping specs readable.

### Quiz
**Multiple choice.** What does Spolsky argue writing a spec does?
- Saves time ✓
- Wastes time
- Replaces testing

**Multiple choice.** Which section lists what the product will not do, in Spolsky's spec advice?
- Non-goals ✓
- Appendix
- Glossary

**Multiple choice.** In how many parts did Spolsky publish the essay?
- Four ✓
- One
- Ten

**Multiple choice.** Which year goes with “Painless Functional Specifications”?
- 2000 ✓
- 1989
- 2013

## Shape Up
- id: qei3 · type: read · creator: Ryan Singer (Basecamp) · year: 2019 · length: about 5 hours
- access: free | free online
- link: https://basecamp.com/shapeup

### Introduction
A free book on shaping rough ideas into bounded projects, using an appetite for time instead of detailed estimates.

### Quiz
**Multiple choice.** What does “Shape Up” set instead of a detailed estimate?
- An appetite for time ✓
- A fixed price
- A team size

**Multiple choice.** How long is a typical Shape Up work cycle?
- Six weeks ✓
- One day
- One year

**Multiple choice.** Which kind of rough sketch does Singer recommend?
- Fat-marker sketches ✓
- Detailed wireframes
- Oil paintings

**Multiple choice.** Which company's method does “Shape Up” describe?
- Basecamp ✓
- Ericsson
- Rolls-Royce

## CPRE Foundation Level syllabus and handbook
- id: qei4 · type: read · creator: International Requirements Engineering Board (IREB) · length: about 10 hours
- access: free | free to download

### Introduction
The free syllabus and handbook for a widely used certificate, covering elicitation, documentation, validation and management.

### Quiz
**Multiple choice.** What does the IREB's CPRE foundation syllabus prepare people for?
- A requirements engineering certificate ✓
- A driving test
- A medical exam

**Multiple choice.** Which activity is one of the main topics of the CPRE syllabus?
- Elicitation ✓
- Welding
- Accounting

**Multiple choice.** Is the CPRE handbook free to download?
- Yes ✓
- No
- Only for members

**Multiple choice.** What does the IREB's name stand for?
- International Requirements Engineering Board ✓
- Institute of Robotics and Electronics
- Internet Rules Enforcement Bureau

---

# Stage 2: What a Requirement Is
level: Explorer
intent: Needs, the world and the machine.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, software-design

This stage covers a classic roadmap of the field, a deep paper on the world outside the machine, a standard textbook and the international standard for good requirements.

## Requirements engineering: a roadmap
- id: qei5 · type: read · creator: Bashar Nuseibeh and Steve Easterbrook · year: 2000 · length: about 3 hours
- access: free | free online

### Introduction
A short survey of the field, from eliciting and modelling requirements to agreeing on them and managing their change.

### Quiz
**Multiple choice.** What kind of paper is Nuseibeh and Easterbrook's “roadmap”?
- A survey of the field ✓
- A novel
- A product manual

**Multiple choice.** Which activity does the roadmap name besides elicitation and modelling?
- Agreeing on requirements ✓
- Selling hardware
- Painting offices

**Multiple choice.** Which conference series published the roadmap?
- ICSE (International Conference on Software Engineering) ✓
- The Olympics
- The Venice Biennale

**Multiple choice.** Which year goes with the roadmap by Nuseibeh and Easterbrook?
- 2000 ✓
- 1997
- 2009

## Four dark corners of requirements engineering
- id: qei6 · type: read · creator: Pamela Zave and Michael Jackson · year: 1997 · length: about 3 hours
- access: free-and-paid | free preprints online
- link: https://pamelazave.com/4dc.pdf

### Introduction
Requirements describe the world outside the machine; the paper separates requirements, knowledge of the domain and the specification.

### Quiz
**Multiple choice.** Where do requirements live, by Zave and Jackson's “dark corners” paper?
- In the world outside the machine ✓
- Only inside the code
- In the compiler

**Multiple choice.** What, besides requirements and the specification, do Zave and Jackson separate?
- Domain knowledge ✓
- Salaries
- Screen colours

**Multiple choice.** How many dark corners does the paper name?
- Four ✓
- Two
- Twelve

**Multiple choice.** Which year goes with “Four dark corners”?
- 1997 ✓
- 2000
- 1987

## Software Requirements
- id: qei7 · type: read · creator: Karl Wiegers and Joy Beatty · year: 2013 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A widely used practical textbook on business, user and functional requirements, quality attributes and good practice.

### Quiz
**Multiple choice.** Which three levels of requirement do Wiegers and Beatty separate?
- Business, user and functional ✓
- Red, green and blue
- Past, present and future

**Multiple choice.** What do Wiegers and Beatty call qualities like speed and security?
- Quality attributes ✓
- Bugs
- Features

**Multiple choice.** What kind of book is Wiegers and Beatty's “Software Requirements”?
- A practical textbook ✓
- A memoir
- A poetry collection

**Multiple choice.** Which year goes with the third edition of Wiegers and Beatty's book?
- 2013 ✓
- 2009
- 2019

## ISO/IEC/IEEE 29148: Requirements engineering
- id: qei8 · type: read · creator: ISO, IEC and IEEE · year: 2018 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
The international standard describing processes for requirements and the qualities of a well-formed requirement.

### Quiz
**Multiple choice.** Which quality must a requirement have under ISO/IEC/IEEE 29148, so it can be checked?
- Verifiable ✓
- Colourful
- Secret

**Multiple choice.** Which three bodies publish standard 29148?
- ISO, IEC and IEEE ✓
- FIFA, IOC and UEFA
- WHO, WTO and IMF

**Multiple choice.** What does standard 29148 describe besides good requirements?
- Requirements processes ✓
- Recipes
- Tax rates

**Multiple choice.** Which year goes with the current edition of 29148?
- 2018 ✓
- 2011
- 1998

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Rewrite five vague requirements from a real app so each one can be tested.
2. Separate a requirement, a domain fact and a specification for a lift or a traffic light.
3. Explain why requirements are about the world and not the program.

---

# Stage 3: Finding Out What People Need
level: Reader
intent: Elicitation and stakeholders.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, user-experience

This stage covers use cases, user stories, story maps and a Japanese model of what makes people satisfied.

## Writing Effective Use Cases
- id: qei9 · type: read · creator: Alistair Cockburn · year: 2000 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical guide to use cases: actors, goals, a main success scenario and the extensions where things go wrong.

### Quiz
**Multiple choice.** What does Cockburn call the normal path through a use case?
- The main success scenario ✓
- The happy ending
- The backlog

**Multiple choice.** Where does Cockburn put the things that can go wrong?
- Extensions ✓
- Footnotes
- The index

**Multiple choice.** Which image does Cockburn use for the level of a single user goal?
- Sea level ✓
- Mountain top
- Underground

**Multiple choice.** Which year goes with “Writing Effective Use Cases”?
- 2000 ✓
- 1987
- 2004

## User Stories Applied
- id: qei10 · type: read · creator: Mike Cohn · year: 2004 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A guide to writing short user stories for agile teams, and to checking that each one is small, testable and valuable.

### Quiz
**Multiple choice.** Which acronym does Cohn's “User Stories Applied” use to check a good story?
- INVEST ✓
- SMART
- SWOT

**Multiple choice.** Which kind of teams is Cohn's book on user stories written for?
- Agile teams ✓
- Football teams
- Orchestras

**Multiple choice.** What should a good user story be, besides small and valuable?
- Testable ✓
- Secret
- Long

**Multiple choice.** Which year goes with “User Stories Applied”?
- 2004 ✓
- 2000
- 2014

## User Story Mapping
- id: qei11 · type: read · creator: Jeff Patton · year: 2014 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Patton lays stories out as a map of the user's journey, then slices it into small releases that each deliver value.

### Quiz
**Multiple choice.** What does Patton lay user stories out as?
- A map of the user's journey ✓
- A pie chart
- A family tree

**Multiple choice.** How does Patton divide the map into releases?
- In horizontal slices ✓
- By colour
- Alphabetically

**Multiple choice.** What is the top row of activities in a story map called?
- The backbone ✓
- The roof
- The tail

**Multiple choice.** Which year goes with “User Story Mapping”?
- 2014 ✓
- 2004
- 2019

## Attractive quality and must-be quality
- id: qei12 · type: read · creator: Noriaki Kano and colleagues, with free summaries · year: 1984 · length: about 2 hours
- access: free-and-paid | free summaries online

### Introduction
The Kano model sorts features into must-be, performance and attractive qualities, showing that more is not always better.

### Quiz
**Multiple choice.** What happens when an attractive feature in the Kano model is missing?
- People are not dissatisfied ✓
- People are furious
- The product breaks

**Multiple choice.** What happens when a must-be quality is missing, in Kano's model?
- People are dissatisfied ✓
- People are delighted
- Nothing at all

**Multiple choice.** In which country did Noriaki Kano develop the model?
- Japan ✓
- Sweden
- Brazil

**Multiple choice.** Which year goes with Kano's paper?
- 1984 ✓
- 1978
- 1993

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Interview two people about a tool they use and write three use cases from what you hear.
2. Turn a use case into user stories and build a small story map.
3. Run a short Kano survey on five features of an app.

---

# Stage 4: Writing It Down Precisely
level: Connoisseur
intent: Models and specifications.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, software-engineering

This stage covers goal-oriented modelling, a simple syntax for clear requirements, specifying with examples and Michael Jackson's problem frames.

## Requirements Engineering: From System Goals to UML Models to Software Specifications
- id: qei13 · type: read · creator: Axel van Lamsweerde · year: 2009 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A thorough textbook that builds requirements from goals, refines them into models and checks them against obstacles.

### Quiz
**Multiple choice.** What does van Lamsweerde's textbook build requirements from?
- Goals ✓
- Prices
- Screenshots

**Multiple choice.** What does van Lamsweerde call conditions that stop a goal being met?
- Obstacles ✓
- Bugs
- Delays

**Multiple choice.** Which modelling language appears in van Lamsweerde's title?
- UML ✓
- HTML
- SQL

**Multiple choice.** Which year goes with van Lamsweerde's textbook?
- 2009 ✓
- 2001
- 2013

## Easy Approach to Requirements Syntax (EARS)
- id: qei14 · type: read · creator: Alistair Mavin and colleagues, with free explainers · year: 2009 · length: about 2 hours
- access: free | free explainers online

### Introduction
A handful of sentence patterns, such as “When <trigger>, the <system> shall <response>”, that make requirements clearer.

### Quiz
**Multiple choice.** Which word opens an event-driven requirement in EARS?
- When ✓
- Maybe
- Never

**Multiple choice.** Which company first used EARS for engine control software?
- Rolls-Royce ✓
- Basecamp
- Ericsson

**Multiple choice.** What do EARS patterns mainly reduce?
- Ambiguity in requirements ✓
- Engine noise
- Project costs to zero

**Multiple choice.** Which year goes with the EARS paper?
- 2009 ✓
- 2001
- 1997

## Specification by Example
- id: qei15 · type: read · creator: Gojko Adzic · year: 2011 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
Teams agree requirements through concrete key examples, then automate them into tests that become living documentation.

### Quiz
**Multiple choice.** What do teams use to agree requirements, in Adzic's “Specification by Example”?
- Concrete key examples ✓
- Long contracts
- Votes

**Multiple choice.** What do the examples become once automated, per Adzic?
- Living documentation ✓
- Marketing slogans
- Invoices

**Multiple choice.** Which phrase pattern is often used to write the examples?
- Given, when, then ✓
- Once upon a time
- Ready, steady, go

**Multiple choice.** Which year goes with “Specification by Example”?
- 2011 ✓
- 2009
- 2014

## Problem Frames
- id: qei16 · type: read · creator: Michael Jackson · year: 2001 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
Jackson classifies software problems into recurring frames, such as required behaviour and information display.

### Quiz
**Multiple choice.** What does Michael Jackson classify in “Problem Frames”?
- Recurring kinds of software problem ✓
- Picture frames
- Bicycle frames

**Multiple choice.** Which is one of Jackson's basic problem frames?
- Information display ✓
- Weather forecast
- Stock trading

**Multiple choice.** Where does Jackson say the problem is located?
- In the world, not the computer ✓
- Inside the CPU
- In the user's password

**Multiple choice.** Which year goes with “Problem Frames”?
- 2001 ✓
- 1997
- 2011

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Rewrite ten requirements for a coffee machine using EARS patterns.
2. Draw a goal model for a library app and name one obstacle.
3. Write three key examples in given-when-then form for a discount rule.

---

# Stage 5: Getting the Right System
level: Specialist
intent: Quality, evidence and validation.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, systems-engineering

This stage covers the Japanese house of quality, the Volere template, an international survey of requirements problems and requirements for machine learning.

## Quality Function Deployment
- id: qei17 · type: read · creator: Yoji Akao (editor) · year: 1990 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
The method behind the “house of quality”, which links what customers want to measurable design targets.

### Quiz
**Multiple choice.** What is the famous matrix in Akao's Quality Function Deployment called?
- The house of quality ✓
- The tower of power
- The magic square

**Multiple choice.** What does Quality Function Deployment link customer wishes to?
- Measurable design targets ✓
- Share prices
- Holiday dates

**Multiple choice.** In which country was Quality Function Deployment developed?
- Japan ✓
- Germany
- Canada

**Multiple choice.** Which year goes with the English edition of Akao's book?
- 1990 ✓
- 1984
- 2009

## Mastering the Requirements Process
- id: qei18 · type: read · creator: Suzanne Robertson and James Robertson · year: 1999 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
The book behind the Volere template, which gives every requirement a fit criterion that shows when it is met.

### Quiz
**Multiple choice.** What does the Robertsons' Volere method give each requirement to show when it is met?
- A fit criterion ✓
- A price tag
- A colour

**Multiple choice.** Which template comes from “Mastering the Requirements Process”?
- Volere ✓
- Kano
- EARS

**Multiple choice.** Who wrote “Mastering the Requirements Process”?
- Suzanne and James Robertson ✓
- Gause and Weinberg
- Zave and Jackson

**Multiple choice.** Which year goes with the first edition of the Robertsons' book?
- 1999 ✓
- 1989
- 2011

## Naming the pain in requirements engineering
- id: qei19 · type: read · creator: Daniel Méndez Fernández and colleagues · year: 2017 · length: about 3 hours
- access: free | free online

### Introduction
A survey of companies in ten countries finding that incomplete requirements and poor communication cause the most trouble.

### Quiz
**Multiple choice.** Which problem tops the NaPiRE survey's list of requirements troubles?
- Incomplete or hidden requirements ✓
- Fast computers
- Too many testers

**Multiple choice.** In how many countries did the NaPiRE study survey companies?
- Ten ✓
- One
- Fifty

**Multiple choice.** What research method did “Naming the pain” use?
- A survey of practitioners ✓
- A lab experiment on mice
- A novel

**Multiple choice.** Which year goes with the NaPiRE paper?
- 2017 ✓
- 2009
- 2000

## Requirements Engineering for Machine Learning: Perspectives from Data Scientists
- id: qei20 · type: read · creator: Andreas Vogelsang and Markus Borg · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1908.04674

### Introduction
Interviews with data scientists show that machine learning needs requirements for data, performance measures and explainability.

### Quiz
**Multiple choice.** Whom did Vogelsang and Borg interview about machine learning requirements?
- Data scientists ✓
- Pilots
- Lawyers

**Multiple choice.** Which new kind of requirement does machine learning need, by Vogelsang and Borg?
- Data requirements ✓
- Paint requirements
- Food requirements

**Multiple choice.** Which quality did the interviewed data scientists stress besides performance?
- Explainability ✓
- Font size
- Loudness

**Multiple choice.** Which year goes with Vogelsang and Borg's paper?
- 2019 ✓
- 2017
- 2011

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a small house of quality for a backpack or a mobile app.
2. Give five requirements a fit criterion each.
3. List the data requirements for a model that sorts customer emails.

---

# Stage 6: Requirements Today
level: Expert
intent: People, agility and the future.
gate: Score 70% or more across this stage's quizzes.
covers: requirements-engineering, information-systems-development

The final stage covers participatory design, agile requirements practice, sustainability as a requirement and current research.

## Designing Human Systems for New Technology: The ETHICS Method
- id: qei21 · type: read · creator: Enid Mumford · year: 1983 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Mumford's ETHICS method lets the people who will use a system take part in designing it, balancing technical and human needs.

### Quiz
**Multiple choice.** Who takes part in design under Mumford's ETHICS method?
- The people who will use the system ✓
- Only managers
- Only programmers

**Multiple choice.** Which two kinds of need does the ETHICS method balance?
- Technical and human ✓
- Hot and cold
- Old and new

**Multiple choice.** What kind of approach is Mumford's ETHICS method?
- Participative and socio-technical ✓
- Purely mathematical
- Military

**Multiple choice.** Which year goes with Mumford's ETHICS book?
- 1983 ✓
- 1993
- 1970

## Agile requirements engineering practices: an empirical study
- id: qei22 · type: read · creator: Lan Cao and Balasubramaniam Ramesh · year: 2008 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A study of agile organisations that found face-to-face talk, iteration and constant reprioritising replace big upfront documents.

### Quiz
**Multiple choice.** Which kind of communication did Cao and Ramesh find agile teams rely on?
- Face-to-face talk ✓
- Formal letters
- Fax

**Multiple choice.** What replaces big upfront documents in Cao and Ramesh's study?
- Iterative requirements work ✓
- Nothing
- Longer contracts

**Multiple choice.** What kind of research did Cao and Ramesh do?
- An empirical study of organisations ✓
- A computer simulation
- A legal review

**Multiple choice.** Which year goes with Cao and Ramesh's study?
- 2008 ✓
- 2001
- 2017

## Sustainability Design and Software: The Karlskrona Manifesto
- id: qei23 · type: read · creator: Christoph Becker and colleagues · year: 2015 · length: about 1 hour
- access: free | free online
- link: https://eprints.hud.ac.uk/23424/1/sustainability-design-software-4.pdf

### Introduction
A short manifesto arguing that every system affects sustainability, across individual, social, economic, technical and environmental dimensions.

### Quiz
**Multiple choice.** How many dimensions of sustainability does the Karlskrona Manifesto name?
- Five ✓
- Two
- Nine

**Multiple choice.** Which dimension appears in the Karlskrona Manifesto besides environmental?
- Social ✓
- Musical
- Religious

**Multiple choice.** Which city gives the manifesto its name?
- Karlskrona ✓
- Kyoto
- Lagos

**Multiple choice.** Which year goes with the Karlskrona Manifesto?
- 2015 ✓
- 2008
- 2019

## Reading current research
- id: qei24 · type: read · creator: IEEE International Requirements Engineering Conference and the *Requirements Engineering* journal · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path, such as requirements for AI or agile teams, and read a recent paper, noting what evidence it gives.

### Quiz
**Multiple choice.** Which conference is the main meeting place for requirements research?
- The IEEE International Requirements Engineering Conference ✓
- The Cannes Film Festival
- The World Cup

**Multiple choice.** What should you note in a requirements research paper?
- What evidence it gives ✓
- The font
- Only the title

**Multiple choice.** Do many requirements papers have free preprints?
- Yes ✓
- No
- None at all

**Multiple choice.** Which journal shares its name with this field?
- *Requirements Engineering* ✓
- *Nature Genetics*
- *The Lancet*

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Plan a participatory workshop for users of a clinic booking system.
2. Add two sustainability requirements to a project you know.
3. Summarise a recent requirements engineering paper for a product team.

---

# Final mastery check

Finishing all six stages makes you a capable student of requirements engineering. To earn the **Ascent Mastery: Requirements engineering** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Elicitation project.** Interview real users and turn what you learn into use cases, stories and a story map.
3. **Specification.** Write a complete requirements document for a small system, with fit criteria for every requirement.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't we just ask users what they want?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Software engineering | Stage 4 | The Software engineering path | Free + paid |
| User experience | Stage 3 | The User experience path | Free + paid |
| Systems engineering | Stage 5 | The Systems engineering path | Free + paid |

# Bridges to other subjects

- **Product management:** what to build next.
- **Law:** contracts and specifications.
- **Psychology:** how people describe their needs.
- **Safety engineering:** hazards and constraints.
- **Business analysis:** processes and value.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by requirements engineers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
