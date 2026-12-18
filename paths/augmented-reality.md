---
path: Augmented reality
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Augmented reality

Technology that lays digital images and sound over the real world: its definitions and history, how devices track and understand space, uses in games, schools, factories and medicine, shared and mobile AR, privacy and safety, and visions of a world where reality is always annotated. About 90 to 130 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free classic papers, free short films, a free course and free surveys cover the core. School algebra helps; basic programming helps in later stages. A smartphone with free AR apps and free development tools is enough to begin.

# About augmented reality

Augmented reality, or AR, combines the real world with computer-generated content that lines up with it in real time, through phones, tablets, glasses or headsets. It is used in games, navigation, education, surgery, maintenance and shopping, and it raises new questions about attention, privacy and shared space.

This path starts with films, a textbook and a free course, learns the founding definitions and first systems, studies tracking and perception, explores applications in play, learning and work, looks at shared, mobile and secure AR, and ends with visions of the future, the ethics of realism and current research.

**Trivia**
- In 1901 L. Frank Baum imagined spectacles that showed a letter on people's foreheads revealing their character.
- The term “augmented reality” is credited to Boeing researcher Thomas Caudell, around 1990.
- Pokémon Go was downloaded hundreds of millions of times within months of its 2016 launch.
- Virtual advertising boards and offside lines on football broadcasts are everyday examples of augmented reality.

### Timeline
- **1901 · L. Frank Baum** imagines character-revealing spectacles in *The Master Key*.
- **1968 · Ivan Sutherland** builds a head-mounted display with see-through graphics.
- **1990 · Thomas Caudell** coins the term “augmented reality” at Boeing.
- **1992 · Louis Rosenberg** builds Virtual Fixtures, an early immersive AR system.
- **1994 · Paul Milgram and Fumio Kishino** describe the reality–virtuality continuum.
- **1998 · Television broadcasters** begin drawing virtual lines on live sports pictures.
- **1999 · Hirokazu Kato** releases the ARToolKit tracking library.
- **2007 · Georg Klein and David Murray** track a camera without markers in real time with PTAM.
- **2016 · Niantic** launches Pokémon Go.
- **2024 · Apple** releases the Vision Pro headset.

# What you will be able to do

At the end of this path you will understand augmented reality the way a strong university course expects. You will be able to:

- **Define AR:** the reality–virtuality continuum and the key features of AR.
- **Explain tracking:** markers, SLAM, registration and calibration.
- **Design for perception:** depth, occlusion, comfort and attention.
- **Build simple AR:** a working phone app that places content in a room.
- **Judge impact:** applications, privacy, security and ethics.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. AR researchers and developers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Seeing a layered world.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, virtual-reality

Begin with a short film of an overloaded future city, a standard textbook, a free course from Google and a Japanese animated series about children with AR glasses.

## Hyper-Reality
- id: qli1 · type: watch · creator: Keiichi Matsuda · year: 2016 · length: about 6 minutes
- access: free | free online
- link: https://vimeo.com/166807261

### Introduction
A short film of a day in a future city so full of AR adverts, games and points that the real world almost disappears.

### Quiz
**Multiple choice.** What almost disappears in Matsuda's “Hyper-Reality”?
- The real world ✓
- The internet
- The sun

**Multiple choice.** In which city was “Hyper-Reality” filmed?
- Medellín ✓
- Tokyo
- London

**Multiple choice.** What fills the city in “Hyper-Reality”?
- AR adverts, games and points ✓
- Trees
- Silence

**Multiple choice.** Which year goes with “Hyper-Reality”?
- 2016 ✓
- 2012
- 2007

## Augmented Reality: Principles and Practice
- id: qli2 · type: read · creator: Dieter Schmalstieg and Tobias Höllerer · year: 2016 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook on displays, tracking, calibration, rendering and interaction for augmented reality.

### Quiz
**Multiple choice.** Which topic does Schmalstieg and Höllerer's textbook cover besides displays?
- Tracking ✓
- Cooking
- Gardening

**Multiple choice.** What kind of book is “Augmented Reality: Principles and Practice”?
- A textbook ✓
- A novel
- A travel guide

**Multiple choice.** Who co-wrote the textbook with Dieter Schmalstieg?
- Tobias Höllerer ✓
- Mark Billinghurst
- Keiichi Matsuda

**Multiple choice.** Which year goes with “Augmented Reality: Principles and Practice”?
- 2016 ✓
- 2007
- 2022

## Introduction to Augmented Reality and ARCore
- id: qli3 · type: course · creator: Google AR & VR on Coursera · length: about 8 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/ar

### Introduction
A short course on the basics of AR on phones, how ARCore senses motion and surfaces, and how to plan an AR app.

### Quiz
**Multiple choice.** Which toolkit does Google's AR course introduce?
- ARCore ✓
- ARToolKit
- OpenCV

**Multiple choice.** What does ARCore sense besides the phone's motion?
- Surfaces ✓
- Smells
- Heartbeats

**Multiple choice.** Which devices does the ARCore course focus on?
- Phones ✓
- Televisions
- Washing machines

**Multiple choice.** Can you audit Google's AR course for free?
- Yes ✓
- No
- Only in California

## Dennō Coil (Coil — A Circle of Children)
- id: qli4 · type: watch · creator: Mitsuo Iso · year: 2007 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A Japanese animated series about children whose AR glasses show a hidden digital layer over their city.

### Quiz
**Multiple choice.** What do the children wear in “Dennō Coil”?
- AR glasses ✓
- Space suits
- Roller skates

**Multiple choice.** Which country produced “Dennō Coil”?
- Japan ✓
- Colombia
- Germany

**Multiple choice.** Who directed “Dennō Coil”?
- Mitsuo Iso ✓
- Keiichi Matsuda
- Hayao Miyazaki

**Multiple choice.** Which year goes with “Dennō Coil”?
- 2007 ✓
- 2016
- 1999

---

# Stage 2: Origins and Definitions
level: Explorer
intent: What counts as AR.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, human-computer-interaction

This stage covers the reality–virtuality continuum, the classic definition of AR, the paper that named it and an early system that guided repairs.

## A taxonomy of mixed reality visual displays
- id: qli5 · type: read · creator: Paul Milgram and Fumio Kishino · year: 1994 · length: about 2 hours
- access: free | free online

### Introduction
Milgram and Kishino place displays on a continuum from the fully real to the fully virtual, with mixed reality in between.

### Quiz
**Multiple choice.** What do Milgram and Kishino place displays on?
- A continuum from real to virtual ✓
- A price list
- A map of Japan

**Multiple choice.** What lies between the fully real and fully virtual, by Milgram and Kishino?
- Mixed reality ✓
- Nothing
- Pure fiction

**Multiple choice.** Which country was Fumio Kishino working in?
- Japan ✓
- Canada
- Brazil

**Multiple choice.** Which year goes with Milgram and Kishino's taxonomy?
- 1994 ✓
- 1997
- 1990

## A survey of augmented reality
- id: qli6 · type: read · creator: Ronald Azuma · year: 1997 · length: about 3 hours
- access: free | free online
- link: https://www.cs.unc.edu/~azuma/azuma_AR.html

### Introduction
Azuma defines AR by three features: it combines real and virtual, is interactive in real time and is registered in 3D.

### Quiz
**Multiple choice.** How many defining features of AR does Azuma give?
- Three ✓
- One
- Ten

**Multiple choice.** Which feature means virtual objects line up with the real world in 3D?
- Registration ✓
- Compression
- Translation

**Multiple choice.** Which feature says AR must respond as you move?
- Interactive in real time ✓
- Printed on paper
- Recorded in advance

**Multiple choice.** Which year goes with Azuma's survey?
- 1997 ✓
- 1994
- 2007

## Augmented reality: an application of heads-up display technology to manual manufacturing processes
- id: qli7 · type: read · creator: Thomas Caudell and David Mizell · year: 1992 · length: about 2 hours
- access: free-and-paid | free summaries online

### Introduction
Boeing researchers proposed head-worn displays to guide workers building aircraft wiring, naming augmented reality.

### Quiz
**Multiple choice.** Which company did Caudell and Mizell work for?
- Boeing ✓
- Apple
- Niantic

**Multiple choice.** Which task did Caudell and Mizell's displays guide?
- Building aircraft wiring ✓
- Cooking dinner
- Driving taxis

**Multiple choice.** What did the paper give a name to?
- Augmented reality ✓
- The internet
- Virtual money

**Multiple choice.** Which year goes with Caudell and Mizell's paper?
- 1992 ✓
- 1990
- 1999

## Knowledge-based augmented reality
- id: qli8 · type: read · creator: Steven Feiner, Blair MacIntyre and Dorée Seligmann · year: 1993 · length: about 2 hours
- access: free-and-paid | free copies online

### Introduction
The KARMA system showed a user how to maintain a laser printer, choosing what to display with rules about the task.

### Quiz
**Multiple choice.** Which machine did the KARMA system help maintain?
- A laser printer ✓
- A jet engine
- A car

**Multiple choice.** How did KARMA choose what to display?
- With rules about the task ✓
- At random
- By asking a stranger

**Multiple choice.** What does KARMA stand for, broadly?
- Knowledge-based AR for maintenance assistance ✓
- Karaoke machine
- A type of music

**Multiple choice.** Which year goes with Feiner and colleagues' KARMA paper?
- 1993 ✓
- 1997
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Place ten devices you know on Milgram and Kishino's continuum.
2. Test three phone AR apps against Azuma's three features.
3. Design a step-by-step AR guide for a simple repair at home.

---

# Stage 3: Tracking and Perception
level: Reader
intent: Knowing where things are.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, computer-vision

This stage covers marker tracking with ARToolKit, tracking and mapping at the same time, single-camera SLAM and the perceptual problems of AR.

## Marker tracking and HMD calibration for a video-based augmented reality conferencing system
- id: qli9 · type: read · creator: Hirokazu Kato and Mark Billinghurst · year: 1999 · length: about 2 hours
- access: free | free online
- link: https://www.hitl.washington.edu/artoolkit/Papers/IWAR99.kato.pdf

### Introduction
Kato and Billinghurst track square black markers with a camera, the method behind the widely used ARToolKit.

### Quiz
**Multiple choice.** What do Kato and Billinghurst track with a camera?
- Square black markers ✓
- Stars
- Faces only

**Multiple choice.** Which widely used library came from Kato and Billinghurst's method?
- ARToolKit ✓
- ARCore
- Unity

**Multiple choice.** Which application did Kato and Billinghurst's system support?
- Conferencing ✓
- Banking
- Farming

**Multiple choice.** Which year goes with the ARToolKit paper?
- 1999 ✓
- 1994
- 2007

## Parallel Tracking and Mapping for Small AR Workspaces
- id: qli10 · type: read · creator: Georg Klein and David Murray · year: 2007 · length: about 2 hours
- access: free | free online

### Introduction
PTAM split camera tracking and map building into two parallel threads, allowing AR without markers on ordinary hardware.

### Quiz
**Multiple choice.** Into how many parallel threads did PTAM split its work?
- Two ✓
- Ten
- One

**Multiple choice.** What did PTAM no longer need?
- Markers ✓
- A camera
- Electricity

**Multiple choice.** What do the letters PTAM stand for?
- Parallel Tracking and Mapping ✓
- Personal Travel and Maps
- Photo Tagging and Marking

**Multiple choice.** Which year goes with the PTAM paper?
- 2007 ✓
- 1999
- 2016

## MonoSLAM: Real-time single camera SLAM
- id: qli11 · type: read · creator: Andrew Davison and colleagues · year: 2007 · length: about 3 hours
- access: free-and-paid | free copies online

### Introduction
MonoSLAM builds a map and tracks a single moving camera at the same time, in real time.

### Quiz
**Multiple choice.** How many cameras does MonoSLAM use?
- One ✓
- Two
- Twelve

**Multiple choice.** What does SLAM stand for?
- Simultaneous localisation and mapping ✓
- Slow lighting and modelling
- Sound level and music

**Multiple choice.** How fast does MonoSLAM run?
- In real time ✓
- Once a week
- Only offline

**Multiple choice.** Which year goes with the MonoSLAM journal paper?
- 2007 ✓
- 1999
- 2013

## Perceptual issues in augmented reality revisited
- id: qli12 · type: read · creator: Ernst Kruijff, J. Edward Swan II and Steven Feiner · year: 2010 · length: about 2 hours
- access: free | free online
- link: https://ed-swan.github.io/publications/papers/2010_Kruijff-etal_Perceptual-Issues_ISMAR.pdf

### Introduction
A catalogue of ways AR can mislead the eye, from wrong depth cues and occlusion to glare and colour problems.

### Quiz
**Multiple choice.** What do Kruijff, Swan and Feiner catalogue?
- Ways AR can mislead the eye ✓
- AR companies
- AR prices

**Multiple choice.** Which problem concerns virtual objects wrongly appearing in front of real ones?
- Occlusion ✓
- Inflation
- Gravity

**Multiple choice.** Which kind of cues can AR get wrong?
- Depth cues ✓
- Musical cues
- Theatre cues

**Multiple choice.** Which year goes with the perceptual issues paper?
- 2010 ✓
- 2007
- 1997

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Print a marker and track it with a free AR library.
2. Explain how a phone knows where the floor is.
3. Test an AR app for depth and occlusion problems and report them.

---

# Stage 4: AR at Play, School and Work
level: Connoisseur
intent: Applications and effects.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, mobile-computing

This stage covers what Pokémon Go did to walking, AR in education, a broad book on AR uses and a short film about AR in dating.

## Influence of Pokémon Go on Physical Activity: Study and Implications
- id: qli13 · type: read · creator: Tim Althoff, Ryen White and Eric Horvitz · year: 2016 · length: about 1 hour
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC5174727

### Introduction
Using wearable data, the study found Pokémon Go players walked about a quarter more steps in the following month.

### Quiz
**Multiple choice.** Which game did Althoff, White and Horvitz study?
- Pokémon Go ✓
- Minecraft
- Tetris

**Multiple choice.** By about how much did players' steps increase?
- About a quarter ✓
- About ten times
- Not at all

**Multiple choice.** What kind of data did the study use?
- Wearable activity data ✓
- Bank records
- School grades

**Multiple choice.** Which year goes with the Pokémon Go activity study?
- 2016 ✓
- 2013
- 2020

## Current status, opportunities and challenges of augmented reality in education
- id: qli14 · type: read · creator: Hsin-Kai Wu, Silvia Wen-Yu Lee, Hsin-Yi Chang and Jyh-Chong Liang · year: 2013 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Researchers in Taiwan review how AR helps learners see invisible things and the challenges teachers face using it.

### Quiz
**Multiple choice.** Where were Wu and colleagues based?
- Taiwan ✓
- Norway
- Colombia

**Multiple choice.** What can AR help learners see, by Wu and colleagues?
- Invisible things ✓
- Their exam answers
- Nothing new

**Multiple choice.** Who faces challenges using AR, by Wu and colleagues?
- Teachers ✓
- Pilots
- Farmers

**Multiple choice.** Which year goes with Wu and colleagues' review?
- 2013 ✓
- 2016
- 2007

## Augmented Reality: Where We Will All Live
- id: qli15 · type: read · creator: Jon Peddie · year: 2017 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A broad book on AR's history, hardware and uses in medicine, industry, the military and everyday life.

### Quiz
**Multiple choice.** Which field does Peddie cover among AR's uses?
- Medicine ✓
- Ancient poetry
- Pottery

**Multiple choice.** What does Peddie's book cover besides uses?
- Hardware and history ✓
- Recipes
- Sports results

**Multiple choice.** Who wrote “Augmented Reality: Where We Will All Live”?
- Jon Peddie ✓
- Ronald Azuma
- Keiichi Matsuda

**Multiple choice.** Which year goes with Peddie's book?
- 2017 ✓
- 2013
- 2022

## Sight
- id: qli16 · type: watch · creator: Eran May-raz and Daniel Lazo · year: 2012 · length: about 8 minutes
- access: free | free online
- link: https://vimeo.com/46304267

### Introduction
A short film in which AR contact lenses turn everyday life, and a date, into a game with points.

### Quiz
**Multiple choice.** What does the AR in the film “Sight” turn a date into?
- A game with points ✓
- A business meeting
- A concert

**Multiple choice.** What form does the AR device take in “Sight”?
- Contact lenses ✓
- A helmet
- A watch

**Multiple choice.** Who made the short film “Sight”?
- Eran May-raz and Daniel Lazo ✓
- Mitsuo Iso
- Keiichi Matsuda

**Multiple choice.** Which year goes with the film “Sight”?
- 2012 ✓
- 2016
- 2007

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design an AR lesson that shows something invisible, such as air flow.
2. Interview someone who plays an AR game about how it changes their routines.
3. Write a short story about a helpful AR device and one about a harmful one.

---

# Stage 5: Shared, Mobile and Secure
level: Specialist
intent: AR with other people.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, computer-graphics

This stage covers 3D teleportation of people, security and privacy for AR, a survey of mobile AR and a review of ten years of AR research.

## Holoportation: Virtual 3D Teleportation in Real-time
- id: qli17 · type: read · creator: Sergio Orts-Escolano and colleagues (Microsoft) · year: 2016 · length: about 2 hours
- access: free | free online

### Introduction
Many cameras capture a person in 3D and send them live to a remote AR headset, so people can meet as life-size holograms.

### Quiz
**Multiple choice.** What does Holoportation send to a remote headset?
- A live 3D capture of a person ✓
- A letter
- A photo album

**Multiple choice.** Which company's researchers built Holoportation?
- Microsoft ✓
- Boeing
- Niantic

**Multiple choice.** How large do people appear in Holoportation?
- Life-size ✓
- Thumb-sized
- Building-sized

**Multiple choice.** Which year goes with the Holoportation paper?
- 2016 ✓
- 2010
- 2022

## Security and privacy for augmented reality systems
- id: qli18 · type: read · creator: Franziska Roesner, Tadayoshi Kohno and David Molnar · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://homes.cs.washington.edu/~franzi/pdf/arsec-cacm2014-preprint.pdf

### Introduction
AR devices see and record everything around them, which creates new risks for users and for bystanders.

### Quiz
**Multiple choice.** Who besides users faces new risks from AR, by Roesner and colleagues?
- Bystanders ✓
- Satellites
- Fish

**Multiple choice.** Why do AR devices raise privacy risks?
- They see and record their surroundings ✓
- They are heavy
- They are cheap

**Multiple choice.** Which magazine published Roesner, Kohno and Molnar's article?
- Communications of the ACM ✓
- Vogue
- The Economist

**Multiple choice.** Which year goes with the AR security article?
- 2014 ✓
- 2007
- 2020

## Mobile augmented reality survey: from where we are to where we go
- id: qli19 · type: read · creator: Dimitris Chatzopoulos, Carlos Bermejo, Zhanpeng Huang and Pan Hui · year: 2017 · length: about 4 hours
- access: free | free online
- link: https://doi.org/10.1109/ACCESS.2017.2698164

### Introduction
A survey of AR on phones and wearables, covering hardware, tracking, networks and apps, from a team in Hong Kong.

### Quiz
**Multiple choice.** Which devices does the mobile AR survey cover besides phones?
- Wearables ✓
- Washing machines
- Cars only

**Multiple choice.** Where was Pan Hui's team based?
- Hong Kong ✓
- Oslo
- Lima

**Multiple choice.** Which topic does the mobile AR survey cover?
- Networks ✓
- Poetry
- Fashion

**Multiple choice.** Which year goes with the mobile AR survey?
- 2017 ✓
- 2014
- 2010

## Revisiting trends in augmented reality research: a review of the 2nd decade of ISMAR (2008–2017)
- id: qli20 · type: read · creator: Kangsoo Kim, Mark Billinghurst, Gerd Bruder, Henry Been-Lirn Duh and Gregory Welch · year: 2018 · length: about 3 hours
- access: free-and-paid | free copies online
- link: https://par.nsf.gov/biblio/10105851

### Introduction
A review of ten years of papers at the main AR conference, showing which topics grew and which challenges remain.

### Quiz
**Multiple choice.** How many years of conference papers do Kim and colleagues review?
- Ten ✓
- Two
- Fifty

**Multiple choice.** Which conference's papers do Kim and colleagues review?
- ISMAR ✓
- The Olympics
- CES

**Multiple choice.** What does the review show about topics?
- Which grew and which challenges remain ✓
- Only the authors' names
- Nothing

**Multiple choice.** Which year goes with Kim and colleagues' ISMAR review?
- 2018 ✓
- 2008
- 2014

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Plan a shared AR meeting and list what must be captured and sent.
2. List five privacy risks of AR glasses for bystanders and one fix for each.
3. Chart which AR topics grew in the ISMAR review.

---

# Stage 6: Futures and Ethics
level: Expert
intent: Living in layered reality.
gate: Score 70% or more across this stage's quizzes.
covers: augmented-reality, virtual-reality

The final stage covers a novel of a fully augmented world, a philosopher's case that virtual things are real, the ethics of realism and current research.

## Rainbows End
- id: qli21 · type: read · creator: Vernor Vinge · year: 2006 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A science fiction novel set in a near future where wearable AR is everywhere, following a poet who recovers from Alzheimer's disease.

### Quiz
**Multiple choice.** Which illness has the poet in “Rainbows End” recovered from?
- Alzheimer's disease ✓
- Measles
- A broken leg

**Multiple choice.** Which technology is everywhere in Vinge's novel?
- Wearable AR ✓
- Steam engines
- Typewriters

**Multiple choice.** Which prize did “Rainbows End” win?
- The Hugo Award ✓
- The Nobel Prize
- An Oscar

**Multiple choice.** Which year goes with “Rainbows End”?
- 2006 ✓
- 2016
- 1999

## Reality+
- id: qli22 · type: read · creator: David Chalmers · year: 2022 · length: about 14 hours
- access: paid | buy, or borrow from a library

### Introduction
A philosopher argues that virtual and augmented worlds are genuine realities, and asks how we should live in them.

### Quiz
**Multiple choice.** What does Chalmers argue about virtual worlds in “Reality+”?
- They are genuine realities ✓
- They do not exist
- They are illegal

**Multiple choice.** What is David Chalmers by profession?
- A philosopher ✓
- A game designer
- A surgeon

**Multiple choice.** Which question does “Reality+” ask about virtual worlds?
- How we should live in them ✓
- How much they cost
- Who owns the trademark

**Multiple choice.** Which year goes with “Reality+”?
- 2022 ✓
- 2016
- 2006

## The Ethics of Realism in Virtual and Augmented Reality
- id: qli23 · type: read · creator: Mel Slater and colleagues · year: 2020 · length: about 2 hours
- access: free | free online
- link: https://doi.org/10.3389/frvir.2020.00001

### Introduction
As AR and VR become more realistic, the authors warn of risks such as manipulation and harm, and suggest ethical guidelines.

### Quiz
**Multiple choice.** What growing quality of AR and VR do Slater and colleagues examine?
- Realism ✓
- Price
- Weight

**Multiple choice.** Which risk do Slater and colleagues warn about?
- Manipulation ✓
- Sunburn
- Flooding

**Multiple choice.** What do Slater and colleagues suggest?
- Ethical guidelines ✓
- Banning computers
- Nothing

**Multiple choice.** Which year goes with the ethics of realism paper?
- 2020 ✓
- 2014
- 2007

## Reading current research
- id: qli24 · type: read · creator: IEEE ISMAR and IEEE VR proceedings · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path, such as tracking or privacy, and read a recent paper, noting how it was tested with people.

### Quiz
**Multiple choice.** Which IEEE symposium is the main venue for augmented reality research?
- ISMAR ✓
- Eurovision
- Wimbledon

**Multiple choice.** What should you note in an AR research paper?
- How it was tested with people ✓
- Only the title
- The font

**Multiple choice.** Which IEEE conference covers both virtual and augmented reality?
- IEEE VR ✓
- IEEE Power
- IEEE Oceans

**Multiple choice.** Do many AR papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Write a code of conduct for wearing AR glasses in public.
2. Debate with a friend whether an AR object can be real.
3. Summarise a recent ISMAR paper for a general audience.

---

# Final mastery check

Finishing all six stages makes you a capable student of augmented reality. To earn the **Ascent Mastery: Augmented reality** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build project.** Make a working phone AR app that places and anchors content in a real room.
3. **User study.** Test your app with five people and report problems with tracking, comfort and understanding.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does my phone keep a virtual chair on the floor?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Computer vision | Stage 3 | The Computer vision path | Free + paid |
| Human–computer interaction | Stage 2 | The Human–computer interaction path | Free + paid |
| Computer graphics | Stage 5 | The Computer graphics path | Free + paid |

# Bridges to other subjects

- **Medicine:** guided surgery.
- **Education:** seeing the invisible.
- **Architecture:** buildings before they are built.
- **Games:** play in real places.
- **Philosophy:** what is real.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by AR researchers and developers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
