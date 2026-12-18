---
path: Explainable AI
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Explainable AI

How to understand why AI systems decide what they do: interpretable models and what explanation means, model-agnostic tools like LIME, SHAP and counterfactuals, looking inside deep networks, concepts and circuits, and the limits, laws and research of explanation. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, free reports and many free landmark papers cover the core. You need basic Python and some familiarity with machine learning; school algebra and a little probability help. A laptop and free notebooks are all you need.

# About explainable AI

Explainable AI, also called interpretable machine learning, studies how to make the decisions of AI systems understandable to people. It matters when AI helps decide loans, medical care, hiring or bail, and it helps engineers find hidden mistakes in their models.

This path starts with a free course, a social scientist's view of explanation and the case for simple models, learns how to evaluate explanations, uses model-agnostic tools, looks inside image and language networks, studies concepts and circuits, and ends with the limits of explanation, the law and current research.

**Trivia**
- A pneumonia model once learned that asthma lowered risk, because asthma patients were rushed to intensive care.
- An image classifier was found to recognise horses by spotting a copyright tag on horse photos.
- SHAP values borrow from Lloyd Shapley's 1953 work on fairly sharing the winnings of a cooperative game.
- One famous explanation study tricked a classifier into calling huskies wolves because of snow in the background.

### Timeline
- **1953 · Lloyd Shapley** defines a fair way to share a game's payoff, later used for explanations.
- **1976 · Edward Shortliffe** describes MYCIN, an expert system that explains its reasoning.
- **1996 · Mark Craven and Jude Shavlik** extract decision trees from trained neural networks.
- **2014 · Matthew Zeiler and Rob Fergus** visualise what convolutional networks learn.
- **2015 · Rich Caruana and colleagues** build intelligible models for pneumonia risk.
- **2016 · Marco Tulio Ribeiro and colleagues** introduce LIME.
- **2016 · The European Union** adopts the GDPR, with rules on automated decisions.
- **2017 · DARPA** launches its Explainable AI programme.
- **2017 · Scott Lundberg and Su-In Lee** introduce SHAP.
- **2022 · Nelson Elhage and colleagues** describe superposition in neural networks.

# What you will be able to do

At the end of this path you will understand explainable AI the way a strong graduate course expects. You will be able to:

- **Define explanation:** transparency, post-hoc explanation and what people need.
- **Use model-agnostic tools:** permutation importance, LIME, SHAP and counterfactuals.
- **Explain deep networks:** saliency maps, integrated gradients and concept vectors.
- **Evaluate explanations:** sanity checks, faithfulness and human studies.
- **Judge use:** interpretable models, high-stakes decisions and the law.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Researchers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why explanation matters.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, machine-learning

Begin with a free course, a practical book, a social scientist's view of explanation and a famous call to use simple models when the stakes are high.

## Explainable AI (XAI) Specialization
- id: qki1 · type: course · creator: Duke University on Coursera · length: about 30 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/specializations/explainable-artificial-intelligence-xai

### Introduction
A course series on interpretable models, explanation methods and the responsible use of explainable AI.

### Quiz
**Multiple choice.** Which university offers the Explainable AI specialisation on Coursera?
- Duke University ✓
- Stanford University
- University of Tokyo

**Multiple choice.** Which kind of models does the Duke XAI course cover besides explanation methods?
- Interpretable models ✓
- Clay models
- Weather models

**Multiple choice.** Which platform hosts the Duke XAI specialisation?
- Coursera ✓
- Netflix
- Spotify

**Multiple choice.** Can you audit the Duke XAI specialisation for free?
- Yes ✓
- No
- Only in Germany

## Interpretable AI
- id: qki2 · type: read · creator: Ajay Thampi · year: 2022 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical book that applies interpretation methods to real models in Python, from simple models to deep networks.

### Quiz
**Multiple choice.** Which programming language does Thampi use in “Interpretable AI”?
- Python ✓
- COBOL
- Haskell

**Multiple choice.** What kind of book is Thampi's “Interpretable AI”?
- Practical, with code ✓
- A novel
- A history of art

**Multiple choice.** Who wrote “Interpretable AI”?
- Ajay Thampi ✓
- Cynthia Rudin
- Tim Miller

**Multiple choice.** Which year goes with Thampi's “Interpretable AI”?
- 2022 ✓
- 2016
- 2019

## Explanation in artificial intelligence: Insights from the social sciences
- id: qki3 · type: read · creator: Tim Miller · year: 2019 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/1706.07269

### Introduction
Miller draws on psychology and philosophy to show that people want contrastive, selective and social explanations.

### Quiz
**Multiple choice.** Which kind of explanation do people want, by Miller: “why this rather than that”?
- Contrastive ✓
- Random
- Silent

**Multiple choice.** Which fields does Miller draw on?
- Psychology and philosophy ✓
- Geology and chemistry
- Accounting and law

**Multiple choice.** What do people do with possible causes, according to Miller?
- Select a few ✓
- List them all
- Ignore them

**Multiple choice.** Which year goes with Miller's paper?
- 2019 ✓
- 2016
- 2022

## Stop explaining black box machine learning models for high stakes decisions and use interpretable models instead
- id: qki4 · type: read · creator: Cynthia Rudin · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1811.10154

### Introduction
Rudin argues that for decisions like bail or medicine, simple interpretable models often work as well as black boxes.

### Quiz
**Multiple choice.** What does Rudin say to use for high-stakes decisions?
- Interpretable models ✓
- Coin tosses
- Bigger black boxes

**Multiple choice.** Which kind of decision does Rudin give as an example?
- Bail decisions ✓
- Choosing a film
- Picking a colour

**Multiple choice.** How well do simple models often work, by Rudin?
- As well as black boxes ✓
- Much worse
- Never

**Multiple choice.** Which year goes with Rudin's paper?
- 2019 ✓
- 2016
- 2015

---

# Stage 2: Foundations
level: Explorer
intent: What counts as a good explanation.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, artificial-intelligence

This stage covers how to evaluate interpretability, a medical model that taught a lesson, DARPA's research programme and four principles from a standards body.

## Towards A Rigorous Science of Interpretable Machine Learning
- id: qki5 · type: read · creator: Finale Doshi-Velez and Been Kim · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1702.08608

### Introduction
Proposes three levels for evaluating interpretability: with real tasks, with simpler human tasks and with proxies.

### Quiz
**Multiple choice.** How many levels of evaluation do Doshi-Velez and Kim propose?
- Three ✓
- One
- Ten

**Multiple choice.** Which level tests explanations with real tasks and users?
- Application-grounded evaluation ✓
- Random evaluation
- No evaluation

**Multiple choice.** What do Doshi-Velez and Kim want interpretability to become?
- A rigorous science ✓
- A marketing term
- An art form

**Multiple choice.** Which year goes with Doshi-Velez and Kim's paper?
- 2017 ✓
- 2019
- 2014

## Intelligible models for healthcare: predicting pneumonia risk and hospital 30-day readmission
- id: qki6 · type: read · creator: Rich Caruana and colleagues · year: 2015 · length: about 2 hours
- access: free-and-paid | free copies online

### Introduction
An interpretable model revealed it had learned that asthma lowers pneumonia risk, a dangerous pattern a black box would hide.

### Quiz
**Multiple choice.** Which condition did Caruana's model wrongly learn lowers pneumonia risk?
- Asthma ✓
- Diabetes
- Flu

**Multiple choice.** Why did asthma patients seem lower risk in the data?
- They were rushed to intensive care ✓
- They were younger
- They took vitamins

**Multiple choice.** What kind of model did Caruana and colleagues use?
- An intelligible additive model ✓
- A deep black box
- A random guess

**Multiple choice.** Which year goes with Caruana's pneumonia paper?
- 2015 ✓
- 2019
- 2010

## DARPA's Explainable Artificial Intelligence (XAI) Program
- id: qki7 · type: read · creator: David Gunning and David Aha · year: 2019 · length: about 1 hour
- access: free | free online
- link: https://ojs.aaai.org/index.php/aimagazine/article/view/2850

### Introduction
An account of a research programme that funded teams to build AI systems whose users could understand and trust them.

### Quiz
**Multiple choice.** Which agency ran the XAI programme described by Gunning and Aha?
- DARPA ✓
- NASA
- UNESCO

**Multiple choice.** What did the XAI programme want users to do with AI systems?
- Understand and appropriately trust them ✓
- Sell them
- Ignore them

**Multiple choice.** Which magazine published Gunning and Aha's account?
- AI Magazine ✓
- Vogue
- National Geographic

**Multiple choice.** Which year goes with Gunning and Aha's article?
- 2019 ✓
- 2017
- 2021

## Four Principles of Explainable Artificial Intelligence
- id: qki8 · type: read · creator: P. Jonathon Phillips and colleagues (NIST) · year: 2021 · length: about 1 hour
- access: free | free online
- link: https://nvlpubs.nist.gov/nistpubs/ir/2021/NIST.IR.8312.pdf

### Introduction
A short report setting out four principles: give an explanation, make it meaningful, make it accurate and know the system's limits.

### Quiz
**Multiple choice.** How many principles does the NIST report give?
- Four ✓
- Ten
- Two

**Multiple choice.** Which principle asks a system to admit what it cannot do?
- Knowledge limits ✓
- Speed
- Branding

**Multiple choice.** Which body published “Four Principles of Explainable AI”?
- NIST ✓
- FIFA
- OPEC

**Multiple choice.** Which year goes with the NIST four principles report?
- 2021 ✓
- 2017
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a small user study that tests whether an explanation helps people.
2. Fit an interpretable model on a health dataset and look for strange patterns.
3. Compare the NIST principles with what a real app tells its users.

---

# Stage 3: Explaining Any Model
level: Reader
intent: LIME, SHAP and counterfactuals.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, machine-learning

This stage covers LIME, SHAP and two papers on counterfactual explanations, which tell people what would change a decision.

## “Why Should I Trust You?”: Explaining the Predictions of Any Classifier
- id: qki9 · type: read · creator: Marco Tulio Ribeiro, Sameer Singh and Carlos Guestrin · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1602.04938

### Introduction
LIME explains one prediction by fitting a simple model around it, and revealed a classifier that spotted wolves by snow.

### Quiz
**Multiple choice.** How does LIME explain a single prediction?
- By fitting a simple model around it ✓
- By deleting the model
- By asking the user

**Multiple choice.** Which background feature did the wolf classifier rely on?
- Snow ✓
- Grass
- Sky

**Multiple choice.** Which method did Ribeiro, Singh and Guestrin introduce?
- LIME ✓
- SHAP
- Grad-CAM

**Multiple choice.** Which year goes with the LIME paper?
- 2016 ✓
- 2017
- 2014

## A Unified Approach to Interpreting Model Predictions
- id: qki10 · type: read · creator: Scott Lundberg and Su-In Lee · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1705.07874

### Introduction
SHAP gives each feature a share of a prediction using Shapley values from game theory, unifying several earlier methods.

### Quiz
**Multiple choice.** Which values from game theory does SHAP use?
- Shapley values ✓
- Nash prices
- Elo ratings

**Multiple choice.** What does SHAP give each feature?
- A share of the prediction ✓
- A colour
- A name

**Multiple choice.** What did Lundberg and Lee unify?
- Several earlier explanation methods ✓
- Two countries
- Physics and chemistry

**Multiple choice.** Which year goes with the SHAP paper?
- 2017 ✓
- 2016
- 2020

## Counterfactual Explanations without Opening the Black Box: Automated Decisions and the GDPR
- id: qki11 · type: read · creator: Sandra Wachter, Brent Mittelstadt and Chris Russell · year: 2018 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1711.00399

### Introduction
A counterfactual explanation tells someone the smallest change that would have flipped a decision, such as a loan refusal.

### Quiz
**Multiple choice.** What does a counterfactual explanation tell someone, by Wachter and colleagues?
- The smallest change that would flip the decision ✓
- The model's source code
- The bank's profits

**Multiple choice.** Which European law do Wachter, Mittelstadt and Russell discuss?
- The GDPR ✓
- The Magna Carta
- The Kyoto Protocol

**Multiple choice.** Do counterfactual explanations need to open the black box?
- No ✓
- Yes, always
- Only on Mondays

**Multiple choice.** Which year goes with Wachter's counterfactual paper in its journal?
- 2018 ✓
- 2016
- 2021

## Explaining machine learning classifiers through diverse counterfactual explanations
- id: qki12 · type: read · creator: Ramaravind Mothilal, Amit Sharma and Chenhao Tan · year: 2020 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1905.07697

### Introduction
The DiCE method from Microsoft Research India offers several different counterfactuals, so people see more than one way to change an outcome.

### Quiz
**Multiple choice.** What does the DiCE method offer instead of one counterfactual?
- Several diverse ones ✓
- None
- A single random one

**Multiple choice.** Which lab's work led to DiCE?
- Microsoft Research India ✓
- Sony AI
- DARPA

**Multiple choice.** Why offer diverse counterfactuals?
- To show more than one way to change an outcome ✓
- To confuse users
- To save memory

**Multiple choice.** Which year goes with the DiCE paper?
- 2020 ✓
- 2018
- 2016

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain ten predictions of a loan model with LIME and SHAP and compare them.
2. Generate counterfactuals for a refused loan and judge whether they are realistic.
3. Explain Shapley values with a story about sharing a taxi fare.

---

# Stage 4: Inside Deep Networks
level: Connoisseur
intent: Pictures of what networks see.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, deep-learning

This stage covers visualising convolutional networks, Grad-CAM heatmaps, integrated gradients and sanity checks that caught misleading maps.

## Visualizing and Understanding Convolutional Networks
- id: qki13 · type: read · creator: Matthew Zeiler and Rob Fergus · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1311.2901

### Introduction
Zeiler and Fergus projected features back to pixels to see what each layer detects, and used this to improve the network.

### Quiz
**Multiple choice.** What did Zeiler and Fergus project features back to?
- Pixels ✓
- Sound waves
- Text

**Multiple choice.** What did the visualisations help Zeiler and Fergus do?
- Improve the network ✓
- Sell the network
- Delete the data

**Multiple choice.** Which kind of network did Zeiler and Fergus study?
- Convolutional networks ✓
- Road networks
- Social networks

**Multiple choice.** Which year goes with Zeiler and Fergus's paper?
- 2014 ✓
- 2017
- 2012

## Grad-CAM: Visual Explanations from Deep Networks via Gradient-based Localization
- id: qki14 · type: read · creator: Ramprasaath Selvaraju and colleagues · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1610.02391

### Introduction
Grad-CAM uses gradients to draw a heatmap of the image regions that mattered most for a decision.

### Quiz
**Multiple choice.** What does Grad-CAM draw over an image?
- A heatmap of important regions ✓
- A frame
- A caption

**Multiple choice.** What does Grad-CAM use to find important regions?
- Gradients ✓
- Guesswork
- Colours only

**Multiple choice.** Who led the Grad-CAM paper?
- Ramprasaath Selvaraju ✓
- Cynthia Rudin
- Tim Miller

**Multiple choice.** Which year goes with the Grad-CAM paper?
- 2017 ✓
- 2014
- 2020

## Axiomatic Attribution for Deep Networks
- id: qki15 · type: read · creator: Mukund Sundararajan, Ankur Taly and Qiqi Yan · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1703.01365

### Introduction
Integrated gradients add up gradients along a path from a baseline, such as a black image, and satisfy simple axioms.

### Quiz
**Multiple choice.** Which method do Sundararajan, Taly and Yan introduce?
- Integrated gradients ✓
- Random forests
- LIME

**Multiple choice.** What is a common baseline for integrated gradients on images?
- A black image ✓
- A cat photo
- The original image

**Multiple choice.** What do integrated gradients satisfy, by the paper's title?
- Simple axioms ✓
- Tax rules
- Grammar rules

**Multiple choice.** Which year goes with the integrated gradients paper?
- 2017 ✓
- 2018
- 2014

## Sanity Checks for Saliency Maps
- id: qki16 · type: read · creator: Julius Adebayo and colleagues · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1810.03292

### Introduction
Some saliency maps barely changed when the model's weights were randomised, so they were not explaining the model at all.

### Quiz
**Multiple choice.** What did Adebayo and colleagues randomise to test saliency maps?
- The model's weights ✓
- The users
- The screen colours

**Multiple choice.** What did some saliency maps fail to do when weights were randomised?
- Change ✓
- Load
- Print

**Multiple choice.** What do some failing saliency maps behave like, by Adebayo?
- Edge detectors ✓
- Calculators
- Clocks

**Multiple choice.** Which year goes with “Sanity Checks for Saliency Maps”?
- 2018 ✓
- 2017
- 2021

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Make Grad-CAM and integrated gradients maps for the same images and compare.
2. Repeat a sanity check by randomising a model's layers.
3. Explain why a convincing picture is not always a faithful explanation.

---

# Stage 5: Concepts and Circuits
level: Specialist
intent: What networks represent.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, deep-learning

This stage covers feature visualisation, concept activation vectors, superposition and editing facts inside a language model.

## Feature Visualization
- id: qki17 · type: read · creator: Chris Olah, Alexander Mordvintsev and Ludwig Schubert · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://distill.pub/2017/feature-visualization/

### Introduction
An interactive article showing how to generate images that excite single neurons, revealing what parts of a network detect.

### Quiz
**Multiple choice.** Which online journal published “Feature Visualization”?
- Distill ✓
- Vogue
- The Lancet

**Multiple choice.** What do the generated images excite, in Olah's article?
- Single neurons ✓
- Human viewers only
- Cameras

**Multiple choice.** What kind of article is “Feature Visualization”?
- Interactive ✓
- Printed only
- Audio only

**Multiple choice.** Which year goes with “Feature Visualization”?
- 2017 ✓
- 2014
- 2022

## Interpretability Beyond Feature Attribution: Quantitative Testing with Concept Activation Vectors (TCAV)
- id: qki18 · type: read · creator: Been Kim and colleagues · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1711.11279

### Introduction
TCAV tests how much a human concept, such as stripes, matters to a prediction, such as zebra.

### Quiz
**Multiple choice.** Which concept matters to a zebra prediction in the TCAV example?
- Stripes ✓
- Spots
- Wings

**Multiple choice.** What does TCAV test the importance of?
- Human concepts ✓
- Single pixels only
- File sizes

**Multiple choice.** What does the V in TCAV stand for?
- Vectors ✓
- Videos
- Votes

**Multiple choice.** Which year goes with the TCAV paper?
- 2018 ✓
- 2016
- 2022

## Toy Models of Superposition
- id: qki19 · type: read · creator: Nelson Elhage and colleagues (Anthropic) · year: 2022 · length: about 4 hours
- access: free | free online
- link: https://transformer-circuits.pub/2022/toy_model/index.html

### Introduction
Small networks store more features than they have neurons by overlapping them, which makes single neurons hard to interpret.

### Quiz
**Multiple choice.** What do small networks store more of than they have neurons, by Elhage and colleagues?
- Features ✓
- Files
- Users

**Multiple choice.** What makes single neurons hard to interpret, by the paper?
- Overlapping features ✓
- Bright colours
- Slow computers

**Multiple choice.** Which company published “Toy Models of Superposition”?
- Anthropic ✓
- DARPA
- NIST

**Multiple choice.** Which year goes with the superposition paper?
- 2022 ✓
- 2018
- 2015

## Locating and Editing Factual Associations in GPT
- id: qki20 · type: read · creator: Kevin Meng, David Bau, Alex Andonian and Yonatan Belinkov · year: 2022 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2202.05262

### Introduction
The authors trace where a model stores a fact and edit it, for example making it believe the Eiffel Tower is in Rome.

### Quiz
**Multiple choice.** Which landmark did Meng and colleagues move in the model's memory?
- The Eiffel Tower ✓
- The Taj Mahal
- Big Ben

**Multiple choice.** Which city did the edited model place it in?
- Rome ✓
- Tokyo
- Lagos

**Multiple choice.** What do Meng and colleagues do besides locating facts?
- Edit them ✓
- Print them
- Sell them

**Multiple choice.** Which year goes with the fact-editing paper?
- 2022 ✓
- 2019
- 2017

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Visualise features in a small image model and describe what three neurons detect.
2. Train a concept vector for a concept of your choice and test it.
3. Explain superposition to a classmate with a drawing.

---

# Stage 6: Limits, Law and Research
level: Expert
intent: When explanations mislead.
gate: Score 70% or more across this stage's quizzes.
covers: explainable-ai, ai-safety-and-ethics

The final stage covers whether attention explains, how “Clever Hans” models cheat, a book on explaining deep learning and current research.

## Attention is not Explanation
- id: qki21 · type: read · creator: Sarthak Jain and Byron Wallace · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1902.10186

### Introduction
Very different attention patterns can give the same prediction, so attention weights should not be read as explanations.

### Quiz
**Multiple choice.** What do Jain and Wallace warn against reading attention weights as?
- Explanations ✓
- Inputs
- Errors

**Multiple choice.** What can very different attention patterns give, by Jain and Wallace?
- The same prediction ✓
- No prediction
- A crash

**Multiple choice.** Which field were Jain and Wallace's models in?
- Natural language processing ✓
- Robotics
- Chemistry

**Multiple choice.** Which year goes with “Attention is not Explanation”?
- 2019 ✓
- 2017
- 2022

## Unmasking Clever Hans predictors and assessing what machines really learn
- id: qki22 · type: read · creator: Sebastian Lapuschkin and colleagues · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC6411769

### Introduction
Explanation maps exposed models that cheated, such as one that recognised horses by a copyright tag on the photos.

### Quiz
**Multiple choice.** Which clue did one model use to recognise horses, by Lapuschkin and colleagues?
- A copyright tag ✓
- The horse's legs
- The sky

**Multiple choice.** Who was the original Clever Hans?
- A horse that seemed to do arithmetic ✓
- A famous chess player
- A robot

**Multiple choice.** What did explanation maps expose in the study?
- Models that cheated ✓
- Hidden treasure
- New planets

**Multiple choice.** Which year goes with the Clever Hans paper?
- 2019 ✓
- 2016
- 2022

## Explainable AI: Interpreting, Explaining and Visualizing Deep Learning
- id: qki23 · type: read · creator: Wojciech Samek, Grégoire Montavon, Andrea Vedaldi, Lars Kai Hansen and Klaus-Robert Müller (editors) · year: 2019 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A collection of chapters by leading researchers on explanation methods, their evaluation and their use in science.

### Quiz
**Multiple choice.** What kind of book is the volume edited by Samek and colleagues?
- A collection of chapters ✓
- A single novel
- A dictionary

**Multiple choice.** Which kind of learning do Samek and colleagues focus on?
- Deep learning ✓
- Language learning
- Music lessons

**Multiple choice.** Which topic does the volume cover besides methods?
- Their evaluation ✓
- Gardening
- Fashion

**Multiple choice.** Which year goes with the edited volume?
- 2019 ✓
- 2014
- 2022

## Reading current research
- id: qki24 · type: read · creator: ACM FAccT proceedings and arXiv cs.LG · length: about 10 hours
- access: free | most papers are free

### Introduction
Choose a question from this path, such as faithfulness or the law, and read a recent paper, noting how it tests its explanations.

### Quiz
**Multiple choice.** Which conference focuses on fairness, accountability and transparency?
- ACM FAccT ✓
- The Olympics
- CES

**Multiple choice.** What should you note in an explainable AI paper?
- How it tests its explanations ✓
- Only the title
- The font

**Multiple choice.** Which arXiv section carries many interpretability papers?
- cs.LG ✓
- math.AG
- hep-th

**Multiple choice.** Are most explainable AI papers free?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Find a model in the news whose explanation could mislead and write a critique.
2. Check whether attention and gradients agree on ten sentences.
3. Summarise a recent explainable AI paper for a policymaker.

---

# Final mastery check

Finishing all six stages makes you a capable student of explainable AI. To earn the **Ascent Mastery: Explainable AI** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Explanation portfolio.** Explain one tabular, one image and one text model with three methods each.
3. **Audit project.** Audit a real model for hidden shortcuts and write a report a non-expert can read.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Can we ever know why a neural network decided something?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Machine learning | Stage 3 | The Machine learning path | Free + paid |
| Generative AI | Stage 5 | The Generative AI path | Free + paid |
| Data protection law | Stage 6 | The Data protection law path | Free + paid |

# Bridges to other subjects

- **Medicine:** trusting clinical models.
- **Law:** rights to explanation.
- **Psychology:** how people understand causes.
- **Finance:** credit decisions.
- **Philosophy:** what an explanation is.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
