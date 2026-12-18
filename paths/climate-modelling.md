---
path: Climate modelling
status: draft
version: 1
drafted: 2026-11-26
template: natural-sciences
---

# Climate modelling

How scientists build the Earth in a computer: from hand-calculated forecasts to energy balance models, the physics and numerics inside general circulation models, testing models against volcanoes and past climates, ensembles and uncertainty, and the race to kilometre-scale and machine learning models. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free classic papers, IPCC chapters, open journals and talks cover the core. You need school algebra and some calculus; the path explains the physics and numerical methods it uses, and simple models can be run in free software. The path also includes critics who warn against trusting models too far.

# About climate modelling

A climate model is a computer program that solves the equations of fluid flow, radiation and chemistry for the atmosphere, oceans, ice and land. Scientists use models to understand past climates, attribute recent changes and project what different emissions would bring.

This path starts with a history of climate computing and a talk by a leading modeller, studies the founding papers from radiative balance to stochastic models, learns how a model is built from simple to complex, tests models against eruptions and observations, explores ensembles, uncertainty and downscaling, and ends with the hot model problem, kilometre-scale models and current research.

**Trivia**
- Lewis Fry Richardson's hand-calculated forecast for a single six-hour period took him about six weeks, and it was badly wrong.
- Richardson imagined a forecast factory: 64,000 human computers in a giant hall, each working out the weather for one patch of the globe.
- In 1991 NASA scientists predicted that the Mount Pinatubo eruption would cool the Earth by about half a degree, and it did.
- The 1979 Charney report's range for climate sensitivity, 1.5 to 4.5°C, stayed almost unchanged for more than thirty years.

### Timeline
- **1922 · Lewis Fry Richardson** publishes his attempt at numerical weather prediction.
- **1950 · Jule Charney and colleagues** make the first computer forecast on ENIAC.
- **1956 · Norman Phillips** runs the first general circulation model.
- **1967 · Syukuro Manabe and Richard Wetherald** build a realistic radiative-convective model.
- **1969 · Manabe and Kirk Bryan** couple an ocean model to an atmosphere model.
- **1979 · The Charney report** estimates climate sensitivity at 1.5 to 4.5°C.
- **1992 · James Hansen's team** confirms its forecast of cooling after Pinatubo.
- **1995 · The Coupled Model Intercomparison Project** begins comparing models worldwide.
- **2005 · climateprediction.net** uses volunteers' home computers to run thousands of models.
- **2021 · Syukuro Manabe and Klaus Hasselmann** share the Nobel Prize in Physics.

# What you will be able to do

At the end of this path you will know climate modelling the way a strong undergraduate course expects. You will be able to:

- **Build simple models:** energy balance and radiative-convective models.
- **Explain model structure:** dynamical cores, grids, parameterisation and coupling.
- **Evaluate models:** observations, past climates, eruptions and intercomparison.
- **Handle uncertainty:** internal variability, model spread, scenarios and ensembles.
- **Judge frontiers and limits:** tuning, hot models, kilometre-scale and machine learning.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Climate scientists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: A planet in a computer.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, climate-change-science

Begin with a history of how climate models came to be trusted, a plain-language explainer, a talk by a leading modeller and the story of the first numerical forecasts.

## Computing the Climate: How We Know What We Know About Climate Change
- id: ri1 · type: read · creator: Steve M. Easterbrook · year: 2023 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A computer scientist who studied modelling labs tells the history of climate models and explains why scientists trust them.

### Quiz
**Multiple choice.** What does Easterbrook explain about climate models?
- Why scientists trust them ✓
- How to sell them
- Why they are useless

**Multiple choice.** What is Steve Easterbrook's background?
- Computer science ✓
- Fashion design
- Law

**Multiple choice.** What did Easterbrook study first-hand?
- Modelling labs ✓
- Football clubs
- Restaurants

**Multiple choice.** Which year was “Computing the Climate” published?
- 2023 ✓
- 2006
- 1979

## Q&A: How do climate models work?
- id: ri2 · type: read · creator: Carbon Brief · year: 2018 · length: about 2 hours
- access: free | free online

### Introduction
A long, clear explainer on grids, equations, parameterisations, supercomputers and how models are tested.

### Quiz
**Multiple choice.** What divides the world into boxes in a climate model?
- A grid ✓
- A map legend
- A fence

**Multiple choice.** What runs large climate models?
- Supercomputers ✓
- Pocket calculators
- Typewriters

**Multiple choice.** What represents processes smaller than a grid box?
- Parameterisations ✓
- Guesses by voters
- Nothing

**Multiple choice.** Which year did Carbon Brief publish its climate model explainer?
- 2018 ✓
- 2023
- 2005

## The emergent patterns of climate change
- id: ri3 · type: watch · creator: Gavin Schmidt, TED · year: 2014 · length: about 15 minutes
- access: free | free online
- link: https://www.ted.com/talks/gavin_schmidt_the_emergent_patterns_of_climate_change

### Introduction
A NASA climate modeller shows how realistic patterns such as storms and ocean currents emerge from basic physics in a model.

### Quiz
**Multiple choice.** Where did Gavin Schmidt work as a modeller?
- NASA ✓
- Google
- The BBC

**Multiple choice.** What emerges from basic physics in Schmidt's model?
- Realistic patterns such as storms ✓
- Random noise
- Nothing

**Multiple choice.** Where was the talk given?
- TED ✓
- The Oscars
- The UN Security Council

**Multiple choice.** Which year did Schmidt give his TED talk?
- 2014 ✓
- 2018
- 2005

## The Emergence of Numerical Weather Prediction: Richardson's Dream
- id: ri4 · type: read · creator: Peter Lynch · year: 2006 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A meteorologist reruns Richardson's failed 1922 forecast and shows how a small fix would have made it work.

### Quiz
**Multiple choice.** Whose failed forecast does Lynch rerun?
- Lewis Fry Richardson's ✓
- Isaac Newton's
- Charles Darwin's

**Multiple choice.** What does Lynch show about the failed forecast?
- A small fix would have made it work ✓
- It was correct
- It was fraud

**Multiple choice.** What is Peter Lynch's field?
- Meteorology ✓
- Botany
- Music

**Multiple choice.** Which year was “Richardson's Dream” published?
- 2006 ✓
- 1922
- 1950

---

# Stage 2: Founding Ideas
level: Explorer
intent: The physics behind the code.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, numerical-analysis

This stage covers the radiative-convective model, an ice-albedo energy balance model, climate as weather noise added up, and data assimilation and predictability.

## Thermal equilibrium of the atmosphere with a given distribution of relative humidity
- id: ri5 · type: read · creator: Syukuro Manabe and Richard Wetherald, *Journal of the Atmospheric Sciences* · year: 1967 · length: about 3 hours
- access: free | free online
- link: https://www.gfdl.noaa.gov/bibliography/related_files/sm6702.pdf

### Introduction
The first model to combine radiation and convection realistically, estimating about 2°C of warming for doubled CO₂.

### Quiz
**Multiple choice.** Which two processes did the Manabe–Wetherald model combine?
- Radiation and convection ✓
- Tides and volcanoes
- Sound and light

**Multiple choice.** About how much warming did it find for doubled CO₂?
- About 2°C ✓
- About 20°C
- No warming

**Multiple choice.** What did the model hold fixed, as its title says?
- Relative humidity ✓
- Population
- Sea ice

**Multiple choice.** Which year was the Manabe–Wetherald paper published?
- 1967 ✓
- 1950
- 1979

## The influence of solar radiation variations on the climate of the Earth
- id: ri6 · type: read · creator: Mikhail Budyko, *Tellus* · year: 1969 · length: about 2 hours
- access: free | free online
- link: https://doi.org/10.3402/tellusa.v21i5.10109

### Introduction
A Soviet climatologist's energy balance model, showing how ice reflecting sunlight can amplify change and even freeze the planet.

### Quiz
**Multiple choice.** What can amplify change in Budyko's model?
- Ice reflecting sunlight ✓
- Moonlight
- Earthquakes

**Multiple choice.** What extreme state can Budyko's model reach?
- A frozen planet ✓
- A boiling ocean
- A planet with no air

**Multiple choice.** What kind of model did Budyko use?
- An energy balance model ✓
- A clay model
- A weather balloon

**Multiple choice.** Which year was Budyko's solar radiation paper published?
- 1969 ✓
- 1976
- 1922

## Stochastic climate models, Part I: Theory
- id: ri7 · type: read · creator: Klaus Hasselmann, *Tellus* · year: 1976 · length: about 3 hours
- access: free | free online
- link: https://doi.org/10.3402/tellusa.v28i6.11316

### Introduction
Shows how fast, random weather can add up to slow climate swings, as the slow ocean integrates the noise.

### Quiz
**Multiple choice.** What does fast, random weather add up to, according to Hasselmann?
- Slow climate swings ✓
- Nothing
- Earthquakes

**Multiple choice.** Which slow part of the system integrates the noise?
- The ocean ✓
- The Moon
- Clouds

**Multiple choice.** Which prize did Hasselmann later share?
- The Nobel Prize in Physics ✓
- The Booker Prize
- An Oscar

**Multiple choice.** Which year was Hasselmann's stochastic climate paper published?
- 1976 ✓
- 1967
- 2005

## Atmospheric Modeling, Data Assimilation and Predictability
- id: ri8 · type: read · creator: Eugenia Kalnay · year: 2003 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook on numerical methods for the atmosphere, combining models with observations and the limits of predictability.

### Quiz
**Multiple choice.** What does data assimilation combine with models?
- Observations ✓
- Opinions
- Prices

**Multiple choice.** Which topic about forecast limits does Kalnay cover?
- Predictability ✓
- Poetry
- Tax law

**Multiple choice.** Who wrote “Atmospheric Modeling, Data Assimilation and Predictability”?
- Eugenia Kalnay ✓
- Peter Lynch
- Erica Thompson

**Multiple choice.** Which year was Kalnay's textbook published?
- 2003 ✓
- 1976
- 2018

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build a one-layer energy balance model in a spreadsheet.
2. Explain how ice-albedo feedback can create two stable climates.
3. Explain why a model can predict climate but not next month's weather.

---

# Stage 3: Building a Model
level: Reader
intent: From simple to complex.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, climate-dynamics

This stage covers a primer on the model hierarchy, a textbook on planetary climate, an essay on simulation and understanding, and one of the most widely used open models.

## A Climate Modelling Primer
- id: ri9 · type: read · creator: Kendal McGuffie and Ann Henderson-Sellers · year: 1987 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A gentle textbook moving from energy balance and one-dimensional models up to full general circulation models.

### Quiz
**Multiple choice.** Where does the primer start?
- Energy balance models ✓
- Full Earth system models
- Weather apps

**Multiple choice.** Where does the primer finish?
- General circulation models ✓
- Pocket calculators
- Paper maps

**Multiple choice.** Who co-wrote the primer with Kendal McGuffie?
- Ann Henderson-Sellers ✓
- Eugenia Kalnay
- Isaac Held

**Multiple choice.** Which year did “A Climate Modelling Primer” first appear?
- 1987 ✓
- 2003
- 2010

## Principles of Planetary Climate
- id: ri10 · type: read · creator: Raymond T. Pierrehumbert · year: 2010 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook building climate physics from first principles, applying it to Earth, early Earth and other planets.

### Quiz
**Multiple choice.** Which worlds besides today's Earth does Pierrehumbert study?
- Early Earth and other planets ✓
- Only cities
- Only oceans

**Multiple choice.** How does the book build climate physics?
- From first principles ✓
- From rumours
- From stock prices

**Multiple choice.** Who wrote “Principles of Planetary Climate”?
- Raymond Pierrehumbert ✓
- Klaus Hasselmann
- Steve Easterbrook

**Multiple choice.** Which year was “Principles of Planetary Climate” published?
- 2010 ✓
- 1987
- 2023

## The gap between simulation and understanding in climate modeling
- id: ri11 · type: read · creator: Isaac Held, *Bulletin of the American Meteorological Society* · year: 2005 · length: about 1 hour
- access: free | free online

### Introduction
Argues that complex models need a hierarchy of simpler models, as biology uses model organisms, to turn simulation into understanding.

### Quiz
**Multiple choice.** What does Held say complex models need alongside them?
- A hierarchy of simpler models ✓
- Bigger screens
- Fewer scientists

**Multiple choice.** What in biology does Held compare simple models to?
- Model organisms ✓
- Hospitals
- Fossils

**Multiple choice.** Who wrote “The gap between simulation and understanding”?
- Isaac Held ✓
- Gavin Schmidt
- Ed Hawkins

**Multiple choice.** Which year was Held's essay on the modelling gap published?
- 2005 ✓
- 2015
- 1995

## The Community Earth System Model: A Framework for Collaborative Research
- id: ri12 · type: read · creator: James Hurrell and colleagues, *Bulletin of the American Meteorological Society* · year: 2013 · length: about 2 hours
- access: free | free online

### Introduction
Describes a freely available model of atmosphere, ocean, land and sea ice, developed by a US centre and used by scientists worldwide.

### Quiz
**Multiple choice.** Which parts does the Community Earth System Model couple?
- Atmosphere, ocean, land and sea ice ✓
- Only the atmosphere
- Only cities

**Multiple choice.** Can scientists anywhere download the model?
- Yes ✓
- No
- Only US soldiers

**Multiple choice.** Who led the CESM framework paper?
- James Hurrell ✓
- Isaac Held
- Peter Lynch

**Multiple choice.** Which year was the CESM framework paper published?
- 2013 ✓
- 2005
- 1995

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Place five models on a hierarchy from simplest to most complex.
2. Explain what parameterisation means with a cloud example.
3. Explain why couplers are needed to join ocean and atmosphere models.

---

# Stage 4: Testing Models
level: Connoisseur
intent: How we know they work.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, atmospheric-science

This stage covers a famous forecast after a volcanic eruption, the worldwide model comparison project, the IPCC's evaluation chapter and the hidden craft of tuning.

## Potential climate impact of Mount Pinatubo eruption
- id: ri13 · type: read · creator: James Hansen, Andrew Lacis, Reto Ruedy and Makiko Sato, *Geophysical Research Letters* · year: 1992 · length: about 2 hours
- access: free | free online
- link: https://ntrs.nasa.gov/citations/19920041613

### Introduction
Predicted a temporary global cooling of about half a degree after the 1991 eruption, which observations then confirmed.

### Quiz
**Multiple choice.** How much cooling did Hansen's team predict?
- About half a degree ✓
- About ten degrees
- None at all

**Multiple choice.** How long did the predicted Pinatubo cooling last?
- A few years ✓
- Forever
- One hour

**Multiple choice.** Which country is Mount Pinatubo in?
- The Philippines ✓
- Iceland
- Italy

**Multiple choice.** Which year was the Pinatubo forecast paper published?
- 1992 ✓
- 1979
- 2005

## Overview of the Coupled Model Intercomparison Project Phase 6 (CMIP6) experimental design and organization
- id: ri14 · type: read · creator: Veronika Eyring and colleagues, *Geoscientific Model Development* · year: 2016 · length: about 3 hours
- access: free | free online
- link: https://gmd.copernicus.org/articles/9/1937/2016/gmd-9-1937-2016.html

### Introduction
Explains how dozens of modelling centres run the same experiments so their results can be compared and shared openly.

### Quiz
**Multiple choice.** Why do centres run the same experiments in CMIP?
- So results can be compared ✓
- To save electricity
- For a prize

**Multiple choice.** Which phase of the project does the paper describe?
- Phase 6 ✓
- Phase 1
- Phase 20

**Multiple choice.** Who led the CMIP6 overview?
- Veronika Eyring ✓
- Ed Hawkins
- Erica Thompson

**Multiple choice.** Which year was the CMIP6 overview published?
- 2016 ✓
- 1995
- 2022

## Evaluation of Climate Models
- id: ri15 · type: read · creator: Gregory Flato and colleagues, IPCC Fifth Assessment, Working Group I, Chapter 9 · year: 2013 · length: about 6 hours
- access: free | free online
- link: https://www.ipcc.ch/site/assets/uploads/2018/02/WG1AR5_Chapter09_FINAL.pdf

### Introduction
The IPCC's chapter comparing models with observed temperature, rainfall, ice and past climates, noting strengths and weaknesses.

### Quiz
**Multiple choice.** What does the evaluation chapter compare models with?
- Observations and past climates ✓
- Novels
- Opinion polls

**Multiple choice.** Which IPCC assessment contains this chapter?
- The Fifth ✓
- The First
- The Tenth

**Multiple choice.** Which chapter number is the evaluation chapter?
- Chapter 9 ✓
- Chapter 1
- Chapter 30

**Multiple choice.** Which year was the IPCC model evaluation chapter published?
- 2013 ✓
- 2021
- 2005

## The art and science of climate model tuning
- id: ri16 · type: read · creator: Frédéric Hourdin and colleagues, *Bulletin of the American Meteorological Society* · year: 2017 · length: about 2 hours
- access: free | free online

### Introduction
Describes how modellers adjust uncertain parameters to match observations, and calls for tuning to be documented openly.

### Quiz
**Multiple choice.** What do modellers adjust when tuning?
- Uncertain parameters ✓
- Their salaries
- The laws of physics

**Multiple choice.** What does the paper call for?
- Documenting tuning openly ✓
- Hiding tuning
- Banning models

**Multiple choice.** Who led the climate model tuning paper?
- Frédéric Hourdin ✓
- James Hansen
- Mikhail Budyko

**Multiple choice.** Which year was the climate model tuning paper published?
- 2017 ✓
- 2013
- 1992

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why the Pinatubo forecast was a strong test.
2. Describe three observations models are checked against.
3. Weigh whether tuning makes model agreement less convincing.

---

# Stage 5: Ensembles and Uncertainty
level: Specialist
intent: Many runs, many futures.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, mathematical-modelling

This stage covers the three sources of uncertainty, a volunteer computing experiment, large ensembles of one model and downscaling for regions.

## The potential to narrow uncertainty in regional climate predictions
- id: ri17 · type: read · creator: Ed Hawkins and Rowan Sutton, *Bulletin of the American Meteorological Society* · year: 2009 · length: about 2 hours
- access: free | free online

### Introduction
Splits uncertainty into internal variability, model differences and scenario choice, and shows how each matters over time.

### Quiz
**Multiple choice.** Which three sources of uncertainty do Hawkins and Sutton separate?
- Internal variability, model differences and scenarios ✓
- Wind, rain and snow
- Cost, time and staff

**Multiple choice.** Which source dominates late in the century?
- Scenario choice ✓
- Rounding errors
- Moon phases

**Multiple choice.** Who wrote the uncertainty paper with Rowan Sutton?
- Ed Hawkins ✓
- Isaac Held
- James Hurrell

**Multiple choice.** Which year was the Hawkins and Sutton paper published?
- 2009 ✓
- 2016
- 1976

## Uncertainty in predictions of the climate response to rising levels of greenhouse gases
- id: ri18 · type: read · creator: David Stainforth and colleagues, *Nature* · year: 2005 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
The first big result from climateprediction.net, where volunteers ran thousands of model versions and some showed very high sensitivity.

### Quiz
**Multiple choice.** Who ran the thousands of model versions?
- Volunteers on home computers ✓
- One supercomputer
- Nobody

**Multiple choice.** What did some model versions show?
- Very high sensitivity ✓
- Cooling only
- No change at all

**Multiple choice.** Which project produced Stainforth's result?
- climateprediction.net ✓
- SETI
- Wikipedia

**Multiple choice.** Which year was the climateprediction.net paper in *Nature*?
- 2005 ✓
- 2009
- 1995

## The Community Earth System Model (CESM) Large Ensemble Project
- id: ri19 · type: read · creator: Jennifer Kay and colleagues, *Bulletin of the American Meteorological Society* · year: 2015 · length: about 2 hours
- access: free | free online

### Introduction
Runs one model many times with tiny differences in starting conditions, revealing how much natural chaos shapes regional trends.

### Quiz
**Multiple choice.** What differs between runs in a large ensemble?
- Tiny starting conditions ✓
- The whole model
- The planet

**Multiple choice.** What does the ensemble reveal?
- How much natural chaos shapes trends ✓
- The price of oil
- Nothing new

**Multiple choice.** Who led the CESM Large Ensemble paper?
- Jennifer Kay ✓
- Veronika Eyring
- David Stainforth

**Multiple choice.** Which year was the CESM Large Ensemble paper published?
- 2015 ✓
- 2013
- 2005

## Addressing climate information needs at the regional level: the CORDEX framework
- id: ri20 · type: read · creator: Filippo Giorgi, Colin Jones and Ghassem Asrar, *WMO Bulletin* · year: 2009 · length: about 2 hours
- access: free | free online

### Introduction
Sets up a coordinated programme to downscale global models to regions such as Africa, South Asia and South America.

### Quiz
**Multiple choice.** What does CORDEX do with global models?
- Downscales them to regions ✓
- Deletes them
- Sells them

**Multiple choice.** Which region is an early CORDEX focus?
- Africa ✓
- The Moon
- Antarctica only

**Multiple choice.** Who led the CORDEX framework article?
- Filippo Giorgi ✓
- Ed Hawkins
- Jennifer Kay

**Multiple choice.** Which year was the CORDEX framework published?
- 2009 ✓
- 2019
- 1992

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the difference between model spread and internal variability.
2. Decide how many ensemble members a regional study needs.
3. Compare statistical and dynamical downscaling.

---

# Stage 6: Frontiers and Limits
level: Expert
intent: Where modelling is going.
gate: Score 70% or more across this stage's quizzes.
covers: climate-modelling, high-performance-computing

The final stage covers the hot model problem, plans for kilometre-scale digital twins of the Earth, a warning about trusting models too far and current research.

## Climate simulations: recognize the 'hot model' problem
- id: ri21 · type: read · creator: Zeke Hausfather, Kate Marvel, Gavin Schmidt, John Nielsen-Gammon and Mark Zelinka, *Nature* · year: 2022 · length: about 1 hour
- access: free | free online
- link: https://www.nature.com/articles/d41586-022-01192-2

### Introduction
Warns that some new models warm too much and that users should weight models by warming level rather than average them blindly.

### Quiz
**Multiple choice.** What is wrong with hot models?
- They warm too much ✓
- They are too cold
- They crash

**Multiple choice.** What should users do instead of averaging blindly?
- Weight models by warming level ✓
- Use only one model
- Ignore all models

**Multiple choice.** Which journal published the hot model comment?
- *Nature* ✓
- *Vogue*
- *Billboard*

**Multiple choice.** Which year was the hot model comment published?
- 2022 ✓
- 2016
- 2009

## Earth Virtualization Engines (EVE)
- id: ri22 · type: read · creator: Bjorn Stevens and colleagues, *Earth System Science Data* · year: 2024 · length: about 2 hours
- access: free | free online
- link: https://doi.org/10.5194/essd-16-2113-2024

### Introduction
Proposes an international effort to build kilometre-scale climate models and share their information as a global public good.

### Quiz
**Multiple choice.** At what scale should the proposed models run?
- Kilometre scale ✓
- Continental scale only
- Galaxy scale

**Multiple choice.** How should the information be shared?
- As a global public good ✓
- Sold to the highest bidder
- Kept secret

**Multiple choice.** Who led the Earth Virtualization Engines proposal?
- Bjorn Stevens ✓
- Gavin Schmidt
- Kendal McGuffie

**Multiple choice.** Which year was the Earth Virtualization Engines proposal published?
- 2024 ✓
- 2013
- 2005

## Escape from Model Land
- id: ri23 · type: read · creator: Erica Thompson · year: 2022 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A mathematician warns that models in climate, finance and pandemics carry their makers' values, and that we must leave model land to decide well.

### Quiz
**Multiple choice.** What does Thompson say models carry?
- Their makers' values ✓
- No assumptions
- Only facts

**Multiple choice.** Which fields besides climate does Thompson discuss?
- Finance and pandemics ✓
- Ballet and opera
- Gardening and chess

**Multiple choice.** What must we do to decide well, says Thompson?
- Leave model land ✓
- Trust every model
- Stop thinking

**Multiple choice.** Which year was “Escape from Model Land” published?
- 2022 ✓
- 2010
- 2016

## Reading current research
- id: ri24 · type: read · creator: *Geoscientific Model Development*, *Journal of Advances in Modeling Earth Systems* and arXiv · length: ongoing
- access: free-and-paid | both named journals are open access

### Introduction
Choose a question from this path and read a recent paper, noting the model used, its resolution, the experiments run and how results were checked.

### Quiz
**Multiple choice.** What should you note in a climate modelling paper?
- Model, resolution, experiments and checks ✓
- Only the title
- Nothing

**Multiple choice.** Which open journal on model development is named here?
- *Geoscientific Model Development* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Are both named journals open access?
- Yes ✓
- No
- Only one of them

**Multiple choice.** Which preprint server is named here?
- arXiv ✓
- Netflix
- Instagram

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why some CMIP6 models run hot.
2. Weigh the costs and benefits of kilometre-scale models.
3. Summarise a recent modelling paper for a city planner.

---

# Final mastery check

Finishing all six stages makes you a capable student of climate modelling. To earn the **Ascent Mastery: Climate modelling** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build a model.** Code an energy balance model and test its sensitivity to CO₂ and albedo.
3. **Analyse model output.** Compare two CMIP models for one region and explain their differences.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can you predict climate if you can't predict the weather?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Climate science | Stage 1 | The Climate science path | Free + paid |
| Meteorology | Stage 2 | The Meteorology path | Free + paid |
| Numerical analysis | Stage 2 | The Numerical analysis path | Free + paid |

# Bridges to other subjects

- **Computing:** supercomputers and code.
- **Mathematics:** differential equations.
- **Policy:** scenarios for decisions.
- **Insurance:** risk projections.
- **Philosophy:** models and truth.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by climate scientists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
