---
path: Fuzzy logic
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Fuzzy logic

The mathematics of “more or less”: vagueness and many-valued logic, Zadeh's fuzzy sets, linguistic rules, fuzzy controllers in trains and cement kilns, fuzzy decisions and possibility, the debates over whether fuzziness is needed, and modern type-2 and neuro-fuzzy systems. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Zadeh's founding paper, two encyclopedia entries, a free course from India and free software guides cover the core. You need school algebra and some basic logic; free Python or MATLAB-style tools are all the software you need.

# About fuzzy logic

Fuzzy logic lets statements be partly true, with degrees between 0 and 1, so that vague words like “tall”, “warm” or “fast” can be used in precise calculations. It grew from Lotfi Zadeh's 1965 idea of fuzzy sets and became a practical way to turn human rules of thumb into working controllers.

This path starts with popular histories and a free course, learns vagueness and fuzzy sets, builds fuzzy controllers like the ones in Japanese trains, studies fuzzy decisions and possibility, weighs the logic and its critics, and ends with type-2 fuzzy sets, fuzzy clustering and current research.

**Trivia**
- Lotfi Zadeh was born in Baku, grew up in Tehran and spent his career at the University of California, Berkeley.
- The Sendai subway in Japan opened in 1987 with fuzzy train control that gave smoother starts and stops.
- In the early 1990s Japanese shops sold “fuzzy” washing machines, rice cookers and cameras.
- Ebrahim Mamdani's first fuzzy controller, in London, ran a small steam engine using rules written in words.

### Timeline
- **1920 · Jan Łukasiewicz** proposes a three-valued logic.
- **1937 · Max Black** analyses vagueness with consistency profiles.
- **1965 · Lotfi Zadeh** introduces fuzzy sets.
- **1970 · Richard Bellman and Lotfi Zadeh** describe decision-making in a fuzzy environment.
- **1975 · Ebrahim Mamdani and Sedrak Assilian** build the first fuzzy controller.
- **1978 · *Fuzzy Sets and Systems*** begins as the field's journal.
- **1985 · Tomohiro Takagi and Michio Sugeno** propose a new kind of fuzzy model.
- **1987 · The Sendai subway** opens with fuzzy train control.
- **1993 · Jyh-Shing Roger Jang** combines fuzzy systems with neural networks in ANFIS.
- **1998 · Petr Hájek** sets out a basic fuzzy logic in his metamathematics.

# What you will be able to do

At the end of this path you will know fuzzy logic the way a strong undergraduate course expects. You will be able to:

- **Use fuzzy sets:** membership functions, operations and linguistic variables.
- **Build fuzzy controllers:** Mamdani and Takagi–Sugeno rule bases and defuzzification.
- **Reason with uncertainty:** possibility theory and fuzzy decision-making.
- **Understand the logic:** many-valued logics, t-norms and the main criticisms.
- **Apply modern methods:** neuro-fuzzy systems, type-2 sets and fuzzy clustering.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mathematicians and engineers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Shades of grey.
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, logic

Begin with two popular books on the fuzzy boom, a free encyclopedia entry and a free course from India.

## Fuzzy Thinking: The New Science of Fuzzy Logic
- id: kla1 · type: read · creator: Bart Kosko · year: 1993 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A lively, opinionated book arguing that the world is a matter of degree and that black-and-white logic misleads us.

### Quiz
**Multiple choice.** What does Kosko argue the world is a matter of?
- Degree ✓
- Luck
- Taste

**Multiple choice.** Which kind of logic does Kosko say misleads us?
- Black-and-white logic ✓
- Fuzzy logic
- Musical logic

**Multiple choice.** How is the style of “Fuzzy Thinking” best described?
- Lively and opinionated ✓
- Dry and legal
- Silent

**Multiple choice.** Which year goes with “Fuzzy Thinking”?
- 1993 ✓
- 1965
- 1987

## Fuzzy Logic: The Revolutionary Computer Technology That Is Changing Our World
- id: kla2 · type: read · creator: Daniel McNeill and Paul Freiberger · year: 1993 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A journalistic history of Zadeh's idea, its cool reception in the West and its success in Japanese trains and appliances.

### Quiz
**Multiple choice.** Where did McNeill and Freiberger find fuzzy logic's early commercial success?
- Japan ✓
- Antarctica
- Iceland

**Multiple choice.** How was fuzzy logic first received in the West, according to McNeill and Freiberger?
- Coolly ✓
- With parades
- With a Nobel prize

**Multiple choice.** Which everyday products used fuzzy control?
- Trains and appliances ✓
- Shoes and hats
- Books and pens

**Multiple choice.** Which year goes with McNeill and Freiberger's history of fuzzy logic?
- 1993 ✓
- 1987
- 2001

## Fuzzy Logic (Stanford Encyclopedia of Philosophy)
- id: kla3 · type: read · creator: Petr Cintula, Christian Fermüller and Carles Noguera · year: 2017 · length: about 3 hours
- access: free | free online
- link: https://plato.stanford.edu/entries/logic-fuzzy/

### Introduction
A free encyclopedia entry on fuzzy logic as a family of logics, its connectives, proof systems and philosophical uses.

### Quiz
**Multiple choice.** Which encyclopedia publishes the entry by Cintula, Fermüller and Noguera?
- The Stanford Encyclopedia of Philosophy ✓
- Encyclopaedia Britannica Kids
- Wikipedia only

**Multiple choice.** How does the encyclopedia entry treat fuzzy logic?
- As a family of logics ✓
- As a single gadget
- As a myth

**Multiple choice.** Is the Stanford entry on fuzzy logic free to read?
- Yes ✓
- No
- Only in Stanford

**Multiple choice.** Which year goes with the first version of the Stanford entry on fuzzy logic?
- 2017 ✓
- 2000
- 1993

## Fuzzy Logic and Neural Networks
- id: kla4 · type: course · creator: Dilip Kumar Pratihar, IIT Kharagpur on NPTEL · length: about 30 hours
- access: free | free online
- link: https://nptel.ac.in/courses/127105006

### Introduction
A free Indian course on fuzzy sets, fuzzy reasoning, fuzzy controllers and their combination with neural networks.

### Quiz
**Multiple choice.** Which institute's teacher gives the NPTEL fuzzy logic course?
- IIT Kharagpur ✓
- MIT
- ETH Zurich

**Multiple choice.** Which other technique does Pratihar's course combine with fuzzy logic?
- Neural networks ✓
- Origami
- Cooking

**Multiple choice.** Which platform hosts Pratihar's course?
- NPTEL ✓
- Netflix
- Spotify

**Multiple choice.** Who teaches “Fuzzy Logic and Neural Networks” on NPTEL?
- Dilip Kumar Pratihar ✓
- Lotfi Zadeh
- Bart Kosko

---

# Stage 2: Vagueness and Fuzzy Sets
level: Explorer
intent: Membership by degree.
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, set-theory

This stage covers a philosopher's analysis of vagueness, Zadeh's founding paper, fuzzy sets valued in lattices and linguistic variables.

## Vagueness: An Exercise in Logical Analysis
- id: kla5 · type: read · creator: Max Black, *Philosophy of Science* · year: 1937 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Black analysed vague words with “consistency profiles”, an idea close to the fuzzy membership functions that came later.

### Quiz
**Multiple choice.** What did Black use to analyse vague words?
- Consistency profiles ✓
- Bar codes
- Dice

**Multiple choice.** Which later idea are Black's profiles close to?
- Fuzzy membership functions ✓
- Plate tectonics
- Double-entry bookkeeping

**Multiple choice.** Which journal published Black's paper on vagueness?
- *Philosophy of Science* ✓
- *Information and Control*
- *IEEE Expert*

**Multiple choice.** Which year goes with Black's “Vagueness: An Exercise in Logical Analysis”?
- 1937 ✓
- 1920
- 1965

## Fuzzy Sets
- id: kla6 · type: read · creator: Lotfi Zadeh, *Information and Control* · year: 1965 · length: about 2 hours
- access: free | free online (open archive)
- link: https://doi.org/10.1016/S0019-9958(65)90241-X

### Introduction
Zadeh's founding paper defines sets whose members belong to a degree between 0 and 1, with union, intersection and complement.

### Quiz
**Multiple choice.** Between which two numbers do membership degrees lie in Zadeh's paper?
- 0 and 1 ✓
- 1 and 100
- -5 and 5

**Multiple choice.** Which operation on sets does Zadeh define?
- Intersection ✓
- Photosynthesis
- Taxation

**Multiple choice.** Which journal published Zadeh's “Fuzzy Sets”?
- *Information and Control* ✓
- *Philosophy of Science*
- *Nature*

**Multiple choice.** Which year goes with Zadeh's “Fuzzy Sets”?
- 1965 ✓
- 1967
- 1975

## L-Fuzzy Sets
- id: kla7 · type: read · creator: Joseph Goguen, *Journal of Mathematical Analysis and Applications* · year: 1967 · length: about 3 hours
- access: free | free online (open archive)
- link: https://doi.org/10.1016/0022-247X(67)90189-8

### Introduction
Goguen let membership values come from an ordered structure called a lattice, not just numbers between 0 and 1.

### Quiz
**Multiple choice.** Which ordered structure supplies membership values in Goguen's paper?
- A lattice ✓
- A ladder
- A spreadsheet

**Multiple choice.** How does Goguen's idea extend Zadeh's?
- Values need not be numbers between 0 and 1 ✓
- It removes membership
- It forbids sets

**Multiple choice.** Which journal published “L-Fuzzy Sets”?
- *Journal of Mathematical Analysis and Applications* ✓
- *Information and Control*
- *Management Science*

**Multiple choice.** Which year goes with Goguen's “L-Fuzzy Sets”?
- 1967 ✓
- 1965
- 1978

## The Concept of a Linguistic Variable and Its Application to Approximate Reasoning
- id: kla8 · type: read · creator: Lotfi Zadeh, *Information Sciences* · year: 1975 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
A three-part paper introducing variables whose values are words, such as “young” or “very old”, and rules for reasoning with them.

### Quiz
**Multiple choice.** What are the values of a linguistic variable?
- Words ✓
- Prime numbers
- Colours only

**Multiple choice.** How many parts does Zadeh's linguistic variable paper have?
- Three ✓
- One
- Ten

**Multiple choice.** Which kind of reasoning does the paper apply linguistic variables to?
- Approximate reasoning ✓
- Legal reasoning
- Moral reasoning

**Multiple choice.** Which year goes with Zadeh's linguistic variable paper?
- 1975 ✓
- 1965
- 1985

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw membership functions for “cold”, “warm” and “hot” and combine them.
2. Compare Black's analysis of vagueness with Zadeh's fuzzy sets.
3. Explain how fuzzy membership differs from probability.

---

# Stage 3: Fuzzy Control
level: Reader
intent: Rules of thumb that run machines.
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, control-engineering

This stage covers the first fuzzy controller, the Takagi–Sugeno model, the Sendai subway and a free guide to building fuzzy systems.

## An Experiment in Linguistic Synthesis with a Fuzzy Logic Controller
- id: kla9 · type: read · creator: Ebrahim Mamdani and Sedrak Assilian, *International Journal of Man-Machine Studies* · year: 1975 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Mamdani and Assilian controlled a small steam engine and boiler using rules written in words, the first fuzzy controller.

### Quiz
**Multiple choice.** What machine did Mamdani and Assilian control?
- A small steam engine and boiler ✓
- A jet airliner
- A satellite

**Multiple choice.** How were the controller's rules written?
- In words ✓
- In Latin poetry
- As music

**Multiple choice.** Which journal published Mamdani and Assilian's experiment?
- *International Journal of Man-Machine Studies* ✓
- *Information and Control*
- *Risk*

**Multiple choice.** Which year goes with Mamdani and Assilian's fuzzy controller?
- 1975 ✓
- 1985
- 1965

## Fuzzy Identification of Systems and Its Applications to Modeling and Control
- id: kla10 · type: read · creator: Tomohiro Takagi and Michio Sugeno, *IEEE Transactions on Systems, Man, and Cybernetics* · year: 1985 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Takagi and Sugeno proposed rules whose outputs are formulas rather than words, making fuzzy models easier to fit and analyse.

### Quiz
**Multiple choice.** What are the rule outputs in a Takagi–Sugeno model?
- Formulas ✓
- Words only
- Pictures

**Multiple choice.** What did the Takagi–Sugeno model make easier?
- Fitting and analysing fuzzy models ✓
- Painting
- Cooking

**Multiple choice.** Which country were Takagi and Sugeno working in?
- Japan ✓
- Brazil
- Egypt

**Multiple choice.** Which year goes with the Takagi–Sugeno paper?
- 1985 ✓
- 1975
- 1993

## Automatic Train Operation System by Predictive Fuzzy Control
- id: kla11 · type: read · creator: Seiji Yasunobu and Shoji Miyamoto, in *Industrial Applications of Fuzzy Control* · year: 1985 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The Hitachi design behind the Sendai subway's fuzzy train control, which predicts the effect of actions to give smooth, accurate stops.

### Quiz
**Multiple choice.** Which city's subway used Yasunobu and Miyamoto's fuzzy control?
- Sendai ✓
- Paris
- Lagos

**Multiple choice.** Which company were Yasunobu and Miyamoto working for?
- Hitachi ✓
- Boeing
- Nokia

**Multiple choice.** What did the predictive fuzzy controller give passengers?
- Smooth, accurate stops ✓
- Free tickets
- Faster wi-fi

**Multiple choice.** Which year goes with the predictive fuzzy train control paper?
- 1985 ✓
- 1987
- 1975

## Fuzzy Logic Toolbox User's Guide
- id: kla12 · type: read · creator: MathWorks · length: about 10 hours
- access: free | free online

### Introduction
Free documentation that walks through building Mamdani and Sugeno systems, membership functions and defuzzification with examples.

### Quiz
**Multiple choice.** Which company publishes the Fuzzy Logic Toolbox guide?
- MathWorks ✓
- Microsoft
- Hitachi

**Multiple choice.** Which two kinds of fuzzy systems does the MathWorks guide build?
- Mamdani and Sugeno ✓
- Newton and Leibniz
- Red and blue

**Multiple choice.** Which step turns a fuzzy output into a single number in the MathWorks guide?
- Defuzzification ✓
- Encryption
- Compilation

**Multiple choice.** Can you read the Fuzzy Logic Toolbox documentation without paying?
- Yes, online ✓
- No
- Only in Japan

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a fuzzy controller for a room heater with five rules.
2. Compare Mamdani and Takagi–Sugeno controllers.
3. Explain why fuzzy control suited trains and kilns run by human rules of thumb.

---

# Stage 4: Fuzzy Decisions and Possibility
level: Connoisseur
intent: Choosing under vague goals.
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, decision-analysis

This stage covers fuzzy decision-making, possibility theory, a book on possibility by two French researchers and Zadeh's own short overview.

## Decision-Making in a Fuzzy Environment
- id: kla13 · type: read · creator: Richard Bellman and Lotfi Zadeh, *Management Science* · year: 1970 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Bellman and Zadeh treated goals and constraints as fuzzy sets and defined the best decision as the one that best meets both.

### Quiz
**Multiple choice.** How did Bellman and Zadeh treat goals and constraints?
- As fuzzy sets ✓
- As laws
- As random numbers

**Multiple choice.** What is the best decision in Bellman and Zadeh's approach?
- The one that best meets goals and constraints together ✓
- The cheapest
- The first one tried

**Multiple choice.** Which journal published Bellman and Zadeh's paper?
- *Management Science* ✓
- *Information Sciences*
- *Fuzzy Sets and Systems*

**Multiple choice.** Which year goes with “Decision-Making in a Fuzzy Environment”?
- 1970 ✓
- 1965
- 1978

## Fuzzy Sets as a Basis for a Theory of Possibility
- id: kla14 · type: read · creator: Lotfi Zadeh, *Fuzzy Sets and Systems* · year: 1978 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
In the first issue of the field's journal, Zadeh introduced possibility distributions as a different measure of uncertainty from probability.

### Quiz
**Multiple choice.** Which measure of uncertainty did Zadeh introduce in 1978?
- Possibility ✓
- Temperature
- Loudness

**Multiple choice.** In which issue of *Fuzzy Sets and Systems* did the paper appear?
- The first ✓
- The hundredth
- The last

**Multiple choice.** Which other measure is possibility contrasted with?
- Probability ✓
- Weight
- Speed

**Multiple choice.** Which year goes with Zadeh's possibility paper?
- 1978 ✓
- 1970
- 1988

## Possibility Theory: An Approach to Computerized Processing of Uncertainty
- id: kla15 · type: read · creator: Didier Dubois and Henri Prade · year: 1988 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Two French researchers develop possibility and necessity measures and show how computers can reason with incomplete information.

### Quiz
**Multiple choice.** Which pair of measures do Dubois and Prade develop?
- Possibility and necessity ✓
- Mass and charge
- Profit and loss

**Multiple choice.** Which country did Dubois and Prade work in?
- France ✓
- Japan
- India

**Multiple choice.** What do Dubois and Prade show computers can reason with?
- Incomplete information ✓
- Only perfect data
- Only images

**Multiple choice.** Which year goes with Dubois and Prade's “Possibility Theory”?
- 1988 ✓
- 1978
- 1998

## Fuzzy Logic (Scholarpedia)
- id: kla16 · type: read · creator: Lotfi Zadeh · year: 2008 · length: about 1 hour
- access: free | free online

### Introduction
Zadeh's own short, free overview of fuzzy logic, its meanings and its main tools, written late in his life.

### Quiz
**Multiple choice.** Who wrote the Scholarpedia article on fuzzy logic?
- Lotfi Zadeh ✓
- Max Black
- Bart Kosko

**Multiple choice.** When in his life did Zadeh write the Scholarpedia article?
- Late in his life ✓
- As a child
- Before 1965

**Multiple choice.** Which online encyclopedia hosts Zadeh's overview?
- Scholarpedia ✓
- The Stanford Encyclopedia of Philosophy
- A newspaper

**Multiple choice.** Which year goes with Zadeh's Scholarpedia article?
- 2008 ✓
- 2017
- 1993

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Rank three job offers with fuzzy goals and constraints.
2. Explain the difference between possibility and probability with an example.
3. Discuss when fuzzy decision methods help and when they hide arbitrary choices.

---

# Stage 5: Logic and Its Critics
level: Specialist
intent: Is fuzziness needed?
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, mathematical-logic

This stage covers many-valued logic, the metamathematics of fuzzy logic, neuro-fuzzy systems and a famous critique.

## Many-Valued Logic (Stanford Encyclopedia of Philosophy)
- id: kla17 · type: read · creator: Siegfried Gottwald · year: 2000 · length: about 3 hours
- access: free | free online
- link: https://plato.stanford.edu/archives/sum2000/entries/logic-manyvalued/

### Introduction
A free entry on logics with more than two truth values, from Łukasiewicz's three-valued logic to infinitely many values.

### Quiz
**Multiple choice.** How many truth values do the logics in Gottwald's entry have?
- More than two ✓
- Exactly two
- None

**Multiple choice.** Whose three-valued logic does the Gottwald entry start from?
- Łukasiewicz's ✓
- Aristotle's
- Boole's

**Multiple choice.** Is Gottwald's encyclopedia entry free?
- Yes ✓
- No
- Only for professors

**Multiple choice.** Which year goes with the first version of Gottwald's entry?
- 2000 ✓
- 2017
- 1920

## Metamathematics of Fuzzy Logic
- id: kla18 · type: read · creator: Petr Hájek · year: 1998 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A Czech logician's rigorous book that builds fuzzy logic on t-norms and defines a basic fuzzy logic that underlies the main systems.

### Quiz
**Multiple choice.** Which operations does Hájek's book build fuzzy logic on?
- T-norms ✓
- Square roots
- Vectors

**Multiple choice.** Which country was Petr Hájek from?
- Czechia ✓
- Peru
- Korea

**Multiple choice.** Which logic did Hájek define as underlying the main systems?
- A basic fuzzy logic ✓
- Boolean algebra only
- Astrology

**Multiple choice.** Which year goes with “Metamathematics of Fuzzy Logic”?
- 1998 ✓
- 1988
- 2002

## ANFIS: Adaptive-Network-Based Fuzzy Inference System
- id: kla19 · type: read · creator: Jyh-Shing Roger Jang, *IEEE Transactions on Systems, Man, and Cybernetics* · year: 1993 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Jang trained the parameters of a fuzzy system as if it were a neural network, letting rules be learned from data.

### Quiz
**Multiple choice.** How did Jang train the fuzzy system's parameters?
- As if it were a neural network ✓
- By hand only
- By voting

**Multiple choice.** What could be learned from data in Jang's system?
- The rules ✓
- The weather
- The alphabet

**Multiple choice.** Who wrote the ANFIS paper?
- Jyh-Shing Roger Jang ✓
- Michio Sugeno
- Petr Hájek

**Multiple choice.** Which year goes with the ANFIS paper?
- 1993 ✓
- 1985
- 1998

## The Paradoxical Success of Fuzzy Logic
- id: kla20 · type: read · creator: Charles Elkan, *IEEE Expert* · year: 1994 · length: about 2 hours
- access: free-and-paid | a free copy is available
- link: https://www.cs.cmu.edu/Groups/AI/areas/fuzzy/doc/elkan/0.html

### Introduction
Elkan argued that a natural set of fuzzy rules collapses to two-valued logic, and that fuzzy controllers succeed for other reasons; many replies followed.

### Quiz
**Multiple choice.** What did Elkan argue a natural set of fuzzy rules collapses to?
- Two-valued logic ✓
- Chaos
- Nothing

**Multiple choice.** What followed Elkan's critique?
- Many replies ✓
- Silence
- A court case

**Multiple choice.** Which magazine published Elkan's article?
- *IEEE Expert* ✓
- *Fuzzy Sets and Systems*
- *Vogue*

**Multiple choice.** Which year goes with “The Paradoxical Success of Fuzzy Logic”?
- 1994 ✓
- 1993
- 2002

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare the Łukasiewicz, Gödel and product t-norms on examples.
2. Summarise Elkan's critique and one reply, and judge who is right.
3. Explain how a neuro-fuzzy system learns its rules.

---

# Stage 6: Modern Fuzzy Systems
level: Expert
intent: Type-2 sets, clustering and research.
gate: Score 70% or more across this stage's quizzes.
covers: fuzzy-logic, artificial-intelligence

The final stage covers type-2 fuzzy sets, fuzzy clustering, free Python tools and current research.

## Type-2 Fuzzy Sets Made Simple
- id: kla21 · type: read · creator: Jerry Mendel and Robert John, *IEEE Transactions on Fuzzy Systems* · year: 2002 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Mendel and John explain fuzzy sets whose membership grades are themselves fuzzy, to handle uncertainty about the membership functions.

### Quiz
**Multiple choice.** What is fuzzy in a type-2 fuzzy set?
- The membership grades themselves ✓
- Nothing
- Only the name

**Multiple choice.** What uncertainty do type-2 sets handle?
- Uncertainty about membership functions ✓
- Exchange rates
- Earthquakes

**Multiple choice.** Which journal published “Type-2 Fuzzy Sets Made Simple”?
- *IEEE Transactions on Fuzzy Systems* ✓
- *IEEE Expert*
- *Management Science*

**Multiple choice.** Which year goes with “Type-2 Fuzzy Sets Made Simple”?
- 2002 ✓
- 1994
- 1984

## FCM: The Fuzzy c-Means Clustering Algorithm
- id: kla22 · type: read · creator: James Bezdek, Robert Ehrlich and William Full, *Computers & Geosciences* · year: 1984 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper describing fuzzy c-means, where each data point belongs to every cluster to a degree, widely used in images and geology.

### Quiz
**Multiple choice.** In fuzzy c-means, how does each point belong to the clusters?
- To every cluster to a degree ✓
- To exactly one
- To none

**Multiple choice.** Which field's journal published the fuzzy c-means paper?
- Geosciences ✓
- Music
- Law

**Multiple choice.** Where is fuzzy c-means widely used?
- Images and geology ✓
- Only in cooking
- Nowhere

**Multiple choice.** Which year goes with the fuzzy c-means paper?
- 1984 ✓
- 2002
- 1975

## scikit-fuzzy
- id: kla23 · type: read · creator: The scikit-fuzzy developers · length: about 8 hours
- access: free | free online (open-source software)
- link: https://scikit-fuzzy.github.io/scikit-fuzzy/

### Introduction
A free Python toolkit with tutorials on membership functions, fuzzy control systems and fuzzy c-means clustering.

### Quiz
**Multiple choice.** In which programming language is scikit-fuzzy written?
- Python ✓
- COBOL
- Swift

**Multiple choice.** Which clustering method is included in scikit-fuzzy?
- Fuzzy c-means ✓
- Hierarchical voting
- Alphabetical sorting

**Multiple choice.** What kind of software is scikit-fuzzy?
- Open-source ✓
- Secret
- Hardware only

**Multiple choice.** What do the scikit-fuzzy tutorials teach you to build?
- Fuzzy control systems ✓
- Bridges
- Websites

## Reading current research
- id: kla24 · type: read · creator: *Fuzzy Sets and Systems* and *IEEE Transactions on Fuzzy Systems* · length: ongoing
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the fuzzy model, what it is compared with and whether the gain is real.

### Quiz
**Multiple choice.** What should you note in a fuzzy logic paper?
- The model, what it is compared with and whether the gain is real ✓
- Only the title
- The font

**Multiple choice.** Which journal named here was founded in 1978?
- *Fuzzy Sets and Systems* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Why compare a fuzzy model with other methods?
- To check the gain is real ✓
- To make the paper longer
- It is not needed

**Multiple choice.** Do many fuzzy logic papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Cluster a small data set with fuzzy c-means and with k-means and compare.
2. Explain when a type-2 fuzzy set is worth its extra complexity.
3. Summarise a recent fuzzy logic paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of fuzzy logic. To earn the **Ascent Mastery: Fuzzy logic** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve ten problems on fuzzy sets, inference, t-norms and possibility.
3. **Controller project.** Build and test a fuzzy controller in free software and compare it with a simple alternative.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a statement be half true?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Logic | Stage 2 | The Logic path | Free + paid |
| Control engineering | Stage 3 | The Control engineering path | Free + paid |
| Artificial intelligence | Stage 6 | The Artificial intelligence path | Free + paid |

# Bridges to other subjects

- **Engineering:** control of trains and kilns.
- **Philosophy:** vagueness.
- **Computer science:** approximate reasoning.
- **Medicine:** diagnosis under uncertainty.
- **Linguistics:** the meaning of vague words.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mathematicians and engineers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
