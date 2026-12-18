---
path: Distributed systems
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Distributed systems

How many computers work together as one: the false assumptions that break networked programs, time and ordering without a shared clock, failure and consensus, replication and consistency, the designs behind large-scale services, and how engineers test and prove these systems. About 140 to 180 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free lecture series, classic papers, a free textbook edition and engineering reports cover the core. You need to be comfortable programming in one language and to know basic networking. A laptop is enough to run small experiments with several processes.

# About distributed systems

A distributed system is a group of computers that cooperate over a network and appear to users as one service. Search engines, banks, messaging apps and online games all depend on them.

This path starts with the false assumptions that trap beginners, studies time and ordering, faces failure and the impossibility results behind consensus, compares replication and consistency models, reads the designs of large production systems, and ends with testing, formal verification and current research.

**Trivia**
- Leslie Lamport's 1978 paper on clocks and event ordering is one of the most cited papers in computer science.
- A 1985 result proved that no algorithm can guarantee consensus in an asynchronous system if even one process may crash.
- Engineers at Amazon used the TLA+ specification language to find subtle bugs in designs before writing code.
- Kyle Kingsbury's Jepsen tests have found data-loss bugs in many popular databases.

### Timeline
- **1978 · Leslie Lamport** defines logical clocks and the happened-before relation.
- **1982 · Lamport, Shostak and Pease** describe the Byzantine Generals Problem.
- **1985 · Fischer, Lynch and Paterson** prove consensus is impossible in asynchronous systems with one crash.
- **1985 · Chandy and Lamport** publish an algorithm for consistent snapshots.
- **1990 · Herlihy and Wing** define linearizability.
- **1994 · Peter Deutsch** lists the fallacies of distributed computing.
- **1999 · Castro and Liskov** make Byzantine fault tolerance practical.
- **2006 · Google** describes Bigtable.
- **2011 · Shapiro and colleagues** formalise conflict-free replicated data types.
- **2013 · Kyle Kingsbury** starts the Jepsen testing project.

# What you will be able to do

At the end of this path you will know distributed systems the way a strong undergraduate or early graduate course expects. You will be able to:

- **Reason about time and order:** logical clocks, vector clocks and snapshots.
- **Explain failure and consensus:** impossibility results, Paxos-style protocols and Byzantine faults.
- **Choose consistency models:** linearizability, eventual consistency and CRDTs.
- **Read real system designs:** storage, coordination and messaging at scale.
- **Test and verify:** fault injection, formal specification and post-incident analysis.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Distributed systems researchers and engineers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: When one computer is not enough.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, computer-networks

Begin with eight false assumptions, a friendly modern book, a free lecture series and a puzzle about two generals who cannot be sure of each other.

## The fallacies of distributed computing
- id: dy1 · type: read · creator: Peter Deutsch and colleagues at Sun Microsystems, with free explainers · year: 1994 · length: about 2 hours
- access: free | free online

### Introduction
Eight false assumptions, such as “the network is reliable” and “latency is zero”, that break networked programs.

### Quiz
**Multiple choice.** Which assumption is a fallacy?
- The network is reliable ✓
- Networks can fail
- Messages can be delayed

**Multiple choice.** What do the fallacies break?
- Networked programs ✓
- Bicycles
- Nothing

**Multiple choice.** How many fallacies are on the list?
- Eight ✓
- Two
- One hundred

**Multiple choice.** Where did the list come from?
- Sun Microsystems ✓
- A cookbook
- A football club

## Understanding Distributed Systems
- id: dy2 · type: read · creator: Roberto Vitillo · year: 2021 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A practical introduction to communication, coordination, scalability and resilience, written by an engineer.

### Quiz
**Multiple choice.** Which topic does the book cover?
- Resilience ✓
- Poetry
- Cooking

**Multiple choice.** Who wrote it?
- An engineer ✓
- A novelist
- A chef

**Multiple choice.** What kind of introduction is it?
- Practical ✓
- Purely historical
- Fictional

**Multiple choice.** Who is the author?
- Roberto Vitillo ✓
- Martin Kleppmann
- Leslie Lamport

## Distributed Systems lecture series
- id: dy3 · type: watch · creator: Martin Kleppmann, University of Cambridge · year: 2020 · length: about 8 hours
- access: free | free online
- link: https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/materials.html

### Introduction
A free, clear video course on time, broadcast, replication, consensus and consistency, with lecture notes.

### Quiz
**Multiple choice.** Which topic does the course cover?
- Consensus ✓
- Painting
- Opera

**Multiple choice.** What comes with the videos?
- Lecture notes ✓
- Recipes
- Nothing

**Multiple choice.** Who teaches it?
- Martin Kleppmann ✓
- Robert Morris
- Kyle Kingsbury

**Multiple choice.** Which university is it from?
- Cambridge ✓
- MIT
- Berkeley

## The Two Generals' Problem
- id: dy4 · type: read · creator: Free explainers · year: 1975 · length: about 1 hour
- access: free | free online

### Introduction
Two generals can never be sure they agree when every messenger might be lost, showing limits of unreliable networks.

### Quiz
**Multiple choice.** Why can the generals never be sure?
- Any messenger might be lost ✓
- They speak different languages
- They are asleep

**Multiple choice.** What does the puzzle show?
- Limits of unreliable networks ✓
- How to win wars
- Nothing

**Multiple choice.** How many generals are there?
- Two ✓
- Ten
- One

**Multiple choice.** Which year goes with “The Two Generals' Problem”?
- 1975 ✓
- 1978
- 1994

---

# Stage 2: Time and Order
level: Explorer
intent: No shared clock.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, parallel-computing

This stage covers logical clocks, vector clocks, consistent snapshots and a standard textbook.

## Time, Clocks, and the Ordering of Events in a Distributed System
- id: dy5 · type: read · creator: Leslie Lamport · year: 1978 · length: about 3 hours
- access: free | free online

### Introduction
Defines the happened-before relation and logical clocks that order events without a shared physical clock.

### Quiz
**Multiple choice.** Which relation does the paper define?
- Happened-before ✓
- Friendship
- Ownership

**Multiple choice.** What do logical clocks order?
- Events ✓
- Books
- Colours

**Multiple choice.** What is not shared?
- A physical clock ✓
- A network
- Code

**Multiple choice.** Who wrote “Time, Clocks, and the Ordering of Events in a Distributed System”?
- Leslie Lamport ✓
- Peter Deutsch
- Barbara Liskov

## Vector clocks
- id: dy6 · type: read · creator: Colin Fidge and Friedemann Mattern, with free explainers · year: 1988 · length: about 2 hours
- access: free | free online

### Introduction
Each process keeps a counter for every process, so the system can tell whether two events are ordered or concurrent.

### Quiz
**Multiple choice.** What does each process keep?
- A counter for every process ✓
- One global time
- Nothing

**Multiple choice.** What can the system tell?
- Whether events are ordered or concurrent ✓
- The weather
- Users' names

**Multiple choice.** Who introduced them?
- Fidge and Mattern ✓
- Chandy and Lamport
- Herlihy and Wing

**Multiple choice.** Which year goes with “Vector clocks”?
- 1988 ✓
- 1978
- 1985

## Distributed Snapshots
- id: dy7 · type: read · creator: K. Mani Chandy and Leslie Lamport · year: 1985 · length: about 3 hours
- access: free | free online

### Introduction
An algorithm that records a consistent picture of a running system, including messages in transit.

### Quiz
**Multiple choice.** What does the algorithm record?
- A consistent picture of a running system ✓
- A photograph
- Only one machine

**Multiple choice.** What else does it include?
- Messages in transit ✓
- Passwords
- Nothing

**Multiple choice.** Must the system stop?
- No ✓
- Yes
- Only at night

**Multiple choice.** Who are the authors?
- Chandy and Lamport ✓
- Fidge and Mattern
- Castro and Liskov

## Distributed Systems
- id: dy8 · type: read · creator: Maarten van Steen and Andrew Tanenbaum · year: 2002 · length: about 50 hours
- access: free-and-paid | a free digital edition is available
- link: https://www.distributed-systems.net/index.php/books/ds3/

### Introduction
A standard textbook covering architectures, communication, naming, synchronisation, replication and fault tolerance.

### Quiz
**Multiple choice.** What kind of book is it?
- A standard textbook ✓
- A novel
- A memoir

**Multiple choice.** Which topic does it cover?
- Fault tolerance ✓
- Gardening
- Opera

**Multiple choice.** Is a free digital edition available?
- Yes ✓
- No
- Only in libraries

**Multiple choice.** Who wrote “Distributed Systems”?
- Van Steen and Tanenbaum ✓
- Kleppmann and Vitillo
- Herlihy and Wing

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Assign Lamport timestamps to events in a message diagram.
2. Use vector clocks to find which events are concurrent.
3. Explain why physical clocks alone cannot order events safely.

---

# Stage 3: Failure and Consensus
level: Reader
intent: Agreeing despite faults.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, algorithms

This stage covers the impossibility of consensus, Byzantine faults, the Paxos protocol and practical Byzantine fault tolerance.

## Impossibility of Distributed Consensus with One Faulty Process
- id: dy9 · type: read · creator: Michael Fischer, Nancy Lynch and Michael Paterson · year: 1985 · length: about 3 hours
- access: free | free online
- link: https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf

### Introduction
The FLP result: no algorithm can guarantee consensus in an asynchronous system if even one process may crash.

### Quiz
**Multiple choice.** What can no algorithm guarantee?
- Consensus in an asynchronous system with a crash ✓
- Fast networks
- Cheap hardware

**Multiple choice.** How many faulty processes are enough?
- One ✓
- Half
- All

**Multiple choice.** What is the result often called?
- FLP ✓
- CAP
- ACID

**Multiple choice.** Which year goes with “Impossibility of Distributed Consensus with One Faulty Process”?
- 1985 ✓
- 1982
- 1999

## The Byzantine Generals Problem
- id: dy10 · type: read · creator: Leslie Lamport, Robert Shostak and Marshall Pease · year: 1982 · length: about 3 hours
- access: free | free online

### Introduction
How loyal parts of a system can agree when some parts lie or send conflicting messages.

### Quiz
**Multiple choice.** What do some parts of the system do?
- Lie or send conflicting messages ✓
- Always tell the truth
- Sleep

**Multiple choice.** What must loyal parts do?
- Agree ✓
- Leave
- Nothing

**Multiple choice.** Who wrote “The Byzantine Generals Problem”?
- Lamport, Shostak and Pease ✓
- Fischer, Lynch and Paterson
- Castro and Liskov

**Multiple choice.** Which year goes with “The Byzantine Generals Problem”?
- 1982 ✓
- 1985
- 1990

## Paxos Made Simple
- id: dy11 · type: read · creator: Leslie Lamport · year: 2001 · length: about 3 hours
- access: free | free online

### Introduction
A short explanation of the Paxos protocol, in which proposers and acceptors agree on a value despite crashes.

### Quiz
**Multiple choice.** Which protocol does the paper explain?
- Paxos ✓
- HTTP
- Bitcoin

**Multiple choice.** Which roles does it use?
- Proposers and acceptors ✓
- Buyers and sellers
- Teachers and students

**Multiple choice.** What does it survive?
- Crashes ✓
- Lies by all nodes
- Nothing

**Multiple choice.** Which year goes with “Paxos Made Simple”?
- 2001 ✓
- 1978
- 2006

## Practical Byzantine Fault Tolerance
- id: dy12 · type: read · creator: Miguel Castro and Barbara Liskov · year: 1999 · length: about 3 hours
- access: free | free online
- link: https://www.usenix.org/legacy/events/osdi99/full_papers/castro/castro_html/castro.html

### Introduction
A protocol fast enough for real services that tolerates nodes that behave arbitrarily or maliciously.

### Quiz
**Multiple choice.** Which nodes does the protocol tolerate?
- Ones that behave arbitrarily or maliciously ✓
- Only crashed ones
- None

**Multiple choice.** What was new about it?
- It was fast enough for real services ✓
- It was secret
- It used paper

**Multiple choice.** Who wrote “Practical Byzantine Fault Tolerance”?
- Castro and Liskov ✓
- Lamport and Shostak
- Chandy and Lamport

**Multiple choice.** Which year goes with “Practical Byzantine Fault Tolerance”?
- 1999 ✓
- 1982
- 2001

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain in plain words why FLP does not make consensus useless in practice.
2. Explain why tolerating f Byzantine faults needs at least 3f + 1 nodes.
3. Walk through one round of Paxos with a failed proposer.

---

# Stage 4: Replication and Consistency
level: Connoisseur
intent: Many copies, one truth.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, database-systems

This stage covers linearizability, eventual consistency, data types that merge themselves and chain replication.

## Linearizability
- id: dy13 · type: read · creator: Maurice Herlihy and Jeannette Wing · year: 1990 · length: about 3 hours
- access: free | free online
- link: https://www.cs.columbia.edu/~wing/publications/HerlihyWing90.pdf

### Introduction
A strong consistency model: every operation appears to happen at one instant between its start and finish.

### Quiz
**Multiple choice.** When does each operation appear to happen?
- At one instant between start and finish ✓
- At random times
- Never

**Multiple choice.** What kind of model is it?
- A strong consistency model ✓
- A weak model
- A pricing model

**Multiple choice.** Who defined it?
- Herlihy and Wing ✓
- Fidge and Mattern
- Deutsch and Gosling

**Multiple choice.** Which year goes with “Linearizability”?
- 1990 ✓
- 1985
- 2011

## Eventually Consistent
- id: dy14 · type: read · creator: Werner Vogels · year: 2008 · length: about 2 hours
- access: free | free online
- link: https://www.allthingsdistributed.com/2008/12/eventually_consistent.html

### Introduction
Amazon's chief technology officer explains why large services accept temporary disagreement between copies.

### Quiz
**Multiple choice.** What do large services accept?
- Temporary disagreement between copies ✓
- Permanent data loss
- No copies

**Multiple choice.** Who wrote “Eventually Consistent”?
- Werner Vogels ✓
- Leslie Lamport
- Kyle Kingsbury

**Multiple choice.** Which company did the author lead technology for?
- Amazon ✓
- Google
- Microsoft

**Multiple choice.** Which year goes with “Eventually Consistent”?
- 2008 ✓
- 1990
- 2011

## Conflict-free replicated data types
- id: dy15 · type: read · creator: Marc Shapiro, Nuno Preguiça, Carlos Baquero and Marek Zawirski · year: 2011 · length: about 3 hours
- access: free | free online
- link: https://hal.archives-ouvertes.fr/inria-00609399v1

### Introduction
Data types designed so that copies edited separately always merge to the same result, used in collaborative apps.

### Quiz
**Multiple choice.** What happens when separately edited copies merge?
- They reach the same result ✓
- They crash
- They are deleted

**Multiple choice.** Where are they used?
- Collaborative apps ✓
- Car engines
- Nowhere

**Multiple choice.** What is the short name?
- CRDTs ✓
- APIs
- DNS

**Multiple choice.** Which year goes with “Conflict-free replicated data types”?
- 2011 ✓
- 2008
- 2004

## Chain Replication for Supporting High Throughput and Availability
- id: dy16 · type: read · creator: Robbert van Renesse and Fred Schneider · year: 2004 · length: about 2 hours
- access: free | free online
- link: https://www.usenix.org/legacy/events/osdi04/tech/full_papers/renesse/renesse_html/

### Introduction
Servers arranged in a chain: writes enter at the head, reads go to the tail, giving strong consistency simply.

### Quiz
**Multiple choice.** Where do writes enter?
- At the head ✓
- At the tail
- Anywhere

**Multiple choice.** Where do reads go?
- To the tail ✓
- To the head
- Nowhere

**Multiple choice.** What does the design give?
- Strong consistency ✓
- No consistency
- Lower security

**Multiple choice.** Who wrote “Chain Replication for Supporting High Throughput and Availability”?
- Van Renesse and Schneider ✓
- Herlihy and Wing
- Shapiro and Preguiça

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Decide whether a short history of reads and writes is linearizable.
2. Design a CRDT counter that supports increments and decrements.
3. Compare chain replication with primary-backup replication.

---

# Stage 5: Systems at Scale
level: Specialist
intent: Designs behind real services.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, cloud-computing

This stage covers spreading data with consistent hashing, a giant table store, a coordination service and a distributed log.

## Consistent hashing
- id: dy17 · type: read · creator: David Karger and colleagues, with free explainers · year: 1997 · length: about 2 hours
- access: free | free online

### Introduction
A way to spread data across servers so that adding or removing one server moves only a small share of the data.

### Quiz
**Multiple choice.** What moves when a server is added?
- Only a small share of the data ✓
- All the data
- Nothing at all ever

**Multiple choice.** What does the method spread?
- Data across servers ✓
- Butter
- Rumours

**Multiple choice.** Who introduced it?
- David Karger and colleagues ✓
- Werner Vogels
- Barbara Liskov

**Multiple choice.** Which year goes with “Consistent hashing”?
- 1997 ✓
- 2006
- 2010

## Bigtable: A Distributed Storage System for Structured Data
- id: dy18 · type: read · creator: Fay Chang and colleagues, Google · year: 2006 · length: about 3 hours
- access: free | free online
- link: https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/

### Introduction
A huge sorted table spread over thousands of machines, used for web indexing, maps and more.

### Quiz
**Multiple choice.** What is Bigtable?
- A huge sorted table spread over many machines ✓
- A dining table
- A spreadsheet app

**Multiple choice.** What was it used for?
- Web indexing and maps ✓
- Cooking
- Nothing

**Multiple choice.** Which company built it?
- Google ✓
- Amazon
- Meta

**Multiple choice.** Which year goes with “Bigtable: A Distributed Storage System for Structured Data”?
- 2006 ✓
- 2010
- 1997

## ZooKeeper: Wait-free Coordination for Internet-scale Systems
- id: dy19 · type: read · creator: Patrick Hunt and colleagues, Yahoo! · year: 2010 · length: about 3 hours
- access: free | free online
- link: https://www.usenix.org/conference/usenix-atc-10/zookeeper-wait-free-coordination-internet-scale-systems

### Introduction
A small, reliable service that other systems use for configuration, locks and leader election.

### Quiz
**Multiple choice.** What do other systems use it for?
- Locks and leader election ✓
- Video games
- Email marketing

**Multiple choice.** What kind of service is it?
- Small and reliable ✓
- Huge and unreliable
- Offline

**Multiple choice.** Which company built “ZooKeeper: Wait-free Coordination for Internet-scale Systems”?
- Yahoo! ✓
- Google
- Apple

**Multiple choice.** Which year goes with “ZooKeeper: Wait-free Coordination for Internet-scale Systems”?
- 2010 ✓
- 2006
- 2011

## Kafka: a Distributed Messaging System for Log Processing
- id: dy20 · type: read · creator: Jay Kreps, Neha Narkhede and Jun Rao, LinkedIn · year: 2011 · length: about 3 hours
- access: free | free online

### Introduction
An append-only log spread across servers that lets many systems publish and read streams of events.

### Quiz
**Multiple choice.** What kind of structure is Kafka built on?
- An append-only log ✓
- A tree of folders
- A phone book

**Multiple choice.** What do systems publish and read?
- Streams of events ✓
- Paper letters
- Nothing

**Multiple choice.** Which company built “Kafka: a Distributed Messaging System for Log Processing”?
- LinkedIn ✓
- Yahoo!
- Amazon

**Multiple choice.** Which year goes with “Kafka: a Distributed Messaging System for Log Processing”?
- 2011 ✓
- 2010
- 2008

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain how consistent hashing reduces data movement.
2. Explain how ZooKeeper can be used to elect a leader.
3. Design a system that processes events from a log exactly once, and explain the difficulty.

---

# Stage 6: Testing, Proof and Research
level: Expert
intent: Trusting what we build.
gate: Score 70% or more across this stage's quizzes.
covers: distributed-systems, software-engineering

The final stage covers breaking databases on purpose, formal methods at a cloud company, why most failures are preventable and current research.

## Jepsen
- id: dy21 · type: read · creator: Kyle Kingsbury · year: 2013 · length: about 4 hours
- access: free | free online
- link: https://jepsen.io/

### Introduction
Detailed public analyses that inject network partitions into databases and check whether they keep their promises.

### Quiz
**Multiple choice.** What does Jepsen inject?
- Network partitions ✓
- Viruses
- Adverts

**Multiple choice.** What does it check?
- Whether databases keep their promises ✓
- Their colour
- Their price

**Multiple choice.** Who created it?
- Kyle Kingsbury ✓
- Werner Vogels
- Leslie Lamport

**Multiple choice.** Which year goes with “Jepsen”?
- 2013 ✓
- 2015
- 2011

## How Amazon Web Services Uses Formal Methods
- id: dy22 · type: read · creator: Chris Newcombe and colleagues · year: 2015 · length: about 2 hours
- access: free | free online

### Introduction
Engineers wrote precise TLA+ specifications of designs and found serious bugs before any code was written.

### Quiz
**Multiple choice.** Which language did the engineers use?
- TLA+ ✓
- HTML
- COBOL

**Multiple choice.** When were the bugs found?
- Before code was written ✓
- Years after launch
- Never

**Multiple choice.** Which company is described?
- Amazon Web Services ✓
- Yahoo!
- LinkedIn

**Multiple choice.** Which year goes with “How Amazon Web Services Uses Formal Methods”?
- 2015 ✓
- 2013
- 2010

## Simple Testing Can Prevent Most Critical Failures
- id: dy23 · type: read · creator: Ding Yuan and colleagues · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://www.usenix.org/conference/osdi14/technical-sessions/presentation/yuan

### Introduction
A study of real failures in distributed systems found most came from poorly handled errors that simple tests would catch.

### Quiz
**Multiple choice.** Where did most critical failures come from?
- Poorly handled errors ✓
- Cosmic rays
- Users

**Multiple choice.** What would catch them?
- Simple tests ✓
- Nothing
- Bigger computers

**Multiple choice.** What did the study examine?
- Real failures ✓
- Only simulations
- Novels

**Multiple choice.** Which year goes with “Simple Testing Can Prevent Most Critical Failures”?
- 2014 ✓
- 2015
- 2013

## Reading current research
- id: dy24 · type: read · creator: ACM PODC proceedings and arXiv cs.DC · length: ongoing
- access: free-and-paid | preprints are free

### Introduction
Choose a question from this path and read a recent paper, noting the failure model, the guarantees and how claims were tested.

### Quiz
**Multiple choice.** What should you note in a distributed systems paper?
- Failure model, guarantees and testing ✓
- Only the title
- Nothing

**Multiple choice.** Which conference focuses on distributed computing theory?
- ACM PODC ✓
- The Oscars
- Wimbledon

**Multiple choice.** Where are preprints posted?
- arXiv cs.DC ✓
- A cookbook
- Nowhere

**Multiple choice.** Are preprints free?
- Yes ✓
- No
- Only for members

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Explain what a Jepsen analysis tests and why it matters.
2. Write a short informal specification of a lock service.
3. Summarise a recent distributed systems paper for a software engineer.

---

# Final mastery check

Finishing all six stages makes you a capable student of distributed systems. To earn the **Ascent Mastery: Distributed systems** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Build it.** Build a small replicated key-value store and test it under failures.
3. **Design review.** Review the design of a real system and name its consistency model.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why is it hard for computers to agree?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Cloud computing | Stage 5 | The Cloud computing path | Free + paid |
| Databases | Stage 4 | The Databases path | Free + paid |
| Algorithms | Stage 3 | The Algorithms path | Free + paid |

# Bridges to other subjects

- **Databases:** replication.
- **Networking:** unreliable links.
- **Cryptography:** Byzantine faults.
- **Logic:** formal proof.
- **Engineering:** reliability.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by distributed systems researchers and engineers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
