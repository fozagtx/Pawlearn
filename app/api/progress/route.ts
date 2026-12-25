import { cookies } from "next/headers";

import { database } from "@/lib/db";
import { newCode, readCode, type ProgressReply } from "@/lib/progress";
import { SentProgress } from "@/lib/sent";

const COOKIE = "pawlearn";
const LARGEST = 30_000;

const reply = (body: ProgressReply, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** The code this device uses. The page's own scripts can't read the cookie. */
async function myCode() {
  return readCode((await cookies()).get(COOKIE)?.value ?? "");
}

/** Keeps the code on this device for a year. Browsers don't keep a cookie longer than 400 days. */
async function remember(code: string) {
  (await cookies()).set(COOKIE, code, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 365 * 24 * 60 * 60,
  });
}

/** Runs one job on the database. The app works without it, so a problem only means progress isn't kept. */
async function withDatabase(job: (db: NonNullable<ReturnType<typeof database>>) => Promise<Response>) {
  const db = database();
  if (!db) return reply({ saving: false, saved: null });
  try {
    return await job(db);
  } catch (error) {
    console.error("The database failed.", error);
    return reply({ saving: false, saved: null }, 503);
  }
}

/** The progress of this device. */
export async function GET() {
  const code = await myCode();
  return withDatabase(async (db) => reply({ saving: true, saved: code ? await db.load(code) : null }));
}

/** Saves progress. The first save gives the device its code. */
export async function PUT(request: Request) {
  const text = await request.text();
  const body = SentProgress.safeParse(text.length > LARGEST ? null : parse(text));
  if (!body.success) return Response.json({ error: "That isn't progress." }, { status: 400 });
  return withDatabase(async (db) => {
    const code = (await myCode()) ?? newCode();
    const saved = await db.save(code, body.data);
    await remember(code);
    return reply({ saving: true, saved });
  });
}

/** Moves this device to the progress of a code typed by the student. */
export async function POST(request: Request) {
  const body = parse((await request.text()).slice(0, 200)) as { code?: unknown } | null;
  const code = typeof body?.code === "string" ? readCode(body.code) : null;
  return withDatabase(async (db) => {
    const saved = code && (await db.load(code));
    if (!saved) return reply({ saving: true, saved: null }, 404);
    await remember(saved.code);
    return reply({ saving: true, saved });
  });
}

/** Forgets the code on this device. The progress stays, and the code still opens it. */
export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return withDatabase(async () => reply({ saving: true, saved: null }));
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
