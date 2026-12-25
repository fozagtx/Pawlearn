import { describe, expect, test } from "vitest";

import { checkPartStyle, checkPlan, checkStory, checkUnit } from "@/lib/agent/checks";
import { askedEquation, isEquation } from "@/lib/equation";
import { practice } from "@/lib/tutor";
import { TOPIC_NAMES, TOPICS } from "@/lib/topics";

describe.each(TOPIC_NAMES)("examples for %s", (name) => {
  test.each(TOPICS[name].map(({ level, example }) => [level, example] as const))("%s passes the same checks as the AI", (_, example) => {
    if ("parts" in example) {
      expect(checkStory(example.question, example.parts)).toEqual([]);
      expect(example.parts.flatMap((part) => checkPartStyle(example.question, part))).toEqual([]);
    } else if (isEquation(example)) {
      expect(askedEquation(example.question)).toEqual(example);
      expect(practice(example)).not.toBeNull();
    } else {
      expect([...checkPlan(example), ...checkUnit(example)]).toEqual([]);
      expect(name === "Fractions and percents" || practice(example) !== null || example.first % 1 !== 0).toBe(true);
    }
  });
});
