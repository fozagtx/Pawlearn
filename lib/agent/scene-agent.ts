import { isStepCount, ToolLoopAgent, type LanguageModel } from "ai";

import { SCENE_INSTRUCTIONS } from "./instructions";
import { model as serv } from "./model";
import { sceneTools, type Box, type SceneResult } from "./tools";

export type Source = { text: string } | { photo: Uint8Array };

/** Loop 1. Returns a checked plan, the reason there is no plan, or null after 3 failed tries. Throws if the AI can't be reached. */
export async function buildScene(source: Source, options: { model?: LanguageModel; signal?: AbortSignal } = {}): Promise<SceneResult | null> {
  const box: Box<SceneResult> = {};
  const agent = new ToolLoopAgent({
    model: options.model ?? serv,
    instructions: SCENE_INSTRUCTIONS,
    tools: sceneTools(box, "text" in source ? source.text : undefined),
    toolChoice: "required",
    stopWhen: [isStepCount(3), () => box.value !== undefined],
  });

  await agent.generate({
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
  return box.value ?? null;
}
