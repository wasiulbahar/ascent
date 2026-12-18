---
path: Search engines and information retrieval
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Search engines and information retrieval

How computers find what you are looking for: the first automatic indexes and relevance experiments, the vector space and probabilistic models behind ranking, how web search engines crawl, index and rank billions of pages, how search is evaluated and learned, and today's neural retrieval and retrieval for AI assistants. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free course, a free book on search interfaces, free technical reports and many free papers cover the core. You need school algebra; some programming, probability and linear algebra help in later stages.

# About information retrieval

Information retrieval is the science of finding relevant material, usually text, in large collections. It is the theory behind web search engines, library catalogues, email search, legal and medical search and the retrieval step inside many AI assistants.

This path starts with histories of web search, a free course and a book on search interfaces, reads the pioneers of automatic indexing and relevance, learns the classic ranking models, studies how web search engines work at scale, learns evaluation and learning to rank along with the politics of search, and ends with neural retrieval and current research.

**Trivia**
- The term “information retrieval” was coined by Calvin Mooers around 1950.
- Karen Spärck Jones's 1972 idea of inverse document frequency is still used in almost every search engine.
- The Cranfield experiments of the 1960s set the pattern for testing search systems with fixed queries and relevance judgements.
- Since 1992 the Text REtrieval Conference (TREC) has run shared tests in which research teams compete on the same queries.

### Timeline
- **1955 · Eugene Garfield** proposes citation indexes for science.
- **1957 · Hans Peter Luhn** proposes indexing documents by word statistics.
- **1960 · M. E. Maron and J. L. Kuhns** introduce probabilistic indexing.
- **1967 · Cyril Cleverdon** reports the Cranfield tests.
- **1972 · Karen Spärck Jones** introduces inverse document frequency.
- **1975 · Gerard Salton and colleagues** describe the vector space model.
- **1992 · The first TREC** evaluates search systems on shared tasks.
- **1998 · Google** is founded around link-based ranking.
- **2009 · Stephen Robertson and Hugo Zaragoza** survey the BM25 ranking framework.
- **2020 · Dense passage retrieval** shows neural encoders can beat keyword search for questions.

# What you will be able to do

At the end of this path you will understand information retrieval the way a strong undergraduate course expects. You will be able to:

- **Build an index:** tokens, inverted files and compression.
- **Rank documents:** vector space, BM25, language models and link analysis.
- **Evaluate search:** test collections, precision, recall and graded measures.
- **Learn to rank:** features, clicks and machine-learned ranking.
- **Use neural retrieval:** dense embeddings, re-ranking and retrieval for AI systems.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Information retrieval researchers and search engineers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What search engines do.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, information-science

Begin with two histories of web search, a free university course on text retrieval and a free book on search interfaces.

## The Search: How Google and Its Rivals Rewrote the Rules of Business and Transformed Our Culture
- id: ij1 · type: read · creator: John Battelle · year: 2005 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of web search that describes the world's searches as a “database of intentions” revealing what people want.

### Quiz
**Multiple choice.** What did Battelle call the world's collected searches?
- A database of intentions ✓
- A library of dreams
- A map of memories

**Multiple choice.** Which company is named in the subtitle of Battelle's “The Search”?
- Google ✓
- IBM
- Nokia

**Multiple choice.** Who wrote “The Search”?
- John Battelle ✓
- Steven Levy
- Marti Hearst

**Multiple choice.** Which year was Battelle's “The Search” published?
- 2005 ✓
- 2011
- 1998

## Text Retrieval and Search Engines
- id: ij2 · type: course · creator: ChengXiang Zhai, University of Illinois on Coursera · length: about 30 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/text-retrieval

### Introduction
A course on how search engines represent text, rank documents, use feedback and are evaluated.

### Quiz
**Multiple choice.** Who teaches the Coursera course “Text Retrieval and Search Engines”?
- ChengXiang Zhai ✓
- Gerard Salton
- Jon Kleinberg

**Multiple choice.** Which university offers the Coursera text retrieval course?
- University of Illinois ✓
- University of Cambridge
- Kyoto University

**Multiple choice.** Which user signal does Zhai's course cover for improving results?
- Feedback ✓
- Handwriting
- Heartbeat

**Multiple choice.** How can learners take the Coursera text retrieval course without paying?
- By auditing ✓
- By sending a letter
- They cannot

## Search User Interfaces
- id: ij3 · type: read · creator: Marti Hearst · year: 2009 · length: about 15 hours
- access: free | free online
- link: https://searchuserinterfaces.com

### Introduction
A book on the search box and results page: query suggestions, snippets, faceted navigation and how people actually search.

### Quiz
**Multiple choice.** Which part of the results page under each link does Hearst discuss?
- Snippets ✓
- Adverts only
- Footers

**Multiple choice.** What kind of navigation by categories does Hearst's book cover?
- Faceted navigation ✓
- Satellite navigation
- Sea navigation

**Multiple choice.** Who wrote “Search User Interfaces”?
- Marti Hearst ✓
- John Battelle
- Karen Spärck Jones

**Multiple choice.** Which year was “Search User Interfaces” published?
- 2009 ✓
- 2005
- 2011

## In the Plex: How Google Thinks, Works, and Shapes Our Lives
- id: ij4 · type: read · creator: Steven Levy · year: 2011 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
An inside history of Google, from ranking and data centres to its battles over privacy and its expansion beyond search.

### Quiz
**Multiple choice.** Which company does Levy's “In the Plex” describe from inside?
- Google ✓
- Yahoo
- Baidu

**Multiple choice.** Which buildings full of computers does “In the Plex” describe?
- Data centres ✓
- Lighthouses
- Cathedrals

**Multiple choice.** Who wrote “In the Plex”?
- Steven Levy ✓
- John Battelle
- Siva Vaidhyanathan

**Multiple choice.** Which year was “In the Plex” published?
- 2011 ✓
- 2005
- 2009

---

# Stage 2: The Pioneers
level: Explorer
intent: Statistics, relevance and testing.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, library-and-information-science

This stage covers citation indexing, the first statistical indexing, probabilistic relevance and the Cranfield experiments that set how search is tested.

## Citation indexes for science
- id: ij5 · type: read · creator: Eugene Garfield · year: 1955 · length: about 1 hour
- access: free | free online (author's archive)
- link: https://garfield.library.upenn.edu/papers/science1955.pdf

### Introduction
Garfield proposes indexing papers by the later papers that cite them, so readers can follow ideas forward in time.

### Quiz
**Multiple choice.** How did Garfield propose indexing papers?
- By the later papers that cite them ✓
- By the colour of the cover
- By the author's age

**Multiple choice.** What can readers follow with a citation index?
- Ideas forward in time ✓
- Train timetables
- Weather

**Multiple choice.** Which company did Eugene Garfield later found to publish citation indexes?
- The Institute for Scientific Information ✓
- Google
- IBM

**Multiple choice.** Which year did Garfield publish “Citation indexes for science”?
- 1955 ✓
- 1957
- 1960

## A statistical approach to mechanized encoding and searching of literary information
- id: ij6 · type: read · creator: Hans Peter Luhn · year: 1957 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An IBM engineer proposes that how often words appear in a document can stand for its subject, so machines can index and search text.

### Quiz
**Multiple choice.** What did Luhn propose could stand for a document's subject?
- How often its words appear ✓
- Its page count
- Its author's name

**Multiple choice.** Which company did Luhn work for?
- IBM ✓
- Google
- Bell Labs

**Multiple choice.** What did Luhn want machines to do with text?
- Index and search it ✓
- Translate it into music
- Print it in colour

**Multiple choice.** Which year did Luhn publish his statistical approach to searching?
- 1957 ✓
- 1955
- 1972

## On relevance, probabilistic indexing and information retrieval
- id: ij7 · type: read · creator: M. E. Maron and J. L. Kuhns · year: 1960 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Proposes ranking documents by the probability that they are relevant to a request, instead of a simple yes or no match.

### Quiz
**Multiple choice.** How did Maron and Kuhns propose ranking documents?
- By their probability of relevance ✓
- Alphabetically
- By length

**Multiple choice.** What did their approach replace?
- A simple yes or no match ✓
- Paper catalogues entirely
- Human readers

**Multiple choice.** Who wrote the probabilistic indexing paper with M. E. Maron?
- J. L. Kuhns ✓
- Hans Peter Luhn
- Cyril Cleverdon

**Multiple choice.** Which year did Maron and Kuhns publish on probabilistic indexing?
- 1960 ✓
- 1957
- 1967

## The Cranfield tests on index language devices
- id: ij8 · type: read · creator: Cyril Cleverdon · year: 1967 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Reports experiments comparing indexing methods with fixed documents, questions and relevance judgements, finding simple words worked surprisingly well.

### Quiz
**Multiple choice.** What did the Cranfield tests fix in advance?
- Documents, questions and relevance judgements ✓
- The weather
- The prices

**Multiple choice.** Which indexing method did the tests find worked surprisingly well?
- Simple words ✓
- Complex codes
- Random numbers

**Multiple choice.** Who led the Cranfield tests?
- Cyril Cleverdon ✓
- Gerard Salton
- Eugene Garfield

**Multiple choice.** Which year did Cleverdon publish “The Cranfield tests on index language devices”?
- 1967 ✓
- 1960
- 1975

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why word counts can say something about a document's subject.
2. Describe the Cranfield method and why it still matters.
3. Compare yes-or-no matching with ranking by probability of relevance.

---

# Stage 3: Ranking Models
level: Reader
intent: Vectors, weights and probabilities.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, natural-language-processing

This stage covers the vector space model, inverse document frequency, BM25 and the language modelling approach.

## A vector space model for automatic indexing
- id: ij9 · type: read · creator: Gerard Salton, Anita Wong and Chung-Shu Yang · year: 1975 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Represents documents and queries as vectors of term weights and ranks documents by how closely their vectors point the same way.

### Quiz
**Multiple choice.** How does the vector space model represent documents and queries?
- As vectors of term weights ✓
- As pictures
- As sounds

**Multiple choice.** How are documents ranked in the vector space model?
- By how closely their vectors point the same way ✓
- By date
- By length

**Multiple choice.** Which retrieval system did Salton's group build?
- SMART ✓
- TREC
- Google

**Multiple choice.** Which year was “A vector space model for automatic indexing” published?
- 1975 ✓
- 1972
- 1998

## A statistical interpretation of term specificity and its application in retrieval
- id: ij10 · type: read · creator: Karen Spärck Jones · year: 1972 · length: about 2 hours
- access: free | free online
- link: https://www.cl.cam.ac.uk/archive/ksj21/ksjdigipapers/jdoc04.pdf

### Introduction
Proposes that words appearing in fewer documents should count for more, the idea now called inverse document frequency.

### Quiz
**Multiple choice.** Which words count for more under Spärck Jones's idea?
- Words appearing in fewer documents ✓
- The longest words
- The first word

**Multiple choice.** What is Spärck Jones's idea now called?
- Inverse document frequency ✓
- PageRank
- Zipf's law

**Multiple choice.** Who wrote “A statistical interpretation of term specificity”?
- Karen Spärck Jones ✓
- Gerard Salton
- Marti Hearst

**Multiple choice.** Which year did Spärck Jones publish her term specificity paper?
- 1972 ✓
- 1975
- 1960

## The probabilistic relevance framework: BM25 and beyond
- id: ij11 · type: read · creator: Stephen Robertson and Hugo Zaragoza · year: 2009 · length: about 6 hours
- access: free | free online (author copy)
- link: https://staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf

### Introduction
A survey of the probabilistic model behind BM25, the ranking formula used for decades by search engines, with its extensions.

### Quiz
**Multiple choice.** Which ranking formula is at the heart of Robertson and Zaragoza's survey?
- BM25 ✓
- PageRank
- LambdaMART

**Multiple choice.** Which kind of model lies behind BM25?
- A probabilistic model ✓
- A weather model
- A fashion model

**Multiple choice.** Who wrote the BM25 survey with Stephen Robertson?
- Hugo Zaragoza ✓
- Gerard Salton
- Bruce Croft

**Multiple choice.** Which year was “The probabilistic relevance framework” published?
- 2009 ✓
- 1998
- 2002

## A language modeling approach to information retrieval
- id: ij12 · type: read · creator: Jay Ponte and W. Bruce Croft · year: 1998 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Ranks documents by how likely each document's own word model would be to produce the query.

### Quiz
**Multiple choice.** What does the language modelling approach estimate for each document?
- How likely it is to produce the query ✓
- Its reading age
- Its price

**Multiple choice.** What does each document get in Ponte and Croft's approach?
- Its own word model ✓
- Its own website
- Its own author

**Multiple choice.** Who wrote the language modelling paper with Jay Ponte?
- W. Bruce Croft ✓
- Stephen Robertson
- Karen Spärck Jones

**Multiple choice.** Which year did Ponte and Croft publish their language modelling approach?
- 1998 ✓
- 1975
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute TF-IDF weights and cosine scores for a tiny collection by hand.
2. Compare BM25 with the vector space model.
3. Explain why rare words are useful for ranking.

---

# Stage 4: Searching the Web
level: Connoisseur
intent: Links, indexes and scale.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, distributed-systems

This stage covers link analysis with hubs and authorities, inverted indexes, what web searchers want and how a search engine runs on clusters of cheap computers.

## Authoritative sources in a hyperlinked environment
- id: ij13 · type: read · creator: Jon Kleinberg · year: 1999 · length: about 3 hours
- access: free | free online (author copy)

### Introduction
Introduces hubs and authorities: good hubs link to good authorities, and good authorities are linked from good hubs.

### Quiz
**Multiple choice.** Which two kinds of pages does Kleinberg's method find?
- Hubs and authorities ✓
- Heroes and villains
- Kings and queens

**Multiple choice.** What do good hubs link to?
- Good authorities ✓
- Only adverts
- Nothing

**Multiple choice.** What is Kleinberg's algorithm often called?
- HITS ✓
- BM25
- SMART

**Multiple choice.** Which year was Kleinberg's journal paper on authoritative sources published?
- 1999 ✓
- 1998
- 2002

## Inverted files for text search engines
- id: ij14 · type: read · creator: Justin Zobel and Alistair Moffat · year: 2006 · length: about 5 hours
- access: paid | buy, or borrow from a library

### Introduction
A survey of the inverted index, the list of documents for each word, and how to build, compress and query it quickly.

### Quiz
**Multiple choice.** What does an inverted index list for each word?
- The documents containing it ✓
- Its meaning
- Its translation

**Multiple choice.** Which technique do Zobel and Moffat use to make indexes smaller?
- Compression ✓
- Deletion
- Printing

**Multiple choice.** Who wrote “Inverted files for text search engines” with Justin Zobel?
- Alistair Moffat ✓
- Jon Kleinberg
- Andrei Broder

**Multiple choice.** Which year was Zobel and Moffat's survey published?
- 2006 ✓
- 2002
- 1999

## A taxonomy of web search
- id: ij15 · type: read · creator: Andrei Broder · year: 2002 · length: about 1 hour
- access: free | free online

### Introduction
Sorts web queries into navigational, informational and transactional, showing that searchers want more than documents.

### Quiz
**Multiple choice.** Which three kinds of web query does Broder describe?
- Navigational, informational and transactional ✓
- Short, medium and long
- Happy, sad and angry

**Multiple choice.** What do searchers want besides documents, according to Broder?
- To reach sites and do things ✓
- Only adverts
- Nothing else

**Multiple choice.** Who wrote “A taxonomy of web search”?
- Andrei Broder ✓
- Jon Kleinberg
- Luiz Barroso

**Multiple choice.** Which year did Broder publish “A taxonomy of web search”?
- 2002 ✓
- 2006
- 1999

## Web search for a planet: the Google cluster architecture
- id: ij16 · type: read · creator: Luiz André Barroso, Jeffrey Dean and Urs Hölzle · year: 2003 · length: about 2 hours
- access: free | free online
- link: https://research.google/pubs/web-search-for-a-planet-the-google-cluster-architecture/

### Introduction
Explains how Google answered queries using thousands of cheap computers, splitting the index into shards and copying it for reliability.

### Quiz
**Multiple choice.** What kind of computers did Google use according to “Web search for a planet”?
- Thousands of cheap computers ✓
- One supercomputer
- Only laptops

**Multiple choice.** What did Google split the index into?
- Shards ✓
- Chapters
- Songs

**Multiple choice.** Who is the first author of “Web search for a planet”?
- Luiz André Barroso ✓
- Andrei Broder
- Justin Zobel

**Multiple choice.** Which year was “Web search for a planet” published?
- 2003 ✓
- 2006
- 1998

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a small inverted index for ten documents.
2. Compare HITS with PageRank.
3. Explain how a search engine answers queries in a fraction of a second.

---

# Stage 5: Evaluation, Learning and Society
level: Specialist
intent: Measuring and learning relevance.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, machine-learning

This stage covers the TREC conferences, graded evaluation, machine-learned ranking and the politics of search engines.

## TREC: Experiment and Evaluation in Information Retrieval
- id: ij17 · type: read · creator: Ellen Voorhees and Donna Harman (editors) · year: 2005 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
The history and lessons of the Text REtrieval Conference, where teams test systems on the same queries and judgements.

### Quiz
**Multiple choice.** What does each TREC team use to test its system?
- The same queries and judgements ✓
- Its own secret data
- No data

**Multiple choice.** Which US agency runs TREC?
- NIST ✓
- NASA
- FAA

**Multiple choice.** Who edited the TREC book with Ellen Voorhees?
- Donna Harman ✓
- Marti Hearst
- Karen Spärck Jones

**Multiple choice.** Which year was the TREC book published?
- 2005 ✓
- 1992
- 2002

## Cumulated gain-based evaluation of IR techniques
- id: ij18 · type: read · creator: Kalervo Järvelin and Jaana Kekäläinen · year: 2002 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Introduces measures such as nDCG that reward highly relevant documents near the top of a ranking more than lower down.

### Quiz
**Multiple choice.** Which measure did Järvelin and Kekäläinen introduce?
- nDCG ✓
- BM25
- HITS

**Multiple choice.** Where do their measures reward highly relevant documents most?
- Near the top of the ranking ✓
- At the bottom
- Nowhere

**Multiple choice.** Which country's university did Järvelin and Kekäläinen work at?
- Finland ✓
- Japan
- Brazil

**Multiple choice.** Which year was the cumulated gain paper published?
- 2002 ✓
- 2005
- 2010

## From RankNet to LambdaRank to LambdaMART: an overview
- id: ij19 · type: read · creator: Christopher Burges, Microsoft Research · year: 2010 · length: about 3 hours
- access: free | free online (technical report)

### Introduction
Explains a family of machine-learned ranking methods used in web search, from neural networks to boosted trees.

### Quiz
**Multiple choice.** Which kind of models does LambdaMART use?
- Boosted trees ✓
- Hand-written rules
- Paper cards

**Multiple choice.** What do RankNet, LambdaRank and LambdaMART learn to do?
- Rank results ✓
- Translate languages
- Play chess

**Multiple choice.** Which company's research lab published Burges's overview?
- Microsoft Research ✓
- IBM Research
- Bell Labs

**Multiple choice.** Which year was Burges's RankNet overview released?
- 2010 ✓
- 2002
- 2005

## Shaping the Web: why the politics of search engines matters
- id: ij20 · type: read · creator: Lucas Introna and Helen Nissenbaum · year: 2000 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An early warning that search engines' ranking choices decide which voices are found, with effects on democracy and markets.

### Quiz
**Multiple choice.** What do search engines' ranking choices decide, according to Introna and Nissenbaum?
- Which voices are found ✓
- The weather
- Internet speed

**Multiple choice.** What political value do Introna and Nissenbaum link to search?
- Democracy ✓
- Monarchy
- Taxation only

**Multiple choice.** Who wrote “Shaping the Web” with Lucas Introna?
- Helen Nissenbaum ✓
- Marti Hearst
- Donna Harman

**Multiple choice.** Which year was “Shaping the Web” published?
- 2000 ✓
- 2005
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compute precision, recall and nDCG for a small ranking.
2. Explain how click data can both help and mislead ranking.
3. Argue whether search engines should be neutral, and what that would mean.

---

# Stage 6: Neural Retrieval
level: Expert
intent: Embeddings, re-ranking and research.
gate: Score 70% or more across this stage's quizzes.
covers: information-retrieval, natural-language-processing

The final stage covers dense retrieval, efficient neural ranking, retrieval-augmented generation and current research.

## Dense passage retrieval for open-domain question answering
- id: ij21 · type: read · creator: Vladimir Karpukhin, Barlas Oğuz, Sewon Min and colleagues · year: 2020 · length: about 2 hours
- access: free | free online (arXiv)
- link: https://arxiv.org/abs/2004.04906

### Introduction
Shows that two neural encoders, one for questions and one for passages, can find answers better than keyword search.

### Quiz
**Multiple choice.** How many neural encoders does dense passage retrieval use?
- Two ✓
- One
- Ten

**Multiple choice.** What did dense retrieval beat in the paper?
- Keyword search ✓
- Human experts
- Nothing

**Multiple choice.** Who is the first author of the dense passage retrieval paper?
- Vladimir Karpukhin ✓
- Omar Khattab
- Patrick Lewis

**Multiple choice.** Which year was the dense passage retrieval paper published?
- 2020 ✓
- 2018
- 2009

## ColBERT: efficient and effective passage search via contextualized late interaction over BERT
- id: ij22 · type: read · creator: Omar Khattab and Matei Zaharia · year: 2020 · length: about 2 hours
- access: free | free online (arXiv)
- link: https://arxiv.org/abs/2004.12832

### Introduction
Keeps one vector per word and matches them late, giving near-neural accuracy at much lower cost.

### Quiz
**Multiple choice.** How many vectors per word does ColBERT keep?
- One per word ✓
- One per document only
- None

**Multiple choice.** When does ColBERT match query and document vectors?
- Late, after encoding each separately ✓
- Before reading
- Never

**Multiple choice.** Who wrote ColBERT with Omar Khattab?
- Matei Zaharia ✓
- Jon Kleinberg
- Hugo Zaragoza

**Multiple choice.** Which year was ColBERT published?
- 2020 ✓
- 2015
- 2023

## Retrieval-augmented generation for knowledge-intensive NLP tasks
- id: ij23 · type: read · creator: Patrick Lewis and colleagues · year: 2020 · length: about 2 hours
- access: free | free online (arXiv)
- link: https://arxiv.org/abs/2005.11401

### Introduction
Combines a retriever with a text generator, so the model looks up passages before writing an answer, an idea used by many AI assistants.

### Quiz
**Multiple choice.** What does a retrieval-augmented model do before writing an answer?
- Looks up passages ✓
- Asks a human
- Guesses at random

**Multiple choice.** Which two parts does Lewis's model combine?
- A retriever and a text generator ✓
- A camera and a printer
- A sorter and a printer

**Multiple choice.** Who is the first author of the retrieval-augmented generation paper?
- Patrick Lewis ✓
- Vladimir Karpukhin
- Christopher Burges

**Multiple choice.** Which year was the retrieval-augmented generation paper published?
- 2020 ✓
- 2017
- 2010

## Reading current research
- id: ij24 · type: read · creator: SIGIR proceedings, *Information Retrieval Journal* and arXiv cs.IR · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the test collection, the measures used and the baselines compared.

### Quiz
**Multiple choice.** What should you note about how a search paper was tested?
- The test collection, measures and baselines ✓
- Only the title
- Only the authors' countries

**Multiple choice.** Which conference named here is the main one for information retrieval?
- SIGIR ✓
- STOC
- NeurIPS only

**Multiple choice.** Which arXiv section covers information retrieval?
- cs.IR ✓
- cs.CC
- q-fin

**Multiple choice.** Why compare a new method with strong baselines?
- To show it is really better ✓
- To make the paper longer
- It is never needed

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare dense retrieval with BM25 on strengths and weaknesses.
2. Explain why retrieval helps AI assistants give grounded answers.
3. Summarise a recent retrieval paper for a software engineer.

---

# Final mastery check

Finishing all six stages makes you a capable student of information retrieval. To earn the **Ascent Mastery: Search engines and information retrieval** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build a search engine.** Index a collection, rank with BM25 and evaluate on a public test set.
3. **Neural comparison.** Compare a keyword ranker with a neural retriever and report the results.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a search engine know which page is best?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Natural language processing | Stage 6 | The Natural language processing path | Free + paid |
| Machine learning | Stage 5 | The Machine learning path | Free + paid |
| Databases | Stage 4 | The Databases path | Free + paid |

# Bridges to other subjects

- **Libraries:** catalogues and indexing.
- **Linguistics:** words and meaning.
- **Statistics:** probability of relevance.
- **Law:** search and discovery.
- **Media studies:** the politics of search.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by information retrieval researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
