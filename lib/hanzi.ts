/**
 * The form a word is stored and compared in: no spaces around it and no full stop at the end, so
 * "学校。" and "学校" are the same entry. Question and exclamation marks stay, and so does a
 * trailing "..." (as in the pattern "在...").
 */
export function cleanHanzi(s: string): string {
  return s.trim().replace(/(?<![.。．｡])[.。．｡]$/, "").trim();
}

/** The same rule in Postgres, for matching rows saved before it existed. */
export const CLEAN_HANZI_SQL = "btrim(regexp_replace(btrim(hanzi), '(^|[^.。．｡])[.。．｡]$', '\\1'))";
