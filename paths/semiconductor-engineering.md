---
path: Semiconductor engineering
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Semiconductor engineering

How chips are made: the physics of semiconductors, transistors and how they shrink, wafer fabrication and lithography, chip design from layout to tape-out, and the supply chains, geopolitics and carbon cost of the chip industry. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free university courses, a free textbook by a leading device engineer, open-source chip design tools and industry roadmaps cover the core. You need school algebra, physics and chemistry; some calculus helps from Stage 2. The path covers the chip industry in East Asia, Europe and the Americas. **It is knowledge, not a professional qualification.**

# About semiconductor engineering

Semiconductor engineering designs and makes the tiny devices, above all transistors, on which every computer, phone, car and power grid now depends. It joins solid-state physics, chemistry, materials, electrical engineering and some of the most precise manufacturing ever achieved.

This path begins with the invention of the transistor and the chip, teaches semiconductor physics and junctions, covers transistors and how they shrink, studies wafer fabrication and lithography, explores chip design and open-source tools, and ends with supply chains, sustainability and current research.

**Trivia**
- A single modern processor chip can hold tens of billions of transistors.
- Extreme ultraviolet lithography machines make their light by hitting tiny droplets of molten tin with a laser about 50,000 times a second.
- Silicon for chips is refined to better than 99.9999999% purity.
- Almost all of the world's most advanced chips are made in Taiwan.

### Timeline
- **1874 · Ferdinand Braun** discovers rectification in a crystal.
- **1947 · John Bardeen and Walter Brattain** build the first transistor at Bell Labs.
- **1954 · Bell Labs** makes the first practical silicon solar cell.
- **1958 · Jack Kilby** demonstrates the first integrated circuit.
- **1959 · Jean Hoerni and Robert Noyce** develop the planar process for silicon chips.
- **1960 · Mohamed Atalla and Dawon Kahng** make the first MOSFET.
- **1965 · Gordon Moore** predicts that chips will keep doubling in complexity.
- **1971 · Intel** releases the 4004 microprocessor.
- **1987 · TSMC** is founded as the first dedicated chip foundry.
- **2019 · Chipmakers** begin mass production with extreme ultraviolet lithography.

# What you will be able to do

At the end of this path you will know semiconductor engineering the way a strong undergraduate course expects. You will be able to:

- **Explain semiconductor physics:** energy bands, doping, carriers, drift, diffusion and the p–n junction.
- **Understand transistors:** MOSFETs, scaling, short-channel effects, FinFETs and memory.
- **Describe how chips are made:** wafers, oxidation, lithography, etching, deposition, doping and yield.
- **Follow chip design:** CMOS logic, layout, design rules, process design kits and tape-out.
- **Judge the industry:** roadmaps, supply chains, geopolitics and the environmental cost of chips.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Semiconductor engineers and engineering educators from more than one country will confirm them before the path is published. Knowledge only: not a professional qualification.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: The invention that changed everything.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, semiconductor-physics

The chip is one of the great inventions of the twentieth century. This stage gives you the story of its inventors, a free video channel on the industry, a Nobel lecture by the transistor's co-inventor, and a look inside real chips.

## The Chip: How Two Americans Invented the Microchip and Launched a Revolution
- id: hl1 · type: read · creator: T. R. Reid · year: 1984 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of Jack Kilby and Robert Noyce, who each invented the integrated circuit in 1958–59, told for general readers with clear explanations of the science.

### Quiz
**Multiple choice.** Which two inventors does Reid's *The Chip* follow?
- Jack Kilby and Robert Noyce ✓
- Bardeen and Brattain
- Gordon Moore and Andy Grove

**Multiple choice.** What did Kilby and Noyce each invent?
- The integrated circuit ✓
- The vacuum tube
- The laser

**Multiple choice.** Which company did Kilby work for when he made his first chip?
- Texas Instruments ✓
- Intel
- IBM

**Multiple choice.** When was *The Chip* first published?
- 1984 ✓
- 1958
- 2022

## Asianometry
- id: hl2 · type: watch · creator: Jon Y (YouTube) · length: about 10 hours
- access: free | free online
- link: https://www.youtube.com/c/Asianometry/videos

### Introduction
A free video channel explaining the history and business of the semiconductor industry, especially in Taiwan, Japan, South Korea and China.

### Quiz
**Multiple choice.** What is the Asianometry channel mostly about?
- The history and business of semiconductors and Asian technology ✓
- Cooking
- Football

**Multiple choice.** Which regions does Asianometry often cover?
- Taiwan, Japan, South Korea and China ✓
- Only Europe
- Only Antarctica

**Multiple choice.** Why watch Asianometry alongside textbooks?
- It explains the business and history behind the technology ✓
- It replaces all physics
- It is a cartoon

**Multiple choice.** Is Asianometry free to watch?
- Yes ✓
- No
- Only for subscribers

## Transistor Technology Evokes New Physics (Nobel lecture)
- id: hl3 · type: read · creator: William Shockley · year: 1956 · length: about 2 hours
- access: free | free online
- link: https://www.nobelprize.org/prizes/physics/1956/shockley/lecture/

### Introduction
The Nobel lecture of one of the transistor's inventors, explaining electrons and holes and how the junction transistor works.

### Quiz
**Multiple choice.** Which device is Shockley's Nobel lecture about?
- The transistor ✓
- The laser
- The light bulb

**Multiple choice.** What are holes in a semiconductor, as Shockley explains them?
- Missing electrons that behave like positive charges ✓
- Physical holes drilled in the crystal
- Air bubbles

**Multiple choice.** Which laboratory did Shockley work at when the transistor was invented?
- Bell Labs ✓
- CERN
- Los Alamos

**Multiple choice.** When did Shockley give his Nobel lecture?
- 1956 ✓
- 1947
- 1965

## Look inside real chips with Ken Shirriff
- id: hl4 · type: course · creator: Ken Shirriff (righto.com) · length: about 5 hours
- access: free | free online
- link: https://www.righto.com/

### Introduction
A free blog that reverse-engineers chips from microscope photos of the silicon die, showing transistors, wires and logic gates you can see.

### Quiz
**Multiple choice.** How does Ken Shirriff study chips?
- From microscope photos of the silicon die ✓
- By reading adverts
- By listening to them

**Multiple choice.** What can you see in a die photo of an old chip?
- Transistors, wiring and logic blocks ✓
- Only a logo
- Nothing

**Multiple choice.** Why are old chips easier to study than new ones?
- Their features are large enough to see with a microscope ✓
- They are made of glass
- They have no transistors

**Multiple choice.** Is Shirriff's blog free?
- Yes ✓
- No
- Only for engineers

---

# Stage 2: Semiconductor Physics
level: Explorer
intent: Bands, carriers and junctions.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, semiconductor-physics

This stage teaches the physics behind every device: energy bands, doping, how carriers move, and the p–n junction.

## Semiconductor Device Fundamentals
- id: hl5 · type: read · creator: Robert F. Pierret · year: 1996 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A clear, widely used textbook on carriers, doping, drift and diffusion, p–n junctions, bipolar transistors and MOSFETs.

### Quiz
**Multiple choice.** What does doping do to a semiconductor, as Pierret explains?
- Adds impurities to control the number of carriers ✓
- Makes it shiny
- Melts it

**Multiple choice.** What is diffusion of carriers?
- Movement from high to low concentration ✓
- Movement caused only by light
- Carriers disappearing

**Multiple choice.** Who wrote *Semiconductor Device Fundamentals*?
- Robert F. Pierret ✓
- S. M. Sze
- Chenming Hu

**Multiple choice.** When was *Semiconductor Device Fundamentals* published?
- 1996 ✓
- 1969
- 2010

## Microelectronic Devices and Circuits (6.012)
- id: hl6 · type: course · creator: MIT OpenCourseWare · length: about 40 hours
- access: free | free to study online
- link: https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/

### Introduction
Free MIT lectures and problem sets on semiconductor physics, diodes, MOSFETs and the circuits built from them.

### Quiz
**Multiple choice.** Which university offers 6.012 Microelectronic Devices and Circuits?
- MIT ✓
- Stanford
- Cambridge

**Multiple choice.** Which two subjects does 6.012 link?
- Devices and the circuits built from them ✓
- Chemistry and art
- History and law

**Multiple choice.** What device lets current flow mainly one way?
- A diode ✓
- A resistor
- A capacitor

**Multiple choice.** Are the 6.012 materials free?
- Yes ✓
- No
- Only for MIT students

## PVEducation
- id: hl7 · type: read · creator: Christiana Honsberg and Stuart Bowden · length: about 8 hours
- access: free | free online
- link: https://pveducation.org/pvcdrom/welcome-to-pvcdrom

### Introduction
A free interactive textbook on solar cells, with excellent chapters on semiconductors, generation and recombination of carriers, and the p–n junction.

### Quiz
**Multiple choice.** Which device is PVEducation built around?
- The solar cell ✓
- The microprocessor
- The laser

**Multiple choice.** What happens when light is absorbed in a solar cell, according to PVEducation?
- Electron–hole pairs are generated ✓
- The cell melts
- Nothing

**Multiple choice.** What is recombination?
- Electrons and holes meeting and cancelling out ✓
- Recycling chips
- Mixing chemicals

**Multiple choice.** Is PVEducation free?
- Yes ✓
- No
- Only for students

## Physics of Semiconductor Devices
- id: hl8 · type: read · creator: S. M. Sze, later editions with Kwok K. Ng and Yiming Li · year: 1969 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The most cited reference on semiconductor devices, covering junctions, transistors, memory, power devices and optoelectronics in depth.

### Quiz
**Multiple choice.** Who first wrote *Physics of Semiconductor Devices*?
- S. M. Sze ✓
- Robert Pierret
- William Shockley

**Multiple choice.** Why is Sze's book called a reference rather than a first textbook?
- It covers devices in great depth for specialists ✓
- It has no equations
- It is a novel

**Multiple choice.** Which devices does Sze cover besides transistors?
- Memory, power and optoelectronic devices ✓
- Only resistors
- Only cables

**Multiple choice.** When was *Physics of Semiconductor Devices* first published?
- 1969 ✓
- 1996
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the p–n junction to a friend using a crowd of people.
2. Why does adding a few impurity atoms change silicon so much?
3. How does a solar cell turn light into current?

---

# Stage 3: Transistors and Scaling
level: Reader
intent: Making switches smaller and smaller.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, microelectronics

This stage covers the MOSFET, the rules that let it shrink for decades, the problems that ended easy scaling, and the 3D transistors that followed.

## Modern Semiconductor Devices for Integrated Circuits
- id: hl9 · type: read · creator: Chenming Hu · year: 2010 · length: about 30 hours for selected chapters
- access: free | free online

### Introduction
A free textbook by a co-inventor of the FinFET covering MOSFETs, scaling, leakage, memory devices and the device models used in chip design.

### Quiz
**Multiple choice.** Which 3D transistor did Chenming Hu help invent?
- The FinFET ✓
- The vacuum tube
- The bipolar transistor

**Multiple choice.** What is leakage current in a MOSFET?
- Current that flows even when the transistor is off ✓
- Water in the chip
- A broken wire

**Multiple choice.** Why does leakage matter in modern chips?
- It wastes power and heats the chip ✓
- It speeds chips up
- It has no effect

**Multiple choice.** Is Hu's textbook free?
- Yes ✓
- No
- Only in California

## Design of Ion-Implanted MOSFETs with Very Small Physical Dimensions
- id: hl10 · type: read · creator: Robert Dennard and colleagues, *IEEE Journal of Solid-State Circuits* · year: 1974 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper that set out scaling rules: shrink a transistor's dimensions and voltage together, and it gets faster while power density stays the same.

### Quiz
**Multiple choice.** What do Dennard's scaling rules shrink together?
- Dimensions and voltage ✓
- Price and profit
- Colour and size

**Multiple choice.** What stays constant under ideal Dennard scaling?
- Power density ✓
- Transistor size
- Chip price

**Multiple choice.** Why did Dennard scaling break down in the 2000s?
- Voltage could not keep falling without leakage ✓
- Silicon ran out
- Chips became too cheap

**Multiple choice.** When was Dennard's scaling paper published?
- 1974 ✓
- 1965
- 2000

## Chip Hall of Fame
- id: hl11 · type: read · creator: IEEE Spectrum · length: about 4 hours
- access: free | free online
- link: https://spectrum.ieee.org/welcome-to-the-chip-hall-of-fame

### Introduction
Short free articles on the most important chips in history, from early logic and memory to microprocessors, image sensors and AI accelerators.

### Quiz
**Multiple choice.** Which magazine runs the Chip Hall of Fame?
- IEEE Spectrum ✓
- Vogue
- National Geographic

**Multiple choice.** Which Intel chip is often called the first commercial microprocessor?
- The 4004 ✓
- The Pentium
- The Core i7

**Multiple choice.** What links the chips in the Hall of Fame?
- Each changed technology or the industry ✓
- They are all from one company
- They are all new

**Multiple choice.** Is the Chip Hall of Fame free?
- Yes ✓
- No
- Only for members

## FinFET: A Self-Aligned Double-Gate MOSFET Scalable to 20 nm
- id: hl12 · type: read · creator: Digh Hisamoto, Chenming Hu, Tsu-Jae King and colleagues, *IEEE Transactions on Electron Devices* · year: 2000 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The paper describing the FinFET, a transistor whose channel stands up like a fin with the gate wrapped around it, now used in most advanced chips.

### Quiz
**Multiple choice.** What shape is the channel of a FinFET?
- A thin vertical fin ✓
- A flat sheet
- A sphere

**Multiple choice.** Why does wrapping the gate around the fin help?
- The gate controls the channel better and reduces leakage ✓
- It looks nicer
- It uses more silicon

**Multiple choice.** Which university group led the FinFET paper?
- The University of California, Berkeley ✓
- MIT
- Oxford

**Multiple choice.** When was the FinFET paper published?
- 2000 ✓
- 1974
- 2019

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain Dennard scaling and why it ended.
2. Why did transistors move from flat to 3D shapes?
3. Choose a chip from the Hall of Fame and explain why it mattered.

---

# Stage 4: Making Chips
level: Connoisseur
intent: Wafers, lithography and the fab.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, semiconductor-materials

A chip factory, or fab, may be the most complex factory ever built. This stage covers the process steps, lithography and the machines that make the smallest features.

## Silicon VLSI Technology
- id: hl13 · type: read · creator: James Plummer, Michael Deal and Peter Griffin · year: 2000 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook on the process steps of chip making: crystal growth, oxidation, lithography, ion implantation, diffusion, etching and deposition.

### Quiz
**Multiple choice.** Which process step patterns features onto a wafer, in *Silicon VLSI Technology*?
- Lithography ✓
- Polishing
- Packaging

**Multiple choice.** What does ion implantation do?
- Shoots dopant atoms into the silicon ✓
- Cleans the wafer
- Paints the chip

**Multiple choice.** Who wrote *Silicon VLSI Technology* with Michael Deal and Peter Griffin?
- James Plummer ✓
- S. M. Sze
- Carver Mead

**Multiple choice.** When was *Silicon VLSI Technology* published?
- 2000 ✓
- 1980
- 2010

## Micro/Nano Processing Technology (6.152J)
- id: hl14 · type: course · creator: MIT OpenCourseWare · length: about 30 hours
- access: free | free to study online
- link: https://ocw.mit.edu/courses/6-152j-micro-nano-processing-technology-fall-2005

### Introduction
Free MIT lecture notes and labs on cleanroom fabrication: oxidation, photolithography, etching, thin films and device testing.

### Quiz
**Multiple choice.** Which university offers 6.152J Micro/Nano Processing Technology?
- MIT ✓
- Delft
- Tokyo University

**Multiple choice.** Why are chips made in cleanrooms?
- Tiny dust particles can ruin devices ✓
- To keep workers warm
- For the light

**Multiple choice.** What does etching do in 6.152J?
- Removes material in a pattern ✓
- Adds paint
- Measures voltage

**Multiple choice.** Are the 6.152J materials free?
- Yes ✓
- No
- Only for MIT students

## Focus: The ASML Way
- id: hl15 · type: read · creator: Marc Hijink · year: 2023 · length: about 9 hours
- access: paid | buy, or borrow from a library

### Introduction
A Dutch journalist tells the story of ASML, the only company that makes extreme ultraviolet lithography machines, and its place in global politics.

### Quiz
**Multiple choice.** What does ASML make?
- Lithography machines for chip making ✓
- Smartphones
- Cars

**Multiple choice.** Which country is ASML based in?
- The Netherlands ✓
- Taiwan
- The United States

**Multiple choice.** What is special about ASML's EUV machines?
- No other company makes them ✓
- They are cheap
- They are small

**Multiple choice.** Who wrote *Focus: The ASML Way*?
- Marc Hijink ✓
- Chris Miller
- T. R. Reid

## Semiconductor Engineering Knowledge Centers
- id: hl16 · type: read · creator: Semiconductor Engineering (semiengineering.com) · length: about 5 hours
- access: free | free online

### Introduction
A free online industry publication with short reference articles on process steps, yield, metrology, packaging and design topics.

### Quiz
**Multiple choice.** What does yield mean in chip making?
- The share of chips on a wafer that work ✓
- The profit per chip
- The speed of a chip

**Multiple choice.** What is metrology in a fab?
- Measuring features and layers to check the process ✓
- Weather forecasting
- Studying metals only

**Multiple choice.** What is advanced packaging?
- Joining several chips closely in one package ✓
- Wrapping chips in paper
- Shipping chips

**Multiple choice.** Are the Knowledge Centers free?
- Yes ✓
- No
- Only for subscribers

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Draw the main steps to make a single transistor on a wafer.
2. Why is lithography the most expensive step in a fab?
3. Why does one company make all EUV machines, and what risks follow?

---

# Stage 5: Designing Chips
level: Specialist
intent: From logic to layout to tape-out.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, integrated-circuits

Chips are designed by engineers who never touch silicon. This stage covers the classic design method, open-source tools that let anyone design a chip, and where future speed-ups may come from.

## Introduction to VLSI Systems
- id: hl17 · type: read · creator: Carver Mead and Lynn Conway · year: 1980 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The book that let thousands of students design chips, with simple design rules that separated design from fabrication.

### Quiz
**Multiple choice.** Who wrote *Introduction to VLSI Systems*?
- Carver Mead and Lynn Conway ✓
- Kilby and Noyce
- Plummer and Deal

**Multiple choice.** What did Mead and Conway's simple design rules separate?
- Chip design from fabrication ✓
- Hardware from software
- Students from teachers

**Multiple choice.** What does VLSI stand for?
- Very large-scale integration ✓
- Very low silicon input
- Variable laser system interface

**Multiple choice.** When was *Introduction to VLSI Systems* published?
- 1980 ✓
- 1974
- 2000

## Tiny Tapeout
- id: hl18 · type: course · creator: Matt Venn and the Tiny Tapeout community · length: about 15 hours
- access: free-and-paid | the lessons and tools are free; making a chip is paid
- link: https://tinytapeout.com/

### Introduction
A project that lets beginners design a small digital circuit with free tools and have it made on a shared real chip.

### Quiz
**Multiple choice.** What does Tiny Tapeout let beginners do?
- Design a small circuit and get it made on a real chip ✓
- Repair phones
- Build robots only

**Multiple choice.** What does tape-out mean?
- Sending a finished chip design to be manufactured ✓
- Wrapping a chip
- Testing with tape

**Multiple choice.** How does Tiny Tapeout keep costs low?
- Many designs share one chip ✓
- It uses no silicon
- It is a simulation only

**Multiple choice.** Are Tiny Tapeout's lessons free?
- Yes, though making a chip costs money ✓
- No
- Only for companies

## SkyWater SKY130 open process design kit
- id: hl19 · type: read · creator: Google and SkyWater Technology · year: 2020 · length: about 6 hours
- access: free | free online
- link: https://skywater-pdk.readthedocs.io/en/main/

### Introduction
The first open-source process design kit for a real manufacturing process, publishing the rules and models needed to design chips for a 130 nm process.

### Quiz
**Multiple choice.** What does a process design kit contain?
- The rules and models for designing chips on a process ✓
- Packaging materials
- Office furniture

**Multiple choice.** Why was the SKY130 kit important?
- It was the first open-source kit for a real manufacturing process ✓
- It was the smallest process ever
- It was secret

**Multiple choice.** Which two companies released SKY130?
- Google and SkyWater Technology ✓
- Apple and Intel
- ASML and TSMC

**Multiple choice.** When was the SKY130 kit released?
- 2020 ✓
- 1980
- 2010

## There's Plenty of Room at the Top
- id: hl20 · type: read · creator: Charles Leiserson, Neil Thompson, Joel Emer and colleagues, *Science* · year: 2020 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
As transistor shrinking slows, the authors argue that future speed-ups must come from better software, algorithms and specialised hardware.

### Quiz
**Multiple choice.** Where do Leiserson and colleagues say future computing gains must come from?
- Software, algorithms and hardware architecture ✓
- Only smaller transistors
- Nowhere

**Multiple choice.** Which earlier talk does the title “There's Plenty of Room at the Top” echo?
- Feynman's “There's Plenty of Room at the Bottom” ✓
- Moore's 1965 paper
- Shockley's Nobel lecture

**Multiple choice.** Which journal published the article?
- *Science* ✓
- *The Lancet*
- *Nature Genetics*

**Multiple choice.** When was “There's Plenty of Room at the Top” published?
- 2020 ✓
- 1959
- 2000

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a simple logic gate in CMOS and draw its layout.
2. What would it take for anyone to design their own chip?
3. If transistors stop shrinking, how will computers keep getting faster?

---

# Stage 6: Industry, Geopolitics and Sustainability
level: Expert
intent: Chips and the world.
gate: Score 70% or more across this stage's quizzes.
covers: semiconductor-engineering, microelectronics

The final stage looks at the chip industry as a whole: the roadmaps it follows, its fragile global supply chain, its carbon and water footprint, and reading research yourself.

## International Roadmap for Devices and Systems
- id: hl21 · type: read · creator: IEEE · length: about 6 hours for selected chapters
- access: free | free online

### Introduction
The industry's long-range forecast of where transistors, memory, packaging and systems are heading, and the problems that must be solved to get there.

### Quiz
**Multiple choice.** What does the International Roadmap for Devices and Systems forecast?
- Where chip technology is heading over the next 15 years ✓
- Road traffic
- Weather

**Multiple choice.** Which organisation publishes the IRDS?
- IEEE ✓
- OPEC
- FIFA

**Multiple choice.** Which earlier roadmap did the IRDS replace?
- The International Technology Roadmap for Semiconductors ✓
- The Paris Agreement
- The Highway Code

**Multiple choice.** Is the IRDS free to read?
- Yes, with free registration ✓
- No
- Only for chipmakers

## Strengthening the Global Semiconductor Supply Chain in an Uncertain Era
- id: hl22 · type: read · creator: Boston Consulting Group and the Semiconductor Industry Association · year: 2021 · length: about 4 hours
- access: free | free online

### Introduction
A study showing that no country makes chips alone, but that some steps, especially advanced manufacturing in East Asia, are dangerously concentrated.

### Quiz
**Multiple choice.** What did the BCG and SIA study find about chip supply chains?
- No country makes chips alone, but some steps are dangerously concentrated ✓
- One country does everything
- Supply chains are simple

**Multiple choice.** Where is most advanced chip manufacturing concentrated, according to the study?
- East Asia, especially Taiwan ✓
- Western Europe
- Africa

**Multiple choice.** Which industry body co-authored the study?
- The Semiconductor Industry Association ✓
- The Red Cross
- The IEA

**Multiple choice.** When was the BCG and SIA supply chain study published?
- 2021 ✓
- 2010
- 1987

## Chasing Carbon: The Elusive Environmental Footprint of Computing
- id: hl23 · type: read · creator: Udit Gupta and colleagues · year: 2021 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/2011.02839

### Introduction
A study showing that for many devices most carbon emissions come from making the chips, not from using them.

### Quiz
**Multiple choice.** Where do most emissions of many computing devices come from, according to *Chasing Carbon*?
- Manufacturing the chips and hardware ✓
- Charging the battery
- Shipping only

**Multiple choice.** Why does chip manufacturing use so much energy?
- Fabs run many complex, energy-hungry steps in cleanrooms ✓
- Chips are heavy
- It does not

**Multiple choice.** Who led *Chasing Carbon*?
- Udit Gupta ✓
- Gordon Moore
- Lynn Conway

**Multiple choice.** When was *Chasing Carbon* published?
- 2021 ✓
- 2000
- 2015

## Reading current research
- id: hl24 · type: read · creator: *IEEE Transactions on Electron Devices*, *IEEE Electron Device Letters* and the International Electron Devices Meeting · length: about 10 hours
- access: free-and-paid | some papers are open access

### Introduction
Choose a question from this path and read a recent paper, noting whether results come from simulation or real devices, how many devices were measured and how the results compare with today's industry.

### Quiz
**Multiple choice.** Which yearly meeting is a leading venue for new transistor research?
- The International Electron Devices Meeting ✓
- The Olympic Games
- The Cannes Film Festival

**Multiple choice.** Why ask how many devices a paper measured?
- One good device may not mean a process works reliably ✓
- One device always proves everything
- It never matters

**Multiple choice.** What should you note when reading a device paper?
- Simulation or measurement, sample size and comparison with industry ✓
- Only the title
- The font

**Multiple choice.** Does reading chip research make you a qualified engineer?
- No ✓
- Yes
- Only in Taiwan

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Should every large country try to make its own advanced chips?
2. How could the chip industry cut its carbon and water use?
3. Summarise a recent device paper for a non-specialist.

---

# Final mastery check

Finishing all six stages makes you a capable student of semiconductor engineering. To earn the **Ascent Mastery: Semiconductor Engineering** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen problems on doping, junctions, MOSFET behaviour and scaling.
3. **Design project.** Design a small digital circuit with open-source tools and explain its layout.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “How do you make something with billions of parts on a fingernail?”

The certificate needs every stage passed, and is knowledge only: not a professional qualification.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Electronics | Stage 1 | The Electronics path | Free + paid |
| Condensed matter physics | Stage 2 | The Condensed matter physics path | Free + paid |
| Computer architecture | Stage 5 | The Computer architecture path | Free + paid |

# Bridges to other subjects

- **Electronics:** circuits from devices.
- **Condensed matter physics:** bands and carriers.
- **Computer architecture:** what chips compute.
- **Materials science:** silicon and new materials.
- **Nanotechnology:** making very small things.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by semiconductor engineers and engineering educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
