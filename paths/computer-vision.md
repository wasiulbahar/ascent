---
path: Computer Vision
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Computer Vision

How computers see: image formation and classic features, detecting faces and objects, deep networks for recognition and segmentation, 3D from photos and vision with language, and vision's uses and harms in medicine, mapping and surveillance. About 150 to 200 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free textbooks, original papers and open datasets cover the core. You need Python, linear algebra and some calculus. You will build classic and deep vision systems yourself.

# About computer vision

Computer vision builds systems that understand images and video: reading text, recognising faces, guiding cars and robots, mapping the planet and spotting disease in scans.

This path starts with how vision began, learns how images form and how to find edges and features, studies classic recognition, explores deep networks, examines 3D and vision combined with language, and ends with real-world uses, fairness and current research.

**Trivia**
- A 1966 project at MIT expected summer students to largely solve computer vision in one summer.
- Neurons in the visual cortex respond to edges at particular angles, a finding that inspired early vision systems.
- A fast face detector from 2001 ran in real time on ordinary computers and spread into cheap digital cameras.
- Researchers rebuilt 3D models of Rome from hundreds of thousands of tourist photos.

### Timeline
- **1959 · David Hubel and Torsten Wiesel** find edge-sensitive neurons in the visual cortex.
- **1966 · MIT's Summer Vision Project** sets out to build a vision system in a summer.
- **1986 · John Canny** publishes his edge detector.
- **1991 · Turk and Pentland** recognise faces with eigenfaces.
- **2001 · Viola and Jones** detect faces in real time.
- **2004 · David Lowe** publishes SIFT features.
- **2009 · ImageNet** is released, with millions of labelled images.
- **2015 · Residual networks** allow very deep image models.
- **2020 · Vision transformers** apply transformers to images.
- **2023 · Segment Anything** outlines objects in almost any image.

# What you will be able to do

At the end of this path you will know computer vision the way a strong undergraduate course expects. You will be able to:

- **Explain image formation:** cameras, light, colour and geometry.
- **Use classic methods:** filters, edges, features and matching.
- **Build deep vision models:** classification, detection and segmentation.
- **Recover 3D and connect vision to language:** from multi-view geometry to CLIP.
- **Assess real-world vision:** medicine, mapping, faces and fairness.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Computer vision researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Teaching machines to see.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, artificial-intelligence

Begin with a scientist's memoir, an over-optimistic summer project, how the brain sees edges, and a drawing game that trains a model.

## The Worlds I See
- id: cv1 · type: read · creator: Fei-Fei Li · year: 2023 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A memoir by the scientist behind ImageNet, on immigration, curiosity and the rise of modern computer vision.

### Quiz
**Multiple choice.** Which dataset is the author behind?
- ImageNet ✓
- MNIST
- None

**Multiple choice.** What kind of book is it?
- A memoir ✓
- A textbook
- A novel

**Multiple choice.** Who wrote it?
- Fei-Fei Li ✓
- Richard Szeliski
- David Lowe

**Multiple choice.** When was it published?
- 2023 ✓
- 2009
- 1966

## The Summer Vision Project
- id: cv2 · type: read · creator: Seymour Papert, MIT AI memo · year: 1966 · length: about 1 hour
- access: free | free online
- link: https://dspace.mit.edu/handle/1721.1/6125

### Introduction
A short memo planning to build much of a vision system in one summer, a famous lesson in how hard seeing is.

### Quiz
**Multiple choice.** How long was the project planned to take?
- One summer ✓
- Fifty years
- One day

**Multiple choice.** What lesson does it teach?
- How hard seeing is ✓
- Vision is trivial
- Nothing

**Multiple choice.** Who wrote the memo?
- Seymour Papert ✓
- Fei-Fei Li
- John Canny

**Multiple choice.** Where was it written?
- MIT ✓
- Stanford
- Oxford

## Receptive fields in the cat's visual cortex
- id: cv3 · type: read · creator: David Hubel and Torsten Wiesel, with Nobel Prize materials · year: 1959 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC1363130

### Introduction
Neurons responded to lines at particular angles, revealing the brain builds vision from simple features.

### Quiz
**Multiple choice.** What did neurons respond to?
- Lines at particular angles ✓
- Sounds
- Smells

**Multiple choice.** What does vision build from?
- Simple features ✓
- Nothing
- Words

**Multiple choice.** Who did the work?
- Hubel and Wiesel ✓
- Viola and Jones
- Turk and Pentland

**Multiple choice.** When was “Receptive fields in the cat's visual cortex” published?
- 1959 ✓
- 1966
- 1986

## Quick, Draw!
- id: cv4 · type: course · creator: Google Creative Lab · year: 2016 · length: about 1 hour
- access: free | free online
- link: https://quickdraw.withgoogle.com/

### Introduction
A game where a model guesses your doodles, built on millions of drawings now shared as an open dataset.

### Quiz
**Multiple choice.** What does the model guess?
- Your doodles ✓
- Your age
- Nothing

**Multiple choice.** What was shared as an open dataset?
- Millions of drawings ✓
- Passwords
- Nothing

**Multiple choice.** Who made it?
- Google Creative Lab ✓
- MIT
- A bank

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for artists

---

# Stage 2: Images and Features
level: Explorer
intent: From pixels to patterns.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, computer-graphics

This stage covers a free comprehensive textbook, finding edges, matching distinctive points, and a new free textbook from MIT.

## Computer Vision: Algorithms and Applications
- id: cv5 · type: read · creator: Richard Szeliski · year: 2010 · length: about 60 hours
- access: free | free online
- link: https://szeliski.org/Book/

### Introduction
A comprehensive free textbook covering image formation, features, alignment, 3D reconstruction and recognition.

### Quiz
**Multiple choice.** Which topic does it cover?
- Image formation ✓
- Cooking
- Nothing

**Multiple choice.** How wide is its coverage?
- Comprehensive ✓
- One topic
- None

**Multiple choice.** Who wrote “Computer Vision: Algorithms and Applications”?
- Richard Szeliski ✓
- David Lowe
- Fei-Fei Li

**Multiple choice.** Is it free online?
- Yes ✓
- No
- Only in print

## A computational approach to edge detection
- id: cv6 · type: read · creator: John Canny, with free explainers · year: 1986 · length: about 2 hours
- access: free | free online

### Introduction
A detector that smooths, finds gradients, thins edges and links them, still widely used.

### Quiz
**Multiple choice.** Which step comes first?
- Smoothing ✓
- Printing
- Nothing

**Multiple choice.** What does the detector find?
- Edges ✓
- Faces only
- Colours

**Multiple choice.** Who published it?
- John Canny ✓
- Paul Viola
- Kaiming He

**Multiple choice.** Is it still widely used?
- Yes ✓
- No
- It never worked

## Distinctive image features from scale-invariant keypoints
- id: cv7 · type: read · creator: David G. Lowe · year: 2004 · length: about 3 hours
- access: free | free online
- link: https://www.cs.ubc.ca/~lowe/papers/ijcv04.pdf

### Introduction
SIFT finds points that look the same at different scales and rotations, so images can be matched.

### Quiz
**Multiple choice.** What does SIFT find?
- Distinctive points ✓
- Spelling errors
- Nothing

**Multiple choice.** What stays the same for these points?
- Appearance across scale and rotation ✓
- Price
- Nothing

**Multiple choice.** What can be done with them?
- Match images ✓
- Print images
- Nothing

**Multiple choice.** Who published “Distinctive image features from scale-invariant keypoints”?
- David G. Lowe ✓
- John Canny
- Matthew Turk

## Foundations of Computer Vision
- id: cv8 · type: read · creator: Antonio Torralba, Phillip Isola and William Freeman · year: 2024 · length: about 50 hours
- access: free | free online
- link: https://visionbook.mit.edu/

### Introduction
A modern free textbook linking classic signal processing, learning and the physics of images.

### Quiz
**Multiple choice.** What does the book link?
- Signal processing, learning and physics ✓
- Only history
- Nothing

**Multiple choice.** Is it modern?
- Yes ✓
- No, it is ancient
- Unknown

**Multiple choice.** Who is the lead author?
- Antonio Torralba ✓
- Richard Szeliski
- Seymour Papert

**Multiple choice.** When was “Foundations of Computer Vision” published?
- 2024 ✓
- 2010
- 1986

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Implement an edge detector and compare it with Canny.
2. Stitch two photos into a panorama using matched features.
3. Explain convolution with a blur filter.

---

# Stage 3: Classic Recognition
level: Reader
intent: Finding faces and people.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, machine-learning

This stage covers recognising faces with eigenfaces, real-time face detection, finding people with gradients, and a giant labelled dataset.

## Eigenfaces for recognition
- id: cv9 · type: read · creator: Matthew Turk and Alex Pentland · year: 1991 · length: about 2 hours
- access: free | free online
- link: https://www.media.mit.edu/publications/eigenfaces-for-recognition-2

### Introduction
Faces are represented by a few principal components, making recognition a matter of comparing short codes.

### Quiz
**Multiple choice.** How are faces represented?
- By a few principal components ✓
- By name
- Not at all

**Multiple choice.** What does recognition become?
- Comparing short codes ✓
- Guessing
- Nothing

**Multiple choice.** Who wrote the paper?
- Turk and Pentland ✓
- Viola and Jones
- Dalal and Triggs

**Multiple choice.** When was “Eigenfaces for recognition” published?
- 1991 ✓
- 2001
- 2005

## Rapid object detection using a boosted cascade of simple features
- id: cv10 · type: read · creator: Paul Viola and Michael Jones · year: 2001 · length: about 3 hours
- access: free | free online

### Introduction
A cascade of quick tests rejects most non-face windows early, detecting faces in real time.

### Quiz
**Multiple choice.** What does the cascade reject early?
- Most non-face windows ✓
- All faces
- Nothing

**Multiple choice.** How fast is it?
- Real time ✓
- Days per image
- Never finishes

**Multiple choice.** Who wrote “Rapid object detection using a boosted cascade of simple features”?
- Viola and Jones ✓
- Turk and Pentland
- Hubel and Wiesel

**Multiple choice.** When was “Rapid object detection using a boosted cascade of simple features” published?
- 2001 ✓
- 1991
- 2015

## Histograms of oriented gradients for human detection
- id: cv11 · type: read · creator: Navneet Dalal and Bill Triggs · year: 2005 · length: about 2 hours
- access: free | free online
- link: https://hal.archives-ouvertes.fr/inria-00548512

### Introduction
Counting edge directions in small cells gives a robust description for detecting people.

### Quiz
**Multiple choice.** What is counted in small cells?
- Edge directions ✓
- Colours only
- Nothing

**Multiple choice.** What is detected?
- People ✓
- Planets
- Nothing

**Multiple choice.** Who wrote “Histograms of oriented gradients for human detection”?
- Dalal and Triggs ✓
- Viola and Jones
- Canny

**Multiple choice.** When was “Histograms of oriented gradients for human detection” published?
- 2005 ✓
- 2001
- 2009

## ImageNet: a large-scale hierarchical image database
- id: cv12 · type: read · creator: Jia Deng, Fei-Fei Li and colleagues · year: 2009 · length: about 2 hours
- access: free | free online
- link: https://wordnet.cs.princeton.edu/papers/imagenet_cvpr09.pdf

### Introduction
Millions of images labelled into thousands of categories, which made large-scale learning possible.

### Quiz
**Multiple choice.** How many images does ImageNet hold?
- Millions ✓
- Hundreds
- Ten

**Multiple choice.** What did it make possible?
- Large-scale learning ✓
- Nothing
- Smaller cameras

**Multiple choice.** Who led the work?
- Jia Deng and Fei-Fei Li ✓
- Turk and Pentland
- Dalal and Triggs

**Multiple choice.** When was it released?
- 2009 ✓
- 2005
- 1966

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a face detector with a classic method and test its errors.
2. Why did hand-designed features give way to learned ones?
3. Audit a sample of ImageNet labels for mistakes.

---

# Stage 4: Deep Vision
level: Connoisseur
intent: Learning to see.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, deep-learning

This stage covers very deep networks, outlining structures in medical images, fast object detection, and transformers for images.

## Deep residual learning for image recognition
- id: cv13 · type: read · creator: Kaiming He and colleagues · year: 2015 · length: about 3 hours
- access: free | free online

### Introduction
Shortcut connections let networks with over a hundred layers train well, winning major benchmarks.

### Quiz
**Multiple choice.** What let very deep networks train?
- Shortcut connections ✓
- Bigger screens
- Nothing

**Multiple choice.** How many layers could they have?
- Over a hundred ✓
- Two
- None

**Multiple choice.** Who led “Deep residual learning for image recognition”?
- Kaiming He ✓
- Joseph Redmon
- Olaf Ronneberger

**Multiple choice.** When was “Deep residual learning for image recognition” published?
- 2015 ✓
- 2020
- 2009

## U-Net
- id: cv14 · type: read · creator: Olaf Ronneberger, Philipp Fischer and Thomas Brox · year: 2015 · length: about 2 hours
- access: free | free online

### Introduction
A network shaped like a U that outlines structures in medical images pixel by pixel, even with little training data.

### Quiz
**Multiple choice.** What does U-Net outline?
- Structures in medical images ✓
- Words in books
- Nothing

**Multiple choice.** What shape is the network?
- A U ✓
- A circle
- A star

**Multiple choice.** Does it need huge data?
- No, it works with little ✓
- Yes, always
- It needs none

**Multiple choice.** Who wrote “U-Net”?
- Ronneberger, Fischer and Brox ✓
- He and colleagues
- Viola and Jones

## You Only Look Once
- id: cv15 · type: read · creator: Joseph Redmon and colleagues · year: 2016 · length: about 2 hours
- access: free | free online

### Introduction
A detector that finds all objects in one pass over the image, fast enough for live video.

### Quiz
**Multiple choice.** How many passes does the detector make?
- One ✓
- A hundred
- None

**Multiple choice.** What is it fast enough for?
- Live video ✓
- Nothing
- Only paintings

**Multiple choice.** Who led “You Only Look Once”?
- Joseph Redmon ✓
- Kaiming He
- Alexey Dosovitskiy

**Multiple choice.** When was “You Only Look Once” published?
- 2016 ✓
- 2015
- 2001

## An image is worth 16x16 words
- id: cv16 · type: read · creator: Alexey Dosovitskiy and colleagues · year: 2020 · length: about 3 hours
- access: free | free online

### Introduction
Images split into patches and fed to a transformer match or beat convolutional networks when trained on enough data.

### Quiz
**Multiple choice.** What are images split into?
- Patches ✓
- Words
- Nothing

**Multiple choice.** Which model reads them?
- A transformer ✓
- A calculator
- None

**Multiple choice.** When does it do best?
- With enough data ✓
- With no data
- Never

**Multiple choice.** When was “An image is worth 16x16 words” published?
- 2020 ✓
- 2016
- 2004

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Fine-tune a pretrained network on your own photos.
2. Compare a detector's speed and accuracy on a video.
3. Why do residual connections help training?

---

# Stage 5: 3D, Video and Language
level: Specialist
intent: Beyond single images.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, 3d-graphics

This stage covers the geometry of many views, rebuilding a city from photos, linking images with text, and outlining any object.

## Multiple View Geometry in Computer Vision
- id: cv17 · type: read · creator: Richard Hartley and Andrew Zisserman · year: 2000 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard reference on cameras, epipolar geometry and reconstructing 3D scenes from several views.

### Quiz
**Multiple choice.** What does the book reconstruct?
- 3D scenes from several views ✓
- Music
- Nothing

**Multiple choice.** Which geometry does it cover?
- Epipolar geometry ✓
- Plate tectonics
- None

**Multiple choice.** Who are the authors?
- Hartley and Zisserman ✓
- Dalal and Triggs
- Torralba and Isola

**Multiple choice.** When was “Multiple View Geometry in Computer Vision” published?
- 2000 ✓
- 2015
- 1991

## Building Rome in a Day
- id: cv18 · type: read · creator: Sameer Agarwal and colleagues · year: 2009 · length: about 2 hours
- access: free | free online
- link: https://grail.cs.washington.edu/rome/rome_paper.pdf

### Introduction
Matching hundreds of thousands of tourist photos rebuilt 3D models of a city's landmarks.

### Quiz
**Multiple choice.** What photos were used?
- Tourist photos ✓
- Satellite only
- None

**Multiple choice.** What was rebuilt?
- 3D models of landmarks ✓
- A car
- Nothing

**Multiple choice.** Which city?
- Rome ✓
- Paris
- Tokyo

**Multiple choice.** Who led “Building Rome in a Day”?
- Sameer Agarwal ✓
- Kaiming He
- Paul Viola

## Learning transferable visual models from natural language supervision
- id: cv19 · type: read · creator: Alec Radford and colleagues · year: 2021 · length: about 3 hours
- access: free | free online

### Introduction
CLIP learned from images paired with captions, so it can recognise new categories described in words.

### Quiz
**Multiple choice.** What did CLIP learn from?
- Images paired with captions ✓
- Sounds
- Nothing

**Multiple choice.** How can it recognise new categories?
- From words describing them ✓
- It can't
- By guessing

**Multiple choice.** Who led “Learning transferable visual models from natural language supervision”?
- Alec Radford ✓
- Sameer Agarwal
- Joseph Redmon

**Multiple choice.** When was “Learning transferable visual models from natural language supervision” published?
- 2021 ✓
- 2009
- 2000

## Segment Anything
- id: cv20 · type: read · creator: Alexander Kirillov and colleagues · year: 2023 · length: about 2 hours
- access: free | free online

### Introduction
A model and dataset of over a billion masks that outline objects in almost any image from a click or box.

### Quiz
**Multiple choice.** What does the model outline?
- Objects in almost any image ✓
- Only faces
- Nothing

**Multiple choice.** How many masks are in the dataset?
- Over a billion ✓
- Ten
- None

**Multiple choice.** How do you prompt it?
- With a click or box ✓
- By speaking
- You can't

**Multiple choice.** When was “Segment Anything” released?
- 2023 ✓
- 2021
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Reconstruct a small object in 3D from your own photos.
2. Use a vision-language model to search your photos by description.
3. What can't segmentation models do well yet?

---

# Stage 6: Vision in the World and Research
level: Expert
intent: Uses and harms.
gate: Score 70% or more across this stage's quizzes.
covers: computer-vision, medical-imaging

The final stage covers eye disease screening, poverty maps from satellites, face recognition errors across groups, and current research.

## Deep learning for diabetic retinopathy
- id: cv21 · type: read · creator: Varun Gulshan and colleagues, *JAMA* · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://research.google/pubs/pub45732/

### Introduction
A network matched eye specialists at spotting diabetic eye disease in retinal photos, though real clinics proved harder.

### Quiz
**Multiple choice.** What did the network spot?
- Diabetic eye disease ✓
- Broken bones
- Nothing

**Multiple choice.** Whom did it match in tests?
- Eye specialists ✓
- Children
- Nobody

**Multiple choice.** What proved harder?
- Real clinics ✓
- Nothing
- Training

**Multiple choice.** Which journal published it?
- *JAMA* ✓
- *Vogue*
- *Nature Physics*

## Combining satellite imagery and machine learning to predict poverty
- id: cv22 · type: read · creator: Neal Jean and colleagues, *Science* · year: 2016 · length: about 2 hours
- access: free | free online

### Introduction
Night lights and daytime satellite images helped estimate poverty in African countries where surveys are scarce.

### Quiz
**Multiple choice.** What did the images help estimate?
- Poverty ✓
- Rainfall only
- Nothing

**Multiple choice.** Where were surveys scarce?
- African countries studied ✓
- Nowhere
- Antarctica

**Multiple choice.** Which images were used?
- Night lights and daytime satellite images ✓
- Selfies
- None

**Multiple choice.** Which journal published “Combining satellite imagery and machine learning to predict poverty”?
- *Science* ✓
- *Vogue*
- *The Lancet*

## Face Recognition Vendor Test: demographic effects
- id: cv23 · type: read · creator: US National Institute of Standards and Technology · year: 2019 · length: about 3 hours
- access: free | free online
- link: https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf

### Introduction
Tests of many algorithms found error rates often differed by age, sex and race, varying widely between vendors.

### Quiz
**Multiple choice.** What differed across groups?
- Error rates ✓
- Nothing
- Camera prices

**Multiple choice.** Did vendors vary?
- Widely ✓
- Not at all
- Unknown

**Multiple choice.** Who ran the tests?
- NIST ✓
- A tabloid
- A football club

**Multiple choice.** When was the report published?
- 2019 ✓
- 2016
- 2009

## Reading current research
- id: cv24 · type: read · creator: CVF Open Access (CVPR, ICCV) and arXiv cs.CV · length: ongoing
- access: free | free online

### Introduction
Choose a question from this path and read a recent paper, noting its datasets, metrics and failure cases.

### Quiz
**Multiple choice.** What should you note in a vision paper?
- Datasets, metrics and failure cases ✓
- Only the title
- Nothing

**Multiple choice.** Where are vision preprints posted?
- arXiv cs.CV ✓
- A cookbook
- Nowhere

**Multiple choice.** Which conference papers are free via CVF?
- CVPR ✓
- None
- Only sports

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. What evidence should a medical vision tool need before use?
2. Should police use face recognition? Weigh the evidence.
3. Summarise a recent vision paper for a general reader.

---

# Final mastery check

Finishing all six stages makes you a capable student of computer vision. To earn the **Ascent Mastery: Computer Vision** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build project.** Build and evaluate a vision system for a real task.
3. **Fairness audit.** Test a vision model across groups or conditions and report gaps.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a phone find faces in a photo?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Machine learning | Stage 4 | The Machine learning path | Free + paid |
| Computer graphics | Stage 5 | The Computer graphics path | Free + paid |
| Robotics | Stage 5 | The Robotics path | Free + paid |

# Bridges to other subjects

- **Neuroscience:** how brains see.
- **Mathematics:** geometry and linear algebra.
- **Medicine:** imaging.
- **Geography:** satellite maps.
- **Law:** surveillance and privacy.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by computer vision researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
