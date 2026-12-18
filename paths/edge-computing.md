---
path: Edge computing
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Edge computing

Computing close to where data is made, instead of in distant data centres: content delivery, cloudlets and fog, offloading work from phones and wearables, machine learning on small devices and across phones, edge platforms, and the security, vehicles and research at the edge. About 90 to 130 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free papers, a free white paper, a free open textbook, free documentation and a free course cover the core. You should know basic programming and how the internet works; some networking and machine learning help in later stages. A laptop and a cheap single-board computer are enough to practise.

# About edge computing

Edge computing moves computing and storage from distant cloud data centres to places near users and devices, such as phone masts, factories, cars and the devices themselves. It cuts delay, saves bandwidth and keeps data local, which matters for video, games, robots, vehicles and the Internet of Things.

This path starts with the founding vision papers, a textbook and a free course, goes back to content delivery networks, cloudlets and fog computing, studies offloading and latency, learns machine learning at the edge, uses edge platforms, and ends with vehicles, security, tiny devices and current research.

**Trivia**
- Akamai grew out of an MIT research project on spreading web traffic across many servers.
- A self-driving test car can produce several terabytes of data a day, far too much to send to the cloud.
- The Mirai botnet of 2016 was built from hacked home cameras and routers at the network edge.
- Phone keyboards learned better word suggestions with federated learning, without sending what people typed to the cloud.

### Timeline
- **1998 · Akamai** is founded to deliver web content from servers near users.
- **2009 · Mahadev Satyanarayanan and colleagues** propose cloudlets near mobile users.
- **2012 · Flavio Bonomi and colleagues at Cisco** describe fog computing.
- **2014 · ETSI** sets up a group to standardise mobile edge computing.
- **2015 · The OpenFog Consortium** is founded.
- **2016 · The first IEEE/ACM Symposium on Edge Computing** is held.
- **2016 · The Mirai botnet** hijacks hundreds of thousands of connected devices.
- **2017 · Cloudflare** launches Workers to run code in its edge data centres.
- **2017 · H. Brendan McMahan and colleagues** publish federated averaging.
- **2019 · The Linux Foundation** launches LF Edge.

# What you will be able to do

At the end of this path you will understand edge computing the way a strong university course expects. You will be able to:

- **Explain the edge:** why latency, bandwidth, privacy and autonomy push computing outward.
- **Compare architectures:** content delivery, cloudlets, fog and multi-access edge computing.
- **Design offloading:** decide what to run on a device, at the edge or in the cloud.
- **Run AI at the edge:** small models, split inference and federated learning.
- **Operate securely:** edge platforms, device security and failure.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Engineers and researchers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Why compute at the edge.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, cloud-computing

Begin with two founding vision papers, a textbook on fog and edge computing and a free course on machine learning for small devices.

## The Emergence of Edge Computing
- id: kxi1 · type: read · creator: Mahadev Satyanarayanan · year: 2017 · length: about 1 hour
- access: free | free online
- link: https://www.andrew.cmu.edu/course/15-440/assets/READINGS/satya-edge2016.pdf

### Introduction
A short, clear article on why computing is moving towards the edge, from latency and bandwidth to privacy and resilience.

### Quiz
**Multiple choice.** Which benefit of edge computing comes from being physically close to users?
- Lower latency ✓
- Cheaper keyboards
- Brighter screens

**Multiple choice.** Which magazine published Satyanarayanan's article?
- IEEE Computer ✓
- Vogue
- Nature Genetics

**Multiple choice.** Which concern besides bandwidth does Satyanarayanan raise?
- Privacy ✓
- Fashion
- Weather

**Multiple choice.** Which year goes with “The Emergence of Edge Computing”?
- 2017 ✓
- 2009
- 2012

## Edge Computing: Vision and Challenges
- id: kxi2 · type: read · creator: Weisong Shi, Jie Cao, Quan Zhang, Youhuizi Li and Lanyu Xu · year: 2016 · length: about 2 hours
- access: free | free online

### Introduction
A widely cited paper defining edge computing and laying out its uses, such as smart homes and cities, and its open problems.

### Quiz
**Multiple choice.** Which application of edge computing do Shi and colleagues describe?
- Smart homes and cities ✓
- Medieval castles
- Opera houses

**Multiple choice.** Who led “Edge Computing: Vision and Challenges”?
- Weisong Shi ✓
- Mahadev Satyanarayanan
- Rajkumar Buyya

**Multiple choice.** Which journal published Shi and colleagues' paper?
- IEEE Internet of Things Journal ✓
- The Lancet
- Vogue

**Multiple choice.** Which year goes with Shi and colleagues' vision paper?
- 2016 ✓
- 2017
- 2012

## Fog and Edge Computing: Principles and Paradigms
- id: kxi3 · type: read · creator: Rajkumar Buyya and Satish Narayana Srirama (editors) · year: 2019 · length: about 30 hours
- access: paid | buy, or borrow from a library

### Introduction
A textbook of chapters by researchers on fog and edge architectures, management, applications and simulation.

### Quiz
**Multiple choice.** What kind of book is Buyya and Srirama's “Fog and Edge Computing”?
- A textbook of chapters ✓
- A novel
- A dictionary

**Multiple choice.** Which topic does Buyya and Srirama's book cover besides architectures?
- Simulation ✓
- Poetry
- Cooking

**Multiple choice.** Who edited the book with Rajkumar Buyya?
- Satish Narayana Srirama ✓
- Weisong Shi
- Brendan McMahan

**Multiple choice.** Which year goes with “Fog and Edge Computing”?
- 2019 ✓
- 2016
- 2012

## Introduction to Embedded Machine Learning
- id: kxi4 · type: course · creator: Shawn Hymel, Edge Impulse on Coursera · length: about 15 hours
- access: free-and-paid | free to audit
- link: https://www.coursera.org/learn/introduction-to-embedded-machine-learning

### Introduction
A hands-on course on training small machine learning models and running them on microcontrollers.

### Quiz
**Multiple choice.** On which kind of chips does the Edge Impulse course run models?
- Microcontrollers ✓
- Supercomputers
- Cloud servers only

**Multiple choice.** Which company made the embedded machine learning course?
- Edge Impulse ✓
- Akamai
- Cisco

**Multiple choice.** Who teaches the Edge Impulse course?
- Shawn Hymel ✓
- Weisong Shi
- Zack Bloom

**Multiple choice.** Can you audit the embedded machine learning course for free?
- Yes ✓
- No
- Only in Sweden

---

# Stage 2: Origins
level: Explorer
intent: Content delivery, cloudlets and fog.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, distributed-systems

This stage covers content delivery networks, cloudlets, fog computing and the white paper that brought edge computing into mobile networks.

## Globally distributed content delivery
- id: kxi5 · type: read · creator: John Dilley, Bruce Maggs and colleagues (Akamai) · year: 2002 · length: about 2 hours
- access: free | free online

### Introduction
Akamai's engineers explain how thousands of servers near users deliver web content faster and more reliably.

### Quiz
**Multiple choice.** Where are Akamai's content servers placed?
- Near users ✓
- Only in one city
- On the Moon

**Multiple choice.** Which company's network do Dilley and Maggs describe?
- Akamai ✓
- Cisco
- Cloudflare

**Multiple choice.** What do the servers deliver faster?
- Web content ✓
- Parcels
- Electricity

**Multiple choice.** Which year goes with “Globally distributed content delivery”?
- 2002 ✓
- 1998
- 2009

## The Case for VM-Based Cloudlets in Mobile Computing
- id: kxi6 · type: read · creator: Mahadev Satyanarayanan, Paramvir Bahl, Ramón Cáceres and Nigel Davies · year: 2009 · length: about 2 hours
- access: free | free online
- link: https://elijah.cs.cmu.edu/DOCS/satya-ieeepvc-cloudlets-2009.pdf

### Introduction
Small nearby data centres, called cloudlets, run virtual machines for phones so heavy tasks avoid the delay of the distant cloud.

### Quiz
**Multiple choice.** What do Satyanarayanan and colleagues call small nearby data centres?
- Cloudlets ✓
- Raindrops
- Microclouds

**Multiple choice.** What do cloudlets run for phones?
- Virtual machines ✓
- Phone calls only
- Music players

**Multiple choice.** What do cloudlets help heavy tasks avoid?
- The delay of the distant cloud ✓
- Electricity
- Users

**Multiple choice.** Which year goes with the cloudlets paper?
- 2009 ✓
- 2017
- 2002

## Fog computing and its role in the Internet of Things
- id: kxi7 · type: read · creator: Flavio Bonomi, Rodolfo Milito, Jiang Zhu and Sateesh Addepalli (Cisco) · year: 2012 · length: about 1 hour
- access: free-and-paid | free copies online

### Introduction
Cisco researchers describe fog computing: a layer of computing between devices and the cloud for the Internet of Things.

### Quiz
**Multiple choice.** Where does fog computing sit, by Bonomi and colleagues?
- Between devices and the cloud ✓
- Inside the Moon
- Only in the cloud

**Multiple choice.** Which company were Bonomi and colleagues at?
- Cisco ✓
- Akamai
- Google

**Multiple choice.** Which kind of system is fog computing meant to serve?
- The Internet of Things ✓
- Printing presses
- Postal services

**Multiple choice.** Which year goes with the fog computing paper?
- 2012 ✓
- 2009
- 2016

## Mobile Edge Computing: A key technology towards 5G
- id: kxi8 · type: read · creator: ETSI (Yun Chao Hu and colleagues) · year: 2015 · length: about 1 hour
- access: free | free online
- link: https://www.etsi.org/images/files/ETSIWhitePapers/etsi_wp11_mec_a_key_technology_towards_5g.pdf

### Introduction
A white paper proposing computing inside mobile networks at the base station, close to subscribers, as part of 5G.

### Quiz
**Multiple choice.** Which standards body published the mobile edge computing white paper?
- ETSI ✓
- FIFA
- UNESCO

**Multiple choice.** Where does the white paper place computing?
- Inside mobile networks near base stations ✓
- On paper
- In satellites only

**Multiple choice.** Which generation of mobile networks does the white paper look towards?
- 5G ✓
- 2G
- 1G

**Multiple choice.** Which year goes with ETSI's mobile edge computing white paper?
- 2015 ✓
- 2012
- 2019

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Trace a web request with your browser's developer tools and find the server that answered.
2. Draw the device, edge and cloud layers for a smart building.
3. Compare cloudlets, fog and mobile edge computing in a table.

---

# Stage 3: Offloading and Latency
level: Reader
intent: What runs where.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, mobile-computing

This stage covers moving code off phones, wearable assistants that need fast answers, a survey of mobile edge computing and splitting neural networks across devices.

## MAUI: Making Smartphones Last Longer with Code Offload
- id: kxi9 · type: read · creator: Eduardo Cuervo and colleagues · year: 2010 · length: about 2 hours
- access: free | free online

### Introduction
MAUI decides at run time which parts of a phone app to run on a server, saving battery and speeding up heavy tasks.

### Quiz
**Multiple choice.** What does MAUI mainly try to save on phones?
- Battery ✓
- Photos
- Contacts

**Multiple choice.** When does MAUI decide what to offload?
- At run time ✓
- Once a year
- Never

**Multiple choice.** What does MAUI move off the phone?
- Parts of an app's code ✓
- The screen
- The SIM card

**Multiple choice.** Which year goes with the MAUI paper?
- 2010 ✓
- 2014
- 2007

## Towards wearable cognitive assistance
- id: kxi10 · type: read · creator: Kiryong Ha and colleagues · year: 2014 · length: about 2 hours
- access: free | free online
- link: https://elijah.cs.cmu.edu/DOCS/ha-mobisys2014.pdf

### Introduction
The Gabriel system used smart glasses and a nearby cloudlet to give step-by-step help in real time.

### Quiz
**Multiple choice.** What is the wearable assistance system called in Ha and colleagues' paper?
- Gabriel ✓
- Michael
- Raphael

**Multiple choice.** Which wearable device did Gabriel use?
- Smart glasses ✓
- A wristwatch
- A ring

**Multiple choice.** Why does Gabriel need a nearby cloudlet?
- To answer in real time ✓
- To store photos for years
- To charge batteries

**Multiple choice.** Which year goes with the wearable cognitive assistance paper?
- 2014 ✓
- 2010
- 2017

## A Survey on Mobile Edge Computing: The Communication Perspective
- id: kxi11 · type: read · creator: Yuyi Mao, Changsheng You, Jun Zhang, Kaibin Huang and Khaled Letaief · year: 2017 · length: about 6 hours
- access: free | free online
- link: https://arxiv.org/abs/1701.01090

### Introduction
A survey that treats offloading as a joint problem of radio communication and computing resources.

### Quiz
**Multiple choice.** From which perspective do Mao and colleagues survey mobile edge computing?
- Communication ✓
- Fashion
- History

**Multiple choice.** What two kinds of resources does the survey treat jointly?
- Radio communication and computing ✓
- Food and water
- Land and sea

**Multiple choice.** Which journal type published the survey?
- A surveys and tutorials journal ✓
- A cookbook series
- A comic

**Multiple choice.** Which year goes with Mao and colleagues' survey?
- 2017 ✓
- 2014
- 2019

## Neurosurgeon: Collaborative Intelligence Between the Cloud and Mobile Edge
- id: kxi12 · type: read · creator: Yiping Kang and colleagues · year: 2017 · length: about 2 hours
- access: free | free online

### Introduction
Neurosurgeon splits a neural network between a phone and the cloud at the best layer, cutting delay and energy use.

### Quiz
**Multiple choice.** What does Neurosurgeon split between a phone and the cloud?
- A neural network ✓
- A phone call
- A video file only

**Multiple choice.** At what granularity does Neurosurgeon split the work?
- At a layer ✓
- At a pixel
- At a sentence

**Multiple choice.** What does the split reduce?
- Delay and energy use ✓
- Screen size
- Accuracy to zero

**Multiple choice.** Which year goes with the Neurosurgeon paper?
- 2017 ✓
- 2010
- 2021

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Measure the round-trip time from your phone to a nearby and a distant server.
2. Decide which parts of a translation app should run on the phone, the edge and the cloud.
3. Estimate the energy cost of sending a photo versus processing it locally.

---

# Stage 4: AI at the Edge
level: Connoisseur
intent: Small models and shared learning.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, machine-learning

This stage covers federated learning, small neural networks for phones, a review of edge intelligence and a free open textbook on machine learning systems.

## Communication-Efficient Learning of Deep Networks from Decentralized Data
- id: kxi13 · type: read · creator: H. Brendan McMahan and colleagues (Google) · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1602.05629

### Introduction
Federated averaging trains a shared model across many phones by sending model updates, not users' raw data.

### Quiz
**Multiple choice.** What do phones send in federated averaging?
- Model updates ✓
- Users' raw data
- Photos

**Multiple choice.** What is McMahan and colleagues' algorithm called?
- Federated averaging ✓
- Quicksort
- PageRank

**Multiple choice.** Which company were McMahan and colleagues at?
- Google ✓
- Cisco
- Akamai

**Multiple choice.** Which year goes with the federated averaging paper?
- 2017 ✓
- 2014
- 2019

## MobileNets: Efficient Convolutional Neural Networks for Mobile Vision Applications
- id: kxi14 · type: read · creator: Andrew Howard and colleagues (Google) · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1704.04861

### Introduction
MobileNets use depthwise separable convolutions to make image models small and fast enough for phones.

### Quiz
**Multiple choice.** Which kind of convolution makes MobileNets small?
- Depthwise separable convolutions ✓
- Giant convolutions
- No convolutions

**Multiple choice.** Which devices are MobileNets designed for?
- Phones ✓
- Supercomputers
- Typewriters

**Multiple choice.** Which task are MobileNets mainly for?
- Vision ✓
- Speech only
- Translation only

**Multiple choice.** Which year goes with the MobileNets paper?
- 2017 ✓
- 2012
- 2021

## Edge Intelligence: Paving the Last Mile of Artificial Intelligence With Edge Computing
- id: kxi15 · type: read · creator: Zhi Zhou, Xu Chen, En Li, Liekang Zeng, Ke Luo and Junshan Zhang · year: 2019 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/1905.10083

### Introduction
A review of how AI models are trained and run at the edge, written by researchers in China and the United States.

### Quiz
**Multiple choice.** What does Zhou and colleagues' review call AI at the edge?
- Edge intelligence ✓
- Cloud magic
- Desk learning

**Multiple choice.** What “mile” does the paper's title mention?
- The last mile ✓
- The first mile
- A golden mile

**Multiple choice.** Which two stages of AI does the review cover at the edge?
- Training and running models ✓
- Buying and selling
- Painting and framing

**Multiple choice.** Which year goes with the edge intelligence review?
- 2019 ✓
- 2016
- 2022

## Machine Learning Systems
- id: kxi16 · type: read · creator: Vijay Janapa Reddi and contributors (Harvard) · length: about 40 hours
- access: free | free online
- link: https://mlsysbook.ai/index.html

### Introduction
A free open textbook on building machine learning systems, with chapters on efficient models and on-device learning.

### Quiz
**Multiple choice.** Who leads the open “Machine Learning Systems” textbook?
- Vijay Janapa Reddi ✓
- Andrew Howard
- Weisong Shi

**Multiple choice.** Which university is the open “Machine Learning Systems” book linked to?
- Harvard ✓
- Oxford
- Kyoto

**Multiple choice.** Which topic has chapters in Reddi's open textbook?
- On-device learning ✓
- Medieval poetry
- Sports betting

**Multiple choice.** Is Reddi's “Machine Learning Systems” textbook free?
- Yes ✓
- No
- Only in print

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Shrink an image model and compare its speed on a laptop and a small board.
2. Simulate federated averaging across ten clients with uneven data.
3. Explain why sending model updates can still leak private information.

---

# Stage 5: Platforms and Operations
level: Specialist
intent: Running code at the edge.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, internet-of-things

This stage covers running code in lightweight isolates, a reference architecture for fog computing, Kubernetes at the edge and computing inside self-driving cars.

## Cloud Computing without Containers
- id: kxi17 · type: read · creator: Zack Bloom (Cloudflare) · year: 2018 · length: about 30 minutes
- access: free | free online
- link: https://blog.cloudflare.com/cloud-computing-without-containers/

### Introduction
A blog post explaining how running code in lightweight isolates, instead of containers, makes edge functions start almost instantly.

### Quiz
**Multiple choice.** What does Bloom's post use instead of containers?
- Lightweight isolates ✓
- Shipping crates
- Virtual tape

**Multiple choice.** What advantage do isolates give edge functions?
- Almost instant start-up ✓
- Bigger screens
- Lower taxes

**Multiple choice.** Which company published “Cloud Computing without Containers”?
- Cloudflare ✓
- Cisco
- Akamai

**Multiple choice.** Which year goes with Bloom's post?
- 2018 ✓
- 2015
- 2021

## OpenFog Reference Architecture for Fog Computing
- id: kxi18 · type: read · creator: OpenFog Consortium · year: 2017 · length: about 5 hours
- access: free | free online
- link: https://www.digitaltwinconsortium.org/pdf/OpenFog_Reference_Architecture_2_09_17.pdf

### Introduction
A reference architecture organised around eight pillars, including security, scalability, autonomy and hierarchy.

### Quiz
**Multiple choice.** How many pillars organise the OpenFog reference architecture?
- Eight ✓
- Two
- Twenty

**Multiple choice.** Which pillar of OpenFog concerns keeping working without the cloud?
- Autonomy ✓
- Fashion
- Advertising

**Multiple choice.** Which body wrote the reference architecture?
- The OpenFog Consortium ✓
- The Olympic Committee
- ETSI only

**Multiple choice.** Which year goes with the OpenFog reference architecture?
- 2017 ✓
- 2012
- 2019

## KubeEdge documentation
- id: kxi19 · type: read · creator: KubeEdge project (Cloud Native Computing Foundation) · length: about 6 hours
- access: free | free online
- link: https://kubeedge.io/docs/

### Introduction
Guides to KubeEdge, an open-source system that extends Kubernetes to manage applications and devices at the edge.

### Quiz
**Multiple choice.** Which container system does KubeEdge extend to the edge?
- Kubernetes ✓
- Excel
- Photoshop

**Multiple choice.** Which foundation hosts KubeEdge?
- The Cloud Native Computing Foundation ✓
- The Nobel Foundation
- The Gates Foundation

**Multiple choice.** What does KubeEdge manage at the edge besides applications?
- Devices ✓
- Restaurants
- Bank accounts

**Multiple choice.** Is KubeEdge open source?
- Yes ✓
- No
- Only for governments

## Creating Autonomous Vehicle Systems
- id: kxi20 · type: read · creator: Shaoshan Liu, Liyun Li, Jie Tang, Shuang Wu and Jean-Luc Gaudiot · year: 2017 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
An overview of the computing inside self-driving vehicles, from sensing and planning to the on-board edge computer and the cloud.

### Quiz
**Multiple choice.** Which vehicles do Liu and colleagues describe the computing of?
- Self-driving vehicles ✓
- Bicycles
- Hot-air balloons

**Multiple choice.** Where does much of a self-driving car's computing happen, by Liu and colleagues?
- On board the vehicle ✓
- In a library
- On paper

**Multiple choice.** Which task do Liu and colleagues cover besides sensing?
- Planning ✓
- Painting
- Singing

**Multiple choice.** Which year goes with “Creating Autonomous Vehicle Systems”?
- 2017 ✓
- 2010
- 2022

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Deploy a small function to a free edge platform and measure its response time worldwide.
2. Run a tiny Kubernetes cluster on two small boards.
3. List which car functions must run on board and which can use the cloud.

---

# Stage 6: Security and Frontiers
level: Expert
intent: Risks, tiny devices and research.
gate: Score 70% or more across this stage's quizzes.
covers: edge-computing, embedded-systems

The final stage covers a botnet built from edge devices, machine learning on microcontrollers, a survey of edge security and current research.

## Understanding the Mirai Botnet
- id: kxi21 · type: read · creator: Manos Antonakakis and colleagues · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis

### Introduction
Mirai took over hundreds of thousands of cameras and routers with default passwords and used them in huge attacks.

### Quiz
**Multiple choice.** How did Mirai mostly break into devices?
- With default passwords ✓
- By stealing them
- Through the post

**Multiple choice.** Which devices did Mirai take over?
- Cameras and routers ✓
- Washing machines only
- Aircraft

**Multiple choice.** Roughly how many devices did Mirai control at its peak?
- Hundreds of thousands ✓
- A dozen
- Ten billion

**Multiple choice.** Which year goes with “Understanding the Mirai Botnet”?
- 2017 ✓
- 2016
- 2012

## TensorFlow Lite Micro: Embedded Machine Learning on TinyML Systems
- id: kxi22 · type: read · creator: Robert David and colleagues · year: 2021 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/2010.08678

### Introduction
A framework for running neural networks on microcontrollers with only kilobytes of memory and no operating system.

### Quiz
**Multiple choice.** How much memory do TensorFlow Lite Micro's target devices have?
- Kilobytes ✓
- Terabytes
- Petabytes

**Multiple choice.** Which kind of chip does TensorFlow Lite Micro run on?
- Microcontrollers ✓
- Graphics cards only
- Mainframes

**Multiple choice.** What do the target devices often lack?
- An operating system ✓
- Electricity
- Wires

**Multiple choice.** Which year goes with the TensorFlow Lite Micro paper?
- 2021 ✓
- 2017
- 2014

## Mobile Edge Computing: A Survey
- id: kxi23 · type: read · creator: Nasir Abbas, Yan Zhang, Amir Taherkordi and Tor Skeie · year: 2018 · length: about 4 hours
- access: free-and-paid | free copies online

### Introduction
A survey of mobile edge computing's architecture, uses and challenges, with attention to security and privacy.

### Quiz
**Multiple choice.** Which concerns does Abbas and colleagues' survey give special attention?
- Security and privacy ✓
- Fashion and style
- Food and drink

**Multiple choice.** Who led “Mobile Edge Computing: A Survey”?
- Nasir Abbas ✓
- Yuyi Mao
- Zack Bloom

**Multiple choice.** What does the survey cover besides challenges?
- Architecture and uses ✓
- Recipes
- Sports

**Multiple choice.** Which year goes with Abbas and colleagues' survey?
- 2018 ✓
- 2015
- 2021

## Reading current research
- id: kxi24 · type: read · creator: IEEE/ACM Symposium on Edge Computing (SEC) and the *IEEE Internet of Things Journal* · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path, such as offloading or edge AI, and read a recent paper, noting its setup and measurements.

### Quiz
**Multiple choice.** Which symposium is devoted to edge computing research?
- The Symposium on Edge Computing (SEC) ✓
- The Oscars
- Wimbledon

**Multiple choice.** Which journal covers much edge and IoT research?
- *IEEE Internet of Things Journal* ✓
- *Vogue*
- *The Lancet*

**Multiple choice.** What should you note in an edge computing paper?
- Its setup and measurements ✓
- Only the title
- The font

**Multiple choice.** Do many edge computing papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Audit a home router or camera for default passwords and open ports, on your own device only.
2. Run a keyword-spotting model on a microcontroller board.
3. Summarise a recent edge computing paper for a network engineer.

---

# Final mastery check

Finishing all six stages makes you a capable student of edge computing. To earn the **Ascent Mastery: Edge computing** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Measurement lab.** Measure latency, bandwidth and energy for the same task on device, edge and cloud.
3. **Build project.** Build a small edge application, such as a camera that detects objects locally, and report its performance.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “Why not just do everything in the cloud?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Cloud computing | Stage 1 | The Cloud computing path | Free + paid |
| Embedded systems | Stage 6 | The Embedded systems path | Free + paid |
| Distributed systems | Stage 2 | The Distributed systems path | Free + paid |

# Bridges to other subjects

- **Telecommunications:** 5G networks.
- **Transport:** connected vehicles.
- **Manufacturing:** smart factories.
- **Health care:** wearable monitors.
- **Agriculture:** sensors in the field.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by engineers and researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
