---
path: Object-oriented programming
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Object-oriented programming

Programming with objects that bundle data and behaviour: from Simula and Smalltalk to C++, Java and Python, through abstraction, subtyping and the SOLID principles, design patterns and domain modelling, to critiques of inheritance and newer ideas like traits. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Classic free papers, a free Smalltalk book, a free course and free talks cover the core. You should be able to write simple programs in one language first. A laptop and free tools are all you need.

# About object-oriented programming

Object-oriented programming organises a program as objects that hold data and offer behaviour through messages or methods. Born in Norway and California, it became the main way large software was built, in languages from Java and C# to Python and Swift.

This path starts with Alan Kay's vision, a free course and a friendly design book, goes back to Simula and Smalltalk, learns the principles of abstraction and subtyping, compares how C++, Java, Python and Self do objects, practises design patterns and domain modelling, and ends with critiques of inheritance, traits and current research.

**Trivia**
- Simula, the first object-oriented language, was built in Norway to simulate systems such as ships and queues.
- Alan Kay said he coined the term “object-oriented” and did not have C++ in mind.
- Barbara Liskov, whose substitution principle is the L in SOLID, won the 2008 Turing Award.
- JavaScript's objects come from prototypes, an idea borrowed from the Self language.

### Timeline
- **1963 · Ivan Sutherland** uses master drawings and instances in Sketchpad.
- **1967 · Ole-Johan Dahl and Kristen Nygaard** introduce classes and objects in Simula 67.
- **1972 · Alan Kay and colleagues** create the first Smalltalk at Xerox PARC.
- **1974 · Barbara Liskov** designs CLU around abstract data types.
- **1979 · Bjarne Stroustrup** begins C with Classes at Bell Labs.
- **1986 · The first OOPSLA conference** meets in Portland, Oregon.
- **1994 · The “Gang of Four”** publish *Design Patterns*.
- **1995 · James Gosling and Sun Microsystems** release Java.
- **1997 · The Object Management Group** adopts the Unified Modeling Language.
- **2003 · Alan Kay** receives the Turing Award for his work on Smalltalk.

# What you will be able to do

At the end of this path you will know object-oriented programming the way a strong university course expects. You will be able to:

- **Design classes:** responsibilities, encapsulation and clear interfaces.
- **Use subtyping well:** polymorphism, the substitution principle and contracts.
- **Compare languages:** classes in C++, Java and Python, and prototypes in Self and JavaScript.
- **Apply patterns:** design patterns, test-driven design and domain models.
- **Judge trade-offs:** inheritance versus composition, and objects versus functions.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Programmers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Objects and messages.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, programming-paradigms

Begin with Alan Kay's vision of personal computing, a free Java course, a friendly book on object design and a famous comic essay against nouns.

## Personal Dynamic Media
- id: qku1 · type: read · creator: Alan Kay and Adele Goldberg · year: 1977 · length: about 2 hours
- access: free | free online

### Introduction
Kay and Goldberg describe the Dynabook, a personal computer for everyone, and how children programmed in Smalltalk.

### Quiz
**Multiple choice.** Which imagined personal computer do Kay and Goldberg describe?
- The Dynabook ✓
- The Macintosh
- The Abacus

**Multiple choice.** Who programmed in Smalltalk in Kay and Goldberg's report?
- Children ✓
- Only generals
- Only bankers

**Multiple choice.** Where did Kay and Goldberg work?
- Xerox PARC ✓
- Bell Labs
- Ericsson

**Multiple choice.** Which year goes with “Personal Dynamic Media”?
- 1977 ✓
- 1972
- 1983

## Object Oriented Programming in Java
- id: qku2 · type: course · creator: University of California San Diego on Coursera · length: about 40 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/object-oriented-java

### Introduction
A beginner-friendly course on classes, objects, inheritance and interfaces, built around a project that draws data on a map.

### Quiz
**Multiple choice.** Which language does the UC San Diego course use to teach objects?
- Java ✓
- Haskell
- Prolog

**Multiple choice.** What does the UC San Diego course's project draw data on?
- A map ✓
- A guitar
- A painting

**Multiple choice.** Which idea does the Java course teach alongside interfaces?
- Inheritance ✓
- Photosynthesis
- Taxation

**Multiple choice.** Can you audit the UC San Diego course for free?
- Yes ✓
- No
- Only in California

## Practical Object-Oriented Design
- id: qku3 · type: read · creator: Sandi Metz · year: 2012 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly book on designing classes that are easy to change, with single responsibilities and loose dependencies.

### Quiz
**Multiple choice.** Which language does Sandi Metz use for her examples?
- Ruby ✓
- C++
- Fortran

**Multiple choice.** What does Metz say good design makes easy?
- Change ✓
- Printing
- Selling

**Multiple choice.** How many responsibilities should a class have, by Metz?
- One ✓
- As many as possible
- None

**Multiple choice.** Which year goes with “Practical Object-Oriented Design”?
- 2012 ✓
- 2004
- 2018

## Execution in the Kingdom of Nouns
- id: qku4 · type: read · creator: Steve Yegge · year: 2006 · length: about 1 hour
- access: free | free online
- link: https://steve-yegge.blogspot.com/2006/03/execution-in-kingdom-of-nouns.html

### Introduction
A comic blog essay imagining a kingdom where nouns rule and verbs must be escorted everywhere, mocking Java's style.

### Quiz
**Multiple choice.** Which kind of words rule the kingdom in Yegge's essay?
- Nouns ✓
- Verbs
- Adjectives

**Multiple choice.** Which language's style does Yegge mock?
- Java ✓
- Lisp
- Ruby

**Multiple choice.** What kind of writing is “Execution in the Kingdom of Nouns”?
- A comic blog essay ✓
- A legal judgment
- A textbook

**Multiple choice.** Which year goes with Yegge's essay?
- 2006 ✓
- 2012
- 1995

---

# Stage 2: Origins
level: Explorer
intent: Simula, Smalltalk and abstract data types.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, programming-languages

This stage covers the story of Simula, the Smalltalk “blue book”, the design principles behind Smalltalk and Liskov's abstract data types.

## The development of the SIMULA languages
- id: qku5 · type: read · creator: Kristen Nygaard and Ole-Johan Dahl · year: 1978 · length: about 3 hours
- access: free-and-paid | free copies online

### Introduction
The two Norwegian inventors tell how a language for simulation led to classes, objects and inheritance.

### Quiz
**Multiple choice.** What was Simula first designed for?
- Simulation ✓
- Banking
- Word processing

**Multiple choice.** In which country did Nygaard and Dahl build Simula?
- Norway ✓
- Japan
- Brazil

**Multiple choice.** Which ideas did Simula introduce besides objects?
- Classes and inheritance ✓
- Spreadsheets
- Email

**Multiple choice.** Which year goes with Nygaard and Dahl's history of Simula?
- 1978 ✓
- 1967
- 1986

## Smalltalk-80: The Language and its Implementation
- id: qku6 · type: read · creator: Adele Goldberg and David Robson · year: 1983 · length: about 30 hours
- access: free | free online

### Introduction
The “blue book” that describes Smalltalk, where everything is an object and computation happens by sending messages.

### Quiz
**Multiple choice.** What is everything, in Goldberg and Robson's Smalltalk?
- An object ✓
- A number
- A file

**Multiple choice.** How does computation happen in Smalltalk?
- By sending messages ✓
- By jumping to labels
- By editing registers

**Multiple choice.** Which colour nickname does Goldberg and Robson's book have?
- The blue book ✓
- The red book
- The green book

**Multiple choice.** Which year goes with “Smalltalk-80: The Language and its Implementation”?
- 1983 ✓
- 1977
- 1972

## Design Principles Behind Smalltalk
- id: qku7 · type: read · creator: Daniel Ingalls · year: 1981 · length: about 1 hour
- access: free | free online

### Introduction
A short magazine essay on the ideas that shaped Smalltalk, such as uniform objects, messages and a reactive environment.

### Quiz
**Multiple choice.** Which magazine published Ingalls's essay on Smalltalk?
- Byte ✓
- Vogue
- The Economist

**Multiple choice.** What does Ingalls say all communication in Smalltalk uses?
- Messages ✓
- Global variables
- Telephone lines

**Multiple choice.** Who wrote “Design Principles Behind Smalltalk”?
- Daniel Ingalls ✓
- Alan Kay
- Bjarne Stroustrup

**Multiple choice.** Which year goes with Ingalls's essay?
- 1981 ✓
- 1983
- 1977

## Programming with abstract data types
- id: qku8 · type: read · creator: Barbara Liskov and Stephen Zilles · year: 1974 · length: about 2 hours
- access: free | free online

### Introduction
Liskov and Zilles propose types defined by their operations, hiding how data is stored, an idea built into the CLU language.

### Quiz
**Multiple choice.** How are abstract data types defined, by Liskov and Zilles?
- By their operations ✓
- By their memory addresses
- By their colours

**Multiple choice.** What do abstract data types hide?
- How data is stored ✓
- The program's author
- The screen

**Multiple choice.** Which language built in Liskov's idea?
- CLU ✓
- COBOL
- BASIC

**Multiple choice.** Which year goes with “Programming with abstract data types”?
- 1974 ✓
- 1967
- 1994

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a small Smalltalk or Pharo program that sends messages between three objects.
2. Design an abstract data type for a queue and list its operations.
3. Compare Kay's idea of objects with how objects work in a language you use.

---

# Stage 3: Principles
level: Reader
intent: Contracts, subtyping and responsibilities.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, software-design

This stage covers Meyer's design by contract, the Liskov substitution principle, Robert Martin's design principles and CRC cards.

## Object-Oriented Software Construction
- id: qku9 · type: read · creator: Bertrand Meyer · year: 1988 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A large classic that introduces design by contract and the open–closed principle, using Meyer's language Eiffel.

### Quiz
**Multiple choice.** Which method of preconditions and postconditions does Meyer introduce?
- Design by contract ✓
- Design by committee
- Design by accident

**Multiple choice.** Which language did Meyer create?
- Eiffel ✓
- Simula
- Self

**Multiple choice.** Which principle says modules should be open for extension but closed for modification?
- The open–closed principle ✓
- The Peter principle
- The uncertainty principle

**Multiple choice.** Which year goes with the first edition of “Object-Oriented Software Construction”?
- 1988 ✓
- 1997
- 1974

## A behavioral notion of subtyping
- id: qku10 · type: read · creator: Barbara Liskov and Jeannette Wing · year: 1994 · length: about 3 hours
- access: free | free online
- link: https://www.cs.columbia.edu/~wing/publications/LiskovWing94.pdf

### Introduction
A subtype must keep the promises of its parent type, so it can be used anywhere the parent is expected.

### Quiz
**Multiple choice.** What must a subtype keep, by Liskov and Wing?
- The promises of its parent type ✓
- The same name
- Its own memory

**Multiple choice.** What is the idea from Liskov and Wing's paper usually called?
- The Liskov substitution principle ✓
- The Wing rule
- Moore's law

**Multiple choice.** Which letter of SOLID stands for Liskov's principle?
- L ✓
- S
- D

**Multiple choice.** Which year goes with Liskov and Wing's subtyping paper?
- 1994 ✓
- 1974
- 2000

## Design Principles and Design Patterns
- id: qku11 · type: read · creator: Robert C. Martin · year: 2000 · length: about 2 hours
- access: free | free online

### Introduction
A short paper on why designs rot and on principles, later called SOLID, that keep dependencies under control.

### Quiz
**Multiple choice.** What does Robert Martin say happens to designs over time?
- They rot ✓
- They improve by themselves
- They vanish

**Multiple choice.** What later name was given to Martin's set of principles?
- SOLID ✓
- AGILE
- LAMP

**Multiple choice.** What do Martin's principles keep under control?
- Dependencies ✓
- Electricity bills
- Fonts

**Multiple choice.** Which year goes with “Design Principles and Design Patterns”?
- 2000 ✓
- 1994
- 2012

## A Laboratory for Teaching Object-Oriented Thinking
- id: qku12 · type: read · creator: Kent Beck and Ward Cunningham · year: 1989 · length: about 1 hour
- access: free | free online
- link: https://c2.com/doc/oopsla89/paper.html

### Introduction
Beck and Cunningham introduce CRC cards: index cards listing a class, its responsibilities and its collaborators.

### Quiz
**Multiple choice.** What does CRC stand for, in Beck and Cunningham's cards?
- Class, responsibilities, collaborators ✓
- Code, run, compile
- Copy, read, close

**Multiple choice.** What physical objects do Beck and Cunningham use to teach design?
- Index cards ✓
- Lego bricks
- Chess pieces

**Multiple choice.** At which conference did Beck and Cunningham present CRC cards?
- OOPSLA ✓
- SIGGRAPH
- ICFP

**Multiple choice.** Which year goes with the CRC cards paper?
- 1989 ✓
- 1981
- 2000

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write contracts for the methods of a bank account class.
2. Find a subclass in real code that breaks the substitution principle and fix it.
3. Run a CRC card session for a library system with two friends.

---

# Stage 4: Objects in Many Languages
level: Connoisseur
intent: Classes, values and prototypes.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, programming-languages

This stage covers the design of C++, best practice in Java, Python's data model and Self's prototypes without classes.

## The Design and Evolution of C++
- id: qku13 · type: read · creator: Bjarne Stroustrup · year: 1994 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
The creator of C++ explains why it added classes to C and the trade-offs behind each major feature.

### Quiz
**Multiple choice.** What did Stroustrup add classes to?
- The C language ✓
- The Lisp language
- HTML

**Multiple choice.** Where did Stroustrup begin C++?
- Bell Labs ✓
- Xerox PARC
- MIT

**Multiple choice.** What did Stroustrup's language first call itself?
- C with Classes ✓
- Objective Pascal
- Simula Plus

**Multiple choice.** Which year goes with “The Design and Evolution of C++”?
- 1994 ✓
- 1979
- 2001

## Effective Java
- id: qku14 · type: read · creator: Joshua Bloch · year: 2018 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A set of short items on writing good Java, including the famous advice to favour composition over inheritance.

### Quiz
**Multiple choice.** What does Bloch famously advise favouring over inheritance?
- Composition ✓
- Recursion
- Global state

**Multiple choice.** How is “Effective Java” organised?
- As short numbered items ✓
- As a novel
- As a dictionary

**Multiple choice.** Which language is Bloch's book about?
- Java ✓
- C++
- Python

**Multiple choice.** Which year goes with the third edition of “Effective Java”?
- 2018 ✓
- 2001
- 2012

## Fluent Python
- id: qku15 · type: read · creator: Luciano Ramalho · year: 2015 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A Brazilian programmer's guide to Python's data model, where special methods let your objects work like built-in types.

### Quiz
**Multiple choice.** Which part of Python does Ramalho build “Fluent Python” around?
- The data model ✓
- The installer
- The logo

**Multiple choice.** What let your objects behave like built-in types, in “Fluent Python”?
- Special methods ✓
- Comments
- Spaces

**Multiple choice.** Which country is Luciano Ramalho from?
- Brazil ✓
- Norway
- Japan

**Multiple choice.** Which year goes with the first edition of “Fluent Python”?
- 2015 ✓
- 2018
- 2006

## Self: The Power of Simplicity
- id: qku16 · type: read · creator: David Ungar and Randall Smith · year: 1987 · length: about 2 hours
- access: free | free online

### Introduction
Self drops classes entirely: new objects are made by copying prototypes, an idea that later shaped JavaScript.

### Quiz
**Multiple choice.** What does Self drop entirely?
- Classes ✓
- Objects
- Messages

**Multiple choice.** How are new objects made in Self?
- By copying prototypes ✓
- By compiling classes
- By drawing them

**Multiple choice.** Which popular language later took prototypes from Self?
- JavaScript ✓
- Fortran
- COBOL

**Multiple choice.** Which year goes with the Self paper?
- 1987 ✓
- 1994
- 1981

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write the same small class in C++, Java and Python and compare them.
2. Make a Python class support len() and iteration with special methods.
3. Explain prototypes in JavaScript to someone who knows only classes.

---

# Stage 5: Design in Practice
level: Specialist
intent: Patterns, tests and domains.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, software-architecture

This stage covers a friendly book on design patterns, growing software with tests, domain-driven design and the Unified Modeling Language.

## Head First Design Patterns
- id: qku17 · type: read · creator: Eric Freeman, Elisabeth Robson, Kathy Sierra and Bert Bates · year: 2004 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A playful, picture-heavy guide to design patterns that opens with a simulator of ducks.

### Quiz
**Multiple choice.** What kind of simulator opens “Head First Design Patterns”?
- A duck simulator ✓
- A flight simulator
- A weather simulator

**Multiple choice.** Which pattern does the duck example lead to?
- Strategy ✓
- Singleton
- Factory

**Multiple choice.** What is the Head First style like?
- Playful and picture-heavy ✓
- Dry and text-only
- A legal code

**Multiple choice.** Which year goes with the first edition of “Head First Design Patterns”?
- 2004 ✓
- 1994
- 2018

## Growing Object-Oriented Software, Guided by Tests
- id: qku18 · type: read · creator: Steve Freeman and Nat Pryce · year: 2009 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
The pioneers of mock objects show how tests can guide the design of objects that talk to each other.

### Quiz
**Multiple choice.** Which testing tool did Freeman and Pryce help pioneer?
- Mock objects ✓
- Microscopes
- Stopwatches

**Multiple choice.** What guides the design of objects, in Freeman and Pryce's book?
- Tests ✓
- Marketing
- Chance

**Multiple choice.** What do Freeman and Pryce call a thin first version that runs end to end?
- A walking skeleton ✓
- A paper tiger
- A ghost town

**Multiple choice.** Which year goes with “Growing Object-Oriented Software”?
- 2009 ✓
- 2004
- 2003

## Domain-Driven Design
- id: qku19 · type: read · creator: Eric Evans · year: 2003 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Evans shows how to model complex business domains with a shared language, bounded contexts and aggregates.

### Quiz
**Multiple choice.** What shared language do Evans's teams use?
- A ubiquitous language ✓
- Latin
- Esperanto

**Multiple choice.** What does Evans call the boundary inside which a model applies?
- A bounded context ✓
- A firewall
- A sandbox

**Multiple choice.** Which cluster of objects is treated as a unit in Evans's book?
- An aggregate ✓
- A swarm
- A herd

**Multiple choice.** Which year goes with “Domain-Driven Design”?
- 2003 ✓
- 2009
- 1998

## The Unified Modeling Language User Guide
- id: qku20 · type: read · creator: Grady Booch, James Rumbaugh and Ivar Jacobson · year: 1998 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
The three creators of UML explain its class, sequence and use case diagrams for drawing object-oriented designs.

### Quiz
**Multiple choice.** Which diagram in UML shows classes and their relationships?
- Class diagram ✓
- Pie chart
- Venn diagram

**Multiple choice.** What nickname did Booch, Rumbaugh and Jacobson share?
- The three amigos ✓
- The three tenors
- The three musketeers

**Multiple choice.** What does UML help programmers draw?
- Object-oriented designs ✓
- Portraits
- Road maps

**Multiple choice.** Which year goes with “The Unified Modeling Language User Guide”?
- 1998 ✓
- 1994
- 2003

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Refactor a small program to use the strategy and observer patterns.
2. Write a domain model with a ubiquitous language for a clinic's appointments.
3. Draw class and sequence diagrams for an online shop's checkout.

---

# Stage 6: Critiques and Frontiers
level: Expert
intent: Beyond inheritance.
gate: Score 70% or more across this stage's quizzes.
covers: object-oriented-programming, programming-paradigms

The final stage covers a famous talk against inheritance, Wadler's expression problem, traits as reusable behaviour and current research.

## Inheritance Is the Base Class of Evil
- id: qku21 · type: watch · creator: Sean Parent · year: 2013 · length: about 25 minutes
- access: free | free online
- link: https://learn.microsoft.com/en-us/shows/goingnative-2013/inheritance-base-class-of-evil

### Introduction
A short talk showing how to get polymorphism with value semantics, without making users inherit from a base class.

### Quiz
**Multiple choice.** Which kind of semantics does Sean Parent recommend instead of inheritance?
- Value semantics ✓
- Pointer arithmetic
- Global state

**Multiple choice.** Which language are Parent's examples in?
- C++ ✓
- Python
- Ruby

**Multiple choice.** What does Parent keep while dropping inheritance?
- Polymorphism ✓
- Bugs
- Slowness

**Multiple choice.** Which year goes with Parent's talk?
- 2013 ✓
- 2009
- 2018

## The Expression Problem
- id: qku22 · type: read · creator: Philip Wadler · year: 1998 · length: about 1 hour
- access: free | free online
- link: https://homepages.inf.ed.ac.uk/wadler/papers/expression/expression.txt

### Introduction
A short email naming a puzzle: how to add both new cases and new operations to a data type without changing old code.

### Quiz
**Multiple choice.** What does Wadler's expression problem ask to add without changing old code?
- New cases and new operations ✓
- New computers
- New programmers

**Multiple choice.** Where did Wadler first post the expression problem?
- In an email to a mailing list ✓
- In a newspaper
- On television

**Multiple choice.** Which two styles find opposite halves of the expression problem easy?
- Object-oriented and functional ✓
- Old and new
- Fast and slow

**Multiple choice.** Which year goes with Wadler's expression problem email?
- 1998 ✓
- 1994
- 2003

## Traits: Composable Units of Behaviour
- id: qku23 · type: read · creator: Nathanael Schärli, Stéphane Ducasse, Oscar Nierstrasz and Andrew Black · year: 2003 · length: about 3 hours
- access: free | free online

### Introduction
Traits are small bundles of methods that classes can combine, avoiding the tangles of multiple inheritance.

### Quiz
**Multiple choice.** What are traits, by Schärli and colleagues?
- Small bundles of methods ✓
- Database tables
- Network cables

**Multiple choice.** Which problem do traits help avoid?
- The tangles of multiple inheritance ✓
- Slow internet
- Memory leaks in hardware

**Multiple choice.** Which modern language uses traits?
- Rust ✓
- COBOL
- BASIC

**Multiple choice.** Which year goes with the traits paper?
- 2003 ✓
- 1998
- 2013

## Reading current research
- id: qku24 · type: read · creator: OOPSLA (SPLASH) and ECOOP proceedings · length: about 10 hours
- access: free-and-paid | many papers are free

### Introduction
Choose a question from this path, such as traits or gradual typing, and read a recent paper, noting the problem it solves and its evidence.

### Quiz
**Multiple choice.** Which European conference is devoted to object-oriented programming?
- ECOOP ✓
- Eurovision
- UEFA

**Multiple choice.** Which conference first met in 1986 and now meets as part of SPLASH?
- OOPSLA ✓
- SIGGRAPH
- NeurIPS

**Multiple choice.** What should you note in an object-oriented research paper?
- The problem it solves and its evidence ✓
- Only the authors' names
- The page colour

**Multiple choice.** Are many OOPSLA and ECOOP papers free?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Replace an inheritance hierarchy in your code with composition and compare.
2. Solve the expression problem for a tiny calculator in two languages.
3. Summarise a recent ECOOP paper for a working programmer.

---

# Final mastery check

Finishing all six stages makes you a capable student of object-oriented programming. To earn the **Ascent Mastery: Object-oriented programming** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Design portfolio.** Design and code ten small systems, each with a class diagram and tests.
3. **Project.** Build a working application with a clear domain model and explain your design choices.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “When should one class inherit from another?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Functional programming | Stage 6 | The Functional programming path | Free + paid |
| Software engineering | Stage 5 | The Software engineering path | Free + paid |
| Programming languages | Stage 4 | The Programming languages path | Free + paid |

# Bridges to other subjects

- **Simulation:** modelling the world as objects.
- **Business:** domain models.
- **Games:** entities and behaviour.
- **User interfaces:** widgets and events.
- **Philosophy:** categories and kinds.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by programmers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
