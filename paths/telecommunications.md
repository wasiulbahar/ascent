---
path: Telecommunications
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Telecommunications

How messages cross distance: telegraphs and cables, modulation and noise, wireless and mobile networks, optical fibre and switching, satellites and spectrum, and the business and politics of connection. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, open textbooks, classic papers, official standards and online radio receivers cover the core. You need school algebra and trigonometry; complex numbers help from Stage 2. The path covers connectivity in every region, including the digital divide. **It is knowledge, not a professional qualification.**

# About telecommunications

Telecommunications engineering designs the systems that carry voice, video and data over distance: telegraph and telephone lines, radio, mobile networks, undersea fibre cables and satellites. Almost every message you send today crosses several of them.

This path begins with the telegraph and the first ocean cables, teaches modulation, noise and digital communication, covers wireless and mobile networks, explores optical fibre and switching, studies satellites and spectrum, and ends with the industry, policy and current research.

**Trivia**
- The first transatlantic telegraph cable, laid in 1858, worked for only about three weeks before failing.
- The International Telecommunication Union, founded in 1865 as the International Telegraph Union, is the oldest agency in the United Nations family.
- Arthur C. Clarke described communication satellites in geostationary orbit in 1945, nearly 20 years before the first one flew.
- An undertaker, Almon Strowger, invented the automatic telephone exchange, reportedly because he believed operators were diverting his customers' calls.

### Timeline
- **1844 · Samuel Morse** sends “What hath God wrought” by telegraph.
- **1858 · The first transatlantic cable** carries messages for a few weeks.
- **1865 · The International Telegraph Union** is founded in Paris.
- **1876 · Alexander Graham Bell** patents the telephone.
- **1891 · Almon Strowger** patents the automatic telephone exchange.
- **1901 · Guglielmo Marconi** sends radio signals across the Atlantic.
- **1936 · Edwin Armstrong** publishes frequency modulation.
- **1962 · Telstar** relays live television across the Atlantic.
- **1987 · The erbium-doped fibre amplifier** is demonstrated.
- **2019 · 5G mobile networks** launch commercially.

# What you will be able to do

At the end of this path you will know telecommunications the way a strong undergraduate course expects. You will be able to:

- **Explain how signals carry information:** modulation, bandwidth, noise and digital communication.
- **Analyse wireless links:** fading, diversity, cells, MIMO and mobile generations.
- **Describe the backbone:** optical fibre, amplifiers, switching and standards.
- **Understand satellites and spectrum:** orbits, link budgets, regulation and auctions.
- **Judge telecoms in society:** industry structure, regulation and the digital divide.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Telecommunications engineers and educators from more than one country will confirm them before the path is published. Knowledge only: not a professional qualification.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Messages across distance.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, communication-theory

Telecommunications begins with the telegraph, which shrank the world in the 1800s. This stage gives you its story, the history of ocean cables, a live radio receiver in your browser and the history of the world's oldest international agency.

## The Victorian Internet
- id: tb1 · type: read · creator: Tom Standage · year: 1998 · length: about 7 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of the telegraph, which connected the world in the 1800s and brought online romances, codes, scams and information overload long before the internet.

### Quiz
**Multiple choice.** Who wrote *The Victorian Internet*?
- Tom Standage ✓
- Tim Wu
- Jon Gertner

**Multiple choice.** Which technology does *The Victorian Internet* describe?
- The telegraph ✓
- The smartphone
- The fax machine

**Multiple choice.** Which modern problem did the telegraph already bring, according to Standage?
- Information overload ✓
- Computer viruses
- Spam email

**Multiple choice.** When was *The Victorian Internet* published?
- 1998 ✓
- 1858
- 2012

## History of the Atlantic Cable and Undersea Communications
- id: tb2 · type: read · creator: Bill Burns (atlantic-cable.com) · length: about 4 hours
- access: free | free online

### Introduction
A free website on undersea cables from 1850 to today, with photographs, documents and the dramatic story of the 1858 and 1866 transatlantic cables.

### Quiz
**Multiple choice.** How long did the 1858 transatlantic cable work?
- About three weeks ✓
- About fifty years
- It never carried a message

**Multiple choice.** Which ship laid the successful 1866 transatlantic cable?
- The *Great Eastern* ✓
- The *Titanic*
- The *Beagle*

**Multiple choice.** Who runs the atlantic-cable.com history site?
- Bill Burns ✓
- Tom Standage
- Arthur C. Clarke

**Multiple choice.** Is the Atlantic cable history site free?
- Yes ✓
- No
- Only for members

## WebSDR
- id: tb3 · type: course · creator: Pieter-Tjerk de Boer, University of Twente · year: 2008 · length: about 3 hours
- access: free | free online

### Introduction
Listen live to radio bands through receivers around the world, in your browser. Tune across signals and watch the waterfall display of frequencies.

### Quiz
**Multiple choice.** What does WebSDR let you do?
- Tune real radio receivers from your browser ✓
- Buy radios
- Make phone calls

**Multiple choice.** Which university hosts the original WebSDR?
- The University of Twente ✓
- MIT
- Peking University

**Multiple choice.** What does a waterfall display show?
- Signal strength across frequency over time ✓
- Water levels
- Rainfall

**Multiple choice.** Does WebSDR cost money to use?
- No, it is free ✓
- Yes
- Only outside Europe

## ITU history portal
- id: tb4 · type: read · creator: International Telecommunication Union · length: about 3 hours
- access: free | free online
- link: https://www.itu.int/en/history

### Introduction
The history of the ITU, founded in 1865 to agree telegraph rules between countries, and how it grew to coordinate radio, satellites and global standards.

### Quiz
**Multiple choice.** In which city was the International Telegraph Union founded?
- Paris ✓
- Geneva
- Washington

**Multiple choice.** Why was the ITU founded in 1865?
- To agree telegraph rules between countries ✓
- To build railways
- To run the Olympics

**Multiple choice.** What does the ITU coordinate today?
- Radio spectrum, satellite orbits and standards ✓
- Football rules
- Airline menus

**Multiple choice.** In which year was the ITU founded?
- 1865 ✓
- 1945
- 1901

---

# Stage 2: Signals, Modulation and Noise
level: Explorer
intent: Carrying information on waves.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, signal-processing

This stage teaches how information rides on waves: amplitude and frequency modulation, noise, digital modulation and software-defined radio.

## Communication Systems
- id: tb5 · type: read · creator: Simon Haykin · year: 1978 · length: about 40 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook on analogue and digital modulation, noise, bandwidth and the performance of communication links.

### Quiz
**Multiple choice.** Who wrote *Communication Systems*?
- Simon Haykin ✓
- Andrea Goldsmith
- Govind Agrawal

**Multiple choice.** What is modulation, as Haykin describes it?
- Putting information onto a carrier wave ✓
- Turning a radio off
- Measuring temperature

**Multiple choice.** What limits every communication link in Haykin's book?
- Noise and bandwidth ✓
- Paint colour
- Cable length only

**Multiple choice.** When was Haykin's *Communication Systems* first published?
- 1978 ✓
- 1936
- 2005

## Principles of Digital Communication I (6.450)
- id: tb6 · type: course · creator: Robert Gallager, MIT OpenCourseWare · year: 2006 · length: about 40 hours
- access: free | free online
- link: https://ocw.mit.edu/courses/6-450-principles-of-digital-communication-i-fall-2009/

### Introduction
Free MIT lectures and notes on source coding, quantisation, modulation, detection in noise and the theory behind modern digital links.

### Quiz
**Multiple choice.** Who taught MIT's 6.450 digital communication course?
- Robert Gallager ✓
- Simon Haykin
- Tom Standage

**Multiple choice.** What does detection in noise mean in 6.450?
- Deciding which symbol was sent despite noise ✓
- Finding lost cables
- Measuring loudness

**Multiple choice.** What is quantisation?
- Rounding a signal's values to a set of levels ✓
- Counting atoms
- Building towers

**Multiple choice.** Are the 6.450 materials free?
- Yes ✓
- No
- Only at MIT

## PySDR: A Guide to SDR and DSP using Python
- id: tb7 · type: read · creator: Marc Lichtman · length: about 15 hours
- access: free | free online
- link: https://pysdr.org

### Introduction
A free guide to software-defined radio: IQ sampling, modulation, filters, synchronisation and decoding real signals with Python and cheap radio hardware.

### Quiz
**Multiple choice.** Who wrote *PySDR*?
- Marc Lichtman ✓
- Pieter-Tjerk de Boer
- Robert Gallager

**Multiple choice.** What does SDR stand for?
- Software-defined radio ✓
- Satellite data relay
- Signal delay ratio

**Multiple choice.** What is IQ sampling in *PySDR*?
- Recording a signal as in-phase and quadrature parts ✓
- Measuring intelligence
- Taking photos

**Multiple choice.** Is *PySDR* free to read online?
- Yes ✓
- No
- Only in print

## A Method of Reducing Disturbances in Radio Signaling by a System of Frequency Modulation
- id: tb8 · type: read · creator: Edwin Howard Armstrong · year: 1936 · length: about 3 hours
- access: free-and-paid | free summaries online

### Introduction
Armstrong showed that wideband frequency modulation could cut static and noise far below that of amplitude modulation, the basis of FM radio.

### Quiz
**Multiple choice.** Who introduced wideband FM radio?
- Edwin Howard Armstrong ✓
- Guglielmo Marconi
- Alexander Graham Bell

**Multiple choice.** What did Armstrong's FM reduce compared with AM?
- Static and noise ✓
- Range to zero
- The number of stations

**Multiple choice.** What does FM vary to carry a signal?
- The frequency of the carrier ✓
- The colour of the carrier
- The cable length

**Multiple choice.** In which year did Armstrong publish his FM paper?
- 1936 ✓
- 1901
- 1978

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare AM and FM for a radio station in a noisy city.
2. Decode a simple signal with a software-defined radio or a recorded file.
3. Why does more bandwidth allow more data?

---

# Stage 3: Wireless and Mobile Networks
level: Reader
intent: Cells, fading and many antennas.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, wireless-networks

This stage covers wireless links and mobile networks: fading and diversity, the cellular concept, multiple antennas and 5G.

## Fundamentals of Wireless Communication
- id: tb9 · type: read · creator: David Tse and Pramod Viswanath · year: 2005 · length: about 40 hours for selected chapters
- access: free | free online from the authors
- link: https://web.stanford.edu/~dntse/wireless_book.html

### Introduction
A leading textbook on fading channels, diversity, OFDM, multiple antennas and the capacity of wireless systems, free from the authors' website.

### Quiz
**Multiple choice.** Who wrote *Fundamentals of Wireless Communication* with Viswanath?
- David Tse ✓
- Simon Haykin
- Erik Dahlman

**Multiple choice.** What is fading in a wireless channel?
- Changes in signal strength as waves add and cancel ✓
- The colour of a screen
- A battery running down

**Multiple choice.** What does diversity give a wireless link?
- Several independent chances to receive the signal ✓
- More advertisements
- Less bandwidth

**Multiple choice.** Is the Tse and Viswanath textbook free from its authors?
- Yes ✓
- No
- Only in libraries

## Advanced Mobile Phone Service: The Cellular Concept
- id: tb10 · type: read · creator: V. H. MacDonald, *Bell System Technical Journal* · year: 1979 · length: about 3 hours
- access: free | free online

### Introduction
The paper that set out cellular design: divide an area into cells, reuse frequencies in distant cells, and split cells as demand grows.

### Quiz
**Multiple choice.** What is frequency reuse in the cellular concept?
- Using the same frequencies again in distant cells ✓
- Recycling old phones
- Using one frequency worldwide

**Multiple choice.** What shape are cells drawn as in MacDonald's paper?
- Hexagons ✓
- Circles only
- Stars

**Multiple choice.** What happens when demand grows, according to the cellular concept?
- Cells are split into smaller cells ✓
- Phones are banned
- Frequencies are sold

**Multiple choice.** When was MacDonald's cellular concept paper published?
- 1979 ✓
- 1962
- 1999

## Capacity of Multi-antenna Gaussian Channels
- id: tb11 · type: read · creator: İ. Emre Telatar · year: 1999 · length: about 3 hours
- access: free | free online

### Introduction
Telatar showed that using several antennas at both ends can multiply a wireless link's capacity, the theory behind MIMO in Wi-Fi and 4G and 5G.

### Quiz
**Multiple choice.** What did Telatar show multiple antennas can multiply?
- A wireless link's capacity ✓
- Its price
- Its weight

**Multiple choice.** What is the technique based on Telatar's result called?
- MIMO ✓
- AM
- Morse code

**Multiple choice.** Which everyday technologies use MIMO?
- Wi-Fi and 4G and 5G ✓
- Telegraphs
- Vinyl records

**Multiple choice.** When was Telatar's multi-antenna paper published in a journal?
- 1999 ✓
- 1979
- 2018

## 5G NR: The Next Generation Wireless Access Technology
- id: tb12 · type: read · creator: Erik Dahlman, Stefan Parkvall and Johan Sköld · year: 2018 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
Engineers who helped write the standard explain how 5G New Radio works: flexible numerology, massive antenna arrays, millimetre waves and low latency.

### Quiz
**Multiple choice.** Who wrote *5G NR* with Parkvall and Sköld?
- Erik Dahlman ✓
- David Tse
- Tim Wu

**Multiple choice.** What does NR stand for in 5G NR?
- New Radio ✓
- Network Relay
- Noise Reduction

**Multiple choice.** Which new frequency range does 5G add?
- Millimetre waves ✓
- Long waves below 1 kHz
- Visible light only

**Multiple choice.** When was *5G NR* first published?
- 2018 ✓
- 2005
- 1999

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why phones work in crowded cities thanks to cells.
2. How do multiple antennas increase data rates?
3. Compare 4G and 5G for a rural area.

---

# Stage 4: Fibre, Switching and Standards
level: Connoisseur
intent: The backbone of the network.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, computer-networks

This stage looks at the backbone: optical fibre and amplifiers, the switching of calls, and how global standards are agreed.

## Fiber-Optic Communication Systems
- id: tb13 · type: read · creator: Govind P. Agrawal · year: 1992 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A standard textbook on how light carries data through glass fibre: attenuation, dispersion, lasers, detectors and wavelength-division multiplexing.

### Quiz
**Multiple choice.** Who wrote *Fiber-Optic Communication Systems*?
- Govind P. Agrawal ✓
- Simon Haykin
- Erik Dahlman

**Multiple choice.** What is dispersion in an optical fibre?
- Pulses spreading out as they travel ✓
- The fibre breaking
- Light turning into sound

**Multiple choice.** What does wavelength-division multiplexing do?
- Sends many colours of light down one fibre ✓
- Splits a cable in two
- Slows data down

**Multiple choice.** When was Agrawal's *Fiber-Optic Communication Systems* first published?
- 1992 ✓
- 1966
- 2018

## The erbium-doped fibre amplifier
- id: tb14 · type: read · creator: David Payne, Emmanuel Desurvire and colleagues, with free explainers · year: 1987 · length: about 2 hours
- access: free-and-paid | free explainers online

### Introduction
Fibre doped with erbium amplifies light directly, without turning it into electricity, making long-distance, many-wavelength fibre links possible.

### Quiz
**Multiple choice.** Which element is added to the fibre in an EDFA?
- Erbium ✓
- Uranium
- Gold

**Multiple choice.** What does an erbium-doped fibre amplifier amplify directly?
- Light ✓
- Sound
- Electric current

**Multiple choice.** Why did the EDFA change long-distance links?
- Light no longer had to be turned into electricity to be boosted ✓
- It made cables shorter
- It replaced satellites

**Multiple choice.** When was the erbium-doped fibre amplifier demonstrated?
- 1987 ✓
- 1966
- 1999

## Strowger and the automatic exchange
- id: tb15 · type: read · creator: Free histories and telephone museum resources · year: 1891 · length: about 2 hours
- access: free | free online
- link: https://ethw.org/Electromechanical_Telephone-Switching

### Introduction
Almon Strowger's stepping switch connected calls without operators. Automatic switching grew from his invention to today's digital exchanges.

### Quiz
**Multiple choice.** What did Strowger's invention remove the need for?
- Operators connecting calls ✓
- Telephone wires
- Electricity

**Multiple choice.** What was Almon Strowger's job?
- Undertaker ✓
- Teacher
- Sailor

**Multiple choice.** What kind of switch did Strowger invent?
- A stepping switch ✓
- A light switch
- A railway switch

**Multiple choice.** In which year did Strowger patent his exchange?
- 1891 ✓
- 1876
- 1936

## 3GPP and how mobile standards are made
- id: tb16 · type: read · creator: 3rd Generation Partnership Project · length: about 3 hours
- access: free | free online

### Introduction
3GPP joins standards bodies from Asia, Europe and North America to write mobile standards from 3G to 5G. Its specifications and meeting papers are free online.

### Quiz
**Multiple choice.** Which standards does 3GPP write?
- Mobile network standards ✓
- Railway gauges
- Food labels

**Multiple choice.** Which regions' standards bodies join in 3GPP?
- Asia, Europe and North America ✓
- Antarctica only
- Only one country

**Multiple choice.** How does 3GPP release new features?
- In numbered releases ✓
- Once a century
- Never

**Multiple choice.** Can anyone read 3GPP specifications for free?
- Yes ✓
- No
- Only members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Follow a message from your phone to a server across an ocean.
2. Why did fibre replace copper for long distances?
3. Who should decide global standards, and how?

---

# Stage 5: Satellites and Spectrum
level: Specialist
intent: Orbits, airwaves and rules.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, aerospace-engineering

This stage looks up: communication satellites, link design, the international rules for radio, and how spectrum is sold.

## Extra-Terrestrial Relays
- id: tb17 · type: read · creator: Arthur C. Clarke, *Wireless World* · year: 1945 · length: about 1 hour
- access: free | free online

### Introduction
Clarke proposed three satellites in geostationary orbit, about 36,000 km up, to relay signals around the whole world.

### Quiz
**Multiple choice.** How many satellites did Clarke say could cover the world?
- Three ✓
- One
- Three hundred

**Multiple choice.** Which orbit did Clarke propose?
- Geostationary orbit ✓
- Low orbit at 400 km
- An orbit round the Moon

**Multiple choice.** Which magazine published *Extra-Terrestrial Relays*?
- *Wireless World* ✓
- *Nature*
- *Time*

**Multiple choice.** When did Clarke publish *Extra-Terrestrial Relays*?
- 1945 ✓
- 1962
- 1901

## Radio Regulations
- id: tb18 · type: read · creator: International Telecommunication Union · length: about 5 hours for selected parts
- access: free | free online

### Introduction
The international treaty that shares out radio frequencies and satellite orbit slots, updated at World Radiocommunication Conferences.

### Quiz
**Multiple choice.** What kind of document are the ITU Radio Regulations?
- An international treaty ✓
- A novel
- A company report

**Multiple choice.** What do the Radio Regulations share out?
- Radio frequencies and satellite orbit slots ✓
- Oil fields
- Fishing rights

**Multiple choice.** Where are the Radio Regulations updated?
- At World Radiocommunication Conferences ✓
- At football matches
- In private

**Multiple choice.** Can you download the Radio Regulations for free?
- Yes ✓
- No
- Only governments can

## Satellite Communications
- id: tb19 · type: read · creator: Timothy Pratt and Charles Bostian · year: 1986 · length: about 25 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A textbook on orbits, link budgets, rain fade, multiple access and earth stations for satellite communication.

### Quiz
**Multiple choice.** Who wrote *Satellite Communications* with Bostian?
- Timothy Pratt ✓
- Arthur C. Clarke
- Govind Agrawal

**Multiple choice.** What does a link budget add up?
- Gains and losses between transmitter and receiver ✓
- Staff salaries
- Fuel costs

**Multiple choice.** What is rain fade?
- Weakening of a satellite signal by rain ✓
- Paint washing off
- A song

**Multiple choice.** When was Pratt and Bostian's *Satellite Communications* first published?
- 1986 ✓
- 1945
- 2010

## Putting Auction Theory to Work
- id: tb20 · type: read · creator: Paul Milgrom · year: 2004 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
Milgrom, a designer of the US radio spectrum auctions from 1994, explains how auctions can share spectrum efficiently. He later shared the 2020 Nobel Prize in economics.

### Quiz
**Multiple choice.** Who wrote *Putting Auction Theory to Work*?
- Paul Milgrom ✓
- Tim Wu
- Jon Gertner

**Multiple choice.** What were Milgrom's auctions designed to sell?
- Radio spectrum ✓
- Paintings
- Houses

**Multiple choice.** Which prize did Milgrom share in 2020?
- The Nobel Prize in economics ✓
- The Turing Award
- An Oscar

**Multiple choice.** When was *Putting Auction Theory to Work* published?
- 2004 ✓
- 1994
- 2020

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Do a simple link budget for a satellite TV dish.
2. Who should own the airwaves?
3. Compare geostationary and low-orbit satellites for internet access.

---

# Stage 6: Telecoms and Society
level: Expert
intent: Industry, power and access.
gate: Score 70% or more across this stage's quizzes.
covers: telecommunications-engineering, digital-communication

The final stage looks at the people and power behind telecoms: Bell Labs, the cycle of open and closed industries, the digital divide, and reading current research.

## The Idea Factory: Bell Labs and the Great Age of American Innovation
- id: tb21 · type: read · creator: Jon Gertner · year: 2012 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of Bell Labs, the research arm of the telephone monopoly, which produced the transistor, information theory, lasers and communication satellites.

### Quiz
**Multiple choice.** Who wrote *The Idea Factory*?
- Jon Gertner ✓
- Tom Standage
- Tim Wu

**Multiple choice.** Which laboratory is *The Idea Factory* about?
- Bell Labs ✓
- CERN
- Xerox PARC only

**Multiple choice.** Which invention came from Bell Labs, according to *The Idea Factory*?
- The transistor ✓
- The steam engine
- The printing press

**Multiple choice.** When was *The Idea Factory* published?
- 2012 ✓
- 1998
- 2004

## The Master Switch: The Rise and Fall of Information Empires
- id: tb22 · type: read · creator: Tim Wu · year: 2010 · length: about 12 hours
- access: paid | buy, or borrow from a library

### Introduction
Wu argues that communication industries swing between open competition and closed monopoly, a pattern he calls the Cycle, from the telephone to the internet.

### Quiz
**Multiple choice.** Who wrote *The Master Switch*?
- Tim Wu ✓
- Jon Gertner
- Paul Milgrom

**Multiple choice.** What does Wu call the swing between open and closed industries?
- The Cycle ✓
- The Wave
- The Loop

**Multiple choice.** Which industries does *The Master Switch* cover?
- Telephone, film, radio, television and the internet ✓
- Farming only
- Steel and coal

**Multiple choice.** When was *The Master Switch* published?
- 2010 ✓
- 1998
- 2018

## Connecting Africa Through Broadband
- id: tb23 · type: read · creator: World Bank · year: 2019 · length: about 4 hours
- access: free | free online
- link: https://documents.worldbank.org/en/publication/documents-reports/documentdetail/131521594177485720

### Introduction
A strategy for bringing broadband to everyone in Africa, covering fibre backbones, mobile networks, costs and policy.

### Quiz
**Multiple choice.** Which organisation wrote *Connecting Africa Through Broadband*?
- The World Bank ✓
- The ITU only
- 3GPP

**Multiple choice.** What does the World Bank strategy aim for in Africa?
- Universal broadband access ✓
- Fewer phones
- More telegraphs

**Multiple choice.** Which barrier to broadband does the World Bank report discuss?
- Cost for users ✓
- Too many cables
- Cold weather

**Multiple choice.** In which year was *Connecting Africa Through Broadband* published?
- 2019 ✓
- 2010
- 2004

## Reading current research
- id: tb24 · type: read · creator: *IEEE Communications Magazine*, *IEEE Transactions on Communications* and arXiv cs.NI and eess.SP · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the channel model, the assumptions, how results were tested and who would pay to deploy it.

### Quiz
**Multiple choice.** Which magazine gives readable overviews of communications research?
- *IEEE Communications Magazine* ✓
- *Rolling Stone*
- *Vogue*

**Multiple choice.** Why check a paper's channel model?
- Results depend on how realistic it is ✓
- It is decorative
- It never matters

**Multiple choice.** Why ask who would pay to deploy an idea?
- Networks are expensive to build ✓
- Money never matters
- Ideas deploy themselves

**Multiple choice.** Do many communications papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Should telecoms networks be public or private?
2. What would it take to connect the next billion people?
3. Summarise a recent communications paper for a policymaker.

---

# Final mastery check

Finishing all six stages makes you a capable student of telecommunications. To earn the **Ascent Mastery: Telecommunications** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen problems on modulation, noise, link budgets and cell planning.
3. **Network design.** Plan connectivity for a town using fibre, mobile and satellite options.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “How does my phone call reach another continent?”

The certificate needs every stage passed, and is knowledge only: not a professional qualification.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Computer networks | Stage 4 | The Computer networks path | Free + paid |
| Information theory | Stage 2 | The Information theory path | Free + paid |
| Electrical engineering | Stage 2 | The Electrical engineering path | Free + paid |

# Bridges to other subjects

- **Signal processing:** modulation and filters.
- **Information theory:** capacity and coding.
- **Computer networks:** protocols and the internet.
- **Electromagnetism:** radio waves.
- **Development studies:** the digital divide.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by telecommunications engineers and educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
