# How it works

## Reading a question

1. A typed equation, such as `2x + 3 = 11`, is read and solved by code. It never goes to the AI.
2. Any other question or photo goes to the AI through Adaption. It picks the sums, the numbers, the story and the words for the scene. It never works out an answer.
3. Code checks the plan. For example, every number must be in the question or be one that everyone knows, such as 7 days in a week. If something is wrong, the AI is told what to fix.
4. The AI gets 4 tries and 20 seconds. If it can't draw the question, the dog says why.

## Playing an answer

Code works out what the answer does and how far off it is. The scene moves by that amount.

| Scene | Used for |
| --- | --- |
| Line | Something that travels or crosses a gap |
| Box | Things that fill up |
| Plates | Things that are shared out |
| Scale | Equations |

## Helping after a mistake

Code names the mistake first, such as rounding the wrong way or stopping one step early. The AI then picks one of three ways to help:

- a hint
- a smaller question
- a slow replay

Code checks the message before the student sees it. It can't have the right answer in it, repeat an earlier message or be longer than 25 words. The AI gets 3 tries. If they all fail, or the AI can't be reached, a message written by code is used.

## What is saved and where it goes

| What | Where it goes |
| --- | --- |
| Question or photo | To Adaption and its AI model. Typed equations skip this step. Photos are not saved |
| Answers | To Adaption, so the dog can help |
| Nickname | To the database only |
| Paw prints, questions solved, and the open question with its tries | To the database |

Anyone who has a student's code can open their progress.

## How it is scored

`npm run eval` runs 78 questions with known answers and writes [the results](../eval/results.md).

| Kind | Questions | Example |
| --- | --- | --- |
| One sum | 21 | A box holds 24 pencils. How many pencils are in 6 boxes? |
| 2 to 4 sums | 35 | There are 5 boxes of 12 eggs. 8 eggs break. How many are left? |
| Algebra | 14 | Solve 2x + 3 = 11 |
| Can't be answered, so it should say no | 8 | A box holds 12 pencils. How many boxes are there? |

For each one it can draw, it also types three wrong answers and checks that the dog doesn't give the answer away.

| Test on 25 December 2026 | Score |
| --- | --- |
| Questions read correctly | 78 of 78 |
| Questions with 2 to 4 sums | 35 of 35 |
| Algebra questions | 14 of 14 |
| A simple keyword matcher on the same 78 | 23 of 78 |
| Dog messages that give away the answer | 0 of 339 |

These scores are from the AI used before, Gemini 3.5 Flash Lite. The current one, Qwen4 35B, has done 9 of the 78 so far and read all 9 correctly.

Code read 6 of the 78, because they are typed equations. The AI read the rest. The instructions were improved with most of these questions, so new ones can score lower. Before algebra was added, the AI read 9 of 10 questions it had not seen before and refused 1.
