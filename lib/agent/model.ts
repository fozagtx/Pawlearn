import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const serv = createOpenAICompatible({
  name: "serv",
  baseURL: "https://inference-api.openserv.ai/v1",
  apiKey: process.env.SERV_API_KEY,
});

export const model = serv.chatModel("gemini-3.5-flash-lite");
