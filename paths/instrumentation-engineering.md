---
path: Instrumentation engineering
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Instrumentation engineering

How engineers measure the world: units and standards, uncertainty and calibration, sensors for temperature, strain and pressure, signals, noise and data conversion, instruments that run and protect industrial plants, and new quantum and wireless sensors. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free standards, a free textbook, application notes and open papers cover the core. You need school algebra and basic electricity; uncertainty sums and simple circuits are explained as you go. Examples come from laboratories, factories and plants in many countries.

# About instrumentation engineering

Instrumentation engineering is the design and use of instruments that measure and record quantities such as temperature, pressure, flow, strain and level. Instrumentation engineers choose sensors, turn their signals into reliable data, calibrate them against standards and build the measurement and safety systems that industry, science and medicine depend on.

This path starts with the history of measurement, the SI and a free textbook, learns uncertainty and the vocabulary of metrology, studies sensors and signal conditioning, covers noise, shielding and data conversion, looks at process instruments and safety systems, and ends with the new SI, quantum sensing, wireless sensor networks and current research.

**Trivia**
- Since 2019 the kilogram has been defined by the Planck constant, not by a metal cylinder kept near Paris.
- A thermocouple is simply two different metals joined together; heating the joint makes a tiny voltage.
- Industrial 4–20 mA signals start at 4 mA, not zero, so a broken wire showing 0 mA is easy to spot.
- The best optical atomic clocks would drift by less than a second over the age of the universe.

### Timeline
- **1714 · Daniel Gabriel Fahrenheit** makes a reliable mercury thermometer.
- **1799 · France** adopts platinum standards for the metre and the kilogram.
- **1821 · Thomas Seebeck** discovers the thermoelectric effect behind thermocouples.
- **1843 · Charles Wheatstone** popularises the bridge circuit for measuring resistance.
- **1875 · Seventeen nations** sign the Metre Convention.
- **1938 · Edward Simmons and Arthur Ruge** invent the bonded wire strain gauge.
- **1955 · Louis Essen and Jack Parry** build the first accurate caesium atomic clock.
- **1960 · The International System of Units (SI)** is adopted.
- **1993 · The Guide to the Expression of Uncertainty in Measurement** is first published.
- **2019 · The SI base units** are redefined using fixed constants of nature.

# What you will be able to do

At the end of this path you will understand instrumentation the way a strong undergraduate course expects. You will be able to:

- **Use units and standards:** the SI, traceability and calibration.
- **Calculate uncertainty:** Type A and Type B estimates and combined uncertainty.
- **Choose sensors:** thermocouples, strain gauges, pressure and flow devices.
- **Condition signals:** bridges, amplifiers, noise, shielding and data conversion.
- **Design plant instruments:** P&ID symbols, 4–20 mA loops and safety instrumented systems.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Instrumentation engineers and metrologists from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why measurement matters.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, control-engineering

Begin with a history of measurement, the official guide to the SI, a free course on sensor circuits and a free textbook written for technicians.

## Beyond Measure: The Hidden History of Measurement
- id: ty1 · type: read · creator: James Vincent · year: 2022 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A journalist traces measurement from ancient Egyptian cubits and Nile gauges to the metric system and the 2019 redefinition of the SI.

### Quiz
**Multiple choice.** Which ancient unit does Vincent's history begin with?
- The Egyptian cubit ✓
- The light year
- The megabyte

**Multiple choice.** Which modern event closes Vincent's story?
- The 2019 redefinition of the SI ✓
- The first moon landing
- The invention of radio

**Multiple choice.** Who wrote “Beyond Measure: The Hidden History of Measurement”?
- James Vincent ✓
- Jacob Fraden
- Béla Lipták

**Multiple choice.** Which year was “Beyond Measure” published?
- 2022 ✓
- 2012
- 2002

## The International System of Units (SI Brochure)
- id: ty2 · type: read · creator: Bureau International des Poids et Mesures (BIPM) · year: 2019 · length: about 4 hours
- access: free | free online
- link: https://www.bipm.org/en/si-brochure-9

### Introduction
The official description of the SI, whose seven base units are now defined by fixing the values of seven constants of nature.

### Quiz
**Multiple choice.** How many base units does the SI Brochure describe?
- Seven ✓
- Three
- Twelve

**Multiple choice.** What now defines the SI base units?
- Fixed values of constants of nature ✓
- Metal objects in Paris
- A king's foot

**Multiple choice.** Which bureau publishes the SI Brochure?
- BIPM ✓
- NASA
- WHO

**Multiple choice.** Which year was the ninth edition of the SI Brochure published?
- 2019 ✓
- 1960
- 2009

## Sensors and Sensor Circuit Design
- id: ty3 · type: course · creator: James Zweighaft, University of Colorado Boulder (Coursera) · length: about 25 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/sensors-circuit-interface

### Introduction
A free course on how common sensors such as thermistors, thermocouples and accelerometers work and how to wire them into circuits.

### Quiz
**Multiple choice.** Which sensors does the Boulder course cover?
- Thermistors, thermocouples and accelerometers ✓
- Telescopes only
- Microphones only

**Multiple choice.** What do learners design in the Boulder course besides choosing sensors?
- Sensor circuits ✓
- Bridges
- Websites

**Multiple choice.** Who teaches “Sensors and Sensor Circuit Design”?
- James Zweighaft ✓
- Tony Kuphaldt
- Henry Ott

**Multiple choice.** Is the Boulder sensors course free to audit?
- Yes ✓
- No
- Only in Colorado

## Lessons in Industrial Instrumentation
- id: ty4 · type: read · creator: Tony R. Kuphaldt · year: 2008 · length: about 60 hours
- access: free | free online
- link: https://ibiblio.org/kuphaldt/socratic/sinst/doc/liii.html

### Introduction
A free, openly licensed textbook used to train technicians, covering pressure, level, flow and temperature measurement, control valves and loops.

### Quiz
**Multiple choice.** Which kind of licence does Kuphaldt's textbook use?
- An open licence ✓
- A secret licence
- A pay-per-page licence

**Multiple choice.** Which measurement does Kuphaldt's textbook cover?
- Level ✓
- Shoe size
- Musical pitch only

**Multiple choice.** Who wrote “Lessons in Industrial Instrumentation”?
- Tony Kuphaldt ✓
- James Vincent
- Paul Gruhn

**Multiple choice.** Which year did Kuphaldt begin publishing his instrumentation textbook?
- 2008 ✓
- 1998
- 2018

---

# Stage 2: Measurement Science
level: Explorer
intent: Uncertainty, words and calibration.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, statistics

This stage covers the international guide to uncertainty, the vocabulary of metrology, a measurement textbook and a classic book on data and errors.

## Guide to the Expression of Uncertainty in Measurement (GUM)
- id: ty5 · type: read · creator: Joint Committee for Guides in Metrology (JCGM 100:2008) · year: 2008 · length: about 8 hours
- access: free | free online
- link: https://www.bipm.org/en/doi/10.59161/jcgm100-2008e

### Introduction
The world standard for stating measurement uncertainty, separating Type A estimates from statistics and Type B estimates from other information.

### Quiz
**Multiple choice.** How are Type A uncertainty estimates made, in the GUM?
- From statistics of repeated readings ✓
- By guessing
- From the price

**Multiple choice.** How are Type B estimates made, in the GUM?
- From other information such as certificates ✓
- From horoscopes
- From colour

**Multiple choice.** Which committee publishes the GUM?
- Joint Committee for Guides in Metrology ✓
- International Olympic Committee
- UN Security Council

**Multiple choice.** Which year is the current GUM edition, JCGM 100?
- 2008 ✓
- 1993
- 2019

## International Vocabulary of Metrology (VIM)
- id: ty6 · type: read · creator: Joint Committee for Guides in Metrology (JCGM 200:2012) · year: 2012 · length: about 4 hours
- access: free | free online
- link: https://www.bipm.org/en/doi/10.59161/jcgm200-2012

### Introduction
Defines the exact meanings of terms such as accuracy, precision, calibration and traceability so that laboratories everywhere speak the same language.

### Quiz
**Multiple choice.** Which term does the VIM define?
- Traceability ✓
- Marketing
- Recipe

**Multiple choice.** Why does the VIM matter to laboratories?
- So everyone uses terms the same way ✓
- To set prices
- To choose uniforms

**Multiple choice.** What does the abbreviation VIM stand for in English?
- International Vocabulary of Metrology ✓
- Very Important Measurement
- Virtual Instrument Manual

**Multiple choice.** Which year was the third edition of the VIM published?
- 2012 ✓
- 2002
- 1993

## Measurement and Instrumentation: Theory and Application
- id: ty7 · type: read · creator: Alan S. Morris and Reza Langari · year: 2016 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A university textbook on the static and dynamic behaviour of instruments, errors, calibration and the main sensors.

### Quiz
**Multiple choice.** Which two kinds of instrument behaviour does Morris and Langari's textbook describe?
- Static and dynamic ✓
- Happy and sad
- Old and new

**Multiple choice.** Which task, essential to trusting instruments, does the textbook cover?
- Calibration ✓
- Painting
- Selling

**Multiple choice.** Who wrote “Measurement and Instrumentation” with Reza Langari?
- Alan Morris ✓
- Philip Bevington
- Jacob Fraden

**Multiple choice.** Which year was the second edition of Morris and Langari's textbook published?
- 2016 ✓
- 2006
- 1996

## Data Reduction and Error Analysis for the Physical Sciences
- id: ty8 · type: read · creator: Philip R. Bevington and D. Keith Robinson · year: 2003 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic guide to propagating errors, fitting lines and curves by least squares and testing fits with chi-square.

### Quiz
**Multiple choice.** Which fitting method is central to Bevington and Robinson's book?
- Least squares ✓
- Coin tossing
- Guesswork

**Multiple choice.** Which test checks a fit in Bevington and Robinson's book?
- Chi-square ✓
- A driving test
- An eye test

**Multiple choice.** Who wrote “Data Reduction and Error Analysis” with Keith Robinson?
- Philip Bevington ✓
- Alan Morris
- John B. Johnson

**Multiple choice.** Which year was the third edition of Bevington's error analysis book published?
- 2003 ✓
- 1969
- 2013

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Combine three uncertainty sources for a thermometer reading.
2. Explain the difference between accuracy and precision with an example.
3. Fit a straight line to calibration data and state its uncertainty.

---

# Stage 3: Sensors
level: Reader
intent: Turning the physical world into signals.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, mechatronics

This stage covers a large handbook of sensors, a textbook on signal conditioning, the standard thermocouple tables and a free guide to strain gauges.

## Handbook of Modern Sensors
- id: ty9 · type: read · creator: Jacob Fraden · year: 2016 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
Explains the physics behind sensors for light, heat, force, motion, chemicals and more, with design examples.

### Quiz
**Multiple choice.** What does Fraden's handbook explain behind each sensor?
- The physics ✓
- The price history
- The inventor's diet

**Multiple choice.** Which quantity can sensors in Fraden's handbook detect?
- Light ✓
- Happiness
- Luck

**Multiple choice.** Who wrote “Handbook of Modern Sensors”?
- Jacob Fraden ✓
- John Webster
- Karl Hoffmann

**Multiple choice.** Which year was the fifth edition of “Handbook of Modern Sensors” published?
- 2016 ✓
- 2006
- 1996

## Sensors and Signal Conditioning
- id: ty10 · type: read · creator: Ramón Pallás-Areny and John G. Webster · year: 2001 · length: about 35 hours
- access: paid | buy, or borrow from a library

### Introduction
Groups sensors into resistive, reactive and self-generating types and shows the bridges and amplifiers that make their signals usable.

### Quiz
**Multiple choice.** Which three groups of sensors do Pallás-Areny and Webster use?
- Resistive, reactive and self-generating ✓
- Big, small and medium
- Cheap, dear and free

**Multiple choice.** Which circuit helps make a resistive sensor's signal usable?
- A bridge ✓
- A doorbell
- A fuse box

**Multiple choice.** Who wrote “Sensors and Signal Conditioning” with Ramón Pallás-Areny?
- John Webster ✓
- Jacob Fraden
- Robert Walden

**Multiple choice.** Which year was the second edition of “Sensors and Signal Conditioning” published?
- 2001 ✓
- 1991
- 2011

## Temperature-Electromotive Force Reference Functions and Tables for the Letter-Designated Thermocouple Types (NIST Monograph 175)
- id: ty11 · type: read · creator: G. W. Burns and colleagues, US National Institute of Standards and Technology · year: 1993 · length: about 3 hours
- access: free | free online
- link: https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf

### Introduction
The reference tables that turn a thermocouple's voltage into temperature for standard types such as K, J and T.

### Quiz
**Multiple choice.** What do the NIST Monograph 175 tables convert into temperature?
- Thermocouple voltage ✓
- Air pressure
- Light colour

**Multiple choice.** Which letter names a standard thermocouple type in the tables?
- K ✓
- Z
- Q

**Multiple choice.** Which institute published Monograph 175?
- US National Institute of Standards and Technology ✓
- Pasteur Institute
- Max Planck Institute

**Multiple choice.** Which year was NIST Monograph 175 published?
- 1993 ✓
- 1983
- 2003

## An Introduction to Measurements using Strain Gages
- id: ty12 · type: read · creator: Karl Hoffmann, HBM · year: 1989 · length: about 10 hours
- access: free | free online

### Introduction
A free guide to choosing, gluing, wiring and reading strain gauges, which change resistance as a part stretches.

### Quiz
**Multiple choice.** What changes in a strain gauge as a part stretches?
- Its resistance ✓
- Its colour
- Its smell

**Multiple choice.** Which step in using strain gauges does Hoffmann's guide cover?
- Gluing them to the part ✓
- Painting the part
- Weighing the factory

**Multiple choice.** Who wrote “An Introduction to Measurements using Strain Gages”?
- Karl Hoffmann ✓
- John Webster
- Béla Lipták

**Multiple choice.** Which year was Hoffmann's strain gauge guide published?
- 1989 ✓
- 1938
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Choose a sensor to measure oven temperature up to 1,000 °C and justify it.
2. Convert a thermocouple voltage to temperature using the NIST tables.
3. Design a quarter-bridge circuit for a strain gauge.

---

# Stage 4: Signals, Noise and Conversion
level: Connoisseur
intent: From weak signals to clean data.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, signal-processing

This stage covers the discovery of thermal noise, a book on interference and shielding, a survey of analogue-to-digital converters and a free note on lock-in amplifiers.

## Thermal Agitation of Electricity in Conductors
- id: ty13 · type: read · creator: John B. Johnson, *Physical Review* · year: 1928 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Showed that every resistor makes random voltage noise that grows with its resistance and temperature, setting a limit on weak measurements.

### Quiz
**Multiple choice.** What did Johnson find grows with resistance and temperature?
- Random voltage noise ✓
- Battery life
- Signal speed

**Multiple choice.** What does thermal noise limit?
- Weak measurements ✓
- Building height
- Rainfall

**Multiple choice.** Who wrote “Thermal Agitation of Electricity in Conductors”?
- John B. Johnson ✓
- Henry Ott
- Robert Walden

**Multiple choice.** Which year was Johnson's thermal noise paper published?
- 1928 ✓
- 1948
- 1908

## Electromagnetic Compatibility Engineering
- id: ty14 · type: read · creator: Henry W. Ott · year: 2009 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical book on grounding, shielding and filtering so that instruments neither pick up nor give off interference.

### Quiz
**Multiple choice.** Which three methods does Ott teach against interference?
- Grounding, shielding and filtering ✓
- Painting, polishing and pricing
- Shouting, waiting and hoping

**Multiple choice.** What must instruments avoid doing, besides picking up interference?
- Giving off interference ✓
- Using electricity
- Being measured

**Multiple choice.** Who wrote “Electromagnetic Compatibility Engineering”?
- Henry Ott ✓
- John Johnson
- Tony Kuphaldt

**Multiple choice.** Which year was “Electromagnetic Compatibility Engineering” published?
- 2009 ✓
- 1999
- 2019

## Analog-to-digital converter survey and analysis
- id: ty15 · type: read · creator: Robert H. Walden, *IEEE Journal on Selected Areas in Communications* · year: 1999 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Compared converters of the day and showed that timing jitter and noise limit how fast and how finely a signal can be digitised.

### Quiz
**Multiple choice.** Which kind of device does Walden survey?
- Analogue-to-digital converters ✓
- Electric motors
- Loudspeakers

**Multiple choice.** What limits converters, according to Walden?
- Timing jitter and noise ✓
- Paint colour
- Cable length only

**Multiple choice.** Who wrote the analogue-to-digital converter survey?
- Robert Walden ✓
- Henry Ott
- Ramón Pallás-Areny

**Multiple choice.** Which year was Walden's converter survey published?
- 1999 ✓
- 1989
- 2009

## About Lock-In Amplifiers (Application Note 3)
- id: ty16 · type: read · creator: Stanford Research Systems · length: about 1 hour
- access: free | free online
- link: https://www.thinksrs.com/downloads/PDFs/ApplicationNotes/AboutLIAs.pdf

### Introduction
Explains phase-sensitive detection, which uses a reference frequency to pull a tiny signal out of much larger noise.

### Quiz
**Multiple choice.** What does a lock-in amplifier use to find a tiny signal?
- A reference frequency ✓
- A magnifying glass
- A random guess

**Multiple choice.** What name is given to the method in the note?
- Phase-sensitive detection ✓
- Colour matching
- Weight lifting

**Multiple choice.** Which company wrote the lock-in amplifier application note?
- Stanford Research Systems ✓
- Rolls-Royce
- Nestlé

**Multiple choice.** Is the lock-in amplifier note free online?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Calculate the thermal noise of a 10 kΩ resistor at room temperature.
2. Explain how a shielded twisted pair reduces interference.
3. Choose the sampling rate and resolution for a vibration sensor.

---

# Stage 5: Process Instruments and Safety
level: Specialist
intent: Instruments that run and protect plants.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, safety-engineering

This stage covers the main handbook of process measurement, safety instrumented systems, the standard symbols for instrument diagrams and the HART protocol.

## Instrument Engineers' Handbook, Volume 1: Process Measurement and Analysis
- id: ty17 · type: read · creator: Béla G. Lipták (editor) · year: 2003 · length: about 80 hours
- access: paid | buy, or borrow from a library

### Introduction
A huge reference on measuring flow, level, pressure, temperature and composition in plants, written by hundreds of practising engineers.

### Quiz
**Multiple choice.** Which kind of setting is Lipták's handbook about?
- Industrial plants ✓
- Hospitals only
- Kitchens

**Multiple choice.** Who wrote the chapters of Lipták's handbook?
- Hundreds of practising engineers ✓
- One student
- Novelists

**Multiple choice.** Who edited the “Instrument Engineers' Handbook”?
- Béla Lipták ✓
- Paul Gruhn
- Alan Morris

**Multiple choice.** Which year was the fourth edition of Lipták's process measurement volume published?
- 2003 ✓
- 1993
- 2013

## Safety Instrumented Systems: Design, Analysis, and Justification
- id: ty18 · type: read · creator: Paul Gruhn and Harry Cheddie · year: 2006 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Explains how to design independent instrument systems that shut a plant down safely, and how to choose a safety integrity level.

### Quiz
**Multiple choice.** What do safety instrumented systems do in an emergency?
- Shut the plant down safely ✓
- Speed it up
- Sound music

**Multiple choice.** What does SIL stand for in Gruhn and Cheddie's book?
- Safety integrity level ✓
- Signal input line
- Standard industrial lever

**Multiple choice.** Who wrote “Safety Instrumented Systems” with Harry Cheddie?
- Paul Gruhn ✓
- Béla Lipták
- Karl Hoffmann

**Multiple choice.** Which year was the second edition of “Safety Instrumented Systems” published?
- 2006 ✓
- 1996
- 2016

## ANSI/ISA-5.1: Instrumentation Symbols and Identification
- id: ty19 · type: read · creator: International Society of Automation · year: 2009 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard letters and bubbles used on piping and instrument diagrams, such as FT for a flow transmitter.

### Quiz
**Multiple choice.** What does the tag FT mean under ISA-5.1?
- Flow transmitter ✓
- Fire truck
- Fast timer

**Multiple choice.** On which kind of drawing are ISA-5.1 symbols used?
- Piping and instrument diagrams ✓
- Street maps
- Sheet music

**Multiple choice.** Which society publishes ISA-5.1?
- International Society of Automation ✓
- Royal Society
- Audubon Society

**Multiple choice.** Which year was the current ISA-5.1 standard issued?
- 2009 ✓
- 1999
- 2019

## HART Communication Protocol
- id: ty20 · type: read · creator: FieldComm Group · length: about 2 hours
- access: free | free online

### Introduction
Explains how HART sends digital information on top of an ordinary 4–20 mA signal, so one pair of wires carries both.

### Quiz
**Multiple choice.** What does HART add on top of a 4–20 mA signal?
- Digital information ✓
- Extra power for lights
- Music

**Multiple choice.** How many pairs of wires does HART need for both signals?
- One ✓
- Ten
- None

**Multiple choice.** Which group looks after the HART protocol?
- FieldComm Group ✓
- World Bank Group
- Hanseatic League

**Multiple choice.** Is the HART protocol overview free online?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw a P&ID for a tank with level control using ISA symbols.
2. Choose a safety integrity level for an overfill protection system.
3. Explain why a 4–20 mA loop starts at 4 mA.

---

# Stage 6: Futures and Research
level: Expert
intent: New standards and new sensors.
gate: Score 70% or more across this stage's quizzes.
covers: instrumentation-engineering, quantum-physics

The final stage covers how the SI was rebuilt on constants of nature, quantum sensing, wireless sensor networks and current research.

## The revision of the SI: the result of three decades of progress in metrology
- id: ty21 · type: read · creator: Michael Stock, Richard Davis, Estefanía de Mirandés and Martin Milton, *Metrologia* · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://doi.org/10.1088/1681-7575/ab0013

### Introduction
Explains how the kilogram, ampere, kelvin and mole were redefined in 2019 using fixed constants, measured with tools such as the Kibble balance.

### Quiz
**Multiple choice.** Which instrument helped redefine the kilogram?
- The Kibble balance ✓
- The sundial
- The barometer

**Multiple choice.** Which unit was redefined in 2019 besides the kilogram?
- The kelvin ✓
- The foot
- The cup

**Multiple choice.** Who led the *Metrologia* paper on the revised SI?
- Michael Stock ✓
- Christian Degen
- Ian Akyildiz

**Multiple choice.** Which year was the paper on the revision of the SI published?
- 2019 ✓
- 2009
- 1999

## Quantum sensing
- id: ty22 · type: read · creator: Christian Degen, Friedemann Reinhard and Paola Cappellaro, *Reviews of Modern Physics* · year: 2017 · length: about 6 hours
- access: free | free preprint online
- link: https://arxiv.org/abs/1611.02427

### Introduction
Reviews sensors that use quantum effects, such as defects in diamond and atomic clocks, to measure fields and time with extreme sensitivity.

### Quiz
**Multiple choice.** Which material's defects are used in some quantum sensors?
- Diamond ✓
- Wood
- Glass wool

**Multiple choice.** What do quantum sensors measure with extreme sensitivity?
- Fields and time ✓
- Taste and smell
- Wealth

**Multiple choice.** Who led the review “Quantum sensing”?
- Christian Degen ✓
- Michael Stock
- Robert Walden

**Multiple choice.** Which year was the “Quantum sensing” review published?
- 2017 ✓
- 2007
- 2022

## Wireless sensor networks: a survey
- id: ty23 · type: read · creator: Ian F. Akyildiz, Weilian Su, Yogesh Sankarasubramaniam and Erdal Cayirci, *Computer Networks* · year: 2002 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
A much-cited survey of networks of small, battery-powered sensors that measure and pass data to each other by radio.

### Quiz
**Multiple choice.** How do the sensors in Akyildiz's survey pass data?
- By radio ✓
- By post
- By pigeon

**Multiple choice.** What usually powers the small sensors in the survey?
- Batteries ✓
- Steam
- Wind only

**Multiple choice.** Who led “Wireless sensor networks: a survey”?
- Ian Akyildiz ✓
- Paola Cappellaro
- Henry Ott

**Multiple choice.** Which year was the wireless sensor networks survey published?
- 2002 ✓
- 1992
- 2012

## Reading current research
- id: ty24 · type: read · creator: *Measurement Science and Technology* and *IEEE Transactions on Instrumentation and Measurement* · length: ongoing
- access: free-and-paid | some articles are open access

### Introduction
Choose a question from this path and read a recent paper, noting the quantity measured, the uncertainty claimed and how the instrument was calibrated.

### Quiz
**Multiple choice.** What should you note in an instrumentation paper?
- Quantity, uncertainty and calibration ✓
- Only the title
- Nothing

**Multiple choice.** Which IOP journal is named here for measurement research?
- *Measurement Science and Technology* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** Which IEEE journal is named here?
- *IEEE Transactions on Instrumentation and Measurement* ✓
- *IEEE Spectrum Kids*
- *Sports Engineering*

**Multiple choice.** Are some instrumentation articles open access?
- Yes ✓
- No
- Only in 1950

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why fixing constants makes units more stable.
2. Weigh the promise of quantum sensors for medicine.
3. Summarise a recent instrumentation paper for a plant manager.

---

# Final mastery check

Finishing all six stages makes you a capable student of instrumentation engineering. To earn the **Ascent Mastery: Instrumentation engineering** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Uncertainty budget.** Build a full uncertainty budget for one real measurement.
3. **Instrument design.** Specify sensors, signal conditioning and a P&ID for a small process.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does a digital thermometer know the temperature?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Control engineering | Stage 5 | The Control engineering path | Free + paid |
| Signal processing | Stage 4 | The Signal processing path | Free + paid |
| Electronics | Stage 3 | The Electronics path | Free + paid |

# Bridges to other subjects

- **Physics:** units and constants.
- **Statistics:** uncertainty.
- **Electronics:** circuits and noise.
- **Chemical engineering:** process plants.
- **Medicine:** clinical measurement.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by instrumentation engineers and metrologists from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
