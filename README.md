# Pawlearn

Pawlearn is a maths tutor that shows you what your answer does.

Say a frog has to cross a pond 24 metres wide, and it jumps 4 metres each time. You type how many jumps it needs:

| You type | What you see |
|---|---|
| 5 | The frog lands in the water, 4 metres from the other side |
| 6 | The frog makes it across, with confetti |
| 9 | The frog jumps 12 metres too far |

If you get it wrong, a dog tells you what went wrong without giving the answer away. Once you work it out, you get the same story with new numbers to practise on. If you are right first time, you earn a paw print.

You can type your own question, take a photo of it, or pick a topic and try an example.

**Try it:** https://pawlearn.vercel.app

## How is it different from asking a chatbot?

| | Chatbot | Pawlearn |
|---|---|---|
| What you get first | The answer | A scene of your own answer |
| When you are wrong | It tells you the right answer | It says what went wrong, and you try again |
| Who does the maths | The AI | Plain code. The AI never works out an answer |
| When you work it out | It stops | You get practice with new numbers |

## What you can ask

| Topic | Example |
|---|---|
| Adding | There are 14 red balloons and 9 blue balloons. How many balloons are there? |
| Taking away | A bike costs 120. You already have 75. How much more do you need? |
| Multiplying | A train goes 60 km in one hour. How far does it go in 3 hours? |
| Dividing | 30 sweets are shared by 5 children. How many sweets does each child get? |
| Fractions and percents | A game costs 60 pounds. Today it is 20% off. What does it cost now? |
| More than one sum | You buy 3 bags of 4 apples and eat 2. How many apples are left? |
| Algebra | What is x if 2x + 3 = 11? |

These are the topics we have right now. More are coming soon.

Each topic has an easy, a medium and a hard example in the app.

A question with more than one sum is split into 2 to 4 parts. Each part has its own scene, and your answer to one part is used in the next.

An equation is drawn as a scale. Your number takes the letter’s place, and the scale tips if the two sides don’t match. The letter can be on both sides, in brackets or below zero.

## How well does it work?

| Test | Score |
|---|---|
| Questions read correctly | 78 of 78 |
| Only the questions with 2 to 4 sums | 35 of 35 |
| Only the algebra questions | 14 of 14 |
| A simple keyword matcher on the same questions | 23 of 78 |
| Dog messages that give away the answer | 0 of 339 |

Run on 25 December 2026. Plain code read 6 of the 78 questions, because they are typed equations. The AI read the rest. Every question, message and scene is in [eval/results.md](eval/results.md). We improved the instructions with most of these questions, so expect a slightly lower score on new ones. On 10 questions it had not seen before, from before algebra was added, it read 9 correctly and refused 1. The score moves by a few questions each time it runs: the runs before this one gave 75 and 76.

No teacher or student has scored it yet.

## What makes it different

- **The answer stays hidden.** Code checks every message from the dog and sends it back if the answer is in it.
- **The maths is never guessed.** The AI only picks the numbers and the story. Code works out every answer.
- **It works when the AI doesn't.** The 21 examples are saved in the app, a typed equation is read by plain code, and the dog has backup messages.
- **No account.** Your progress comes back on the same device, or on another one with a short code.

## Limits to know

- It adds, subtracts, multiplies, divides and solves equations with one letter. It can't do powers such as x², square roots, two equations at once or anything that needs more than 4 sums.
- The AI can misread a question. The numbers it read are shown, so you can fix them.
- Photos work best with one question in the picture.
- Anyone who has your code can open your progress.

## What is saved and where it goes

| Part | Where it goes |
|---|---|
| Your question or photo | To SERV and its AI model, to be read. A plain typed equation skips this step. We never save the photo |
| Your answers | To SERV, so the dog can help |
| Your nickname, if you give one | To our database only. Never to the AI |
| Paw prints, how many you solved, and the question you are on with your tries | To our database |

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
git clone https://github.com/fozagtx/Pawlearn.git
cd Pawlearn
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The examples play without any keys.

| Key in `.env.local` | What it turns on |
|---|---|
| `SERV_API_KEY` | Your own questions, photos and the dog's own messages. Get one at [console.openserv.ai](https://console.openserv.ai/signup) |
| `DATABASE_URL` | Saved progress. Any Postgres works; ours is on [Neon](https://neon.tech). The app makes its own table |

```sh
npm test               # maths, checks, topics and saved progress, with a stand-in for the AI
npm run first-call     # one typed question, one photo and one two-step call to SERV
npm run eval           # scores the AI and writes eval/results.md
```

## Code

| Path | Contents |
|---|---|
| `lib/agent/scene-agent.ts` | The AI that reads a question and plans its scenes |
| `lib/agent/tutor-agent.ts` | The AI that picks a hint, a smaller question or a slow replay |
| `lib/agent/checks.ts` | Rejects a bad plan or message and says why, so the AI can fix it |
| `lib/solve.ts`, `lib/story.ts` | The maths, for one sum and for several |
| `lib/equation.ts` | Reads and solves an equation, and says what to do next |
| `lib/tutor.ts` | Names the mistake and makes the practice question |
| `lib/topics.ts` | The topics and their examples |
| `lib/session.ts`, `lib/store.ts` | The steps on the page, and saving them |
| `components/scene.tsx` | Draws and moves every scene |
| `app` | The landing page, the app and its API routes |
| `eval` | The scoring questions and results |

The model is Gemini 3.5 Flash Lite, called through SERV with the AI SDK. It gets 4 tries to plan a scene, 3 to write a message and 20 seconds for each.

The design comes from [Punnet](https://github.com/fozagtx/punnet), an earlier project of mine. Its cards are adapted from [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI) (MIT).

Pawlearn is under the [MIT licence](LICENSE).
