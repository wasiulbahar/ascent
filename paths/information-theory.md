---
path: Information theory
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Information theory

The mathematics of information: measuring it with entropy, squeezing it with compression, protecting it with error-correcting codes, sending it through noisy channels, and its links to physics and machine learning. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free textbook with recorded lectures, a free online course and the original papers cover the core. You need basic probability and logarithms, and some programming helps. A laptop with free software is all you need.

# About information theory

Information theory measures how much information a message carries and sets hard limits on how far data can be compressed and how fast it can be sent reliably over a noisy channel. It underlies phones, the internet, storage and streaming.

This path starts with the story of Claude Shannon and a gentle course, learns entropy and its meaning, studies compression from Huffman codes to JPEG, follows error-correcting codes from Hamming to 5G, connects information to signals and physics, and ends with its role in machine learning and current research.

**Trivia**
- Shannon estimated that English text carries only about one bit of information per letter, because so much of it is predictable.
- Every QR code and CD uses Reed–Solomon codes, so it still works when part of it is scratched or covered.
- Turbo codes, announced in 1993, came so close to Shannon's limit that many experts at first did not believe the results.
- The Hutter Prize pays for each new record in compressing a fixed slice of Wikipedia, on the idea that compression is a test of understanding.

### Timeline
- **1928 · Harry Nyquist and Ralph Hartley** publish early measures of telegraph speed and information.
- **1948 · Claude Shannon** publishes a mathematical theory of communication.
- **1950 · Richard Hamming** invents error-correcting codes.
- **1952 · David Huffman** invents optimal prefix codes as a student.
- **1957 · Edwin Jaynes** links information theory to statistical mechanics.
- **1962 · Robert Gallager** describes low-density parity-check codes.
- **1977 · Ziv and Lempel** publish a universal compression algorithm.
- **1992 · JPEG** becomes the standard for compressing photographs.
- **1993 · Berrou, Glavieux and Thitimajshima** announce turbo codes.
- **2009 · Erdal Arıkan** introduces polar codes, later used in 5G.

# What you will be able to do

At the end of this path you will know information theory the way a strong undergraduate course expects. You will be able to:

- **Measure information:** entropy, mutual information and relative entropy.
- **Compress data:** Huffman, arithmetic and dictionary coding, and their limits.
- **Correct errors:** linear, LDPC, turbo and polar codes.
- **Reason about channels:** capacity, noise, sampling and bandwidth.
- **Connect the ideas:** physics, statistics and machine learning.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Information theorists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What is a bit?
gate: Score 70% or more across this stage's quizzes.
covers: information-theory, communication-theory

Begin with a history of information, a biography of Shannon, a gentle video course and a full set of Cambridge lectures.

## The Information: A History, a Theory, a Flood
- id: iy1 · type: read · creator: James Gleick · year: 2011 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A history running from African talking drums and the telegraph to Shannon, genetics and the internet.

### Quiz
**Multiple choice.** Which drums does Gleick's history begin with?
- African talking drums ✓
- Military snare drums
- Steel drums

**Multiple choice.** Whose theory is at the centre of the book?
- Claude Shannon's ✓
- Isaac Newton's
- Charles Darwin's

**Multiple choice.** Which modern network does it reach?
- The internet ✓
- The canal system
- The Roman roads

**Multiple choice.** Who wrote “The Information”?
- James Gleick ✓
- David MacKay
- Jimmy Soni

## A Mind at Play
- id: iy2 · type: read · creator: Jimmy Soni and Rob Goodman · year: 2017 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A biography of Claude Shannon, the playful juggler and unicyclist who founded information theory.

### Quiz
**Multiple choice.** Whose life does “A Mind at Play” tell?
- Claude Shannon's ✓
- Alan Turing's
- Richard Hamming's

**Multiple choice.** Which hobby was Shannon known for?
- Juggling and riding a unicycle ✓
- Opera singing
- Mountain climbing

**Multiple choice.** Which field did he found?
- Information theory ✓
- Genetics
- Economics

**Multiple choice.** Which year goes with “A Mind at Play”?
- 2017 ✓
- 2011
- 1948

## Journey into information theory
- id: iy3 · type: course · creator: Khan Academy · length: about 3 hours
- access: free | free online

### Introduction
Short animated videos from ancient signal fires and the alphabet to the bit, entropy and Markov chains.

### Quiz
**Multiple choice.** Where does the Khan Academy series begin?
- Ancient communication such as signal fires ✓
- Quantum computers
- Smartphones

**Multiple choice.** Which unit of information does it introduce?
- The bit ✓
- The metre
- The volt

**Multiple choice.** What format are the lessons?
- Short animated videos ✓
- Long textbooks
- Live concerts

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for schools

## Information Theory, Pattern Recognition and Neural Networks
- id: iy4 · type: course · creator: David MacKay, University of Cambridge · year: 2012 · length: about 25 hours
- access: free | free online
- link: https://videolectures.net/events/course_information_theory_pattern_recognition

### Introduction
Recorded lectures linking compression, noisy channels and inference, taught with humour and many puzzles.

### Quiz
**Multiple choice.** Which university recorded MacKay's lectures?
- Cambridge ✓
- MIT
- Tokyo

**Multiple choice.** Which topics do the lectures link?
- Compression, noisy channels and inference ✓
- Cooking and gardening
- Law and politics

**Multiple choice.** Who gave the lectures?
- David MacKay ✓
- Thomas Cover
- James Gleick

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for students

---

# Stage 2: Measuring Information
level: Explorer
intent: Entropy and surprise.
gate: Score 70% or more across this stage's quizzes.
covers: information-theory, probability-theory

This stage covers an early measure of information, Shannon's experiment on English, the standard textbook and MacKay's free book.

## Transmission of Information
- id: iy5 · type: read · creator: Ralph Hartley · year: 1928 · length: about 2 hours
- access: free | free online
- link: https://archive.org/details/bstj7-3-535

### Introduction
Hartley measured information by the logarithm of the number of possible messages, an early step toward Shannon.

### Quiz
**Multiple choice.** How did Hartley measure information?
- By the logarithm of the number of possible messages ✓
- By the length of the wire
- By the loudness

**Multiple choice.** Whose work did this lead toward?
- Shannon's ✓
- Newton's
- Einstein's

**Multiple choice.** What field was Hartley working in?
- Telegraph and telephone engineering ✓
- Botany
- Banking

**Multiple choice.** Which year goes with “Transmission of Information”?
- 1928 ✓
- 1948
- 1962

## Prediction and Entropy of Printed English
- id: iy6 · type: read · creator: Claude Shannon · year: 1951 · length: about 2 hours
- access: free | free online

### Introduction
Shannon had people guess the next letter of English text to estimate how much information each letter really carries.

### Quiz
**Multiple choice.** What did people do in Shannon's English experiment?
- Guess the next letter ✓
- Translate poems
- Type quickly

**Multiple choice.** About how many bits per letter did he estimate?
- About one ✓
- About twenty
- Exactly eight

**Multiple choice.** Why is English compressible?
- Much of it is predictable ✓
- It has 26 letters
- It is old

**Multiple choice.** Which year goes with “Prediction and Entropy of Printed English”?
- 1951 ✓
- 1928
- 1977

## Elements of Information Theory
- id: iy7 · type: read · creator: Thomas Cover and Joy Thomas · year: 1991 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard textbook on entropy, mutual information, source coding, channel capacity and their uses.

### Quiz
**Multiple choice.** What kind of book is Cover and Thomas?
- The standard textbook ✓
- A novel
- A biography

**Multiple choice.** What does mutual information measure?
- Shared information between two variables ✓
- Distance in metres
- Price

**Multiple choice.** What does channel capacity set?
- The highest reliable sending rate ✓
- The cable length
- The screen size

**Multiple choice.** Who wrote “Elements of Information Theory”?
- Cover and Thomas ✓
- Soni and Goodman
- Ziv and Lempel

## Information Theory, Inference, and Learning Algorithms
- id: iy8 · type: read · creator: David MacKay · year: 2003 · length: about 50 hours
- access: free-and-paid | a free online edition is available
- link: https://www.inference.org.uk/mackay/itila/

### Introduction
A free textbook that teaches information theory alongside Bayesian inference and neural networks, with many exercises.

### Quiz
**Multiple choice.** Which other subject does MacKay's book teach alongside information theory?
- Bayesian inference ✓
- Cooking
- History

**Multiple choice.** What does the book include many of?
- Exercises ✓
- Recipes
- Maps

**Multiple choice.** Is there a free online edition?
- Yes ✓
- No
- Only in print

**Multiple choice.** Which year goes with MacKay's textbook?
- 2003 ✓
- 1991
- 2017

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Calculate the entropy of a biased coin and a fair die.
2. Explain why a predictable source can be compressed.
3. Explain mutual information with an everyday example.

---

# Stage 3: Compression
level: Reader
intent: Saying more with fewer bits.
gate: Score 70% or more across this stage's quizzes.
covers: information-theory, coding-theory

This stage covers Huffman codes, the Lempel–Ziv algorithm behind ZIP files, arithmetic coding and the JPEG standard.

## A Method for the Construction of Minimum-Redundancy Codes
- id: iy9 · type: read · creator: David Huffman · year: 1952 · length: about 2 hours
- access: free | free online

### Introduction
Huffman, then a student, found how to build the shortest prefix code by repeatedly merging the two least likely symbols.

### Quiz
**Multiple choice.** What does Huffman's method repeatedly merge?
- The two least likely symbols ✓
- The two longest words
- Every pair of letters

**Multiple choice.** What was Huffman at the time?
- A student ✓
- A president
- A judge

**Multiple choice.** What kind of code does it produce?
- A prefix code ✓
- A secret cipher
- A barcode

**Multiple choice.** Which year goes with Huffman's paper?
- 1952 ✓
- 1977
- 1928

## A Universal Algorithm for Sequential Data Compression
- id: iy10 · type: read · creator: Jacob Ziv and Abraham Lempel · year: 1977 · length: about 3 hours
- access: free | free online

### Introduction
Ziv and Lempel replaced repeated text with pointers to earlier copies, the idea behind ZIP, PNG and gzip.

### Quiz
**Multiple choice.** What do Ziv and Lempel replace repeated text with?
- Pointers to earlier copies ✓
- Blank space
- Random letters

**Multiple choice.** Which file format uses the idea?
- ZIP ✓
- MP3 only
- PDF only

**Multiple choice.** Why is it called universal?
- It works without knowing the source's statistics ✓
- It works on every planet
- It is free

**Multiple choice.** Which year goes with the Lempel–Ziv paper?
- 1977 ✓
- 1952
- 1993

## Arithmetic Coding for Data Compression
- id: iy11 · type: read · creator: Ian Witten, Radford Neal and John Cleary · year: 1987 · length: about 3 hours
- access: free | free online

### Introduction
Arithmetic coding turns a whole message into one number in an interval, getting closer to the entropy limit than Huffman codes.

### Quiz
**Multiple choice.** What does arithmetic coding turn a message into?
- One number in an interval ✓
- A picture
- A list of words

**Multiple choice.** Why can it beat Huffman coding?
- It gets closer to the entropy limit ✓
- It is older
- It ignores probability

**Multiple choice.** Who are the authors?
- Witten, Neal and Cleary ✓
- Ziv and Lempel
- Cover and Thomas

**Multiple choice.** Which year goes with the arithmetic coding paper?
- 1987 ✓
- 1952
- 2009

## The JPEG Still Picture Compression Standard
- id: iy12 · type: read · creator: Gregory Wallace · year: 1991 · length: about 3 hours
- access: free | free online

### Introduction
A clear account of JPEG: a cosine transform, throwing away detail the eye barely sees, then lossless coding.

### Quiz
**Multiple choice.** What does JPEG throw away?
- Detail the eye barely sees ✓
- Every colour
- The whole image

**Multiple choice.** Which transform does JPEG use?
- A cosine transform ✓
- A Laplace transform only
- No transform

**Multiple choice.** Is JPEG lossy or lossless?
- Lossy ✓
- Lossless
- Neither

**Multiple choice.** Who wrote the JPEG overview?
- Gregory Wallace ✓
- David Huffman
- Ralph Hartley

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a Huffman code for a short sentence by hand.
2. Explain the difference between lossless and lossy compression.
3. Compress a file with ZIP and explain why some files shrink more than others.

---

# Stage 4: Correcting Errors
level: Connoisseur
intent: Reliable messages over noisy channels.
gate: Score 70% or more across this stage's quizzes.
covers: coding-theory, telecommunications-engineering

This stage covers Hamming codes, low-density parity-check codes, turbo codes and polar codes in 5G.

## Error Detecting and Error Correcting Codes
- id: iy13 · type: read · creator: Richard Hamming · year: 1950 · length: about 2 hours
- access: free | free online

### Introduction
Frustrated by weekend computer jobs failing on single errors, Hamming designed codes that find and fix them automatically.

### Quiz
**Multiple choice.** What frustrated Hamming into inventing his codes?
- Weekend computer jobs failing on errors ✓
- Slow trains
- Bad weather

**Multiple choice.** What can a Hamming code do with a single error?
- Find and fix it ✓
- Only ignore it
- Make it worse

**Multiple choice.** What are extra check bits called?
- Parity bits ✓
- Data bytes
- Pixels

**Multiple choice.** Which year goes with Hamming's paper?
- 1950 ✓
- 1962
- 1993

## Low-Density Parity-Check Codes
- id: iy14 · type: read · creator: Robert Gallager · year: 1962 · length: about 4 hours
- access: free | free online

### Introduction
Gallager's sparse codes were forgotten for decades, then rediscovered and now used in Wi-Fi, satellite TV and 5G.

### Quiz
**Multiple choice.** What happened to Gallager's codes after 1962?
- They were forgotten, then rediscovered ✓
- They were banned
- They were used at once everywhere

**Multiple choice.** Where are LDPC codes used today?
- Wi-Fi and 5G ✓
- Only in museums
- Nowhere

**Multiple choice.** What does low density mean here?
- Few connections in the check matrix ✓
- Light weight
- Low price

**Multiple choice.** Who invented LDPC codes?
- Robert Gallager ✓
- Erdal Arıkan
- Richard Hamming

## Near Shannon Limit Error-Correcting Coding and Decoding: Turbo-Codes
- id: iy15 · type: read · creator: Claude Berrou, Alain Glavieux and Punya Thitimajshima · year: 1993 · length: about 3 hours
- access: free | free online

### Introduction
Two simple codes decoded together, passing guesses back and forth, came within a fraction of a decibel of Shannon's limit.

### Quiz
**Multiple choice.** How are turbo codes decoded?
- Two decoders pass guesses back and forth ✓
- By hand
- By guessing once

**Multiple choice.** How close did they get to Shannon's limit?
- Within a fraction of a decibel ✓
- Nowhere near
- They broke it

**Multiple choice.** How did experts first react?
- Many did not believe it ✓
- They ignored it
- They banned it

**Multiple choice.** Which year goes with turbo codes?
- 1993 ✓
- 1962
- 2009

## Channel Polarization
- id: iy16 · type: read · creator: Erdal Arıkan · year: 2009 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/0807.3917

### Introduction
Arıkan's polar codes were the first proven to reach channel capacity with practical decoding, and were adopted for 5G.

### Quiz
**Multiple choice.** What were polar codes the first to do?
- Provably reach capacity with practical decoding ✓
- Encrypt messages
- Store images

**Multiple choice.** Which mobile standard adopted polar codes?
- 5G ✓
- 1G
- Morse code

**Multiple choice.** What does polarization split channels into?
- Very good and very bad ones ✓
- Red and blue
- Old and new

**Multiple choice.** Who invented polar codes?
- Erdal Arıkan ✓
- Robert Gallager
- Claude Berrou

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Encode and correct a single error with a Hamming (7,4) code.
2. Explain why adding redundancy makes communication more reliable.
3. Compare turbo, LDPC and polar codes in a short table.

---

# Stage 5: Signals and Physics
level: Specialist
intent: Information in the real world.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, statistical-mechanics

This stage covers Nyquist's limit, Shannon's capacity formula, information in statistical mechanics and Kolmogorov complexity.

## Certain Topics in Telegraph Transmission Theory
- id: iy17 · type: read · creator: Harry Nyquist · year: 1928 · length: about 3 hours
- access: free | free online
- link: https://monoskop.org/images/2/2e/Nyquist_Harry_1928_Certain_Topics_in_Telegraph_Transmission_Theory.pdf

### Introduction
Nyquist showed how many independent pulses a channel of given bandwidth can carry, a root of the sampling theorem.

### Quiz
**Multiple choice.** What did Nyquist link to the number of pulses a channel can carry?
- Bandwidth ✓
- Cable colour
- Temperature

**Multiple choice.** Which theorem does this help lead to?
- The sampling theorem ✓
- Pythagoras' theorem
- Fermat's last theorem

**Multiple choice.** Which technology was he studying?
- The telegraph ✓
- The jet engine
- The microwave oven

**Multiple choice.** Which year goes with Nyquist's telegraph paper?
- 1928 ✓
- 1949
- 1957

## Communication in the Presence of Noise
- id: iy18 · type: read · creator: Claude Shannon · year: 1949 · length: about 3 hours
- access: free | free online

### Introduction
Shannon proved the sampling theorem and gave the formula for the capacity of a channel with bandwidth limits and noise.

### Quiz
**Multiple choice.** Which formula did Shannon give in this 1949 paper?
- Capacity of a noisy band-limited channel ✓
- E = mc²
- The quadratic formula

**Multiple choice.** Which theorem does the paper prove?
- The sampling theorem ✓
- The four colour theorem
- Bayes' theorem

**Multiple choice.** What limits capacity besides bandwidth?
- Noise ✓
- Colour
- Weight

**Multiple choice.** Which year goes with “Communication in the Presence of Noise”?
- 1949 ✓
- 1928
- 1951

## Information Theory and Statistical Mechanics
- id: iy19 · type: read · creator: Edwin Jaynes · year: 1957 · length: about 4 hours
- access: free | free online

### Introduction
Jaynes showed that statistical mechanics follows from choosing the probability distribution with maximum entropy given what is known.

### Quiz
**Multiple choice.** Which principle did Jaynes use for statistical mechanics?
- Maximum entropy ✓
- Minimum cost
- Maximum speed

**Multiple choice.** Which field did he connect to information theory?
- Statistical mechanics ✓
- Botany
- Linguistics

**Multiple choice.** What does the method use as input?
- What is known about the system ✓
- A random guess
- Nothing

**Multiple choice.** Which year goes with Jaynes's paper?
- 1957 ✓
- 1949
- 1987

## An Introduction to Kolmogorov Complexity and Its Applications
- id: iy20 · type: read · creator: Ming Li and Paul Vitányi · year: 1993 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
The information in a single string measured by the length of the shortest program that prints it.

### Quiz
**Multiple choice.** How does Kolmogorov complexity measure a string?
- By the shortest program that prints it ✓
- By its length in pages
- By its colour

**Multiple choice.** What is a random string in this theory?
- One with no shorter description ✓
- One with many vowels
- One with numbers

**Multiple choice.** Can Kolmogorov complexity always be computed?
- No ✓
- Yes
- Only on Sundays

**Multiple choice.** Who wrote the standard book?
- Li and Vitányi ✓
- Cover and Thomas
- Ziv and Lempel

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain aliasing and why audio is sampled at 44.1 kHz.
2. Use Shannon's capacity formula on a real Wi-Fi channel.
3. Explain why a random string cannot be compressed.

---

# Stage 6: Information and Learning
level: Expert
intent: New frontiers.
gate: Score 70% or more across this stage's quizzes.
covers: information-theory, machine-learning

The final stage covers large language models as compressors, the information bottleneck, a prize for compressing Wikipedia and current research.

## Language Modeling Is Compression
- id: iy21 · type: read · creator: Grégoire Delétang and colleagues · year: 2024 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2309.10668

### Introduction
This paper shows that a good predictor is a good compressor, and that large language models compress images and audio surprisingly well.

### Quiz
**Multiple choice.** What does the paper show a good predictor is?
- A good compressor ✓
- A good encryptor
- A slow computer

**Multiple choice.** Which models are tested as compressors?
- Large language models ✓
- Weather models
- Toy trains

**Multiple choice.** Which other data do they compress well?
- Images and audio ✓
- Only English
- Nothing

**Multiple choice.** Which year goes with “Language Modeling Is Compression”?
- 2024 ✓
- 2015
- 1993

## Deep Learning and the Information Bottleneck Principle
- id: iy22 · type: read · creator: Naftali Tishby and Noga Zaslavsky · year: 2015 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1503.02406

### Introduction
A proposal that neural networks learn by keeping information relevant to the answer and squeezing out the rest, still debated.

### Quiz
**Multiple choice.** What does the bottleneck idea say networks keep?
- Information relevant to the answer ✓
- Everything
- Nothing

**Multiple choice.** What do they squeeze out?
- Irrelevant information ✓
- The answer
- The labels

**Multiple choice.** Is the idea settled?
- No, it is still debated ✓
- Yes, completely
- It was disproved in 1950

**Multiple choice.** Who proposed it for deep learning?
- Tishby and Zaslavsky ✓
- Li and Vitányi
- Witten and Neal

## The Hutter Prize
- id: iy23 · type: read · creator: Marcus Hutter and the prize website · year: 2006 · length: about 1 hour
- access: free | free online
- link: https://www.hutter1.net/prize/index.htm

### Introduction
A cash prize for each new record in compressing a fixed slice of Wikipedia, on the idea that compression measures intelligence.

### Quiz
**Multiple choice.** What must Hutter Prize entrants compress?
- A fixed slice of Wikipedia ✓
- A film
- Their own photos

**Multiple choice.** What idea lies behind the prize?
- Compression measures intelligence ✓
- Bigger files are better
- Speed is all that matters

**Multiple choice.** Who funds the prize?
- Marcus Hutter ✓
- Claude Shannon
- James Gleick

**Multiple choice.** Which year goes with the Hutter Prize?
- 2006 ✓
- 1977
- 2024

## Reading current research
- id: iy24 · type: read · creator: IEEE Transactions on Information Theory and ISIT proceedings · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the model, the bound proved and whether it is tight.

### Quiz
**Multiple choice.** Which journal is a main home for information theory research?
- IEEE Transactions on Information Theory ✓
- Vogue
- The Lancet

**Multiple choice.** What should you note in a theory paper?
- The bound proved and whether it is tight ✓
- The font
- The author's age

**Multiple choice.** Do many papers have free preprints?
- Yes ✓
- No
- None at all

**Multiple choice.** What is ISIT?
- A major information theory conference ✓
- A football club
- A phone brand

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why prediction and compression are the same problem.
2. Describe a use of mutual information in machine learning.
3. Summarise a recent information theory paper for an engineer.

---

# Final mastery check

Finishing all six stages makes you a capable student of information theory. To earn the **Ascent Mastery: Information theory** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build a compressor.** Write a Huffman or arithmetic coder and compare it with the entropy of your data.
3. **Noisy channel.** Simulate a noisy channel and measure how an error-correcting code improves it.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't you zip a zip file smaller?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Probability | Stage 2 | The Probability path | Free + paid |
| Cryptography | Stage 4 | The Cryptography path | Free + paid |
| Machine learning | Stage 6 | The Machine learning path | Free + paid |

# Bridges to other subjects

- **Telecommunications:** capacity.
- **Physics:** entropy.
- **Biology:** the genetic code.
- **Linguistics:** predictability.
- **Machine learning:** compression.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by information theorists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
