---
path: Reinforcement learning
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Reinforcement learning

How machines learn by trial and error from rewards: from cats in puzzle boxes to bandits and Markov decision processes, temporal difference learning and Q-learning, policy gradients, the deep learning systems that mastered Atari, Go and StarCraft, and learning from human feedback. About 130 to 170 hours over six to eight months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Free lecture series, free books, classic free papers and free blog explainers cover the core. You need school algebra, some probability and basic Python; calculus and linear algebra help in later stages. A laptop and free software are all you need.

# About reinforcement learning

Reinforcement learning studies agents that learn to act by trying things and receiving rewards, without being told the right answer. It links computer science, control theory, psychology and neuroscience, and it powers game-playing systems, robots and the fine-tuning of chatbots.

This path starts with friendly books, blogs and the psychology of learning, builds the maths of bandits and Markov decision processes, learns temporal difference methods and Q-learning, studies policy gradients and control, reads the landmark deep reinforcement learning papers, and ends with learning from human feedback, safety and current research.

**Trivia**
- Donald Michie's MENACE learned noughts and crosses using 304 matchboxes filled with coloured beads.
- Dopamine neurons in the brain signal surprise about rewards much like temporal difference errors.
- AlphaGo's “move 37” against Lee Sedol in 2016 was one that human experts first thought was a mistake.
- Richard Sutton and Andrew Barto received the 2024 Turing Award for founding reinforcement learning.

### Timeline
- **1898 · Edward Thorndike** studies cats escaping from puzzle boxes.
- **1938 · B. F. Skinner** publishes *The Behavior of Organisms*.
- **1957 · Richard Bellman** introduces dynamic programming and the Bellman equation.
- **1959 · Arthur Samuel** builds a checkers program that learns from self-play.
- **1961 · Donald Michie** builds MENACE, a noughts-and-crosses learner made of matchboxes.
- **1988 · Richard Sutton** publishes temporal difference learning.
- **1989 · Christopher Watkins** introduces Q-learning in his PhD thesis.
- **1992 · Gerald Tesauro** reaches strong backgammon play with TD-Gammon.
- **2015 · DeepMind** reports human-level play on Atari games with deep Q-networks.
- **2016 · AlphaGo** defeats Lee Sedol at Go.

# What you will be able to do

At the end of this path you will know reinforcement learning the way a strong graduate course expects. You will be able to:

- **Formulate problems:** agents, rewards, bandits and Markov decision processes.
- **Use value methods:** dynamic programming, temporal difference learning and Q-learning.
- **Use policy methods:** policy gradients, actor–critic methods and PPO.
- **Read landmark systems:** deep Q-networks, AlphaGo Zero, AlphaStar and GT Sophy.
- **Judge limits:** sample efficiency, reward design, offline data and safety.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Researchers and teachers from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Learning from trial and error.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, behavioural-psychology

Begin with a friendly book, a clear blog overview, an honest essay on what goes wrong and the cat experiments that started it all.

## Grokking Deep Reinforcement Learning
- id: jeo1 · type: read · creator: Miguel Morales · year: 2020 · length: about 25 hours
- access: paid | buy, or borrow from a library

### Introduction
A friendly illustrated book that builds from simple decision problems to deep reinforcement learning agents in Python.

### Quiz
**Multiple choice.** Which programming language does Morales use in “Grokking Deep Reinforcement Learning”?
- Python ✓
- Fortran
- COBOL

**Multiple choice.** What style does Morales's book use to explain ideas?
- Friendly illustrations ✓
- Only equations
- Poetry

**Multiple choice.** Who wrote “Grokking Deep Reinforcement Learning”?
- Miguel Morales ✓
- Lilian Weng
- Alex Irpan

**Multiple choice.** Which year goes with “Grokking Deep Reinforcement Learning”?
- 2020 ✓
- 2018
- 2015

## A (Long) Peek into Reinforcement Learning
- id: jeo2 · type: read · creator: Lilian Weng · year: 2018 · length: about 3 hours
- access: free | free online
- link: https://lilianweng.github.io/posts/2018-02-19-rl-overview/

### Introduction
A clear blog overview of the key terms and methods, from Markov decision processes to Q-learning and policy gradients.

### Quiz
**Multiple choice.** What kind of writing is Weng's “Long Peek”?
- A blog overview ✓
- A novel
- A legal brief

**Multiple choice.** Which framework for sequential decisions does Weng's overview introduce first?
- Markov decision processes ✓
- Spreadsheets
- Relational databases

**Multiple choice.** Who wrote “A (Long) Peek into Reinforcement Learning”?
- Lilian Weng ✓
- Miguel Morales
- Emma Brunskill

**Multiple choice.** Which year goes with Weng's “Long Peek”?
- 2018 ✓
- 2020
- 2013

## Deep Reinforcement Learning Doesn't Work Yet
- id: jeo3 · type: read · creator: Alex Irpan · year: 2018 · length: about 1 hour
- access: free | free online
- link: https://www.alexirpan.com/2018/02/14/rl-hard.html

### Introduction
An honest essay on why deep reinforcement learning is hard: it needs huge amounts of data and rewards are easy to get wrong.

### Quiz
**Multiple choice.** What does Irpan say deep reinforcement learning needs huge amounts of?
- Data or experience ✓
- Electricity only
- Paper

**Multiple choice.** What does Irpan say is easy to get wrong?
- Reward design ✓
- Spelling
- Screen size

**Multiple choice.** What is the tone of Irpan's essay?
- Honest and critical ✓
- Purely celebratory
- Angry fiction

**Multiple choice.** Which year goes with Irpan's essay?
- 2018 ✓
- 2015
- 2022

## Animal Intelligence
- id: jeo4 · type: read · creator: Edward Thorndike · year: 1898 · length: about 3 hours
- access: free | free online (public domain)
- link: https://www.gutenberg.org/cache/epub/69904/pg69904-images.html

### Introduction
Hungry cats learned to escape puzzle boxes faster with practice, leading Thorndike to his law of effect.

### Quiz
**Multiple choice.** Which animals did Thorndike put in puzzle boxes?
- Cats ✓
- Pigeons
- Dolphins

**Multiple choice.** Which law did Thorndike draw from the puzzle boxes?
- The law of effect ✓
- The law of gravity
- Moore's law

**Multiple choice.** What happened to the cats' escape times with practice?
- They got faster ✓
- They got slower
- They stayed the same

**Multiple choice.** Which year goes with Thorndike's “Animal Intelligence” monograph?
- 1898 ✓
- 1938
- 1911

---

# Stage 2: Foundations
level: Explorer
intent: Bandits and decision processes.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, decision-analysis

This stage covers a free book on bandits, a classic survey, the standard text on Markov decision processes and a famous free lecture series.

## Bandit Algorithms
- id: jeo5 · type: read · creator: Tor Lattimore and Csaba Szepesvári · year: 2020 · length: about 50 hours
- access: free-and-paid | free online, also in print

### Introduction
A thorough book on choosing between options with unknown payoffs, balancing exploration and exploitation.

### Quiz
**Multiple choice.** Which trade-off is at the heart of Lattimore and Szepesvári's book?
- Exploration and exploitation ✓
- Speed and colour
- Profit and tax

**Multiple choice.** What gives the bandit problem its name?
- Slot machines, or one-armed bandits ✓
- Robbers in films
- A rock band

**Multiple choice.** Is “Bandit Algorithms” free online?
- Yes ✓
- No
- Only as audio

**Multiple choice.** Which year goes with “Bandit Algorithms”?
- 2020 ✓
- 2010
- 1996

## Reinforcement learning: a survey
- id: jeo6 · type: read · creator: Leslie Kaelbling, Michael Littman and Andrew Moore · year: 1996 · length: about 5 hours
- access: free | free online
- link: https://jair.org/index.php/jair/article/view/10166

### Introduction
A classic survey of the field as it stood in the 1990s, from exploration to delayed reward and generalisation.

### Quiz
**Multiple choice.** What kind of paper is Kaelbling, Littman and Moore's 1996 work?
- A survey of the field ✓
- A novel
- A patent

**Multiple choice.** Which problem of rewards that arrive late does the survey cover?
- Delayed reward ✓
- Lost mail
- Late trains

**Multiple choice.** Which journal published the survey for free?
- Journal of Artificial Intelligence Research ✓
- Vogue
- The Lancet

**Multiple choice.** Which year goes with the Kaelbling, Littman and Moore survey?
- 1996 ✓
- 1988
- 2010

## Markov Decision Processes: Discrete Stochastic Dynamic Programming
- id: jeo7 · type: read · creator: Martin Puterman · year: 1994 · length: about 50 hours
- access: paid | buy, or borrow from a library

### Introduction
The standard reference on Markov decision processes, covering value iteration, policy iteration and average-reward problems.

### Quiz
**Multiple choice.** Which two classic algorithms does Puterman's book cover?
- Value iteration and policy iteration ✓
- Bubble sort and quicksort
- RSA and AES

**Multiple choice.** What kind of decision processes does Puterman study?
- Markov decision processes ✓
- Court cases
- Elections

**Multiple choice.** Who wrote “Markov Decision Processes”?
- Martin Puterman ✓
- Richard Bellman
- Dimitri Bertsekas

**Multiple choice.** Which year goes with Puterman's book?
- 1994 ✓
- 1957
- 2019

## Reinforcement Learning lecture series
- id: jeo8 · type: watch · creator: David Silver (UCL and DeepMind) · year: 2015 · length: about 15 hours
- access: free | free online
- link: https://www.youtube.com/watch?v=2pWv7GOvuf0

### Introduction
Ten free lectures by AlphaGo's lead researcher, from Markov decision processes to games, widely used as a first course.

### Quiz
**Multiple choice.** How many lectures are in David Silver's series?
- Ten ✓
- Two
- Fifty

**Multiple choice.** Which famous system did David Silver lead?
- AlphaGo ✓
- Deep Blue
- Watson

**Multiple choice.** Which university hosted Silver's lectures?
- University College London ✓
- MIT
- Tokyo University

**Multiple choice.** Which year goes with Silver's lecture series?
- 2015 ✓
- 2020
- 2010

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Simulate a ten-armed bandit and compare epsilon-greedy with upper confidence bounds.
2. Write the Bellman equation for a small grid world and solve it by value iteration.
3. Explain the exploration–exploitation trade-off with an everyday example.

---

# Stage 3: Learning from Experience
level: Reader
intent: Temporal differences and Q-learning.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, machine-learning

This stage covers temporal difference learning, Q-learning, the backgammon program that taught itself and the brain's own reward signal.

## Learning to predict by the methods of temporal differences
- id: jeo9 · type: read · creator: Richard Sutton · year: 1988 · length: about 3 hours
- access: free | free online

### Introduction
Sutton shows how to learn predictions from the difference between successive guesses, without waiting for the final outcome.

### Quiz
**Multiple choice.** What does Sutton's method learn from?
- The difference between successive guesses ✓
- Only the final outcome
- Random noise

**Multiple choice.** What does TD stand for in Sutton's paper?
- Temporal difference ✓
- Total data
- Test drive

**Multiple choice.** Does temporal difference learning wait for the final outcome?
- No ✓
- Yes, always
- Only on Sundays

**Multiple choice.** Which year goes with Sutton's temporal difference paper?
- 1988 ✓
- 1992
- 1998

## Q-learning
- id: jeo10 · type: read · creator: Christopher Watkins and Peter Dayan · year: 1992 · length: about 2 hours
- access: free | free online

### Introduction
A short paper proving that Q-learning, which learns the value of each action in each state, converges to the best policy.

### Quiz
**Multiple choice.** What does Q-learning learn the value of?
- Each action in each state ✓
- Each pixel
- Each word

**Multiple choice.** What do Watkins and Dayan prove about Q-learning?
- That it converges to the best policy ✓
- That it never works
- That it is slow

**Multiple choice.** Where did Watkins first introduce Q-learning?
- In his PhD thesis ✓
- In a novel
- In a patent

**Multiple choice.** Which year goes with Watkins and Dayan's Q-learning paper?
- 1992 ✓
- 1989
- 1988

## Temporal difference learning and TD-Gammon
- id: jeo11 · type: read · creator: Gerald Tesauro · year: 1995 · length: about 2 hours
- access: free | free online

### Introduction
A neural network that played backgammon against itself reached near world-class play and found new strategies.

### Quiz
**Multiple choice.** Which board game did Tesauro's TD-Gammon play?
- Backgammon ✓
- Chess
- Go

**Multiple choice.** How did TD-Gammon train?
- By playing against itself ✓
- By reading books
- By asking experts

**Multiple choice.** What did TD-Gammon find that surprised experts?
- New strategies ✓
- A new board
- A bug in the rules

**Multiple choice.** Which year goes with Tesauro's article on TD-Gammon?
- 1995 ✓
- 1992
- 2015

## A neural substrate of prediction and reward
- id: jeo12 · type: read · creator: Wolfram Schultz, Peter Dayan and Read Montague · year: 1997 · length: about 2 hours
- access: paid | buy, or borrow from a library

### Introduction
Dopamine neurons in monkeys fire like a temporal difference error, linking the brain to reinforcement learning.

### Quiz
**Multiple choice.** Which brain chemical's neurons did Schultz, Dayan and Montague study?
- Dopamine ✓
- Insulin
- Caffeine

**Multiple choice.** Which learning signal do the neurons resemble?
- A temporal difference error ✓
- A clock tick
- A camera flash

**Multiple choice.** Which animals were recorded in the studies?
- Monkeys ✓
- Fish
- Bees

**Multiple choice.** Which year goes with “A neural substrate of prediction and reward”?
- 1997 ✓
- 1988
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Code tabular Q-learning for a small grid world and plot its learning curve.
2. Compare Monte Carlo and temporal difference updates on the same problem.
3. Explain the reward prediction error theory of dopamine to a biology student.

---

# Stage 4: Policies and Control
level: Connoisseur
intent: Gradients and actors.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, control-theory

This stage covers the REINFORCE algorithm, PPO, reinforcement learning as optimal control and a free Stanford course.

## Simple statistical gradient-following algorithms for connectionist reinforcement learning
- id: jeo13 · type: read · creator: Ronald Williams · year: 1992 · length: about 3 hours
- access: free | free online

### Introduction
Williams introduces REINFORCE, which adjusts a policy directly in the direction that makes rewarded actions more likely.

### Quiz
**Multiple choice.** Which algorithm does Williams introduce?
- REINFORCE ✓
- Q-learning
- Backpropagation through time

**Multiple choice.** What does Williams's algorithm adjust directly?
- The policy ✓
- The reward
- The computer clock

**Multiple choice.** Which actions does REINFORCE make more likely?
- Rewarded ones ✓
- Random ones
- Punished ones

**Multiple choice.** Which year goes with Williams's REINFORCE paper?
- 1992 ✓
- 1988
- 2017

## Proximal Policy Optimization Algorithms
- id: jeo14 · type: read · creator: John Schulman and colleagues (OpenAI) · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1707.06347

### Introduction
PPO limits how far each update can move the policy with a simple clipped objective, and became a default method.

### Quiz
**Multiple choice.** How does PPO limit each policy update?
- With a clipped objective ✓
- With a timer
- By deleting data

**Multiple choice.** Which lab published PPO?
- OpenAI ✓
- Sony AI
- Bell Labs

**Multiple choice.** What does PPO stand for?
- Proximal Policy Optimization ✓
- Personal Program Output
- Parallel Processing Order

**Multiple choice.** Which year goes with the PPO paper?
- 2017 ✓
- 2015
- 2020

## Reinforcement Learning and Optimal Control
- id: jeo15 · type: read · creator: Dimitri Bertsekas · year: 2019 · length: about 40 hours
- access: paid | buy, or borrow from a library

### Introduction
A control theorist's view of reinforcement learning as approximate dynamic programming, with rollout and value approximation.

### Quiz
**Multiple choice.** How does Bertsekas view reinforcement learning?
- As approximate dynamic programming ✓
- As a branch of art history
- As a sport

**Multiple choice.** Which method of simulating a base policy forward does Bertsekas stress?
- Rollout ✓
- Rollback
- Roll call

**Multiple choice.** Which field does Bertsekas connect to reinforcement learning?
- Optimal control ✓
- Marine biology
- Poetry

**Multiple choice.** Which year goes with “Reinforcement Learning and Optimal Control”?
- 2019 ✓
- 1994
- 2010

## CS234: Reinforcement Learning
- id: jeo16 · type: course · creator: Emma Brunskill, Stanford University · length: about 30 hours
- access: free | free lecture videos online
- link: https://web.stanford.edu/class/cs234/

### Introduction
A free Stanford course covering value methods, policy search, exploration and offline evaluation.

### Quiz
**Multiple choice.** Which university teaches CS234?
- Stanford University ✓
- Oxford University
- UCL

**Multiple choice.** Who teaches CS234?
- Emma Brunskill ✓
- David Silver
- Richard Sutton

**Multiple choice.** Which topic does CS234 cover besides value methods?
- Policy search ✓
- Cooking
- Pottery

**Multiple choice.** Are the CS234 lecture videos free?
- Yes ✓
- No
- Only for staff

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Implement REINFORCE for CartPole and add a baseline to reduce variance.
2. Explain why PPO clips its objective.
3. Compare a reinforcement learning controller with a PID controller for a simple system.

---

# Stage 5: Deep Reinforcement Learning
level: Specialist
intent: Games and landmark systems.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, deep-learning

This stage covers the landmark papers on Atari, Go without human games, StarCraft II and a champion driving game.

## Human-level control through deep reinforcement learning
- id: jeo17 · type: read · creator: Volodymyr Mnih and colleagues (DeepMind) · year: 2015 · length: about 2 hours
- access: free-and-paid | a free preprint version is available

### Introduction
A deep Q-network learned to play dozens of Atari games from screen pixels and score alone, using experience replay.

### Quiz
**Multiple choice.** Which games did Mnih and colleagues' deep Q-network learn?
- Atari games ✓
- Card games
- Board games only

**Multiple choice.** What did the deep Q-network see as input?
- Screen pixels and score ✓
- Game source code
- Human advice

**Multiple choice.** Which technique stored past experiences for reuse in the deep Q-network?
- Experience replay ✓
- Data deletion
- Screen recording for humans

**Multiple choice.** Which year goes with the Nature paper on human-level control?
- 2015 ✓
- 2013
- 2017

## Mastering the game of Go without human knowledge
- id: jeo18 · type: read · creator: David Silver and colleagues (DeepMind) · year: 2017 · length: about 2 hours
- access: free-and-paid | free copies online

### Introduction
AlphaGo Zero learned Go from scratch by self-play alone and beat the earlier AlphaGo 100 games to 0.

### Quiz
**Multiple choice.** How did AlphaGo Zero learn Go?
- By self-play alone ✓
- From millions of human games
- From a rule book only

**Multiple choice.** By what score did AlphaGo Zero beat the earlier AlphaGo?
- 100 to 0 ✓
- 3 to 2
- 50 to 50

**Multiple choice.** Which search method does AlphaGo Zero combine with its network?
- Monte Carlo tree search ✓
- Binary search
- Web search

**Multiple choice.** Which year goes with the AlphaGo Zero paper?
- 2017 ✓
- 2015
- 2019

## Grandmaster level in StarCraft II using multi-agent reinforcement learning
- id: jeo19 · type: read · creator: Oriol Vinyals and colleagues (DeepMind) · year: 2019 · length: about 2 hours
- access: free-and-paid | free copies online

### Introduction
AlphaStar trained a league of competing agents and reached the top Grandmaster level in a complex real-time strategy game.

### Quiz
**Multiple choice.** What did AlphaStar train to reach top level?
- A league of competing agents ✓
- A single human player
- A chess engine

**Multiple choice.** Which kind of game is StarCraft II?
- Real-time strategy ✓
- Board game
- Puzzle game

**Multiple choice.** Which company makes the StarCraft II game that AlphaStar played?
- Blizzard Entertainment ✓
- Nintendo
- Sony

**Multiple choice.** Which year goes with the AlphaStar paper?
- 2019 ✓
- 2017
- 2022

## Outracing champion Gran Turismo drivers with deep reinforcement learning
- id: jeo20 · type: read · creator: Peter Wurman and colleagues (Sony AI) · year: 2022 · length: about 2 hours
- access: free-and-paid | free copies online
- link: https://www.cs.utexas.edu/~pstone/Papers/bib2html-links/nature22.pdf

### Introduction
GT Sophy learned to race fast and fairly in the Gran Turismo driving game and beat top human players.

### Quiz
**Multiple choice.** What is Sony AI's racing agent called?
- GT Sophy ✓
- AlphaRace
- Deep Driver

**Multiple choice.** Which video game did GT Sophy race in?
- Gran Turismo ✓
- Mario Kart
- Tetris

**Multiple choice.** What did GT Sophy learn besides racing fast?
- Racing fairly with others ✓
- Painting cars
- Selling tickets

**Multiple choice.** Which year goes with the GT Sophy paper?
- 2022 ✓
- 2019
- 2015

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Train a small deep Q-network on a classic control task and plot rewards.
2. Explain why self-play can lead an agent beyond human knowledge.
3. Compare the training compute of AlphaGo Zero and AlphaStar from their papers.

---

# Stage 6: Frontiers
level: Expert
intent: Humans, safety and open problems.
gate: Score 70% or more across this stage's quizzes.
covers: reinforcement-learning, ai-safety-and-ethics

The final stage covers learning from human preferences, offline reinforcement learning, safety problems with rewards and current research.

## Deep reinforcement learning from human preferences
- id: jeo21 · type: read · creator: Paul Christiano and colleagues · year: 2017 · length: about 2 hours
- access: free | free online
- link: https://arxiv.org/abs/1706.03741

### Introduction
People compared pairs of short clips, and a learned reward model let a simulated robot learn a backflip from their choices.

### Quiz
**Multiple choice.** What did people compare in Christiano and colleagues' study?
- Pairs of short clips ✓
- Pairs of shoes
- Exam answers

**Multiple choice.** What did a simulated robot learn from human choices?
- A backflip ✓
- To sing
- To write code

**Multiple choice.** What did the system learn from the human comparisons?
- A reward model ✓
- A new language
- A map

**Multiple choice.** Which year goes with Christiano and colleagues' paper?
- 2017 ✓
- 2022
- 2015

## Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems
- id: jeo22 · type: read · creator: Sergey Levine, Aviral Kumar, George Tucker and Justin Fu · year: 2020 · length: about 4 hours
- access: free | free online
- link: https://arxiv.org/abs/2005.01643

### Introduction
How to learn good policies from a fixed dataset without new trial and error, and why distribution shift makes it hard.

### Quiz
**Multiple choice.** What does offline reinforcement learning learn from?
- A fixed dataset ✓
- Live trial and error only
- Nothing

**Multiple choice.** Which problem makes offline reinforcement learning hard, by Levine and colleagues?
- Distribution shift ✓
- Low battery
- Bad fonts

**Multiple choice.** What kind of paper is Levine and colleagues' work?
- A tutorial and review ✓
- A memoir
- A play

**Multiple choice.** Which year goes with the offline reinforcement learning tutorial?
- 2020 ✓
- 2017
- 2010

## Concrete Problems in AI Safety
- id: jeo23 · type: read · creator: Dario Amodei, Chris Olah and colleagues · year: 2016 · length: about 3 hours
- access: free | free online
- link: https://arxiv.org/abs/1606.06565

### Introduction
Five practical safety problems for learning agents, including reward hacking, side effects and safe exploration.

### Quiz
**Multiple choice.** How many practical safety problems do Amodei and colleagues name?
- Five ✓
- Two
- Twenty

**Multiple choice.** What do they call an agent gaming its reward?
- Reward hacking ✓
- Reward saving
- Reward sharing

**Multiple choice.** Which problem concerns trying risky actions while learning?
- Safe exploration ✓
- Fast typing
- Cloud storage

**Multiple choice.** Which year goes with “Concrete Problems in AI Safety”?
- 2016 ✓
- 2020
- 2012

## Reading current research
- id: jeo24 · type: read · creator: Reinforcement Learning Conference (RLC), NeurIPS and arXiv cs.LG · length: about 10 hours
- access: free | most papers are free

### Introduction
Choose a question from this path, such as offline learning or human feedback, and read a recent paper, noting its environment and results.

### Quiz
**Multiple choice.** Which conference is devoted to reinforcement learning?
- The Reinforcement Learning Conference (RLC) ✓
- The Cannes Film Festival
- Wimbledon

**Multiple choice.** Which arXiv section carries many reinforcement learning papers?
- cs.LG ✓
- math.AG
- q-bio.PE

**Multiple choice.** What should you note in a reinforcement learning paper?
- Its environment and results ✓
- Only the title
- The font

**Multiple choice.** Are most reinforcement learning papers free?
- Yes ✓
- No
- None at all

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Train a reward model from your own pairwise preferences on a toy task.
2. Find an example of reward hacking and propose a fix.
3. Summarise a recent reinforcement learning paper for a general audience.

---

# Final mastery check

Finishing all six stages makes you a capable student of reinforcement learning. To earn the **Ascent Mastery: Reinforcement learning** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **Algorithm portfolio.** Implement bandits, value iteration, Q-learning, REINFORCE and PPO, with learning curves.
3. **Project.** Train an agent on a new environment you design, and report what worked and what failed.
4. **Capstone essay.** 2,500 words on one of the Stage 6 questions. Strong essays are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a friend. For example: “How can a program learn a game nobody taught it?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Machine learning | Stage 3 | The Machine learning path | Free + paid |
| Robotics | Stage 4 | The Robotics path | Free + paid |
| Game theory | Stage 5 | The Game theory path | Free + paid |

# Bridges to other subjects

- **Neuroscience:** dopamine and learning.
- **Psychology:** conditioning and habits.
- **Control engineering:** optimal control.
- **Economics:** decisions under uncertainty.
- **Robotics:** learning to move.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by researchers from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
