import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const adaption = createOpenAICompatible({
  name: "adaption",
  baseURL: "https://api.prod.adaptionlabs.ai/api/v1",
  apiKey: process.env.ADAPTION_API_KEY,
  // Code does the maths, so the model answers without thinking first. A student's question is never kept.
  transformRequestBody: (body) => ({ ...body, reasoning_effort: "none", store: false }),
});

/** ADAPTION_MODEL tries another model. It has to read pictures and call tools. */
export const model = adaption.chatModel(process.env.ADAPTION_MODEL || "qwen4-35b-a3b");
