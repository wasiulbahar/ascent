---
path: Electronics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Electronics

How electronic circuits work and how to build them: voltage, current and resistance, components and circuit analysis, semiconductors and transistors, analogue and digital electronics, microcontrollers and embedded systems, and the global chip industry. About 250 to 300 hours over ten to twelve months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free textbooks, circuit simulators and university courses cover the core, and you can learn without buying parts. When you build real circuits, use low voltages only: **never work on mains electricity**.

# About electronics

Electronics is the science and engineering of circuits that control electricity to process signals and information: from radios and amplifiers to computers, phones and sensors. It rests on physics, maths and careful practical skill.

This path begins with how electricity works and simple circuits, teaches circuit analysis, explains semiconductors and transistors, studies analogue electronics, follows digital logic to microcontrollers, and ends with embedded systems and the chip industry.

**Trivia**
- The first transistor was built at Bell Labs in 1947 by John Bardeen, Walter Brattain and William Shockley.
- A modern smartphone chip can contain over 15 billion transistors.
- Moore's law, from 1965, predicted the number of transistors on a chip would double roughly every two years.
- Taiwan's TSMC makes most of the world's most advanced chips.

### Timeline
- **1827 · Georg Ohm** publishes his law of current and resistance.
- **1904 · John Ambrose Fleming** invents the vacuum tube diode.
- **1947 · The transistor** is invented at Bell Labs.
- **1958–59 · Jack Kilby and Robert Noyce** invent the integrated circuit.
- **1965 · Gordon Moore** makes his famous prediction.
- **1971 · The Intel 4004** the first commercial microprocessor.
- **1987 · TSMC** is founded in Taiwan.
- **2005 · Arduino** makes microcontrollers easy for beginners.
- **2012 · Raspberry Pi** launches a cheap computer for learning.
- **2020s · Chips** become a focus of geopolitics.

# What you will be able to do

At the end of this path you will know electronics the way a strong first year of a university electronics course expects. You will be able to:

- **Analyse circuits:** Ohm's law, Kirchhoff's laws, series and parallel.
- **Explain components:** resistors, capacitors, inductors, diodes and transistors.
- **Design simple analogue circuits:** dividers, filters and amplifiers.
- **Build digital logic:** gates, binary, flip-flops and microcontrollers.
- **Discuss the chip industry:** manufacturing, supply chains, e-waste and geopolitics.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Electronics engineers and educators from more than one country will confirm them before the path is published. Low-voltage practice only.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Electricity and simple circuits.
gate: Score 70% or more across this stage's quizzes.
covers: electronics-engineering, electrical-and-electronic-engineering, analog-electronics

Electronics begins with simple circuits. This stage gives you a free textbook, a hands-on book, a circuit simulator, and a history of the computer chip.

## All About Circuits (Volume I: DC)
- id: el1 · type: read · creator: Tony R. Kuphaldt and All About Circuits · length: about 15 hours
- access: free | free online

### Introduction
A free textbook explaining voltage, current, resistance and simple DC circuits in plain language.

### Quiz
**Multiple choice.** What is voltage?
- The electrical push that drives current ✓
- The flow of charge
- Resistance

**Multiple choice.** What is current?
- The flow of electric charge ✓
- A battery
- A wire colour

**Multiple choice.** What does resistance do?
- Opposes current ✓
- Creates charge
- Nothing

**Multiple choice.** Is the textbook free?
- Yes ✓
- No
- Only for engineers

## Make: Electronics
- id: el2 · type: read · creator: Charles Platt · year: 2009 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A hands-on book that teaches by doing: building simple circuits with batteries, LEDs, switches and transistors, and learning from mistakes.

### Quiz
**Multiple choice.** How does *Make: Electronics* teach?
- By building circuits ✓
- Only by reading
- By watching films

**Multiple choice.** Which component lights up?
- An LED ✓
- A resistor
- A capacitor

**Multiple choice.** What is safe for beginners to use?
- Low-voltage batteries ✓
- Mains electricity
- Lightning

**Multiple choice.** Who wrote it?
- Charles Platt ✓
- Horowitz and Hill
- Kuphaldt

## Circuit simulators
- id: el3 · type: course · creator: Falstad Circuit Simulator and Tinkercad Circuits · length: about 5 hours
- access: free | free online
- link: https://falstad.com/circuit/

### Introduction
Free browser simulators that show current flowing through circuits, so you can experiment safely.

### Quiz
**Multiple choice.** What do simulators let you do?
- Experiment with circuits safely ✓
- Cook
- Nothing

**Multiple choice.** What does the Falstad simulator show?
- Current flowing through circuits ✓
- Weather
- Maps

**Multiple choice.** Do you need hardware to start?
- No ✓
- Yes, always
- Only expensive kits

**Multiple choice.** Are the simulators free?
- Yes ✓
- No
- Only for schools

## Crystal Fire: The Invention of the Transistor
- id: el4 · type: read · creator: Michael Riordan and Lillian Hoddeson · year: 1997 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of how Bardeen, Brattain and Shockley invented the transistor at Bell Labs in 1947, starting the information age.

### Quiz
**Multiple choice.** Where was the transistor invented?
- Bell Labs ✓
- MIT
- Cambridge

**Multiple choice.** Who invented it?
- Bardeen, Brattain and Shockley ✓
- Edison
- Tesla

**Multiple choice.** In which year was the transistor invented?
- 1947 ✓
- 1904
- 1971

**Multiple choice.** What age did it start?
- The information age ✓
- The Stone Age
- The steam age

---

# Stage 2: Circuit Analysis
level: Explorer
intent: Laws and techniques.
gate: Score 70% or more across this stage's quizzes.
covers: electrical-and-electronic-engineering, analog-electronics, electronics-engineering

This stage teaches analysis: Ohm's and Kirchhoff's laws, series and parallel circuits, capacitors and inductors, and AC circuits.

## Circuits and electronics
- id: el5 · type: course · creator: MIT OpenCourseWare 6.002 and Khan Academy electrical engineering · length: about 30 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/

### Introduction
Free courses on Ohm's law, Kirchhoff's laws, node analysis, and Thévenin equivalents.

### Quiz
**Multiple choice.** What does Ohm's law state?
- Voltage equals current times resistance ✓
- Power equals mass times speed
- Charge is always zero

**Multiple choice.** What does Kirchhoff's current law say?
- Current into a node equals current out ✓
- Current always increases
- Nothing

**Multiple choice.** What is a node?
- A point where components connect ✓
- A battery
- A switch

**Multiple choice.** Are these courses free?
- Yes ✓
- No
- Only for MIT students

## Series and parallel
- id: el6 · type: read · creator: All About Circuits and SparkFun tutorials · length: about 4 hours
- access: free | free online

### Introduction
Resistors in series add up; in parallel, the total resistance is less than the smallest. Two 100-ohm resistors in series make 200 ohms; in parallel, 50 ohms.

### Quiz
**Multiple choice.** Two 100-ohm resistors in series make how many ohms?
- 200 ✓
- 50
- 100

**Multiple choice.** Two 100-ohm resistors in parallel make how many ohms?
- 50 ✓
- 200
- 100

**Multiple choice.** What happens to total resistance in parallel?
- It is less than the smallest ✓
- It is greater than the largest
- It is zero

**Multiple choice.** Are the tutorials free?
- Yes ✓
- No
- Only for customers

## Capacitors and inductors
- id: el7 · type: read · creator: All About Circuits and Khan Academy · length: about 5 hours
- access: free | free online

### Introduction
Capacitors store energy in electric fields and block steady DC; inductors store energy in magnetic fields and resist changes in current.

### Quiz
**Multiple choice.** Where does a capacitor store energy?
- In an electric field ✓
- In a magnetic field
- In heat

**Multiple choice.** What does an inductor resist?
- Changes in current ✓
- Voltage only
- Nothing

**Multiple choice.** What does a capacitor block?
- Steady DC ✓
- All signals
- Nothing

**Multiple choice.** Are these lessons free?
- Yes ✓
- No
- Only for students

## AC circuits
- id: el8 · type: course · creator: All About Circuits Volume II (AC) and Khan Academy · length: about 8 hours
- access: free | free online
- link: https://ibiblio.org/kuphaldt/electricCircuits/AC/AC_1.html

### Introduction
Alternating current reverses direction many times per second (50 or 60 Hz in mains); impedance and phase describe how AC circuits behave.

### Quiz
**Multiple choice.** What does AC stand for?
- Alternating current ✓
- Active circuit
- Amplified charge

**Multiple choice.** What frequency does mains power use?
- 50 or 60 Hz ✓
- 1 Hz
- 1 million Hz

**Multiple choice.** What is impedance?
- Opposition to AC, including resistance and reactance ✓
- A colour
- Voltage

**Multiple choice.** Should beginners work on mains?
- No, never ✓
- Yes
- Only with gloves

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Solve a circuit with Kirchhoff's laws and check it in a simulator.
2. Explain why capacitors block DC but pass AC.
3. Why is mains electricity dangerous, and how are people protected?

---

# Stage 3: Semiconductors and Transistors
level: Reader
intent: The heart of modern electronics.
gate: Score 70% or more across this stage's quizzes.
covers: microelectronics, analog-electronics, semiconductor-materials

This stage studies semiconductor devices: diodes, transistors as switches and amplifiers, the integrated circuit, and how chips are made.

## Diodes and LEDs
- id: el9 · type: read · creator: All About Circuits Volume III and SparkFun · length: about 5 hours
- access: free | free online

### Introduction
Diodes let current flow one way; LEDs emit light when current flows; a p–n junction makes both work.

### Quiz
**Multiple choice.** What does a diode do?
- Lets current flow one way ✓
- Stores charge
- Amplifies sound

**Multiple choice.** What does an LED do?
- Emits light ✓
- Measures temperature
- Stores energy

**Multiple choice.** What makes a diode work?
- A p–n junction ✓
- A magnet
- A spring

**Multiple choice.** Is “Diodes and LEDs” free?
- Yes ✓
- No
- Only for engineers

## Transistors as switches and amplifiers
- id: el10 · type: course · creator: All About Circuits and Ben Eater's videos · length: about 8 hours
- access: free | free online

### Introduction
A small current or voltage at a transistor's input controls a larger one, so transistors can switch circuits on and off or amplify signals.

### Quiz
**Multiple choice.** What can a transistor do?
- Switch and amplify ✓
- Only store energy
- Only light up

**Multiple choice.** What controls a transistor?
- A small current or voltage at its input ✓
- Sound
- Heat only

**Multiple choice.** Who makes popular electronics videos?
- Ben Eater ✓
- Charles Darwin
- Kuphaldt only

**Multiple choice.** Are these resources free?
- Yes ✓
- No
- Only on DVD

## The integrated circuit and Moore's law
- id: el11 · type: read · creator: Computer History Museum; Gordon Moore's 1965 paper · year: 1958–1965 · length: about 4 hours
- access: free | free online

### Introduction
Kilby and Noyce put many transistors on one chip; Moore predicted their number would double regularly, which held for decades but is slowing.

### Quiz
**Multiple choice.** Who invented the integrated circuit?
- Kilby and Noyce ✓
- Edison and Tesla
- Ohm

**Multiple choice.** What did Moore predict?
- Transistor counts would double regularly ✓
- Chips would vanish
- Nothing

**Multiple choice.** Is Moore's law still holding at the same pace?
- It is slowing ✓
- Yes, faster
- It never held

**Multiple choice.** Is “The integrated circuit and Moore's law” free?
- Yes ✓
- No
- Only for historians

## How chips are made
- id: el12 · type: watch · creator: ASML, Intel and Branch Education videos · length: about 4 hours
- access: free | free online

### Introduction
Chips are made by photolithography on silicon wafers in ultra-clean fabs; the most advanced use extreme ultraviolet (EUV) machines from a single Dutch company, ASML.

### Quiz
**Multiple choice.** What process prints patterns on chips?
- Photolithography ✓
- Painting
- Welding

**Multiple choice.** What are chips made on?
- Silicon wafers ✓
- Glass plates
- Paper

**Multiple choice.** Which company makes EUV machines?
- ASML ✓
- Apple
- Samsung

**Multiple choice.** Are these videos free?
- Yes ✓
- No
- Only for engineers

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. How does a transistor amplify a signal? Use a simulator.
2. Why did the integrated circuit change everything?
3. Why is chipmaking so concentrated? Use the chipmaking videos and *Chip War*.

---

# Stage 4: Analogue Electronics
level: Connoisseur
intent: Amplifiers, filters and sensors.
gate: Score 70% or more across this stage's quizzes.
covers: analog-electronics, electronics-engineering, integrated-circuits

This stage studies analogue circuits: the classic reference, op-amps, filters, and sensors and signals.

## The Art of Electronics
- id: el13 · type: read · creator: Paul Horowitz and Winfield Hill · year: 1980 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The famous practical reference for designing real circuits, written with insight into what works and what doesn't.

### Quiz
**Multiple choice.** What is *The Art of Electronics*?
- A practical reference for circuit design ✓
- A novel
- A history book

**Multiple choice.** Who wrote “The Art of Electronics”?
- Horowitz and Hill ✓
- Platt
- Moore

**Multiple choice.** What is it known for?
- Insight into what works in real circuits ✓
- Only theory
- Pictures only

**Multiple choice.** When was the first edition published?
- 1980 ✓
- 1947
- 2015

## Operational amplifiers
- id: el14 · type: course · creator: All About Circuits and Texas Instruments' free Precision Labs · length: about 8 hours
- access: free | free online
- link: https://www.ti.com/video/series/precision-labs/ti-precision-labs-op-amps.html

### Introduction
Op-amps are versatile amplifier chips; with feedback they make amplifiers, comparators and filters with gains set by resistors.

### Quiz
**Multiple choice.** What is an op-amp?
- A versatile amplifier chip ✓
- A battery
- A switch only

**Multiple choice.** What sets an op-amp circuit's gain?
- Resistors in the feedback network ✓
- The colour
- Nothing

**Multiple choice.** Which company offers free Precision Labs?
- Texas Instruments ✓
- Netflix
- Nike

**Multiple choice.** Are the lessons free?
- Yes ✓
- No
- Only for customers

## Filters
- id: el15 · type: read · creator: All About Circuits and Electronics Tutorials · length: about 4 hours
- access: free | free online

### Introduction
Filters pass some frequencies and block others: a low-pass filter lets bass through; a high-pass filter lets treble through.

### Quiz
**Multiple choice.** What does a low-pass filter pass?
- Low frequencies ✓
- High frequencies
- Nothing

**Multiple choice.** Which simple components make an RC filter?
- A resistor and a capacitor ✓
- Two batteries
- A motor

**Multiple choice.** Where are filters used?
- Audio and radio ✓
- Nowhere
- Only cooking

**Multiple choice.** Is “Filters” free?
- Yes ✓
- No
- Only for students

## Sensors and signals
- id: el16 · type: read · creator: Adafruit Learning System and SparkFun · length: about 6 hours
- access: free | free online

### Introduction
Sensors convert light, temperature, motion and sound into electrical signals, which must often be amplified and converted to digital.

### Quiz
**Multiple choice.** What do sensors convert?
- Physical quantities into electrical signals ✓
- Money
- Nothing

**Multiple choice.** What is an ADC?
- An analogue-to-digital converter ✓
- A battery
- A display

**Multiple choice.** Which quantity can sensors measure?
- Temperature ✓
- Happiness
- Opinions

**Multiple choice.** Are these guides free?
- Yes ✓
- No
- Only for customers

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a simple amplifier with an op-amp and simulate it.
2. How does a filter shape sound?
3. Design a sensor circuit for a temperature alarm.

---

# Stage 5: Digital Electronics and Microcontrollers
level: Specialist
intent: Logic, binary and programmable chips.
gate: Score 70% or more across this stage's quizzes.
covers: digital-electronics, integrated-circuits, electronics-engineering

This stage studies digital electronics: logic gates, building a computer from gates, microcontrollers, and Raspberry Pi.

## Code
- id: el17 · type: read · creator: Charles Petzold · year: 1999 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
Petzold builds up from Morse code and light switches to logic gates and a working computer, explaining how hardware represents information.

### Quiz
**Multiple choice.** What does Petzold build up to?
- A working computer ✓
- A car
- A house

**Multiple choice.** Where does he begin?
- Morse code and light switches ✓
- Quantum physics
- Nothing

**Multiple choice.** What do logic gates do?
- Combine binary signals by rules ✓
- Store water
- Make sound

**Multiple choice.** When was *Code* first published?
- 1999 ✓
- 1947
- 2020

## Nand2Tetris
- id: el18 · type: course · creator: Noam Nisan and Shimon Schocken · year: 2005 onwards · length: about 40 hours
- access: free | free online
- link: https://www.nand2tetris.org/

### Introduction
A free course in which you build a computer from NAND gates upwards in a simulator, then write software for it.

### Quiz
**Multiple choice.** What do you build in Nand2Tetris?
- A computer from NAND gates ✓
- A robot
- A website only

**Multiple choice.** What is a NAND gate?
- A logic gate that outputs 0 only when both inputs are 1 ✓
- A battery
- A sensor

**Multiple choice.** Do you need hardware?
- No, it uses a simulator ✓
- Yes
- Only a phone

**Multiple choice.** Is the course free?
- Yes ✓
- No
- Only for students

## Arduino
- id: el19 · type: course · creator: Arduino official tutorials and Paul McWhorter's lessons · year: 2005 onwards · length: about 15 hours
- access: free-and-paid | tutorials are free; boards are cheap
- link: https://www.youtube.com/@paulmcwhorter

### Introduction
Arduino microcontroller boards let beginners read sensors and control LEDs and motors with simple code.

### Quiz
**Multiple choice.** What is Arduino?
- A beginner-friendly microcontroller board ✓
- A computer game
- A phone

**Multiple choice.** What can it control?
- LEDs and motors ✓
- The weather
- Nothing

**Multiple choice.** When did Arduino begin?
- 2005 ✓
- 1971
- 2020

**Multiple choice.** Is “Arduino” free?
- Yes ✓
- No
- Only for buyers

## Raspberry Pi
- id: el20 · type: course · creator: Raspberry Pi Foundation projects · year: 2012 onwards · length: about 10 hours
- access: free-and-paid | projects are free; the computer is cheap

### Introduction
A low-cost single-board computer for learning programming and electronics, used in schools and projects worldwide.

### Quiz
**Multiple choice.** What is a Raspberry Pi?
- A low-cost single-board computer ✓
- A dessert
- A phone app

**Multiple choice.** What is it used for?
- Learning programming and electronics ✓
- Cooking
- Nothing

**Multiple choice.** When did it launch?
- 2012 ✓
- 2005
- 1990

**Multiple choice.** Are the projects free?
- Yes ✓
- No
- Only in Britain

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how logic gates can add numbers.
2. Build (or simulate) a microcontroller project and explain the code and circuit.
3. What did Nand2Tetris teach you about computers?

---

# Stage 6: Embedded Systems and the Chip Industry
level: Expert
intent: Electronics in the world.
gate: Score 70% or more across this stage's quizzes.
covers: electronics-engineering, microelectronics, integrated-circuits

The final stage studies electronics in the world: embedded systems and the Internet of Things, the global chip industry, e-waste, and reading research yourself.

## Embedded systems and the Internet of Things
- id: el21 · type: course · creator: edX/Coursera embedded systems courses (audit) · length: about 20 hours
- access: free-and-paid | free to audit

### Introduction
Embedded systems are computers inside devices, from washing machines to cars; the Internet of Things connects them, raising security concerns.

### Quiz
**Multiple choice.** What are embedded systems?
- Computers inside devices ✓
- Desktop PCs
- Websites

**Multiple choice.** What does the Internet of Things do?
- Connects devices ✓
- Disconnects devices
- Nothing

**Multiple choice.** Which concern does it raise?
- Security ✓
- None
- Too few devices

**Multiple choice.** Can the courses be audited free?
- Yes ✓
- No
- Only in person

## Chip War
- id: el22 · type: read · creator: Chris Miller · year: 2022 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of the chip industry from Silicon Valley to Taiwan, South Korea and China, and why chips have become central to geopolitics.

### Quiz
**Multiple choice.** What does *Chip War* tell the history of?
- The chip industry ✓
- Potato chips
- Card games

**Multiple choice.** Which Taiwanese company is central?
- TSMC ✓
- Sony
- Nokia

**Multiple choice.** Why are chips geopolitically important?
- Modern economies and militaries depend on them ✓
- They aren't
- Only for games

**Multiple choice.** When was it published?
- 2022 ✓
- 1999
- 1947

## E-waste
- id: el23 · type: read · creator: Global E-waste Monitor (UN) · year: 2024 · length: about 3 hours
- access: free | free online
- link: https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx

### Introduction
The world produced about 62 million tonnes of e-waste in 2022, with less than a quarter documented as properly recycled; much is shipped to poorer countries.

### Quiz
**Multiple choice.** How much e-waste did the world produce in 2022?
- About 62 million tonnes ✓
- About 62 tonnes
- None

**Multiple choice.** How much was documented as properly recycled?
- Less than a quarter ✓
- All of it
- Half

**Multiple choice.** Where is much e-waste shipped?
- Poorer countries ✓
- Nowhere
- Space

**Multiple choice.** Is the Monitor free?
- Yes ✓
- No
- Only for governments

## Reading current research
- id: el24 · type: read · creator: IEEE Spectrum, arXiv (eess) and electronics news · length: ongoing
- access: free-and-paid | IEEE Spectrum and arXiv are free
- link: https://spectrum.ieee.org/type/news/

### Introduction
Choose a question from this path and find three recent pieces: a research paper, an IEEE Spectrum article, and a company announcement. Check claims about performance against independent tests.

### Quiz
**Multiple choice.** Why check company claims?
- Marketing can exaggerate performance ✓
- They are always exact
- No reason

**Multiple choice.** What is IEEE Spectrum?
- An engineering magazine ✓
- A chip
- A shop

**Multiple choice.** What is arXiv?
- A free preprint server ✓
- A chipmaker
- A circuit

**Multiple choice.** Is IEEE Spectrum free to read?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. How should IoT devices be made secure?
2. Why is chipmaking concentrated in a few places? Use Miller.
3. How could e-waste be reduced? Use the Global E-waste Monitor.

---

# Final mastery check

Finishing all six stages makes you a capable student of electronics. To earn the **Ascent Mastery: Electronics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Circuit analysis.** Solve unseen circuit problems with Ohm's and Kirchhoff's laws.
3. **Build project.** Build or simulate a microcontroller project and document it.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “What does a transistor actually do?”

The certificate needs every stage passed. Low-voltage practice only.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Physics | Stage 3 | The Physics path | Free + paid |
| Computer science | Stage 2 | The Computer science path | Free + paid |
| Robotics | Stage 3 | The Robotics path | Free + paid |

# Bridges to other subjects

- **Physics:** electricity and magnetism.
- **Computer science:** logic and hardware.
- **Robotics:** sensors and control.
- **Materials science:** semiconductors.
- **Politics:** chips and geopolitics.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by electronics engineers and educators from more than one country
- [ ] Safety message (low voltage only) checked
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
