import { buildScene, type Source } from "@/lib/agent/scene-agent";
import { askedEquation } from "@/lib/equation";
import { LONGEST_QUESTION, SAY, WHY } from "@/lib/session";

export const maxDuration = 30;

const LARGEST_PHOTO = 4_000_000;

/** Takes the typed question or the photo as a form. Sends back a checked plan, a story for a question with several sums, or the words the dog should say. */
export async function POST(request: Request) {
  const no = (notice: string, status = 200) => Response.json({ notice }, { status });

  let source: Source;
  try {
    const form = await request.formData();
    const photo = form.get("photo");
    const text = form.get("text");
    if (photo instanceof File) {
      const bytes = new Uint8Array(await photo.arrayBuffer());
      const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
      if (!isJpeg || bytes.length > LARGEST_PHOTO) return no(SAY.badPhoto, 400);
      source = { photo: bytes };
    } else {
      const question = typeof text === "string" ? text.trim() : "";
      if (!question) return no(SAY.empty, 400);
      if (question.length > LONGEST_QUESTION) return no(SAY.tooLong, 400);
      source = { text: question };
    }
  } catch {
    return no(SAY.failed, 400);
  }

  // A plain equation is solved by our own code, so it works without the AI.
  const needsNoAI = "text" in source && askedEquation(source.text) !== null;
  if (!process.env.ADAPTION_API_KEY && !needsNoAI) return no(SAY.busy, 503);
  try {
    const result = await buildScene(source, { signal: request.signal });
    if (!result) return no(SAY.failed);
    if (!("reason" in result)) return Response.json(result);
    // A typed question that makes no sense isn't an unreadable photo.
    return no(result.reason === "can't be read" && "text" in source ? WHY["not a maths question"] : WHY[result.reason]);
  } catch (error) {
    if (!request.signal.aborted) console.error("The scene agent failed.", error);
    return no(SAY.busy, 503);
  }
}
