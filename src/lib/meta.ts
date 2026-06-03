/**
 * Project-meta split — shared by the case-study intro and the end-of-study
 * credit so every study stays in sync (the canonical set lives in src/lib/projects.ts).
 *
 * Every study declares the same six facts (Role, Stack, Year, a context term,
 * Team, Scope) but the context term differs per project (Client / Venue /
 * Course). The intro leads on the Role and the rest (Year, context, Team,
 * Scope, Stack) sit in the spec-sheet ledger up in the details band. This
 * derives that split by term name, so it is robust to the array order and to
 * the differing context label.
 */
export interface MetaEntry {
  term: string;
  detail: string;
}

// Context row label varies per study; whichever of these is present is the
// project's "where / for whom" fact and rides in the credit line.
const CONTEXT_TERMS = new Set(['client', 'venue', 'course']);

export interface MetaSplit {
  /** The lead fact: what the candidate did. */
  role?: MetaEntry;
  /** The ledger rows, in display order: Year, context, Team, Scope, Stack. */
  credits: MetaEntry[];
}

/**
 * Tech-stack data for the closing Stack tier of CaseStudyIntro. A study passes
 * either a flat list of technologies (the short studies) or a list of named
 * groups (a stack-heavy project, e.g. fullstack). Group order is honoured as
 * written; the intro renders groups in the order given. When a study passes a
 * stack, the intro drops the short "Stack" fact from its credit line so the fact
 * is not said twice — this is the full breakdown.
 */
export interface StackGroup {
  category: string;
  items: string[];
}
export type Stack = string[] | StackGroup[];

/** Grouped when the first entry is an object; flat when they are strings. */
export function isGroupedStack(stack: Stack): stack is StackGroup[] {
  return stack.length > 0 && typeof stack[0] !== 'string';
}

export function splitMeta(entries: MetaEntry[]): MetaSplit {
  const find = (t: string) => entries.find((e) => e.term.toLowerCase() === t);
  const context = entries.find((e) => CONTEXT_TERMS.has(e.term.toLowerCase()));

  const role = find('role');
  const credits = [
    find('year'),
    context,
    find('team'),
    find('scope'),
    find('stack'),
  ].filter((e): e is MetaEntry => Boolean(e));

  return { role, credits };
}
