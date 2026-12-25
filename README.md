<div align="center">

<img src="app/icon.svg" alt="" width="72" />

# Pawlearn

**Get it wrong. Then get it right forever.**

A maths tutor that turns your answer into a scene, so you can see what it does. A dog helps you fix it.

[Open the app](https://pawlearn.vercel.app) · [How it works](docs/how-it-works.md) · [Test results](eval/results.md) · [Development](docs/development.md)

</div>

![The Pawlearn home page](docs/images/home.png)

## The problem

Homework help skips the part where you learn.

**An answer sheet** tells you that you are wrong, but not why.

**A chatbot** hands you the full solution. You copy it down, and get stuck again on the next question.

## The solution

Pawlearn plays your answer before it marks it.

A frog has to cross a pond 24 metres wide, 4 metres at a time. Say 5 jumps, and it lands in the water, 4 metres short. You can see the mistake, so you can fix it.

```text
  YOUR QUESTION         YOUR ANSWER           YOUR NEXT TRY

  type it, take   -->   the scene       -->   right: confetti
  a photo, or           plays with
  pick a topic          your number           wrong: a hint
                             ^                     |
                             |                     |
                             +----- try again -----+
```

The dog never says the right answer. After a mistake, you get the same story with new numbers to practise.

| | Answer sheet | Chatbot | Pawlearn |
| --- | :---: | :---: | :---: |
| Shows what your own answer does | No | No | **Yes** |
| Keeps the right answer hidden | No | If you ask | **Yes** |
| Says what went wrong | No | If you ask | **Yes** |
| Gives you new numbers after a mistake | No | If you ask | **Yes** |
| Works out the answer with code, not AI | - | Depends | **Yes** |

## The product

### See your mistake

Each answer moves the scene. Too small, and the frog gets wet. Too big, and it jumps too far.

<img src="docs/images/wrong.png" alt="The frog lands in the water after a wrong answer, and the dog gives a hint" width="760" />

### Solve equations on a scale

Your number takes the place of the letter. If the two sides don't match, the scale tips. The letter can be on both sides, in brackets or below zero.

<img src="docs/images/scale.png" alt="A scale tipping because x is 7 in 2x + 3 = 11" width="760" />

### Take long questions one part at a time

A question with 2 to 4 sums is split into parts. Your answer to one part is used in the next.

<img src="docs/images/parts.png" alt="Part 2 of a question about bags of apples" width="760" />

### Pick a topic

Adding, taking away, multiplying, dividing, fractions and percents, questions with more than one sum, and algebra. Each has an easy, a medium and a hard example.

These are the topics we have right now. More are coming soon.

<img src="docs/images/topics.png" alt="The topics, with three algebra examples" width="760" />

## Who it is for

- **Students** who want to know why an answer is wrong.
- **Parents** who want to help without giving the answer away.
- **Teachers** who want a quick way to show what a wrong answer means.

## Safety and privacy

- **The answer stays hidden.** Code checks every message from the dog and blocks it if the answer is in it.
- **The AI does no maths.** It reads the question and picks the story. Code works out every answer.
- **No account.** A nickname is optional and never goes to the AI. A short code brings your progress back on another device, so keep it private.
- **Photos are not saved.** They go to the AI to be read, and Pawlearn keeps no copy.

## Status

Pawlearn is live at [pawlearn.vercel.app](https://pawlearn.vercel.app).

We test it on 78 maths questions with known answers. They cover adding, taking away, multiplying, dividing, long questions and algebra. Eight of them can't be answered, to check that Pawlearn says so.

| Test in December 2026 | Current AI, Qwen4 35B | Earlier AI, Gemini 3.5 Flash Lite |
| --- | --- | --- |
| Questions read correctly | 9 of 9 tried so far | 78 of 78 |
| Dog messages that give away the answer | 0 of 3 tried so far | 0 of 339 |

The current AI has not done all 78 yet. Expect an occasional miss: two earlier runs of the 78 scored 75 and 76. The numbers it read are always shown, and you can fix them. No teacher or student has tested it yet.

Adaption allows 25 AI calls a minute, and a question takes about 2. When they run out, the app asks you to try again. The examples and plain typed equations still work.

It can't do powers such as x², square roots, two equations at once, or more than 4 sums.

**Next:** more topics.

## Built with

- **[Adaption API](https://adaptionlabs.ai)** for all the AI in Pawlearn. It runs Qwen4 35B, which:
  - reads typed questions and photos
  - splits long questions into parts
  - picks the picture and the story
  - writes the dog's hints
- **Next.js** for the app, with the **AI SDK** to call Adaption.
- **[Neon](https://neon.tech) Postgres** for saved progress.

We combined coders in the building process: a person for the ideas and decisions, and Claude Code, an AI coding agent, for writing the code.

```bash
npm install
npm run dev     # the app, at http://localhost:3000
npm test        # the test suite
```

The examples work without any keys. Setup, keys and the code layout are in the [development guide](docs/development.md).

## License

[MIT](LICENSE)
