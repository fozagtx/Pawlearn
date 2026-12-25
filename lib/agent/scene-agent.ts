import { isStepCount, ToolLoopAgent, type LanguageModel } from "ai";

import { askedEquation } from "../equation";
import { SCENE_INSTRUCTIONS } from "./instructions";
import { model as adaption } from "./model";
import { sceneTools, type Box, type SceneResult } from "./tools";

export type Source = { text: string } | { photo: Uint8Array };

/** Loop 1. Returns a checked plan, the reason there is no plan, or null after 4 failed tries. Throws if the AI can't be reached. */
export async function buildScene(source: Source, options: { model?: LanguageModel; signal?: AbortSignal } = {}): Promise<SceneResult | null> {
  const equation = "text" in source ? askedEquation(source.text) : null;
  if (equation) return { plan: equation }; // our own code reads and solves these

  const box: Box<SceneResult> = {};
  const agent = new ToolLoopAgent({
    model: options.model ?? adaption,
    instructions: SCENE_INSTRUCTIONS,
    tools: sceneTools(box, "text" in source ? source.text : undefined),
    toolChoice: "required",
    stopWhen: [isStepCount(4), () => box.value !== undefined],
  });

  const run = () =>
    agent.generate({
      messages: [
        {
          role: "user",
          content:
            "text" in source
              ? [{ type: "text", text: `The question:\n${source.text}` }]
              : [
                  { type: "text", text: "The question is in this photo." },
                  { type: "file", mediaType: "image/jpeg", data: source.photo },
                ],
        },
      ],
      timeout: 20_000,
      abortSignal: options.signal,
    });

  try {
    await run();
  } catch (error) {
    if (options.signal?.aborted) throw error;
    // The model sometimes answers without calling a tool. A plan that already works is used, and otherwise it gets one more go.
    if (!box.value && !box.spare) await run();
  }
  return box.value ?? box.spare?.value ?? null;
}
