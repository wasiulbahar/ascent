---
path: Mechatronics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Mechatronics

How mechanics, electronics and software work together: sensors and actuators, microcontrollers and motor control, machine design, simulation, smart and bionic systems, and the safety and social questions of automated machines. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free university courses, open-source software and hardware projects, free manufacturer handbooks and government reports cover the core. You need school algebra and basic physics; some programming helps from Stage 3. A cheap microcontroller board lets you build as you learn. **It is knowledge, not a professional qualification.**

# About mechatronics

Mechatronics combines mechanical engineering, electronics, control and computing to build smart machines: camera autofocus, washing machines, 3D printers, drones, car braking systems, prosthetic legs and factory robots. The word was coined in Japan in 1969.

This path begins with what mechatronic systems are and where the idea came from, teaches sensors, actuators and data conversion, covers embedded control and motor drives, explores machine design and system modelling, studies smart, soft and bionic systems, and ends with safety, work and current research.

**Trivia**
- The word mechatronics was coined in 1969 by Tetsuro Mori, an engineer at the Japanese company Yaskawa Electric.
- Jacquard's loom of 1804 used chains of punched cards to control the pattern woven, an early link between information and machinery.
- A phone's accelerometer is a microscopic spring and mass etched into silicon.
- The RepRap project began in 2005 with the aim of a 3D printer that could print most of its own parts.

### Timeline
- **1804 · Joseph Marie Jacquard** controls a loom with punched cards.
- **1952 · MIT** demonstrates a numerically controlled milling machine.
- **1961 · Unimate** becomes the first industrial robot on a factory line.
- **1969 · Tetsuro Mori of Yaskawa Electric** coins the word mechatronics.
- **1971 · The first microprocessor** goes on sale.
- **1978 · Bosch** launches electronic anti-lock brakes in cars.
- **1980s · MEMS accelerometers** begin to be made from silicon.
- **2004 · VDI 2206** sets out a design method for mechatronic systems.
- **2005 · The RepRap project** starts open-source 3D printers.
- **2016 · The BBC micro:bit** is given to schoolchildren in the UK.

# What you will be able to do

At the end of this path you will know mechatronics the way a strong undergraduate course expects. You will be able to:

- **Choose sensors and actuators:** encoders, accelerometers, motors, solenoids and their interfaces.
- **Convert and condition signals:** analogue-to-digital conversion, sampling and noise.
- **Program embedded control:** microcontrollers, PLCs, motor drives and feedback loops.
- **Design whole systems:** precision mechanics, modelling, simulation and the V-model.
- **Judge mechatronics in the world:** functional safety, repair and the future of work.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mechatronics engineers and engineering educators from more than one country will confirm them before the path is published. Knowledge only: not a professional qualification.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Smart machines everywhere.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, robotics-and-automation

Mechatronics begins when a machine senses, decides and acts. This stage gives you the origin of the word, an early programmable machine, a beginner's board to program, and a classic introductory textbook.

## The origin of mechatronics
- id: mu1 · type: read · creator: Yaskawa Electric and free histories · year: 1969 · length: about 2 hours
- access: free | free online

### Introduction
Tetsuro Mori at Yaskawa Electric joined mechanism and electronics into one word. Yaskawa trademarked it, then released it for everyone to use.

### Quiz
**Multiple choice.** Which company's engineer coined the word mechatronics?
- Yaskawa Electric ✓
- Siemens
- General Motors

**Multiple choice.** Who coined the word mechatronics?
- Tetsuro Mori ✓
- Taiichi Ohno
- Norbert Wiener

**Multiple choice.** What did Yaskawa do with its mechatronics trademark?
- Released it for everyone to use ✓
- Sold it for billions
- Kept it secret

**Multiple choice.** In which year was the word mechatronics coined?
- 1969 ✓
- 1804
- 2005

## The Jacquard loom
- id: mu2 · type: read · creator: Science and Industry Museum, Manchester, and free histories · year: 1804 · length: about 2 hours
- access: free | free online
- link: https://blog.scienceandindustrymuseum.org.uk/jacquard-loom/

### Introduction
Jacquard's loom read chains of punched cards to lift threads and weave complex patterns, inspiring Babbage and later computer punched cards.

### Quiz
**Multiple choice.** What did the Jacquard loom read to control its pattern?
- Punched cards ✓
- Magnetic tape
- Spoken commands

**Multiple choice.** Which computing pioneer was inspired by Jacquard's cards?
- Charles Babbage ✓
- Alan Turing
- Bill Gates

**Multiple choice.** What did the Jacquard loom's cards control?
- Which threads were lifted ✓
- The room temperature
- The price of cloth

**Multiple choice.** In which year did Jacquard demonstrate his loom?
- 1804 ✓
- 1969
- 1913

## BBC micro:bit with MakeCode
- id: mu3 · type: course · creator: Micro:bit Educational Foundation and Microsoft MakeCode · year: 2016 · length: about 6 hours
- access: free | free online, with a low-cost board
- link: https://microbit.org/teach/lessons/first-lessons-with-makecode-and-the-microbit/

### Introduction
Program a tiny board with buttons, lights, an accelerometer and a compass, using blocks or Python in your browser, even without the hardware.

### Quiz
**Multiple choice.** Which sensor on the micro:bit detects tilting and shaking?
- An accelerometer ✓
- A microphone only
- A thermometer only

**Multiple choice.** Which tool lets you program the micro:bit with blocks?
- Microsoft MakeCode ✓
- Photoshop
- Excel

**Multiple choice.** Can you try micro:bit code without owning the board?
- Yes, in a browser simulator ✓
- No
- Only in shops

**Multiple choice.** In which year was the BBC micro:bit launched?
- 2016 ✓
- 2005
- 1971

## Mechatronics: Electronic Control Systems in Mechanical and Electrical Engineering
- id: mu4 · type: read · creator: W. Bolton · year: 1995 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A widely used introductory textbook covering sensors, signal conditioning, actuators, microcontrollers, PLCs and system models.

### Quiz
**Multiple choice.** Who wrote *Mechatronics: Electronic Control Systems in Mechanical and Electrical Engineering*?
- W. Bolton ✓
- Alexander Slocum
- Stephen Senturia

**Multiple choice.** Which industrial controller does Bolton's textbook cover?
- The programmable logic controller ✓
- The steam governor only
- The abacus

**Multiple choice.** What is signal conditioning, in Bolton's book?
- Preparing a sensor signal for measurement ✓
- Cleaning a cable
- Painting a sign

**Multiple choice.** When was Bolton's *Mechatronics* first published?
- 1995 ✓
- 1969
- 2016

---

# Stage 2: Sensors and Actuators
level: Explorer
intent: How machines feel and move.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, electronics-engineering

This stage covers the senses and muscles of machines: measurement systems, stepping motors, data conversion and microscopic sensors.

## Introduction to Mechatronics and Measurement Systems
- id: mu5 · type: read · creator: David Alciatore and Michael Histand · year: 1999 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A practical textbook on circuits, sensors, actuators, microcontrollers and measurement, with many lab examples.

### Quiz
**Multiple choice.** Who wrote *Introduction to Mechatronics and Measurement Systems* with Histand?
- David Alciatore ✓
- W. Bolton
- Douglas Jones

**Multiple choice.** Which component measures rotation in many machines?
- An encoder ✓
- A resistor colour code
- A fuse

**Multiple choice.** What does an actuator do?
- Turns a command into motion or force ✓
- Stores data
- Measures light only

**Multiple choice.** When was Alciatore and Histand's textbook first published?
- 1999 ✓
- 1995
- 2005

## Control of Stepping Motors: A Tutorial
- id: mu6 · type: read · creator: Douglas W. Jones, University of Iowa · length: about 4 hours
- access: free | free online
- link: https://homepage.divms.uiowa.edu/~jones/step/

### Introduction
A free classic tutorial on stepping motors: how they move in steps, how H-bridges drive them, and how microstepping smooths motion.

### Quiz
**Multiple choice.** Who wrote *Control of Stepping Motors: A Tutorial*?
- Douglas W. Jones ✓
- Neil Gershenfeld
- Adrian Bowyer

**Multiple choice.** How does a stepping motor move?
- In fixed angular steps ✓
- Only continuously
- Only in straight lines

**Multiple choice.** What circuit lets current flow either way through a motor winding?
- An H-bridge ✓
- A fuse box
- A light switch

**Multiple choice.** What does microstepping do?
- Divides each step into smaller ones for smoother motion ✓
- Makes the motor tiny
- Stops the motor

## The Data Conversion Handbook
- id: mu7 · type: read · creator: Walt Kester, Analog Devices · year: 2005 · length: about 10 hours for selected chapters
- access: free | free online from Analog Devices

### Introduction
A free handbook on analogue-to-digital and digital-to-analogue converters: resolution, sampling, quantisation noise and choosing a converter.

### Quiz
**Multiple choice.** Who edited *The Data Conversion Handbook*?
- Walt Kester ✓
- W. Bolton
- Stephen Senturia

**Multiple choice.** What does an analogue-to-digital converter do?
- Turns a voltage into a number ✓
- Turns numbers into motion
- Stores energy

**Multiple choice.** What does a converter's resolution describe?
- The smallest change it can represent ✓
- Its price
- Its colour

**Multiple choice.** When was *The Data Conversion Handbook* published?
- 2005 ✓
- 1995
- 2016

## Microsystem Design
- id: mu8 · type: read · creator: Stephen D. Senturia · year: 2001 · length: about 25 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A textbook on MEMS, the microscopic machines etched in silicon, such as the accelerometers in phones and the sensors that fire car airbags.

### Quiz
**Multiple choice.** What does MEMS stand for?
- Micro-electro-mechanical systems ✓
- Main electric motor supply
- Memory storage

**Multiple choice.** What are MEMS devices usually made from?
- Silicon ✓
- Wood
- Glass bottles

**Multiple choice.** Which car safety system uses MEMS accelerometers?
- Airbags ✓
- Windscreen wipers
- Radios

**Multiple choice.** When was Senturia's *Microsystem Design* published?
- 2001 ✓
- 1999
- 2005

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Choose a sensor and actuator for an automatic plant-watering system.
2. Why do cheap sensors give noisy readings, and what can you do?
3. Explain how a phone knows which way up it is.

---

# Stage 3: Embedded Control
level: Reader
intent: Microcontrollers, PLCs and motor drives.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, embedded-systems

This stage puts control into hardware: a university mechatronics course, an open-source PLC, a modern microcontroller framework and brushless motor control.

## Mechatronics (2.737)
- id: mu9 · type: course · creator: David Trumper, MIT OpenCourseWare · year: 2014 · length: about 30 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/2-737-mechatronics-fall-2014/

### Introduction
Free MIT lectures and labs on modelling, feedback control and motor drives for real electromechanical systems.

### Quiz
**Multiple choice.** Who teaches MIT's 2.737 Mechatronics?
- David Trumper ✓
- Neil Gershenfeld
- Stephen Boyd

**Multiple choice.** What do 2.737 students control in the labs?
- Real electromechanical systems ✓
- Stock markets
- Weather

**Multiple choice.** What links sensing and actuation in a mechatronic system?
- Feedback control ✓
- Decoration
- Packaging

**Multiple choice.** Are the 2.737 lecture materials free?
- Yes ✓
- No
- Only at MIT

## OpenPLC
- id: mu10 · type: course · creator: Thiago Alves and the OpenPLC project · length: about 6 hours
- access: free | free online
- link: https://edge.autonomylogic.com/docs/

### Introduction
A free, open-source programmable logic controller that runs ladder logic and other IEC 61131-3 languages on cheap boards or a computer.

### Quiz
**Multiple choice.** What is OpenPLC?
- An open-source programmable logic controller ✓
- A paid robot
- A video game

**Multiple choice.** Which classic PLC language does OpenPLC run?
- Ladder logic ✓
- HTML
- SQL

**Multiple choice.** Which standard defines the PLC languages OpenPLC supports?
- IEC 61131-3 ✓
- ISO 9001
- IEEE 802.11

**Multiple choice.** Does OpenPLC cost money?
- No, it is free ✓
- Yes
- Only for factories

## ESP-IDF Programming Guide
- id: mu11 · type: read · creator: Espressif Systems · length: about 10 hours
- access: free | free online
- link: https://docs.espressif.com/projects/esp-idf/en/stable/

### Introduction
The free official guide to programming Espressif's popular ESP32 chips, which add Wi-Fi and Bluetooth to small machines, using a real-time operating system.

### Quiz
**Multiple choice.** Which company makes the ESP32 chips?
- Espressif Systems ✓
- Intel
- Toyota

**Multiple choice.** Which wireless links do ESP32 chips offer?
- Wi-Fi and Bluetooth ✓
- Satellite only
- None

**Multiple choice.** What kind of operating system does ESP-IDF use?
- A real-time operating system ✓
- A desktop office system
- No software at all

**Multiple choice.** Is the ESP-IDF guide free to read?
- Yes ✓
- No
- Only for customers

## SimpleFOC
- id: mu12 · type: course · creator: Antun Skuric and the SimpleFOC community · length: about 6 hours
- access: free | free online
- link: https://docs.simplefoc.com/

### Introduction
An open-source library for field-oriented control of brushless motors on hobby boards, used in gimbals, robots and small vehicles.

### Quiz
**Multiple choice.** What does FOC stand for in SimpleFOC?
- Field-oriented control ✓
- Fast output current
- Fixed open circuit

**Multiple choice.** Which motors does SimpleFOC control?
- Brushless motors ✓
- Steam engines
- Jet engines

**Multiple choice.** Where are SimpleFOC motors used?
- Gimbals, robots and small vehicles ✓
- Nuclear reactors
- Bridges

**Multiple choice.** Is SimpleFOC open source?
- Yes ✓
- No
- Only for students

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Program a microcontroller to hold a motor at a set position.
2. When would you choose a PLC instead of a microcontroller?
3. Explain field-oriented control without equations.

---

# Stage 4: Designing Mechatronic Systems
level: Connoisseur
intent: From mechanism to whole machine.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, systems-engineering

This stage covers whole-machine design: precision mechanics, a design method for mechatronic products, an open-source 3D printer, and modelling with SysML.

## Precision Machine Design
- id: mu13 · type: read · creator: Alexander H. Slocum · year: 1992 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A classic text on making machines accurate: error budgets, bearings, structures, thermal effects and kinematic couplings.

### Quiz
**Multiple choice.** Who wrote *Precision Machine Design*?
- Alexander H. Slocum ✓
- Simon Winchester
- W. Bolton

**Multiple choice.** What does an error budget do in Slocum's book?
- Adds up every source of inaccuracy ✓
- Counts money
- Plans holidays

**Multiple choice.** Why do temperature changes matter in precision machines?
- Parts expand and shift ✓
- They change colour
- They do not matter

**Multiple choice.** When was *Precision Machine Design* published?
- 1992 ✓
- 2004
- 1969

## VDI 2206: Design methodology for mechatronic systems
- id: mu14 · type: read · creator: VDI (Association of German Engineers), with free summaries · year: 2004 · length: about 4 hours
- access: free-and-paid | free summaries online

### Introduction
A German guideline that organises mechatronic design around the V-model: define the system, split it into domains, then integrate and verify.

### Quiz
**Multiple choice.** Which model shape organises VDI 2206?
- A V ✓
- A circle
- A pyramid

**Multiple choice.** What happens on the right-hand side of the V-model?
- Integration and verification ✓
- Writing requirements
- Selling

**Multiple choice.** Which country's engineering association wrote VDI 2206?
- Germany ✓
- Japan
- Italy

**Multiple choice.** When was VDI 2206 first published?
- 2004 ✓
- 1992
- 2016

## RepRap
- id: mu15 · type: read · creator: Adrian Bowyer and the RepRap community · year: 2005 · length: about 5 hours
- access: free | free online
- link: https://reprap.org/wiki/RepRap

### Introduction
An open-source 3D printer designed to print many of its own parts. Its stepper motors, heaters, sensors and firmware make it a complete mechatronic system.

### Quiz
**Multiple choice.** Who started the RepRap project?
- Adrian Bowyer ✓
- Neil Gershenfeld
- Tetsuro Mori

**Multiple choice.** What was RepRap designed to print?
- Many of its own parts ✓
- Money
- Food only

**Multiple choice.** Which actuators move a RepRap printer's axes?
- Stepper motors ✓
- Jet engines
- Hydraulic rams

**Multiple choice.** In which year did the RepRap project begin?
- 2005 ✓
- 1992
- 2016

## A Practical Guide to SysML
- id: mu16 · type: read · creator: Sanford Friedenthal, Alan Moore and Rick Steiner · year: 2008 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
How to model a whole system's requirements, structure and behaviour in SysML, the systems modelling language used for complex machines.

### Quiz
**Multiple choice.** Who wrote *A Practical Guide to SysML* with Moore and Steiner?
- Sanford Friedenthal ✓
- Alexander Slocum
- Walt Kester

**Multiple choice.** What is SysML?
- A systems modelling language ✓
- A programming language for games
- A welding standard

**Multiple choice.** Which aspects of a system does SysML model?
- Requirements, structure and behaviour ✓
- Prices only
- Paint colours

**Multiple choice.** When was *A Practical Guide to SysML* first published?
- 2008 ✓
- 2004
- 1992

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write an error budget for a simple pen plotter.
2. Sketch the V-model for a robot vacuum cleaner.
3. Take apart a 3D printer's design and list each mechatronic subsystem.

---

# Stage 5: Smart, Soft and Bionic Systems
level: Specialist
intent: Mechatronics at the frontier.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, biomechanical-engineering

This stage explores mechatronics at its most exciting: bionic limbs, soft robots, multi-domain simulation and open-source drone autopilots.

## The new bionics that let us run, climb and dance
- id: mu17 · type: watch · creator: Hugh Herr (TED) · year: 2014 · length: about 20 minutes
- access: free | free online
- link: https://www.ted.com/talks/hugh_herr_the_new_bionics_that_let_us_run_climb_and_dance

### Introduction
Hugh Herr, who lost both legs after a climbing accident, shows powered prosthetic limbs that sense and move like biological ones.

### Quiz
**Multiple choice.** Who gave the TED talk on new bionics?
- Hugh Herr ✓
- Adrian Bowyer
- David Trumper

**Multiple choice.** How did Hugh Herr lose his legs?
- Frostbite after a climbing accident ✓
- A car crash
- Illness at birth

**Multiple choice.** What do Herr's powered limbs do?
- Sense and move like biological limbs ✓
- Fly
- Only look realistic

**Multiple choice.** In which year did Herr give his bionics talk?
- 2014 ✓
- 2005
- 2020

## Soft Robotics Toolkit
- id: mu18 · type: course · creator: Harvard University and partners · length: about 6 hours
- access: free | free online
- link: https://softroboticstoolkit.com/

### Introduction
Free guides to designing, making and controlling soft actuators from silicone and air, used in gentle grippers and wearable assistive devices.

### Quiz
**Multiple choice.** What are soft actuators in the Soft Robotics Toolkit often made from?
- Silicone ✓
- Steel
- Concrete

**Multiple choice.** What powers many soft actuators?
- Air pressure ✓
- Petrol
- Sunlight only

**Multiple choice.** Why use soft grippers?
- To handle delicate objects gently ✓
- To crush rocks
- To weld metal

**Multiple choice.** Is the Soft Robotics Toolkit free?
- Yes ✓
- No
- Only at Harvard

## OpenModelica
- id: mu19 · type: course · creator: Open Source Modelica Consortium · length: about 8 hours
- access: free | free download
- link: https://openmodelica.org/useresresources/userdocumentation/

### Introduction
Free software for simulating systems that mix mechanics, electronics, hydraulics and control in one model, using the Modelica language.

### Quiz
**Multiple choice.** Which university is a home of the OpenModelica effort?
- Linköping University in Sweden ✓
- Harvard University
- University of Iowa

**Multiple choice.** Why is Modelica useful for mechatronics?
- It mixes mechanical, electrical and control parts in one model ✓
- It draws cartoons
- It writes contracts

**Multiple choice.** Which consortium develops OpenModelica?
- The Open Source Modelica Consortium ✓
- The ITU
- The IAEA

**Multiple choice.** Can you download OpenModelica for free?
- Yes ✓
- No
- Only with a licence

## PX4 Autopilot
- id: mu20 · type: read · creator: Dronecode Foundation and the PX4 community · length: about 8 hours
- access: free | free online
- link: https://docs.px4.io/main/en/

### Introduction
An open-source flight controller for drones and other vehicles, joining sensor fusion, control loops and safety logic in real hardware.

### Quiz
**Multiple choice.** What does the PX4 Autopilot control?
- Drones and other vehicles ✓
- Washing machines
- Lifts

**Multiple choice.** Which foundation supports PX4?
- The Dronecode Foundation ✓
- The Ford Foundation
- The Nobel Foundation

**Multiple choice.** What does sensor fusion do in an autopilot?
- Combines several sensors into one best estimate ✓
- Melts sensors together
- Turns sensors off

**Multiple choice.** Is the PX4 Autopilot open source?
- Yes ✓
- No
- Only for the military

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. What makes a powered prosthetic limb a mechatronic system?
2. Design a soft gripper for picking fruit.
3. Simulate a motor driving a load in OpenModelica.

---

# Stage 6: Safety, Work and Research
level: Expert
intent: Machines among people.
gate: Score 70% or more across this stage's quizzes.
covers: mechatronics, industrial-safety

The final stage asks how smart machines should be made safe, repairable and fair to workers, and how to read current mechatronics research.

## Functional safety: ISO 13849 and IEC 61508
- id: mu21 · type: read · creator: ISO and IEC standards, with free summaries · length: about 5 hours
- access: free-and-paid | free summaries online

### Introduction
How engineers make safety functions such as emergency stops and guards reliable enough, rated by performance levels and safety integrity levels.

### Quiz
**Multiple choice.** What does IEC 61508 rate safety functions with?
- Safety integrity levels ✓
- Star ratings
- Colours

**Multiple choice.** Which standard covers safety-related parts of machine control systems?
- ISO 13849 ✓
- ISO 9001
- ITU-T H.264

**Multiple choice.** Which is an example of a safety function?
- An emergency stop ✓
- A screen saver
- A logo

**Multiple choice.** Are there free summaries of these safety standards?
- Yes ✓
- No
- None at all

## Nixing the Fix: An FTC Report to Congress on Repair Restrictions
- id: mu22 · type: read · creator: US Federal Trade Commission · year: 2021 · length: about 3 hours
- access: free | free online

### Introduction
The FTC found that makers often restrict repair of phones, cars, farm machinery and other products, including through software locks, with little justification.

### Quiz
**Multiple choice.** Which agency wrote *Nixing the Fix*?
- The US Federal Trade Commission ✓
- The ITU
- Yaskawa Electric

**Multiple choice.** What did *Nixing the Fix* examine?
- Restrictions on repairing products ✓
- Fixing elections
- Bridge repairs only

**Multiple choice.** How are some modern machines made harder to repair, according to the FTC?
- Software locks ✓
- Thicker paint
- Bright colours

**Multiple choice.** In which year was *Nixing the Fix* published?
- 2021 ✓
- 2014
- 2008

## A World Without Work
- id: mu23 · type: read · creator: Daniel Susskind · year: 2020 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
Susskind argues that capable machines may shrink the demand for human work, and asks how societies should share income and meaning if they do.

### Quiz
**Multiple choice.** Who wrote *A World Without Work*?
- Daniel Susskind ✓
- Hugh Herr
- Tim Wu

**Multiple choice.** What does Susskind think capable machines may shrink?
- The demand for human work ✓
- The size of cities
- The number of planets

**Multiple choice.** Which question does *A World Without Work* raise?
- How to share income and meaning ✓
- How to build faster cars
- How to weld steel

**Multiple choice.** When was *A World Without Work* published?
- 2020 ✓
- 2014
- 2008

## Reading current research
- id: mu24 · type: read · creator: *IEEE/ASME Transactions on Mechatronics*, *Mechatronics* and arXiv cs.RO · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the hardware built, how it was tested, how it compares with earlier designs and what it would cost to make.

### Quiz
**Multiple choice.** Which two societies publish *Transactions on Mechatronics* together?
- IEEE and ASME ✓
- WHO and UNESCO
- FIFA and IOC

**Multiple choice.** Why check how a mechatronic prototype was tested?
- Lab demos may not survive real use ✓
- Tests are decorative
- It never matters

**Multiple choice.** What should you note in a mechatronics paper?
- The hardware, the tests and the comparison with earlier designs ✓
- The font
- Only the title

**Multiple choice.** Do many mechatronics papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Who should be allowed to repair a smart machine you own?
2. Design the safety functions for a small automated workshop machine.
3. Summarise a recent mechatronics paper for a product designer.

---

# Final mastery check

Finishing all six stages makes you a capable student of mechatronics. To earn the **Ascent Mastery: Mechatronics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen problems on sensors, data conversion, motor sizing and feedback.
3. **Build project.** Build or simulate a small machine that senses, decides and acts, and document it.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “How does a camera focus by itself?”

The certificate needs every stage passed, and is knowledge only: not a professional qualification.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Robotics | Stage 5 | The Robotics path | Free + paid |
| Embedded systems | Stage 3 | The Embedded systems path | Free + paid |
| Electronics | Stage 2 | The Electronics path | Free + paid |

# Bridges to other subjects

- **Mechanical engineering:** mechanisms and machine design.
- **Electronics:** circuits and sensors.
- **Control engineering:** feedback.
- **Embedded systems:** microcontroller software.
- **Robotics:** autonomous machines.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mechatronics engineers and engineering educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
