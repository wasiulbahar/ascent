---
path: Health informatics
status: draft
version: 1
drafted: 2026-11-26
template: professions
---

# Health informatics

The science of information in health care: why doctors and computers struggle together, the early history of medical records and decision support, the codes and standards that let systems share data, electronic records and their safety, data, privacy and bias, and new research on prediction models and AI. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free standards, open-source systems, open datasets, global strategies and a course free to audit cover the core. No programming is needed to begin, though some stages are easier if you have used a spreadsheet or database. This path builds knowledge of health informatics; it is not a professional qualification.

# About health informatics

Health informatics is the study and practice of using information and computers to improve health care. It covers electronic health records, the codes and standards that let systems share data, tools that support clinical decisions, public health data systems and, increasingly, AI.

This path starts with how doctors and computers get along, follows the history of medical records and early diagnostic programs, learns the standards and codes behind health data, studies electronic records, safety and open-source systems, looks at data, privacy and bias, and ends with prediction models, language models and current research.

**Trivia**
- In 1968 Lawrence Weed proposed organising medical notes by problem, the origin of the SOAP note still used today.
- A 1970s Stanford program called MYCIN chose antibiotics about as well as experts, but was never used in routine care.
- The open-source DHIS2 system, begun in South Africa and developed in Norway, is used by health ministries in more than 80 countries.
- In 2017 the UK's data regulator ruled that a London hospital had broken the law by sharing 1.6 million patients' records with DeepMind.

### Timeline
- **1968 · Lawrence Weed** proposes the problem-oriented medical record.
- **1972 · Tim de Dombal's team** use a computer to diagnose abdominal pain.
- **1976 · Edward Shortliffe** describes the MYCIN expert system.
- **1987 · Health Level Seven** is founded to set messaging standards.
- **1994 · LOINC** begins giving codes to laboratory tests.
- **2001 · The US Institute of Medicine** publishes *Crossing the Quality Chasm*.
- **2004 · OpenMRS** is launched for low-resource settings.
- **2014 · HL7 FHIR** is first published as a draft standard.
- **2016 · The MIMIC-III database** is released openly for research.
- **2021 · The World Health Organization** adopts a global strategy on digital health.

# What you will be able to do

At the end of this path you will understand health informatics the way a strong introductory course for health and computing students expects. You will be able to:

- **Explain the field:** records, standards, decision support and public health data.
- **Describe standards:** what HL7 FHIR, SNOMED CT and LOINC do.
- **Weigh safety:** how electronic records can prevent and cause errors.
- **Discuss data ethics:** privacy, consent and bias in algorithms.
- **Read research critically:** validation of prediction models and AI.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Health informaticians and clinicians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Doctors and computers.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, information-systems

Begin with a doctor's account of the digital hospital, a famous essay on why doctors dislike their computers, a course on modern health data standards and a professional body's explanation of the field.

## The Digital Doctor
- id: hb1 · type: read · creator: Robert Wachter · year: 2015 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A hospital doctor describes the promise and frustrations of computerised medicine, from alert fatigue to a near-fatal overdose.

### Quiz
**Multiple choice.** Which problem with computer alerts does Wachter describe?
- Alert fatigue ✓
- Screen glare
- Slow printers

**Multiple choice.** What near-disaster does “The Digital Doctor” describe?
- A near-fatal overdose ✓
- A plane crash
- A fire

**Multiple choice.** Who wrote “The Digital Doctor”?
- Robert Wachter ✓
- Atul Gawande
- Lawrence Weed

**Multiple choice.** Which year was “The Digital Doctor” published?
- 2015 ✓
- 2018
- 1968

## Why Doctors Hate Their Computers
- id: hb2 · type: read · creator: Atul Gawande, *The New Yorker* · year: 2018 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
A surgeon's essay on how a new electronic record system changed his hospital, adding clicks and taking time from patients.

### Quiz
**Multiple choice.** What did the new system in Gawande's essay add to doctors' work?
- Clicks ✓
- Holidays
- Patients

**Multiple choice.** What did the new record system take time away from, according to Gawande?
- Patients ✓
- Meetings
- Commuting

**Multiple choice.** Which magazine published “Why Doctors Hate Their Computers”?
- *The New Yorker* ✓
- *Vogue*
- *Nature*

**Multiple choice.** Which year was Gawande's essay on doctors and computers published?
- 2018 ✓
- 2015
- 2001

## Health Informatics on FHIR
- id: hb3 · type: course · creator: Mark Braunstein, Georgia Institute of Technology, Coursera · length: about 20 hours
- access: free | free to audit

### Introduction
An online course on health data, electronic records and the FHIR standard for exchanging health information.

### Quiz
**Multiple choice.** Which standard is the focus of the Georgia Tech course?
- FHIR ✓
- MP3
- USB

**Multiple choice.** Who teaches the “Health Informatics on FHIR” course?
- Mark Braunstein ✓
- Robert Wachter
- Edward Shortliffe

**Multiple choice.** Which university offers the course on FHIR?
- Georgia Institute of Technology ✓
- University of Oslo
- Stanford University

**Multiple choice.** Can you audit the FHIR course for free?
- Yes ✓
- No
- Only in the United States

## What is informatics?
- id: hb4 · type: read · creator: American Medical Informatics Association · length: about 1 hour
- access: free | free online

### Introduction
A professional association explains the branches of informatics, from clinical and public health informatics to bioinformatics.

### Quiz
**Multiple choice.** Which branch of informatics does AMIA's guide list?
- Public health informatics ✓
- Fashion informatics
- Sports betting

**Multiple choice.** Which association publishes “What is informatics?”
- The American Medical Informatics Association ✓
- The World Council of Optometry
- FIFA

**Multiple choice.** What does AMIA's guide explain?
- The branches of informatics ✓
- How to repair a car
- How to grow tomatoes

**Multiple choice.** Is AMIA's guide free?
- Yes ✓
- No
- Only for members

---

# Stage 2: Records and Early Systems
level: Explorer
intent: Where the field began.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, history-of-science

This stage covers the problem-oriented record, a computer that diagnosed abdominal pain, an early expert system and a famous report on the quality of care.

## Medical records that guide and teach
- id: hb5 · type: read · creator: Lawrence Weed, *New England Journal of Medicine* · year: 1968 · length: about 2 hours
- access: free-and-paid | free summaries are available online

### Introduction
A doctor argued that records should be organised by each patient's problems, leading to the SOAP note.

### Quiz
**Multiple choice.** How did Weed argue records should be organised?
- By each patient's problems ✓
- By date only
- By the doctor's name

**Multiple choice.** Which note format came from Weed's ideas?
- The SOAP note ✓
- The sticky note
- The bank note

**Multiple choice.** Who wrote “Medical records that guide and teach”?
- Lawrence Weed ✓
- Tim de Dombal
- Edward Shortliffe

**Multiple choice.** Which year was “Medical records that guide and teach” published?
- 1968 ✓
- 1972
- 1976

## Computer-aided diagnosis of acute abdominal pain
- id: hb6 · type: read · creator: Tim de Dombal and colleagues, *British Medical Journal* · year: 1972 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC1789017/

### Introduction
A Leeds team used probability on a computer to diagnose abdominal pain more accurately than junior doctors.

### Quiz
**Multiple choice.** What did de Dombal's computer diagnose?
- Acute abdominal pain ✓
- Broken bones
- Eye disease

**Multiple choice.** Which kind of mathematics did de Dombal's program use?
- Probability ✓
- Geometry
- Topology

**Multiple choice.** Who led the computer-aided diagnosis of abdominal pain?
- Tim de Dombal ✓
- Lawrence Weed
- Mark Braunstein

**Multiple choice.** Which year was de Dombal's abdominal pain study published?
- 1972 ✓
- 1968
- 1984

## Rule-Based Expert Systems: The MYCIN Experiments
- id: hb7 · type: read · creator: Bruce Buchanan and Edward Shortliffe (editors) · year: 1984 · length: about 20 hours
- access: free | free online
- link: https://people.dbmi.columbia.edu/~ehs7001/Buchanan-Shortliffe-1984/MYCIN%20Book.htm

### Introduction
The story of MYCIN, a program that used hundreds of rules to choose antibiotics for infections, and what it taught about AI in medicine.

### Quiz
**Multiple choice.** What did MYCIN choose for infections?
- Antibiotics ✓
- Diets
- Surgeons

**Multiple choice.** What did MYCIN use to make decisions?
- Hundreds of rules ✓
- Coin tosses
- Patient votes

**Multiple choice.** Who edited the book on the MYCIN experiments?
- Bruce Buchanan and Edward Shortliffe ✓
- Wachter and Gawande
- Weed and de Dombal

**Multiple choice.** Which year was the MYCIN experiments book published?
- 1984 ✓
- 1976
- 2001

## Crossing the Quality Chasm
- id: hb8 · type: read · creator: US Institute of Medicine · year: 2001 · length: about 10 hours
- access: free | free online

### Introduction
A report arguing that health care should be safe, effective, patient-centred, timely, efficient and equitable, with information technology as a key tool.

### Quiz
**Multiple choice.** Which quality aim does “Crossing the Quality Chasm” list?
- Patient-centred ✓
- Profitable
- Fashionable

**Multiple choice.** What does the report call a key tool for better care?
- Information technology ✓
- Marketing
- Television

**Multiple choice.** Which body wrote “Crossing the Quality Chasm”?
- The US Institute of Medicine ✓
- The World Health Organization
- Health Level Seven

**Multiple choice.** Which year was “Crossing the Quality Chasm” published?
- 2001 ✓
- 1999
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write a short SOAP note for a fictional patient.
2. Explain why MYCIN was never used in routine care.
3. Explain how the quality aims connect to information systems.

---

# Stage 3: Codes and Standards
level: Reader
intent: Making data shareable.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, information-science

This stage covers the field's standard textbook, a modern standard for exchanging health data, codes for laboratory tests and a large clinical vocabulary.

## Biomedical Informatics: Computer Applications in Health Care and Biomedicine
- id: hb9 · type: read · creator: Edward Shortliffe and James Cimino (editors) · year: 1990 · length: about 60 hours
- access: paid | buy, or borrow from a library

### Introduction
The field's standard textbook, covering records, standards, decision support, public health informatics and bioinformatics.

### Quiz
**Multiple choice.** What kind of book is Shortliffe and Cimino's “Biomedical Informatics”?
- The field's standard textbook ✓
- A novel
- A cookbook

**Multiple choice.** Which topic does Shortliffe and Cimino's textbook cover?
- Decision support ✓
- Car repair
- Gardening

**Multiple choice.** Who edited the “Biomedical Informatics” textbook?
- Edward Shortliffe and James Cimino ✓
- Buchanan and Weed
- Wachter and Braunstein

**Multiple choice.** Which year was the first edition of the textbook published?
- 1990 ✓
- 1984
- 2014

## HL7 FHIR
- id: hb10 · type: read · creator: HL7 International · year: 2014 · length: about 6 hours
- access: free | free online
- link: https://www.hl7.org/fhir/

### Introduction
Fast Healthcare Interoperability Resources, a standard that lets health systems share data using the same web methods as modern apps.

### Quiz
**Multiple choice.** What does the FHIR standard let health systems do?
- Share data ✓
- Print faster
- Play music

**Multiple choice.** What methods does FHIR borrow?
- Web methods used by modern apps ✓
- Morse code
- Radio broadcasts

**Multiple choice.** Which organisation publishes FHIR?
- HL7 International ✓
- SNOMED International
- Regenstrief Institute

**Multiple choice.** Which year was FHIR first published as a draft standard?
- 2014 ✓
- 1987
- 2002

## LOINC
- id: hb11 · type: read · creator: Regenstrief Institute · year: 1994 · length: about 3 hours
- access: free | free online

### Introduction
A free set of codes that gives each laboratory test and clinical measurement a standard name, so results can be compared across systems.

### Quiz
**Multiple choice.** What does LOINC give a standard name to?
- Laboratory tests and clinical measurements ✓
- Hospitals
- Doctors

**Multiple choice.** Why does LOINC give standard names?
- So results can be compared across systems ✓
- So tests cost more
- So results are secret

**Multiple choice.** Which institute maintains LOINC?
- The Regenstrief Institute ✓
- HL7 International
- The World Bank

**Multiple choice.** Which year did LOINC begin?
- 1994 ✓
- 2014
- 1968

## SNOMED CT
- id: hb12 · type: read · creator: SNOMED International · year: 2002 · length: about 4 hours
- access: free | free online browser

### Introduction
A large clinical vocabulary with hundreds of thousands of concepts for diseases, findings and procedures, used in records around the world.

### Quiz
**Multiple choice.** What does SNOMED CT contain?
- Concepts for diseases, findings and procedures ✓
- Recipes
- Song lyrics

**Multiple choice.** About how many concepts does SNOMED CT include?
- Hundreds of thousands ✓
- Ten
- Exactly one hundred

**Multiple choice.** Which organisation maintains SNOMED CT?
- SNOMED International ✓
- Regenstrief Institute
- HL7 International

**Multiple choice.** Which year was SNOMED CT formed?
- 2002 ✓
- 1994
- 2016

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain the difference between a messaging standard and a vocabulary.
2. Explain why a laboratory result needs a standard code.
3. Describe how FHIR could let an app read a patient's record.

---

# Stage 4: Systems and Safety
level: Connoisseur
intent: Records in practice.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, health-policy

This stage covers how order systems can cause errors, an open-source record system, the health information system used by many ministries and the world strategy on digital health.

## Role of computerized physician order entry systems in facilitating medication errors
- id: hb13 · type: read · creator: Ross Koppel and colleagues, *JAMA* · year: 2005 · length: about 2 hours
- access: free-and-paid | free summaries are available online

### Introduction
A study found 22 ways that a hospital's computer ordering system made medication errors more likely.

### Quiz
**Multiple choice.** How many ways did Koppel's study find that the system raised error risk?
- 22 ✓
- 2
- 2,200

**Multiple choice.** What kind of errors did Koppel study?
- Medication errors ✓
- Spelling errors
- Billing errors only

**Multiple choice.** Who led the study of computer ordering and medication errors?
- Ross Koppel ✓
- Robert Wachter
- Tim de Dombal

**Multiple choice.** Which year was Koppel's study published?
- 2005 ✓
- 2001
- 2015

## OpenMRS
- id: hb14 · type: read · creator: OpenMRS community · year: 2004 · length: about 3 hours
- access: free | free online
- link: https://openmrs.org/

### Introduction
An open-source medical record system started to support HIV care in Africa, now used in many low-resource settings.

### Quiz
**Multiple choice.** What kind of software is OpenMRS?
- Open-source ✓
- Secret and costly
- A video game

**Multiple choice.** Which care did OpenMRS first support?
- HIV care in Africa ✓
- Dental care in Europe
- Sports medicine

**Multiple choice.** Where is OpenMRS mostly used?
- Low-resource settings ✓
- Only in space
- Only in banks

**Multiple choice.** Which year was OpenMRS launched?
- 2004 ✓
- 2006
- 1994

## DHIS2
- id: hb15 · type: read · creator: HISP Centre, University of Oslo · year: 2006 · length: about 3 hours
- access: free | free online
- link: https://docs.dhis2.org/

### Introduction
An open-source system for collecting and analysing health data, used by health ministries in more than 80 countries.

### Quiz
**Multiple choice.** Who uses DHIS2?
- Health ministries in many countries ✓
- Only one hospital
- Football clubs

**Multiple choice.** What does DHIS2 collect and analyse?
- Health data ✓
- Weather data only
- Music

**Multiple choice.** Which university develops DHIS2?
- The University of Oslo ✓
- Stanford University
- Georgia Tech

**Multiple choice.** Which year was DHIS2 released?
- 2006 ✓
- 2004
- 2014

## Global strategy on digital health 2020–2025
- id: hb16 · type: read · creator: World Health Organization · year: 2021 · length: about 3 hours
- access: free | free online
- link: https://www.who.int/publications/i/item/9789240020924

### Introduction
A global plan to help countries use digital health fairly and safely, with attention to standards, data protection and equity.

### Quiz
**Multiple choice.** Which concern does the WHO digital health strategy stress alongside standards?
- Data protection ✓
- Advertising
- Speed records

**Multiple choice.** What does the digital health strategy help countries do?
- Use digital health fairly and safely ✓
- Close hospitals
- Ban computers

**Multiple choice.** Who wrote the global strategy on digital health?
- The World Health Organization ✓
- HL7 International
- OpenMRS

**Multiple choice.** Which year was the global strategy on digital health published?
- 2021 ✓
- 2006
- 2014

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how a computer system can both prevent and cause errors.
2. Explain why open-source systems matter in low-resource settings.
3. Summarise the main aims of the WHO digital health strategy.

---

# Stage 5: Data, Privacy and Bias
level: Specialist
intent: Using health data well.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, data-science

This stage covers an open intensive-care database, bias in a widely used algorithm, reporting rules for AI trials and a controversial data-sharing deal.

## MIMIC-III, a freely accessible critical care database
- id: hb17 · type: read · creator: Alistair Johnson and colleagues, *Scientific Data* · year: 2016 · length: about 2 hours
- access: free | free online
- link: https://link.springer.com/article/10.1038/sdata.2016.35

### Introduction
A database of tens of thousands of anonymised intensive-care stays, shared openly with trained researchers.

### Quiz
**Multiple choice.** What does the MIMIC-III database hold?
- Anonymised intensive-care stays ✓
- Hospital menus
- Staff payslips

**Multiple choice.** With whom is MIMIC-III shared?
- Trained researchers ✓
- Advertisers
- Nobody

**Multiple choice.** Who led the MIMIC-III paper?
- Alistair Johnson ✓
- Ziad Obermeyer
- Ross Koppel

**Multiple choice.** Which year was the MIMIC-III paper published?
- 2016 ✓
- 2006
- 2021

## Dissecting racial bias in an algorithm used to manage the health of populations
- id: hb18 · type: read · creator: Ziad Obermeyer and colleagues, *Science* · year: 2019 · length: about 2 hours
- access: free-and-paid | free summaries are available online

### Introduction
A study found that an algorithm using health costs to predict need underestimated how sick Black patients were.

### Quiz
**Multiple choice.** What did the algorithm in Obermeyer's study use to predict need?
- Health costs ✓
- Height
- Postcodes only

**Multiple choice.** Whose illness did the algorithm underestimate?
- Black patients' ✓
- Children's
- Athletes'

**Multiple choice.** Who led the study of bias in a health algorithm?
- Ziad Obermeyer ✓
- Alistair Johnson
- Julia Powles

**Multiple choice.** Which year was Obermeyer's bias study published?
- 2019 ✓
- 2016
- 2005

## CONSORT-AI and SPIRIT-AI
- id: hb19 · type: read · creator: Xiaoxuan Liu, Samantha Cruz Rivera and colleagues · year: 2020 · length: about 2 hours
- access: free | free online
- link: https://pmc.ncbi.nlm.nih.gov/articles/PMC7788716/

### Introduction
Reporting guidelines for trials of AI tools in health, asking researchers to explain the AI, its inputs and how errors were handled.

### Quiz
**Multiple choice.** What are CONSORT-AI and SPIRIT-AI?
- Reporting guidelines for AI trials ✓
- Programming languages
- Hospital names

**Multiple choice.** What do the AI reporting guidelines ask researchers to explain?
- How errors were handled ✓
- Their salaries
- Their hobbies

**Multiple choice.** Who led the AI reporting guidelines?
- Xiaoxuan Liu and Samantha Cruz Rivera ✓
- Buchanan and Shortliffe
- Koppel and Wachter

**Multiple choice.** Which year were the AI reporting guidelines published?
- 2020 ✓
- 2019
- 2023

## Google DeepMind and healthcare in an age of algorithms
- id: hb20 · type: read · creator: Julia Powles and Hal Hodson, *Health and Technology* · year: 2017 · length: about 2 hours
- access: free | free online

### Introduction
An analysis of how a London hospital shared 1.6 million patients' records with an AI company without proper legal basis.

### Quiz
**Multiple choice.** How many patients' records did the hospital share, according to Powles and Hodson?
- 1.6 million ✓
- 16
- 160 million

**Multiple choice.** What did the data sharing lack, according to the analysis?
- A proper legal basis ✓
- Computers
- Doctors

**Multiple choice.** Who wrote the analysis of the DeepMind data deal?
- Julia Powles and Hal Hodson ✓
- Ziad Obermeyer and colleagues
- Liu and Cruz Rivera

**Multiple choice.** Which year was the analysis of the DeepMind deal published?
- 2017 ✓
- 2019
- 2014

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how an algorithm can be biased even if it never uses race.
2. Weigh the benefits and risks of sharing patient data for research.
3. Explain why AI trials need special reporting rules.

---

# Stage 6: Frontiers and Research
level: Expert
intent: Health informatics today.
gate: Score 70% or more across this stage's quizzes.
covers: health-informatics, artificial-intelligence

The final stage covers testing a widely used sepsis model, language models on medical questions, a secure platform for analysing millions of records and current research.

## External validation of a widely implemented proprietary sepsis prediction model
- id: hb21 · type: read · creator: Andrew Wong and colleagues, *JAMA Internal Medicine* · year: 2021 · length: about 2 hours
- access: free-and-paid | free summaries are available online

### Introduction
An independent test found that a sepsis warning model used in hundreds of hospitals missed most cases and raised many false alarms.

### Quiz
**Multiple choice.** What did Wong's study find the sepsis model missed?
- Most cases ✓
- No cases
- Only mild cases

**Multiple choice.** What else did the sepsis model raise, according to Wong?
- Many false alarms ✓
- Hospital profits
- Staff morale

**Multiple choice.** Who led the independent test of the sepsis model?
- Andrew Wong ✓
- Karan Singhal
- Ben Goldacre

**Multiple choice.** Which year was the sepsis model validation published?
- 2021 ✓
- 2016
- 2023

## Large language models encode clinical knowledge
- id: hb22 · type: read · creator: Karan Singhal and colleagues, *Nature* · year: 2023 · length: about 2 hours
- access: free | free online
- link: https://www.nature.com/articles/s41586-023-06291-2

### Introduction
A study testing a language model on medical exam questions and consumer health questions, with doctors judging its answers.

### Quiz
**Multiple choice.** What did Singhal's team test their language model on?
- Medical exam and consumer health questions ✓
- Chess games
- Weather forecasts

**Multiple choice.** Who judged the language model's answers?
- Doctors ✓
- Children
- Nobody

**Multiple choice.** Which journal published Singhal's study?
- *Nature* ✓
- *JAMA Internal Medicine*
- *Health and Technology*

**Multiple choice.** Which year was “Large language models encode clinical knowledge” published?
- 2023 ✓
- 2021
- 2019

## OpenSAFELY
- id: hb23 · type: read · creator: Ben Goldacre, Elizabeth Williamson and colleagues · year: 2020 · length: about 2 hours
- access: free | free online

### Introduction
A secure platform that lets researchers analyse millions of health records without the data leaving the computers where it is held.

### Quiz
**Multiple choice.** What does OpenSAFELY let researchers analyse?
- Millions of health records ✓
- Satellite photos
- Novels

**Multiple choice.** Where does the data stay when OpenSAFELY is used?
- On the computers where it is held ✓
- On researchers' laptops
- In the cloud for anyone

**Multiple choice.** Who led the OpenSAFELY platform?
- Ben Goldacre ✓
- Andrew Wong
- Julia Powles

**Multiple choice.** Which year was OpenSAFELY launched?
- 2020 ✓
- 2016
- 2004

## Reading current research
- id: hb24 · type: read · creator: *JAMIA*, *npj Digital Medicine* and *JMIR* · length: ongoing
- access: free-and-paid | many articles are free

### Introduction
Choose a question from this path and read a recent paper, noting where the data came from, whether the model was tested on new data and who might be harmed by errors.

### Quiz
**Multiple choice.** What should you check in a health prediction study?
- Whether the model was tested on new data ✓
- Only the authors' names
- Nothing

**Multiple choice.** Which journal is published by the American Medical Informatics Association?
- *JAMIA* ✓
- *Vogue*
- *Wired*

**Multiple choice.** Which journal focuses on digital medicine?
- *npj Digital Medicine* ✓
- *Nature Physics*
- *The Economist*

**Multiple choice.** Are many health informatics articles free?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain why prediction models need testing on new data.
2. Weigh the promise and risks of language models in health care.
3. Summarise a recent health informatics paper for a hospital manager.

---

# Final mastery check

Finishing all six stages makes you a capable student of health informatics. To earn the **Ascent Mastery: Health informatics** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Data mapping.** Map a fictional clinic's records to standard codes and FHIR resources.
3. **Safety review.** Describe how a new digital tool could cause harm and how to prevent it.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't my hospitals share my records?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Data science | Stage 5 | The Data science path | Free + paid |
| Artificial intelligence | Stage 6 | The Artificial intelligence path | Free + paid |
| Databases | Stage 3 | The Databases path | Free + paid |

# Bridges to other subjects

- **Medicine:** clinical work.
- **Computer science:** software and data.
- **Law:** privacy and consent.
- **Statistics:** prediction.
- **Public health:** surveillance data.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by health informaticians and clinicians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
