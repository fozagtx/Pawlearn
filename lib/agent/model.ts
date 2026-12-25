import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const adaption = createOpenAICompatible({
  name: "adaption",
  baseURL: "https://api.prod.adaptionlabs.ai/api/v1",
  apiKey: process.env.ADAPTION_API_KEY,
  // Adaption allows a set number of calls a minute. Past that it asks for a wait of up to a minute, which is too long for a student.
  fetch: async (url, init) => {
    const response = await fetch(url, init);
    if (response.status === 429) throw new Error("Adaption's limit of calls a minute is used up.");
    return response;
  },
  // Code does the maths, so the model answers without thinking first. A student's question is never kept.
  transformRequestBody: (body) => ({ ...body, reasoning_effort: "none", store: false }),
});

/** ADAPTION_MODEL tries another model. It has to read pictures and call tools. */
export const model = adaption.chatModel(process.env.ADAPTION_MODEL || "qwen4-35b-a3b");
