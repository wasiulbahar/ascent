---
path: Generative AI
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Generative AI

How machines learn to make text, images, sound and more: from early sequence models, autoencoders and adversarial networks to large language models, diffusion models and agents, and the questions of safety, privacy and fairness they raise. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, free talks and many free landmark papers cover the core. You need school algebra and basic Python; some probability and calculus help in later stages. A laptop, free notebooks and free model tools are all you need.

# About generative AI

Generative AI is the part of machine learning that builds models able to produce new data, such as text, pictures, music and code, that resembles what they were trained on. Its tools are now used by hundreds of millions of people for writing, art, programming and study.

This path starts with friendly courses, talks and books, learns the early generative models, studies how large language models are built and scaled, explores diffusion models for images and sound, looks at how models are aligned, opened and turned into agents, and ends with risks to privacy and society and current research.

**Trivia**
- Claude Shannon generated English-like nonsense text in 1948 using only word frequencies.
- ChatGPT reached an estimated 100 million users about two months after its launch.
- Ian Goodfellow has said the idea for generative adversarial networks came to him during a conversation at a bar in Montreal.
- Stable Diffusion was trained on a subset of LAION-5B, a public collection of about 5.85 billion image–text pairs.

### Timeline
- **1948 · Claude Shannon** generates English-like text from letter and word statistics.
- **1966 · Joseph Weizenbaum** creates ELIZA, an early chatbot.
- **1997 · Sepp Hochreiter and Jürgen Schmidhuber** introduce the LSTM network.
- **2013 · Diederik Kingma and Max Welling** introduce the variational autoencoder.
- **2014 · Ian Goodfellow and colleagues** introduce generative adversarial networks.
- **2017 · Ashish Vaswani and colleagues** introduce the transformer.
- **2018 · OpenAI** releases its first GPT model.
- **2020 · Jonathan Ho and colleagues** revive diffusion models for images.
- **2022 · OpenAI** releases ChatGPT.
- **2024 · The European Union** adopts the AI Act, with rules for general-purpose AI models.

# What you will be able to do

At the end of this path you will understand generative AI the way a strong university course expects. You will be able to:

- **Explain the main model families:** autoregressive models, VAEs, GANs and diffusion models.
- **Describe large language models:** pre-training, scaling, prompting and fine-tuning.
- **Build small models:** train a tiny text or image generator and evaluate it.
- **Use generative AI well:** prompting, retrieval, agents and human oversight.
- **Weigh risks:** bias, privacy, misinformation, environmental cost and regulation.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Researchers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What generative AI is.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, artificial-intelligence-and-society

Begin with a free course for everyone, a free talk on how chatbots work, a book on working alongside AI and a sceptical guide to AI hype.

## Generative AI for Everyone
- id: qca1 · type: course · creator: Andrew Ng, DeepLearning.AI on Coursera · year: 2023 · length: about 6 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/generative-ai-for-everyone

### Introduction
A short, non-technical course on what generative AI can and cannot do, and how to use it at work and in projects.

### Quiz
**Multiple choice.** Whom is Andrew Ng's generative AI course written for?
- Everyone, without technical background ✓
- Only PhD students
- Only lawyers

**Multiple choice.** Which organisation made “Generative AI for Everyone”?
- DeepLearning.AI ✓
- Sony AI
- Meta

**Multiple choice.** What does Ng's course cover besides abilities?
- Limits of generative AI ✓
- Car repair
- Baking

**Multiple choice.** Which year goes with “Generative AI for Everyone”?
- 2023 ✓
- 2018
- 2021

## Intro to Large Language Models
- id: qca2 · type: watch · creator: Andrej Karpathy · year: 2023 · length: about 1 hour
- access: free | free online
- link: https://www.youtube.com/watch?v=zjkBMFhNj_g

### Introduction
A one-hour talk on how large language models are trained, why they work and where their security risks lie.

### Quiz
**Multiple choice.** How long is Karpathy's “Intro to Large Language Models” talk?
- About one hour ✓
- Ten hours
- Five minutes

**Multiple choice.** What two files does Karpathy say a model boils down to?
- Its parameters and the code to run them ✓
- A photo and a song
- A password and a key

**Multiple choice.** Which kind of risk does Karpathy's talk end with?
- Security risks ✓
- Weather risks
- Sports injuries

**Multiple choice.** Which year goes with Karpathy's talk?
- 2023 ✓
- 2015
- 2020

## Co-Intelligence
- id: qca3 · type: read · creator: Ethan Mollick · year: 2024 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
A business professor's practical book on working with AI as a co-worker, tutor and coach, with four rules for using it.

### Quiz
**Multiple choice.** How many rules for using AI does Mollick give?
- Four ✓
- Ten
- One

**Multiple choice.** What image does Mollick use for tasks AI does well or badly unpredictably?
- A jagged frontier ✓
- A smooth highway
- A brick wall

**Multiple choice.** Which role does Mollick suggest AI can play?
- A co-worker ✓
- A judge
- A parent

**Multiple choice.** Which year goes with “Co-Intelligence”?
- 2024 ✓
- 2021
- 2019

## AI Snake Oil
- id: qca4 · type: read · creator: Arvind Narayanan and Sayash Kapoor · year: 2024 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Two computer scientists separate what generative and predictive AI can really do from exaggerated claims.

### Quiz
**Multiple choice.** Which kind of AI do Narayanan and Kapoor say is most often snake oil?
- Predictive AI ✓
- Generative AI only
- Calculator software

**Multiple choice.** What do Narayanan and Kapoor want readers to spot?
- Exaggerated claims ✓
- Typos
- Cheap flights

**Multiple choice.** What are Narayanan and Kapoor by profession?
- Computer scientists ✓
- Chefs
- Pilots

**Multiple choice.** Which year goes with “AI Snake Oil”?
- 2024 ✓
- 2019
- 2016

---

# Stage 2: Early Generative Models
level: Explorer
intent: Sequences, autoencoders and adversaries.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, deep-learning

This stage covers recurrent networks that write and draw, the variational autoencoder, generative adversarial networks and a model of raw audio.

## Generating Sequences With Recurrent Neural Networks
- id: qca5 · type: read · creator: Alex Graves · year: 2013 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1308.0850

### Introduction
Graves trains LSTM networks to generate text and realistic handwriting one step at a time.

### Quiz
**Multiple choice.** What realistic output does Graves's network generate besides text?
- Handwriting ✓
- Video
- 3D models

**Multiple choice.** Which kind of recurrent network does Graves use?
- LSTM ✓
- Decision trees
- Spreadsheets

**Multiple choice.** How does Graves's model generate sequences?
- One step at a time ✓
- All at once
- By copying

**Multiple choice.** Which year goes with Graves's sequence generation paper?
- 2013 ✓
- 2017
- 2008

## Auto-Encoding Variational Bayes
- id: qca6 · type: read · creator: Diederik Kingma and Max Welling · year: 2013 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1312.6114

### Introduction
Introduces the variational autoencoder, which learns a smooth hidden space and uses a reparameterisation trick to train.

### Quiz
**Multiple choice.** Which model do Kingma and Welling introduce?
- The variational autoencoder ✓
- The transformer
- The GAN

**Multiple choice.** Which trick lets the variational autoencoder train with gradients?
- The reparameterisation trick ✓
- The card trick
- The hat trick

**Multiple choice.** What kind of hidden space does the variational autoencoder learn?
- A smooth one ✓
- A broken one
- None

**Multiple choice.** Which year goes with “Auto-Encoding Variational Bayes”?
- 2013 ✓
- 2014
- 2020

## Generative Adversarial Nets
- id: qca7 · type: read · creator: Ian Goodfellow and colleagues · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1406.2661

### Introduction
A generator tries to fool a discriminator that tries to spot fakes, like counterfeiters against the police.

### Quiz
**Multiple choice.** Which two networks compete in Goodfellow's GANs?
- A generator and a discriminator ✓
- A teacher and a student
- A buyer and a seller

**Multiple choice.** What analogy do Goodfellow and colleagues use for the two networks?
- Counterfeiters and police ✓
- Cats and dogs
- Doctors and patients

**Multiple choice.** What does the discriminator try to do?
- Spot fakes ✓
- Write poems
- Compress files

**Multiple choice.** Which year goes with “Generative Adversarial Nets”?
- 2014 ✓
- 2013
- 2016

## WaveNet: A Generative Model for Raw Audio
- id: qca8 · type: read · creator: Aäron van den Oord and colleagues (DeepMind) · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1609.03499

### Introduction
WaveNet generates sound one sample at a time, producing far more natural speech and even piano music.

### Quiz
**Multiple choice.** What does WaveNet generate one sample at a time?
- Raw audio ✓
- Images
- Video

**Multiple choice.** Which kind of music did WaveNet also produce?
- Piano music ✓
- Opera with lyrics
- Drum solos only

**Multiple choice.** What did WaveNet make far more natural?
- Synthetic speech ✓
- Handwriting
- Maps

**Multiple choice.** Which year goes with the WaveNet paper?
- 2016 ✓
- 2013
- 2020

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Train a small character-level model on a text you like and sample from it.
2. Train a variational autoencoder on handwritten digits and walk through its hidden space.
3. Explain the generator–discriminator game to a friend.

---

# Stage 3: Large Language Models
level: Reader
intent: Pre-training, scaling and prompting.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, computational-linguistics

This stage covers the first GPT paper, scaling laws, chain-of-thought prompting and a book that builds a language model from scratch.

## Improving Language Understanding by Generative Pre-Training
- id: qca9 · type: read · creator: Alec Radford and colleagues (OpenAI) · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf

### Introduction
The first GPT: a transformer pre-trained on lots of books, then fine-tuned for particular language tasks.

### Quiz
**Multiple choice.** What was the first GPT pre-trained on, in Radford and colleagues' paper?
- A large collection of books ✓
- Only tweets
- Bird songs

**Multiple choice.** What happened after pre-training, by Radford's paper?
- Fine-tuning for particular tasks ✓
- Deleting the model
- Printing it

**Multiple choice.** Which architecture did the first GPT use?
- The transformer ✓
- The decision tree
- The abacus

**Multiple choice.** Which year goes with the first GPT paper?
- 2018 ✓
- 2020
- 2014

## Scaling Laws for Neural Language Models
- id: qca10 · type: read · creator: Jared Kaplan and colleagues (OpenAI) · year: 2020 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2001.08361

### Introduction
Language model loss falls smoothly as a power law as you add parameters, data and compute.

### Quiz
**Multiple choice.** How does model loss fall as size grows, by Kaplan and colleagues?
- Smoothly, as a power law ✓
- Not at all
- Randomly

**Multiple choice.** Which three things do Kaplan's scaling laws vary?
- Parameters, data and compute ✓
- Colour, sound and smell
- Price, place and time

**Multiple choice.** What kind of models does the scaling laws paper study?
- Neural language models ✓
- Weather models
- Car models

**Multiple choice.** Which year goes with the scaling laws paper?
- 2020 ✓
- 2018
- 2022

## Chain-of-Thought Prompting Elicits Reasoning in Large Language Models
- id: qca11 · type: read · creator: Jason Wei and colleagues (Google) · year: 2022 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/2201.11903

### Introduction
Showing a model worked examples with step-by-step reasoning greatly improved its answers to maths and logic problems.

### Quiz
**Multiple choice.** What do Wei and colleagues show the model in chain-of-thought prompting?
- Worked examples with step-by-step reasoning ✓
- Only final answers
- Pictures of cats

**Multiple choice.** Which kinds of problems improved most with chain-of-thought prompting?
- Maths and logic problems ✓
- Spelling only
- Music

**Multiple choice.** Which company were Wei and colleagues at?
- Google ✓
- Meta
- Anthropic

**Multiple choice.** Which year goes with the chain-of-thought paper?
- 2022 ✓
- 2020
- 2018

## Build a Large Language Model (From Scratch)
- id: qca12 · type: read · creator: Sebastian Raschka · year: 2024 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A hands-on book that codes a GPT-style model step by step in PyTorch, from tokenising text to fine-tuning.

### Quiz
**Multiple choice.** Which library does Raschka use to code the model?
- PyTorch ✓
- Excel
- Photoshop

**Multiple choice.** What kind of model does Raschka build?
- A GPT-style language model ✓
- A weather model
- A car engine

**Multiple choice.** Where does Raschka's book begin the pipeline?
- Tokenising text ✓
- Buying servers
- Writing a novel

**Multiple choice.** Which year goes with Raschka's book?
- 2024 ✓
- 2020
- 2018

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fine-tune a small open language model on a task of your choice and evaluate it.
2. Compare answers with and without chain-of-thought prompts on ten puzzles.
3. Plot a scaling curve from published model results and describe its shape.

---

# Stage 4: Images and Sound
level: Connoisseur
intent: Diffusion and style.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, computer-vision

This stage covers denoising diffusion, latent diffusion behind Stable Diffusion, neural style transfer and a broad book on generative deep learning.

## Denoising Diffusion Probabilistic Models
- id: qca13 · type: read · creator: Jonathan Ho, Ajay Jain and Pieter Abbeel · year: 2020 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2006.11239

### Introduction
A model learns to remove noise step by step, so it can turn pure noise into a new image.

### Quiz
**Multiple choice.** What does a diffusion model learn to remove, by Ho, Jain and Abbeel?
- Noise ✓
- Colour
- Faces

**Multiple choice.** What does a diffusion model start from when making a new image?
- Pure noise ✓
- A photo of the user
- A blank canvas painted white

**Multiple choice.** How does the model remove noise?
- Step by step ✓
- All at once
- By asking people

**Multiple choice.** Which year goes with the DDPM paper?
- 2020 ✓
- 2015
- 2022

## High-Resolution Image Synthesis with Latent Diffusion Models
- id: qca14 · type: read · creator: Robin Rombach and colleagues · year: 2022 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2112.10752

### Introduction
Running diffusion in a compressed latent space made high-quality image generation cheap enough for Stable Diffusion.

### Quiz
**Multiple choice.** Where does latent diffusion run its diffusion process?
- In a compressed latent space ✓
- On paper
- In the cloud only

**Multiple choice.** Which popular open model grew from Rombach and colleagues' work?
- Stable Diffusion ✓
- WaveNet
- ELIZA

**Multiple choice.** What did working in a latent space make image generation?
- Cheaper ✓
- Slower
- Impossible

**Multiple choice.** Which year goes with the latent diffusion paper?
- 2022 ✓
- 2020
- 2016

## A Neural Algorithm of Artistic Style
- id: qca15 · type: read · creator: Leon Gatys, Alexander Ecker and Matthias Bethge · year: 2015 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1508.06576

### Introduction
A network separates the content of a photo from the style of a painting and recombines them, as in Van Gogh's Starry Night.

### Quiz
**Multiple choice.** What does Gatys and colleagues' network separate?
- Content and style ✓
- Sound and light
- Price and value

**Multiple choice.** Which painter's style appears in Gatys's famous examples?
- Van Gogh ✓
- Picasso only
- Banksy

**Multiple choice.** What is the technique usually called?
- Neural style transfer ✓
- Photo deletion
- Image compression

**Multiple choice.** Which year goes with “A Neural Algorithm of Artistic Style”?
- 2015 ✓
- 2020
- 2013

## Generative Deep Learning
- id: qca16 · type: read · creator: David Foster · year: 2023 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A broad practical book covering VAEs, GANs, autoregressive models, normalising flows, diffusion and music generation.

### Quiz
**Multiple choice.** Which family of models does Foster's book cover besides GANs?
- Diffusion models ✓
- Spreadsheet models
- Fashion models

**Multiple choice.** Which creative output does Foster's book also generate?
- Music ✓
- Furniture
- Perfume

**Multiple choice.** What kind of book is “Generative Deep Learning”?
- Broad and practical ✓
- A memoir
- A cookbook

**Multiple choice.** Which year goes with the second edition of “Generative Deep Learning”?
- 2023 ✓
- 2019
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Train a tiny diffusion model on small images and watch it denoise.
2. Try style transfer on your own photo and explain what each loss does.
3. Compare GANs and diffusion models on quality, speed and diversity.

---

# Stage 5: Aligning and Building
level: Specialist
intent: Feedback, openness and agents.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, artificial-intelligence

This stage covers training models with written principles, simulated agents in a small town, an openly released model family and a visual book on using language models.

## Constitutional AI: Harmlessness from AI Feedback
- id: qca17 · type: read · creator: Yuntao Bai and colleagues (Anthropic) · year: 2022 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2212.08073

### Introduction
A model critiques and revises its own answers using a written list of principles, reducing the need for human labels of harm.

### Quiz
**Multiple choice.** What guides the model's self-critique in Constitutional AI?
- A written list of principles ✓
- A dice roll
- A stock price

**Multiple choice.** Whose feedback replaces many human harm labels in Bai and colleagues' method?
- AI feedback ✓
- Animal feedback
- No feedback

**Multiple choice.** Which company published Constitutional AI?
- Anthropic ✓
- Sony AI
- Ericsson

**Multiple choice.** Which year goes with the Constitutional AI paper?
- 2022 ✓
- 2017
- 2024

## Generative Agents: Interactive Simulacra of Human Behavior
- id: qca18 · type: read · creator: Joon Sung Park and colleagues · year: 2023 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2304.03442

### Introduction
Twenty-five language-model agents lived in a small simulated town, remembering, planning and even organising a party.

### Quiz
**Multiple choice.** How many agents lived in Park and colleagues' simulated town?
- Twenty-five ✓
- Two
- One thousand

**Multiple choice.** What event did the agents organise on their own?
- A Valentine's Day party ✓
- A war
- An election

**Multiple choice.** Which ability helped the agents act over time?
- Memory and planning ✓
- Flying
- Teleporting

**Multiple choice.** Which year goes with the generative agents paper?
- 2023 ✓
- 2020
- 2018

## Llama 2: Open Foundation and Fine-Tuned Chat Models
- id: qca19 · type: read · creator: Hugo Touvron and colleagues (Meta) · year: 2023 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/2307.09288

### Introduction
Meta released model weights from 7 to 70 billion parameters with a detailed account of safety tuning.

### Quiz
**Multiple choice.** Which company released Llama 2?
- Meta ✓
- OpenAI
- DeepMind

**Multiple choice.** What did Meta release that many labs keep secret?
- The model weights ✓
- Its employees' names
- Its office plans

**Multiple choice.** What was the largest Llama 2 size?
- 70 billion parameters ✓
- 7 parameters
- 70 trillion parameters

**Multiple choice.** Which year goes with the Llama 2 paper?
- 2023 ✓
- 2021
- 2025

## Hands-On Large Language Models
- id: qca20 · type: read · creator: Jay Alammar and Maarten Grootendorst · year: 2024 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A richly illustrated guide to using language models for search, classification, retrieval and fine-tuning.

### Quiz
**Multiple choice.** What makes Alammar and Grootendorst's book stand out?
- Its many illustrations ✓
- Its lack of code
- Its poems

**Multiple choice.** Which use of language models does the book cover besides classification?
- Semantic search ✓
- Plumbing
- Knitting

**Multiple choice.** Who co-wrote “Hands-On Large Language Models” with Jay Alammar?
- Maarten Grootendorst ✓
- Sebastian Raschka
- Ethan Mollick

**Multiple choice.** Which year goes with “Hands-On Large Language Models”?
- 2024 ✓
- 2018
- 2021

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a short constitution for a homework helper and test it on tricky prompts.
2. Build a small retrieval tool over your notes with an open model.
3. Design a two-agent simulation and describe what went wrong.

---

# Stage 6: Risks and Frontiers
level: Expert
intent: Society, privacy and safety.
gate: Score 70% or more across this stage's quizzes.
covers: generative-ai, ai-safety-and-ethics

The final stage covers a famous warning about large language models, attacks that extract training data, an international safety report and current research.

## On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?
- id: qca21 · type: read · creator: Emily Bender, Timnit Gebru, Angelina McMillan-Major and Margaret Mitchell · year: 2021 · length: about 2 hours
- access: free | free online

### Introduction
A warning about the environmental cost, biased data and false sense of understanding of ever-larger language models.

### Quiz
**Multiple choice.** Which animal do Bender and colleagues compare language models to?
- A parrot ✓
- A dolphin
- An owl

**Multiple choice.** Which cost of large models does the paper raise?
- Environmental cost ✓
- Ticket prices
- Postage

**Multiple choice.** What do Bender and colleagues say large training data can carry?
- Biases ✓
- Viruses
- Music

**Multiple choice.** Which year goes with the stochastic parrots paper?
- 2021 ✓
- 2018
- 2023

## Extracting Training Data from Large Language Models
- id: qca22 · type: read · creator: Nicholas Carlini and colleagues · year: 2021 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/2012.07805

### Introduction
Attackers recovered names, phone numbers and other text that GPT-2 had memorised word for word from its training data.

### Quiz
**Multiple choice.** Which model did Carlini and colleagues attack?
- GPT-2 ✓
- WaveNet
- AlphaGo

**Multiple choice.** What did the attack recover from the model?
- Memorised training text ✓
- Its electricity bill
- Its source code

**Multiple choice.** Which kind of personal detail did the attack recover?
- Phone numbers ✓
- Blood types
- Shoe sizes

**Multiple choice.** Which year goes with Carlini's data extraction paper?
- 2021 ✓
- 2019
- 2023

## International AI Safety Report
- id: qca23 · type: read · creator: Yoshua Bengio (chair) and an international expert panel · year: 2025 · length: about 8 hours
- access: free | free online
- link: https://arxiv.org/abs/2501.17805

### Introduction
Experts nominated by about thirty countries and international bodies review the capabilities and risks of general-purpose AI.

### Quiz
**Multiple choice.** Who chaired the International AI Safety Report?
- Yoshua Bengio ✓
- Andrew Ng
- Ian Goodfellow

**Multiple choice.** Roughly how many countries nominated experts for the report?
- About thirty ✓
- Two
- Two hundred

**Multiple choice.** What kind of AI does the report focus on?
- General-purpose AI ✓
- Calculator AI
- Chess engines only

**Multiple choice.** Which year goes with the first full International AI Safety Report?
- 2025 ✓
- 2023
- 2021

## Reading current research
- id: qca24 · type: read · creator: arXiv cs.CL and cs.CV, NeurIPS and ICLR proceedings · length: about 10 hours
- access: free | most papers are free

### Introduction
Choose a question from this path, such as evaluation or safety, and read a recent paper, noting its data, method and limits.

### Quiz
**Multiple choice.** Which arXiv section carries many language model papers?
- cs.CL ✓
- math.NT
- astro-ph

**Multiple choice.** Which conference is a major venue for generative models?
- ICLR ✓
- The Super Bowl
- Glastonbury

**Multiple choice.** What should you note in a generative AI paper?
- Its data, method and limits ✓
- Only its title
- The font

**Multiple choice.** Are most generative AI papers free?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Test an open model for memorised text and report what you find.
2. Write a one-page policy on generative AI use for a school or workplace.
3. Summarise a recent generative AI paper for a general audience.

---

# Final mastery check

Finishing all six stages makes you a capable student of generative AI. To earn the **Ascent Mastery: Generative AI** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Model portfolio.** Train and evaluate a small text model, a VAE or GAN, and a diffusion model.
3. **Project.** Build a useful generative AI tool, with an evaluation and a written risk assessment.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Does a chatbot understand what it says?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Machine learning | Stage 2 | The Machine learning path | Free + paid |
| Natural language processing | Stage 3 | The Natural language processing path | Free + paid |
| Explainable AI | Stage 6 | The Explainable AI path | Free + paid |

# Bridges to other subjects

- **Art:** new tools and old questions.
- **Law:** copyright and regulation.
- **Education:** tutoring and cheating.
- **Linguistics:** what language models know.
- **Music:** generated sound.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
