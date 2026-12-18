---
path: Natural Language Processing
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Natural Language Processing

How computers work with human language: from early chatbots and word counts to word vectors, transformers and large language models, plus how to evaluate them, serve many languages fairly, and align them with what people want. About 150 to 200 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, books, libraries and the original papers cover the core. You need Python and basic probability; linear algebra helps from Stage 3. You will build and test small models yourself.

# About natural language processing

Natural language processing (NLP) builds systems that read, write, translate, summarise and answer questions in human languages.

This path starts with chatbots and hands-on tools, learns to process text with counts and tokens, studies word vectors and their biases, explores sequence models and transformers, examines evaluation and the world's many languages, and ends with aligning large language models and current research.

**Trivia**
- In 1966 people confided in ELIZA, a simple pattern-matching program, to its creator's dismay.
- In most languages a word's frequency is roughly inversely proportional to its rank, a pattern called Zipf's law.
- Word vectors trained on news text learned stereotypes, such as linking “programmer” more with men.
- Most of the world's roughly 7,000 languages have almost no text online to train models on.

### Timeline
- **1949 · George Kingsley Zipf** publishes his law of word frequencies.
- **1966 · Joseph Weizenbaum** describes ELIZA.
- **1997 · Hochreiter and Schmidhuber** introduce the LSTM network.
- **2002 · BLEU** becomes a standard automatic score for translation.
- **2013 · Word2vec** makes word vectors fast and popular.
- **2014 · Sequence-to-sequence models** learn translation end to end.
- **2018 · BERT** sets new records across language tasks.
- **2019 · Masakhane** forms to build NLP for African languages.
- **2020 · GPT-3** shows few-shot learning from prompts.
- **2022 · Instruction tuning with human feedback** makes models follow instructions.

# What you will be able to do

At the end of this path you will know NLP the way a strong undergraduate course expects. You will be able to:

- **Process text:** tokenisation, counts, tf-idf and subwords.
- **Explain representations:** word vectors, contextual embeddings and their biases.
- **Explain sequence models:** RNNs, attention and transformers.
- **Evaluate systems:** metrics, benchmarks and their limits, across languages.
- **Discuss large language models:** pretraining, alignment, hallucination and responsible data.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. NLP researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Machines and language.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, artificial-intelligence

Begin with a funny book on AI's quirks, the first chatbot, a free hands-on book and a free course on modern models.

## You Look Like a Thing and I Love You
- id: nl1 · type: read · creator: Janelle Shane · year: 2019 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
A funny, clear tour of how AI learns from data and why it fails in strange ways, including with language.

### Quiz
**Multiple choice.** What does the book explain?
- How AI learns and fails ✓
- How to bake
- Nothing

**Multiple choice.** What is its tone?
- Funny ✓
- Gloomy
- Silent

**Multiple choice.** Who wrote it?
- Janelle Shane ✓
- Joseph Weizenbaum
- Steven Bird

**Multiple choice.** When was it published?
- 2019 ✓
- 1966
- 2009

## ELIZA
- id: nl2 · type: read · creator: Joseph Weizenbaum · year: 1966 · length: about 2 hours
- access: free | free online

### Introduction
A program that mimicked a therapist with simple patterns; people's trust in it alarmed its creator.

### Quiz
**Multiple choice.** How did ELIZA work?
- Simple patterns ✓
- Deep learning
- Magic

**Multiple choice.** Which role did it mimic?
- A therapist ✓
- A pilot
- A chef

**Multiple choice.** What alarmed its creator?
- People's trust in it ✓
- Its speed
- Nothing

**Multiple choice.** Who created it?
- Joseph Weizenbaum ✓
- Janelle Shane
- George Zipf

## Natural Language Processing with Python
- id: nl3 · type: read · creator: Steven Bird, Ewan Klein and Edward Loper · year: 2009 · length: about 25 hours
- access: free | free online
- link: https://www.nltk.org/book/

### Introduction
The free NLTK book: tokenising, tagging, parsing and classifying text with Python.

### Quiz
**Multiple choice.** Which library does the book use?
- NLTK ✓
- Excel
- None

**Multiple choice.** Which task is covered?
- Tagging ✓
- Baking
- Nothing

**Multiple choice.** Who is the lead author?
- Steven Bird ✓
- Joseph Weizenbaum
- Janelle Shane

**Multiple choice.** Is it free online?
- Yes ✓
- No
- Only in print

## LLM Course
- id: nl4 · type: course · creator: Hugging Face · length: about 20 hours
- access: free | free online
- link: https://huggingface.co/learn/llm-course/chapter1/1

### Introduction
A free course on using, fine-tuning and sharing transformer models with open-source tools.

### Quiz
**Multiple choice.** What does the course teach?
- Using and fine-tuning transformer models ✓
- Woodwork
- Nothing

**Multiple choice.** What kind of tools does it use?
- Open-source tools ✓
- Typewriters
- None

**Multiple choice.** Who makes it?
- Hugging Face ✓
- A bank
- A tabloid

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for companies

---

# Stage 2: Text as Data
level: Explorer
intent: Counting words.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, information-retrieval

This stage covers word frequency, a free book on search, splitting words into pieces, and a famous lecture course.

## Zipf's law
- id: nl5 · type: read · creator: Free explainers and corpus tools · year: 1949 · length: about 2 hours
- access: free | free online

### Introduction
A word's frequency falls roughly in proportion to its rank, so a few words are very common and most are rare.

### Quiz
**Multiple choice.** How does frequency relate to rank?
- It falls roughly in proportion ✓
- It rises
- No relation

**Multiple choice.** What follows for most words?
- They are rare ✓
- They are common
- Nothing

**Multiple choice.** Who described the law?
- George Kingsley Zipf ✓
- Joseph Weizenbaum
- Christopher Manning

**Multiple choice.** Are the explainers free?
- Yes ✓
- No
- Only for linguists

## Introduction to Information Retrieval
- id: nl6 · type: read · creator: Christopher Manning, Prabhakar Raghavan and Hinrich Schütze · year: 2008 · length: about 30 hours
- access: free | free online

### Introduction
A free book on search: indexes, tf-idf weighting, ranking and evaluation of search results.

### Quiz
**Multiple choice.** What is the book about?
- Search ✓
- Cooking
- Nothing

**Multiple choice.** Which weighting does it explain?
- tf-idf ✓
- Body weight
- None

**Multiple choice.** Who led “Introduction to Information Retrieval”?
- Christopher Manning ✓
- Steven Bird
- Rico Sennrich

**Multiple choice.** Is “Introduction to Information Retrieval” free?
- Yes ✓
- No
- Only in print

## Subword units for rare words
- id: nl7 · type: read · creator: Rico Sennrich, Barry Haddow and Alexandra Birch · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1508.07909

### Introduction
Byte-pair encoding splits words into frequent pieces, letting models handle rare and new words.

### Quiz
**Multiple choice.** What does byte-pair encoding split?
- Words into frequent pieces ✓
- Sentences into books
- Nothing

**Multiple choice.** What can models then handle?
- Rare and new words ✓
- Only common words
- Nothing

**Multiple choice.** Who wrote the paper?
- Sennrich, Haddow and Birch ✓
- Bird, Klein and Loper
- Manning and Schütze

**Multiple choice.** When was “Subword units for rare words” published?
- 2016 ✓
- 2008
- 1949

## CS224N: Natural Language Processing with Deep Learning
- id: nl8 · type: watch · creator: Stanford University · length: about 30 hours
- access: free | free online
- link: https://web.stanford.edu/class/cs224n/index.html

### Introduction
Free lectures covering word vectors, neural networks, attention, transformers and large language models.

### Quiz
**Multiple choice.** Which topic do the lectures cover?
- Word vectors ✓
- Pottery
- Nothing

**Multiple choice.** Which university offers them?
- Stanford ✓
- Oxford
- None

**Multiple choice.** What kind of learning do they focus on?
- Deep learning ✓
- Rote memorising
- None

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for students

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Plot word frequencies for a book and check Zipf's law.
2. Build a tiny search engine with tf-idf.
3. Train a subword tokeniser and inspect its pieces.

---

# Stage 3: Words as Vectors
level: Reader
intent: Meaning from context.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, machine-learning

This stage covers word2vec, GloVe, bias in word vectors and contextual embeddings.

## Efficient estimation of word representations
- id: nl9 · type: read · creator: Tomas Mikolov and colleagues · year: 2013 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1301.3781

### Introduction
Word2vec learns vectors by predicting nearby words, so similar words end up close together.

### Quiz
**Multiple choice.** How does word2vec learn?
- By predicting nearby words ✓
- By reading dictionaries
- Randomly

**Multiple choice.** Where do similar words end up?
- Close together ✓
- Far apart
- Nowhere

**Multiple choice.** Who led the work?
- Tomas Mikolov ✓
- Jeffrey Pennington
- Jacob Devlin

**Multiple choice.** When was “Efficient estimation of word representations” published?
- 2013 ✓
- 2016
- 1997

## GloVe
- id: nl10 · type: read · creator: Jeffrey Pennington, Richard Socher and Christopher Manning · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://aclanthology.org/D14-1162/

### Introduction
Word vectors learned from global counts of how often words appear together.

### Quiz
**Multiple choice.** What does GloVe learn from?
- Global co-occurrence counts ✓
- Pictures
- Nothing

**Multiple choice.** What does it produce?
- Word vectors ✓
- Songs
- Nothing

**Multiple choice.** Who wrote “GloVe”?
- Pennington, Socher and Manning ✓
- Mikolov and colleagues
- Sennrich and Birch

**Multiple choice.** When was “GloVe” published?
- 2014 ✓
- 2013
- 2018

## Man is to computer programmer as woman is to homemaker?
- id: nl11 · type: read · creator: Tolga Bolukbasi and colleagues · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1607.06520

### Introduction
Word vectors absorbed gender stereotypes from text; the authors proposed ways to reduce them.

### Quiz
**Multiple choice.** What did word vectors absorb?
- Gender stereotypes ✓
- Spelling rules
- Nothing

**Multiple choice.** What did the authors propose?
- Ways to reduce bias ✓
- More bias
- Nothing

**Multiple choice.** Who led “Man is to computer programmer as woman is to homemaker?”?
- Tolga Bolukbasi ✓
- Tomas Mikolov
- Janelle Shane

**Multiple choice.** When was “Man is to computer programmer as woman is to homemaker?” published?
- 2016 ✓
- 2014
- 2020

## BERT
- id: nl12 · type: read · creator: Jacob Devlin and colleagues · year: 2018 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1810.04805

### Introduction
A model pretrained by filling in hidden words, giving each word a vector that depends on its sentence.

### Quiz
**Multiple choice.** How was BERT pretrained?
- By filling in hidden words ✓
- By playing chess
- Not at all

**Multiple choice.** What does each word's vector depend on?
- Its sentence ✓
- Nothing
- The alphabet

**Multiple choice.** Who led “BERT”?
- Jacob Devlin ✓
- Tolga Bolukbasi
- Rico Sennrich

**Multiple choice.** When was “BERT” published?
- 2018 ✓
- 2013
- 2002

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explore word analogies with pretrained vectors.
2. Measure a bias in word vectors and try to reduce it.
3. Show how one word gets different BERT vectors in different sentences.

---

# Stage 4: Sequences and Transformers
level: Connoisseur
intent: Reading in order.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, deep-learning

This stage covers networks with memory, learning translation end to end, building a transformer and few-shot learning.

## Long short-term memory
- id: nl13 · type: read · creator: Sepp Hochreiter and Jürgen Schmidhuber, with free explainers · year: 1997 · length: about 3 hours
- access: free | free online

### Introduction
Gates let a recurrent network remember information over long sequences, fixing the vanishing gradient problem.

### Quiz
**Multiple choice.** What lets the network remember?
- Gates ✓
- Bigger screens
- Nothing

**Multiple choice.** Which problem did it fix?
- Vanishing gradients ✓
- Slow typing
- Nothing

**Multiple choice.** Who introduced it?
- Hochreiter and Schmidhuber ✓
- Devlin and colleagues
- Pennington and Manning

**Multiple choice.** When?
- 1997 ✓
- 2014
- 1966

## Sequence to sequence learning with neural networks
- id: nl14 · type: read · creator: Ilya Sutskever, Oriol Vinyals and Quoc Le · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1409.3215

### Introduction
One network reads a sentence and another writes its translation, learned end to end from examples.

### Quiz
**Multiple choice.** What does the second network write?
- The translation ✓
- A poem
- Nothing

**Multiple choice.** How is it learned?
- End to end from examples ✓
- From rules typed by hand
- Not at all

**Multiple choice.** Who wrote “Sequence to sequence learning with neural networks”?
- Sutskever, Vinyals and Le ✓
- Hochreiter and Schmidhuber
- Bird and Loper

**Multiple choice.** When was “Sequence to sequence learning with neural networks” published?
- 2014 ✓
- 1997
- 2020

## The Annotated Transformer
- id: nl15 · type: read · creator: Harvard NLP · year: 2018 · length: about 6 hours
- access: free | free online
- link: https://nlp.seas.harvard.edu/annotated-transformer/

### Introduction
The transformer paper rewritten as working code, line by line, so you can see how attention is computed.

### Quiz
**Multiple choice.** What is the paper rewritten as?
- Working code ✓
- A poem
- A film

**Multiple choice.** What can you see computed?
- Attention ✓
- Taxes
- Nothing

**Multiple choice.** Who published it?
- Harvard NLP ✓
- A bank
- A tabloid

**Multiple choice.** Is “The Annotated Transformer” free?
- Yes ✓
- No
- Only for students

## Language models are few-shot learners
- id: nl16 · type: read · creator: Tom Brown and colleagues · year: 2020 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/2005.14165

### Introduction
A very large language model could do new tasks from a few examples in its prompt, without retraining.

### Quiz
**Multiple choice.** What could the model do from a few examples?
- New tasks ✓
- Nothing
- Only spelling

**Multiple choice.** Was retraining needed?
- No ✓
- Yes
- Always

**Multiple choice.** Where were the examples given?
- In the prompt ✓
- In a separate file
- Nowhere

**Multiple choice.** When was “Language models are few-shot learners” published?
- 2020 ✓
- 2018
- 2014

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Train a small LSTM language model and sample from it.
2. Implement attention for a toy example by hand.
3. Test a model's few-shot ability on a new task.

---

# Stage 5: Evaluation and the World's Languages
level: Specialist
intent: Measuring and including.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, multilingualism-studies

This stage covers an automatic translation score, a benchmark suite, a community for African languages, and grammar shared across languages.

## BLEU
- id: nl17 · type: read · creator: Kishore Papineni and colleagues · year: 2002 · length: about 2 hours
- access: free | free online
- link: https://aclanthology.org/P02-1040/

### Introduction
An automatic score comparing machine translations with human ones by overlapping word sequences, cheap but limited.

### Quiz
**Multiple choice.** What does BLEU compare?
- Machine and human translations ✓
- Two films
- Nothing

**Multiple choice.** How does it compare them?
- Overlapping word sequences ✓
- Meaning directly
- By length only

**Multiple choice.** What is a limitation?
- It misses meaning and fluency ✓
- It is too expensive
- None

**Multiple choice.** Who led “BLEU”?
- Kishore Papineni ✓
- Tom Brown
- Ilya Sutskever

## GLUE benchmark
- id: nl18 · type: read · creator: Alex Wang and colleagues · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1804.07461

### Introduction
A set of language understanding tasks that models quickly surpassed, showing the limits of benchmarks.

### Quiz
**Multiple choice.** What is GLUE?
- A set of language understanding tasks ✓
- A type of paper
- A glue stick

**Multiple choice.** What happened to it?
- Models quickly surpassed it ✓
- Nobody used it
- Nothing

**Multiple choice.** What does this show?
- Limits of benchmarks ✓
- Benchmarks are perfect
- Nothing

**Multiple choice.** When was it released?
- 2018 ✓
- 2002
- 1997

## Masakhane
- id: nl19 · type: read · creator: Masakhane community · year: 2019 · length: about 3 hours
- access: free | free online

### Introduction
A grassroots community building datasets and models for African languages, by Africans.

### Quiz
**Multiple choice.** Which languages does Masakhane focus on?
- African languages ✓
- Only English
- None

**Multiple choice.** Who leads the work?
- Africans ✓
- One company
- Nobody

**Multiple choice.** What kind of community is it?
- Grassroots ✓
- Government
- None

**Multiple choice.** When did it form?
- 2019 ✓
- 2002
- 2013

## Universal Dependencies
- id: nl20 · type: read · creator: Universal Dependencies project · length: about 3 hours
- access: free | free online
- link: https://universaldependencies.org/

### Introduction
Consistent grammar annotation for over 100 languages, used to train and compare parsers.

### Quiz
**Multiple choice.** What does the project provide?
- Consistent grammar annotation ✓
- Recipes
- Nothing

**Multiple choice.** How many languages?
- Over 100 ✓
- One
- None

**Multiple choice.** What is it used for?
- Training and comparing parsers ✓
- Painting
- Nothing

**Multiple choice.** Is “Universal Dependencies” free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare BLEU with human ratings for a few translations.
2. Why do models perform worse on low-resource languages?
3. Design a fair benchmark for a language you know.

---

# Stage 6: Large Language Models and Research
level: Expert
intent: Alignment and responsibility.
gate: Score 70% or more across this stage's quizzes.
covers: natural-language-processing, artificial-intelligence

The final stage covers training models to follow instructions, documenting datasets, hallucination, and current research.

## Training language models to follow instructions with human feedback
- id: nl21 · type: read · creator: Long Ouyang and colleagues · year: 2022 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2203.02155

### Introduction
Fine-tuning with human preference rankings made a smaller model preferred over a much larger one.

### Quiz
**Multiple choice.** What was used to fine-tune?
- Human preference rankings ✓
- Random text
- Nothing

**Multiple choice.** Which model did people prefer?
- The smaller fine-tuned one ✓
- The larger untuned one
- Neither

**Multiple choice.** Who led “Training language models to follow instructions with human feedback”?
- Long Ouyang ✓
- Kishore Papineni
- Jacob Devlin

**Multiple choice.** When was “Training language models to follow instructions with human feedback” published?
- 2022 ✓
- 2020
- 2018

## Datasheets for Datasets
- id: nl22 · type: read · creator: Timnit Gebru and colleagues · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1803.09010

### Introduction
Every dataset should come with a sheet documenting its origins, contents, uses and limits.

### Quiz
**Multiple choice.** What should every dataset come with?
- A documentation sheet ✓
- A price tag
- Nothing

**Multiple choice.** What should the sheet document?
- Origins, contents, uses and limits ✓
- Only the size
- Nothing

**Multiple choice.** Who led “Datasheets for Datasets”?
- Timnit Gebru ✓
- Long Ouyang
- Tolga Bolukbasi

**Multiple choice.** When was it first posted?
- 2018 ✓
- 2022
- 2009

## Survey of hallucination in natural language generation
- id: nl23 · type: read · creator: Ziwei Ji and colleagues · year: 2023 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/2202.03629

### Introduction
Why models produce fluent but false statements, how to measure it, and ways to reduce it.

### Quiz
**Multiple choice.** What is hallucination?
- Fluent but false statements ✓
- Seeing colours
- Nothing

**Multiple choice.** What does the survey cover?
- Causes, measurement and fixes ✓
- Only history
- Nothing

**Multiple choice.** Who led the survey?
- Ziwei Ji ✓
- Timnit Gebru
- Tom Brown

**Multiple choice.** When was “Survey of hallucination in natural language generation” published?
- 2023 ✓
- 2018
- 2014

## Reading current research
- id: nl24 · type: read · creator: *Transactions of the ACL* and arXiv cs.CL · length: ongoing
- access: free | free online

### Introduction
Choose a question from this path and read a recent paper, noting its data, baselines and which languages it tested.

### Quiz
**Multiple choice.** What should you note in an NLP paper?
- Data, baselines and languages tested ✓
- Only the title
- Nothing

**Multiple choice.** Where are NLP preprints posted?
- arXiv cs.CL ✓
- A cookbook
- Nowhere

**Multiple choice.** Which journal is open access?
- *Transactions of the ACL* ✓
- *Vogue*
- None

**Multiple choice.** Is “Reading current research” free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Write a datasheet for a dataset you use.
2. Design a test that catches a model hallucinating.
3. Summarise a recent NLP paper for a general reader.

---

# Final mastery check

Finishing all six stages makes you a capable student of natural language processing. To earn the **Ascent Mastery: Natural Language Processing** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build project.** Build and evaluate an NLP system for a real task.
3. **Evaluation audit.** Test a model across languages or groups and report gaps.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a chatbot decide what word comes next?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Machine learning | Stage 3 | The Machine learning path | Free + paid |
| Linguistics | Stage 5 | The Linguistics path | Free + paid |
| Artificial intelligence | Stage 6 | The Artificial intelligence path | Free + paid |

# Bridges to other subjects

- **Linguistics:** grammar and meaning.
- **Statistics:** probability.
- **Ethics:** bias and responsibility.
- **Translation:** machine translation.
- **Psychology:** how people read.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by NLP researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
