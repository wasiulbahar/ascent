---
path: Data engineering
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Data engineering

How organisations collect, move, store and prepare data at scale: from punched cards to data warehouses, batch processing on clusters and columnar storage, streams and logs, data quality, ownership and the data behind AI, and today's cloud warehouses, lakehouses and embedded analytics. About 100 to 140 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. A free hands-on course, free founding papers, free technical essays and open-source tools cover the core. You need basic programming and some SQL; the Databases path is a helpful companion.

# About data engineering

Data engineering builds the pipelines and platforms that turn raw data from apps, sensors and records into reliable tables that analysts, scientists and machine learning systems can use. It covers ingestion, storage, processing, quality, orchestration and governance.

This path starts with a textbook, a free course, a classic on warehouses and an essay on the data engineer's role, follows the history from tabulating machines to data warehouses, learns batch processing and columnar storage, studies streams and logs, looks at data quality, ownership and the data work behind AI, and ends with cloud warehouses, lakehouses and current research.

**Trivia**
- Herman Hollerith's punched-card tabulators processed the 1890 US census far faster than counting by hand; his company later became part of IBM.
- Google's Dremel system could scan a trillion rows in seconds by storing data by column instead of by row.
- Jay Kreps named Apache Kafka after the writer Franz Kafka because it is “a system optimised for writing”.
- A 2021 study of AI projects in India, East and West Africa and the US found that problems in data work often cascade into failures much later.

### Timeline
- **1890 · Herman Hollerith's tabulators** process the US census.
- **1970 · Edgar Codd** proposes the relational model.
- **1988 · Barry Devlin and Paul Murphy** describe the first data warehouse architecture.
- **1992 · Bill Inmon** publishes *Building the Data Warehouse*.
- **1996 · Ralph Kimball** publishes *The Data Warehouse Toolkit*.
- **2004 · Google** describes MapReduce for processing data on clusters.
- **2010 · Google** describes Dremel for interactive analysis.
- **2011 · Apache Kafka** is released as open source.
- **2012 · Matei Zaharia and colleagues** describe the resilient distributed datasets behind Apache Spark.
- **2021 · Michael Armbrust and colleagues** propose the lakehouse.

# What you will be able to do

At the end of this path you will understand data engineering the way a strong undergraduate course and an entry-level job expect. You will be able to:

- **Model data:** warehouses, dimensional models and file formats.
- **Build pipelines:** ingestion, transformation and orchestration.
- **Process at scale:** batch and stream processing on clusters.
- **Ensure quality:** validation, testing, lineage and ownership.
- **Choose platforms:** warehouses, lakes and lakehouses in the cloud.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Data engineers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: What data engineers do.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, data-science

Begin with a modern textbook, a free hands-on course, the classic on dimensional modelling and an essay on the rise of the data engineer.

## Fundamentals of Data Engineering
- id: hv1 · type: read · creator: Joe Reis and Matt Housley · year: 2022 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A guide to the data engineering lifecycle, from generating and ingesting data to storing, transforming and serving it.

### Quiz
**Multiple choice.** What central idea organises Reis and Housley's “Fundamentals of Data Engineering”?
- The data engineering lifecycle ✓
- The water cycle
- The business cycle

**Multiple choice.** Which stage comes after storage and transformation in Reis and Housley's lifecycle?
- Serving ✓
- Deleting everything
- Printing

**Multiple choice.** Who wrote “Fundamentals of Data Engineering” with Joe Reis?
- Matt Housley ✓
- Ralph Kimball
- Bill Inmon

**Multiple choice.** Which year was “Fundamentals of Data Engineering” published?
- 2022 ✓
- 2017
- 2019

## Data Engineering Zoomcamp
- id: hv2 · type: course · creator: Alexey Grigorev and DataTalks.Club · year: 2022 · length: about 60 hours
- access: free | free online
- link: https://github.com/DataTalksClub/data-engineering-zoomcamp

### Introduction
A free hands-on course where you build pipelines with containers, orchestration, a cloud warehouse, batch and stream processing.

### Quiz
**Multiple choice.** Which community runs the free Data Engineering Zoomcamp?
- DataTalks.Club ✓
- Khan Academy
- BBC

**Multiple choice.** What do learners build in the Data Engineering Zoomcamp?
- Data pipelines ✓
- Model aircraft
- Websites only

**Multiple choice.** Who founded DataTalks.Club?
- Alexey Grigorev ✓
- Martin Kleppmann
- Jay Kreps

**Multiple choice.** Which year did the Data Engineering Zoomcamp first run?
- 2022 ✓
- 2017
- 2010

## The Data Warehouse Toolkit
- id: hv3 · type: read · creator: Ralph Kimball (later editions with Margy Ross) · year: 1996 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
The classic guide to dimensional modelling, with fact tables of events surrounded by dimension tables in a star schema.

### Quiz
**Multiple choice.** Which shape of schema does Kimball's “The Data Warehouse Toolkit” teach?
- The star schema ✓
- The circle schema
- The spiral schema

**Multiple choice.** What do fact tables record in Kimball's approach?
- Events such as sales ✓
- Facts about the author
- Only dates

**Multiple choice.** Who joined Ralph Kimball on later editions?
- Margy Ross ✓
- Joe Reis
- Bill Inmon

**Multiple choice.** Which year was the first edition of “The Data Warehouse Toolkit” published?
- 1996 ✓
- 1992
- 2002

## The rise of the data engineer
- id: hv4 · type: read · creator: Maxime Beauchemin · year: 2017 · length: about 1 hour
- access: free | free online
- link: https://www.freecodecamp.org/news/the-rise-of-the-data-engineer-91be18f1e603

### Introduction
An essay by the creator of Apache Airflow describing a new role between software engineering and analytics.

### Quiz
**Multiple choice.** Which open-source tool did Beauchemin create?
- Apache Airflow ✓
- Apache Kafka
- Linux

**Multiple choice.** Which two fields does Beauchemin place the new role between?
- Software engineering and analytics ✓
- Medicine and law
- Art and music

**Multiple choice.** Who wrote “The rise of the data engineer”?
- Maxime Beauchemin ✓
- Matei Zaharia
- Zhamak Dehghani

**Multiple choice.** Which year did Beauchemin publish “The rise of the data engineer”?
- 2017 ✓
- 2022
- 2013

---

# Stage 2: From Punched Cards to Warehouses
level: Explorer
intent: A short history of data platforms.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, database-systems

This stage covers Hollerith's tabulating machines, the first data warehouse architecture, Inmon's warehouse book and a survey of warehousing and OLAP.

## An electric tabulating system
- id: hv5 · type: read · creator: Herman Hollerith · year: 1889 · length: about 2 hours
- access: free | free online (public domain)
- link: https://columbia.edu/cu/computinghistory/hh/

### Introduction
Hollerith describes punching data about each person into cards and counting them by machine, the start of automated data processing.

### Quiz
**Multiple choice.** What did Hollerith record data on?
- Punched cards ✓
- Clay tablets
- Magnetic tape

**Multiple choice.** Which national count did Hollerith's system first process?
- The US census ✓
- A football league
- An election in France

**Multiple choice.** Which company later grew from Hollerith's firm?
- IBM ✓
- Google
- Oracle

**Multiple choice.** Which year did Hollerith publish “An electric tabulating system”?
- 1889 ✓
- 1890
- 1970

## An architecture for a business and information system
- id: hv6 · type: read · creator: Barry Devlin and Paul Murphy · year: 1988 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
An IBM paper proposing a single integrated store of business data for reporting, separate from operational systems: the first data warehouse design.

### Quiz
**Multiple choice.** What did Devlin and Murphy propose keeping separate from operational systems?
- An integrated store of business data for reporting ✓
- The company's canteen
- Employee holidays

**Multiple choice.** Which company did Devlin and Murphy work for?
- IBM ✓
- Amazon
- Netflix

**Multiple choice.** What is their design now recognised as?
- The first data warehouse design ✓
- The first website
- The first spreadsheet

**Multiple choice.** Which year did Devlin and Murphy publish their architecture?
- 1988 ✓
- 1992
- 1996

## Building the Data Warehouse
- id: hv7 · type: read · creator: Bill Inmon · year: 1992 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
Inmon defines the data warehouse as subject-oriented, integrated, time-variant and non-volatile, and argues for a central normalised design.

### Quiz
**Multiple choice.** Which of these is one of Inmon's four properties of a data warehouse?
- Time-variant ✓
- Colourful
- Portable

**Multiple choice.** What kind of central design does Inmon argue for?
- A normalised design ✓
- A star of spreadsheets
- No design

**Multiple choice.** Who wrote “Building the Data Warehouse”?
- Bill Inmon ✓
- Ralph Kimball
- Barry Devlin

**Multiple choice.** Which year was “Building the Data Warehouse” first published?
- 1992 ✓
- 1988
- 1996

## An overview of data warehousing and OLAP technology
- id: hv8 · type: read · creator: Surajit Chaudhuri and Umeshwar Dayal · year: 1997 · length: about 2 hours
- access: free | free online

### Introduction
A survey of warehouse architecture, extraction and loading, multidimensional data cubes and the queries analysts run on them.

### Quiz
**Multiple choice.** What multidimensional structure do Chaudhuri and Dayal describe for analysis?
- Data cubes ✓
- Data circles
- Data pyramids

**Multiple choice.** What does OLAP stand for?
- Online analytical processing ✓
- Offline audio playback
- Open logistics and planning

**Multiple choice.** Who wrote the data warehousing overview with Surajit Chaudhuri?
- Umeshwar Dayal ✓
- Bill Inmon
- Paul Murphy

**Multiple choice.** Which year was the data warehousing and OLAP overview published?
- 1997 ✓
- 1992
- 1988

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Compare Inmon's and Kimball's approaches to the data warehouse.
2. Explain why reporting was separated from operational systems.
3. Trace one idea from Hollerith's cards to modern data platforms.

---

# Stage 3: Processing at Scale
level: Reader
intent: Clusters and columns.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, distributed-systems

This stage covers Spark's resilient datasets, the Hadoop ecosystem, column-oriented storage and Google's Dremel.

## Resilient distributed datasets: a fault-tolerant abstraction for in-memory cluster computing
- id: hv9 · type: read · creator: Matei Zaharia and colleagues · year: 2012 · length: about 3 hours
- access: free | free online
- link: https://www.usenix.org/conference/nsdi12/technical-sessions/presentation/zaharia

### Introduction
Introduces the abstraction behind Apache Spark, which keeps data in memory across a cluster and rebuilds lost parts from their lineage.

### Quiz
**Multiple choice.** Which open-source engine grew from Zaharia's resilient distributed datasets?
- Apache Spark ✓
- Apache Kafka
- Apache Airflow

**Multiple choice.** Where do RDDs keep data to run faster?
- In memory ✓
- On paper
- On tape

**Multiple choice.** How does Spark rebuild lost data?
- From its lineage ✓
- By asking users
- It cannot

**Multiple choice.** Which year was the resilient distributed datasets paper published?
- 2012 ✓
- 2004
- 2010

## Hadoop: The Definitive Guide
- id: hv10 · type: read · creator: Tom White · year: 2009 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A guide to Hadoop's distributed file system, MapReduce jobs and the tools that grew around them.

### Quiz
**Multiple choice.** Which open-source platform is the subject of Tom White's definitive guide?
- Hadoop ✓
- Spark only
- Excel

**Multiple choice.** Which file system does Hadoop use?
- HDFS ✓
- FAT32
- NTFS

**Multiple choice.** Who wrote “Hadoop: The Definitive Guide”?
- Tom White ✓
- Matei Zaharia
- Bill Inmon

**Multiple choice.** Which year was the first edition of “Hadoop: The Definitive Guide” published?
- 2009 ✓
- 2012
- 2004

## C-Store: a column-oriented DBMS
- id: hv11 · type: read · creator: Michael Stonebraker and colleagues · year: 2005 · length: about 3 hours
- access: free | free online

### Introduction
Argues that storing each column separately, and compressing it, makes analytical queries far faster than row storage.

### Quiz
**Multiple choice.** How does C-Store store data?
- By column ✓
- By row only
- By colour

**Multiple choice.** Which kind of queries does column storage speed up?
- Analytical queries ✓
- Phone calls
- Printing

**Multiple choice.** Who led the C-Store project?
- Michael Stonebraker ✓
- Tom White
- Jay Kreps

**Multiple choice.** Which year was the C-Store paper published?
- 2005 ✓
- 2010
- 1997

## Dremel: interactive analysis of web-scale datasets
- id: hv12 · type: read · creator: Sergey Melnik and colleagues, Google · year: 2010 · length: about 3 hours
- access: free | free online
- link: https://research.google/pubs/pub36632/

### Introduction
Describes Google's system for running SQL-like queries over nested data in seconds, which inspired BigQuery and the Parquet format.

### Quiz
**Multiple choice.** Which file format did Dremel's nested columnar storage inspire?
- Parquet ✓
- JPEG
- MP3

**Multiple choice.** Which Google cloud service grew from Dremel?
- BigQuery ✓
- Gmail
- Maps

**Multiple choice.** Who is the first author of the Dremel paper?
- Sergey Melnik ✓
- Sergey Brin
- Matei Zaharia

**Multiple choice.** Which year was the Dremel paper published?
- 2010 ✓
- 2005
- 2012

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain why column storage suits analytics.
2. Compare MapReduce and Spark for an iterative job.
3. Design a batch pipeline for daily sales data.

---

# Stage 4: Streams and Logs
level: Connoisseur
intent: Data that never stops.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, big-data

This stage covers the log as a unifying idea, the Dataflow model, a book on streaming systems and Apache Flink.

## The log: what every software engineer should know about real-time data's unifying abstraction
- id: hv13 · type: read · creator: Jay Kreps · year: 2013 · length: about 2 hours
- access: free | free online

### Introduction
A long essay arguing that an ordered, append-only log can connect databases, caches and analytics across a company.

### Quiz
**Multiple choice.** What kind of record does Kreps put at the centre of real-time data?
- An ordered, append-only log ✓
- A paper diary
- A spreadsheet

**Multiple choice.** What can the log connect across a company?
- Databases, caches and analytics ✓
- Phones and printers only
- Nothing

**Multiple choice.** Which company was Kreps working at when he wrote the essay?
- LinkedIn ✓
- IBM
- Snowflake

**Multiple choice.** Which year did Kreps publish his essay on the log?
- 2013 ✓
- 2011
- 2015

## The Dataflow Model
- id: hv14 · type: read · creator: Tyler Akidau and colleagues, Google · year: 2015 · length: about 3 hours
- access: free | free online
- link: https://research.google/pubs/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cost-in-massive-scale-unbounded-out-of-order-data-processing/

### Introduction
Proposes one model for batch and streaming that separates what is computed, where in event time, when results appear and how they are refined.

### Quiz
**Multiple choice.** Which kind of time does the Dataflow Model distinguish from processing time?
- Event time ✓
- Lunch time
- Bed time

**Multiple choice.** Which two kinds of processing does the Dataflow Model unify?
- Batch and streaming ✓
- Audio and video
- Paper and ink

**Multiple choice.** Who is the first author of “The Dataflow Model”?
- Tyler Akidau ✓
- Jay Kreps
- Tom White

**Multiple choice.** Which year was “The Dataflow Model” published?
- 2015 ✓
- 2013
- 2018

## Streaming Systems
- id: hv15 · type: read · creator: Tyler Akidau, Slava Chernyak and Reuven Lax · year: 2018 · length: about 15 hours
- access: paid | buy, or borrow from a library

### Introduction
A book on windows, watermarks and triggers, explaining how to get correct answers from data that arrives late and out of order.

### Quiz
**Multiple choice.** Which markers estimate how complete the data is, in “Streaming Systems”?
- Watermarks ✓
- Bookmarks
- Postmarks

**Multiple choice.** What problem with arriving data does “Streaming Systems” tackle?
- Data arriving late and out of order ✓
- Data arriving in colour
- Data arriving too politely

**Multiple choice.** Who wrote “Streaming Systems” with Slava Chernyak and Reuven Lax?
- Tyler Akidau ✓
- Jay Kreps
- Michael Stonebraker

**Multiple choice.** Which year was “Streaming Systems” published?
- 2018 ✓
- 2015
- 2013

## Apache Flink: stream and batch processing in a single engine
- id: hv16 · type: read · creator: Paris Carbone and colleagues · year: 2015 · length: about 2 hours
- access: free | free online
- link: https://pure.tudelft.nl/portal/en/publications/apache-flink(df177547-a436-4bb0-a7e2-470b83025bb0).html

### Introduction
Describes Flink, which treats batch jobs as bounded streams and keeps state consistent with lightweight snapshots.

### Quiz
**Multiple choice.** How does Flink treat batch jobs?
- As bounded streams ✓
- As emails
- As images

**Multiple choice.** How does Flink keep state consistent?
- With lightweight snapshots ✓
- With paper backups
- It does not

**Multiple choice.** Who is the first author of the Apache Flink paper?
- Paris Carbone ✓
- Tyler Akidau
- Matei Zaharia

**Multiple choice.** Which year was the Apache Flink single-engine paper published?
- 2015 ✓
- 2012
- 2018

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain event time, processing time and watermarks with an example.
2. Design a streaming pipeline for sensor readings that arrive late.
3. Compare a log-based architecture with nightly batch loads.

---

# Stage 5: Quality, Ownership and AI
level: Specialist
intent: Trusting the data.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, research-data-management

This stage covers the data mesh, validating data for machine learning, the data management body of knowledge and data cascades in AI projects.

## How to move beyond a monolithic data lake to a distributed data mesh
- id: hv17 · type: read · creator: Zhamak Dehghani · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://www.martinfowler.com/articles/data-monolith-to-mesh.html

### Introduction
Argues that business domains should own and publish their data as products, instead of one central team owning a giant lake.

### Quiz
**Multiple choice.** Who should own data in Dehghani's data mesh?
- Business domains ✓
- One central team
- Nobody

**Multiple choice.** How should domains publish their data?
- As products ✓
- As rumours
- As posters

**Multiple choice.** Who proposed the data mesh?
- Zhamak Dehghani ✓
- Bill Inmon
- Maxime Beauchemin

**Multiple choice.** Which year did Dehghani publish her data mesh essay?
- 2019 ✓
- 2021
- 2017

## Data validation for machine learning
- id: hv18 · type: read · creator: Eric Breck, Neoklis Polyzotis, Sudip Roy, Steven Whang and Martin Zinkevich · year: 2019 · length: about 2 hours
- access: free | free online
- link: https://mlsys.org/Conferences/2019/doc/2019/167.pdf

### Introduction
Describes how Google checks training and serving data against a schema to catch problems before they damage models.

### Quiz
**Multiple choice.** What do Breck and colleagues check data against?
- A schema ✓
- A horoscope
- A price list

**Multiple choice.** When should data problems be caught, according to the paper?
- Before they damage models ✓
- Only after users complain
- Never

**Multiple choice.** Which company's system is described in “Data validation for machine learning”?
- Google's ✓
- Walmart's
- Toyota's

**Multiple choice.** Which year was “Data validation for machine learning” published?
- 2019 ✓
- 2015
- 2021

## DAMA-DMBOK: Data Management Body of Knowledge
- id: hv19 · type: read · creator: DAMA International · year: 2009 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A professional reference covering governance, architecture, quality, metadata, security and other areas of managing data.

### Quiz
**Multiple choice.** Which area at the centre of the DAMA wheel guides all the others?
- Data governance ✓
- Data colouring
- Data guessing

**Multiple choice.** What data about data does DMBOK cover?
- Metadata ✓
- Megadata
- Minidata

**Multiple choice.** Which organisation publishes DMBOK?
- DAMA International ✓
- IBM
- Google

**Multiple choice.** Which year was the first edition of DAMA-DMBOK published?
- 2009 ✓
- 1996
- 2019

## Everyone wants to do the model work, not the data work: data cascades in high-stakes AI
- id: hv20 · type: read · creator: Nithya Sambasivan and colleagues, Google · year: 2021 · length: about 2 hours
- access: free | free online
- link: https://research.google/pubs/everyone-wants-to-do-the-model-work-not-the-data-work-data-cascades-in-high-stakes-ai/

### Introduction
Interviews with AI practitioners in India, East and West Africa and the US show how neglected data work causes failures that surface much later.

### Quiz
**Multiple choice.** What do Sambasivan and colleagues call failures that start in data work and surface later?
- Data cascades ✓
- Data waterfalls
- Data storms

**Multiple choice.** Which regions were practitioners interviewed in?
- India, East and West Africa and the US ✓
- Only Europe
- Only Antarctica

**Multiple choice.** Who led the data cascades study?
- Nithya Sambasivan ✓
- Zhamak Dehghani
- Eric Breck

**Multiple choice.** Which year was the data cascades paper published?
- 2021 ✓
- 2019
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write data quality tests for a table you know.
2. Weigh the benefits and costs of a data mesh.
3. Explain how a data cascade can harm an AI system, with an example.

---

# Stage 6: Cloud Platforms
level: Expert
intent: Warehouses, lakehouses and research.
gate: Score 70% or more across this stage's quizzes.
covers: data-engineering, cloud-computing

The final stage covers a cloud-native warehouse, the lakehouse, an embedded analytical database and current research.

## The Snowflake elastic data warehouse
- id: hv21 · type: read · creator: Benoit Dageville and colleagues · year: 2016 · length: about 3 hours
- access: free | free online

### Introduction
Describes a warehouse built for the cloud that separates storage from compute so each can grow or shrink on demand.

### Quiz
**Multiple choice.** What does Snowflake separate so each can scale on demand?
- Storage and compute ✓
- Sales and marketing
- Day and night

**Multiple choice.** Where was the Snowflake warehouse built to run?
- In the cloud ✓
- On one laptop
- On paper

**Multiple choice.** Who is the first author of the Snowflake paper?
- Benoit Dageville ✓
- Michael Armbrust
- Sergey Melnik

**Multiple choice.** Which year was the Snowflake elastic data warehouse paper published?
- 2016 ✓
- 2010
- 2021

## Lakehouse: a new generation of open platforms that unify data warehousing and advanced analytics
- id: hv22 · type: read · creator: Michael Armbrust, Ali Ghodsi, Reynold Xin and Matei Zaharia · year: 2021 · length: about 2 hours
- access: free | free online
- link: https://vldb.org/cidrdb/2021/lakehouse-a-new-generation-of-open-platforms-that-unify-data-warehousing-and-advanced-analytics.html

### Introduction
Proposes running warehouse-style management and fast SQL directly on open files in cheap cloud storage.

### Quiz
**Multiple choice.** Where does a lakehouse keep its data?
- Open files in cheap cloud storage ✓
- Only in a closed warehouse
- On printed paper

**Multiple choice.** Which two kinds of system does the lakehouse aim to unify?
- Data warehouses and data lakes ✓
- Phones and televisions
- Shops and banks

**Multiple choice.** Who is the first author of the lakehouse paper?
- Michael Armbrust ✓
- Benoit Dageville
- Hannes Mühleisen

**Multiple choice.** Which year was the lakehouse paper published?
- 2021 ✓
- 2016
- 2019

## DuckDB: an embeddable analytical database
- id: hv23 · type: read · creator: Mark Raasveldt and Hannes Mühleisen · year: 2019 · length: about 1 hour
- access: free | free online

### Introduction
Introduces a fast analytical database that runs inside another program, like SQLite but for analysis, now widely used on laptops.

### Quiz
**Multiple choice.** Which database is DuckDB often compared to, but for analysis?
- SQLite ✓
- Oracle
- MongoDB

**Multiple choice.** Where does DuckDB run?
- Inside another program ✓
- Only on supercomputers
- Only in the cloud

**Multiple choice.** Who created DuckDB with Mark Raasveldt?
- Hannes Mühleisen ✓
- Michael Stonebraker
- Matei Zaharia

**Multiple choice.** Which year was the DuckDB paper published?
- 2019 ✓
- 2021
- 2016

## Reading current research
- id: hv24 · type: read · creator: CIDR and VLDB proceedings and arXiv cs.DB · length: about 10 hours
- access: free-and-paid | most papers are free online

### Introduction
Choose a question from this path and read a recent paper, noting the workload, the system compared and whether results came from real deployments.

### Quiz
**Multiple choice.** What should you check about a data systems paper's results?
- Whether they came from real deployments ✓
- Only the title
- Only the logo

**Multiple choice.** Which conference named here focuses on innovative data systems ideas?
- CIDR ✓
- SIGIR
- ICRA

**Multiple choice.** Which arXiv section covers databases?
- cs.DB ✓
- cs.CC
- q-bio

**Multiple choice.** Why note the workload in a paper?
- Results depend on the kind of data and queries ✓
- It sets the price
- It is never useful

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Compare a cloud warehouse with a lakehouse for a growing company.
2. Explain why separating storage from compute matters in the cloud.
3. Summarise a recent data systems paper for a data analyst.

---

# Final mastery check

Finishing all six stages makes you a capable student of data engineering. To earn the **Ascent Mastery: Data engineering** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Pipeline project.** Build an end-to-end pipeline from a public data source to a dimensional model, with tests.
3. **Streaming exercise.** Process a live or simulated stream with windows and late data.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why can't analysts just query the app's database?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Databases | Stage 2 | The Databases path | Free + paid |
| Distributed systems | Stage 3 | The Distributed systems path | Free + paid |
| Cloud computing | Stage 6 | The Cloud computing path | Free + paid |

# Bridges to other subjects

- **Data science:** analysis and models.
- **Machine learning:** training data.
- **Business:** reporting and decisions.
- **Law:** privacy and retention.
- **Statistics:** data quality.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by data engineers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
