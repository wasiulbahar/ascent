---
path: Model theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Model theory

The study of mathematical structures through the sentences that describe them: completeness and compactness, countable models of uncountable theories, quantifier elimination, stability and classification, and applications to algebra, geometry, number theory and computer science. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free encyclopedia entry, a free logic textbook, historic papers, a RAND report and free research papers cover the core. You need a first course in logic or abstract algebra and comfort with proofs.

# About model theory

Model theory studies the relationship between formal languages and the structures they describe, such as groups, fields and orderings. It asks what a set of axioms can and cannot pin down, and it has become a powerful tool for proving theorems in algebra, geometry and number theory.

This path starts with friendly introductions, reads the founding results of Löwenheim, Skolem, Gödel and Henkin, learns compactness and quantifier elimination, studies stability theory, follows model theory into algebraic geometry and number theory, and ends with finite models, computation and current research.

**Trivia**
- Skolem's paradox: set theory proves that uncountable sets exist, yet if it has a model at all it has a countable one.
- Alfred Tarski's decision method for algebra and geometry was first published as a RAND Corporation report in 1948.
- Abraham Robinson used model theory to make Leibniz's infinitesimals rigorous, three centuries after calculus began.
- Model theory helped prove deep results about curves and number theory, including Ehud Hrushovski's proof of the Mordell–Lang conjecture for function fields.

### Timeline
- **1915 · Leopold Löwenheim** shows a sentence with an infinite model has a countable one.
- **1922 · Thoralf Skolem** describes the paradox of countable models of set theory.
- **1930 · Kurt Gödel** proves the completeness theorem for first-order logic.
- **1936 · Anatoly Malcev** proves the compactness theorem in full generality.
- **1948 · Alfred Tarski** publishes a decision method for elementary algebra and geometry.
- **1961 · Abraham Robinson** introduces nonstandard analysis.
- **1965 · Michael Morley** proves his categoricity theorem.
- **1978 · Saharon Shelah** publishes classification theory.
- **1996 · Ehud Hrushovski** proves the Mordell–Lang conjecture for function fields.
- **2011 · Jonathan Pila** uses o-minimality to prove the André–Oort conjecture for products of modular curves.

# What you will be able to do

At the end of this path you will know model theory the way a strong graduate course expects. You will be able to:

- **Use the basic theorems:** completeness, compactness and Löwenheim–Skolem.
- **Analyse theories:** quantifier elimination, types and saturation.
- **Understand classification:** categoricity, stability and strongly minimal sets.
- **Apply model theory:** to fields, geometry and number theory.
- **Connect to computation:** finite models, decidability and descriptive complexity.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and logicians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Sentences and structures.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, mathematical-logic

Begin with a free encyclopedia entry, a free logic textbook and two standard model theory textbooks.

## Model theory (Stanford Encyclopedia of Philosophy)
- id: kdu1 · type: read · creator: Wilfrid Hodges · length: about 3 hours
- access: free | free online
- link: https://plato.stanford.edu/entries/model-theory/

### Introduction
A clear free overview of what model theory studies, its basic notions and its place between logic and mathematics.

### Quiz
**Multiple choice.** Which online encyclopedia hosts Hodges's model theory entry?
- The Stanford Encyclopedia of Philosophy ✓
- Wikipedia only
- Britannica Kids

**Multiple choice.** Which two areas does Hodges place model theory between?
- Logic and mathematics ✓
- Law and medicine
- Art and music

**Multiple choice.** Who wrote the encyclopedia entry on model theory?
- Wilfrid Hodges ✓
- David Marker
- Saharon Shelah

**Multiple choice.** How can you read Hodges's model theory entry?
- Free online ✓
- Only in print
- Only by subscription

## A Friendly Introduction to Mathematical Logic
- id: kdu2 · type: read · creator: Christopher Leary and Lars Kristiansen · year: 2015 · length: about 40 hours
- access: free | free online
- link: https://milneopentextbooks.org/a-friendly-introduction-to-mathematical-logic/

### Introduction
An open textbook covering structures, deductions, completeness and incompleteness, with a gentle pace and many exercises.

### Quiz
**Multiple choice.** What kind of textbook is the 2015 edition of Leary and Kristiansen?
- An open textbook, free online ✓
- A paid video series
- A comic

**Multiple choice.** Which theorem about proofs and truth does Leary and Kristiansen prove early on?
- The completeness theorem ✓
- Fermat's last theorem
- The four colour theorem

**Multiple choice.** Who wrote “A Friendly Introduction to Mathematical Logic” with Lars Kristiansen?
- Christopher Leary ✓
- David Marker
- Wilfrid Hodges

**Multiple choice.** Which year did the free second edition of Leary and Kristiansen appear?
- 2015 ✓
- 2002
- 1973

## Model Theory: An Introduction
- id: kdu3 · type: read · creator: David Marker · year: 2002 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A graduate textbook that stresses applications to algebra, with chapters on fields, quantifier elimination and stability.

### Quiz
**Multiple choice.** Which subject's applications does Marker's textbook stress?
- Algebra ✓
- Biology
- Linguistics

**Multiple choice.** Which technique for simplifying formulas has its own chapter in Marker?
- Quantifier elimination ✓
- Long division
- Spell checking

**Multiple choice.** Who wrote “Model Theory: An Introduction”?
- David Marker ✓
- Katrin Tent
- Chen Chung Chang

**Multiple choice.** Which year was Marker's “Model Theory: An Introduction” published?
- 2002 ✓
- 2012
- 1973

## A Course in Model Theory
- id: kdu4 · type: read · creator: Katrin Tent and Martin Ziegler · year: 2012 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A modern graduate course from the basics to stability theory and simple theories, with careful proofs.

### Quiz
**Multiple choice.** Which advanced theory does Tent and Ziegler's course reach?
- Stability theory ✓
- Relativity theory
- Music theory

**Multiple choice.** How are the proofs in Tent and Ziegler described?
- Careful ✓
- Missing
- Sung

**Multiple choice.** Who wrote “A Course in Model Theory” with Martin Ziegler?
- Katrin Tent ✓
- David Marker
- Anand Pillay

**Multiple choice.** Which year was Tent and Ziegler's course published?
- 2012 ✓
- 2002
- 1996

---

# Stage 2: Founding Theorems
level: Explorer
intent: What axioms can pin down.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, formal-logic

This stage covers Löwenheim's theorem, Skolem's paradox, Gödel's completeness theorem and Henkin's new proof.

## On possibilities in the calculus of relatives
- id: kdu5 · type: read · creator: Leopold Löwenheim, with free explainers · year: 1915 · length: about 2 hours
- access: free | free explainers online

### Introduction
Löwenheim showed that a first-order sentence with an infinite model also has a countable one, the first result of model theory.

### Quiz
**Multiple choice.** What kind of model must a sentence with an infinite model also have, by Löwenheim?
- A countable one ✓
- A finite one
- No other model

**Multiple choice.** Which theorem now bears Löwenheim's name with Skolem's?
- The Löwenheim–Skolem theorem ✓
- The Gauss–Bonnet theorem
- The Cauchy–Schwarz inequality

**Multiple choice.** Which country was Leopold Löwenheim from?
- Germany ✓
- Japan
- Mexico

**Multiple choice.** Which year did Löwenheim publish his theorem?
- 1915 ✓
- 1922
- 1930

## Skolem's paradox
- id: kdu6 · type: read · creator: Thoralf Skolem, with free explainers · year: 1922 · length: about 2 hours
- access: free | free explainers online
- link: https://plato.stanford.edu/entries/paradox-skolem/

### Introduction
Skolem pointed out that set theory, which proves uncountable sets exist, has a countable model if it has any model.

### Quiz
**Multiple choice.** What kind of model does set theory have if it has any, by Skolem?
- A countable one ✓
- Only an uncountable one
- None at all

**Multiple choice.** Why does Skolem's result seem paradoxical?
- Set theory proves uncountable sets exist ✓
- It is written backwards
- It uses no logic

**Multiple choice.** Which country was Thoralf Skolem from?
- Norway ✓
- Italy
- India

**Multiple choice.** Which year did Skolem describe his paradox?
- 1922 ✓
- 1915
- 1936

## The completeness of the axioms of the functional calculus of logic
- id: kdu7 · type: read · creator: Kurt Gödel, with free explainers · year: 1930 · length: about 3 hours
- access: free | free explainers online

### Introduction
Gödel's doctoral thesis proved that every consistent first-order theory has a model, so truth in all models matches provability.

### Quiz
**Multiple choice.** What does every consistent first-order theory have, by Gödel's 1930 theorem?
- A model ✓
- A contradiction
- A finite proof of everything

**Multiple choice.** What does Gödel's completeness theorem match truth in all models with?
- Provability ✓
- Beauty
- Popularity

**Multiple choice.** What kind of work was Gödel's completeness proof?
- His doctoral thesis ✓
- A newspaper article
- A play

**Multiple choice.** Which year did Gödel publish the completeness theorem?
- 1930 ✓
- 1922
- 1949

## The completeness of the first-order functional calculus
- id: kdu8 · type: read · creator: Leon Henkin, *Journal of Symbolic Logic* · year: 1949 · length: about 2 hours
- access: free-and-paid | free explainers online; the paper is in a paid journal

### Introduction
Henkin gave a new proof of completeness by building a model out of the language itself, the method most textbooks now use.

### Quiz
**Multiple choice.** Out of what did Henkin build his model?
- The language itself ✓
- Wooden blocks
- Real numbers only

**Multiple choice.** Which method do most textbooks now use to prove completeness?
- Henkin's method ✓
- Euclid's method
- The Monte Carlo method

**Multiple choice.** Which journal published Henkin's proof?
- *Journal of Symbolic Logic* ✓
- *Nature*
- *Annals of Physics*

**Multiple choice.** Which year did Henkin publish his completeness proof?
- 1949 ✓
- 1930
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Prove that a first-order theory with arbitrarily large finite models has an infinite model.
2. Explain Skolem's paradox and why it is not a contradiction.
3. Outline Henkin's proof of completeness in five steps.

---

# Stage 3: Compactness and Elimination
level: Reader
intent: Powerful classical tools.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, set-theory

This stage covers Malcev's compactness theorem, Tarski's decision method, the classic Chang and Keisler text and Robinson's nonstandard analysis.

## Malcev's compactness theorem
- id: kdu9 · type: read · creator: Anatoly Malcev, with free explainers · year: 1936 · length: about 2 hours
- access: free | free explainers online

### Introduction
Malcev proved that a set of first-order sentences has a model if every finite part does, for languages of any size, and used it in algebra.

### Quiz
**Multiple choice.** When does a set of sentences have a model, by the compactness theorem?
- If every finite part has a model ✓
- Only if it is empty
- Never

**Multiple choice.** In which subject did Malcev first apply compactness?
- Group theory and algebra ✓
- Astronomy
- Botany

**Multiple choice.** In which country did Anatoly Malcev work?
- The Soviet Union ✓
- France
- Canada

**Multiple choice.** Which year did Malcev prove compactness in full generality?
- 1936 ✓
- 1930
- 1948

## A Decision Method for Elementary Algebra and Geometry
- id: kdu10 · type: read · creator: Alfred Tarski · year: 1948 · length: about 6 hours
- access: free | free online

### Introduction
Tarski showed by quantifier elimination that every statement of elementary algebra about the real numbers can be decided by an algorithm.

### Quiz
**Multiple choice.** Which organisation first published Tarski's decision method?
- The RAND Corporation ✓
- The Vatican
- The BBC

**Multiple choice.** Which technique did Tarski use to decide statements about the real numbers?
- Quantifier elimination ✓
- Guessing
- Voting

**Multiple choice.** About which number system can elementary statements be decided, by Tarski?
- The real numbers ✓
- The whole numbers with multiplication only
- No numbers

**Multiple choice.** Which year was Tarski's decision method first published?
- 1948 ✓
- 1936
- 1965

## Model Theory (Chang and Keisler)
- id: kdu11 · type: read · creator: Chen Chung Chang and H. Jerome Keisler · year: 1973 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic graduate reference on ultraproducts, saturated models and much else, used for decades.

### Quiz
**Multiple choice.** Which construction from many models is a highlight of Chang and Keisler?
- Ultraproducts ✓
- Spreadsheets
- Origami

**Multiple choice.** Which models with every possible type realised does Chang and Keisler study?
- Saturated models ✓
- Fashion models
- Weather models

**Multiple choice.** Who wrote “Model Theory” (1973) with H. Jerome Keisler?
- Chen Chung Chang ✓
- David Marker
- Abraham Robinson

**Multiple choice.** Which year was Chang and Keisler's “Model Theory” first published?
- 1973 ✓
- 1948
- 2002

## Non-standard Analysis
- id: kdu12 · type: read · creator: Abraham Robinson · year: 1966 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
Robinson used model theory to build number systems with infinitely small numbers, making Leibniz's infinitesimals rigorous.

### Quiz
**Multiple choice.** Whose infinitesimals did Robinson make rigorous?
- Leibniz's ✓
- Pythagoras's
- Einstein's

**Multiple choice.** What kind of numbers did Robinson's systems include?
- Infinitely small numbers ✓
- Only negative numbers
- Only primes

**Multiple choice.** Who wrote “Non-standard Analysis”?
- Abraham Robinson ✓
- Alfred Tarski
- Michael Morley

**Multiple choice.** Which year was Robinson's book “Non-standard Analysis” published?
- 1966 ✓
- 1961
- 1973

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Use compactness to build a model of arithmetic with an infinite number.
2. Show by quantifier elimination that dense linear orders without endpoints are complete.
3. Prove the derivative of x² is 2x with infinitesimals.

---

# Stage 4: Stability and Classification
level: Connoisseur
intent: Counting and sorting theories.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, abstract-algebra

This stage covers Morley's categoricity theorem, strongly minimal sets, Shelah's classification theory and geometric stability theory.

## Categoricity in power
- id: kdu13 · type: read · creator: Michael Morley, *Transactions of the American Mathematical Society* · year: 1965 · length: about 4 hours
- access: free | free online

### Introduction
Morley proved that a countable theory with one model in some uncountable size has exactly one model in every uncountable size.

### Quiz
**Multiple choice.** What did Morley show about a theory categorical in one uncountable size?
- It is categorical in all uncountable sizes ✓
- It has no models
- It is inconsistent

**Multiple choice.** Which journal published “Categoricity in power”?
- *Transactions of the American Mathematical Society* ✓
- *Science*
- *The Economist*

**Multiple choice.** Who wrote “Categoricity in power”?
- Michael Morley ✓
- Saharon Shelah
- Leon Henkin

**Multiple choice.** Which year did Morley publish his categoricity theorem?
- 1965 ✓
- 1971
- 1978

## On strongly minimal sets
- id: kdu14 · type: read · creator: John Baldwin and Alistair Lachlan, *Journal of Symbolic Logic* · year: 1971 · length: about 4 hours
- access: free-and-paid | free explainers online; the paper is in a paid journal

### Introduction
Baldwin and Lachlan explained Morley's theorem through strongly minimal sets, which have a notion of dimension like vector spaces.

### Quiz
**Multiple choice.** What do strongly minimal sets have, like vector spaces?
- A notion of dimension ✓
- A colour
- A capital city

**Multiple choice.** Whose theorem did Baldwin and Lachlan explain?
- Morley's ✓
- Fermat's
- Gödel's incompleteness

**Multiple choice.** Who wrote “On strongly minimal sets” with John Baldwin?
- Alistair Lachlan ✓
- Michael Morley
- Anand Pillay

**Multiple choice.** Which year was “On strongly minimal sets” published?
- 1971 ✓
- 1965
- 1996

## Classification Theory and the Number of Non-isomorphic Models
- id: kdu15 · type: read · creator: Saharon Shelah · year: 1978 · length: about 100 hours
- access: paid | buy, or borrow from a library

### Introduction
Shelah's vast work sorted first-order theories by how many models they have, introducing stability and forking.

### Quiz
**Multiple choice.** What did Shelah sort theories by?
- How many models they have ✓
- Their age
- Their length in pages

**Multiple choice.** Which relation between types did Shelah introduce?
- Forking ✓
- Spooning
- Knitting

**Multiple choice.** Who wrote “Classification Theory and the Number of Non-isomorphic Models”?
- Saharon Shelah ✓
- Michael Morley
- Wilfrid Hodges

**Multiple choice.** Which year was Shelah's classification theory first published?
- 1978 ✓
- 1965
- 1996

## Geometric Stability Theory
- id: kdu16 · type: read · creator: Anand Pillay · year: 1996 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A graduate book on the geometry of definable sets in stable theories, the toolkit behind later applications to algebraic geometry.

### Quiz
**Multiple choice.** Which sets' geometry does Pillay's book study?
- Definable sets in stable theories ✓
- Tennis sets
- Film sets

**Multiple choice.** Which later applications did geometric stability theory support?
- Applications to algebraic geometry ✓
- Applications to cooking
- Applications to tax law

**Multiple choice.** Who wrote “Geometric Stability Theory”?
- Anand Pillay ✓
- Saharon Shelah
- Lou van den Dries

**Multiple choice.** Which year was Pillay's “Geometric Stability Theory” published?
- 1996 ✓
- 1978
- 2012

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Show that the theory of infinite vector spaces over a finite field is categorical in every infinite size.
2. Explain the dimension of a strongly minimal set with an example.
3. Describe in plain words what it means for a theory to be stable.

---

# Stage 5: Model Theory Meets Mathematics
level: Specialist
intent: Fields, geometry and numbers.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, algebraic-geometry

This stage covers the Ax–Kochen theorem, Hrushovski's Mordell–Lang proof, o-minimal structures and Pila's work on André–Oort.

## Diophantine problems over local fields
- id: kdu17 · type: read · creator: James Ax and Simon Kochen, with free explainers · year: 1965 · length: about 3 hours
- access: free | free explainers online

### Introduction
Ax and Kochen used ultraproducts to show that a conjecture of Artin about p-adic forms holds for all but finitely many primes.

### Quiz
**Multiple choice.** For how many primes does Artin's conjecture fail, by Ax and Kochen?
- At most finitely many ✓
- Infinitely many
- Every prime

**Multiple choice.** Which model-theoretic construction did Ax and Kochen use?
- Ultraproducts ✓
- Pie charts
- Flowcharts

**Multiple choice.** Whose conjecture about p-adic forms did Ax and Kochen study?
- Emil Artin's ✓
- Fermat's
- Goldbach's

**Multiple choice.** Which year did Ax and Kochen publish their theorem?
- 1965 ✓
- 1973
- 1996

## The Mordell–Lang conjecture for function fields
- id: kdu18 · type: read · creator: Ehud Hrushovski, *Journal of the American Mathematical Society* · year: 1996 · length: about 5 hours
- access: free | free online

### Introduction
Hrushovski used geometric stability theory to prove a major conjecture in number theory and algebraic geometry.

### Quiz
**Multiple choice.** Which model-theoretic tool did Hrushovski use for Mordell–Lang?
- Geometric stability theory ✓
- Truth tables
- Venn diagrams

**Multiple choice.** For which fields did Hrushovski prove the Mordell–Lang conjecture?
- Function fields ✓
- Wheat fields
- Magnetic fields

**Multiple choice.** Which journal published Hrushovski's proof?
- *Journal of the American Mathematical Society* ✓
- *Nature*
- *Mind*

**Multiple choice.** Which year did Hrushovski publish his Mordell–Lang proof?
- 1996 ✓
- 1965
- 2011

## Tame Topology and O-minimal Structures
- id: kdu19 · type: read · creator: Lou van den Dries · year: 1998 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A short book on o-minimal structures, where definable sets are tame: finitely many pieces, no wild fractals.

### Quiz
**Multiple choice.** How are definable sets described in van den Dries's o-minimal structures?
- Tame ✓
- Wild
- Invisible

**Multiple choice.** Into how many pieces do o-minimal definable sets split?
- Finitely many ✓
- Uncountably many
- None

**Multiple choice.** Who wrote “Tame Topology and O-minimal Structures”?
- Lou van den Dries ✓
- Anand Pillay
- Jonathan Pila

**Multiple choice.** Which year was van den Dries's book published?
- 1998 ✓
- 1996
- 2011

## O-minimality and the André–Oort conjecture for Cn
- id: kdu20 · type: read · creator: Jonathan Pila, *Annals of Mathematics* · year: 2011 · length: about 5 hours
- access: free | free online
- link: https://annals.math.princeton.edu/2011/173-3/p11

### Introduction
Pila used counting results from o-minimality to prove a case of the André–Oort conjecture, a striking use of logic in number theory.

### Quiz
**Multiple choice.** Which logical tool gave Pila his counting results?
- O-minimality ✓
- Truth tables
- Syllogisms

**Multiple choice.** Whose conjecture did Pila prove a case of?
- André and Oort's ✓
- Fermat's
- Poincaré's

**Multiple choice.** Which journal published Pila's paper?
- *Annals of Mathematics* ✓
- *Journal of Symbolic Logic*
- *Science*

**Multiple choice.** Which year was Pila's André–Oort paper published?
- 2011 ✓
- 1998
- 1965

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain what an ultraproduct is with a simple example.
2. Show that the definable subsets of the real line in the ordered field of reals are finite unions of intervals and points.
3. Describe one way model theory has helped number theory.

---

# Stage 6: Finite Models and Frontiers
level: Expert
intent: Computation and research.
gate: Score 70% or more across this stage's quizzes.
covers: model-theory, theoretical-computer-science

The final stage covers Fagin's theorem, finite model theory, a recent breakthrough linking model theory and set theory, and current research.

## Generalized first-order spectra and polynomial-time recognizable sets
- id: kdu21 · type: read · creator: Ronald Fagin, with free explainers · year: 1974 · length: about 3 hours
- access: free | free explainers online

### Introduction
Fagin showed that the problems in NP are exactly those expressible in existential second-order logic, founding descriptive complexity.

### Quiz
**Multiple choice.** Which complexity class did Fagin describe with logic?
- NP ✓
- P only
- EXP only

**Multiple choice.** Which logic captures NP, by Fagin's theorem?
- Existential second-order logic ✓
- Fuzzy logic
- Modal logic

**Multiple choice.** Which field did Fagin's theorem found?
- Descriptive complexity ✓
- Organic chemistry
- Ethnography

**Multiple choice.** Which year did Fagin publish his theorem?
- 1974 ✓
- 2004
- 1965

## Elements of Finite Model Theory
- id: kdu22 · type: read · creator: Leonid Libkin · year: 2004 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A graduate text on logic over finite structures, with games, locality and links to databases and complexity.

### Quiz
**Multiple choice.** Which kind of structures does Libkin's book study?
- Finite structures ✓
- Only infinite fields
- Buildings

**Multiple choice.** Which games appear in Libkin's book?
- Ehrenfeucht–Fraïssé games ✓
- Football games
- Card games

**Multiple choice.** Who wrote “Elements of Finite Model Theory”?
- Leonid Libkin ✓
- Ronald Fagin
- David Marker

**Multiple choice.** Which year was Libkin's book published?
- 2004 ✓
- 1974
- 2016

## Cofinality spectrum problems in model theory, set theory and general topology
- id: kdu23 · type: read · creator: Maryanthe Malliaris and Saharon Shelah, *Journal of the American Mathematical Society* · year: 2016 · length: about 6 hours
- access: free | free online

### Introduction
Malliaris and Shelah proved two cardinal numbers p and t are equal, solving an old set theory problem with model-theoretic tools.

### Quiz
**Multiple choice.** Which two cardinals did Malliaris and Shelah prove equal?
- p and t ✓
- aleph-one and aleph-two
- zero and one

**Multiple choice.** Which tools solved this old set theory problem?
- Model-theoretic tools ✓
- Telescopes
- Surveys

**Multiple choice.** Who wrote the cofinality spectrum paper with Saharon Shelah?
- Maryanthe Malliaris ✓
- Anand Pillay
- Katrin Tent

**Multiple choice.** Which year was the cofinality spectrum paper published?
- 2016 ✓
- 2004
- 1978

## Reading current research
- id: kdu24 · type: read · creator: arXiv math.LO and the *Journal of Symbolic Logic* · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper in model theory, noting the theory studied and the main theorem.

### Quiz
**Multiple choice.** Which arXiv section covers logic, including model theory?
- math.LO ✓
- math.AP
- cs.GR

**Multiple choice.** What should you identify first in a model theory paper?
- The theory studied and the main theorem ✓
- The font
- The page count

**Multiple choice.** Which journal is a leading home for logic research?
- *Journal of Symbolic Logic* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Why check which structures a paper's results apply to?
- Results often hold only for certain theories ✓
- To count the pages
- To find the authors' ages

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Use an Ehrenfeucht–Fraïssé game to show two finite orders of different sizes can agree on short sentences.
2. Write graph three-colourability as an existential second-order sentence.
3. Summarise a recent model theory paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of model theory. To earn the **Ascent Mastery: Model theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Proof portfolio.** Write ten careful proofs using compactness, quantifier elimination, types and categoricity.
3. **Application project.** Study one structure, such as a field or an ordering, and describe its definable sets.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Can axioms describe the natural numbers exactly?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Set theory | Stage 3 | The Set theory path | Free + paid |
| Logic | Stage 1 | The Logic path | Free + paid |
| Algebraic geometry | Stage 5 | The Algebraic geometry path | Free + paid |

# Bridges to other subjects

- **Algebra:** fields and groups.
- **Number theory:** counting rational points.
- **Computer science:** databases and complexity.
- **Philosophy:** truth and meaning.
- **Analysis:** infinitesimals.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians and logicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
