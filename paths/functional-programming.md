---
path: Functional programming
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Functional programming

Programming with pure functions and immutable data: from the lambda calculus and Lisp to Haskell, ML and Erlang, through types, monads and persistent data structures, to functional ideas in finance, the web and dependent types. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free books, free courses, classic papers and a free film cover the core. You should be able to write simple programs in one language first. A laptop and free compilers are all you need.

# About functional programming

Functional programming builds programs from functions that take values and return values, without changing shared state. It grew out of mathematical logic, and its ideas now appear in almost every modern language, from JavaScript and Python to Swift and Rust.

This path starts with friendly books and a free course, goes back to the lambda calculus and Lisp, learns Haskell and its types, studies monads and persistent data structures, sees functional programming at work in telephones, banks and the web, and ends with dependent types, algebraic effects and current research.

**Trivia**
- Haskell is named after the logician Haskell Curry, who also gave his name to currying.
- Erlang was built at Ericsson for telephone switches and is named after the Danish mathematician Agner Krarup Erlang.
- WhatsApp served hundreds of millions of users with only a few dozen engineers, using Erlang.
- In 2021 Microsoft added LAMBDA to Excel, letting spreadsheet users define their own functions.

### Timeline
- **1936 · Alonzo Church** publishes work built on the lambda calculus.
- **1958 · John McCarthy** begins designing Lisp.
- **1966 · Peter Landin** describes the ISWIM language in “The Next 700 Programming Languages”.
- **1973 · Robin Milner** creates ML at Edinburgh.
- **1975 · Gerald Sussman and Guy Steele** create Scheme.
- **1977 · John Backus** praises a functional style in his Turing Award lecture.
- **1986 · Joe Armstrong** begins developing Erlang at Ericsson.
- **1990 · The Haskell committee** releases Haskell 1.0.
- **2004 · Martin Odersky** releases Scala.
- **2007 · Rich Hickey** releases Clojure.

# What you will be able to do

At the end of this path you will know functional programming the way a strong university course expects. You will be able to:

- **Write pure functional code:** recursion, higher-order functions and immutable data.
- **Use types well:** type inference, algebraic data types and parametric polymorphism.
- **Structure effects:** functors, monads and effect handlers.
- **Choose data structures:** persistent structures and lazy evaluation.
- **Apply the ideas:** in Haskell, OCaml, Scala, Erlang and everyday languages.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Programmers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Functions as building blocks.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, programming-paradigms

Begin with a playful guide in JavaScript, a practical book on simple code, a free textbook with a design recipe and a free course from the creator of Scala.

## Professor Frisby's Mostly Adequate Guide to Functional Programming
- id: jii1 · type: read · creator: Brian Lonsdorf · length: about 8 hours
- access: free | free online
- link: https://github.com/MostlyAdequate/mostly-adequate-guide

### Introduction
A playful free book that teaches pure functions, currying, composition and functors using JavaScript.

### Quiz
**Multiple choice.** Which language does Professor Frisby's guide use?
- JavaScript ✓
- Haskell
- COBOL

**Multiple choice.** Which technique turns a function of many arguments into a chain of one-argument functions, in Frisby's guide?
- Currying ✓
- Looping
- Caching

**Multiple choice.** Who wrote the Mostly Adequate Guide?
- Brian Lonsdorf ✓
- Graham Hutton
- Eric Normand

**Multiple choice.** What does Frisby's guide teach you to combine functions with?
- Composition ✓
- Copy and paste
- Global variables

## Grokking Simplicity
- id: jii2 · type: read · creator: Eric Normand · year: 2021 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical book that sorts code into actions, calculations and data, and shows how to keep side effects under control.

### Quiz
**Multiple choice.** Into which three groups does Normand sort code?
- Actions, calculations and data ✓
- Red, green and blue
- Input, output and noise

**Multiple choice.** What does “Grokking Simplicity” teach readers to control?
- Side effects ✓
- Fonts
- Hardware

**Multiple choice.** Who wrote “Grokking Simplicity”?
- Eric Normand ✓
- Brian Lonsdorf
- Chris Okasaki

**Multiple choice.** Which year goes with “Grokking Simplicity”?
- 2021 ✓
- 2016
- 2014

## How to Design Programs
- id: jii3 · type: read · creator: Matthias Felleisen, Robert Findler, Matthew Flatt and Shriram Krishnamurthi · year: 2018 · length: about 60 hours
- access: free | free online
- link: https://htdp.org/

### Introduction
A free textbook that teaches a step-by-step design recipe for programs, using teaching languages in Racket.

### Quiz
**Multiple choice.** What step-by-step method does “How to Design Programs” teach?
- A design recipe ✓
- A cooking class
- A sales pitch

**Multiple choice.** Which language family do the book's teaching languages belong to?
- Racket ✓
- C++
- Fortran

**Multiple choice.** Is the second edition of “How to Design Programs” free online?
- Yes ✓
- No
- Only in print

**Multiple choice.** Which year goes with the second edition of “How to Design Programs”?
- 2018 ✓
- 2001
- 1995

## Functional Programming Principles in Scala
- id: jii4 · type: course · creator: Martin Odersky, EPFL on Coursera · length: about 40 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/scala-functional-programming

### Introduction
A course by the creator of Scala on recursion, higher-order functions, pattern matching and immutable collections.

### Quiz
**Multiple choice.** What did Martin Odersky create before teaching this course?
- The Scala language ✓
- The Haskell language
- The Linux kernel

**Multiple choice.** Which university runs Odersky's Scala course?
- EPFL ✓
- Harvard
- Cornell

**Multiple choice.** Which technique for taking data apart does Odersky's course teach?
- Pattern matching ✓
- Spell checking
- Screen scraping

**Multiple choice.** Can you audit Odersky's course for free?
- Yes ✓
- No
- Only in Switzerland

---

# Stage 2: Roots
level: Explorer
intent: Lambda, Lisp and laziness.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, programming-language-theory

This stage covers a famous MIT memo on lambda, Hughes's case for functional programming, a dialogue-style classic and a free book on implementing lazy languages.

## Lambda: The Ultimate Imperative
- id: jii5 · type: read · creator: Guy Steele and Gerald Sussman · year: 1976 · length: about 2 hours
- access: free | free online
- link: https://dspace.mit.edu/handle/1721.1/5790

### Introduction
An MIT memo showing that loops, jumps and assignment can all be modelled with lambda expressions in Scheme.

### Quiz
**Multiple choice.** What do Steele and Sussman model with lambda in their memo?
- Loops, jumps and assignment ✓
- Weather patterns
- Musical scales

**Multiple choice.** Which language do Steele and Sussman use in “Lambda: The Ultimate Imperative”?
- Scheme ✓
- Pascal
- Java

**Multiple choice.** Where was the memo written?
- MIT ✓
- Oxford
- Ericsson

**Multiple choice.** Which year goes with “Lambda: The Ultimate Imperative”?
- 1976 ✓
- 1989
- 1966

## Why Functional Programming Matters
- id: jii6 · type: read · creator: John Hughes · year: 1989 · length: about 2 hours
- access: free | free online
- link: https://www.cse.chalmers.se/~rjmh/Papers/whyfp.pdf

### Introduction
Hughes argues that higher-order functions and lazy evaluation are the glue that makes programs modular.

### Quiz
**Multiple choice.** What two kinds of glue does Hughes say functional programming offers?
- Higher-order functions and lazy evaluation ✓
- Tape and string
- Classes and objects

**Multiple choice.** Which quality of programs does Hughes say the glue improves?
- Modularity ✓
- Colour
- Price

**Multiple choice.** Which game-playing algorithm does Hughes use as an example?
- Alpha-beta search ✓
- Bubble sort
- Dijkstra's shortest path

**Multiple choice.** Which year goes with Hughes's paper in the Computer Journal?
- 1989 ✓
- 1976
- 1995

## The Little Schemer
- id: jii7 · type: read · creator: Daniel Friedman and Matthias Felleisen · year: 1995 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A book written as questions and answers that teaches recursion in Scheme step by step, with food jokes along the way.

### Quiz
**Multiple choice.** How is “The Little Schemer” written?
- As questions and answers ✓
- As a novel
- As a comic strip

**Multiple choice.** Which idea does “The Little Schemer” mainly teach?
- Recursion ✓
- Object inheritance
- Database tuning

**Multiple choice.** What was the book called in its earliest edition?
- The Little LISPer ✓
- The Big Book of C
- Learn Scheme Fast

**Multiple choice.** Which year goes with the fourth edition, “The Little Schemer”?
- 1995 ✓
- 1974
- 2001

## The Implementation of Functional Programming Languages
- id: jii8 · type: read · creator: Simon Peyton Jones · year: 1987 · length: about 30 hours
- access: free | free online

### Introduction
A free book explaining how lazy functional languages are compiled, using the lambda calculus and graph reduction.

### Quiz
**Multiple choice.** Which evaluation technique is central to Peyton Jones's 1987 book?
- Graph reduction ✓
- Bubble sorting
- Ray tracing

**Multiple choice.** What kind of functional languages does the book focus on compiling?
- Lazy languages ✓
- Assembly languages
- Natural languages

**Multiple choice.** Is Peyton Jones's 1987 book free online?
- Yes ✓
- No
- Only as a film

**Multiple choice.** Which year goes with “The Implementation of Functional Programming Languages”?
- 1987 ✓
- 1976
- 2001

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Reduce three small lambda calculus expressions by hand.
2. Write map, filter and fold yourself in a language you know.
3. Explain why lazy evaluation can make a program more modular.

---

# Stage 3: Types and Haskell
level: Reader
intent: Purity with strong types.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, programming-languages

This stage covers a standard Haskell textbook, the history of Haskell, a famous paper on what types alone can prove and a long beginner-friendly Haskell book.

## Programming in Haskell
- id: jii9 · type: read · creator: Graham Hutton · year: 2016 · length: about 30 hours
- access: free-and-paid | free lecture videos online

### Introduction
A clear textbook on Haskell, from types and recursion to monads, with a famous worked example on the Countdown numbers game.

### Quiz
**Multiple choice.** Which TV numbers game does Hutton solve as a worked example?
- Countdown ✓
- Bingo
- Sudoku

**Multiple choice.** Which language does Hutton's textbook teach?
- Haskell ✓
- OCaml
- Erlang

**Multiple choice.** What does Hutton offer free besides the paid book?
- Lecture videos ✓
- Hardware
- Nothing

**Multiple choice.** Which year goes with the second edition of “Programming in Haskell”?
- 2016 ✓
- 2007
- 2021

## A History of Haskell: Being Lazy with Class
- id: jii10 · type: read · creator: Paul Hudak, John Hughes, Simon Peyton Jones and Philip Wadler · year: 2007 · length: about 5 hours
- access: free | free online

### Introduction
The designers tell how a committee created Haskell, and how type classes and monads became its signature ideas.

### Quiz
**Multiple choice.** What kind of group created Haskell, by “A History of Haskell”?
- A committee ✓
- A single company
- A government

**Multiple choice.** Which feature does the subtitle “Being Lazy with Class” point to?
- Type classes ✓
- School lessons
- Social class

**Multiple choice.** Which idea became Haskell's way to handle input and output?
- Monads ✓
- Global variables
- Pointers

**Multiple choice.** Which year goes with “A History of Haskell”?
- 2007 ✓
- 1990
- 1987

## Theorems for free!
- id: jii11 · type: read · creator: Philip Wadler · year: 1989 · length: about 2 hours
- access: free | free online
- link: https://homepages.inf.ed.ac.uk/wadler/papers/free/free.ps

### Introduction
From the type of a polymorphic function alone, you can derive a theorem it must satisfy, an idea called parametricity.

### Quiz
**Multiple choice.** What does Wadler derive from a polymorphic function's type alone?
- A theorem it must satisfy ✓
- Its running time
- Its author

**Multiple choice.** What is the idea behind Wadler's free theorems called?
- Parametricity ✓
- Inheritance
- Encapsulation

**Multiple choice.** Who wrote “Theorems for free!”?
- Philip Wadler ✓
- John Hughes
- Graham Hutton

**Multiple choice.** Which year goes with Wadler's free theorems paper?
- 1989 ✓
- 1995
- 2007

## Haskell Programming from First Principles
- id: jii12 · type: read · creator: Christopher Allen and Julie Moronuki · year: 2016 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A long, patient Haskell book with many exercises, starting from the lambda calculus and written for complete beginners.

### Quiz
**Multiple choice.** Where does Allen and Moronuki's Haskell book begin?
- With the lambda calculus ✓
- With assembly language
- With web design

**Multiple choice.** Whom is “Haskell Programming from First Principles” written for?
- Complete beginners ✓
- Only experts
- Children under five

**Multiple choice.** What does the book include many of?
- Exercises ✓
- Recipes
- Maps

**Multiple choice.** Which year goes with Allen and Moronuki's book?
- 2016 ✓
- 2007
- 2021

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a small Haskell program that reads a list of numbers and reports statistics.
2. Define an algebraic data type for shapes and a function for area.
3. Derive the free theorem for a function of type [a] -> [a].

---

# Stage 4: Data and Effects
level: Connoisseur
intent: Monads and persistence.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, programming-language-theory

This stage covers purely functional data structures, Wadler's monads tutorial, the “red book” on Scala and a free book on category theory for programmers.

## Purely Functional Data Structures
- id: jii13 · type: read · creator: Chris Okasaki · year: 1998 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Okasaki shows how to build fast queues, heaps and trees that are never changed in place, using laziness and amortised analysis.

### Quiz
**Multiple choice.** What is never done to Okasaki's data structures?
- Changing them in place ✓
- Reading them
- Storing them

**Multiple choice.** Which kind of cost analysis does Okasaki use with laziness?
- Amortised analysis ✓
- Tax analysis
- Market analysis

**Multiple choice.** Where did Okasaki's book begin?
- As his PhD thesis ✓
- As a blog
- As a film

**Multiple choice.** Which year goes with “Purely Functional Data Structures”?
- 1998 ✓
- 1987
- 2014

## Monads for functional programming
- id: jii14 · type: read · creator: Philip Wadler · year: 1995 · length: about 3 hours
- access: free | free online
- link: https://homepages.inf.ed.ac.uk/wadler/papers/marktoberdorf/baastad.pdf

### Introduction
A tutorial that adds exceptions, state and output to a small evaluator, showing how monads structure each change.

### Quiz
**Multiple choice.** What small program does Wadler extend in his monads tutorial?
- An evaluator ✓
- A web browser
- A game of chess

**Multiple choice.** Which effect does Wadler's tutorial add to the evaluator?
- State ✓
- Sound
- Colour

**Multiple choice.** What do monads help structure, in Wadler's tutorial?
- Effects such as exceptions and output ✓
- Hardware wiring
- Office buildings

**Multiple choice.** Which year goes with “Monads for functional programming”?
- 1995 ✓
- 1989
- 2007

## Functional Programming in Scala
- id: jii15 · type: read · creator: Paul Chiusano and Rúnar Bjarnason · year: 2014 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
The “red book” builds libraries for testing, parsing and parallelism from scratch, discovering monoids and monads along the way.

### Quiz
**Multiple choice.** What nickname does Chiusano and Bjarnason's book have?
- The red book ✓
- The blue book
- The dragon book

**Multiple choice.** Which abstraction do Chiusano and Bjarnason discover besides monads?
- Monoids ✓
- Pixels
- Threads only

**Multiple choice.** What do readers build from scratch in the red book?
- Libraries for testing, parsing and parallelism ✓
- A spreadsheet app
- An operating system

**Multiple choice.** Which year goes with “Functional Programming in Scala”?
- 2014 ✓
- 1998
- 2021

## Category Theory for Programmers
- id: jii16 · type: read · creator: Bartosz Milewski · year: 2019 · length: about 40 hours
- access: free-and-paid | free online, also in print
- link: https://github.com/hmemcpy/milewski-ctfp-pdf

### Introduction
A free book that explains category theory through code, showing where functors, monads and composition come from.

### Quiz
**Multiple choice.** Through what does Milewski explain category theory?
- Code ✓
- Poetry
- Dance

**Multiple choice.** Which idea is at the heart of category theory, by Milewski?
- Composition ✓
- Inheritance
- Mutation

**Multiple choice.** Who wrote “Category Theory for Programmers”?
- Bartosz Milewski ✓
- Philip Wadler
- Chris Okasaki

**Multiple choice.** Which year goes with the printed “Category Theory for Programmers”?
- 2019 ✓
- 2014
- 1995

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Implement a persistent queue and explain its amortised cost.
2. Write a parser using a small monad you define yourself.
3. Explain functors and monads to a programmer who knows only loops.

---

# Stage 5: Functional Programming at Work
level: Specialist
intent: Telephones, banks and the web.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, software-engineering

This stage covers a free book on OCaml in industry, a paper on financial contracts, a cult film about Erlang and the Elm architecture for web apps.

## Real World OCaml
- id: jii17 · type: read · creator: Yaron Minsky, Anil Madhavapeddy and Jason Hickey · year: 2013 · length: about 40 hours
- access: free-and-paid | free online, also in print
- link: https://realworldocaml.org/

### Introduction
A free book on using OCaml for real systems, from a team linked to the trading firm Jane Street.

### Quiz
**Multiple choice.** Which language does “Real World OCaml” teach?
- OCaml ✓
- Scala
- Elm

**Multiple choice.** Which trading firm is linked to Yaron Minsky?
- Jane Street ✓
- Goldman Sachs
- Nomura

**Multiple choice.** Is “Real World OCaml” free online?
- Yes ✓
- No
- Only in French

**Multiple choice.** Which year goes with the first edition of “Real World OCaml”?
- 2013 ✓
- 2007
- 2019

## Composing contracts: an adventure in financial engineering
- id: jii18 · type: read · creator: Simon Peyton Jones, Jean-Marc Eber and Julian Seward · year: 2000 · length: about 3 hours
- access: free | free online

### Introduction
A small set of combinators can describe complex financial contracts, which can then be valued and checked by program.

### Quiz
**Multiple choice.** What do Peyton Jones, Eber and Seward describe with combinators?
- Financial contracts ✓
- Weather maps
- Music scores

**Multiple choice.** What can be done to the contracts once described, by “Composing contracts”?
- Valued and checked by program ✓
- Painted
- Translated into Latin

**Multiple choice.** Which field does the paper's subtitle name?
- Financial engineering ✓
- Civil engineering
- Genetic engineering

**Multiple choice.** Which year goes with “Composing contracts”?
- 2000 ✓
- 1987
- 2013

## Erlang: The Movie
- id: jii19 · type: watch · creator: Joe Armstrong, Robert Virding and Mike Williams (Ericsson) · year: 1990 · length: about 15 minutes
- access: free | free online

### Introduction
A short, famously awkward Ericsson film that shows Erlang handling telephone calls and fixing code while the system keeps running.

### Quiz
**Multiple choice.** What does “Erlang: The Movie” show the language handling?
- Telephone calls ✓
- Bank loans
- Video games

**Multiple choice.** Which company made “Erlang: The Movie”?
- Ericsson ✓
- Nokia
- Apple

**Multiple choice.** What does the film show happening while the system keeps running?
- Code being changed ✓
- The power being cut forever
- Nothing

**Multiple choice.** Which year goes with “Erlang: The Movie”?
- 1990 ✓
- 1986
- 2000

## An Introduction to Elm
- id: jii20 · type: read · creator: Evan Czaplicki and the Elm community · length: about 8 hours
- access: free | free online
- link: https://guide.elm-lang.org/

### Introduction
The official guide to Elm, a functional language for web apps built around the model–view–update pattern.

### Quiz
**Multiple choice.** What does Elm let programmers build?
- Web apps ✓
- Spacecraft engines
- Printers

**Multiple choice.** Which pattern is the Elm Architecture built around?
- Model, view and update ✓
- Sleep and wake
- Buy and sell

**Multiple choice.** Who created Elm?
- Evan Czaplicki ✓
- Joe Armstrong
- Martin Odersky

**Multiple choice.** Which popular JavaScript library did the Elm Architecture inspire?
- Redux ✓
- jQuery
- Bootstrap

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Model three financial contracts with a tiny combinator library.
2. Build a small counter app in Elm and explain each part of the architecture.
3. Explain how Erlang keeps a system running when a process crashes.

---

# Stage 6: Frontiers
level: Expert
intent: Dependent types, calculation and effects.
gate: Score 70% or more across this stage's quizzes.
covers: functional-programming, computational-logic

The final stage covers dependent types in Idris, programs calculated from specifications, algebraic effect handlers and current research.

## Type-Driven Development with Idris
- id: jii21 · type: read · creator: Edwin Brady · year: 2017 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
The creator of Idris shows how dependent types let types describe exact properties, such as the length of a list.

### Quiz
**Multiple choice.** Which kind of types does Idris support?
- Dependent types ✓
- Only strings
- No types

**Multiple choice.** Which property of a list can an Idris type describe, in Brady's example?
- Its length ✓
- Its colour
- Its author

**Multiple choice.** Who created Idris?
- Edwin Brady ✓
- Graham Hutton
- Evan Czaplicki

**Multiple choice.** Which year goes with “Type-Driven Development with Idris”?
- 2017 ✓
- 2013
- 2021

## Pearls of Functional Algorithm Design
- id: jii22 · type: read · creator: Richard Bird · year: 2010 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Thirty short chapters in which efficient programs are calculated step by step from simple, obviously correct ones.

### Quiz
**Multiple choice.** How does Bird reach efficient programs?
- By calculating from simple correct ones ✓
- By guessing
- By copying

**Multiple choice.** How many pearls does Bird's book contain?
- Thirty ✓
- Three
- Three hundred

**Multiple choice.** Which language are Bird's pearls written in?
- Haskell ✓
- C
- Prolog

**Multiple choice.** Which year goes with “Pearls of Functional Algorithm Design”?
- 2010 ✓
- 1998
- 2017

## An Introduction to Algebraic Effects and Handlers
- id: jii23 · type: read · creator: Matija Pretnar · year: 2015 · length: about 3 hours
- access: free | free online
- link: https://www.eff-lang.org/handlers-tutorial.pdf

### Introduction
A tutorial on effect handlers, a newer way to structure exceptions, state and more that now appears in OCaml 5.

### Quiz
**Multiple choice.** Which newer way to structure effects does Pretnar's tutorial explain?
- Effect handlers ✓
- Global variables
- Goto statements

**Multiple choice.** Which language added effect handlers in version 5?
- OCaml ✓
- Elm
- COBOL

**Multiple choice.** Who wrote the introduction to algebraic effects?
- Matija Pretnar ✓
- Edwin Brady
- Richard Bird

**Multiple choice.** Which year goes with Pretnar's tutorial?
- 2015 ✓
- 2010
- 1995

## Reading current research
- id: jii24 · type: read · creator: ICFP proceedings and the *Journal of Functional Programming* · length: about 10 hours
- access: free-and-paid | many papers are free

### Introduction
Choose a question from this path, such as effects or dependent types, and read a recent paper, noting its main idea and examples.

### Quiz
**Multiple choice.** Which conference is the main meeting for functional programming research?
- ICFP ✓
- CES
- Eurovision

**Multiple choice.** Which journal is devoted to this field?
- *Journal of Functional Programming* ✓
- *The Lancet*
- *Vogue*

**Multiple choice.** What should you note in a functional programming paper?
- Its main idea and examples ✓
- Only its length
- The paper colour

**Multiple choice.** Are many functional programming papers free?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Write a vector type in Idris whose length is checked by the compiler.
2. Calculate a faster version of a simple program step by step.
3. Summarise a recent ICFP paper for a working programmer.

---

# Final mastery check

Finishing all six stages makes you a capable student of functional programming. To earn the **Ascent Mastery: Functional programming** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Programming portfolio.** Solve twenty problems in Haskell or OCaml, including a parser and a persistent data structure.
3. **Project.** Build a small working application in a functional language and explain its design.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a program do anything useful without changing state?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Programming languages | Stage 2 | The Programming languages path | Free + paid |
| Logic | Stage 6 | The Logic path | Free + paid |
| Object-oriented programming | Stage 5 | The Object-oriented programming path | Free + paid |

# Bridges to other subjects

- **Mathematics:** logic and category theory.
- **Finance:** contracts and trading systems.
- **Telecommunications:** reliable switches.
- **Web development:** front-end architecture.
- **Data science:** pipelines and transformations.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by programmers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
