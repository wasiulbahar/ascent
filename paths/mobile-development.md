---
path: Mobile App Development
status: draft
version: 1
drafted: 2026-11-26
template: mathematics-computing
---

# Mobile App Development

How to build apps for phones: Android and iOS and cross-platform tools, mobile design and accessibility, apps that work offline and on cheap phones, data and architecture, testing, release and privacy, and the mobile economy from app stores to mobile money. About 180 to 220 hours over seven to nine months.

**Access and balance.** Every title is labelled **Free**, **Free + paid** or **Paid**. Official courses and documentation from Google and Apple are free. Android development works on any computer; building iOS apps needs a Mac, so Android and cross-platform tools are taught first. Publishing to app stores involves fees. The path designs for the full range of phones people actually use worldwide.

# About mobile app development

Mobile app development is building software for smartphones and tablets. Apps must fit small screens, touch input, limited batteries, unreliable networks and a huge range of devices, while respecting privacy.

This path starts with mobile-first thinking and beginner courses, teaches the main platforms and languages, covers mobile design, accessibility and designing for low-cost phones, moves to data, architecture and back-ends, then testing, release, privacy and performance, and ends with the mobile economy and research.

**Trivia**
- The first handheld mobile phone call was made by Martin Cooper of Motorola in 1973.
- IBM's Simon, sold in 1994, is often called the first smartphone; it had a touchscreen and apps.
- Apple's App Store opened in 2008 with around 500 apps.
- M-Pesa, launched in Kenya in 2007, let people send money by text message and spread mobile money across Africa.

### Timeline
- **1973 · Martin Cooper** makes the first handheld mobile phone call.
- **1994 · IBM Simon** goes on sale as an early smartphone.
- **2007 · The iPhone** is launched; M-Pesa starts in Kenya.
- **2008 · Apple's App Store and the first Android phone** launch.
- **2014 · Apple** introduces the Swift language.
- **2017 · Google** makes Kotlin an official Android language.
- **2018 · Flutter 1.0** is released for cross-platform apps.
- **2021 · Jetpack Compose** becomes stable; Apple introduces App Tracking Transparency.

# What you will be able to do

At the end of this path you will build apps the way a capable junior mobile developer does. You will be able to:

- **Build native apps:** for Android with Kotlin and Compose, and understand iOS with Swift.
- **Build cross-platform apps:** with Flutter or React Native, and choose wisely between approaches.
- **Design for mobile:** platform guidelines, accessibility and low-cost devices.
- **Handle data:** local storage, offline use, APIs and clean architecture.
- **Ship responsibly:** testing, store release, privacy, performance and battery use.
- **For the Mastery certificate:** have written the Scholar challenges and passed the final mastery check.

These goals are a draft standard. Mobile developers and computer science educators from more than one country will confirm them before the path is published.

**How stages work.** Each work ends with a short quiz. Score 70% or more across a stage's quizzes to pass it. If you fall short, you can retake the quizzes, or continue anyway: the stage then stays marked **Not finished** until you come back and pass it.

---

# Stage 1: First Encounters
level: Beginner
intent: Thinking mobile first.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, software-engineering

Begin with the mobile mindset and build your first apps with free official courses on three platforms.

## Mobile First
- id: ma1 · type: read · creator: Luke Wroblewski · year: 2011 · length: about 3 hours
- access: paid | buy, or borrow from a library

### Introduction
Argues designing for mobile first forces focus on what matters most, because small screens leave no room for clutter.

### Quiz
**Multiple choice.** What does designing mobile first force?
- Focus on what matters most ✓
- More clutter
- Nothing

**Multiple choice.** Why?
- Small screens leave no room for clutter ✓
- Phones are large
- No reason

**Multiple choice.** Who wrote the book?
- Luke Wroblewski ✓
- Paul Hegarty
- Martin Cooper

**Multiple choice.** When was it published?
- 2011 ✓
- 2007
- 1994

## Android Basics with Compose
- id: ma2 · type: course · creator: Google · year: 2022 · length: about 40 hours
- access: free | free online
- link: https://developer.android.com/courses/android-basics-compose/course

### Introduction
A free course for beginners that teaches Kotlin and builds a series of Android apps with Jetpack Compose.

### Quiz
**Multiple choice.** Which language does the course teach?
- Kotlin ✓
- Swift
- COBOL

**Multiple choice.** Which toolkit builds the interfaces?
- Jetpack Compose ✓
- Excel
- Paint

**Multiple choice.** Who is the course for?
- Beginners ✓
- Only experts
- Children under five

**Multiple choice.** Is it free?
- Yes ✓
- No
- Only for Google staff

## Swift Playgrounds and Develop in Swift
- id: ma3 · type: course · creator: Apple · length: about 20 hours
- access: free | free online
- link: https://developer.apple.com/swift-playground/

### Introduction
Free Apple resources for learning Swift interactively and building iOS apps with SwiftUI.

### Quiz
**Multiple choice.** Which language do they teach?
- Swift ✓
- Kotlin
- Dart

**Multiple choice.** Which framework builds iOS interfaces?
- SwiftUI ✓
- Compose
- Flutter

**Multiple choice.** Who provides them?
- Apple ✓
- Google
- Microsoft

**Multiple choice.** Are they free?
- Yes ✓
- No
- Only for students

## Flutter: get started
- id: ma4 · type: course · creator: Google Flutter team · length: about 10 hours
- access: free | free online
- link: https://docs.flutter.dev/get-started

### Introduction
Build one app that runs on Android and iOS from a single Dart codebase, with step-by-step codelabs.

### Quiz
**Multiple choice.** Which language does Flutter use?
- Dart ✓
- Swift
- Kotlin

**Multiple choice.** Where can one Flutter codebase run?
- Android and iOS ✓
- Only Android
- Only watches

**Multiple choice.** What are codelabs?
- Step-by-step tutorials ✓
- Hardware labs
- Exams

**Multiple choice.** Is “Flutter: get started” free?
- Yes ✓
- No
- Only for companies

---

# Stage 2: Platforms and Languages
level: Explorer
intent: Native and cross-platform.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, programming-languages

This stage goes deeper into Swift and Kotlin, takes Stanford's iOS course, and compares cross-platform approaches.

## The Swift Programming Language
- id: ma5 · type: read · creator: Apple · year: 2014 · length: about 15 hours
- access: free | free online
- link: https://docs.swift.org/swift-book/documentation/the-swift-programming-language/

### Introduction
The official guide to Swift's syntax and features, including optionals, value types and concurrency.

### Quiz
**Multiple choice.** What do Swift optionals handle?
- Values that may be missing ✓
- Colours
- Fonts

**Multiple choice.** When was Swift introduced?
- 2014 ✓
- 2008
- 2021

**Multiple choice.** Who publishes the guide?
- Apple ✓
- Google
- A newspaper

**Multiple choice.** Is “The Swift Programming Language” free?
- Yes ✓
- No
- Only for Mac users

## Kotlin documentation
- id: ma6 · type: read · creator: JetBrains and the Kotlin Foundation · length: about 15 hours
- access: free | free online
- link: https://kotlinlang.org/docs/home.html

### Introduction
Kotlin's official docs cover null safety, data classes, coroutines for concurrency, and multiplatform code.

### Quiz
**Multiple choice.** Which Kotlin feature prevents null errors?
- Null safety ✓
- Coroutines
- Data classes

**Multiple choice.** What are coroutines for?
- Concurrency ✓
- Drawing
- Storage

**Multiple choice.** Who created Kotlin?
- JetBrains ✓
- Apple
- Facebook

**Multiple choice.** Is the documentation free?
- Yes ✓
- No
- Only for companies

## CS193p: Developing Apps for iOS
- id: ma7 · type: watch · creator: Paul Hegarty, Stanford University · length: about 30 hours
- access: free | free online
- link: https://cs193p.stanford.edu/

### Introduction
Stanford's long-running iOS course, building apps with SwiftUI and explaining the ideas behind it.

### Quiz
**Multiple choice.** Which framework does the course use?
- SwiftUI ✓
- Flutter
- React Native

**Multiple choice.** Who teaches it?
- Paul Hegarty ✓
- Luke Wroblewski
- Martin Cooper

**Multiple choice.** Which university offers it?
- Stanford ✓
- MIT
- Harvard

**Multiple choice.** Are the lectures free?
- Yes ✓
- No
- Only at Stanford

## React Native
- id: ma8 · type: read · creator: Meta and the React Native community · length: about 10 hours
- access: free | free online
- link: https://reactnative.dev/docs/getting-started

### Introduction
Build native apps with JavaScript and React; weigh its trade-offs against Flutter and fully native development.

### Quiz
**Multiple choice.** Which language does React Native use?
- JavaScript ✓
- Swift
- Dart

**Multiple choice.** Which library is it based on?
- React ✓
- Compose
- SwiftUI

**Multiple choice.** Who started it?
- Meta (Facebook) ✓
- Apple
- JetBrains

**Multiple choice.** Is “React Native” free?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Build the same small app natively and with a cross-platform tool, and compare.
2. When should a team choose native over cross-platform development?
3. Explain how Kotlin and Swift each prevent null errors.

---

# Stage 3: Mobile Design and Inclusion
level: Reader
intent: Apps for everyone.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, user-interface-design

This stage covers platform design guidelines, app quality, accessibility, and designing for low-cost phones and slow networks.

## Human Interface Guidelines
- id: ma9 · type: read · creator: Apple · length: about 6 hours
- access: free | free online
- link: https://developer.apple.com/design/human-interface-guidelines

### Introduction
Apple's guidance on layout, navigation, typography, gestures and accessibility for its platforms.

### Quiz
**Multiple choice.** What do the guidelines cover?
- Layout, navigation and gestures ✓
- Engine repair
- Nothing

**Multiple choice.** Whose platforms are they for?
- Apple's ✓
- Android's
- Windows only

**Multiple choice.** Do they include accessibility?
- Yes ✓
- No
- Only colour

**Multiple choice.** Is “Human Interface Guidelines” free?
- Yes ✓
- No
- Only for developers

## Android core app quality guidelines
- id: ma10 · type: read · creator: Google · length: about 3 hours
- access: free | free online
- link: https://developer.android.com/docs/quality-guidelines/core-app-quality

### Introduction
A checklist for apps that look right, behave predictably, perform well and handle different screen sizes.

### Quiz
**Multiple choice.** What does the checklist cover?
- Look, behaviour and performance ✓
- Prices
- Nothing

**Multiple choice.** Which devices must apps handle?
- Different screen sizes ✓
- Only one phone
- Watches only

**Multiple choice.** Who publishes it?
- Google ✓
- Apple
- A newspaper

**Multiple choice.** Is “Android core app quality guidelines” free?
- Yes ✓
- No
- Only for partners

## Mobile accessibility
- id: ma11 · type: read · creator: Apple VoiceOver and Android TalkBack developer guides · length: about 3 hours
- access: free | free online

### Introduction
Label controls for screen readers, support large text and sufficient contrast, and make touch targets big enough.

### Quiz
**Multiple choice.** What do screen readers need?
- Labelled controls ✓
- Bright colours only
- Nothing

**Multiple choice.** What should apps support?
- Large text ✓
- Only tiny text
- Nothing

**Multiple choice.** Why make touch targets big?
- So everyone can tap them ✓
- To waste space
- No reason

**Multiple choice.** Are the guides free?
- Yes ✓
- No
- Only for developers

## Building for Billions
- id: ma12 · type: read · creator: Google developer guidance · length: about 2 hours
- access: free | free online

### Introduction
Design for low-cost phones and costly, slow or patchy data: keep apps small, work offline and save data.

### Quiz
**Multiple choice.** Which phones should apps work well on?
- Low-cost phones ✓
- Only flagship phones
- None

**Multiple choice.** Why keep apps small?
- Data can be costly and slow ✓
- Small is ugly
- No reason

**Multiple choice.** What should apps do when offline?
- Keep working where possible ✓
- Crash
- Delete data

**Multiple choice.** Is the guidance free?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Test your app with a screen reader and fix what fails.
2. Redesign a feature to work offline on a slow connection.
3. How do Apple's and Google's design philosophies differ?

---

# Stage 4: Data and Architecture
level: Connoisseur
intent: Apps that last.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, software-architecture

This stage covers storing data on the phone, structuring apps, back-end services, and talking to web APIs.

## Offline-first local storage
- id: ma13 · type: read · creator: Android Room and Apple SwiftData documentation · length: about 6 hours
- access: free | free online

### Introduction
Store data in a local database so apps start fast and work offline, then sync with servers when connected.

### Quiz
**Multiple choice.** Why store data locally?
- So apps start fast and work offline ✓
- To waste space
- No reason

**Multiple choice.** When should apps sync?
- When connected ✓
- Never
- Only once

**Multiple choice.** Which Android library stores data locally?
- Room ✓
- Swift
- Flutter

**Multiple choice.** Is “Offline-first local storage” free?
- Yes ✓
- No
- Only for companies

## Guide to app architecture
- id: ma14 · type: read · creator: Google Android developers · length: about 4 hours
- access: free | free online
- link: https://developer.android.com/topic/architecture

### Introduction
Separate the interface from data and logic in layers so apps are easier to test, change and keep running.

### Quiz
**Multiple choice.** What should be separated?
- Interface from data and logic ✓
- Colours from fonts
- Nothing

**Multiple choice.** What does layering make easier?
- Testing and changes ✓
- Crashes
- Nothing

**Multiple choice.** Who publishes “Guide to app architecture”?
- Google ✓
- Apple
- A tabloid

**Multiple choice.** Is “Guide to app architecture” free?
- Yes ✓
- No
- Only for partners

## Firebase documentation
- id: ma15 · type: read · creator: Google Firebase · length: about 6 hours
- access: free-and-paid | free tier available
- link: https://firebase.google.com/docs

### Introduction
Back-end services for apps: authentication, databases, storage, crash reporting and notifications.

### Quiz
**Multiple choice.** Which service does Firebase provide?
- Authentication ✓
- Painting
- Cooking

**Multiple choice.** What does crash reporting help with?
- Finding bugs ✓
- Making crashes
- Nothing

**Multiple choice.** Who runs Firebase?
- Google ✓
- Apple
- Meta

**Multiple choice.** Is there a free tier?
- Yes ✓
- No
- Only for students

## Working with web APIs and JSON
- id: ma16 · type: read · creator: MDN Web Docs · length: about 3 hours
- access: free | free online
- link: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON

### Introduction
Apps fetch and send data over HTTP, usually as JSON, and must handle slow responses and errors gracefully.

### Quiz
**Multiple choice.** What format do APIs usually use?
- JSON ✓
- Images
- Audio

**Multiple choice.** What must apps handle?
- Slow responses and errors ✓
- Nothing
- Only success

**Multiple choice.** Which protocol do apps use to talk to servers?
- HTTP ✓
- Fax
- Morse

**Multiple choice.** Is MDN free?
- Yes ✓
- No
- Only for web developers

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Add offline support and syncing to an app.
2. Restructure an app into layers and explain the benefits.
3. Design an app's error messages for a failed network request.

---

# Stage 5: Testing, Release and Privacy
level: Specialist
intent: Shipping well.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, privacy-engineering

This stage covers testing, app store rules, privacy and permissions, and performance and battery life.

## Testing mobile apps
- id: ma17 · type: read · creator: Android testing guides and Apple XCTest documentation · length: about 5 hours
- access: free | free online

### Introduction
Unit tests check logic, UI tests check screens, and testing on real and varied devices catches what emulators miss.

### Quiz
**Multiple choice.** What do UI tests check?
- Screens and interactions ✓
- Battery colour
- Nothing

**Multiple choice.** Why test on real devices?
- They catch what emulators miss ✓
- They don't
- No reason

**Multiple choice.** Which framework tests iOS apps?
- XCTest ✓
- JUnit only
- None

**Multiple choice.** Is “Testing mobile apps” free?
- Yes ✓
- No
- Only for companies

## App store review guidelines
- id: ma18 · type: read · creator: Apple App Store and Google Play policies · length: about 3 hours
- access: free | free online

### Introduction
Rules on safety, privacy, payments and content that apps must follow to be published, and why they are sometimes controversial.

### Quiz
**Multiple choice.** What do store guidelines cover?
- Safety, privacy and payments ✓
- Only colours
- Nothing

**Multiple choice.** Why are some rules controversial?
- They affect competition and fees ✓
- They are secret
- No reason

**Multiple choice.** Must apps follow them to be published?
- Yes ✓
- No
- Only on weekends

**Multiple choice.** Are the guidelines free to read?
- Yes ✓
- No
- Only for developers

## Privacy and permissions
- id: ma19 · type: read · creator: Apple App Tracking Transparency and Android permissions guidance · year: 2021 · length: about 3 hours
- access: free | free online

### Introduction
Ask only for permissions you need, when you need them, and explain why; since 2021, iOS apps must ask before tracking users across apps.

### Quiz
**Multiple choice.** When should apps ask for permissions?
- Only when needed, with a reason ✓
- All at once at install
- Never

**Multiple choice.** What must iOS apps ask before doing?
- Tracking users across apps ✓
- Opening
- Nothing

**Multiple choice.** When did App Tracking Transparency start?
- 2021 ✓
- 2008
- 2014

**Multiple choice.** Is “Privacy and permissions” free?
- Yes ✓
- No
- Only for advertisers

## Performance and battery
- id: ma20 · type: read · creator: Android vitals and Apple energy efficiency guides · length: about 3 hours
- access: free | free online

### Introduction
Slow starts, frozen screens and background work drain users' patience and batteries; measure and fix them.

### Quiz
**Multiple choice.** What drains batteries?
- Unnecessary background work ✓
- Dark mode
- Nothing

**Multiple choice.** What should developers do with performance problems?
- Measure and fix them ✓
- Ignore them
- Hide them

**Multiple choice.** What is Android vitals?
- A set of performance metrics ✓
- A health app
- A game

**Multiple choice.** Is “Performance and battery” free?
- Yes ✓
- No
- Only for companies

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate.
1. Write unit and UI tests for one feature of your app.
2. Review the permissions an app on your phone requests: are they justified?
3. Profile your app's start-up time and improve it.

---

# Stage 6: The Mobile Economy and Research
level: Expert
intent: Phones change the world.
gate: Score 70% or more across this stage's quizzes.
covers: mobile-computing, development-economics

The final stage covers mobile money, the global mobile economy, web apps as an alternative, and current research.

## State of the Industry Report on Mobile Money
- id: ma21 · type: read · creator: GSMA · year: annual · length: about 3 hours
- access: free | free online
- link: https://www.gsma.com/sotir/wp-content/plugins/plugin_gsma_sotir/reports/The-State-of-the-Industry-Report-2026_English.pdf

### Introduction
Mobile money, pioneered by M-Pesa in Kenya, now serves hundreds of millions of accounts, especially in Africa and Asia.

### Quiz
**Multiple choice.** Where did M-Pesa start?
- Kenya ✓
- Japan
- Brazil

**Multiple choice.** How many mobile money accounts exist?
- Hundreds of millions or more ✓
- A few thousand
- None

**Multiple choice.** Who publishes the report?
- GSMA ✓
- FIFA
- A newspaper

**Multiple choice.** Is “State of the Industry Report on Mobile Money” free?
- Yes ✓
- No
- Only for banks

## The Mobile Economy reports
- id: ma22 · type: read · creator: GSMA Intelligence · year: annual · length: about 3 hours
- access: free | free online
- link: https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-economy/wp-content/uploads/2026/02/The-Mobile-Economy-2026.pdf

### Introduction
Regional reports on mobile internet use, coverage gaps and how mobile technology contributes to economies.

### Quiz
**Multiple choice.** What do the reports cover?
- Mobile internet use and coverage gaps ✓
- Football
- Weather

**Multiple choice.** Are they regional?
- Yes ✓
- No
- Only global

**Multiple choice.** Who publishes them?
- GSMA Intelligence ✓
- Apple
- A tabloid

**Multiple choice.** Is “The Mobile Economy reports” free?
- Yes ✓
- No
- Only for operators

## Progressive Web Apps
- id: ma23 · type: read · creator: web.dev · length: about 3 hours
- access: free | free online
- link: https://web.dev/learn/pwa

### Introduction
Web apps that can be installed, work offline and send notifications, without going through an app store.

### Quiz
**Multiple choice.** Do PWAs need an app store?
- No ✓
- Yes
- Only on iOS

**Multiple choice.** Can PWAs work offline?
- Yes ✓
- No
- Only on desktop

**Multiple choice.** What are PWAs built with?
- Web technologies ✓
- Swift only
- Assembly

**Multiple choice.** Is web.dev free?
- Yes ✓
- No
- Only for Google staff

## Reading current research
- id: ma24 · type: read · creator: ACM MobiSys and MobileHCI proceedings, and arXiv · length: ongoing
- access: free | many papers free

### Introduction
Choose a question from this path and read a recent mobile systems or interaction paper, noting the devices and users studied.

### Quiz
**Multiple choice.** What should you note in a paper?
- The devices and users studied ✓
- Only the title
- Nothing

**Multiple choice.** Which is a mobile systems conference?
- MobiSys ✓
- Eurovision
- Wimbledon

**Multiple choice.** Which conference studies mobile interaction?
- MobileHCI ✓
- The Oscars
- None

**Multiple choice.** Are many papers free?
- Yes ✓
- No
- None are

### Scholar challenge (optional)
Choose one, at least 1,500 words. Required for the Mastery certificate, where it becomes the capstone essay.
1. Design an app for people with basic phones and patchy data.
2. When is a progressive web app better than a native app?
3. How has mobile money changed lives? Use evidence.

---

# Final mastery check

Finishing all six stages makes you a capable mobile developer. To earn the **Ascent Mastery: Mobile App Development** certificate, you also complete:

1. **The grand quiz.** 40 game-style questions across all six stages. Pass mark 80%, with unlimited retakes.
2. **App project.** Build and test a complete app with offline data, accessibility and a clear privacy policy.
3. **Release plan.** Prepare store listing, screenshots and a testing and release checklist.
4. **Capstone report.** 2,500 words on one of the Stage 6 questions. Strong reports are read by an expert reviewer.
5. **Explain it.** Answer three unseen questions as if to a client. For example: “Should we build for Android, iOS or both?”

The certificate needs every stage passed.

---

# Side branches

| Branch | Opens after | Works | Access |
|---|---|---|---|
| Programming | Stage 2 | The Programming path | Free + paid |
| Web development | Stage 3 | The Web development path | Free + paid |
| Software engineering | Stage 4 | The Software engineering path | Free + paid |

# Bridges to other subjects

- **Design:** interfaces.
- **Computer networks:** connectivity.
- **Economics:** the app economy.
- **Law:** privacy rules.
- **Development studies:** mobile for development.

# Review checklist for editors and experts

- [ ] Every `[verify]` item resolved
- [ ] Reviewed by mobile developers and computer science educators from more than one country
- [ ] Every access label checked: free sources exist and links are legal
- [ ] Every quiz question has exactly one correct answer
