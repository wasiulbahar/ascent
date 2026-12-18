---
path: Business intelligence
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Business intelligence

Turning an organisation's data into reports, dashboards and insight: where the idea came from, data warehouses and cubes, dashboards and the right metrics, analytics in retail and online, data quality and trust, and new tools from process mining to asking questions in plain language. About 110 to 150 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free courses, free BI tools, a free SQL tutorial, free papers and government guidance cover the core. You need a spreadsheet and curiosity; the path teaches the SQL and data modelling it uses.

# About business intelligence

Business intelligence (BI) is the set of methods and tools that collect an organisation's data, organise it and present it so people can understand what is happening and decide what to do. It covers data warehouses, reporting, dashboards and analytics.

This path starts with the 1958 paper that coined the term, a classic book on analytics and free BI tools, learns how warehouses and data cubes are designed, studies dashboards and the dangers of chasing metrics, looks at analytics at Tesco and Amazon, examines data quality and a famous spreadsheet error, and ends with process mining, plain-language questions to databases and current research.

**Trivia**
- IBM researcher Hans Peter Luhn used the phrase “business intelligence system” in a 1958 paper.
- Tesco's Clubcard data showed the supermarket which customers bought nappies, beer and organic food, reshaping its offers.
- A spreadsheet error found by a student in 2013 changed the results of an influential study on public debt.
- Stephen Few invented the bullet graph to replace dashboard dials that waste space.

### Timeline
- **1958 · Hans Peter Luhn** describes a business intelligence system.
- **1970 · Edgar Codd** proposes the relational model of data.
- **1992 · Kaplan and Norton** introduce the balanced scorecard.
- **1993 · Codd, Codd and Salley** define online analytical processing.
- **1995 · Tesco** launches the Clubcard.
- **1997 · Jim Gray and colleagues** publish the data cube operator.
- **2003 · Amazon engineers** describe item-to-item recommendations.
- **2006 · Stephen Few** sets out principles of dashboard design.
- **2013 · Herndon, Ash and Pollin** expose a spreadsheet error in economics.
- **2018 · Yale researchers** release the Spider text-to-SQL benchmark.

# What you will be able to do

At the end of this path you will know business intelligence the way a strong undergraduate course expects. You will be able to:

- **Model data for analysis:** facts, dimensions, star schemas and cubes.
- **Query and transform data:** SQL, aggregation and repeatable pipelines.
- **Design dashboards:** clear charts, the right metrics and honest comparisons.
- **Apply analytics:** customer, product and process questions in real firms.
- **Manage quality and trust:** data quality dimensions, checks and governance.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. BI practitioners and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: From data to decisions.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, information-systems

Begin with the paper that coined the term, a book on competing with analytics, a free Power BI course and a free gallery of public dashboards.

## A business intelligence system
- id: ul1 · type: read · creator: Hans Peter Luhn, *IBM Journal of Research and Development* · year: 1958 · length: about 1 hour
- access: paid | buy, or borrow from a library

### Introduction
Luhn imagined a system that would automatically abstract documents and send each one to the people who needed it.

### Quiz
**Multiple choice.** Which company did Luhn work for when he described a business intelligence system?
- IBM ✓
- Microsoft
- Oracle

**Multiple choice.** What would Luhn's system automatically do to documents?
- Abstract them and send them to the right people ✓
- Delete them
- Translate them into music

**Multiple choice.** Which journal published “A business intelligence system”?
- *IBM Journal of Research and Development* ✓
- *MIS Quarterly*
- *Harvard Business Review*

**Multiple choice.** Which year did Luhn coin the phrase in print?
- 1958 ✓
- 1970
- 1993

## Competing on Analytics: The New Science of Winning
- id: ul2 · type: read · creator: Thomas H. Davenport and Jeanne G. Harris · year: 2007 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Davenport and Harris describe firms that make analytics the centre of their strategy and the stages others pass through to get there.

### Quiz
**Multiple choice.** What do the firms in Davenport and Harris's book put at the centre of strategy?
- Analytics ✓
- Advertising
- Real estate

**Multiple choice.** What do Davenport and Harris describe firms passing through?
- Stages of analytical maturity ✓
- Seasons of the year
- Legal appeals

**Multiple choice.** Who wrote “Competing on Analytics” with Thomas Davenport?
- Jeanne G. Harris ✓
- Stephen Few
- Hans Peter Luhn

**Multiple choice.** Which year was “Competing on Analytics” published?
- 2007 ✓
- 2003
- 2013

## Get started with Microsoft Power BI
- id: ul3 · type: course · creator: Microsoft Learn · length: about 6 hours
- access: free | free online
- link: https://learn.microsoft.com/en-us/training/paths/data-analytics-microsoft/

### Introduction
Free modules on loading data, building a model, creating visuals and sharing reports in Power BI.

### Quiz
**Multiple choice.** Which BI tool does the Microsoft Learn path teach?
- Power BI ✓
- Photoshop
- AutoCAD

**Multiple choice.** What do learners create in the Power BI modules?
- Visuals and reports ✓
- Music tracks
- 3D games

**Multiple choice.** Who publishes “Get started with Microsoft Power BI”?
- Microsoft Learn ✓
- Tableau
- IBM

**Multiple choice.** How much does the Microsoft Learn Power BI path cost?
- Nothing ✓
- A monthly fee
- A one-off fee

## Tableau Public
- id: ul4 · type: read · creator: Tableau (Salesforce), free tool and gallery · year: 2010 · length: about 6 hours
- access: free | free online
- link: https://public.tableau.com/app/about

### Introduction
A free version of a leading BI tool, with a public gallery of thousands of dashboards to study and copy.

### Quiz
**Multiple choice.** What can you browse in the Tableau Public gallery?
- Thousands of public dashboards ✓
- Recipes
- Song lyrics

**Multiple choice.** Which company now owns Tableau?
- Salesforce ✓
- Google
- Amazon

**Multiple choice.** Who can see work published on Tableau Public?
- Anyone ✓
- Only paying customers
- Only the author

**Multiple choice.** Which year was Tableau Public launched?
- 2010 ✓
- 2007
- 2018

---

# Stage 2: Warehouses and Cubes
level: Explorer
intent: Organising data for analysis.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, database-systems

This stage covers the paper that defined OLAP, the data cube operator, a full guide to star schemas and a free guide to analytics engineering.

## Providing OLAP to user-analysts: an IT mandate
- id: ul5 · type: read · creator: Edgar F. Codd, Sharon B. Codd and Clynch T. Salley · year: 1993 · length: about 2 hours
- access: free | free online

### Introduction
The white paper that named online analytical processing and listed rules for tools that let analysts slice data in many dimensions.

### Quiz
**Multiple choice.** What does OLAP stand for, as named in the Codd white paper?
- Online analytical processing ✓
- Open legal access protocol
- Offline audio playback

**Multiple choice.** What do OLAP tools let analysts do with data?
- Slice it in many dimensions ✓
- Print it in colour
- Encrypt it

**Multiple choice.** Which inventor of the relational model co-wrote the OLAP white paper?
- Edgar F. Codd ✓
- Jim Gray
- Ralph Kimball

**Multiple choice.** Which year did the OLAP white paper appear?
- 1993 ✓
- 1997
- 1970

## Data Cube: a relational aggregation operator generalizing group-by, cross-tab, and sub-totals
- id: ul6 · type: read · creator: Jim Gray and colleagues, *Data Mining and Knowledge Discovery* · year: 1997 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/cs/0701155

### Introduction
Gray's team added a CUBE operator to SQL so one query could compute totals for every combination of dimensions.

### Quiz
**Multiple choice.** Which operator did Gray's team add to SQL?
- CUBE ✓
- DELETE
- SLEEP

**Multiple choice.** What does the CUBE operator compute?
- Totals for every combination of dimensions ✓
- Only one row
- Random numbers

**Multiple choice.** Which query language does the data cube paper extend?
- SQL ✓
- HTML
- LaTeX

**Multiple choice.** Which year did the data cube paper appear in a journal?
- 1997 ✓
- 1993
- 2010

## Star Schema: The Complete Reference
- id: ul7 · type: read · creator: Christopher Adamson · year: 2010 · length: about 20 hours
- access: paid | buy, or borrow from a library

### Introduction
A full guide to dimensional modelling: fact tables, dimension tables, slowly changing dimensions and performance.

### Quiz
**Multiple choice.** Which two kinds of table make up a star schema in Adamson's guide?
- Fact and dimension tables ✓
- Kitchen and dining tables
- Timetables and tide tables

**Multiple choice.** What is the modelling style in Adamson's book called?
- Dimensional modelling ✓
- Clay modelling
- Fashion modelling

**Multiple choice.** Who wrote “Star Schema: The Complete Reference”?
- Christopher Adamson ✓
- Stephen Few
- Jim Gray

**Multiple choice.** Which year was Adamson's “Star Schema” published?
- 2010 ✓
- 1997
- 2016

## The analytics engineering guide
- id: ul8 · type: read · creator: dbt Labs · length: about 4 hours
- access: free | free online

### Introduction
A free guide to building tested, version-controlled data transformations so that reports rest on reliable models.

### Quiz
**Multiple choice.** What does the analytics engineering guide say transformations should be?
- Tested and version-controlled ✓
- Hidden and manual
- Done once and forgotten

**Multiple choice.** Which company publishes the analytics engineering guide?
- dbt Labs ✓
- Tableau
- Microsoft

**Multiple choice.** What should reports rest on, according to dbt Labs?
- Reliable data models ✓
- Guesswork
- Screenshots

**Multiple choice.** How much does the analytics engineering guide cost?
- Nothing ✓
- A licence fee
- A yearly subscription

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a star schema for a small shop's sales.
2. Write a SQL query that totals sales by region and month.
3. Explain why tested transformations matter for trust.

---

# Stage 3: Dashboards and Metrics
level: Reader
intent: Show the right numbers.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, data-visualisation

This stage covers dashboard design, the bullet graph, setting goals with OKRs and the dangers of measuring the wrong things.

## Information Dashboard Design
- id: ul9 · type: read · creator: Stephen Few · year: 2006 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
Few defines a dashboard as a single screen for monitoring at a glance and shows common mistakes such as gauges and clutter.

### Quiz
**Multiple choice.** How much space should a dashboard fill, by Few's definition?
- A single screen ✓
- A whole book
- Ten screens

**Multiple choice.** Which common dashboard element does Few criticise?
- Gauges ✓
- Plain tables
- White space

**Multiple choice.** What is a dashboard for, according to Few?
- Monitoring at a glance ✓
- Long reading
- Data entry

**Multiple choice.** Which year was “Information Dashboard Design” first published?
- 2006 ✓
- 2010
- 2018

## Bullet graph design specification
- id: ul10 · type: read · creator: Stephen Few, Perceptual Edge · length: about 1 hour
- access: free | free online

### Introduction
Few's free specification for the bullet graph, a compact bar that shows a measure against a target and ranges.

### Quiz
**Multiple choice.** What does a bullet graph compare a measure against?
- A target and ranges ✓
- A photo
- A map

**Multiple choice.** What did Few design the bullet graph to replace?
- Dashboard dials and gauges ✓
- Tables of contents
- Pie charts only

**Multiple choice.** Which website publishes the bullet graph specification?
- Perceptual Edge ✓
- Kaggle
- GitHub Pages only

**Multiple choice.** How much does the bullet graph specification cost?
- Nothing ✓
- A licence fee
- A subscription

## Measure What Matters
- id: ul11 · type: read · creator: John Doerr · year: 2018 · length: about 7 hours
- access: paid | buy, or borrow from a library

### Introduction
Doerr explains objectives and key results (OKRs), the goal-setting system he brought from Intel to Google.

### Quiz
**Multiple choice.** What does OKR stand for in Doerr's book?
- Objectives and key results ✓
- Orders and key receipts
- Open knowledge records

**Multiple choice.** From which company did Doerr bring OKRs to Google?
- Intel ✓
- IBM
- Tesco

**Multiple choice.** Who wrote “Measure What Matters”?
- John Doerr ✓
- Jerry Muller
- Thomas Davenport

**Multiple choice.** Which year was “Measure What Matters” published?
- 2018 ✓
- 2006
- 2013

## The Tyranny of Metrics
- id: ul12 · type: read · creator: Jerry Z. Muller · year: 2018 · length: about 5 hours
- access: paid | buy, or borrow from a library

### Introduction
A historian shows how chasing numbers in schools, hospitals, police and business can distort work and invite gaming.

### Quiz
**Multiple choice.** What can chasing numbers invite, according to Muller?
- Gaming ✓
- Honesty only
- Nothing

**Multiple choice.** Which sectors does Muller examine?
- Schools, hospitals and police ✓
- Only sport
- Only farming

**Multiple choice.** Who wrote “The Tyranny of Metrics”?
- Jerry Z. Muller ✓
- John Doerr
- Stephen Few

**Multiple choice.** Which year was “The Tyranny of Metrics” published?
- 2018 ✓
- 2006
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Redesign a cluttered dashboard on one screen.
2. Write three OKRs for a team you know.
3. Give an example of a metric that people could game.

---

# Stage 4: Analytics in Practice
level: Connoisseur
intent: Retail, recommendations and SQL.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, data-analytics

This stage covers Tesco's loyalty card, Amazon's recommendations, a free SQL tutorial and a survey of BI and analytics research.

## Scoring Points: How Tesco Is Winning Customer Loyalty
- id: ul13 · type: read · creator: Clive Humby, Terry Hunt and Tim Phillips · year: 2003 · length: about 7 hours
- access: paid | buy, or borrow from a library

### Introduction
The story of the Clubcard, the loyalty scheme whose data helped Tesco understand and segment millions of shoppers.

### Quiz
**Multiple choice.** Which loyalty scheme does “Scoring Points” describe?
- Tesco's Clubcard ✓
- Air Miles
- Starbucks Rewards

**Multiple choice.** What did Clubcard data help Tesco do with shoppers?
- Understand and segment them ✓
- Ignore them
- Charge them more at random

**Multiple choice.** Who co-founded the analytics firm behind Clubcard and co-wrote “Scoring Points”?
- Clive Humby ✓
- John Doerr
- Jim Gray

**Multiple choice.** Which year was “Scoring Points” published?
- 2003 ✓
- 1995
- 2012

## Amazon.com recommendations: item-to-item collaborative filtering
- id: ul14 · type: read · creator: Greg Linden, Brent Smith and Jeremy York, *IEEE Internet Computing* · year: 2003 · length: about 1 hour
- access: free | free online

### Introduction
Amazon's engineers explain how matching similar items, rather than similar customers, made recommendations fast for millions of users.

### Quiz
**Multiple choice.** What does Amazon's method match to make recommendations?
- Similar items ✓
- Similar postcodes
- Similar birthdays

**Multiple choice.** Why did item-to-item matching suit Amazon?
- It stayed fast for millions of users ✓
- It needed no data
- It was hand-written

**Multiple choice.** Which magazine published Amazon's recommendations paper?
- *IEEE Internet Computing* ✓
- *MIS Quarterly*
- *Nature*

**Multiple choice.** Which year did Linden, Smith and York describe Amazon's recommendations?
- 2003 ✓
- 2007
- 1997

## SQL tutorial for data analysis
- id: ul15 · type: course · creator: Mode Analytics · length: about 10 hours
- access: free | free online
- link: https://www.thoughtspot.com/sql-tutorial/introduction-to-sql

### Introduction
A free hands-on tutorial that teaches SQL from basic SELECT queries to joins, window functions and performance.

### Quiz
**Multiple choice.** Which language does Mode's tutorial teach?
- SQL ✓
- Python
- Swift

**Multiple choice.** Which advanced SQL feature does Mode's tutorial reach?
- Window functions ✓
- Animation
- Speech recognition

**Multiple choice.** Which statement do learners start with in Mode's tutorial?
- SELECT ✓
- DROP
- SHUTDOWN

**Multiple choice.** How much does Mode's SQL tutorial cost?
- Nothing ✓
- A course fee
- A yearly fee

## Business intelligence and analytics: from big data to big impact
- id: ul16 · type: read · creator: Hsinchun Chen, Roger Chiang and Veda Storey, *MIS Quarterly* · year: 2012 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
The authors describe three waves of BI and analytics, from database reports to web data to mobile and sensor data.

### Quiz
**Multiple choice.** How many waves of BI and analytics do Chen, Chiang and Storey describe?
- Three ✓
- One
- Ten

**Multiple choice.** What data drives the third wave in Chen, Chiang and Storey's account?
- Mobile and sensor data ✓
- Paper ledgers
- Telegrams

**Multiple choice.** Which journal published “From big data to big impact”?
- *MIS Quarterly* ✓
- *IEEE Internet Computing*
- *Science*

**Multiple choice.** Which year did “From big data to big impact” appear?
- 2012 ✓
- 2003
- 2018

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Segment customers in a sample dataset and name each group.
2. Explain item-to-item recommendation with a small example.
3. Write a SQL query with a join and a window function.

---

# Stage 5: Quality and Trust
level: Specialist
intent: Good data, honest numbers.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, data-engineering

This stage covers what data quality means to users, data as a business asset, a government data quality framework and a famous spreadsheet error.

## Beyond accuracy: what data quality means to data consumers
- id: ul17 · type: read · creator: Richard Y. Wang and Diane M. Strong, *Journal of Management Information Systems* · year: 1996 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Surveys of data users found that quality means more than accuracy, including relevance, timeliness and ease of understanding.

### Quiz
**Multiple choice.** What does data quality mean beyond accuracy, according to Wang and Strong?
- Relevance, timeliness and clarity ✓
- File size only
- Colour of charts

**Multiple choice.** Whose views did Wang and Strong survey?
- Data users ✓
- Only programmers
- Only lawyers

**Multiple choice.** Which journal published “Beyond accuracy”?
- *Journal of Management Information Systems* ✓
- *MIS Quarterly*
- *Science*

**Multiple choice.** Which year did Wang and Strong publish “Beyond accuracy”?
- 1996 ✓
- 2008
- 2013

## Data Driven: Profiting from Your Most Important Business Asset
- id: ul18 · type: read · creator: Thomas C. Redman · year: 2008 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
Redman argues that firms should manage data as an asset, fixing quality at the source instead of cleaning it later.

### Quiz
**Multiple choice.** Where should data quality be fixed, according to Redman?
- At the source ✓
- Only in reports
- Never

**Multiple choice.** How should firms treat data, in “Data Driven”?
- As an asset ✓
- As waste
- As a secret

**Multiple choice.** Who wrote “Data Driven: Profiting from Your Most Important Business Asset”?
- Thomas C. Redman ✓
- Richard Wang
- Jerry Muller

**Multiple choice.** Which year was Redman's “Data Driven” published?
- 2008 ✓
- 1996
- 2020

## The Government Data Quality Framework
- id: ul19 · type: read · creator: UK Government Data Quality Hub · year: 2020 · length: about 3 hours
- access: free | free online
- link: https://www.gov.uk/government/publications/the-government-data-quality-framework

### Introduction
Practical guidance on data quality dimensions, action plans and how to describe the quality of data to users.

### Quiz
**Multiple choice.** Which body published the Government Data Quality Framework?
- The UK Government Data Quality Hub ✓
- The World Bank
- Microsoft

**Multiple choice.** What does the Data Quality Framework help teams describe to users?
- The quality of their data ✓
- Their holiday plans
- Their logos

**Multiple choice.** What does the framework recommend teams write?
- Action plans ✓
- Poems
- Press releases only

**Multiple choice.** Which year was the Government Data Quality Framework published?
- 2020 ✓
- 2008
- 1996

## Does high public debt consistently stifle economic growth? A critique of Reinhart and Rogoff
- id: ul20 · type: read · creator: Thomas Herndon, Michael Ash and Robert Pollin · year: 2013 · length: about 2 hours
- access: free | free online
- link: https://peri.umass.edu/publication/does-high-public-debt-consistently-stifle-economic-growth-a-critique-of-reinhart-and-rogoff/

### Introduction
A graduate student found a spreadsheet error and data choices in an influential study, showing why analyses must be checked.

### Quiz
**Multiple choice.** What kind of error did Herndon find in Reinhart and Rogoff's study?
- A spreadsheet error ✓
- A typo in the title
- A printing error

**Multiple choice.** Who first found the error?
- A graduate student ✓
- A newspaper editor
- A judge

**Multiple choice.** Which topic did the criticised study cover?
- Public debt and growth ✓
- Football results
- Crop yields

**Multiple choice.** Which year did Herndon, Ash and Pollin publish their critique?
- 2013 ✓
- 2010
- 2020

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Score a dataset on four data quality dimensions.
2. Write a data quality statement for a report you use.
3. Explain how to make a spreadsheet analysis checkable.

---

# Stage 6: Frontiers
level: Expert
intent: Processes, questions and open tools.
gate: Score 70% or more across this stage's quizzes.
covers: business-intelligence, big-data

The final stage covers process mining, asking databases questions in plain language, an open-source BI platform and current research.

## Process Mining: Data Science in Action
- id: ul21 · type: read · creator: Wil van der Aalst · year: 2016 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
Van der Aalst shows how event logs from IT systems can reveal how business processes really run, including delays and deviations.

### Quiz
**Multiple choice.** What do process mining tools read, according to van der Aalst?
- Event logs ✓
- Handwritten notes
- Weather data

**Multiple choice.** What can process mining reveal?
- How processes really run ✓
- Future stock prices
- Customers' dreams

**Multiple choice.** Who wrote “Process Mining: Data Science in Action”?
- Wil van der Aalst ✓
- Thomas Redman
- Hans Peter Luhn

**Multiple choice.** Which year was the second edition of “Process Mining” published?
- 2016 ✓
- 2010
- 2020

## Spider: a large-scale human-labeled dataset for complex and cross-domain semantic parsing and text-to-SQL task
- id: ul22 · type: read · creator: Tao Yu and colleagues, Yale University · year: 2018 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1809.08887

### Introduction
A benchmark of thousands of plain-language questions paired with SQL queries, used to test systems that answer questions from databases.

### Quiz
**Multiple choice.** What does the Spider benchmark pair plain-language questions with?
- SQL queries ✓
- Photos
- Songs

**Multiple choice.** Which university led the Spider benchmark?
- Yale University ✓
- Oxford University
- Peking University

**Multiple choice.** What task does Spider test?
- Text-to-SQL ✓
- Speech-to-music
- Image-to-video

**Multiple choice.** Which year was the Spider benchmark released?
- 2018 ✓
- 2016
- 2023

## Apache Superset
- id: ul23 · type: read · creator: Apache Software Foundation, open-source software and documentation · year: 2015 · length: about 6 hours
- access: free | free online
- link: https://superset.apache.org/

### Introduction
An open-source BI platform, first built at Airbnb, for exploring data and building dashboards on top of SQL databases.

### Quiz
**Multiple choice.** Which company first built Superset?
- Airbnb ✓
- Tesco
- IBM

**Multiple choice.** Which foundation now looks after Superset?
- The Apache Software Foundation ✓
- The Linux Foundation
- The Gates Foundation

**Multiple choice.** What does Superset build on top of SQL databases?
- Dashboards ✓
- Video games
- Websites for shops

**Multiple choice.** Which year did Superset start at Airbnb?
- 2015 ✓
- 2018
- 2010

## Reading current research
- id: ul24 · type: read · creator: *Journal of Business Analytics*, *Information & Management* and arXiv (cs.DB) · length: about 10 hours
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the data used, the business question and how results were checked.

### Quiz
**Multiple choice.** What should you note in a BI research paper?
- The data, the question and the checks ✓
- Only the title
- Only the chart colours

**Multiple choice.** Which arXiv section covers databases?
- cs.DB ✓
- math.MG
- q-bio

**Multiple choice.** Which journal named here has “analytics” in its title?
- *Journal of Business Analytics* ✓
- *Information & Management*
- *The Lancet*

**Multiple choice.** Why check how results were validated in an analytics paper?
- Unchecked analyses can mislead ✓
- Validation is decoration
- It is never possible

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Map a business process from a sample event log.
2. Test a text-to-SQL tool and record where it fails.
3. Summarise a recent BI paper for a manager.

---

# Final mastery check

Finishing all six stages makes you a capable student of business intelligence. To earn the **Ascent Mastery: Business intelligence** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build a dashboard.** Model a dataset, write the SQL and publish a one-screen dashboard.
3. **Quality audit.** Check a dataset for quality problems and write a short report.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “What makes a good dashboard?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Databases | Stage 2 | The Databases path | Free + paid |
| Data visualisation | Stage 3 | The Data visualisation path | Free + paid |
| Data engineering | Stage 5 | The Data engineering path | Free + paid |

# Bridges to other subjects

- **Marketing:** customer analytics.
- **Accounting:** financial reporting.
- **Statistics:** sound comparisons.
- **Management:** goals and metrics.
- **Computer science:** databases.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by BI practitioners and teachers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
