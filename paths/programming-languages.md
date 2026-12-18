---
path: Programming languages
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Programming languages

How programming languages are designed, built and reasoned about: their history and big ideas, interpreters and compilers, types and logic, the main paradigms, and today's push for memory safety and new targets like WebAssembly. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free online book that builds two interpreters, a full university course, classic papers and recorded talks cover the core. You need to be comfortable writing programs in at least one language. A laptop with free compilers and editors is all you need.

# About programming languages

Programming languages are the tools people use to tell computers what to do, and the study of them asks how they should be designed, how they are implemented, and how we can prove programs behave as intended.

This path starts with a tour of very different languages, follows the ideas that shaped them, builds interpreters and compilers, studies type systems and their link to logic, compares functional, object-oriented and concurrent styles, and ends with memory safety, WebAssembly and current research.

**Trivia**
- Lisp, created in 1958, is the second-oldest high-level language still in wide use, after Fortran.
- Tony Hoare has called his 1965 invention of the null reference his “billion-dollar mistake”.
- Erlang was built at Ericsson for telephone switches that must keep running for years without stopping.
- Under the Curry–Howard correspondence, a type is a logical proposition and a program of that type is a proof of it.

### Timeline
- **1957 · Fortran** becomes the first widely used high-level language.
- **1960 · John McCarthy** publishes the paper that defines Lisp.
- **1966 · Peter Landin** describes “the next 700 programming languages”.
- **1968 · Edsger Dijkstra** argues that the go to statement is harmful.
- **1972 · Smalltalk** is developed at Xerox PARC by Alan Kay's group.
- **1978 · Robin Milner** publishes type inference for the ML language.
- **1986 · Erlang** is created at Ericsson for reliable telephone systems.
- **1995 · Java and JavaScript** are both released.
- **2015 · Rust 1.0** is released with compile-time memory safety.
- **2017 · WebAssembly** ships in all major web browsers.

# What you will be able to do

At the end of this path you will know programming languages the way a strong undergraduate course expects. You will be able to:

- **Compare languages:** syntax, semantics and the trade-offs behind design choices.
- **Implement a language:** a parser, an interpreter and a simple compiler.
- **Reason with types:** type checking, inference and the link to logic.
- **Use the main paradigms:** functional, object-oriented and concurrent programming.
- **Judge safety and performance:** memory safety, garbage collection and modern targets.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Programming language researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Many ways to say the same thing.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, computer-science

Begin with a tour of seven different languages, a famous comic talk on language quirks, a free book that builds interpreters and a full university course.

## Seven Languages in Seven Weeks
- id: lx1 · type: read · creator: Bruce Tate · year: 2010 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A fast tour through Ruby, Io, Prolog, Scala, Erlang, Clojure and Haskell, showing how each language changes the way you think.

### Quiz
**Multiple choice.** How many languages does Tate's tour cover?
- Seven ✓
- Two
- Twenty

**Multiple choice.** Which logic language is in the tour?
- Prolog ✓
- COBOL
- Fortran

**Multiple choice.** What is the book's main aim?
- To show how languages change how you think ✓
- To teach one language deeply
- To sell a computer

**Multiple choice.** Who wrote “Seven Languages in Seven Weeks”?
- Bruce Tate ✓
- Robert Nystrom
- Benjamin Pierce

## Wat
- id: lx2 · type: watch · creator: Gary Bernhardt · year: 2012 · length: about 5 minutes
- access: free | free online
- link: https://www.destroyallsoftware.com/talks/wat

### Introduction
A short, very funny lightning talk on the surprising results JavaScript and Ruby give for odd expressions.

### Quiz
**Multiple choice.** Which two languages does the talk tease?
- JavaScript and Ruby ✓
- C and Fortran
- Haskell and Lisp

**Multiple choice.** What kind of talk is it?
- A short comic lightning talk ✓
- A three-hour lecture
- A sermon

**Multiple choice.** What does it show?
- Surprising results from odd expressions ✓
- How to build a CPU
- Stock prices

**Multiple choice.** Who gave the talk “Wat”?
- Gary Bernhardt ✓
- Rich Hickey
- Tony Hoare

## Crafting Interpreters
- id: lx3 · type: read · creator: Robert Nystrom · year: 2021 · length: about 50 hours
- access: free-and-paid | a free online edition is available
- link: https://craftinginterpreters.com

### Introduction
Builds two complete interpreters for a small language, first a tree-walking one in Java and then a fast bytecode virtual machine in C.

### Quiz
**Multiple choice.** What do readers build in Nystrom's book?
- Two complete interpreters ✓
- A website
- A database

**Multiple choice.** What does the second interpreter use?
- A bytecode virtual machine in C ✓
- A spreadsheet
- Punched cards

**Multiple choice.** Is there a free online edition?
- Yes ✓
- No
- Only in print

**Multiple choice.** Which year goes with “Crafting Interpreters”?
- 2021 ✓
- 1986
- 2002

## Programming Languages (University of Washington)
- id: lx4 · type: course · creator: Dan Grossman, Coursera · length: about 40 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/programming-languages

### Introduction
A popular course that teaches language concepts through ML, Racket and Ruby, covering closures, pattern matching and dynamic typing.

### Quiz
**Multiple choice.** Which three languages does Grossman's course use?
- ML, Racket and Ruby ✓
- C, C++ and Java
- Python only

**Multiple choice.** Which idea is a key topic?
- Closures ✓
- Spreadsheets
- Typing speed

**Multiple choice.** Who teaches it?
- Dan Grossman ✓
- Bruce Tate
- Philip Wadler

**Multiple choice.** Can you audit it for free?
- Yes ✓
- No
- Only in person

---

# Stage 2: Ideas That Shaped Languages
level: Explorer
intent: The founding papers.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, history-of-technology

This stage covers the paper that created Lisp, the letter against go to, the billion-dollar mistake and the story of Smalltalk.

## Recursive Functions of Symbolic Expressions and Their Computation by Machine
- id: lx5 · type: read · creator: John McCarthy · year: 1960 · length: about 3 hours
- access: free | free online
- link: https://www-formal.stanford.edu/jmc/recursive/recursive.html

### Introduction
The paper that defined Lisp, with code written as lists, a tiny evaluator and automatic memory management.

### Quiz
**Multiple choice.** Which language did McCarthy's 1960 paper define?
- Lisp ✓
- Fortran
- COBOL

**Multiple choice.** How is Lisp code written?
- As lists ✓
- As images
- As music

**Multiple choice.** Which memory idea did Lisp introduce?
- Automatic garbage collection ✓
- Manual punch cards
- No memory

**Multiple choice.** Which year goes with McCarthy's Lisp paper?
- 1960 ✓
- 1978
- 1995

## Go To Statement Considered Harmful
- id: lx6 · type: read · creator: Edsger Dijkstra · year: 1968 · length: about 1 hour
- access: free | free online
- link: https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD215.html

### Introduction
A short letter arguing that unrestricted jumps make programs hard to understand, which helped launch structured programming.

### Quiz
**Multiple choice.** What did Dijkstra's letter argue against?
- Unrestricted go to jumps ✓
- Comments
- Variables

**Multiple choice.** Which movement did it help launch?
- Structured programming ✓
- Open source
- Agile

**Multiple choice.** How long is the text?
- A short letter ✓
- A 900-page book
- A film

**Multiple choice.** Which year goes with “Go To Statement Considered Harmful”?
- 1968 ✓
- 1960
- 1972

## Null References: The Billion Dollar Mistake
- id: lx7 · type: watch · creator: Tony Hoare · year: 2009 · length: about 1 hour
- access: free | free online
- link: https://www.infoq.com/presentations/null-references-the-billion-dollar-mistake-tony-hoare/

### Introduction
Hoare reflects on inventing the null reference in 1965 and the crashes and security holes it has caused since.

### Quiz
**Multiple choice.** What did Hoare invent in 1965 that he now regrets?
- The null reference ✓
- The mouse
- The internet

**Multiple choice.** What has it caused?
- Crashes and security holes ✓
- Faster computers
- Nothing

**Multiple choice.** What value does Hoare put on the mistake?
- A billion dollars ✓
- One dollar
- A trillion euros

**Multiple choice.** Who gave the “Billion Dollar Mistake” talk?
- Tony Hoare ✓
- Edsger Dijkstra
- Alan Kay

## The Early History of Smalltalk
- id: lx8 · type: read · creator: Alan Kay · year: 1993 · length: about 4 hours
- access: free | free online

### Introduction
Kay tells how Smalltalk grew at Xerox PARC from ideas about children, simulation and messages between objects.

### Quiz
**Multiple choice.** Where was Smalltalk developed?
- Xerox PARC ✓
- Bell Labs
- CERN

**Multiple choice.** What do Smalltalk objects send each other?
- Messages ✓
- Letters
- Money

**Multiple choice.** Whose learning inspired Kay?
- Children's ✓
- Pilots'
- Bankers'

**Multiple choice.** Which year goes with “The Early History of Smalltalk”?
- 1993 ✓
- 1968
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a tiny Lisp evaluator in your own language.
2. Rewrite a program that uses go to with structured loops.
3. Explain how option types avoid the null reference problem.

---

# Stage 3: Interpreters and Compilers
level: Reader
intent: Turning text into running code.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, formal-languages

This stage covers the Dragon Book, the classic course text built on Scheme, garbage collection and the LLVM compiler framework.

## Compilers: Principles, Techniques, and Tools
- id: lx9 · type: read · creator: Aho, Lam, Sethi and Ullman · year: 1986 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The famous “Dragon Book” on lexing, parsing, semantic analysis, optimisation and code generation.

### Quiz
**Multiple choice.** What is the Aho, Lam, Sethi and Ullman book nicknamed?
- The Dragon Book ✓
- The Wizard Book
- The Red Book

**Multiple choice.** Which phase comes first in a compiler?
- Lexing ✓
- Code generation
- Optimisation

**Multiple choice.** What does parsing build?
- A syntax tree ✓
- A spreadsheet
- A web page

**Multiple choice.** Which year goes with the first edition?
- 1986 ✓
- 1960
- 2011

## Structure and Interpretation of Computer Programs: the metacircular evaluator
- id: lx10 · type: read · creator: Abelson and Sussman · year: 1985 · length: about 10 hours
- access: free-and-paid | a free online edition is available

### Introduction
Chapter 4 of the classic text writes a Scheme interpreter in Scheme itself, showing that an evaluator is just another program.

### Quiz
**Multiple choice.** What does SICP chapter 4 write a Scheme interpreter in?
- Scheme itself ✓
- Assembly
- Excel

**Multiple choice.** What is the lesson of the metacircular evaluator?
- An evaluator is just another program ✓
- Interpreters are magic
- Only hardware can run code

**Multiple choice.** Who wrote the book?
- Abelson and Sussman ✓
- Aho and Ullman
- Kernighan and Ritchie

**Multiple choice.** Is “Structure and Interpretation of Computer Programs: the metacircular evaluator” free?
- Yes ✓
- No
- Only on tape

## The Garbage Collection Handbook
- id: lx11 · type: read · creator: Richard Jones, Antony Hosking and Eliot Moss · year: 2011 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard book on automatic memory management: reference counting, mark-sweep, copying and generational collectors.

### Quiz
**Multiple choice.** Which collector design assumes most objects die young?
- Generational collection ✓
- Manual freeing
- Reference counting only

**Multiple choice.** What does garbage collection manage?
- Memory ✓
- Network cables
- Screen colours

**Multiple choice.** Which simple method counts pointers to each object?
- Reference counting ✓
- Copying
- Paging

**Multiple choice.** Who are the authors of the handbook?
- Jones, Hosking and Moss ✓
- Abelson and Sussman
- Aho and Ullman

## LLVM
- id: lx12 · type: read · creator: Chris Lattner, in The Architecture of Open Source Applications · year: 2011 · length: about 2 hours
- access: free | free online
- link: https://aosabook.org/en/v1/llvm.html

### Introduction
Lattner explains how LLVM's shared intermediate representation lets many languages reuse one optimiser and many back ends.

### Quiz
**Multiple choice.** What lets many languages share LLVM's optimiser?
- A common intermediate representation ✓
- A shared keyboard
- One programming language

**Multiple choice.** Who created LLVM?
- Chris Lattner ✓
- Alan Kay
- Robin Milner

**Multiple choice.** Which language uses LLVM as its back end?
- Rust ✓
- COBOL on punch cards
- HTML

**Multiple choice.** Is the chapter free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a parser for arithmetic expressions with precedence.
2. Compare a tree-walking interpreter with a bytecode virtual machine.
3. Explain how a mark-sweep collector finds garbage.

---

# Stage 4: Types and Logic
level: Connoisseur
intent: Proving programs right.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, mathematical-logic

This stage covers the standard book on type systems, the link between programs and proofs, type inference and a friendly Haskell book.

## Types and Programming Languages
- id: lx13 · type: read · creator: Benjamin Pierce · year: 2002 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard textbook on type systems, from the untyped lambda calculus to subtyping, recursive types and polymorphism.

### Quiz
**Multiple choice.** Where does Pierce's book start?
- The untyped lambda calculus ✓
- Spreadsheets
- Assembly language

**Multiple choice.** What do type systems rule out?
- Certain errors before running ✓
- All bugs
- Comments

**Multiple choice.** Which advanced topic does it cover?
- Polymorphism ✓
- Web design
- Networking

**Multiple choice.** Which year goes with “Types and Programming Languages”?
- 2002 ✓
- 1978
- 2015

## Propositions as Types
- id: lx14 · type: read · creator: Philip Wadler · year: 2015 · length: about 3 hours
- access: free | free online, with a recorded talk

### Introduction
An essay on the Curry–Howard correspondence: types match logical propositions and programs match proofs.

### Quiz
**Multiple choice.** Under Curry–Howard, what does a program match?
- A proof ✓
- A poem
- A circuit

**Multiple choice.** What does a type match?
- A logical proposition ✓
- A colour
- A file size

**Multiple choice.** Who wrote “Propositions as Types”?
- Philip Wadler ✓
- Benjamin Pierce
- Tony Hoare

**Multiple choice.** Which year goes with “Propositions as Types”?
- 2015 ✓
- 1960
- 2002

## A Theory of Type Polymorphism in Programming
- id: lx15 · type: read · creator: Robin Milner, with free summaries · year: 1978 · length: about 3 hours
- access: free | free online

### Introduction
Milner showed how a compiler can infer the most general types for ML programs without the programmer writing them.

### Quiz
**Multiple choice.** What can the compiler do in Milner's system?
- Infer types without annotations ✓
- Write the program
- Delete bugs automatically

**Multiple choice.** Which language was it designed for?
- ML ✓
- Java
- Smalltalk

**Multiple choice.** What is the algorithm often called?
- Hindley–Milner type inference ✓
- Quicksort
- Dijkstra's algorithm

**Multiple choice.** Which year goes with Milner's type polymorphism paper?
- 1978 ✓
- 1986
- 2002

## Learn You a Haskell for Great Good!
- id: lx16 · type: read · creator: Miran Lipovača · year: 2011 · length: about 25 hours
- access: free-and-paid | a free online edition is available

### Introduction
A light-hearted, illustrated introduction to Haskell, pure functions, type classes and monads.

### Quiz
**Multiple choice.** Which language does Lipovača's book teach?
- Haskell ✓
- Rust
- Ruby

**Multiple choice.** What kind of functions does Haskell favour?
- Pure functions ✓
- Global jumps
- Random functions

**Multiple choice.** Which feature groups types by shared operations?
- Type classes ✓
- Spreadsheets
- Pointers

**Multiple choice.** Is “Learn You a Haskell for Great Good!” free?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write type rules for a small expression language.
2. Infer the type of a short ML function by hand.
3. Explain the Curry–Howard correspondence with an example.

---

# Stage 5: Paradigms in Practice
level: Specialist
intent: Functional, object and concurrent styles.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, software-engineering

This stage covers Backus's call to escape the von Neumann style, Erlang's design for reliability, a paper on complexity and a talk on simplicity.

## Can Programming Be Liberated from the von Neumann Style?
- id: lx17 · type: read · creator: John Backus · year: 1978 · length: about 3 hours
- access: free | free online

### Introduction
In his Turing Award lecture the creator of Fortran argued for a functional style built from combining whole functions.

### Quiz
**Multiple choice.** Which style did Backus want programming liberated from?
- The von Neumann style ✓
- The functional style
- The Lisp style

**Multiple choice.** Which language had Backus created?
- Fortran ✓
- Lisp
- Smalltalk

**Multiple choice.** What style did he propose instead?
- Functional ✓
- Spreadsheet
- Assembly

**Multiple choice.** Which award came with the lecture?
- The Turing Award ✓
- The Nobel Prize
- An Oscar

## Making Reliable Distributed Systems in the Presence of Software Errors
- id: lx18 · type: read · creator: Joe Armstrong · year: 2003 · length: about 10 hours
- access: free | free online

### Introduction
Armstrong's thesis on Erlang: lightweight processes, message passing and the “let it crash” approach with supervisors.

### Quiz
**Multiple choice.** Which approach does Armstrong's thesis promote?
- Let it crash, with supervisors ✓
- Never crash
- Ignore errors

**Multiple choice.** How do Erlang processes communicate?
- By message passing ✓
- By shared global variables
- By email

**Multiple choice.** Which company built Erlang?
- Ericsson ✓
- Xerox
- Apple

**Multiple choice.** Which year goes with Armstrong's thesis?
- 2003 ✓
- 1978
- 2015

## Out of the Tar Pit
- id: lx19 · type: read · creator: Ben Moseley and Peter Marks · year: 2006 · length: about 3 hours
- access: free | free online

### Introduction
A paper arguing that mutable state is the main source of complexity in software, and proposing functional and relational design.

### Quiz
**Multiple choice.** What do Moseley and Marks call the main source of complexity?
- Mutable state ✓
- Comments
- Fast hardware

**Multiple choice.** Which designs do they propose?
- Functional and relational ✓
- Spaghetti code
- Go to statements

**Multiple choice.** What kind of work is it?
- A paper ✓
- A film
- A novel

**Multiple choice.** Which year goes with “Out of the Tar Pit”?
- 2006 ✓
- 1968
- 2011

## Simple Made Easy
- id: lx20 · type: watch · creator: Rich Hickey · year: 2011 · length: about 1 hour
- access: free | free online
- link: https://www.infoq.com/presentations/Simple-Made-Easy/

### Introduction
The creator of Clojure separates “simple”, meaning not tangled together, from “easy”, meaning familiar.

### Quiz
**Multiple choice.** Which language did Hickey create?
- Clojure ✓
- Erlang
- Haskell

**Multiple choice.** What does Hickey mean by simple?
- Not tangled together ✓
- Familiar
- Short

**Multiple choice.** What does he mean by easy?
- Familiar or near at hand ✓
- Untangled
- Fast to run

**Multiple choice.** Who gave the talk “Simple Made Easy”?
- Rich Hickey ✓
- Gary Bernhardt
- Joe Armstrong

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Solve one problem in a functional and an object-oriented style and compare.
2. Explain how Erlang supervisors make a system recover from errors.
3. Find mutable state in a program you wrote and remove some of it.

---

# Stage 6: Safety and the Frontier
level: Expert
intent: Where languages are going.
gate: Score 70% or more across this stage's quizzes.
covers: programming-languages, computer-security

The final stage covers the government push for memory-safe languages, WebAssembly, the yearly survey of what developers use and current research.

## Back to the Building Blocks: A Path Toward Secure and Measurable Software
- id: lx21 · type: read · creator: US Office of the National Cyber Director · year: 2024 · length: about 2 hours
- access: free | free online
- link: https://bidenwhitehouse.archives.gov/wp-content/uploads/2024/02/Final-ONCD-Technical-Report.pdf

### Introduction
A report urging a move to memory-safe languages, since memory errors cause a large share of serious security bugs.

### Quiz
**Multiple choice.** Which kind of language does the 2024 report urge?
- Memory-safe languages ✓
- Assembly only
- Older languages

**Multiple choice.** What causes many serious security bugs?
- Memory errors ✓
- Comments
- Fonts

**Multiple choice.** Which language is a common memory-safe example?
- Rust ✓
- C
- Assembly

**Multiple choice.** Which year goes with “Back to the Building Blocks”?
- 2024 ✓
- 2017
- 2009

## Bringing the Web up to Speed with WebAssembly
- id: lx22 · type: read · creator: Andreas Haas and colleagues · year: 2017 · length: about 3 hours
- access: free | free online

### Introduction
The paper describing WebAssembly, a fast, safe and portable compilation target that runs in every major browser.

### Quiz
**Multiple choice.** What is WebAssembly designed to be?
- A fast, safe compilation target ✓
- A new browser
- A programming course

**Multiple choice.** Where does WebAssembly run?
- In every major browser ✓
- Only on phones
- Only on servers from 1990

**Multiple choice.** Can languages like C and Rust compile to it?
- Yes ✓
- No
- Only JavaScript can

**Multiple choice.** Which year goes with the WebAssembly paper?
- 2017 ✓
- 2003
- 2024

## Stack Overflow Developer Survey
- id: lx23 · type: read · creator: Stack Overflow · length: about 2 hours
- access: free | free online
- link: https://survey.stackoverflow.co/

### Introduction
A large yearly survey of which languages developers use, like and want to learn, useful for seeing trends.

### Quiz
**Multiple choice.** What does the Stack Overflow survey track?
- Which languages developers use and like ✓
- Weather
- Football

**Multiple choice.** How often is it run?
- Every year ✓
- Once a century
- Never

**Multiple choice.** Who runs it?
- Stack Overflow ✓
- Ericsson
- Xerox PARC

**Multiple choice.** Is it free to read?
- Yes ✓
- No
- Only for paid members

## Reading current research
- id: lx24 · type: read · creator: PLDI, POPL and OOPSLA proceedings · length: about 10 hours
- access: free-and-paid | many papers are free

### Introduction
Choose a question from this path and read a recent paper, noting the language feature, how it is evaluated and whether an artifact is shared.

### Quiz
**Multiple choice.** Which conference is a main venue for language research?
- PLDI ✓
- The Olympics
- Eurovision

**Multiple choice.** What should you note in a paper?
- How the feature is evaluated ✓
- The font
- The page count only

**Multiple choice.** Are many papers free?
- Yes ✓
- No
- None at all

**Multiple choice.** What is a research artifact?
- Code shared so results can be checked ✓
- An ancient pot
- A trophy

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why Rust can be memory safe without a garbage collector.
2. Compile a small program to WebAssembly and run it in a browser.
3. Summarise a recent programming language paper for a working developer.

---

# Final mastery check

Finishing all six stages makes you a capable student of programming languages. To earn the **Ascent Mastery: Programming languages** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build a language.** Implement an interpreter for a small language with functions and closures.
3. **Type checker.** Add a static type checker to your language and test it.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why do some languages have types and others not?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Logic | Stage 4 | The Logic path | Free + paid |
| Software engineering | Stage 5 | The Software engineering path | Free + paid |
| Cybersecurity | Stage 6 | The Cybersecurity path | Free + paid |

# Bridges to other subjects

- **Mathematics:** logic and proof.
- **Security:** memory safety.
- **Linguistics:** grammars.
- **Philosophy:** meaning.
- **Hardware:** compilation.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by programming language researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
