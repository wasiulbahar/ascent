---
path: Systems biology
status: draft
version: 1
drafted: 2026-11-26
template: natural-sciences
---

# Systems biology

Life as networks of interacting parts: gene and protein networks, recurring circuit designs, mathematical models of switches and clocks, noise in single cells, flux balance and whole-cell models, and the tools and standards that let models be shared. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free lecture series, a free MIT course, open databases of numbers, interactions and models, open modelling standards and open-access papers cover the core. The path needs school biology and some algebra; simple differential equations are introduced as they appear.

# About systems biology

Systems biology studies how the many parts of a cell, tissue or organism work together. Instead of one gene or protein at a time, it maps networks of interactions and uses mathematical models and measurements to explain behaviours such as switches, clocks and robustness.

This path starts with two popular books, a free lecture series and a database of biological numbers, learns network thinking and recurring circuit motifs, builds dynamic models of switches and oscillators, studies noise and robustness, adds genome-scale and whole-cell models with shared standards, and ends with the big picture of the field and current research.

**Trivia**
- The first synthetic genetic clock, the 'repressilator' of 2000, used just three genes that switch each other off in a ring.
- Uri Alon's team found that a few small wiring patterns, called network motifs, appear far more often in cells than chance would predict.
- In 2012 a computer model included every known gene of a tiny bacterium, *Mycoplasma genitalium*, and simulated its whole life cycle.
- Two genetically identical bacteria in the same dish can make very different amounts of the same protein, purely by chance.

### Timeline
- **1973 · Henrik Kacser and James Burns** show that control of metabolism is shared across enzymes.
- **1997 · Naama Barkai and Stanislas Leibler** explain robustness in bacterial chemotaxis.
- **1999 · Leland Hartwell and colleagues** call for modular cell biology.
- **2000 · Michael Elowitz and Stanislas Leibler** build the repressilator.
- **2000 · Timothy Gardner, Charles Cantor and James Collins** build a genetic toggle switch.
- **2001 · Hawoong Jeong and colleagues** link network hubs to essential proteins.
- **2002 · Hiroaki Kitano** sets out the aims of systems biology.
- **2002 · Ron Milo and colleagues** find network motifs.
- **2003 · The SBML community** publishes a common language for models.
- **2012 · Jonathan Karr and colleagues** model a whole bacterial cell.

# What you will be able to do

At the end of this path you will know systems biology the way a strong undergraduate course expects. You will be able to:

- **Think in networks:** nodes, edges, hubs, modules and motifs.
- **Build simple models:** rate equations, steady states, switches and oscillators.
- **Explain noise and robustness:** why cells vary and how circuits stay reliable.
- **Use genome-scale models:** flux balance analysis and whole-cell simulation.
- **Share and test models:** databases, standards and comparison with data.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Systems biologists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: The cell as a system.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, molecular-biology

Begin with two popular books on life as a system, a free lecture series on the design of biological circuits and a database of biological numbers.

## The Music of Life
- id: si1 · type: read · creator: Denis Noble · year: 2006 · length: about 5 hours
- access: paid | buy, or borrow from a library

### Introduction
A physiologist argues that no single level, not even the genes, controls life, and compares the body to an orchestra.

### Quiz
**Multiple choice.** What does Noble compare the body to?
- An orchestra ✓
- A car engine
- A library

**Multiple choice.** Which level does Noble say does not control life alone?
- The genes ✓
- The weather
- The stars

**Multiple choice.** Who wrote “The Music of Life”?
- Denis Noble ✓
- Dennis Bray
- Uri Alon

**Multiple choice.** Which year was “The Music of Life” published?
- 2006 ✓
- 2009
- 1999

## Wetware: A Computer in Every Living Cell
- id: si2 · type: read · creator: Dennis Bray · year: 2009 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Shows how networks of proteins inside single cells sense, remember and decide, acting like tiny computers.

### Quiz
**Multiple choice.** What does Bray say every living cell contains?
- A kind of computer ✓
- A tiny engine
- A clock made of metal

**Multiple choice.** Which molecules form the networks in “Wetware”?
- Proteins ✓
- Plastics
- Minerals

**Multiple choice.** Who wrote “Wetware”?
- Dennis Bray ✓
- Denis Noble
- Hiroaki Kitano

**Multiple choice.** Which year was “Wetware” published?
- 2009 ✓
- 2006
- 2002

## Introduction to Systems Biology lectures
- id: si3 · type: watch · creator: Uri Alon, Weizmann Institute of Science · year: 2014 · length: about 15 hours
- access: free | free online
- link: https://www.weizmann.ac.il/mcb/UriAlon/node/671

### Introduction
A free video lecture series on the design principles of biological circuits, from autoregulation to robustness.

### Quiz
**Multiple choice.** What do Alon's lectures teach about biological circuits?
- Their design principles ✓
- Their prices
- Their colours

**Multiple choice.** Which institute is Uri Alon at?
- The Weizmann Institute of Science ✓
- MIT
- Kyoto University

**Multiple choice.** What kind of resource are Alon's lectures?
- Video lectures ✓
- A board game
- A novel

**Multiple choice.** Which year were Alon's systems biology lectures recorded?
- 2014 ✓
- 2006
- 2000

## BioNumbers
- id: si4 · type: read · creator: Ron Milo and colleagues · year: 2010 · length: as long as you like
- access: free | free online
- link: https://bionumbers.hms.harvard.edu/aboutus.aspx

### Introduction
A free database of key numbers in biology, such as how many proteins are in a cell or how fast enzymes work, each with a source.

### Quiz
**Multiple choice.** What does the BioNumbers database collect?
- Key numbers in biology ✓
- Football scores
- Song lyrics

**Multiple choice.** What comes with each number in BioNumbers?
- A source ✓
- A price
- A cartoon

**Multiple choice.** Who led the creation of BioNumbers?
- Ron Milo ✓
- Uri Alon
- Denis Noble

**Multiple choice.** Which year was BioNumbers described?
- 2010 ✓
- 2014
- 2003

---

# Stage 2: Networks and Motifs
level: Explorer
intent: Wiring diagrams of the cell.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, network-science

This stage covers the standard textbook on biological circuits, network motifs, hubs in protein networks and a free database of protein interactions.

## An Introduction to Systems Biology: Design Principles of Biological Circuits
- id: si5 · type: read · creator: Uri Alon · year: 2006 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook showing how simple circuits such as feed-forward loops give cells speed, stability and robustness.

### Quiz
**Multiple choice.** Which circuit is a famous example in Alon's textbook?
- The feed-forward loop ✓
- The electric kettle
- The traffic light

**Multiple choice.** What do simple circuits give cells, according to Alon?
- Speed, stability and robustness ✓
- Colour
- Taste

**Multiple choice.** Who wrote “An Introduction to Systems Biology”?
- Uri Alon ✓
- Dennis Bray
- Bernhard Palsson

**Multiple choice.** Which year did the first edition of Alon's textbook appear?
- 2006 ✓
- 2014
- 2002

## Network motifs: simple building blocks of complex networks
- id: si6 · type: read · creator: Ron Milo, Shai Shen-Orr, Uri Alon and colleagues · year: 2002 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Found small wiring patterns that appear far more often than chance in gene networks, neural networks and even food webs.

### Quiz
**Multiple choice.** What are network motifs?
- Small wiring patterns that recur ✓
- Large random networks
- Musical themes

**Multiple choice.** How often do motifs appear compared with chance?
- Far more often ✓
- Far less often
- Exactly the same

**Multiple choice.** Which non-biological network did Milo's paper also study?
- Electronic circuits ✓
- Football leagues
- Stock markets

**Multiple choice.** Who led the network motifs paper?
- Ron Milo ✓
- Hawoong Jeong
- Michael Elowitz

## Lethality and centrality in protein networks
- id: si7 · type: read · creator: Hawoong Jeong, Sean Mason, Albert-László Barabási and Zoltán Oltvai · year: 2001 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
In yeast, proteins with many partners, the hubs, were more likely to be essential for life.

### Quiz
**Multiple choice.** Which organism's proteins did Jeong's team study?
- Yeast ✓
- Elephants
- Oak trees

**Multiple choice.** What are proteins with many partners called?
- Hubs ✓
- Leaves
- Islands

**Multiple choice.** What were hubs more likely to be?
- Essential for life ✓
- Useless
- Made of sugar

**Multiple choice.** Which year was “Lethality and centrality in protein networks” published?
- 2001 ✓
- 2002
- 1999

## STRING
- id: si8 · type: read · creator: STRING consortium (SIB, CPR and EMBL) · year: 2000 onwards · length: as long as you like
- access: free | free online
- link: https://string-db.org/

### Introduction
A free database of known and predicted protein–protein interactions for thousands of organisms, with network pictures.

### Quiz
**Multiple choice.** What does the STRING database record?
- Protein–protein interactions ✓
- Weather records
- Train times

**Multiple choice.** Does STRING include predicted interactions?
- Yes, as well as known ones ✓
- No, never
- Only predictions about sport

**Multiple choice.** For how many organisms does STRING have data?
- Thousands ✓
- One
- Ten

**Multiple choice.** Is STRING free to use?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw a feed-forward loop and explain what it does.
2. Explain why hubs might be essential.
3. Explore one protein's network in STRING and describe it.

---

# Stage 3: Dynamics and Models
level: Reader
intent: Switches, clocks and control.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, mathematical-biology

This stage covers shared control of metabolism, a guide to switches and oscillators, the first synthetic genetic clock and a free MIT course.

## The control of flux
- id: si9 · type: read · creator: Henrik Kacser and James Burns · year: 1973 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Founded metabolic control analysis, showing that control of a pathway's flow is shared among its enzymes, not held by one.

### Quiz
**Multiple choice.** Which field did Kacser and Burns found?
- Metabolic control analysis ✓
- Plate tectonics
- Game theory

**Multiple choice.** How is control of a pathway's flow held, according to Kacser and Burns?
- Shared among enzymes ✓
- By one master enzyme
- By the weather

**Multiple choice.** Who wrote “The control of flux” with James Burns?
- Henrik Kacser ✓
- John Tyson
- Uri Alon

**Multiple choice.** Which year was “The control of flux” published?
- 1973 ✓
- 2003
- 1997

## Sniffers, buzzers, toggles and blinkers: dynamics of regulatory and signaling pathways in the cell
- id: si10 · type: read · creator: John Tyson, Katherine Chen and Béla Novák · year: 2003 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A guide to how simple network designs give switches, adaptation and oscillations, with plots of their behaviour.

### Quiz
**Multiple choice.** Which behaviour does a 'blinker' produce?
- Oscillation ✓
- Silence
- Growth only

**Multiple choice.** What does a 'toggle' act as?
- A switch ✓
- A ruler
- A pump

**Multiple choice.** Who led “Sniffers, buzzers, toggles and blinkers”?
- John Tyson ✓
- Henrik Kacser
- Michael Elowitz

**Multiple choice.** Which year was “Sniffers, buzzers, toggles and blinkers” published?
- 2003 ✓
- 1973
- 2000

## A synthetic oscillatory network of transcriptional regulators
- id: si11 · type: read · creator: Michael Elowitz and Stanislas Leibler · year: 2000 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The repressilator: three genes that switch each other off in a ring, making bacteria blink on and off like a clock.

### Quiz
**Multiple choice.** What is the circuit in Elowitz and Leibler's paper called?
- The repressilator ✓
- The toggle switch
- The feed-forward loop

**Multiple choice.** How many genes are in the repressilator ring?
- Three ✓
- One
- Twenty

**Multiple choice.** What did the repressilator make bacteria do?
- Blink on and off ✓
- Swim faster
- Turn into yeast

**Multiple choice.** Which year was the repressilator published?
- 2000 ✓
- 2003
- 2002

## Systems Biology (8.591J)
- id: si12 · type: course · creator: Jeff Gore, MIT OpenCourseWare · year: 2014 · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/8-591j-systems-biology-fall-2014/

### Introduction
Free video lectures and problems on gene circuits, noise, oscillators, robustness and population dynamics.

### Quiz
**Multiple choice.** Which university offers “Systems Biology” 8.591J?
- MIT ✓
- Oxford
- Kyoto

**Multiple choice.** Who teaches MIT's systems biology course?
- Jeff Gore ✓
- Uri Alon
- Denis Noble

**Multiple choice.** Which topic is covered in MIT's systems biology course?
- Oscillators ✓
- Medieval poetry
- Accounting

**Multiple choice.** Which year is MIT's systems biology course from?
- 2014 ✓
- 2000
- 2006

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write and solve a rate equation for a gene that represses itself.
2. Explain how positive feedback makes a switch.
3. Explain what a control coefficient measures.

---

# Stage 4: Noise and Robustness
level: Connoisseur
intent: Chance and reliability in cells.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, synthetic-biology

This stage covers random variation in single cells, a synthetic toggle switch, a review of noise and its effects and how a signalling circuit stays robust.

## Stochastic gene expression in a single cell
- id: si13 · type: read · creator: Michael Elowitz, Arnold Levine, Eric Siggia and Peter Swain · year: 2002 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Using two coloured reporter genes, the team separated noise inside each gene from noise shared by the whole cell.

### Quiz
**Multiple choice.** What did Elowitz's team use to measure noise?
- Two coloured reporter genes ✓
- A thermometer
- A telescope

**Multiple choice.** What kinds of noise did the study separate?
- Noise inside each gene and noise shared by the cell ✓
- Loud and quiet sounds
- Day and night

**Multiple choice.** Who led “Stochastic gene expression in a single cell”?
- Michael Elowitz ✓
- Arjun Raj
- Naama Barkai

**Multiple choice.** Which year was “Stochastic gene expression in a single cell” published?
- 2002 ✓
- 2000
- 2008

## Construction of a genetic toggle switch in *Escherichia coli*
- id: si14 · type: read · creator: Timothy Gardner, Charles Cantor and James Collins · year: 2000 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Two genes that repress each other made a switch that bacteria could flip and remember, an early synthetic biology circuit.

### Quiz
**Multiple choice.** What can the toggle switch do besides flip?
- Remember its state ✓
- Make light
- Divide the cell

**Multiple choice.** How do the two genes in the toggle switch act on each other?
- They repress each other ✓
- They help each other
- They ignore each other

**Multiple choice.** Which bacterium carried the toggle switch?
- *Escherichia coli* ✓
- *Mycoplasma genitalium*
- *Bacillus subtilis*

**Multiple choice.** Who led the genetic toggle switch paper?
- Timothy Gardner ✓
- Michael Elowitz
- Jonathan Karr

## Nature, nurture, or chance: stochastic gene expression and its consequences
- id: si15 · type: read · creator: Arjun Raj and Alexander van Oudenaarden · year: 2008 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC3118044

### Introduction
A review of where gene expression noise comes from and how cells use or suppress it, from bacteria to development.

### Quiz
**Multiple choice.** Which third factor besides nature and nurture does Raj's review add?
- Chance ✓
- Money
- Luck in sport

**Multiple choice.** What do cells do with noise, according to the review?
- Use it or suppress it ✓
- Ignore it always
- Turn it into light

**Multiple choice.** Who wrote “Nature, nurture, or chance” with Alexander van Oudenaarden?
- Arjun Raj ✓
- Peter Swain
- Uri Alon

**Multiple choice.** Which year was “Nature, nurture, or chance” published?
- 2008 ✓
- 2002
- 1997

## Robustness in simple biochemical networks
- id: si16 · type: read · creator: Naama Barkai and Stanislas Leibler · year: 1997 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Showed that bacterial chemotaxis adapts precisely even when protein amounts change, because of how the network is wired.

### Quiz
**Multiple choice.** Which bacterial behaviour did Barkai and Leibler study?
- Chemotaxis ✓
- Sporulation
- Photosynthesis

**Multiple choice.** Why does the chemotaxis network adapt precisely?
- Because of how it is wired ✓
- Because proteins never change
- By luck

**Multiple choice.** Who wrote “Robustness in simple biochemical networks” with Stanislas Leibler?
- Naama Barkai ✓
- Arjun Raj
- Katherine Chen

**Multiple choice.** Which year was Barkai and Leibler's robustness paper published?
- 1997 ✓
- 2002
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the difference between intrinsic and extrinsic noise.
2. Explain how a cell can benefit from noise.
3. Explain why robustness depends on network wiring.

---

# Stage 5: Whole-Cell Models and Standards
level: Specialist
intent: Modelling at scale.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, genomics

This stage covers flux balance analysis, a model of a whole bacterial cell, a free archive of published models and a shared language for writing them.

## What is flux balance analysis?
- id: si17 · type: read · creator: Jeffrey Orth, Ines Thiele and Bernhard Palsson · year: 2010 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC3108565

### Introduction
A short primer on predicting the flow of metabolism through a genome-scale network using only stoichiometry and constraints.

### Quiz
**Multiple choice.** What does flux balance analysis predict?
- The flow of metabolism ✓
- The weather
- Earthquakes

**Multiple choice.** What does flux balance analysis mainly use?
- Stoichiometry and constraints ✓
- Photographs
- Opinion polls

**Multiple choice.** Who led “What is flux balance analysis?”?
- Jeffrey Orth ✓
- Jonathan Karr
- Michael Hucka

**Multiple choice.** Which year was the flux balance primer published?
- 2010 ✓
- 2012
- 2003

## A whole-cell computational model predicts phenotype from genotype
- id: si18 · type: read · creator: Jonathan Karr, Markus Covert and colleagues · year: 2012 · length: about 3 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC3413483

### Introduction
A model including every known gene of *Mycoplasma genitalium* simulated its whole life cycle and predicted the effects of gene loss.

### Quiz
**Multiple choice.** Which bacterium was modelled as a whole cell?
- *Mycoplasma genitalium* ✓
- *E. coli*
- *Streptococcus*

**Multiple choice.** What did the whole-cell model include?
- Every known gene ✓
- Only one protein
- Only the cell wall

**Multiple choice.** What did the model predict?
- Phenotype from genotype ✓
- Election results
- Tides

**Multiple choice.** Which year was the whole-cell model published?
- 2012 ✓
- 2010
- 2002

## BioModels
- id: si19 · type: read · creator: European Bioinformatics Institute (EMBL-EBI) · year: 2005 onwards · length: as long as you like
- access: free | free online
- link: https://www.biomodels.org/

### Introduction
A free archive of published mathematical models of biological systems, checked so they can be downloaded and re-run.

### Quiz
**Multiple choice.** What does BioModels store?
- Published mathematical models ✓
- Photographs of animals
- Recipes

**Multiple choice.** Why are BioModels entries checked?
- So they can be re-run ✓
- To set prices
- To translate them

**Multiple choice.** Which institute runs BioModels?
- EMBL-EBI ✓
- MIT
- The Weizmann Institute

**Multiple choice.** Which year did BioModels begin?
- 2005 ✓
- 2012
- 1997

## The systems biology markup language (SBML)
- id: si20 · type: read · creator: Michael Hucka and colleagues · year: 2003 · length: about 2 hours
- access: free | free online

### Introduction
Described SBML, a shared computer language for writing models so they can be exchanged between software tools.

### Quiz
**Multiple choice.** What is SBML?
- A shared language for models ✓
- A music format
- A lab robot

**Multiple choice.** Why is SBML useful?
- Models can be exchanged between tools ✓
- It makes cells grow
- It sequences DNA

**Multiple choice.** Who led the SBML paper?
- Michael Hucka ✓
- Bernhard Palsson
- Hiroaki Kitano

**Multiple choice.** Which year was the SBML paper published?
- 2003 ✓
- 2005
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run a flux balance model and explain one prediction.
2. Explain why model standards matter for science.
3. List what a whole-cell model still leaves out.

---

# Stage 6: The Big Picture and Research
level: Expert
intent: Where systems biology is going.
gate: Score 70% or more across this stage's quizzes.
covers: systems-biology, theoretical-biology

The final stage covers a manifesto for systems biology, a call for modular cell biology, a project to model the whole human body and current research.

## Systems biology: a brief overview
- id: si21 · type: read · creator: Hiroaki Kitano · year: 2002 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
A Japanese pioneer sets out what systems biology aims to understand: structure, dynamics, control and design of biological systems.

### Quiz
**Multiple choice.** Which four aims does Kitano list?
- Structure, dynamics, control and design ✓
- Speed, size, cost and colour
- Art, music, sport and law

**Multiple choice.** Which country did Kitano work in?
- Japan ✓
- Brazil
- Sweden

**Multiple choice.** Who wrote “Systems biology: a brief overview”?
- Hiroaki Kitano ✓
- Leland Hartwell
- Denis Noble

**Multiple choice.** Which year was Kitano's overview published?
- 2002 ✓
- 1999
- 2012

## From molecular to modular cell biology
- id: si22 · type: read · creator: Leland Hartwell, John Hopfield, Stanislas Leibler and Andrew Murray · year: 1999 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Argued that cells should be understood as modules that carry out functions, much as engineers think about circuits.

### Quiz
**Multiple choice.** What should cells be understood as, according to Hartwell's essay?
- Modules that carry out functions ✓
- Random bags of chemicals
- Tiny animals

**Multiple choice.** Whom do the authors compare biologists to?
- Engineers thinking about circuits ✓
- Painters
- Lawyers

**Multiple choice.** Who led “From molecular to modular cell biology”?
- Leland Hartwell ✓
- Hiroaki Kitano
- Uri Alon

**Multiple choice.** Which year was “From molecular to modular cell biology” published?
- 1999 ✓
- 2002
- 1997

## The Physiome Project
- id: si23 · type: read · creator: International Union of Physiological Sciences and the Auckland Bioengineering Institute · year: 1997 onwards · length: about 3 hours
- access: free | free online

### Introduction
An international effort to build linked computer models of the human body, from proteins and cells to organs such as the heart.

### Quiz
**Multiple choice.** What does the Physiome Project aim to model?
- The human body ✓
- The solar system
- The economy

**Multiple choice.** Which organ is a famous Physiome example?
- The heart ✓
- The appendix
- The hair

**Multiple choice.** Which institute in New Zealand helps lead the Physiome Project?
- The Auckland Bioengineering Institute ✓
- The Weizmann Institute
- MIT

**Multiple choice.** Which year did the Physiome Project begin?
- 1997 ✓
- 2005
- 2012

## Reading current research
- id: si24 · type: read · creator: *Molecular Systems Biology*, *Cell Systems* and bioRxiv · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the model, the data used to test it and what it predicts.

### Quiz
**Multiple choice.** What should you note in a systems biology paper?
- Model, test data and predictions ✓
- Only the title
- Nothing

**Multiple choice.** Which open-access journal is named here?
- *Molecular Systems Biology* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Where can systems biology preprints be read?
- bioRxiv ✓
- A cookbook
- Nowhere

**Multiple choice.** Are systems biology preprints free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain what makes a biological module.
2. Weigh the promise and limits of modelling a whole human.
3. Summarise a recent systems biology paper for a school student.

---

# Final mastery check

Finishing all six stages makes you a capable student of systems biology. To earn the **Ascent Mastery: Systems biology** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Modelling task.** Build and simulate a small gene circuit and explain its behaviour.
3. **Network map.** Map and analyse the interaction network of one pathway.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a cell keep time without a clock?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Cell biology | Stage 1 | The Cell biology path | Free + paid |
| Differential equations | Stage 3 | The Differential equations path | Free + paid |
| Bioinformatics | Stage 5 | The Bioinformatics path | Free + paid |

# Bridges to other subjects

- **Mathematics:** dynamical systems.
- **Engineering:** control and circuits.
- **Computer science:** simulation.
- **Medicine:** disease networks.
- **Physics:** noise and statistical mechanics.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by systems biologists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
