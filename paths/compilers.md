---
path: Compilers
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Compilers

How programs written by people become instructions a machine can run: scanning and parsing, meaning and types, intermediate code and optimisation, register allocation, just-in-time compilers and virtual machines, and verified and fuzz-tested compilers. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free university course, free tutorials, a free textbook by a language designer and many classic papers cover the core. You need to program comfortably in one language and know basic data structures. All the tools used are free.

# About compilers

A compiler translates a program from one language into another, usually from a language people write into machine code or bytecode. Compilers make high-level languages possible, and their techniques also power database query engines, graphics shaders, web browsers and machine-learning systems.

This path starts with Grace Hopper's vision and hands-on compiler tutorials, learns scanning and parsing, studies meaning, types and code generation, explores optimisation and register allocation, looks at just-in-time compilers for dynamic languages, and ends with verified compilers, compiler testing and current research.

**Trivia**
- Grace Hopper said nobody believed she had a working compiler, because computers were thought able only to do arithmetic.
- The first FORTRAN compiler, released in 1957, took a team about 18 person-years to build.
- Frances Allen, a pioneer of compiler optimisation, became the first woman to win the Turing Award, in 2006.
- A random program generator called Csmith found more than 325 bugs in widely used C compilers.

### Timeline
- **1952 · Grace Hopper** writes the A-0 system, an early compiler.
- **1957 · John Backus and his IBM team** release the first FORTRAN compiler.
- **1960 · Peter Naur and colleagues** describe ALGOL 60 with a formal grammar.
- **1965 · Donald Knuth** invents LR parsing.
- **1970 · Frances Allen** lays foundations for control flow analysis.
- **1975 · Stephen Johnson** releases the yacc parser generator.
- **1984 · Deutsch and Schiffman** describe a fast just-in-time compiler for Smalltalk.
- **1991 · Cytron and colleagues** publish an efficient way to build SSA form.
- **2009 · Xavier Leroy** describes a formally verified C compiler.
- **2011 · John Regehr's team** reports hundreds of bugs found by random testing.

# What you will be able to do

At the end of this path you will know compilers the way a strong undergraduate course expects. You will be able to:

- **Build a front end:** scanners, grammars and parsers.
- **Check meaning:** symbol tables, scopes and type checking.
- **Generate code:** intermediate representations and machine code.
- **Optimise:** data flow analysis, SSA form and register allocation.
- **Understand modern compilers:** just-in-time compilation, verification and testing.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Computer scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: From words to machine code.
gate: Score 70% or more across this stage's quizzes.
covers: compiler-design, programming-language-theory

Begin with Grace Hopper's early vision, a famous informal tutorial, a free university course and a hands-on book that builds a compiler and virtual machine.

## The Education of a Computer
- id: cz1 · type: read · creator: Grace Murray Hopper · year: 1952 · length: about 2 hours
- access: free | free online

### Introduction
Hopper argued that computers could be taught to write their own programs from libraries of routines, the idea behind compilers.

### Quiz
**Multiple choice.** What did Hopper argue computers could do in “The Education of a Computer”?
- Write their own programs from libraries of routines ✓
- Think like humans
- Fix themselves

**Multiple choice.** Which early system did Hopper build around this time?
- A-0 ✓
- UNIX
- Windows

**Multiple choice.** Who wrote “The Education of a Computer”?
- Grace Murray Hopper ✓
- Frances Allen
- John Backus

**Multiple choice.** Which year goes with “The Education of a Computer”?
- 1952 ✓
- 1957
- 1960

## Let's Build a Compiler
- id: cz2 · type: read · creator: Jack Crenshaw · year: 1988 · length: about 15 hours
- access: free | free online
- link: https://compilers.iecc.com/crenshaw/

### Introduction
An informal series of tutorials that builds a small compiler step by step, skipping heavy theory in favour of working code.

### Quiz
**Multiple choice.** What does Crenshaw's “Let's Build a Compiler” skip in favour of working code?
- Heavy theory ✓
- All code
- Any explanation

**Multiple choice.** How is Crenshaw's tutorial organised?
- As a series of informal parts ✓
- As a single equation
- As a video game

**Multiple choice.** Who wrote “Let's Build a Compiler”?
- Jack Crenshaw ✓
- Alex Aiken
- Thorsten Ball

**Multiple choice.** Which year did Crenshaw begin “Let's Build a Compiler”?
- 1988 ✓
- 1952
- 2018

## Compilers
- id: cz3 · type: course · creator: Alex Aiken, Stanford University · length: about 50 hours
- access: free | free online
- link: https://www.edx.org/course/compilers

### Introduction
A free university course with lectures and a project in which students build a full compiler for a small object-oriented language called Cool.

### Quiz
**Multiple choice.** What is the small language students compile in Aiken's Stanford course?
- Cool ✓
- Hot
- Basic

**Multiple choice.** Which university made Aiken's compilers course?
- Stanford ✓
- Oxford
- Tokyo

**Multiple choice.** What do students build in Aiken's course?
- A full compiler ✓
- A website
- A robot

**Multiple choice.** What style of language is Cool?
- Object-oriented ✓
- Purely graphical
- Natural English

## Writing a Compiler in Go
- id: cz4 · type: read · creator: Thorsten Ball · year: 2018 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A hands-on book that turns an interpreter into a bytecode compiler and virtual machine, with tests for every step.

### Quiz
**Multiple choice.** What does Ball's “Writing a Compiler in Go” turn the interpreter into?
- A bytecode compiler and virtual machine ✓
- A web browser
- A database

**Multiple choice.** Which programming language does Ball use?
- Go ✓
- Rust
- Haskell

**Multiple choice.** What does Ball write for every step?
- Tests ✓
- Poems
- Songs

**Multiple choice.** Which year goes with “Writing a Compiler in Go”?
- 2018 ✓
- 1988
- 2009

---

# Stage 2: Scanning and Parsing
level: Explorer
intent: Grammars and syntax.
gate: Score 70% or more across this stage's quizzes.
covers: compiler-design, formal-languages

This stage covers the first FORTRAN compiler, the report that introduced formal grammars to language design, Knuth's LR parsing and a free book on parsing.

## The FORTRAN automatic coding system
- id: cz5 · type: read · creator: John Backus and colleagues · year: 1957 · length: about 2 hours
- access: free | free online
- link: https://www.softwarepreservation.org/projects/FORTRAN/paper/BackusEtAl-FortranAutomaticCodingSystem-1957.pdf

### Introduction
The IBM team describes the first widely used compiler and its surprising efforts to produce code as fast as hand-written code.

### Quiz
**Multiple choice.** What did the FORTRAN team try to match with their compiler's output?
- Hand-written machine code speed ✓
- Human handwriting
- Printer speed

**Multiple choice.** Which company built the first FORTRAN compiler?
- IBM ✓
- Apple
- Sony

**Multiple choice.** Who led the FORTRAN team?
- John Backus ✓
- Grace Hopper
- Donald Knuth

**Multiple choice.** Which year goes with “The FORTRAN automatic coding system”?
- 1957 ✓
- 1952
- 1965

## Report on the Algorithmic Language ALGOL 60
- id: cz6 · type: read · creator: Peter Naur (editor) and colleagues · year: 1960 · length: about 3 hours
- access: free | free online
- link: https://www.softwarepreservation.org/projects/ALGOL/report/Algol60_report_CACM_1960_June.pdf

### Introduction
An international committee defined ALGOL 60 with a precise grammar notation, now called Backus–Naur form, used to define languages ever since.

### Quiz
**Multiple choice.** Which grammar notation became famous through the ALGOL 60 report?
- Backus–Naur form ✓
- Musical notation
- Scientific notation

**Multiple choice.** Who wrote the ALGOL 60 report?
- An international committee ✓
- A single student
- A computer

**Multiple choice.** Who edited the ALGOL 60 report?
- Peter Naur ✓
- Niklaus Wirth
- Frances Allen

**Multiple choice.** Which year goes with the ALGOL 60 report?
- 1960 ✓
- 1957
- 1970

## On the translation of languages from left to right
- id: cz7 · type: read · creator: Donald Knuth · year: 1965 · length: about 4 hours
- access: free | free online
- link: https://doi.org/10.1016/S0019-9958(65)90426-2

### Introduction
Knuth invented LR parsing, a powerful way to read programs in one pass that underlies parser generators such as yacc.

### Quiz
**Multiple choice.** Which parsing method did Knuth invent in “On the translation of languages from left to right”?
- LR parsing ✓
- Speed reading
- Morse decoding

**Multiple choice.** How many passes does an LR parser need over the input?
- One ✓
- Ten
- None

**Multiple choice.** Which later tool is built on LR ideas?
- yacc ✓
- Photoshop
- Excel

**Multiple choice.** Which year goes with Knuth's LR parsing paper?
- 1965 ✓
- 1960
- 1975

## Parsing Techniques: A Practical Guide
- id: cz8 · type: read · creator: Dick Grune and Ceriel Jacobs · year: 1990 · length: about 40 hours
- access: free-and-paid | first edition free online
- link: https://www.dickgrune.com/Books/PTAPG_1st_Edition/

### Introduction
A thorough survey of parsing methods, from simple top-down parsers to general algorithms for any grammar.

### Quiz
**Multiple choice.** What does Grune and Jacobs's “Parsing Techniques” survey?
- Parsing methods ✓
- Cooking methods
- Painting methods

**Multiple choice.** Which simple style of parser does Grune and Jacobs's book start with?
- Top-down parsers ✓
- Bottom-of-the-sea parsers
- Random parsers

**Multiple choice.** Who wrote “Parsing Techniques” with Ceriel Jacobs?
- Dick Grune ✓
- Donald Knuth
- Andrew Appel

**Multiple choice.** Which year goes with the first edition of “Parsing Techniques”?
- 1990 ✓
- 1965
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a grammar for arithmetic expressions in Backus–Naur form.
2. Build a recursive-descent parser for your grammar.
3. Explain why some grammars are ambiguous and how to fix them.

---

# Stage 3: Meaning and Code
level: Reader
intent: Types, semantics and translation.
gate: Score 70% or more across this stage's quizzes.
covers: programming-language-theory, compiler-design

This stage covers Knuth's attribute grammars, a compact free textbook by a language designer and two widely used compiler textbooks.

## Semantics of context-free languages
- id: cz9 · type: read · creator: Donald Knuth, with free explainers · year: 1968 · length: about 3 hours
- access: free | free explainers online

### Introduction
Knuth introduced attribute grammars, which attach meanings such as types and values to the nodes of a parse tree.

### Quiz
**Multiple choice.** What did Knuth introduce in “Semantics of context-free languages”?
- Attribute grammars ✓
- Regular expressions
- Object orientation

**Multiple choice.** Where are attributes attached in this method?
- Nodes of a parse tree ✓
- Memory chips
- Network cables

**Multiple choice.** Which meanings can attributes carry?
- Types and values ✓
- Colours and smells
- Prices

**Multiple choice.** Which year goes with Knuth's paper on semantics?
- 1968 ✓
- 1965
- 1970

## Compiler Construction
- id: cz10 · type: read · creator: Niklaus Wirth · year: 1996 · length: about 15 hours
- access: free | free online

### Introduction
The designer of Pascal shows how to build a complete, compact compiler for a small language called Oberon-0.

### Quiz
**Multiple choice.** Which small language does Wirth compile in “Compiler Construction”?
- Oberon-0 ✓
- Cool
- FORTRAN

**Multiple choice.** Which famous language did Niklaus Wirth design?
- Pascal ✓
- Java
- Python

**Multiple choice.** How is the compiler in the book described?
- Complete and compact ✓
- Huge and unfinished
- Missing a parser

**Multiple choice.** Which year goes with Wirth's “Compiler Construction”?
- 1996 ✓
- 1998
- 2003

## Modern Compiler Implementation in ML
- id: cz11 · type: read · creator: Andrew W. Appel · year: 1998 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The “Tiger book” builds a full compiler in the ML language, covering abstract syntax, type checking, intermediate code and register allocation.

### Quiz
**Multiple choice.** Which nickname does Appel's “Modern Compiler Implementation in ML” have?
- The Tiger book ✓
- The Dragon book
- The Owl book

**Multiple choice.** In which language is the compiler in Appel's book written?
- ML ✓
- COBOL
- Assembly only

**Multiple choice.** Who wrote “Modern Compiler Implementation in ML”?
- Andrew W. Appel ✓
- Niklaus Wirth
- Steven Muchnick

**Multiple choice.** Which year goes with Appel's ML compiler book?
- 1998 ✓
- 1996
- 2003

## Engineering a Compiler
- id: cz12 · type: read · creator: Keith Cooper and Linda Torczon · year: 2003 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
A modern textbook that treats compiler building as engineering, with a strong focus on optimisation and code generation.

### Quiz
**Multiple choice.** What does Cooper and Torczon's “Engineering a Compiler” focus strongly on?
- Optimisation and code generation ✓
- Typography
- User interfaces

**Multiple choice.** How do Cooper and Torczon treat compiler building?
- As engineering ✓
- As magic
- As art history

**Multiple choice.** Who wrote “Engineering a Compiler” with Keith Cooper?
- Linda Torczon ✓
- Frances Allen
- Grace Hopper

**Multiple choice.** Which year goes with the first edition of “Engineering a Compiler”?
- 2003 ✓
- 1998
- 1991

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Add type checking to your expression parser.
2. Translate a small function into three-address code by hand.
3. Explain the difference between an abstract syntax tree and a parse tree.

---

# Stage 4: Optimisation
level: Connoisseur
intent: Making code fast.
gate: Score 70% or more across this stage's quizzes.
covers: compiler-design, algorithms

This stage covers Frances Allen's control flow analysis, static single assignment form, register allocation by graph colouring and a classic advanced textbook.

## Control flow analysis
- id: cz13 · type: read · creator: Frances E. Allen, with free explainers · year: 1970 · length: about 3 hours
- access: free | free explainers online

### Introduction
Allen showed how to represent a program as a graph of basic blocks and find its loops, the basis of most later optimisation.

### Quiz
**Multiple choice.** How did Allen's “Control flow analysis” represent a program?
- As a graph of basic blocks ✓
- As a poem
- As a spreadsheet

**Multiple choice.** What structures in programs did Allen's method find?
- Loops ✓
- Comments
- Spelling errors

**Multiple choice.** Which award did Frances Allen later win?
- The Turing Award ✓
- The Booker Prize
- The Pulitzer Prize

**Multiple choice.** Which year goes with Allen's “Control flow analysis”?
- 1970 ✓
- 1965
- 1982

## Efficiently computing static single assignment form and the control dependence graph
- id: cz14 · type: read · creator: Ron Cytron and colleagues, with free explainers · year: 1991 · length: about 4 hours
- access: free | free explainers online
- link: https://cs.brown.edu/research/pubs/techreports/reports/CS-91-21.html

### Introduction
This paper made SSA form practical, a representation where each variable is assigned once, now used in most optimising compilers.

### Quiz
**Multiple choice.** In SSA form, as made practical by Cytron and colleagues, how often is each variable assigned?
- Once ✓
- Twice
- Never

**Multiple choice.** What do most optimising compilers now use, thanks to this work?
- SSA form ✓
- Punched cards
- Paper tape

**Multiple choice.** Who led the SSA paper?
- Ron Cytron ✓
- Donald Knuth
- Xavier Leroy

**Multiple choice.** Which year goes with the SSA paper?
- 1991 ✓
- 1970
- 2009

## Register allocation and spilling via graph coloring
- id: cz15 · type: read · creator: Gregory Chaitin, with free explainers · year: 1982 · length: about 2 hours
- access: free | free explainers online

### Introduction
Chaitin turned the problem of fitting variables into a few processor registers into colouring a graph, and showed what to do when colours run out.

### Quiz
**Multiple choice.** Which graph problem did Chaitin turn register allocation into?
- Graph colouring ✓
- Shortest path
- Travelling salesman

**Multiple choice.** What happens when there are not enough registers, in Chaitin's method?
- Some values are spilled to memory ✓
- The program crashes
- The computer slows to zero

**Multiple choice.** Who wrote the 1982 paper on register allocation?
- Gregory Chaitin ✓
- Peter Naur
- Andreas Gal

**Multiple choice.** Which year goes with Chaitin's register allocation paper?
- 1982 ✓
- 1991
- 1970

## Advanced Compiler Design and Implementation
- id: cz16 · type: read · creator: Steven Muchnick · year: 1997 · length: about 70 hours
- access: paid | buy, or borrow from a library

### Introduction
A large reference on optimisations used in real compilers, from loop transformations to instruction scheduling.

### Quiz
**Multiple choice.** Which kind of transformations does Muchnick's “Advanced Compiler Design and Implementation” cover?
- Loop transformations ✓
- Language translation
- Image filters

**Multiple choice.** Which ordering task for machine instructions does Muchnick cover?
- Instruction scheduling ✓
- Train scheduling
- Exam scheduling

**Multiple choice.** Who wrote “Advanced Compiler Design and Implementation”?
- Steven Muchnick ✓
- Andrew Appel
- Keith Cooper

**Multiple choice.** Which year goes with Muchnick's book?
- 1997 ✓
- 2003
- 1982

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw the control flow graph of a short function with a loop.
2. Convert a small function to SSA form and place the phi functions.
3. Colour an interference graph with three registers and decide what to spill.

---

# Stage 5: Just-in-Time and Virtual Machines
level: Specialist
intent: Compiling while running.
gate: Score 70% or more across this stage's quizzes.
covers: compiler-design, programming-languages

This stage covers the first fast Smalltalk system, the SELF compiler, trace-based compilation for JavaScript and a short history of just-in-time compilation.

## Efficient implementation of the Smalltalk-80 system
- id: cz17 · type: read · creator: L. Peter Deutsch and Allan M. Schiffman, with free explainers · year: 1984 · length: about 2 hours
- access: free | free explainers online

### Introduction
Deutsch and Schiffman translated Smalltalk bytecode to machine code on demand and cached method lookups, ideas used in every modern virtual machine.

### Quiz
**Multiple choice.** What did Deutsch and Schiffman translate on demand?
- Smalltalk bytecode to machine code ✓
- English to French
- Images to sound

**Multiple choice.** What did they cache to speed up calls?
- Method lookups ✓
- Web pages
- Photographs

**Multiple choice.** Which language did the 1984 paper implement?
- Smalltalk-80 ✓
- FORTRAN
- Go

**Multiple choice.** Which year goes with the Smalltalk-80 implementation paper?
- 1984 ✓
- 1989
- 2009

## An efficient implementation of SELF
- id: cz18 · type: read · creator: Craig Chambers, David Ungar and Elgin Lee · year: 1989 · length: about 3 hours
- access: free | free online
- link: https://bibliography.selflanguage.org/implementation.html

### Introduction
The SELF team made a very dynamic language run fast by compiling specialised versions of code for the types actually seen.

### Quiz
**Multiple choice.** How did the SELF compiler make a dynamic language fast?
- By compiling specialised versions for the types actually seen ✓
- By removing all loops
- By banning objects

**Multiple choice.** Who led the SELF implementation paper?
- Craig Chambers ✓
- Grace Hopper
- John Regehr

**Multiple choice.** What kind of language is SELF?
- A very dynamic object-oriented language ✓
- A spreadsheet
- A markup language

**Multiple choice.** Which year goes with the SELF implementation paper?
- 1989 ✓
- 1984
- 1996

## Trace-based just-in-time type specialization for dynamic languages
- id: cz19 · type: read · creator: Andreas Gal and colleagues · year: 2009 · length: about 3 hours
- access: free | free online

### Introduction
The TraceMonkey paper records hot loops as they run in a web browser's JavaScript engine and compiles those traces into fast machine code.

### Quiz
**Multiple choice.** What does the TraceMonkey compiler record and compile?
- Hot loops as they run ✓
- Users' keystrokes
- Network traffic

**Multiple choice.** Which language did TraceMonkey speed up?
- JavaScript ✓
- COBOL
- Lisp

**Multiple choice.** Who led the trace-based specialization paper?
- Andreas Gal ✓
- Craig Chambers
- Ron Cytron

**Multiple choice.** Which year goes with the TraceMonkey paper?
- 2009 ✓
- 2011
- 1989

## A brief history of just-in-time
- id: cz20 · type: read · creator: John Aycock · year: 2003 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
A survey tracing just-in-time compilation from early Lisp and regular-expression systems to Java virtual machines.

### Quiz
**Multiple choice.** What does Aycock's survey trace?
- The history of just-in-time compilation ✓
- The history of clocks
- The history of radio

**Multiple choice.** Which early system type does Aycock's survey start with?
- Lisp and regular-expression systems ✓
- Steam engines
- Telegraphs

**Multiple choice.** Who wrote “A brief history of just-in-time”?
- John Aycock ✓
- Andreas Gal
- Niklaus Wirth

**Multiple choice.** Which year goes with Aycock's survey?
- 2003 ✓
- 2009
- 1984

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a tiny bytecode interpreter and measure its speed.
2. Explain how an inline cache speeds up method calls.
3. Compare ahead-of-time and just-in-time compilation for a mobile app.

---

# Stage 6: Trust and Research
level: Expert
intent: Correct and tested compilers.
gate: Score 70% or more across this stage's quizzes.
covers: compiler-design, programming-language-theory

The final stage covers a formally verified compiler, random testing that found hundreds of compiler bugs, a compiler for image processing and current research.

## Formal verification of a realistic compiler
- id: cz21 · type: read · creator: Xavier Leroy · year: 2009 · length: about 3 hours
- access: free | free online
- link: https://xavierleroy.org/publi/compcert-CACM.pdf

### Introduction
Leroy describes CompCert, a C compiler proved correct with a proof assistant, so its output always behaves like its input.

### Quiz
**Multiple choice.** What is CompCert, described in Leroy's paper?
- A C compiler proved correct ✓
- A web browser
- A video codec

**Multiple choice.** Which tool was used to check CompCert's proof?
- A proof assistant ✓
- A calculator
- A spell checker

**Multiple choice.** Who wrote “Formal verification of a realistic compiler”?
- Xavier Leroy ✓
- Steven Muchnick
- Thorsten Ball

**Multiple choice.** Which year goes with Leroy's CompCert paper?
- 2009 ✓
- 2011
- 2003

## Finding and understanding bugs in C compilers
- id: cz22 · type: read · creator: Xuejun Yang, Yang Chen, Eric Eide and John Regehr · year: 2011 · length: about 3 hours
- access: free | free online
- link: https://www-old.cs.utah.edu/~regehr/papers/pldi11-preprint.pdf

### Introduction
The Csmith tool generated random C programs and found more than 325 bugs in common compilers, but almost none in CompCert's verified core.

### Quiz
**Multiple choice.** What did the Csmith tool generate?
- Random C programs ✓
- Random poems
- Random music

**Multiple choice.** Where did Csmith find almost no bugs?
- CompCert's verified core ✓
- Every compiler equally
- Old typewriters

**Multiple choice.** Whose research group made Csmith?
- John Regehr's ✓
- Donald Knuth's
- Grace Hopper's

**Multiple choice.** Which year goes with the Csmith paper?
- 2011 ✓
- 2009
- 2013

## Halide: a language and compiler for optimizing parallelism, locality, and recomputation in image processing pipelines
- id: cz23 · type: read · creator: Jonathan Ragan-Kelley and colleagues · year: 2013 · length: about 3 hours
- access: free | free online
- link: https://people.csail.mit.edu/jrk/halide-pldi13.pdf

### Introduction
Halide separates what an image filter computes from how it is scheduled, letting a compiler try many fast schedules automatically.

### Quiz
**Multiple choice.** What does Halide separate in an image filter?
- What it computes from how it is scheduled ✓
- Colours from shapes
- Input from output files

**Multiple choice.** Which kind of programs is Halide designed for?
- Image processing pipelines ✓
- Accounting ledgers
- Word processors

**Multiple choice.** Who led the Halide paper?
- Jonathan Ragan-Kelley ✓
- Xavier Leroy
- John Aycock

**Multiple choice.** Which year goes with the Halide paper?
- 2013 ✓
- 2011
- 2021

## Reading current research
- id: cz24 · type: read · creator: PLDI, CGO and arXiv cs.PL · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the problem, the technique, the benchmarks used and the speed-up or guarantee claimed.

### Quiz
**Multiple choice.** Which arXiv section covers programming languages and compilers?
- cs.PL ✓
- math.AG
- astro-ph

**Multiple choice.** What should you note about results in a compiler paper?
- The benchmarks used and speed-up claimed ✓
- The author's age
- The paper's colour

**Multiple choice.** Which conference is a leading venue for programming language design and implementation?
- PLDI ✓
- FIFA
- NATO

**Multiple choice.** Why should you check which benchmarks a paper uses?
- Results depend on the programs tested ✓
- Benchmarks are always the same
- They are decoration

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain what it means for a compiler to be proved correct.
2. Write a small random program generator and test two compilers with it.
3. Summarise a recent compiler paper for a school student.

---

# Final mastery check

Finishing all six stages makes you a capable student of compilers. To earn the **Ascent Mastery: Compilers** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Compiler project.** Build a working compiler for a small language, from parser to running code.
3. **Optimisation report.** Add two optimisations to your compiler and measure their effect.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a computer understand code written in words?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Programming languages | Stage 3 | The Programming languages path | Free + paid |
| Computer architecture | Stage 4 | The Computer architecture path | Free + paid |
| Algorithms | Stage 4 | The Algorithms path | Free + paid |

# Bridges to other subjects

- **Computer architecture:** machine code.
- **Logic:** proofs of correctness.
- **Linguistics:** grammars.
- **Security:** trusted toolchains.
- **Graphics:** shader compilers.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by computer scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
