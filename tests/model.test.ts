import { afterEach, expect, test, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

/** Answers as Adaption's chat completions documentation says it does, and keeps what was sent. */
function fakeAdaption(...calls: { name: string; arguments: string }[]) {
  const sent: { url: string; auth: string | null; body: any }[] = [];
  vi.stubEnv("ADAPTION_API_KEY", "test-key");
  vi.stubGlobal("fetch", async (url: string | URL, init: RequestInit) => {
    sent.push({ url: String(url), auth: new Headers(init.headers).get("authorization"), body: JSON.parse(String(init.body)) });
    const call = calls[sent.length - 1];
    return Response.json({
      id: `chat-${sent.length}`,
      object: "chat.completion",
      created: 0,
      model: "qwen4-35b-a3b",
      choices: [
        {
          index: 0,
          finish_reason: "tool_calls",
          message: { role: "assistant", content: null, tool_calls: [{ id: `call-${sent.length}`, type: "function", function: call }] },
        },
      ],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    });
  });
  return sent;
}

test("a photo goes to Adaption with the tools, and is not kept there", async () => {
  const sent = fakeAdaption({ name: "cannotDraw", arguments: '{"reason":"can\'t be read"}' }, { name: "cannotDraw", arguments: '{"reason":"can\'t be read"}' });
  const { buildScene } = await import("../lib/agent/scene-agent");
  expect(await buildScene({ photo: new Uint8Array([0xff, 0xd8, 0xff]) })).toEqual({ reason: "can't be read" });

  const [{ url, auth, body }] = sent;
  expect(url).toBe("https://api.prod.adaptionlabs.ai/api/v1/chat/completions");
  expect(auth).toBe("Bearer test-key");
  expect(body).toMatchObject({ model: "qwen4-35b-a3b", tool_choice: "required", reasoning_effort: "none", store: false });
  expect(body.tools.map((t: any) => t.function.name)).toContain("makeScene");
  expect(body.messages[0].role).toBe("system");
  expect(body.messages[1].content[1]).toEqual({ type: "image_url", image_url: { url: "data:image/jpeg;base64,/9j/" } });
});

test("a tool's answer goes back with the id of its call", async () => {
  const refuse = { name: "cannotDraw", arguments: '{"reason":"needs other maths"}' };
  const sent = fakeAdaption(refuse, refuse);
  const { buildScene } = await import("../lib/agent/scene-agent");
  await buildScene({ text: "What is the square root of 49?" });

  const [, , asked, answered] = sent[1].body.messages;
  expect(asked).toMatchObject({ role: "assistant", tool_calls: [{ id: "call-1", type: "function" }] });
  expect(answered).toMatchObject({ role: "tool", tool_call_id: "call-1" });
});
