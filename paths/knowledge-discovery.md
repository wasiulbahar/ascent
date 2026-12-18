---
path: Knowledge discovery
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Knowledge discovery

Finding useful, valid and new knowledge in large collections of data: the knowledge discovery process, patterns, clusters and outliers, mining text and links into knowledge bases, machines that find scientific laws, and the privacy and reliability limits of discovery. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free textbook, free founding papers, free process guides and free research cover the core. You need school algebra and some programming; basic statistics helps, and the path explains the methods it uses.

# About knowledge discovery

Knowledge discovery in databases (KDD) is the whole process of turning raw data into useful knowledge: choosing and cleaning data, mining it for patterns, and checking whether those patterns are valid, new and worth acting on. Data mining is one step inside it.

This path starts with the founding overview of KDD and standard textbooks, learns the process and the debate between statistics and machine learning, studies association rules, clusters and outliers, mines text and the web into knowledge bases, follows machines that discover scientific laws, and ends with privacy, failed predictions and current research.

**Trivia**
- The first workshop on knowledge discovery in databases was held at IJCAI in Detroit in 1989, organised by Gregory Piatetsky-Shapiro.
- In 1986 Don Swanson linked fish oil to Raynaud's syndrome by connecting two medical literatures that never cited each other; trials later supported it.
- Researchers re-identified some Netflix users in an “anonymous” film-ratings dataset by matching it with public movie reviews.
- A word-embedding model trained only on old materials science abstracts suggested new thermoelectric materials years before they were reported.

### Timeline
- **1986 · Don Swanson** finds hidden links in the medical literature.
- **1987 · Pat Langley and colleagues** describe programs that rediscover scientific laws.
- **1989 · Gregory Piatetsky-Shapiro** organises the first KDD workshop.
- **1994 · Rakesh Agrawal and Ramakrishnan Srikant** publish the Apriori algorithm.
- **1996 · Ester, Kriegel, Sander and Xu** introduce DBSCAN clustering.
- **1996 · Fayyad, Piatetsky-Shapiro and Smyth** define the KDD process.
- **2000 · The CRISP-DM consortium** publishes a standard data mining process.
- **2003 · Blei, Ng and Jordan** introduce topic models.
- **2008 · Narayanan and Shmatikov** de-anonymise the Netflix Prize data.
- **2016 · Brunton, Proctor and Kutz** discover equations from data with SINDy.

# What you will be able to do

At the end of this path you will know knowledge discovery the way a strong undergraduate course expects. You will be able to:

- **Run the KDD process:** selection, cleaning, transformation, mining and evaluation.
- **Find patterns:** association rules, frequent itemsets and their measures.
- **Cluster and detect outliers:** density-based methods and local outlier scores.
- **Mine text and links:** topic models and knowledge bases.
- **Discover responsibly:** privacy, validation and the limits of big data.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Data mining researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: From data to knowledge.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, data-science

Begin with the founding overview of knowledge discovery, two standard textbooks and a free book on mining very large datasets.

## From data mining to knowledge discovery in databases
- id: xo1 · type: read · creator: Usama Fayyad, Gregory Piatetsky-Shapiro and Padhraic Smyth, *AI Magazine* · year: 1996 · length: about 2 hours
- access: free | free online
- link: https://ojs.aaai.org/index.php/aimagazine/article/view/1230

### Introduction
The classic overview that defines KDD as a whole process and data mining as one step within it.

### Quiz
**Multiple choice.** What do Fayyad and colleagues call data mining within KDD?
- One step in the process ✓
- The whole process
- A kind of database

**Multiple choice.** Which magazine published Fayyad's overview of KDD?
- *AI Magazine* ✓
- *Science*
- *MIS Quarterly*

**Multiple choice.** Which qualities should discovered patterns have, according to Fayyad?
- Valid, new and useful ✓
- Long, colourful and loud
- Old and familiar

**Multiple choice.** Which year did Fayyad, Piatetsky-Shapiro and Smyth publish their overview?
- 1996 ✓
- 1989
- 2000

## Data Mining: Concepts and Techniques
- id: xo2 · type: read · creator: Jiawei Han and Micheline Kamber (later with Jian Pei) · year: 2000 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A comprehensive textbook covering data preprocessing, warehouses, frequent patterns, classification, clustering and outliers.

### Quiz
**Multiple choice.** Which step comes before mining in Han and Kamber's textbook?
- Data preprocessing ✓
- Printing
- Marketing

**Multiple choice.** Which topic has its own chapters in Han and Kamber?
- Frequent patterns ✓
- Poetry
- Plant care

**Multiple choice.** Who wrote “Data Mining: Concepts and Techniques” with Micheline Kamber?
- Jiawei Han ✓
- Usama Fayyad
- Leo Breiman

**Multiple choice.** Which year was Han and Kamber's textbook first published?
- 2000 ✓
- 2005
- 1996

## Mining of Massive Datasets
- id: xo3 · type: read · creator: Jure Leskovec, Anand Rajaraman and Jeffrey Ullman · year: 2011 · length: about 40 hours
- access: free-and-paid | a free online edition is available

### Introduction
A Stanford textbook on mining data too big for one computer: similar items, streams, link analysis and recommendations.

### Quiz
**Multiple choice.** What size of data does “Mining of Massive Datasets” focus on?
- Too big for one computer ✓
- A single spreadsheet
- A handful of rows

**Multiple choice.** At which university did “Mining of Massive Datasets” grow from a course?
- Stanford ✓
- Cambridge
- Tsinghua

**Multiple choice.** Which topic does the Leskovec textbook cover?
- Finding similar items ✓
- Ancient languages
- Opera

**Multiple choice.** Which year was “Mining of Massive Datasets” first published?
- 2011 ✓
- 2000
- 2016

## Introduction to Data Mining
- id: xo4 · type: read · creator: Pang-Ning Tan, Michael Steinbach and Vipin Kumar · year: 2005 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A clear undergraduate textbook on classification, association analysis, clustering and anomaly detection, with exercises.

### Quiz
**Multiple choice.** Which task does Tan, Steinbach and Kumar's textbook cover?
- Anomaly detection ✓
- Bridge design
- Song writing

**Multiple choice.** Who is the lead author of “Introduction to Data Mining”?
- Pang-Ning Tan ✓
- Jiawei Han
- Jure Leskovec

**Multiple choice.** Who is Tan, Steinbach and Kumar's book written for?
- Undergraduates ✓
- Lawyers
- Young children

**Multiple choice.** Which year was “Introduction to Data Mining” first published?
- 2005 ✓
- 2011
- 1994

---

# Stage 2: Process and Foundations
level: Explorer
intent: How discovery is done.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, data-mining

This stage covers the first KDD workshop, the CRISP-DM process, the two cultures of statistical modelling and a statistician's view of data mining.

## Knowledge discovery in real databases: a report on the IJCAI-89 workshop
- id: xo5 · type: read · creator: Gregory Piatetsky-Shapiro, *AI Magazine* · year: 1991 · length: about 1 hour
- access: free | free online

### Introduction
A short report on the first meeting that named the field and set out its early questions.

### Quiz
**Multiple choice.** Which conference hosted the first KDD workshop?
- IJCAI ✓
- The Olympics
- The World Cup

**Multiple choice.** Who organised the first knowledge discovery workshop?
- Gregory Piatetsky-Shapiro ✓
- Leo Breiman
- David Hand

**Multiple choice.** Which magazine published the IJCAI-89 workshop report?
- *AI Magazine* ✓
- *Statistical Science*
- *Nature*

**Multiple choice.** Which year did the IJCAI-89 workshop report appear?
- 1991 ✓
- 1989
- 1996

## CRISP-DM 1.0: Step-by-step data mining guide
- id: xo6 · type: read · creator: Pete Chapman and colleagues, CRISP-DM consortium · year: 2000 · length: about 4 hours
- access: free | free online

### Introduction
A process model in six phases, from business understanding to deployment, still the most used guide for data mining projects.

### Quiz
**Multiple choice.** How many phases does CRISP-DM have?
- Six ✓
- Two
- Twelve

**Multiple choice.** Which phase does CRISP-DM start with?
- Business understanding ✓
- Deployment
- Celebration

**Multiple choice.** Which phase ends the CRISP-DM cycle?
- Deployment ✓
- Data collection
- Hiring

**Multiple choice.** Which year was CRISP-DM 1.0 published?
- 2000 ✓
- 1996
- 2005

## Statistical modeling: the two cultures
- id: xo7 · type: read · creator: Leo Breiman, *Statistical Science* · year: 2001 · length: about 2 hours
- access: free | free online
- link: https://projecteuclid.org/journals/statistical-science/volume-16/issue-3/Statistical-Modeling--The-Two-Cultures-with-comments-and-a/10.1214/ss/1009213726.full

### Introduction
Breiman contrasts modelling how data are generated with algorithmic prediction and urges statisticians to embrace both.

### Quiz
**Multiple choice.** Which two cultures does Breiman contrast?
- Data modelling and algorithmic modelling ✓
- East and West
- Art and science

**Multiple choice.** What does Breiman urge statisticians to do?
- Embrace algorithmic methods too ✓
- Stop using computers
- Ignore prediction

**Multiple choice.** Which journal published “Statistical modeling: the two cultures”?
- *Statistical Science* ✓
- *AI Magazine*
- *Science*

**Multiple choice.** Which year did Breiman publish “the two cultures”?
- 2001 ✓
- 1998
- 1991

## Data mining: statistics and more?
- id: xo8 · type: read · creator: David J. Hand, *The American Statistician* · year: 1998 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Hand explains where data mining overlaps with statistics and warns about chance patterns in huge datasets.

### Quiz
**Multiple choice.** What does Hand warn about in huge datasets?
- Chance patterns ✓
- Too few rows
- Missing computers

**Multiple choice.** Which field does Hand compare data mining with?
- Statistics ✓
- Astronomy
- Music

**Multiple choice.** Which journal published “Data mining: statistics and more?”
- *The American Statistician* ✓
- *Statistical Science*
- *AI Magazine*

**Multiple choice.** Which year did Hand publish “Data mining: statistics and more?”
- 1998 ✓
- 2001
- 1991

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Plan a small project using the six CRISP-DM phases.
2. Explain Breiman's two cultures with one example each.
3. Explain why mining many patterns leads to false discoveries.

---

# Stage 3: Patterns, Clusters and Outliers
level: Reader
intent: Core algorithms.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, machine-learning

This stage covers the Apriori algorithm, pattern growth without candidates, density-based clustering and local outlier detection.

## Fast algorithms for mining association rules
- id: xo9 · type: read · creator: Rakesh Agrawal and Ramakrishnan Srikant, VLDB · year: 1994 · length: about 2 hours
- access: free | free online
- link: https://vldb.org/conf/1994/P487.PDF

### Introduction
The Apriori algorithm finds items often bought together by building larger itemsets only from frequent smaller ones.

### Quiz
**Multiple choice.** What is the algorithm in Agrawal and Srikant's paper called?
- Apriori ✓
- PageRank
- K-means

**Multiple choice.** What do association rules typically find in shop data?
- Items bought together ✓
- Shop opening hours
- Staff names

**Multiple choice.** Which conference published “Fast algorithms for mining association rules”?
- VLDB ✓
- SIGGRAPH
- NeurIPS

**Multiple choice.** Which year did Agrawal and Srikant publish Apriori?
- 1994 ✓
- 2000
- 1996

## Mining frequent patterns without candidate generation
- id: xo10 · type: read · creator: Jiawei Han, Jian Pei and Yiwen Yin, SIGMOD · year: 2000 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
FP-growth compresses data into a tree and finds frequent patterns without generating huge candidate lists.

### Quiz
**Multiple choice.** What does FP-growth compress the data into?
- A tree ✓
- A video
- A sound file

**Multiple choice.** What does FP-growth avoid generating?
- Candidate lists ✓
- Results
- Any output

**Multiple choice.** Which conference published FP-growth?
- SIGMOD ✓
- VLDB
- KDD

**Multiple choice.** Which year was FP-growth published?
- 2000 ✓
- 1994
- 2005

## A density-based algorithm for discovering clusters in large spatial databases with noise
- id: xo11 · type: read · creator: Martin Ester, Hans-Peter Kriegel, Jörg Sander and Xiaowei Xu, KDD · year: 1996 · length: about 2 hours
- access: free | free online
- link: https://cdn.aaai.org/KDD/1996/KDD96-037.pdf

### Introduction
DBSCAN groups points in dense regions, finds clusters of any shape and marks lonely points as noise.

### Quiz
**Multiple choice.** What is the algorithm in Ester and colleagues' paper called?
- DBSCAN ✓
- Apriori
- FP-growth

**Multiple choice.** What shape of clusters can DBSCAN find?
- Any shape ✓
- Only circles
- Only squares

**Multiple choice.** What does DBSCAN call lonely points?
- Noise ✓
- Centres
- Leaders

**Multiple choice.** Which year was DBSCAN published?
- 1996 ✓
- 2000
- 1994

## LOF: identifying density-based local outliers
- id: xo12 · type: read · creator: Markus Breunig, Hans-Peter Kriegel, Raymond Ng and Jörg Sander, SIGMOD · year: 2000 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The local outlier factor scores how isolated a point is compared with its neighbours, catching outliers that global rules miss.

### Quiz
**Multiple choice.** What does the local outlier factor compare a point with?
- Its neighbours ✓
- The whole world
- A random number

**Multiple choice.** What kind of outliers does LOF catch that global rules miss?
- Local outliers ✓
- Only the largest values
- None

**Multiple choice.** Which Munich data mining researcher co-wrote both DBSCAN and LOF?
- Hans-Peter Kriegel ✓
- Rakesh Agrawal
- Leo Breiman

**Multiple choice.** Which year was LOF published?
- 2000 ✓
- 1996
- 2005

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute support and confidence for three rules on a small basket dataset.
2. Run DBSCAN on two-dimensional points and explain the noise.
3. Explain why an outlier is always relative to something.

---

# Stage 4: Text, Links and Knowledge Bases
level: Connoisseur
intent: Discovering from documents.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, information-retrieval

This stage covers literature-based discovery, topic models, a knowledge base built from Wikipedia and web-scale knowledge fusion.

## Fish oil, Raynaud's syndrome, and undiscovered public knowledge
- id: xo13 · type: read · creator: Don R. Swanson, *Perspectives in Biology and Medicine* · year: 1986 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Swanson connected two medical literatures that never cited each other and proposed that fish oil might help Raynaud's syndrome.

### Quiz
**Multiple choice.** Which treatment did Swanson propose for Raynaud's syndrome?
- Fish oil ✓
- Aspirin
- Surgery

**Multiple choice.** What did Swanson connect to make his discovery?
- Two literatures that never cited each other ✓
- Two hospitals
- Two patients

**Multiple choice.** What did Swanson call knowledge hidden in published papers?
- Undiscovered public knowledge ✓
- Secret data
- Fake news

**Multiple choice.** Which year did Swanson publish his fish oil discovery?
- 1986 ✓
- 1996
- 2003

## Latent Dirichlet allocation
- id: xo14 · type: read · creator: David Blei, Andrew Ng and Michael Jordan, *Journal of Machine Learning Research* · year: 2003 · length: about 4 hours
- access: free | free online
- link: https://jmlr.org/papers/v3/blei03a.html

### Introduction
A model that treats each document as a mixture of topics and each topic as a mixture of words, used to explore large text collections.

### Quiz
**Multiple choice.** What does LDA treat each document as?
- A mixture of topics ✓
- A single word
- A picture

**Multiple choice.** What is each topic in LDA?
- A mixture of words ✓
- A list of authors
- A date

**Multiple choice.** Which journal published “Latent Dirichlet allocation”?
- *Journal of Machine Learning Research* ✓
- *AI Magazine*
- *Science*

**Multiple choice.** Which year was LDA published?
- 2003 ✓
- 2007
- 1996

## YAGO: a core of semantic knowledge
- id: xo15 · type: read · creator: Fabian Suchanek, Gjergji Kasneci and Gerhard Weikum, WWW · year: 2007 · length: about 2 hours
- access: free | free online

### Introduction
YAGO combines facts from Wikipedia with the WordNet word hierarchy to build a large, highly accurate knowledge base.

### Quiz
**Multiple choice.** Which word hierarchy does YAGO combine with Wikipedia?
- WordNet ✓
- The periodic table
- The Dewey Decimal system

**Multiple choice.** What did YAGO aim for besides size?
- High accuracy ✓
- Low cost printing
- Colourful pages

**Multiple choice.** Which conference published YAGO?
- WWW ✓
- SIGMOD
- VLDB

**Multiple choice.** Which year was YAGO published?
- 2007 ✓
- 2014
- 2003

## Knowledge vault: a web-scale approach to probabilistic knowledge fusion
- id: xo16 · type: read · creator: Xin Luna Dong and colleagues, Google, KDD · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://research.google/pubs/knowledge-vault-a-web-scale-approach-to-probabilistic-knowledge-fusion/

### Introduction
Google researchers combined facts extracted from the web with an existing knowledge base, giving each fact a probability of being true.

### Quiz
**Multiple choice.** What does Knowledge Vault give each fact?
- A probability of being true ✓
- A price
- An author's photo

**Multiple choice.** Where did Knowledge Vault extract facts from?
- The web ✓
- Only printed books
- Phone calls

**Multiple choice.** Which company built Knowledge Vault?
- Google ✓
- Netflix
- Amazon

**Multiple choice.** Which year was Knowledge Vault published?
- 2014 ✓
- 2007
- 2019

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find a hidden link between two literatures using a search engine.
2. Run a topic model on a small text collection and name the topics.
3. Explain why facts in a knowledge base need probabilities.

---

# Stage 5: Discovery in Science
level: Specialist
intent: Machines that find laws.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, data-mining

This stage covers programs that rediscovered classic laws, a search for equations in motion data, sparse identification of dynamics and hidden knowledge in materials abstracts.

## Scientific Discovery: Computational Explorations of the Creative Processes
- id: xo17 · type: read · creator: Pat Langley, Herbert Simon, Gary Bradshaw and Jan Zytkow · year: 1987 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
The BACON programs rediscovered laws such as Kepler's third law from data, testing whether discovery can be computed.

### Quiz
**Multiple choice.** What were the law-finding programs in Langley and Simon's book called?
- BACON ✓
- ELIZA
- DEEP BLUE

**Multiple choice.** Which planetary law did the programs rediscover?
- Kepler's third law ✓
- Newton's first law of cooling
- Ohm's law of colour

**Multiple choice.** Which Nobel laureate co-wrote “Scientific Discovery”?
- Herbert Simon ✓
- Leo Breiman
- Don Swanson

**Multiple choice.** Which year was “Scientific Discovery” published?
- 1987 ✓
- 2009
- 1996

## Distilling free-form natural laws from experimental data
- id: xo18 · type: read · creator: Michael Schmidt and Hod Lipson, *Science* · year: 2009 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
A search program watched pendulums and oscillators and found equations for conserved quantities such as energy.

### Quiz
**Multiple choice.** What did Schmidt and Lipson's program watch?
- Pendulums and oscillators ✓
- Birds
- Stock markets

**Multiple choice.** Which kind of quantity did the program find equations for?
- Conserved quantities ✓
- Prices
- Colours

**Multiple choice.** Which journal published “Distilling free-form natural laws”?
- *Science* ✓
- *PNAS*
- *Nature*

**Multiple choice.** Which year did Schmidt and Lipson publish their law-finding program?
- 2009 ✓
- 1987
- 2016

## Discovering governing equations from data by sparse identification of nonlinear dynamical systems
- id: xo19 · type: read · creator: Steven Brunton, Joshua Proctor and J. Nathan Kutz, *PNAS* · year: 2016 · length: about 3 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC4839439/

### Introduction
SINDy picks the fewest terms from a library of candidates that explain how a system changes, recovering equations such as the Lorenz system.

### Quiz
**Multiple choice.** What is Brunton, Proctor and Kutz's method called?
- SINDy ✓
- DBSCAN
- BACON

**Multiple choice.** What does SINDy pick from a library of candidates?
- The fewest terms that explain the data ✓
- All terms at once
- Random terms

**Multiple choice.** Which famous chaotic system did SINDy recover?
- The Lorenz system ✓
- The solar system
- The postal system

**Multiple choice.** Which year was SINDy published?
- 2016 ✓
- 2009
- 2019

## Unsupervised word embeddings capture latent knowledge from materials science literature
- id: xo20 · type: read · creator: Vahe Tshitoyan and colleagues, *Nature* · year: 2019 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Word embeddings trained on old abstracts predicted materials later found to be good thermoelectrics, without any human labels.

### Quiz
**Multiple choice.** What did the word embeddings in Tshitoyan's study learn from?
- Materials science abstracts ✓
- Tweets
- Song lyrics

**Multiple choice.** Which kind of materials did the model predict well?
- Thermoelectrics ✓
- Fabrics
- Foods

**Multiple choice.** Did the materials model need human labels?
- No ✓
- Yes, millions
- Only for colours

**Multiple choice.** Which year did the materials word embeddings study appear?
- 2019 ✓
- 2016
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Recover a simple law from noisy data with regression.
2. Explain why sparsity helps find readable equations.
3. Argue whether a machine can truly make a discovery.

---

# Stage 6: Frontiers
level: Expert
intent: Privacy and reliability.
gate: Score 70% or more across this stage's quizzes.
covers: knowledge-discovery, responsible-data-science

The final stage covers k-anonymity, the de-anonymisation of Netflix data, the failure of Google Flu Trends and current research.

## k-anonymity: a model for protecting privacy
- id: xo21 · type: read · creator: Latanya Sweeney, *International Journal of Uncertainty, Fuzziness and Knowledge-Based Systems* · year: 2002 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Sweeney shows how released records can be linked back to people and proposes that each record match at least k others.

### Quiz
**Multiple choice.** What does k-anonymity require each released record to match?
- At least k others ✓
- Exactly one person
- No one

**Multiple choice.** What risk did Sweeney show in released records?
- Linking them back to people ✓
- Losing them
- Printing errors

**Multiple choice.** Who proposed k-anonymity?
- Latanya Sweeney ✓
- Arvind Narayanan
- David Lazer

**Multiple choice.** Which year did Sweeney publish k-anonymity?
- 2002 ✓
- 2008
- 2014

## Robust de-anonymization of large sparse datasets
- id: xo22 · type: read · creator: Arvind Narayanan and Vitaly Shmatikov, IEEE Symposium on Security and Privacy · year: 2008 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/cs/0610105

### Introduction
The authors matched “anonymous” Netflix Prize ratings to public movie reviews and re-identified some users.

### Quiz
**Multiple choice.** Whose “anonymous” ratings did Narayanan and Shmatikov study?
- Netflix Prize users' ✓
- Hospital patients'
- Bank customers'

**Multiple choice.** What did Narayanan and Shmatikov match the ratings against?
- Public movie reviews ✓
- Phone books
- Passport photos

**Multiple choice.** What were Narayanan and Shmatikov able to do to some users?
- Re-identify them ✓
- Pay them
- Delete them

**Multiple choice.** Which year did Narayanan and Shmatikov publish their de-anonymisation attack?
- 2008 ✓
- 2002
- 2014

## The parable of Google Flu: traps in big data analysis
- id: xo23 · type: read · creator: David Lazer, Ryan Kennedy, Gary King and Alessandro Vespignani, *Science* · year: 2014 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Google Flu Trends overestimated flu badly; the authors blame big data hubris and changing search algorithms.

### Quiz
**Multiple choice.** What did Google Flu Trends get wrong?
- It overestimated flu ✓
- It found no flu at all
- It predicted weather

**Multiple choice.** What did Lazer and colleagues call the belief that big data can replace traditional data?
- Big data hubris ✓
- Data modesty
- Small data panic

**Multiple choice.** Which change to Google itself affected the flu estimates?
- Changes to search algorithms ✓
- A new logo
- Office moves

**Multiple choice.** Which year did “The parable of Google Flu” appear?
- 2014 ✓
- 2008
- 2019

## Reading current research
- id: xo24 · type: read · creator: *Data Mining and Knowledge Discovery* and ACM SIGKDD conference proceedings · length: about 10 hours
- access: free-and-paid | many papers have free versions

### Introduction
Choose a question from this path and read a recent paper, noting the data, the patterns found and how they were validated.

### Quiz
**Multiple choice.** What should you note in a knowledge discovery paper?
- The data, the patterns and the validation ✓
- Only the title
- Only the funding

**Multiple choice.** Which ACM group runs the main KDD conference?
- SIGKDD ✓
- SIGGRAPH
- SIGCHI

**Multiple choice.** Why check how discovered patterns were validated?
- Some patterns arise by chance ✓
- Validation is decoration
- Patterns are always true

**Multiple choice.** Do many knowledge discovery papers have free versions?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Check whether a small dataset is 3-anonymous.
2. Explain how big data can fail when the world changes.
3. Summarise a recent KDD paper for a student.

---

# Final mastery check

Finishing all six stages makes you a capable student of knowledge discovery. To earn the **Ascent Mastery: Knowledge discovery** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Discovery project.** Run the full KDD process on a public dataset and report what you found.
3. **Validation report.** Test whether your patterns hold on new data or arose by chance.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can data reveal something nobody knew?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Data science | Stage 1 | The Data science path | Free + paid |
| Machine learning | Stage 3 | The Machine learning path | Free + paid |
| Information retrieval | Stage 4 | The Information retrieval path | Free + paid |

# Bridges to other subjects

- **Statistics:** inference and chance.
- **Medicine:** literature-based discovery.
- **Physics:** equations from data.
- **Law:** privacy.
- **Business:** customer patterns.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by data mining researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
