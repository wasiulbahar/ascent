---
path: Signal processing
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Signal processing

How engineers analyse and shape signals: sound, images and measurements as data, sampling and the Fourier transform, digital filters, noise and estimation, wavelets, images and audio, and signal processing in everyday technology. About 120 to 160 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free interactive explainers, open textbooks, free courses and classic papers cover the core. You need school algebra and trigonometry; calculus and complex numbers help from Stage 2. Free Python tools let you try every idea on real sound and images. **It is knowledge, not a professional qualification.**

# About signal processing

Signal processing studies how to measure, analyse, clean, compress and transform signals: speech, music, photographs, radar echoes, heartbeats, seismic waves and radio transmissions. It sits inside phones, hearing aids, medical scanners, cameras and streaming services.

This path begins with seeing signals as sums of waves, teaches sampling and the Fourier transform, covers digital filter design, explores noise, estimation and adaptive filters, studies images, audio and wavelets, and ends with signal processing in society and current research.

**Trivia**
- Joseph Fourier claimed in 1807 that any repeating signal can be built from sine waves; leading mathematicians of the time doubted him.
- The sampling theorem was found independently by several people, including Vladimir Kotelnikov in the Soviet Union in 1933.
- The JPEG 2000 image standard uses wavelets, building on Ingrid Daubechies's work.
- Linear predictive coding, developed partly by Bishnu Atal, lets mobile phones send speech using only a small fraction of the original data.

### Timeline
- **1807 · Joseph Fourier** presents his theory of heat and sine series.
- **1933 · Vladimir Kotelnikov** proves a sampling theorem.
- **1949 · Norbert Wiener** publishes his optimal filter.
- **1960 · Widrow and Hoff** introduce the least-mean-squares adaptive filter.
- **1965 · Cooley and Tukey** publish the fast Fourier transform.
- **1967 · Peter Welch** publishes his method for estimating spectra.
- **1971 · Atal and Hanauer** describe linear predictive coding of speech.
- **1972 · Parks and McClellan** publish their optimal filter design method.
- **1992 · Ingrid Daubechies** publishes *Ten Lectures on Wavelets*.
- **2006 · Compressed sensing** shows how to recover signals from few samples.

# What you will be able to do

At the end of this path you will know signal processing the way a strong undergraduate course expects. You will be able to:

- **Describe signals:** sinusoids, frequency, spectra and the Fourier transform.
- **Sample and reconstruct:** the sampling theorem, aliasing and the discrete Fourier transform.
- **Design filters:** FIR and IIR filters, frequency response and practical design tools.
- **Handle noise:** random signals, spectral estimation, Wiener and adaptive filters.
- **Apply it:** images, audio, speech, wavelets and compression, and judge their effects on society.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Signal processing engineers and educators from more than one country will confirm them before the path is published. Knowledge only: not a professional qualification.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Signals as sums of waves.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, information-theory

Signal processing begins with one big idea: complicated signals are sums of simple waves. This stage gives you a playful book, two visual explainers and a free tool for seeing the frequencies in sound.

## Who Is Fourier? A Mathematical Adventure
- id: so1 · type: read · creator: Transnational College of LEX · year: 1995 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A cartoon-filled book written by language students in Japan as they taught themselves Fourier analysis, starting from the sounds of speech.

### Quiz
**Multiple choice.** Who wrote *Who Is Fourier?*
- The Transnational College of LEX ✓
- Ingrid Daubechies
- Allen Downey

**Multiple choice.** In which country did the authors of *Who Is Fourier?* study?
- Japan ✓
- France
- Canada

**Multiple choice.** Which sounds do the *Who Is Fourier?* authors start from?
- The sounds of speech ✓
- Bird song only
- Car engines

**Multiple choice.** When was the English edition of *Who Is Fourier?* published?
- 1995 ✓
- 1807
- 2016

## Seeing Circles, Sines and Signals
- id: so2 · type: read · creator: Jack Schaedler · length: about 2 hours
- access: free | free online
- link: https://jackschaedler.github.io/circles-sines-signals/

### Introduction
A free interactive essay with moving diagrams that shows how sine waves come from circles, and how sampling and the Fourier transform work.

### Quiz
**Multiple choice.** Who made *Seeing Circles, Sines and Signals*?
- Jack Schaedler ✓
- Grant Sanderson
- Julius Smith

**Multiple choice.** Which shape does Schaedler use to show where sine waves come from?
- A circle ✓
- A triangle
- A star

**Multiple choice.** What makes Schaedler's essay different from a printed book?
- Its diagrams move and respond ✓
- It has no pictures
- It is only audio

**Multiple choice.** Can you read Schaedler's essay without paying?
- Yes ✓
- No
- Only with a subscription

## But what is the Fourier Transform? A visual introduction
- id: so3 · type: watch · creator: Grant Sanderson, 3Blue1Brown · year: 2018 · length: about 30 minutes
- access: free | free online
- link: https://www.youtube.com/watch?v=spUNpyF58BY

### Introduction
An animated video that winds a signal around a circle to show how the Fourier transform picks out the frequencies hidden in a sound.

### Quiz
**Multiple choice.** Which channel made the visual introduction to the Fourier transform?
- 3Blue1Brown ✓
- Numberphile
- Crash Course

**Multiple choice.** In Sanderson's video, what is a signal wound around?
- A circle ✓
- A cube
- A tree

**Multiple choice.** What does the Fourier transform pick out of a sound?
- Its frequencies ✓
- Its loudness only
- Its language

**Multiple choice.** When was Sanderson's Fourier transform video released?
- 2018 ✓
- 2008
- 1995

## Sonic Visualiser
- id: so4 · type: course · creator: Centre for Digital Music, Queen Mary University of London · length: about 3 hours
- access: free | free download
- link: https://sonicvisualiser.org/

### Introduction
A free program for looking inside recordings. Load a song or your own voice and see its spectrogram: time across, frequency up, loudness as colour.

### Quiz
**Multiple choice.** Who develops Sonic Visualiser?
- The Centre for Digital Music at Queen Mary University of London ✓
- NASA
- A car company

**Multiple choice.** What does a spectrogram's vertical axis show?
- Frequency ✓
- Time
- Price

**Multiple choice.** How does a spectrogram show loudness?
- As colour or brightness ✓
- As text
- It does not

**Multiple choice.** Is Sonic Visualiser free?
- Yes ✓
- No
- Only for students

---

# Stage 2: Sampling and the Fourier Transform
level: Explorer
intent: From continuous to digital.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, digital-electronics

This stage teaches how continuous signals become numbers: sampling, aliasing, the discrete Fourier transform and convolution.

## Think DSP
- id: so5 · type: read · creator: Allen B. Downey · year: 2016 · length: about 20 hours
- access: free | free online

### Introduction
A free book that teaches signal processing with Python and real sounds: spectra, noise, autocorrelation, the discrete Fourier transform and filtering.

### Quiz
**Multiple choice.** Who wrote *Think DSP*?
- Allen B. Downey ✓
- Richard Lyons
- Alan Oppenheim

**Multiple choice.** Which programming language does *Think DSP* use?
- Python ✓
- Java
- Pascal

**Multiple choice.** What does *Think DSP* use to teach ideas?
- Real sounds and code ✓
- Only proofs
- Only history

**Multiple choice.** When was *Think DSP* published?
- 2016 ✓
- 1989
- 1949

## Discrete-Time Signal Processing
- id: so6 · type: read · creator: Alan V. Oppenheim and Ronald W. Schafer · year: 1989 · length: about 40 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The standard graduate textbook on sampling, the z-transform, the discrete Fourier transform and filter design.

### Quiz
**Multiple choice.** Who wrote *Discrete-Time Signal Processing* with Oppenheim?
- Ronald W. Schafer ✓
- Allen Downey
- Peter Welch

**Multiple choice.** Which transform is central to *Discrete-Time Signal Processing*?
- The z-transform ✓
- The Hough transform
- The Lorentz transform

**Multiple choice.** What is aliasing?
- High frequencies appearing as false low ones after sampling ✓
- A false name
- A kind of filter

**Multiple choice.** When was *Discrete-Time Signal Processing* first published?
- 1989 ✓
- 1965
- 2016

## Kotelnikov's sampling theorem
- id: so7 · type: read · creator: Vladimir Kotelnikov, with free translations and histories · year: 1933 · length: about 2 hours
- access: free | free online

### Introduction
Kotelnikov proved that a band-limited signal can be rebuilt exactly from samples taken at more than twice its highest frequency, one of several independent discoveries of the theorem.

### Quiz
**Multiple choice.** What did Kotelnikov prove in 1933?
- A band-limited signal can be rebuilt from its samples ✓
- Light is a particle
- Signals cannot be stored

**Multiple choice.** How fast must you sample to rebuild a band-limited signal?
- More than twice its highest frequency ✓
- Once a second
- At its lowest frequency

**Multiple choice.** Which country did Kotelnikov work in?
- The Soviet Union ✓
- Japan
- Argentina

**Multiple choice.** In which year did Kotelnikov publish his sampling result?
- 1933 ✓
- 1949
- 1807

## Digital Signal Processing
- id: so8 · type: course · creator: Paolo Prandoni and Martin Vetterli, EPFL on Coursera · length: about 40 hours
- access: free | free to audit
- link: https://www.coursera.org/learn/dsp1

### Introduction
A free course from the Swiss university EPFL on discrete signals, the Fourier transform, filters, sampling and interpolation, with Python notebooks.

### Quiz
**Multiple choice.** Which university made the Prandoni and Vetterli course?
- EPFL ✓
- MIT
- IIT Delhi

**Multiple choice.** Which country is EPFL in?
- Switzerland ✓
- Sweden
- Spain

**Multiple choice.** What does interpolation do in the EPFL course?
- Fills in values between samples ✓
- Deletes samples
- Adds noise

**Multiple choice.** Can you audit the EPFL signal processing course for free?
- Yes ✓
- No
- Only in Switzerland

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Explain aliasing using a wagon wheel in a film.
2. Compute a small discrete Fourier transform by hand.
3. Why must audio be filtered before it is sampled?

---

# Stage 3: Digital Filters
level: Reader
intent: Shaping signals.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, electronics-engineering

This stage covers filters: FIR and IIR designs, frequency response, optimal design and practical tools.

## Understanding Digital Signal Processing
- id: so9 · type: read · creator: Richard G. Lyons · year: 1996 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
A clear, practical textbook loved by working engineers, explaining filters, the DFT and sampling with many diagrams and few heavy proofs.

### Quiz
**Multiple choice.** Who wrote *Understanding Digital Signal Processing*?
- Richard G. Lyons ✓
- Alan Oppenheim
- Steven Kay

**Multiple choice.** Who is Lyons's book especially popular with?
- Working engineers ✓
- Novelists
- Chefs

**Multiple choice.** What is an FIR filter?
- A filter whose response to an impulse ends after a finite time ✓
- A filter made of fur
- A filter with feedback

**Multiple choice.** When was *Understanding Digital Signal Processing* first published?
- 1996 ✓
- 1972
- 2016

## Introduction to Digital Filters with Audio Applications
- id: so10 · type: read · creator: Julius O. Smith III, Stanford CCRMA · year: 2007 · length: about 20 hours for selected chapters
- access: free | free online
- link: https://ccrma.stanford.edu/~jos/filters/

### Introduction
A free online book from Stanford's centre for computer music, explaining filters through audio examples such as echoes, tone controls and resonators.

### Quiz
**Multiple choice.** Which Stanford centre hosts Smith's filter book?
- CCRMA, the centre for computer music ✓
- The Hoover Institution
- SLAC

**Multiple choice.** What kind of examples does Smith use to explain filters?
- Audio examples ✓
- Medical scans only
- Stock prices

**Multiple choice.** What is an IIR filter?
- A filter with feedback whose impulse response can last forever ✓
- A filter with no output
- A filter for light only

**Multiple choice.** When was *Introduction to Digital Filters with Audio Applications* published?
- 2007 ✓
- 1996
- 1972

## Chebyshev Approximation for Nonrecursive Digital Filters with Linear Phase
- id: so11 · type: read · creator: Thomas Parks and James McClellan · year: 1972 · length: about 3 hours
- access: free-and-paid | free summaries online

### Introduction
Parks and McClellan used the Remez exchange algorithm to design the best possible FIR filters, a method built into almost every design tool.

### Quiz
**Multiple choice.** Which algorithm did Parks and McClellan use?
- The Remez exchange algorithm ✓
- Quicksort
- The simplex method

**Multiple choice.** What kind of filters does the Parks–McClellan method design?
- FIR filters with linear phase ✓
- Air filters
- Coffee filters

**Multiple choice.** Why does linear phase matter?
- It delays all frequencies equally, keeping the waveform's shape ✓
- It makes filters louder
- It costs less

**Multiple choice.** When did Parks and McClellan publish their method?
- 1972 ✓
- 1965
- 1989

## SciPy signal processing tutorial
- id: so12 · type: course · creator: SciPy developers · length: about 5 hours
- access: free | free online
- link: https://docs.scipy.org/doc/scipy/tutorial/signal.html

### Introduction
Free documentation and examples for designing filters, computing spectra and convolving signals in Python with scipy.signal.

### Quiz
**Multiple choice.** Which Python module does the SciPy signal tutorial use?
- scipy.signal ✓
- pandas.plot
- flask

**Multiple choice.** What does convolution compute?
- The output of a linear filter for a given input ✓
- A sum of prices
- A spelling check

**Multiple choice.** Which task does scipy.signal help with?
- Designing filters ✓
- Writing novels
- Booking flights

**Multiple choice.** Is SciPy open source?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Design a low-pass filter to remove hiss from a recording.
2. Compare FIR and IIR filters for an audio effect.
3. Why does linear phase matter for music but less for some measurements?

---

# Stage 4: Noise, Estimation and Adaptive Filters
level: Connoisseur
intent: Signals with randomness.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, information-theory

This stage handles noise: random signals, estimating spectra, the Wiener filter, estimation theory and filters that adapt as they run.

## Extrapolation, Interpolation, and Smoothing of Stationary Time Series
- id: so13 · type: read · creator: Norbert Wiener · year: 1949 · length: about 15 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
Wiener's wartime work on predicting aircraft positions led to the optimal linear filter for separating signal from noise.

### Quiz
**Multiple choice.** What wartime problem led to Wiener's filter?
- Predicting aircraft positions for anti-aircraft guns ✓
- Breaking codes
- Building bridges

**Multiple choice.** What does the Wiener filter separate?
- Signal from noise ✓
- Oil from water
- Words from music

**Multiple choice.** What kind of signals does Wiener's book assume?
- Stationary random signals ✓
- Only constant signals
- No signals

**Multiple choice.** When was Wiener's book on time series published?
- 1949 ✓
- 1933
- 1960

## The Use of Fast Fourier Transform for the Estimation of Power Spectra
- id: so14 · type: read · creator: Peter D. Welch · year: 1967 · length: about 2 hours
- access: free-and-paid | free summaries online

### Introduction
Welch's method averages the spectra of overlapping, windowed segments to estimate a noisy signal's power spectrum reliably.

### Quiz
**Multiple choice.** What does Welch's method average?
- Spectra of overlapping windowed segments ✓
- Daily temperatures
- Exam marks

**Multiple choice.** What does a power spectrum show?
- How a signal's power spreads across frequency ✓
- The price of electricity
- The voltage of a battery

**Multiple choice.** Why does Welch's averaging help?
- It reduces the random variation in the estimate ✓
- It makes signals louder
- It removes all data

**Multiple choice.** When did Welch publish his spectral method?
- 1967 ✓
- 1949
- 1972

## Adaptive Switching Circuits
- id: so15 · type: read · creator: Bernard Widrow and Marcian Hoff · year: 1960 · length: about 2 hours
- access: free-and-paid | free summaries online

### Introduction
Widrow and Hoff introduced the least-mean-squares algorithm, which adjusts a filter step by step as data arrive. It still cancels echoes and noise today.

### Quiz
**Multiple choice.** Which algorithm did Widrow and Hoff introduce?
- Least mean squares ✓
- Fast Fourier transform
- Dijkstra's algorithm

**Multiple choice.** What does an adaptive filter do?
- Adjusts its settings as data arrive ✓
- Never changes
- Deletes its input

**Multiple choice.** Which modern use does the least-mean-squares algorithm have?
- Cancelling echoes in calls ✓
- Cooking
- Painting

**Multiple choice.** When did Widrow and Hoff publish *Adaptive Switching Circuits*?
- 1960 ✓
- 1949
- 1967

## Fundamentals of Statistical Signal Processing: Estimation Theory
- id: so16 · type: read · creator: Steven M. Kay · year: 1993 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
How to estimate unknown quantities from noisy data: bias and variance, the Cramér–Rao lower bound, maximum likelihood and least squares.

### Quiz
**Multiple choice.** Who wrote *Fundamentals of Statistical Signal Processing: Estimation Theory*?
- Steven M. Kay ✓
- Peter Welch
- Richard Lyons

**Multiple choice.** What does the Cramér–Rao bound give?
- The lowest possible variance of an unbiased estimator ✓
- The highest price
- The speed of light

**Multiple choice.** Which estimation method does Kay cover?
- Maximum likelihood ✓
- Guessing
- Voting

**Multiple choice.** When was Kay's *Estimation Theory* published?
- 1993 ✓
- 1960
- 2007

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Estimate the spectrum of a noisy recording with Welch's method.
2. Explain how a phone cancels echo in a call.
3. What limits how precisely you can measure a frequency in noise?

---

# Stage 5: Images, Audio and Wavelets
level: Specialist
intent: Signals in two dimensions and in time.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, computer-vision

This stage applies signal processing to images and music, introduces wavelets, and shows how signals can be recovered from surprisingly few measurements.

## Ten Lectures on Wavelets
- id: so17 · type: read · creator: Ingrid Daubechies · year: 1992 · length: about 20 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
Daubechies's lectures on wavelets, short waves that capture both time and frequency, which now sit inside JPEG 2000 and many scientific tools.

### Quiz
**Multiple choice.** Who wrote *Ten Lectures on Wavelets*?
- Ingrid Daubechies ✓
- Steven Kay
- Meinard Müller

**Multiple choice.** What do wavelets capture that sine waves alone do not?
- When a frequency happens as well as which frequency ✓
- Colour
- Temperature

**Multiple choice.** Which image standard uses wavelets?
- JPEG 2000 ✓
- GIF
- BMP

**Multiple choice.** When was *Ten Lectures on Wavelets* published?
- 1992 ✓
- 1972
- 2006

## Fundamentals of Music Processing
- id: so18 · type: read · creator: Meinard Müller · year: 2015 · length: about 20 hours for selected chapters
- access: free-and-paid | free Python notebooks online

### Introduction
How computers analyse music: spectrograms, chroma features, tempo and beat tracking, and aligning recordings with scores. Free notebooks accompany the book.

### Quiz
**Multiple choice.** Who wrote *Fundamentals of Music Processing*?
- Meinard Müller ✓
- Julius Smith
- Jonathan Sterne

**Multiple choice.** What does beat tracking find in Müller's book?
- The pulse of a piece of music ✓
- The price of tickets
- The singer's name

**Multiple choice.** What do chroma features capture?
- Which pitch classes are present ✓
- Loudness only
- The colour of album covers

**Multiple choice.** When was *Fundamentals of Music Processing* first published?
- 2015 ✓
- 1992
- 2007

## Compressed Sensing
- id: so19 · type: read · creator: David Donoho · year: 2006 · length: about 3 hours
- access: free | free preprint online

### Introduction
Donoho showed that sparse signals can be recovered from far fewer measurements than the sampling theorem suggests, which sped up MRI scans.

### Quiz
**Multiple choice.** What property must a signal have for compressed sensing?
- Sparsity ✓
- Loudness
- Colour

**Multiple choice.** Which medical scan has been sped up by compressed sensing?
- MRI ✓
- Blood tests
- Thermometers

**Multiple choice.** Who wrote the 2006 paper *Compressed Sensing*?
- David Donoho ✓
- Ingrid Daubechies
- Norbert Wiener

**Multiple choice.** When was Donoho's *Compressed Sensing* paper published?
- 2006 ✓
- 1992
- 1933

## Digital Image Processing
- id: so20 · type: read · creator: Rafael C. Gonzalez and colleagues (later editions with Richard E. Woods) · year: 1977 · length: about 30 hours for selected chapters
- access: paid | buy, or borrow from a library

### Introduction
The classic textbook on enhancing, filtering, restoring, compressing and segmenting images, treating a picture as a two-dimensional signal.

### Quiz
**Multiple choice.** Who co-wrote later editions of *Digital Image Processing* with Gonzalez?
- Richard E. Woods ✓
- Alan Oppenheim
- Steven Kay

**Multiple choice.** How does *Digital Image Processing* treat a picture?
- As a two-dimensional signal ✓
- As a sound
- As a poem

**Multiple choice.** What does image segmentation do?
- Divides an image into meaningful regions ✓
- Prints it
- Deletes it

**Multiple choice.** When was the first edition of *Digital Image Processing* published?
- 1977 ✓
- 1996
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Blur and sharpen an image and explain what happens in frequency.
2. Why are wavelets better than sine waves for a drum hit?
3. How can an MRI scan be faster with compressed sensing?

---

# Stage 6: Signals in Society and Research
level: Expert
intent: Formats, voices and frontiers.
gate: Score 70% or more across this stage's quizzes.
covers: signal-processing, telecommunications-engineering

The final stage looks at how signal processing shapes culture and communication: the MP3, speech coding, signals on networks, and how to read current research.

## MP3: The Meaning of a Format
- id: so21 · type: read · creator: Jonathan Sterne · year: 2012 · length: about 10 hours
- access: paid | buy, or borrow from a library

### Introduction
A history of the MP3 showing how models of human hearing were built into compression, and how a technical format changed music culture.

### Quiz
**Multiple choice.** Who wrote *MP3: The Meaning of a Format*?
- Jonathan Sterne ✓
- Meinard Müller
- Tom Standage

**Multiple choice.** What did MP3 designers build into compression, according to Sterne?
- Models of human hearing ✓
- Pictures
- Weather data

**Multiple choice.** What did the MP3 change, according to Sterne?
- Music culture ✓
- Railway timetables
- Bridge design

**Multiple choice.** When was Sterne's book on the MP3 published?
- 2012 ✓
- 1992
- 2006

## Speech Analysis and Synthesis by Linear Prediction of the Speech Wave
- id: so22 · type: read · creator: Bishnu Atal and Suzanne Hanauer · year: 1971 · length: about 3 hours
- access: free-and-paid | free summaries online

### Introduction
Atal and Hanauer modelled speech as a source passed through a vocal-tract filter predicted from past samples. This idea underlies speech coding in mobile phones.

### Quiz
**Multiple choice.** What does linear prediction predict in speech?
- Each sample from past samples ✓
- The next word in a sentence
- The speaker's age

**Multiple choice.** Which everyday technology uses linear predictive coding?
- Mobile phone speech coding ✓
- Car tyres
- Light bulbs

**Multiple choice.** What does the filter represent in Atal and Hanauer's model?
- The vocal tract ✓
- The ear
- The room

**Multiple choice.** When did Atal and Hanauer publish their speech paper?
- 1971 ✓
- 1960
- 2012

## Graph Signal Processing: Overview, Challenges, and Applications
- id: so23 · type: read · creator: Antonio Ortega and colleagues, *Proceedings of the IEEE* · year: 2018 · length: about 4 hours
- access: free | free preprint online
- link: https://arxiv.org/abs/1712.00468

### Introduction
How to extend filtering and frequency to data on networks, such as sensor grids, brain connections and social graphs.

### Quiz
**Multiple choice.** What kind of data does graph signal processing handle?
- Data on networks ✓
- Only audio
- Only images

**Multiple choice.** Which is an example of a graph signal?
- Readings on a network of sensors ✓
- A single number
- A printed book

**Multiple choice.** Which journal published the graph signal processing overview?
- *Proceedings of the IEEE* ✓
- *The Lancet*
- *Géotechnique*

**Multiple choice.** When was the graph signal processing overview published?
- 2018 ✓
- 2006
- 1992

## Reading current research
- id: so24 · type: read · creator: *IEEE Signal Processing Magazine*, *IEEE Transactions on Signal Processing* and arXiv eess.SP · length: about 10 hours
- access: free-and-paid | many papers have free preprints

### Introduction
Choose a question from this path and read a recent paper, noting the signals used, the method, the measure of success and whether code and data are shared.

### Quiz
**Multiple choice.** Which arXiv section covers signal processing?
- eess.SP ✓
- math.AG
- q-fin

**Multiple choice.** Why check whether code and data are shared?
- So others can test the results ✓
- It is decorative
- It never matters

**Multiple choice.** Which magazine gives readable overviews of signal processing?
- *IEEE Signal Processing Magazine* ✓
- *Vogue*
- *Wisden*

**Multiple choice.** Do many signal processing papers have free preprints?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. What do we lose and gain when music is compressed?
2. How has speech coding changed how the world communicates?
3. Summarise a recent signal processing paper for a musician or doctor.

---

# Final mastery check

Finishing all six stages makes you a capable student of signal processing. To earn the **Ascent Mastery: Signal Processing** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Problem set.** Solve unseen problems on sampling, Fourier transforms, filters and spectra.
3. **Code project.** Clean, analyse or compress a real recording or image and explain each step.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a curious friend. For example: “How does noise-cancelling work in headphones?”

The certificate needs every stage passed, and is knowledge only: not a professional qualification.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Information theory | Stage 4 | The Information theory path | Free + paid |
| Music production | Stage 5 | The Music production path | Free + paid |
| Computer vision | Stage 5 | The Computer vision path | Free + paid |

# Bridges to other subjects

- **Mathematics:** calculus, complex numbers and linear algebra.
- **Electrical engineering:** circuits and systems.
- **Information theory:** coding and compression.
- **Music:** sound and hearing.
- **Machine learning:** features and learning from data.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by signal processing engineers and educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
