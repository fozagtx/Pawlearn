/**
 * The "First call" test: one typed question, one photo and one two-step tool loop through SERV.
 * Run it with `npm run first-call`. It needs SERV_API_KEY.
 */
import { readFile } from "node:fs/promises";

import { generateText, isStepCount, tool } from "ai";
import { z } from "zod";

import { model } from "../lib/agent/model";
import { buildScene } from "../lib/agent/scene-agent";

async function check(name: string, run: () => Promise<{ passed: boolean; saw: unknown }>) {
  const start = Date.now();
  try {
    const { passed, saw } = await run();
    console.log(`${passed ? "PASS" : "FAIL"}  ${name} (${((Date.now() - start) / 1000).toFixed(1)} s)\n      ${JSON.stringify(saw)}\n`);
    return passed;
  } catch (error) {
    const e = error as Error & { statusCode?: number; responseBody?: string };
    console.log(`FAIL  ${name}\n      ${e.statusCode ?? ""} ${e.message}\n      ${e.responseBody ?? ""}\n`);
    return false;
  }
}

if (!process.env.SERV_API_KEY) {
  console.error("SERV_API_KEY is missing. Put it in .env.local first.");
  process.exit(1);
}

const passed = [
  await check("typed question", async () => {
    const saw = await buildScene({ text: "A rope is 50 metres long. It is cut into pieces of 8 metres. How many full pieces are there?" });
    return { passed: !!saw && "plan" in saw && "sum" in saw.plan && saw.plan.sum === "divide" && saw.plan.first === 50 && saw.plan.second === 8, saw };
  }),
  await check("photo", async () => {
    const photo = new Uint8Array(await readFile(new URL("photo.jpg", import.meta.url)));
    const saw = await buildScene({ photo });
    return { passed: !!saw && "plan" in saw && "sum" in saw.plan && saw.plan.sum === "multiply" && [saw.plan.first, saw.plan.second].sort().join() === "12,7", saw };
  }),
  await check("two-step tool loop", async () => {
    // The second call needs the first one's result, so it only works if SERV takes the tool call and its signature back.
    const got: string[] = [];
    const result = await generateText({
      model,
      instructions: "You pass a code from one tool to another.", // SERV refuses a request with no system prompt
      prompt: "Call getCode. Then call sendCode with exactly the code you were given.",
      tools: {
        getCode: tool({ description: "Gives you a code.", inputSchema: z.object({}), execute: async () => ({ code: "paw-7319" }) }),
        sendCode: tool({ description: "Sends the code back.", inputSchema: z.object({ code: z.string() }), execute: async ({ code }) => got.push(code) }),
      },
      toolChoice: "required",
      stopWhen: [isStepCount(3), () => got.length > 0],
      timeout: 20_000,
    });
    return { passed: !!got[0]?.includes("paw-7319") && result.steps.length > 1, saw: { steps: result.steps.length, got } };
  }),
];
process.exit(passed.every(Boolean) ? 0 : 1);
