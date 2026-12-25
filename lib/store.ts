import type { Progress, Saved } from "./progress";

/** Runs one SQL statement. The app uses Neon and the tests use a small Postgres of their own. */
export type Query = (sql: string, values?: unknown[]) => Promise<{ rows: unknown[] }>;

const TABLE = `create table if not exists progress (
  code text primary key,
  name text,
  paws integer not null default 0,
  solved integer not null default 0,
  open jsonb,
  created_at timestamptz not null default now(),
  saved_at timestamptz not null default now()
)`;

const NO_TABLE = "42P01";
const codeOf = (error: unknown) => (error as { code?: string } | null)?.code;

/** Makes the table the first time it is missing, so a new database needs no setup. */
const withTable =
  (query: Query): Query =>
  async (sql, values) => {
    try {
      return await query(sql, values);
    } catch (error) {
      if (codeOf(error) !== NO_TABLE) throw error;
      // Two first visits at once can both try to make it. The slower one fails, and the table is there.
      await query(TABLE).catch((e) => {
        if (codeOf(e) !== "23505" && codeOf(e) !== "42P07") throw e;
      });
      return query(sql, values);
    }
  };

export function progressStore(plain: Query) {
  const query = withTable(plain);
  return {
    async load(code: string) {
      const { rows } = await query("select code, name, paws, solved, open from progress where code = $1", [code]);
      return (rows[0] as Saved | undefined) ?? null;
    },
    /** Counts never go down, so an older page left open on another device can't undo newer progress. */
    async save(code: string, { name, paws, solved, open }: Progress) {
      const { rows } = await query(
        `insert into progress (code, name, paws, solved, open) values ($1, $2, $3, $4, $5)
         on conflict (code) do update set
           name = coalesce(excluded.name, progress.name),
           paws = greatest(progress.paws, excluded.paws),
           solved = greatest(progress.solved, excluded.solved),
           open = excluded.open,
           saved_at = now()
         returning code, name, paws, solved, open`,
        [code, name, paws, solved, open && JSON.stringify(open)],
      );
      return rows[0] as Saved;
    },
  };
}
