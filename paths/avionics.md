---
path: Avionics
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Avionics

The electronics that fly aircraft: the first autopilots, blind flying and radar, instruments and navigation from gyroscopes to satellites, fly-by-wire flight controls, safety-critical software and the lessons of accidents, and today's modular cockpits and air traffic surveillance. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free aviation handbooks, a free MIT course, NASA histories and accident reports cover the core. You need school physics and algebra; some programming and control theory help in later stages.

# About avionics

Avionics means aviation electronics: the systems for flight control, navigation, communication, displays, surveillance and engine management on aircraft and spacecraft. Modern airliners depend on millions of lines of software, and avionics engineers must make them as safe as anything humans build.

This path starts with a textbook, free handbooks and the story of a famous river landing, follows the history from gyroscopic autopilots to the Apollo computer, learns instruments and navigation, studies fly-by-wire, examines software standards and accidents where avionics played a part, and ends with modular avionics, automation and current research.

**Trivia**
- In 1914 Lawrence Sperry flew past crowds in Paris with his hands raised while his gyroscopic stabiliser kept the plane level.
- In 1929 Jimmy Doolittle took off, flew a circuit and landed under a hood, seeing only his instruments.
- The Boeing 777's primary flight computers use three channels with three different processor types, so one design flaw cannot fail them all.
- In 2008 faulty data spikes from one air data unit made an Airbus A330 suddenly pitch down twice off Western Australia.

### Timeline
- **1914 · Lawrence Sperry** demonstrates a gyroscopic autopilot in Paris.
- **1929 · Jimmy Doolittle** makes the first flight entirely on instruments.
- **1940 · The cavity magnetron** makes compact airborne radar possible.
- **1969 · The Apollo Guidance Computer** helps land astronauts on the Moon.
- **1972 · NASA's F-8 test aircraft** flies with digital fly-by-wire controls.
- **1988 · The Airbus A320** enters service with digital fly-by-wire.
- **1992 · RTCA** publishes DO-178B for airborne software.
- **1995 · The Boeing 777** enters service with triple-redundant flight computers.
- **2011 · RTCA** publishes DO-178C.
- **2020 · ADS-B Out** becomes required in most US controlled airspace.

# What you will be able to do

At the end of this path you will understand avionics the way a strong undergraduate course expects. You will be able to:

- **Describe the systems:** flight controls, navigation, communication, displays and surveillance.
- **Explain navigation:** gyroscopes, inertial systems, radio aids and satellites.
- **Explain fly-by-wire:** control laws, redundancy and envelope protection.
- **Assure software:** standards, partitioning and certification.
- **Learn from accidents:** how sensors, software and crews interact.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Avionics engineers and pilots from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Electronics in the cockpit.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, electronics-engineering

Begin with a standard textbook, a free FAA handbook on modern cockpits, a free MIT course and the story of a famous river landing.

## Introduction to Avionics Systems
- id: ht1 · type: read · creator: R. P. G. Collinson · year: 1996 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook covering displays, air data, inertial sensors, navigation, autopilots and fly-by-wire for civil and military aircraft.

### Quiz
**Multiple choice.** Which sensors measuring the air does Collinson's “Introduction to Avionics Systems” cover?
- Air data sensors ✓
- Soil sensors
- Taste sensors

**Multiple choice.** Which flight control approach does Collinson's textbook explain?
- Fly-by-wire ✓
- Fly-by-kite
- Fly-by-sail

**Multiple choice.** Who wrote “Introduction to Avionics Systems”?
- R. P. G. Collinson ✓
- David Mindell
- John Rushby

**Multiple choice.** Which year was the first edition of Collinson's textbook published?
- 1996 ✓
- 1988
- 2009

## Advanced Avionics Handbook
- id: ht2 · type: read · creator: US Federal Aviation Administration · year: 2009 · length: about 6 hours
- access: free | free online
- link: https://www.govinfo.gov/content/pkg/GOVPUB-TD4-PURL-gpo46261/pdf/GOVPUB-TD4-PURL-gpo46261.pdf

### Introduction
A free FAA handbook for pilots on glass cockpits, moving maps, autopilots and the risks of relying too much on automation.

### Quiz
**Multiple choice.** Which kind of cockpit does the FAA's Advanced Avionics Handbook explain?
- Glass cockpits ✓
- Wooden cockpits
- Open cockpits

**Multiple choice.** What risk does the FAA handbook warn about?
- Relying too much on automation ✓
- Too few windows
- Flying too slowly

**Multiple choice.** Which agency publishes the Advanced Avionics Handbook?
- US Federal Aviation Administration ✓
- ESA
- ICAO

**Multiple choice.** Which year was the Advanced Avionics Handbook issued?
- 2009 ✓
- 1996
- 2012

## Aircraft Systems Engineering (16.885J)
- id: ht3 · type: course · creator: MIT OpenCourseWare · year: 2005 · length: about 30 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/16-885j-aircraft-systems-engineering-fall-2004

### Introduction
Lectures by engineers and astronauts on how aircraft and the Space Shuttle were designed as systems, including their avionics.

### Quiz
**Multiple choice.** Which spacecraft is studied in MIT's 16.885J course?
- The Space Shuttle ✓
- Sputnik
- Voyager

**Multiple choice.** Who gave many of the 16.885J lectures?
- Engineers and astronauts ✓
- Poets
- Chefs

**Multiple choice.** Which university published 16.885J Aircraft Systems Engineering?
- MIT ✓
- Cambridge
- Delft

**Multiple choice.** Which year is the OpenCourseWare version of 16.885J from?
- 2005 ✓
- 2009
- 1996

## Fly by Wire: The Geese, the Glide, the Miracle on the Hudson
- id: ht4 · type: read · creator: William Langewiesche · year: 2009 · length: about 5 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of US Airways Flight 1549, arguing that the Airbus's fly-by-wire design shared the credit with its crew.

### Quiz
**Multiple choice.** Which river did US Airways Flight 1549 land on?
- The Hudson ✓
- The Thames
- The Nile

**Multiple choice.** What hit the aircraft's engines on Flight 1549?
- Geese ✓
- Hail
- Drones

**Multiple choice.** Who wrote “Fly by Wire: The Geese, the Glide, the Miracle on the Hudson”?
- William Langewiesche ✓
- Don Eyles
- Robert Buderi

**Multiple choice.** Which year did Langewiesche publish his book on Flight 1549?
- 2009 ✓
- 2011
- 1996

---

# Stage 2: From Gyroscopes to Apollo
level: Explorer
intent: A short history of avionics.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, aerospace-engineering

This stage covers the first autopilot, the first instrument flight, the invention of radar and the software that landed Apollo.

## Lawrence Sperry's gyroscopic stabiliser
- id: ht5 · type: read · creator: Lawrence Sperry, with free explainers · year: 1914 · length: about 1 hour
- access: free | free explainers online

### Introduction
At a safety contest in Paris, Sperry's gyroscopes held a plane level while his mechanic walked out on the wing.

### Quiz
**Multiple choice.** Which instrument kept Sperry's plane level?
- A gyroscope ✓
- A compass
- A thermometer

**Multiple choice.** Which city hosted Sperry's 1914 demonstration?
- Paris ✓
- London
- Tokyo

**Multiple choice.** Where did Sperry's mechanic walk during the demonstration?
- Out on the wing ✓
- Down the runway
- Into the crowd

**Multiple choice.** Which year did Sperry demonstrate his stabiliser?
- 1914 ✓
- 1929
- 1940

## The first blind flight
- id: ht6 · type: read · creator: Jimmy Doolittle and the Guggenheim Fund, with free explainers · year: 1929 · length: about 1 hour
- access: free | free explainers online

### Introduction
Doolittle flew a complete flight under a hood using a new artificial horizon, a precise altimeter and radio beacons.

### Quiz
**Multiple choice.** What did Doolittle fly under so he could not see outside?
- A hood ✓
- A tent
- A parachute

**Multiple choice.** Which new instrument showed Doolittle the aircraft's attitude?
- An artificial horizon ✓
- A barometer for weather
- A clock

**Multiple choice.** Which fund supported the blind flight project?
- The Guggenheim Fund ✓
- The Nobel Foundation
- The Gates Foundation

**Multiple choice.** Which year did Doolittle make the first blind flight?
- 1929 ✓
- 1914
- 1940

## The Invention That Changed the World
- id: ht7 · type: read · creator: Robert Buderi · year: 1996 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of microwave radar from the cavity magnetron of 1940 to its spin-offs in navigation, astronomy and microwave ovens.

### Quiz
**Multiple choice.** Which invention is the subject of Buderi's “The Invention That Changed the World”?
- Microwave radar ✓
- The jet engine
- The telephone

**Multiple choice.** Which device of 1940 made compact radar possible?
- The cavity magnetron ✓
- The transistor
- The laser

**Multiple choice.** Which kitchen appliance is a spin-off in Buderi's story?
- The microwave oven ✓
- The toaster
- The kettle

**Multiple choice.** Which year was Buderi's radar history published?
- 1996 ✓
- 2009
- 1940

## Sunburst and Luminary: An Apollo Memoir
- id: ht8 · type: read · creator: Don Eyles · year: 2018 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A programmer who wrote the Apollo lunar landing software recalls the alarms and fixes that let the Moon landings succeed.

### Quiz
**Multiple choice.** What did Don Eyles write for Apollo?
- Lunar landing software ✓
- Astronaut menus
- Press releases

**Multiple choice.** What are “Sunburst” and “Luminary” in Eyles's memoir?
- Names of Apollo programs ✓
- Names of astronauts
- Names of rockets

**Multiple choice.** Which program alarms during the landing does Eyles discuss?
- Computer alarms ✓
- Fire alarms
- Car alarms

**Multiple choice.** Which year was “Sunburst and Luminary” published?
- 2018 ✓
- 1996
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how a gyroscope helps an aircraft hold its attitude.
2. Describe why instrument flying needed new instruments and new training.
3. Explain how the Apollo computer handled being overloaded.

---

# Stage 3: Instruments and Navigation
level: Reader
intent: Knowing where you are.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, signal-processing

This stage covers flight instruments, inertial navigation, radio and satellite navigation systems and the official guide pilots use.

## Instrument Flying Handbook
- id: ht9 · type: read · creator: US Federal Aviation Administration · year: 2012 · length: about 15 hours
- access: free | free online
- link: https://www.faa.gov/sites/faa.gov/files/pilots/FAA-H-8083-15B.pdf

### Introduction
A free FAA handbook explaining the flight instruments, the illusions pilots suffer in cloud and how radio navigation works.

### Quiz
**Multiple choice.** What do pilots suffer in cloud, as the Instrument Flying Handbook explains?
- Illusions about their motion ✓
- Sunburn
- Hunger

**Multiple choice.** Which kind of navigation does the handbook explain besides instruments?
- Radio navigation ✓
- Star charts only
- Road maps

**Multiple choice.** Which agency publishes the Instrument Flying Handbook?
- US Federal Aviation Administration ✓
- NASA
- RTCA

**Multiple choice.** Which year was the current edition of the Instrument Flying Handbook issued?
- 2012 ✓
- 2009
- 1969

## Strapdown Inertial Navigation Technology
- id: ht10 · type: read · creator: David Titterton and John Weston · year: 1997 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
Explains how accelerometers and gyroscopes fixed to the aircraft body, plus computing, keep track of position without outside signals.

### Quiz
**Multiple choice.** Which sensors are fixed to the aircraft body in a strapdown system?
- Accelerometers and gyroscopes ✓
- Cameras and microphones
- Thermometers and barometers

**Multiple choice.** What does an inertial system not need?
- Outside signals ✓
- Electricity
- Software

**Multiple choice.** Who wrote the strapdown textbook with David Titterton?
- John Weston ✓
- R. P. G. Collinson
- Myron Kayton

**Multiple choice.** Which year was “Strapdown Inertial Navigation Technology” first published?
- 1997 ✓
- 1969
- 2012

## Avionics Navigation Systems
- id: ht11 · type: read · creator: Myron Kayton and Walter Fried · year: 1969 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A reference covering every major navigation method, from radio beacons and landing systems to inertial and satellite navigation.

### Quiz
**Multiple choice.** Which system for landing in bad weather is covered in Kayton and Fried's reference?
- Landing systems such as ILS ✓
- Parachutes
- Anchors

**Multiple choice.** How many navigation methods does the book aim to cover?
- Every major method ✓
- Only one
- None

**Multiple choice.** Who co-wrote “Avionics Navigation Systems” with Myron Kayton?
- Walter Fried ✓
- John Weston
- Don Eyles

**Multiple choice.** Which year was the first edition of “Avionics Navigation Systems” published?
- 1969 ✓
- 1997
- 1929

## Aeronautical Information Manual
- id: ht12 · type: read · creator: US Federal Aviation Administration · length: about 10 hours
- access: free | free online (updated regularly)
- link: https://www.faa.gov/air_traffic/publications/atpubs/aim_html/

### Introduction
The official guide to flight procedures, with chapters on navigation aids, satellite-based approaches and surveillance systems.

### Quiz
**Multiple choice.** Which chapter topic in the Aeronautical Information Manual covers beacons and GPS?
- Navigation aids ✓
- Cabin catering
- Uniforms

**Multiple choice.** How often is the Aeronautical Information Manual updated?
- Regularly ✓
- Never
- Every century

**Multiple choice.** Which agency publishes the Aeronautical Information Manual?
- US Federal Aviation Administration ✓
- European Space Agency
- Boeing

**Multiple choice.** Which kind of approach to a runway does the manual describe?
- Satellite-based approaches ✓
- Approaches by boat
- Approaches by horse

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why inertial navigation drifts and how satellites correct it.
2. Describe how an instrument landing system guides an aircraft.
3. Compare navigation in 1929 and today.

---

# Stage 4: Fly-by-Wire
level: Connoisseur
intent: Computers in the control loop.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, control-engineering

This stage covers NASA's pioneering digital fly-by-wire project, the Airbus and Boeing approaches to fault tolerance and a textbook on aircraft control.

## Computers Take Flight: A History of NASA's Pioneering Digital Fly-By-Wire Project
- id: ht13 · type: read · creator: James Tomayko, NASA · year: 2000 · length: about 10 hours
- access: free | free online (NASA history)
- link: https://www.nasa.gov/wp-content/uploads/2023/04/sp-4224.pdf

### Introduction
How NASA fitted a Navy F-8 jet with a surplus Apollo computer in 1972 and proved that digital computers could fly aircraft.

### Quiz
**Multiple choice.** Which computer did NASA fit into the F-8 at first?
- A surplus Apollo computer ✓
- A home PC
- A pocket calculator

**Multiple choice.** Which jet did NASA modify for digital fly-by-wire?
- An F-8 ✓
- A Boeing 747
- Concorde

**Multiple choice.** Who wrote “Computers Take Flight”?
- James Tomayko ✓
- David Mindell
- Pascal Traverse

**Multiple choice.** Which year did NASA publish “Computers Take Flight”?
- 2000 ✓
- 1972
- 1993

## Airbus A320/A330/A340 electrical flight controls: a family of fault-tolerant systems
- id: ht14 · type: read · creator: Dominique Brière and Pascal Traverse · year: 1993 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Explains how Airbus flight control computers use dissimilar hardware and software, and pairs that check each other, to tolerate faults.

### Quiz
**Multiple choice.** What do Airbus flight computers use to avoid a common flaw, according to Brière and Traverse?
- Dissimilar hardware and software ✓
- Identical copies only
- No backups

**Multiple choice.** How do pairs of computers protect each other?
- By checking each other ✓
- By switching off
- By sharing one processor

**Multiple choice.** Who co-wrote the Airbus fault-tolerance paper with Dominique Brière?
- Pascal Traverse ✓
- Ying Yeh
- James Tomayko

**Multiple choice.** Which year was the Airbus fault-tolerant flight control paper published?
- 1993 ✓
- 1996
- 1988

## Triple-triple redundant 777 primary flight computer
- id: ht15 · type: read · creator: Ying C. (Bob) Yeh · year: 1996 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Describes the Boeing 777's three flight computers, each with three lanes using different processors.

### Quiz
**Multiple choice.** How many lanes does each Boeing 777 primary flight computer have?
- Three ✓
- One
- Ten

**Multiple choice.** Why do the 777's lanes use different processors?
- So one design flaw cannot fail them all ✓
- To save money
- For speed only

**Multiple choice.** Which aircraft is described in Yeh's triple-triple paper?
- Boeing 777 ✓
- Airbus A320
- F-8

**Multiple choice.** Which year did Yeh publish the 777 flight computer paper?
- 1996 ✓
- 1993
- 2000

## Aircraft Control and Simulation
- id: ht16 · type: read · creator: Brian Stevens and Frank Lewis · year: 1992 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook on modelling aircraft motion and designing the control laws that a fly-by-wire computer runs.

### Quiz
**Multiple choice.** What does a fly-by-wire computer run, as Stevens and Lewis explain?
- Control laws ✓
- Video games
- Spreadsheets

**Multiple choice.** What do Stevens and Lewis model?
- Aircraft motion ✓
- Ocean waves
- Stock markets

**Multiple choice.** Who co-wrote “Aircraft Control and Simulation” with Brian Stevens?
- Frank Lewis ✓
- Myron Kayton
- R. P. G. Collinson

**Multiple choice.** Which year was the first edition of “Aircraft Control and Simulation” published?
- 1992 ✓
- 1996
- 2000

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain what envelope protection does and its risks.
2. Compare the Airbus and Boeing approaches to redundancy.
3. Explain why dissimilar software is used in flight controls.

---

# Stage 5: Software and Safety
level: Specialist
intent: Standards, partitions and accidents.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, embedded-systems

This stage covers the main standard for airborne software, how one computer can safely run many functions, an accident caused by faulty sensor data and a documentary about the Boeing 737 MAX.

## DO-178C: Software Considerations in Airborne Systems and Equipment Certification
- id: ht17 · type: read · creator: RTCA and EUROCAE · year: 2011 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard that sets how much evidence is needed for airborne software, with stricter rules the worse a failure could be.

### Quiz
**Multiple choice.** What does the DO-178C standard govern?
- Airborne software ✓
- Airport catering
- Pilot uniforms

**Multiple choice.** What sets how strict DO-178C's rules are for a piece of software?
- How bad a failure could be ✓
- Its file size
- Its author's age

**Multiple choice.** Which European body publishes DO-178C with RTCA?
- EUROCAE ✓
- ESA
- ICAO

**Multiple choice.** Which year was DO-178C published?
- 2011 ✓
- 1992
- 2009

## Partitioning in avionics architectures: requirements, mechanisms, and assurance
- id: ht18 · type: read · creator: John Rushby, NASA · year: 1999 · length: about 3 hours
- access: free | free online (NASA report)
- link: https://ntrs.nasa.gov/citations/19990052867

### Introduction
Explains how one computer can safely host many avionics functions by keeping each in its own protected space and time slot.

### Quiz
**Multiple choice.** What does partitioning give each avionics function, according to Rushby?
- Its own protected space and time ✓
- Its own aircraft
- Its own pilot

**Multiple choice.** Why is partitioning needed on shared computers?
- So one fault cannot spread to others ✓
- To save paper
- To look tidy

**Multiple choice.** Who wrote the NASA report on partitioning in avionics?
- John Rushby ✓
- Ying Yeh
- Nancy Leveson

**Multiple choice.** Which year did Rushby publish his partitioning report?
- 1999 ✓
- 2011
- 2007

## In-flight upset, Airbus A330, VH-QPA, 154 km west of Learmonth, Western Australia
- id: ht19 · type: read · creator: Australian Transport Safety Bureau · year: 2011 · length: about 5 hours
- access: free | free online

### Introduction
The final report on Qantas Flight 72, where false spikes from an air data unit made the flight computers pitch the aircraft down.

### Quiz
**Multiple choice.** What did false data spikes make Qantas Flight 72's flight computers do?
- Pitch the aircraft down ✓
- Turn off the engines
- Lower the landing gear

**Multiple choice.** Which unit produced the false spikes?
- An air data unit ✓
- The coffee maker
- A cabin light

**Multiple choice.** Which bureau investigated Qantas Flight 72?
- Australian Transport Safety Bureau ✓
- BEA
- NTSB

**Multiple choice.** Which year did the ATSB publish its final Qantas Flight 72 report?
- 2011 ✓
- 2008
- 1999

## Downfall: The Case Against Boeing
- id: ht20 · type: watch · creator: Rory Kennedy · year: 2022 · length: about 1.5 hours
- access: paid | buy, or borrow from a library
- link: https://www.netflix.com/title/81272421

### Introduction
A documentary on the two Boeing 737 MAX crashes and the flight control software, MCAS, that relied on a single sensor.

### Quiz
**Multiple choice.** Which aircraft is the subject of “Downfall: The Case Against Boeing”?
- The Boeing 737 MAX ✓
- The Airbus A380
- Concorde

**Multiple choice.** What was MCAS?
- Flight control software ✓
- A cabin service
- An airline

**Multiple choice.** How many sensors did MCAS rely on in each activation?
- One ✓
- Three
- Ten

**Multiple choice.** Which year was “Downfall” released?
- 2022 ✓
- 2019
- 2011

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how DO-178C links software evidence to failure severity.
2. Describe how a single bad sensor can mislead flight software, using a real case.
3. Propose design rules that would have prevented one of these accidents.

---

# Stage 6: Modern Cockpits
level: Expert
intent: Modular avionics, automation and research.
gate: Score 70% or more across this stage's quizzes.
covers: avionics, embedded-systems

The final stage covers integrated modular avionics, a classic training talk on automation, satellite-based surveillance and current research.

## Transitioning from federated avionics architectures to Integrated Modular Avionics
- id: ht21 · type: read · creator: Christopher Watkins and Randy Walter · year: 2007 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Explains the move from one box per function to shared computers that host many functions, saving weight and wiring.

### Quiz
**Multiple choice.** What architecture used one box per function before Integrated Modular Avionics?
- Federated ✓
- Wireless
- Mechanical

**Multiple choice.** What does Integrated Modular Avionics save?
- Weight and wiring ✓
- Fuel taxes
- Pilot training entirely

**Multiple choice.** Who co-wrote the Integrated Modular Avionics paper with Christopher Watkins?
- Randy Walter ✓
- John Rushby
- Ying Yeh

**Multiple choice.** Which year did Watkins and Walter publish their paper?
- 2007 ✓
- 1999
- 2011

## Children of the Magenta
- id: ht22 · type: watch · creator: Warren VanderBurgh, American Airlines · year: 1997 · length: about 1 hour
- access: free | free online

### Introduction
A famous training talk warning pilots not to follow the magenta line of the autopilot blindly and to choose the right level of automation.

### Quiz
**Multiple choice.** Who gave the training talk “Children of the Magenta”?
- Warren VanderBurgh ✓
- William Langewiesche
- Jimmy Doolittle

**Multiple choice.** What does VanderBurgh urge pilots to choose?
- The right level of automation ✓
- The cheapest fuel
- The fastest route always

**Multiple choice.** Which airline produced “Children of the Magenta”?
- American Airlines ✓
- Qantas
- Air India

**Multiple choice.** Which year was “Children of the Magenta” recorded?
- 1997 ✓
- 2007
- 2009

## Automatic Dependent Surveillance–Broadcast (ADS-B) Out final rule
- id: ht23 · type: read · creator: US Federal Aviation Administration · year: 2010 · length: about 3 hours
- access: free | free online
- link: https://www.govinfo.gov/content/pkg/FR-2010-05-28/html/2010-12645.htm

### Introduction
The rule requiring aircraft to broadcast their satellite-derived position, letting controllers and other aircraft see them without radar.

### Quiz
**Multiple choice.** What does ADS-B Out require aircraft to broadcast?
- Their satellite-derived position ✓
- Music
- Passenger lists

**Multiple choice.** What can controllers see aircraft without, thanks to ADS-B?
- Radar ✓
- Radios
- Runways

**Multiple choice.** Which agency issued the ADS-B Out rule?
- US Federal Aviation Administration ✓
- ICAO
- EUROCAE

**Multiple choice.** Which year was the ADS-B Out final rule issued?
- 2010 ✓
- 2020
- 1997

## Reading current research
- id: ht24 · type: read · creator: *IEEE Aerospace and Electronic Systems Magazine*, Digital Avionics Systems Conference proceedings and arXiv eess.SY · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the system, how it was verified and what certification would need.

### Quiz
**Multiple choice.** What should you note about how an avionics result was checked?
- How it was verified ✓
- The paper's colour
- The authors' hobbies

**Multiple choice.** Which conference named here focuses on digital avionics?
- Digital Avionics Systems Conference ✓
- Cannes Film Festival
- World Cup

**Multiple choice.** Which arXiv section covers systems and control?
- eess.SY ✓
- q-bio
- hep-th

**Multiple choice.** Why ask what certification would need?
- New avionics must be proven safe before flight ✓
- It is never needed
- To set the price

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Weigh the benefits and risks of integrated modular avionics.
2. Explain how automation can both help and hurt pilots.
3. Summarise a recent avionics paper for a pilot.

---

# Final mastery check

Finishing all six stages makes you a capable student of avionics. To earn the **Ascent Mastery: Avionics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **System diagram.** Draw the avionics of a modern airliner and explain how data flows between systems.
3. **Accident analysis.** Analyse an accident involving avionics and propose design and training changes.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How does an airliner know where it is over the ocean?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Control engineering | Stage 4 | The Control engineering path | Free + paid |
| Embedded systems | Stage 5 | The Embedded systems path | Free + paid |
| Aerospace engineering | Stage 1 | The Aerospace engineering path | Free + paid |

# Bridges to other subjects

- **Software engineering:** safety-critical code.
- **Psychology:** human factors.
- **Electronics:** sensors and computers.
- **Law:** certification.
- **Space:** spacecraft guidance.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by avionics engineers and pilots from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
