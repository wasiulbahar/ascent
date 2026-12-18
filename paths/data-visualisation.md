---
path: Data Visualisation
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Data Visualisation

How to turn data into clear, honest pictures: perception and design principles, colour, tools from spreadsheets to code, maps and the history of great charts, uncertainty, accessibility and honesty, and building a portfolio. About 120 to 150 hours over five to six months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free books, tools, galleries and weekly practice datasets cover the core. You need basic spreadsheet skills; coding is optional but taught. Make a chart at every stage: visualisation is learned by doing and redoing.

# About data visualisation

Data visualisation is the craft of showing data as graphics so people can see patterns, compare values and understand uncertainty. Good charts inform decisions; bad ones mislead.

This path begins with inspiring examples and interactive tools, teaches how people perceive graphics and how to use colour, builds skills in code and no-code tools, studies maps and the history of great charts, covers uncertainty, accessibility and honesty, and ends with practice, data journalism and research.

**Trivia**
- William Playfair invented the line and bar chart in 1786 and the pie chart in 1801.
- Charles Minard's 1869 chart of Napoleon's Russian campaign shows six kinds of data in one image.
- Florence Nightingale became the first woman elected to the Royal Statistical Society in 1858, partly for her diagrams of army deaths.
- For the 1900 Paris Exposition, W. E. B. Du Bois and his students hand-drew striking charts of Black life in the United States.

### Timeline
- **1786 · William Playfair** publishes the first line and bar charts.
- **1854 · John Snow** maps cholera deaths in London.
- **1858 · Florence Nightingale** publishes her rose diagrams.
- **1869 · Charles Minard** charts Napoleon's march on Moscow.
- **1900 · W. E. B. Du Bois** shows data portraits at the Paris Exposition.
- **1977 · John Tukey** publishes *Exploratory Data Analysis*.
- **1983 · Edward Tufte** publishes *The Visual Display of Quantitative Information*.
- **1984 · Cleveland and McGill** rank how accurately people read graphical forms.
- **2006 · Hans Rosling** popularises animated bubble charts.
- **2011 · D3.js** is released for interactive web graphics.

# What you will be able to do

At the end of this path you will make charts the way a skilled data journalist or analyst does. You will be able to:

- **Choose forms:** match chart types to questions, using what we know about perception.
- **Design clearly:** colour, labels, annotation and layout that guide the eye.
- **Build charts:** in a no-code tool and in R, Python or JavaScript.
- **Show uncertainty and maps:** honestly, including the tricks maps can play.
- **Make charts accessible and honest:** for every reader, without misleading.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Data journalists, designers and statisticians from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Seeing data.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, data-science

Begin with inspiring examples and tools you can play with: a visual book, a free practical introduction, animated world data, and charts you can explore.

## Information is Beautiful
- id: dv1 · type: read · creator: David McCandless · year: 2009 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
A book of colourful visualisations on everything from diets to debts, showing how design can make data engaging.

### Quiz
**Multiple choice.** What does the book show?
- Engaging visualisations ✓
- Only text
- Recipes

**Multiple choice.** What can design make data?
- Engaging ✓
- Boring
- Secret

**Multiple choice.** Who made it?
- David McCandless ✓
- Edward Tufte
- Kieran Healy

**Multiple choice.** When was it published?
- 2009 ✓
- 1983
- 1786

## Data Visualization: A Practical Introduction
- id: dv2 · type: read · creator: Kieran Healy · year: 2018 · length: about 20 hours
- access: free | free online
- link: https://socviz.co/

### Introduction
A free book teaching good principles and hands-on chart making in R with ggplot2, using real social science data.

### Quiz
**Multiple choice.** Which tool does the book use?
- R with ggplot2 ✓
- Paint
- A typewriter

**Multiple choice.** What data does it use?
- Real social science data ✓
- Made-up numbers only
- None

**Multiple choice.** Who wrote it?
- Kieran Healy ✓
- Hadley Wickham
- Alberto Cairo

**Multiple choice.** Is it free online?
- Yes ✓
- No
- Only in print

## Gapminder Tools
- id: dv3 · type: course · creator: Gapminder Foundation · length: about 2 hours
- access: free | free online
- link: https://www.gapminder.org/tools/

### Introduction
Animated bubble charts of health and wealth across countries over time, the tool behind Hans Rosling's famous talks.

### Quiz
**Multiple choice.** What kind of chart does Gapminder animate?
- Bubble charts ✓
- Pie charts only
- Tables

**Multiple choice.** What does it show?
- Health and wealth across countries ✓
- Football scores
- Weather

**Multiple choice.** Whose talks used it?
- Hans Rosling's ✓
- Edward Tufte's
- Nobody's

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for teachers

## Our World in Data charts
- id: dv4 · type: read · creator: Our World in Data · length: about 2 hours
- access: free | free online
- link: https://ourworldindata.org/charts

### Introduction
Thousands of interactive charts and maps on global problems, each with sources and downloadable data.

### Quiz
**Multiple choice.** What does each chart come with?
- Sources and downloadable data ✓
- Nothing
- Adverts only

**Multiple choice.** What topics do they cover?
- Global problems ✓
- Only sport
- Only fashion

**Multiple choice.** Who publishes them?
- Our World in Data ✓
- A tabloid
- A bank

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for researchers

---

# Stage 2: Perception and Principles
level: Explorer
intent: How eyes read charts.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, cognitive-psychology

This stage covers the classic book on graphical excellence, research on perception, colour, and a framework for visualisation design.

## The Visual Display of Quantitative Information
- id: dv5 · type: read · creator: Edward Tufte · year: 1983 · length: about 8 hours
- access: paid | buy, or borrow from a library

### Introduction
A classic on graphical excellence and integrity, introducing the “data-ink ratio” and warning against chartjunk.

### Quiz
**Multiple choice.** What does Tufte warn against?
- Chartjunk ✓
- Data
- Labels

**Multiple choice.** Which ratio did he introduce?
- The data-ink ratio ✓
- The golden ratio
- The price ratio

**Multiple choice.** Who wrote the book?
- Edward Tufte ✓
- David McCandless
- Tamara Munzner

**Multiple choice.** When was “The Visual Display of Quantitative Information” published?
- 1983 ✓
- 2009
- 1900

## Graphical Perception
- id: dv6 · type: read · creator: William Cleveland and Robert McGill · year: 1984 · length: about 2 hours
- access: free | free online

### Introduction
Experiments showing people judge positions along a common scale most accurately, and angles and areas less well.

### Quiz
**Multiple choice.** What do people judge most accurately?
- Positions along a common scale ✓
- Angles
- Areas

**Multiple choice.** Which chart relies on angles?
- Pie charts ✓
- Bar charts
- Dot plots

**Multiple choice.** Who did the experiments?
- Cleveland and McGill ✓
- Tufte and Cairo
- Healy and Wickham

**Multiple choice.** When was “Graphical Perception” published?
- 1984 ✓
- 1983
- 2018

## ColorBrewer and viridis
- id: dv7 · type: read · creator: Cynthia Brewer's ColorBrewer and the viridis palettes · length: about 2 hours
- access: free | free online
- link: https://colorbrewer2.org/

### Introduction
Choose sequential, diverging or categorical colour schemes that suit the data, print well and work for colour-blind readers.

### Quiz
**Multiple choice.** Which scheme suits data with a midpoint?
- Diverging ✓
- Sequential
- Random

**Multiple choice.** Who should colour schemes also work for?
- Colour-blind readers ✓
- Nobody
- Only designers

**Multiple choice.** Who created ColorBrewer?
- Cynthia Brewer ✓
- John Snow
- Edward Tufte

**Multiple choice.** Are these tools free?
- Yes ✓
- No
- Only for companies

## Visualization Analysis and Design
- id: dv8 · type: read · creator: Tamara Munzner · year: 2014 · length: about 20 hours
- access: free-and-paid | lecture videos free

### Introduction
A framework for designing visualisations: what data, why the user needs it, and how to encode it visually.

### Quiz
**Multiple choice.** Which three questions frame the book?
- What, why and how ✓
- Who, when and where
- None

**Multiple choice.** What does “how” refer to?
- Visual encoding ✓
- Price
- Fonts only

**Multiple choice.** Who wrote “Visualization Analysis and Design”?
- Tamara Munzner ✓
- Kieran Healy
- Jonathan Schwabish

**Multiple choice.** Are the lecture videos free?
- Yes ✓
- No
- Only for students

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Redraw a pie chart as a bar chart and compare which is easier to read.
2. Fix a chart's colours so it works for colour-blind readers.
3. Remove chartjunk from a busy chart without losing information.

---

# Stage 3: Tools
level: Reader
intent: Making charts for real.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, programming-languages

This stage builds skills in four tools: R's ggplot2, Python's plotting libraries, web graphics with D3, and no-code charts with Datawrapper.

## ggplot2: Elegant Graphics for Data Analysis
- id: dv9 · type: read · creator: Hadley Wickham, Danielle Navarro and Thomas Lin Pedersen · year: 2009 · length: about 20 hours
- access: free | free online
- link: https://ggplot2-book.org/

### Introduction
The book on ggplot2's grammar of graphics: map data to aesthetics, add layers, scales and facets.

### Quiz
**Multiple choice.** Which idea does ggplot2 implement?
- A grammar of graphics ✓
- A music grammar
- Nothing

**Multiple choice.** What are facets?
- Small multiple panels ✓
- Colours
- Fonts

**Multiple choice.** Who created ggplot2?
- Hadley Wickham ✓
- Mike Bostock
- Edward Tufte

**Multiple choice.** Is the third edition free online?
- Yes ✓
- No
- Only in print

## Python Graph Gallery
- id: dv10 · type: read · creator: The Python Graph Gallery · length: about 8 hours
- access: free | free online
- link: https://python-graph-gallery.com/

### Introduction
Hundreds of chart examples with code in Matplotlib, Seaborn and Plotly, organised by chart type.

### Quiz
**Multiple choice.** How is the gallery organised?
- By chart type ✓
- By colour
- Randomly

**Multiple choice.** Which library does it use?
- Matplotlib ✓
- Excel only
- None

**Multiple choice.** What comes with each example?
- Code ✓
- A song
- Nothing

**Multiple choice.** Is “Python Graph Gallery” free?
- Yes ✓
- No
- Only for programmers

## D3.js and Observable
- id: dv11 · type: course · creator: Mike Bostock and the Observable community · year: 2011 · length: about 15 hours
- access: free | free online
- link: https://observablehq.com/@d3/learn-d3

### Introduction
D3 binds data to web page elements to build custom, interactive graphics; Observable notebooks let you learn by editing examples.

### Quiz
**Multiple choice.** What does D3 bind data to?
- Web page elements ✓
- Paper
- Spreadsheets only

**Multiple choice.** What kind of graphics does D3 make?
- Custom and interactive ✓
- Only static images
- None

**Multiple choice.** Who created D3?
- Mike Bostock ✓
- Hadley Wickham
- David McCandless

**Multiple choice.** Is “D3.js and Observable” free?
- Yes ✓
- No
- Only for companies

## Datawrapper Academy
- id: dv12 · type: read · creator: Datawrapper · length: about 4 hours
- access: free | free online
- link: https://www.datawrapper.de/docs/

### Introduction
Guides and a free no-code tool used by newsrooms to make clear, accessible charts and maps quickly.

### Quiz
**Multiple choice.** Who widely uses Datawrapper?
- Newsrooms ✓
- Nobody
- Only gamers

**Multiple choice.** Do you need to code?
- No ✓
- Yes, a lot
- Only in C

**Multiple choice.** What can you make?
- Charts and maps ✓
- Only text
- Videos

**Multiple choice.** Is the academy free?
- Yes ✓
- No
- Only for journalists

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Make the same chart in a no-code tool and in code, and compare.
2. Build a small interactive chart and explain what interactivity adds.
3. Recreate a chart you admire from a newspaper.

---

# Stage 4: Maps and Great Charts of History
level: Connoisseur
intent: Learning from classics.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, cartography

This stage studies famous historical graphics and how maps can mislead.

## Snow's cholera map and Minard's march
- id: dv13 · type: read · creator: Free reproductions and analyses · year: 1854–1869 · length: about 2 hours
- access: free | free online

### Introduction
Snow mapped deaths around a water pump; Minard showed the shrinking of Napoleon's army, its route, temperatures and dates in one image.

### Quiz
**Multiple choice.** What did Snow's map show deaths clustered around?
- A water pump ✓
- A school
- A church

**Multiple choice.** What did Minard's chart show?
- Napoleon's army shrinking ✓
- Train timetables
- Stock prices

**Multiple choice.** How many kinds of data does Minard's chart combine?
- Six ✓
- One
- Twenty

**Multiple choice.** Are reproductions free?
- Yes ✓
- No
- Only in museums

## How to Lie with Maps
- id: dv14 · type: read · creator: Mark Monmonier · year: 1991 · length: about 6 hours
- access: paid | buy, or borrow from a library

### Introduction
How projections, scales, colours and boundaries can distort maps, by accident or on purpose.

### Quiz
**Multiple choice.** What can distort maps?
- Projections and colours ✓
- Nothing
- Only printers

**Multiple choice.** Can map distortion be deliberate?
- Yes ✓
- No
- Never

**Multiple choice.** Who wrote “How to Lie with Maps”?
- Mark Monmonier ✓
- Edward Tufte
- Alberto Cairo

**Multiple choice.** When was it first published?
- 1991 ✓
- 1869
- 2016

## Nightingale's rose diagrams
- id: dv15 · type: read · creator: Free reproductions and the Royal Statistical Society · year: 1858 · length: about 1 hour
- access: free | free online
- link: https://www.york.ac.uk/depts/maths/histstat/small.htm

### Introduction
Nightingale's diagrams showed most soldiers in the Crimean War died from preventable disease, not wounds, persuading officials to act.

### Quiz
**Multiple choice.** What did most soldiers die from?
- Preventable disease ✓
- Wounds only
- Old age

**Multiple choice.** Which war did the diagrams cover?
- The Crimean War ✓
- The First World War
- The Cold War

**Multiple choice.** What did the diagrams persuade officials to do?
- Act on sanitation ✓
- Nothing
- Start a war

**Multiple choice.** Is “Nightingale's rose diagrams” free?
- Yes ✓
- No
- Only for historians

## W. E. B. Du Bois's data portraits
- id: dv16 · type: read · creator: Library of Congress collection and the 2018 book edition · year: 1900 · length: about 2 hours
- access: free-and-paid | originals free online
- link: https://www.loc.gov/pictures/collection/anedub/background.html

### Introduction
Bold, hand-drawn charts made for the 1900 Paris Exposition to show the progress and conditions of Black Americans.

### Quiz
**Multiple choice.** Where were the charts first shown?
- The 1900 Paris Exposition ✓
- A website
- The Moon

**Multiple choice.** How were they made?
- Hand-drawn ✓
- By computer
- With photographs

**Multiple choice.** Whose lives did they show?
- Black Americans' ✓
- Only Parisians'
- Nobody's

**Multiple choice.** Where can you see the originals free?
- The Library of Congress website ✓
- Nowhere
- Only in Paris

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Redesign a historical chart with modern tools and compare.
2. Show how a map projection changes how big countries look.
3. What made Nightingale's diagrams persuasive?

---

# Stage 5: Uncertainty, Accessibility and Honesty
level: Specialist
intent: Charts that respect readers.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, statistics-and-probability

This stage covers spotting misleading charts, showing uncertainty, making charts accessible, and visual honesty.

## Calling Bullshit
- id: dv17 · type: read · creator: Carl Bergstrom and Jevin West · year: 2020 · length: about 10 hours
- access: free-and-paid | course videos free
- link: https://callingbullshit.org/

### Introduction
Teaches spotting misleading statistics and charts, such as truncated axes, cherry-picked data and correlation passed off as causation.

### Quiz
**Multiple choice.** Which trick do the authors expose?
- Truncated axes ✓
- Clear labels
- Honest scales

**Multiple choice.** What do they warn about correlation?
- It is not causation ✓
- It always means causation
- Nothing

**Multiple choice.** Who wrote “Calling Bullshit”?
- Bergstrom and West ✓
- Cleveland and McGill
- Lupi and Posavec

**Multiple choice.** Are the course videos free?
- Yes ✓
- No
- Only for students

## Visualising uncertainty
- id: dv18 · type: read · creator: University of Washington Interactive Data Lab and research explainers · length: about 3 hours
- access: free | free online

### Introduction
Error bars are often misread; alternatives such as intervals, many possible outcomes and frequency formats communicate uncertainty better.

### Quiz
**Multiple choice.** Are error bars always read correctly?
- No, often misread ✓
- Yes, always
- Nobody reads them

**Multiple choice.** Which alternative can help?
- Showing many possible outcomes ✓
- Hiding uncertainty
- Removing axes

**Multiple choice.** Which lab publishes research on this?
- UW Interactive Data Lab ✓
- A football club
- A bakery

**Multiple choice.** Are the explainers free?
- Yes ✓
- No
- Only for scientists

## Accessible data visualisation
- id: dv19 · type: read · creator: W3C Web Accessibility Initiative and Chartability · length: about 3 hours
- access: free | free online

### Introduction
Add text descriptions and data tables, avoid relying on colour alone, ensure contrast, and support keyboard and screen reader users.

### Quiz
**Multiple choice.** What should charts not rely on alone?
- Colour ✓
- Data
- Titles

**Multiple choice.** What helps screen reader users?
- Text descriptions and data tables ✓
- More animation
- Smaller text

**Multiple choice.** Who publishes accessibility guidance?
- The W3C ✓
- A tabloid
- A cinema

**Multiple choice.** Is the guidance free?
- Yes ✓
- No
- Only for designers

## The Truthful Art
- id: dv20 · type: read · creator: Alberto Cairo · year: 2016 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
Argues good visualisation is truthful, functional, beautiful, insightful and enlightening, and teaches the statistics behind honest charts.

### Quiz
**Multiple choice.** What does Cairo say good visualisation should be first?
- Truthful ✓
- Colourful
- Complicated

**Multiple choice.** What else does the book teach?
- Statistics behind honest charts ✓
- Cooking
- Coding only

**Multiple choice.** Who wrote “The Truthful Art”?
- Alberto Cairo ✓
- Edward Tufte
- Mark Monmonier

**Multiple choice.** When was “The Truthful Art” published?
- 2016 ✓
- 1991
- 2009

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Find a misleading chart in the news and redraw it honestly.
2. Show the same uncertain forecast in three ways and test which a friend understands best.
3. Make one of your charts fully accessible and describe what you changed.

---

# Stage 6: Practice and Research
level: Expert
intent: Building a portfolio.
gate: Score 70% or more across this stage's quizzes.
covers: data-visualisation, data-journalism

The final stage builds a habit and a portfolio: weekly datasets, hand-drawn data, data journalism, and current research.

## #TidyTuesday
- id: dv21 · type: course · creator: R for Data Science community · year: 2018 onwards · length: ongoing
- access: free | free online
- link: https://github.com/rfordatascience/tidytuesday

### Introduction
A new dataset every week for anyone to visualise and share, with others' code to learn from.

### Quiz
**Multiple choice.** How often is a new dataset posted?
- Every week ✓
- Every year
- Never

**Multiple choice.** What can you learn from?
- Others' code ✓
- Nothing
- Only adverts

**Multiple choice.** Can anyone take part?
- Yes ✓
- No
- Only professionals

**Multiple choice.** Is “#TidyTuesday” free?
- Yes ✓
- No
- Only for members

## Dear Data
- id: dv22 · type: read · creator: Giorgia Lupi and Stefanie Posavec · year: 2016 · length: about 4 hours
- access: paid | buy, or borrow from a library

### Introduction
Two designers sent each other hand-drawn postcards of personal data every week for a year, showing data can be human and playful.

### Quiz
**Multiple choice.** What did the designers send each other?
- Hand-drawn data postcards ✓
- Emails
- Videos

**Multiple choice.** How long did the project last?
- A year ✓
- A week
- Ten years

**Multiple choice.** Who made “Dear Data”?
- Lupi and Posavec ✓
- Bergstrom and West
- Wickham and Navarro

**Multiple choice.** When was the book published?
- 2016 ✓
- 2020
- 1858

## The Data Journalism Handbook
- id: dv23 · type: read · creator: European Journalism Centre and contributors · year: 2012 (2nd edition 2021) · length: about 10 hours
- access: free | free online
- link: https://datajournalism.com/read/handbook/two

### Introduction
Journalists worldwide explain how they find, analyse and visualise data to tell stories in the public interest.

### Quiz
**Multiple choice.** What does the handbook explain?
- How journalists use data ✓
- How to cook
- How to fly

**Multiple choice.** Who contributes?
- Journalists worldwide ✓
- Only one person
- Nobody

**Multiple choice.** In whose interest are the stories told?
- The public's ✓
- Advertisers' only
- Nobody's

**Multiple choice.** Is “The Data Journalism Handbook” free?
- Yes ✓
- No
- Only for journalists

## Reading current research
- id: dv24 · type: read · creator: IEEE VIS papers and the *Nightingale* journal · length: ongoing
- access: free | free online

### Introduction
Choose a question from this path and read a recent research paper and a practitioner article, noting how claims were tested.

### Quiz
**Multiple choice.** Which is the main visualisation research conference?
- IEEE VIS ✓
- Eurovision
- Wimbledon

**Multiple choice.** What is *Nightingale*?
- A journal of the Data Visualization Society ✓
- A hospital
- A bird guide

**Multiple choice.** What should you note in research?
- How claims were tested ✓
- Only the pictures
- Nothing

**Multiple choice.** Are many papers free?
- Yes ✓
- No
- None are

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Take part in four #TidyTuesday weeks and reflect on your progress.
2. Make a week of hand-drawn data postcards about your own life.
3. Publish a short data story with three charts.

---

# Final mastery check

Finishing all six stages makes you a skilled maker of charts. To earn the **Ascent Mastery: Data Visualisation** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Portfolio.** Six original charts or maps, each with a short design rationale.
3. **Redesign.** Redesign a misleading or confusing published chart and explain every change.
4. **Capstone story.** A data story of 1,500 words with charts. Strong stories are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a colleague. For example: “Why shouldn't I use a 3D pie chart?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Data science | Stage 2 | The Data science path | Free + paid |
| Statistics | Stage 2 | The Statistics path | Free + paid |
| Design | Stage 3 | The Design path | Free + paid |

# Bridges to other subjects

- **Statistics:** uncertainty and inference.
- **Design:** layout and typography.
- **Psychology:** perception.
- **Journalism:** data stories.
- **Cartography:** maps.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by data journalists, designers and statisticians from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
