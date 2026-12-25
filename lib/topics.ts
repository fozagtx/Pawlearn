import type { Task } from "./equation";
import { EQUATION_EXAMPLE, EXAMPLES, STORY_EXAMPLE } from "./examples";
import type { Plan } from "./plan";
import type { Part, Story } from "./story";

/** One sum, one equation, or a story for more than one sum. */
export type Example = Task | Story;
export type Level = "Easy" | "Medium" | "Hard";

type Shared = "round" | "picture" | "whenShort" | "spills";
const plan = (p: Omit<Plan, Shared> & Partial<Pick<Plan, Shared>>): Plan => ({ round: "none", picture: "fill", whenShort: "stop", spills: true, ...p });
const part = (firstFrom: number, secondFrom: number, p: Parameters<typeof plan>[0]): Part => ({ plan: plan(p), firstFrom, secondFrom });
const story = (question: string, ...parts: Part[]): Story => ({ question, parts, at: 0, slip: null });
const levels = (easy: Example, medium: Example, hard: Example) => [
  { level: "Easy" as Level, example: easy },
  { level: "Medium" as Level, example: medium },
  { level: "Hard" as Level, example: hard },
];

/** Saved questions to learn from. They play without calling Adaption. */
export const TOPICS = {
  Adding: levels(
    EXAMPLES.balloons,
    plan({
      question: "A bus drives 38 km to the beach, then 27 km to the farm. How far does it drive?",
      sum: "add", first: 38, second: 27, picture: "line", mover: "🚌", thing: "🛣️", answerUnit: "km", unit: "km",
      hint: "Add the tens first, then the ones.",
      short: "The bus stops {gap} km before the farm.", right: "The bus reaches the farm.", over: "The bus drives {gap} km past the farm.",
    }),
    plan({
      question: "A bottle has 1.5 litres of juice in it. You pour in 0.75 litres more. How much juice is there now?",
      sum: "add", first: 1.5, second: 0.75, mover: "🧃", thing: "🧃", answerUnit: "litres", unit: "litres",
      hint: "Line up the decimal points first.",
      short: "The bottle is missing {gap} litres.", right: "All the juice is in the bottle.", over: "{gap} litres spill out of the bottle.",
    }),
  ),
  "Taking away": levels(
    plan({
      question: "You have 15 stickers and give 6 to a friend. How many do you have left?",
      sum: "subtract", first: 15, second: 6, mover: "⭐", thing: "⭐", answerUnit: "stickers", unit: "stickers",
      hint: "Start at 15 and count back 6.",
      short: "{gap} stickers are missing.", right: "Every sticker is counted.", over: "That is {gap} stickers too many.",
    }),
    EXAMPLES.bike,
    plan({
      question: "A pool holds 1200 litres. It has 845 litres in it. How many more litres will fill it?",
      sum: "subtract", first: 1200, second: 845, mover: "🏊", thing: "💧", answerUnit: "litres", unit: "litres",
      hint: "Count up from 845 to 900 first.",
      short: "The pool still needs {gap} litres.", right: "The pool is full to the top.", over: "{gap} litres spill over the side.",
    }),
  ),
  Multiplying: levels(
    plan({
      question: "A spider has 8 legs. How many legs do 4 spiders have?",
      sum: "multiply", first: 8, second: 4, mover: "🕷️", thing: "🦵", answerUnit: "legs", unit: "legs",
      hint: "Count in 8s, once for each spider.",
      short: "{gap} legs are missing.", right: "Every spider has all its legs.", over: "There are {gap} legs too many.",
    }),
    EXAMPLES.train,
    plan({
      question: "A cinema has 24 rows with 15 seats in each row. How many seats are there?",
      sum: "multiply", first: 15, second: 24, mover: "🍿", thing: "💺", answerUnit: "seats", unit: "seats",
      hint: "Work out 10 rows first, then 20 rows, then 4 more.",
      short: "{gap} seats are missing.", right: "Every row is full.", over: "{gap} seats don’t fit in the cinema.",
    }),
  ),
  Dividing: levels(
    EXAMPLES.sweets,
    EXAMPLES.frog,
    plan({
      question: "A baker has 50 buns. One tray holds 8 buns. How many trays does the baker need?",
      sum: "divide", first: 50, second: 8, round: "up", spills: false, mover: "🧑‍🍳", thing: "🥯", answerUnit: "trays", unit: "buns",
      hint: "How many 8s fit into 50? What happens to the buns left over?",
      short: "{gap} buns have no tray.", right: "Every bun is on a tray.", over: "There is empty space for {gap} more buns.",
    }),
  ),
  "Fractions and percents": levels(
    plan({
      question: "You have 20 grapes and eat a quarter of them. How many grapes do you eat?",
      sum: "divide", first: 20, second: 4, picture: "share", mover: "🍽️", thing: "🍇", answerUnit: "grapes", unit: "grapes",
      hint: "A quarter is one of 4 equal parts.",
      short: "{gap} grapes are left over.", right: "The parts are all the same size.", over: "The last part is {gap} grapes short.",
    }),
    story(
      "There are 30 children in a class. Two fifths of them walk to school. How many walk to school?",
      part(0, 0, {
        question: "30 children stand in 5 equal groups. How many are in each group?",
        sum: "divide", first: 30, second: 5, picture: "share", mover: "🎒", thing: "🧒", answerUnit: "children", unit: "children",
        hint: "Fifths means 5 equal groups. Put a child in each group, then go round again.",
        short: "{gap} children have no group.", right: "The groups are all the same size.", over: "The last groups are {gap} children short.",
      }),
      part(1, 0, {
        question: "There are 6 children in each group, and 2 groups walk to school. How many children walk?",
        sum: "multiply", first: 6, second: 2, mover: "🏫", thing: "🧒", answerUnit: "children", unit: "children",
        hint: "Count 6 for each group that walks.",
        short: "{gap} children are missing from the walk.", right: "Every walker is here.", over: "That is {gap} children too many.",
      }),
    ),
    story(
      "A game costs 60 pounds. Today it is 20% off. What does it cost now?",
      part(0, 0, {
        question: "Percent means out of 100. If 60 pounds is split into 100 equal parts, how much is each part?",
        sum: "divide", first: 60, second: 100, mover: "🎮", thing: "💷", answerUnit: "pounds", unit: "pounds",
        hint: "Split 60 into 10 parts, then split each of those into 10.",
        short: "{gap} pounds are not in any part yet.", right: "The parts are all the same size.", over: "The parts need {gap} pounds more than you have.",
      }),
      part(1, 0, {
        question: "1% of the price is 0.6 pounds. How much is 20% of it?",
        sum: "multiply", first: 0.6, second: 20, mover: "🏷️", thing: "💷", answerUnit: "pounds", unit: "pounds",
        hint: "Find 10 parts of 0.6 first, then double it.",
        short: "The discount is {gap} pounds too small.", right: "That is the whole discount.", over: "The discount is {gap} pounds too big.",
      }),
      part(0, 2, {
        question: "The game costs 60 pounds and 12 pounds comes off. What does it cost now?",
        sum: "subtract", first: 60, second: 12, mover: "🎮", thing: "💷", answerUnit: "pounds", unit: "pounds",
        hint: "Start at 60. Go back 10, then 2 more.",
        short: "You are {gap} pounds short of the new price.", right: "You pay the right price.", over: "You pay {gap} pounds too much.",
      }),
    ),
  ),
  "More than one sum": levels(
    STORY_EXAMPLE,
    story(
      "You have 50 pounds. You buy 3 books at 8 pounds each. How much money is left?",
      part(0, 0, {
        question: "You buy 3 books at 8 pounds each. How much do the books cost?",
        sum: "multiply", first: 8, second: 3, mover: "📚", thing: "💷", answerUnit: "pounds", unit: "pounds",
        hint: "Count in 8s, once for each book.",
        short: "You are {gap} pounds short at the till.", right: "The books are paid for.", over: "You handed over {gap} pounds too much.",
      }),
      part(0, 1, {
        question: "You had 50 pounds and spent 24 pounds. How much is left?",
        sum: "subtract", first: 50, second: 24, mover: "👛", thing: "💷", answerUnit: "pounds", unit: "pounds",
        hint: "Start at 50. Go back 20, then 4 more.",
        short: "{gap} pounds are missing from your purse.", right: "Every pound is counted.", over: "That is {gap} pounds more than you had.",
      }),
    ),
    story(
      "19 girls and 17 boys go rowing. Each boat holds 5 children. How many boats do they need?",
      part(0, 0, {
        question: "19 girls and 17 boys go rowing. How many children is that?",
        sum: "add", first: 19, second: 17, mover: "🧒", thing: "🧒", answerUnit: "children", unit: "children",
        hint: "Make 19 into 20 first.",
        short: "{gap} children are missing from the line.", right: "Every child is in the line.", over: "That is {gap} children too many.",
      }),
      part(1, 0, {
        question: "36 children go rowing and each boat holds 5 children. How many boats do they need?",
        sum: "divide", first: 36, second: 5, round: "up", spills: false, mover: "🚣", thing: "🧒", answerUnit: "boats", unit: "children",
        hint: "How many 5s fit into 36? Can you leave anyone behind?",
        short: "{gap} children have no boat.", right: "Every child has a seat.", over: "There are empty seats for {gap} more children.",
      }),
    ),
  ),
  Algebra: levels(
    { question: "What is x if x + 5 = 12?", equation: "x + 5 = 12" },
    EQUATION_EXAMPLE,
    { question: "What is x if 4x − 7 = x + 8?", equation: "4x − 7 = x + 8" },
  ),
} satisfies Record<string, { level: Level; example: Example }[]>;

export type Topic = keyof typeof TOPICS;
export const TOPIC_NAMES = Object.keys(TOPICS) as Topic[];

/** One example from each topic, shown until a topic is chosen. */
const MIX = [TOPICS.Dividing[1], TOPICS["More than one sum"][0], TOPICS["Taking away"][1], TOPICS["Fractions and percents"][0], TOPICS.Algebra[1], TOPICS.Multiplying[1], TOPICS.Adding[0]];

export const examplesOf = (topic: Topic | null) => (topic ? TOPICS[topic] : MIX);
