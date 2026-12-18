---
path: Bioinformatics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Bioinformatics

Computing on the data of life: comparing DNA and protein sequences, searching huge databases, building evolutionary trees, assembling and reading genomes, analysing gene activity and protein structure, and studying human diversity across the world. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free problem platform, free training courses, free online textbooks and many open-access papers cover the core. You need school biology and some programming; Python or R is enough. All the software used is free.

# About bioinformatics

Bioinformatics uses computers, algorithms and statistics to understand biological data, above all DNA, RNA and protein sequences. It powers genome sequencing, disease gene discovery, vaccine design, evolutionary studies and protein structure prediction.

This path starts with an active-learning textbook, a coding problem platform and a history of the field, learns sequence alignment and database search, builds statistical models and evolutionary trees, assembles and aligns genomes, studies gene expression and protein structure, and ends with diverse human genomes and current research.

**Trivia**
- Margaret Dayhoff, a founder of the field, introduced the one-letter codes for amino acids still used today.
- The first human genome cost about 3 billion US dollars; today a genome can be sequenced for a few hundred.
- The Rosalind problem platform is named after Rosalind Franklin, whose X-ray images helped reveal the structure of DNA.
- African genomes hold more genetic variation than those from any other continent, because modern humans have lived there longest.

### Timeline
- **1965 · Margaret Dayhoff** publishes the first atlas of protein sequences.
- **1965 · Zuckerkandl and Pauling** propose the molecular clock.
- **1970 · Needleman and Wunsch** publish global sequence alignment.
- **1981 · Smith and Waterman** publish local sequence alignment.
- **1982 · GenBank** opens as a public DNA sequence database.
- **1987 · Saitou and Nei** introduce neighbour-joining trees.
- **1990 · Altschul and colleagues** release BLAST.
- **1995 · Fleischmann and colleagues** sequence the first genome of a free-living organism.
- **2020 · H3Africa researchers** publish high-depth African genomes.
- **2023 · The Human Pangenome Reference Consortium** releases a draft pangenome.

# What you will be able to do

At the end of this path you will know bioinformatics the way a strong undergraduate course expects. You will be able to:

- **Align sequences:** global and local alignment, scoring matrices and database search.
- **Build models:** hidden Markov models, profiles and statistical tests.
- **Infer evolution:** phylogenetic trees and molecular clocks.
- **Work with genomes:** assembly, read mapping, variants and pangenomes.
- **Analyse function:** gene expression, protein structure and reproducible pipelines.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Biologists and computer scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Biology meets computing.
gate: Score 70% or more across this stage's quizzes.
covers: genetics, computational-modelling

Begin with an active-learning textbook, a platform of coding problems, free training from a European institute and a history of how biology became a data science.

## Bioinformatics Algorithms: An Active Learning Approach
- id: bo1 · type: read · creator: Phillip Compeau and Pavel Pevzner · year: 2014 · length: about 60 hours
- access: free-and-paid | free online lectures and chapters
- link: https://www.bioinformaticsalgorithms.org/

### Introduction
A textbook built around real biological questions, such as where replication starts in a bacterium, with videos and coding challenges.

### Quiz
**Multiple choice.** Which question about bacteria opens Compeau and Pevzner's textbook?
- Where DNA replication starts ✓
- How bacteria swim
- Why bacteria are green

**Multiple choice.** Who wrote “Bioinformatics Algorithms” with Phillip Compeau?
- Pavel Pevzner ✓
- Richard Durbin
- Margaret Dayhoff

**Multiple choice.** What comes with Compeau and Pevzner's book besides text?
- Videos and coding challenges ✓
- A microscope
- A board game

**Multiple choice.** Which year goes with the first edition of “Bioinformatics Algorithms”?
- 2014 ✓
- 1998
- 2009

## Rosalind
- id: bo2 · type: course · creator: Rosalind project (Pavel Pevzner and colleagues) · length: about 40 hours
- access: free | free online
- link: https://rosalind.info/

### Introduction
A website of programming problems in bioinformatics, from counting DNA letters to assembling genomes, checked automatically.

### Quiz
**Multiple choice.** Whom is the Rosalind problem website named after?
- Rosalind Franklin ✓
- Rosalind Krauss
- Rosalind Russell

**Multiple choice.** How are Rosalind solutions checked?
- Automatically ✓
- By post
- Not at all

**Multiple choice.** What is one of the first Rosalind problems?
- Counting DNA letters ✓
- Writing a poem
- Drawing a cell

**Multiple choice.** What skill does Rosalind mainly train?
- Programming for biology ✓
- Painting
- Public speaking

## EMBL-EBI Training online courses
- id: bo3 · type: course · creator: European Bioinformatics Institute (EMBL-EBI) · length: about 20 hours
- access: free | free online
- link: https://www.ebi.ac.uk/training/online/

### Introduction
Free short courses on using biological databases and tools, from finding a protein to exploring gene expression data.

### Quiz
**Multiple choice.** Which institute offers the EMBL-EBI online training courses?
- The European Bioinformatics Institute ✓
- The Smithsonian
- NASA

**Multiple choice.** What do many EMBL-EBI courses teach you to use?
- Biological databases and tools ✓
- Kitchen knives
- Telescopes

**Multiple choice.** How long are most EMBL-EBI online courses?
- Short ✓
- Several years
- Ten minutes in total

**Multiple choice.** Do EMBL-EBI online courses charge a fee?
- No, they are free ✓
- Yes, a large one
- Only for students

## Life Out of Sequence: A Data-Driven History of Bioinformatics
- id: bo4 · type: read · creator: Hallam Stevens · year: 2013 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A historian follows bioinformaticians at work and explains how computers and databases changed what biologists do.

### Quiz
**Multiple choice.** What kind of scholar wrote “Life Out of Sequence”?
- A historian ✓
- A chef
- A pilot

**Multiple choice.** What does Stevens say computers changed in biology?
- What biologists do ✓
- The colour of DNA
- Nothing

**Multiple choice.** Who wrote “Life Out of Sequence”?
- Hallam Stevens ✓
- James Shreeve
- Pavel Pevzner

**Multiple choice.** Which year goes with “Life Out of Sequence”?
- 2013 ✓
- 2004
- 2020

---

# Stage 2: Comparing Sequences
level: Explorer
intent: Alignment and search.
gate: Score 70% or more across this stage's quizzes.
covers: genetics, algorithms

This stage covers the first protein atlas, global and local alignment by dynamic programming and the most-used search tool in biology.

## Atlas of Protein Sequence and Structure
- id: bo5 · type: read · creator: Margaret O. Dayhoff, with free explainers · year: 1965 · length: about 3 hours
- access: free | free explainers online

### Introduction
Dayhoff collected every known protein sequence into one book and later built the PAM matrices for scoring how proteins change.

### Quiz
**Multiple choice.** Which scoring matrices did Dayhoff later build from her protein atlas?
- PAM matrices ✓
- Identity matrices
- Rubik matrices

**Multiple choice.** What did Dayhoff's atlas collect?
- Every known protein sequence ✓
- Every known star
- Every known language

**Multiple choice.** Which code for amino acids did Dayhoff introduce?
- One-letter codes ✓
- Morse code
- Bar codes

**Multiple choice.** Which year goes with the first “Atlas of Protein Sequence and Structure”?
- 1965 ✓
- 1970
- 1981

## A general method applicable to the search for similarities in the amino acid sequence of two proteins
- id: bo6 · type: read · creator: Saul Needleman and Christian Wunsch, with free explainers · year: 1970 · length: about 3 hours
- access: free | free explainers online

### Introduction
The first use of dynamic programming to find the best alignment of two whole sequences, still taught in every course.

### Quiz
**Multiple choice.** Which algorithmic technique did Needleman and Wunsch use?
- Dynamic programming ✓
- Random guessing
- Sorting by colour

**Multiple choice.** What kind of alignment does the Needleman–Wunsch method give?
- Global, end to end ✓
- Only local pieces
- No alignment

**Multiple choice.** Which molecules did Needleman and Wunsch compare?
- Proteins ✓
- Rocks
- Stars

**Multiple choice.** Which year goes with the Needleman–Wunsch paper?
- 1970 ✓
- 1965
- 1981

## Identification of common molecular subsequences
- id: bo7 · type: read · creator: Temple Smith and Michael Waterman, with free explainers · year: 1981 · length: about 2 hours
- access: free | free explainers online

### Introduction
A two-page paper that adapted alignment to find the best matching region inside two sequences, known as local alignment.

### Quiz
**Multiple choice.** What kind of alignment did Smith and Waterman introduce?
- Local alignment ✓
- Global alignment only
- Alphabetical alignment

**Multiple choice.** How long is the Smith–Waterman paper?
- About two pages ✓
- About two hundred pages
- Two volumes

**Multiple choice.** Who wrote the paper with Temple Smith?
- Michael Waterman ✓
- Saul Needleman
- Stephen Altschul

**Multiple choice.** Which year goes with the Smith–Waterman paper?
- 1981 ✓
- 1970
- 1990

## Basic local alignment search tool
- id: bo8 · type: read · creator: Stephen Altschul, Warren Gish, Webb Miller, Eugene Myers and David Lipman · year: 1990 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1016/S0022-2836(05)80360-2

### Introduction
The BLAST paper describes a fast heuristic for searching huge sequence databases, and became one of the most cited papers in science.

### Quiz
**Multiple choice.** What did the BLAST paper trade a little accuracy for?
- Speed ✓
- Colour
- Beauty

**Multiple choice.** What does BLAST search?
- Huge sequence databases ✓
- Library shelves
- Star maps

**Multiple choice.** Who led the BLAST paper?
- Stephen Altschul ✓
- Margaret Dayhoff
- Heng Li

**Multiple choice.** Which year goes with the BLAST paper?
- 1990 ✓
- 1981
- 1995

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Align two short DNA sequences by hand with a dynamic programming table.
2. Run a BLAST search for a gene and explain the E-value of the top hit.
3. Explain when you would choose local rather than global alignment.

---

# Stage 3: Models and Trees
level: Reader
intent: Statistics and evolution.
gate: Score 70% or more across this stage's quizzes.
covers: genetics, computational-modelling

This stage covers probabilistic models of sequences, the molecular clock, neighbour-joining trees and a classic book on inferring phylogenies.

## Biological Sequence Analysis
- id: bo9 · type: read · creator: Richard Durbin, Sean Eddy, Anders Krogh and Graeme Mitchison · year: 1998 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic book on probabilistic models of sequences, especially hidden Markov models for genes and protein families.

### Quiz
**Multiple choice.** Which models are central to “Biological Sequence Analysis” by Durbin and colleagues?
- Hidden Markov models ✓
- Clay models
- Climate models

**Multiple choice.** What do Durbin and colleagues use the models to describe?
- Genes and protein families ✓
- Weather
- Traffic

**Multiple choice.** Who led “Biological Sequence Analysis”?
- Richard Durbin ✓
- Joseph Felsenstein
- Hallam Stevens

**Multiple choice.** Which year goes with “Biological Sequence Analysis”?
- 1998 ✓
- 2004
- 1987

## Evolutionary divergence and convergence in proteins
- id: bo10 · type: read · creator: Emile Zuckerkandl and Linus Pauling, with free explainers · year: 1965 · length: about 2 hours
- access: free | free explainers online

### Introduction
Zuckerkandl and Pauling proposed that protein differences build up at a roughly steady rate, giving a molecular clock for evolution.

### Quiz
**Multiple choice.** What did Zuckerkandl and Pauling propose?
- A molecular clock ✓
- A cell phone
- A sundial

**Multiple choice.** At what rate do protein differences build up, in their idea?
- Roughly steady ✓
- Randomly fast then stop
- Never

**Multiple choice.** Which Nobel laureate co-wrote the paper?
- Linus Pauling ✓
- Frederick Sanger
- Francis Crick

**Multiple choice.** Which year goes with Zuckerkandl and Pauling's paper?
- 1965 ✓
- 1970
- 1987

## The neighbor-joining method
- id: bo11 · type: read · creator: Naruya Saitou and Masatoshi Nei · year: 1987 · length: about 2 hours
- access: free | free online

### Introduction
A fast method for building evolutionary trees from distances between sequences, still one of the most used tree methods.

### Quiz
**Multiple choice.** What does the Saitou and Nei method build?
- Evolutionary trees ✓
- Bridges
- Databases

**Multiple choice.** What data does neighbour-joining start from?
- Distances between sequences ✓
- Photographs
- Fossils only

**Multiple choice.** Who wrote “The neighbor-joining method” with Masatoshi Nei?
- Naruya Saitou ✓
- Temple Smith
- Joseph Felsenstein

**Multiple choice.** Which year goes with “The neighbor-joining method”?
- 1987 ✓
- 1990
- 1965

## Inferring Phylogenies
- id: bo12 · type: read · creator: Joseph Felsenstein · year: 2004 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A deep guide to building trees from data, including parsimony, likelihood and bootstrap support, by the author of the PHYLIP software.

### Quiz
**Multiple choice.** Which software package did Joseph Felsenstein write?
- PHYLIP ✓
- BLAST
- Galaxy

**Multiple choice.** Which method for measuring support for tree branches does Felsenstein explain?
- The bootstrap ✓
- The guillotine
- The thermostat

**Multiple choice.** Who wrote “Inferring Phylogenies”?
- Joseph Felsenstein ✓
- Linus Pauling
- Sean Eddy

**Multiple choice.** Which year goes with “Inferring Phylogenies”?
- 2004 ✓
- 1998
- 2013

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a neighbour-joining tree for five sequences with free software.
2. Explain how a hidden Markov model can find genes.
3. Estimate a divergence time with a simple molecular clock.

---

# Stage 4: Genomes
level: Connoisseur
intent: Reading whole books of life.
gate: Score 70% or more across this stage's quizzes.
covers: genetics, computational-modelling

This stage covers the first genome of a free-living organism, fast read alignment, the race to sequence the human genome and a free platform for genome analysis.

## Whole-genome random sequencing and assembly of Haemophilus influenzae Rd
- id: bo13 · type: read · creator: Robert Fleischmann, Craig Venter and colleagues, with free explainers · year: 1995 · length: about 3 hours
- access: free | free explainers online

### Introduction
The first complete genome of a free-living organism, assembled by computer from many random fragments.

### Quiz
**Multiple choice.** How was the 1995 Haemophilus genome put together?
- By computer from random fragments ✓
- By hand in a notebook
- By counting cells

**Multiple choice.** What was special about this genome in 1995?
- First complete genome of a free-living organism ✓
- First plant genome
- First human genome

**Multiple choice.** What kind of organism is Haemophilus influenzae?
- A bacterium ✓
- A virus
- A fish

**Multiple choice.** Which year goes with the Haemophilus genome?
- 1995 ✓
- 2001
- 1990

## Fast and accurate short read alignment with Burrows–Wheeler transform
- id: bo14 · type: read · creator: Heng Li and Richard Durbin · year: 2009 · length: about 3 hours
- access: free | free online

### Introduction
The BWA paper showed how a data-compression trick lets computers map millions of short DNA reads to a genome quickly.

### Quiz
**Multiple choice.** Which trick borrowed from data compression lets BWA map reads quickly?
- The Burrows–Wheeler transform ✓
- The Fourier transform
- The Lorentz transform

**Multiple choice.** What does BWA map to a genome?
- Millions of short DNA reads ✓
- Satellite photos
- Road traffic

**Multiple choice.** Who wrote the BWA paper with Richard Durbin?
- Heng Li ✓
- Pavel Pevzner
- Michael Waterman

**Multiple choice.** Which year goes with the BWA paper?
- 2009 ✓
- 2014
- 1995

## The Genome War
- id: bo15 · type: read · creator: James Shreeve · year: 2004 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of the race between Craig Venter's company and the public project to sequence the human genome.

### Quiz
**Multiple choice.** Which race does Shreeve's “The Genome War” tell?
- The race to sequence the human genome ✓
- A car race
- The race to the Moon

**Multiple choice.** Whose company raced the public project?
- Craig Venter's ✓
- Bill Gates's
- Linus Pauling's

**Multiple choice.** Who wrote “The Genome War”?
- James Shreeve ✓
- Hallam Stevens
- Joseph Felsenstein

**Multiple choice.** Which year goes with “The Genome War”?
- 2004 ✓
- 2009
- 1995

## Galaxy Training Network
- id: bo16 · type: course · creator: The Galaxy community · length: about 30 hours
- access: free | free online
- link: https://training.galaxyproject.org/

### Introduction
Free tutorials that teach genome assembly, variant calling and RNA analysis in a web platform, with no programming needed.

### Quiz
**Multiple choice.** What does the Galaxy Training Network let you do without programming?
- Analyse genomes in a web platform ✓
- Fly a plane
- Write music

**Multiple choice.** Which analysis of genetic differences do Galaxy tutorials teach?
- Variant calling ✓
- Tax returns
- Weather forecasting

**Multiple choice.** Who builds the Galaxy Training Network?
- The Galaxy community ✓
- A single company
- A film studio

**Multiple choice.** Does the Galaxy Training Network charge a fee?
- No, it is free ✓
- Yes
- Only on weekends

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Map a small set of reads to a bacterial genome in Galaxy.
2. Explain why short reads make genome assembly hard.
3. Compare the public and private approaches to the human genome.

---

# Stage 5: Expression and Structure
level: Specialist
intent: What genes and proteins do.
gate: Score 70% or more across this stage's quizzes.
covers: computational-modelling, structural-biology

This stage covers the protein-structure prediction contest, a film on the AI that changed it, a widely used tool for gene expression and a free statistics book for biology.

## A large-scale experiment to assess protein structure prediction methods
- id: bo17 · type: read · creator: John Moult and colleagues, with free explainers · year: 1995 · length: about 2 hours
- access: free | free explainers online

### Introduction
The first report of CASP, a blind contest in which teams predict protein shapes before the experimental answers are released.

### Quiz
**Multiple choice.** What is CASP, described by Moult and colleagues?
- A blind contest to predict protein shapes ✓
- A football league
- A gene therapy

**Multiple choice.** When are the experimental answers released in CASP?
- After predictions are made ✓
- Before the contest
- Never

**Multiple choice.** Who led the first CASP report?
- John Moult ✓
- Heng Li
- Susan Holmes

**Multiple choice.** Which year goes with the first CASP report?
- 1995 ✓
- 2020
- 1987

## The Thinking Game
- id: bo18 · type: watch · creator: Greg Kohs · year: 2024 · length: about 1.5 hours
- access: free-and-paid | free on some services
- link: https://tv.apple.com/us/movie/the-thinking-game/umc.cmc.5xh3uar1a4qhgy5wpf95foi8w

### Introduction
A documentary following Demis Hassabis and the DeepMind team, including their work on predicting protein structures.

### Quiz
**Multiple choice.** Which research team does “The Thinking Game” follow?
- DeepMind ✓
- NASA
- CERN

**Multiple choice.** Which scientist leads the team in Kohs's film?
- Demis Hassabis ✓
- Craig Venter
- Linus Pauling

**Multiple choice.** Which biological problem does the film include?
- Predicting protein structures ✓
- Curing the common cold
- Cloning sheep

**Multiple choice.** Which year goes with “The Thinking Game”?
- 2024 ✓
- 2017
- 2020

## Moderated estimation of fold change and dispersion for RNA-seq data with DESeq2
- id: bo19 · type: read · creator: Michael Love, Wolfgang Huber and Simon Anders · year: 2014 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1186/s13059-014-0550-8

### Introduction
The paper behind DESeq2, a statistical tool that finds genes whose activity changes between conditions in RNA sequencing data.

### Quiz
**Multiple choice.** What does the DESeq2 tool find in RNA sequencing data?
- Genes whose activity changes ✓
- Typing errors
- Missing pages

**Multiple choice.** Which kind of sequencing data does DESeq2 analyse?
- RNA-seq ✓
- Morse code
- Seismic data

**Multiple choice.** Who led the DESeq2 paper?
- Michael Love ✓
- Wolfgang Pauli
- Naruya Saitou

**Multiple choice.** Which year goes with the DESeq2 paper?
- 2014 ✓
- 2009
- 2019

## Modern Statistics for Modern Biology
- id: bo20 · type: read · creator: Susan Holmes and Wolfgang Huber · year: 2019 · length: about 50 hours
- access: free-and-paid | a free online edition is available
- link: https://www.huber.embl.de/msmb/

### Introduction
A statistics textbook built around real biological data and R code, covering testing, clustering, networks and images.

### Quiz
**Multiple choice.** Which programming language does “Modern Statistics for Modern Biology” use?
- R ✓
- COBOL
- Fortran

**Multiple choice.** Which grouping method for data does Holmes and Huber's book cover?
- Clustering ✓
- Knitting
- Juggling

**Multiple choice.** Who wrote the book with Wolfgang Huber?
- Susan Holmes ✓
- Richard Durbin
- Margaret Dayhoff

**Multiple choice.** Which year goes with “Modern Statistics for Modern Biology”?
- 2019 ✓
- 2014
- 2024

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Run a simple differential expression analysis on a public data set.
2. Explain why predicting protein structure was so hard.
3. Explain why multiple testing matters in genome-wide studies.

---

# Stage 6: Human Diversity and Research
level: Expert
intent: Genomes of the whole world.
gate: Score 70% or more across this stage's quizzes.
covers: genetics, computational-modelling

The final stage covers high-depth African genomes, the Asian genome project, the first human pangenome and current research.

## High-depth African genomes inform human migration and health
- id: bo21 · type: read · creator: Ananyo Choudhury and colleagues (H3Africa) · year: 2020 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1038/s41586-020-2859-7

### Introduction
African researchers sequenced 426 genomes from across the continent and found millions of genetic variants never seen before.

### Quiz
**Multiple choice.** How many genomes did the H3Africa study by Choudhury and colleagues sequence?
- 426 ✓
- 4
- 4 million

**Multiple choice.** What did the African genomes study find?
- Millions of new genetic variants ✓
- No variation at all
- A new species

**Multiple choice.** Which consortium led the study?
- H3Africa ✓
- CERN
- The IPCC

**Multiple choice.** Which year goes with the high-depth African genomes paper?
- 2020 ✓
- 2023
- 2019

## The GenomeAsia 100K Project enables genetic discoveries across Asia
- id: bo22 · type: read · creator: GenomeAsia100K Consortium · year: 2019 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1038/s41586-019-1793-z

### Introduction
A pilot study of genomes from more than 200 Asian populations, showing how under-studied groups can improve medicine for everyone.

### Quiz
**Multiple choice.** How many Asian populations did the GenomeAsia pilot sample?
- More than 200 ✓
- Two
- Exactly ten

**Multiple choice.** Why do under-studied groups matter in genetics, according to GenomeAsia?
- They improve medicine for everyone ✓
- They are easier to sample
- They have no variants

**Multiple choice.** Which continent is the focus of GenomeAsia 100K?
- Asia ✓
- Europe
- South America

**Multiple choice.** Which year goes with the GenomeAsia 100K pilot paper?
- 2019 ✓
- 2020
- 2014

## A draft human pangenome reference
- id: bo23 · type: read · creator: Wen-Wei Liao and colleagues · year: 2023 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.1038/s41586-023-05896-x

### Introduction
Instead of one reference genome, a pangenome combines 47 diverse people's genomes into a graph that captures variation.

### Quiz
**Multiple choice.** How many people's genomes went into the draft pangenome?
- 47 ✓
- 1
- 47,000

**Multiple choice.** What structure does a pangenome use?
- A graph ✓
- A single straight line
- A pie chart

**Multiple choice.** What problem does a pangenome help fix?
- Relying on one reference genome ✓
- Slow internet
- Lost samples

**Multiple choice.** Which year goes with the draft human pangenome?
- 2023 ✓
- 2020
- 2009

## Reading current research
- id: bo24 · type: read · creator: *Bioinformatics*, *Genome Research* and bioRxiv · length: about 10 hours
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the data, the methods, whether the code is shared and what was found.

### Quiz
**Multiple choice.** Which preprint server is popular in biology?
- bioRxiv ✓
- SSRN
- PhilPapers

**Multiple choice.** What should you check about methods in a bioinformatics paper?
- Whether the code is shared ✓
- The cover design
- The author's hobbies

**Multiple choice.** Are bioRxiv preprints free to read?
- Yes ✓
- No
- Only in print

**Multiple choice.** Why does shared code matter in bioinformatics?
- Others can reproduce the results ✓
- It looks impressive
- Journals ban it

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why most genetic studies have focused on people of European ancestry and why that matters.
2. Describe what a pangenome graph adds to a single reference.
3. Summarise a recent bioinformatics paper for a school student.

---

# Final mastery check

Finishing all six stages makes you a capable student of bioinformatics. To earn the **Ascent Mastery: Bioinformatics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Coding portfolio.** Solve twenty Rosalind problems and explain three of your solutions.
3. **Analysis project.** Analyse a public genome or expression data set from start to finish, with shared code.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a computer tell that two genes are related?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Genetics | Stage 1 | The Genetics path | Free + paid |
| Molecular biology | Stage 4 | The Molecular biology path | Free + paid |
| Algorithms | Stage 2 | The Algorithms path | Free + paid |

# Bridges to other subjects

- **Medicine:** genetic diagnosis.
- **Evolution:** the tree of life.
- **Statistics:** testing many genes at once.
- **Machine learning:** protein structure.
- **Public health:** tracking outbreaks.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by biologists and computer scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
