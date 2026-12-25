# Development

Requirements: [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/fozagtx/Pawlearn.git
cd Pawlearn
npm install
cp .env.example .env.local
npm run dev                   # http://localhost:3000
```

## Keys

The examples and typed equations work without any keys. Put these in `.env.local` to turn on the rest:

| Key | What it turns on |
| --- | --- |
| `ADAPTION_API_KEY` | Other typed questions, photos and the dog's own messages. Get one in [Adaption](https://adaptionlabs.ai/app/settings?tab=api_keys), under Settings, then API keys |
| `ADAPTION_MODEL` | Another Adaption model, to compare it. It has to read pictures and call tools. The default is `qwen4-35b-a3b` |
| `DATABASE_URL` | Saved progress, in any Postgres. The app makes its own table |

## Tests

```bash
npm test               # the test suite, with a stand-in for the AI
npm run typecheck      # types
npm run first-call     # one typed question, one photo and one two-step call to Adaption
npm run eval           # scores the AI and writes eval/results.md
```

`first-call` and `eval` need `ADAPTION_API_KEY` and use credit.

## Repository

```
app/                  The landing page, the app and its API routes
components/scene.tsx  Draws and moves every scene
components/app/       The question form, the dog and the progress panel
lib/agent/            The two AI agents, their instructions and the checks on them
lib/solve.ts          The maths for one sum
lib/story.ts          The maths for several sums
lib/equation.ts       Reads and solves equations
lib/tutor.ts          Names the mistake and makes the practice question
lib/topics.ts         The topics and their examples
lib/session.ts        The steps on the page
lib/store.ts          Saving progress
eval/                 The scoring questions and results
tests/                The test suite
docs/                 How it works, and this guide
```

## What we reused

The design comes from the author's own [Punnet](https://github.com/fozagtx/punnet). Its cards are adapted from [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI) (MIT).
