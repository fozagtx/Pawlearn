# Pawlearn

The tutor that preps you on your wrong answers.

**Try it: [pawlearn.vercel.app](https://pawlearn.vercel.app)**

Type a maths word problem and your answer. Pawlearn plays your answer out as a small scene, so a bridge that is too short drops the frog in the water. A dog then says what went wrong, without giving the answer away. Once you get it right, it gives you the same story with new numbers.

It draws any question that one sum can solve: add, subtract, multiply or divide.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```sh
git clone https://github.com/fozagtx/Pawlearn.git
cd Pawlearn
npm install
cp .env.example .env.local   # then put your SERV key in it
npm run dev
```

Open http://localhost:3000.

To get a key, sign up at [console.openserv.ai](https://console.openserv.ai/signup), buy credit under Billing and create a key under API Keys. Leave auto top-up off, so the app can only spend the credit you bought.

Without a key, the five examples still play and the dog uses its backup messages.

To go live, import the repo in Vercel and add `SERV_API_KEY` under Environment Variables.

### Saving progress

Progress is kept in [Neon](https://neon.tech), a Postgres database. In your Vercel project, open Storage, create a Neon database and connect it. That adds `DATABASE_URL`, and the app makes its own table the first time someone answers a question. To use it on your computer, put the same `DATABASE_URL` in `.env.local`.

There are no accounts. Each device gets a random code, and typing that code on another phone or computer carries on from there. We store the first name or nickname the student gives, if they give one, the paw prints, how many questions were solved and the question they are on. We never store an email or a photo, and the name is never sent to the AI.

Without a database the app works the same, but progress lasts only until the page is closed.

## How it works

Two AI agents do the reading and the teaching. Plain code does all the maths and checks everything the agents make.

| Part | What it does | File |
|---|---|---|
| Scene agent | Reads a typed question or a photo and plans a scene | `lib/agent/scene-agent.ts` |
| Tutor agent | Picks a hint, a smaller question or a slow replay | `lib/agent/tutor-agent.ts` |
| Checks | Reject a bad plan or message and say why, so the agent can fix it | `lib/agent/checks.ts` |
| Maths | Works out the right answer and the size of the mistake | `lib/solve.ts` |
| Code tutor | Names the mistake, writes the backup message and the practice question | `lib/tutor.ts` |
| Session | The steps on the page and the student's tries | `lib/session.ts` |
| Scene | Draws and moves every scene with SVG | `components/scene.tsx` |

Each agent gets 3 tries and 20 seconds. The model is Gemini 3.5 Flash Lite, called through SERV with the AI SDK.

There is no login and no database. Questions and photos go to SERV and the model to be read, and the app saves none of them.

## Tests

| Command | What it checks |
|---|---|
| `npm test` | The maths, the mistakes, the practice questions and both agent loops, with a stand-in for the AI |
| `npm run first-call` | One typed question, one photo and one two-step tool loop through SERV |
| `npm run eval` | Both agents on 30 questions they have never seen. Writes `eval/results.md` |
| `npm run eval -- words` | Only the word matcher, which needs no key |

## Results

| Test | Score |
|---|---|
| Reading, scene agent | 30 of 30 |
| Reading, word matcher | 24 of 30 |
| Teaching, messages that give away the right answer | 0 of 60 |
| Teaching, messages that a person says help | Not marked yet |
| Scenes that a person says suit the question | Not marked yet |
| Five people using the app | Not done yet |

Run on 25 December 2026. Every question, message and scene is in [eval/results.md](eval/results.md), with an empty column for a person to mark. A computer checked the 60 messages for the right answer as digits or as a word.

The word matcher is the simple rival to the scene agent. It picks the sum from keywords and gives up unless the question has exactly two numbers.

## Credits

- The design comes from [Punnet](https://github.com/fozagtx/punnet): its colours, fonts, buttons, cards and confetti.
- Punnet's cards were adapted from [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI) (MIT).

Pawlearn is under the [MIT licence](LICENSE).
