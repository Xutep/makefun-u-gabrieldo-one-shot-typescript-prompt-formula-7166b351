// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes the reusable prompt formula to /output/entry.txt.
// Stdlib only, deterministic: the same input always yields the same text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula. Placeholders [APP], [STACK] and [FEATURES] adapt it to any
// project; the rules, the ship gate and the verification loop never change.
const FORMULA = [
  "You are a senior TypeScript engineer. Build [APP: name + one-line purpose]",
  "on [STACK: runtime, framework, package manager]. Non-negotiable rules:",
  "strict mode on; no `any`, `as any`, `@ts-ignore`, `@ts-expect-error`, or",
  "`// eslint-disable` — type every value or narrow it with a guard. Handle",
  "every error explicitly: no silent catch, no unhandled rejection; return a",
  "typed Result or throw a named error. Cover [FEATURES] with tests for the",
  "happy path, edge cases, and failures; never skip a test or mock around",
  "one. Ship gate: `npm run build`, `npm run lint`, and `npm test` must all",
  "pass with zero warnings before you stop. Verify: run the app end to end",
  "as a user, list every check with its result, fix failures, then re-run",
  "the full gate. Deliver: working code, the test report, and how to run it.",
  "Variants: for a throwaway spike, drop the tests but keep the gate; for",
  "production, keep every rule. If a rule blocks shipping, say so and stop",
  "— never weaken a rule silently.",
].join(" ");

function main(): void {
  const text = FORMULA;
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`formula must be 1-1000 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  // Gate: exactly one formula — no leading/trailing whitespace and no
  // control characters (a stray \n, \r, or tab would silently change the
  // counted output). The formula text itself is unchanged by this check.
  if (text !== text.trim()) {
    throw new Error("formula must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(text)) {
    throw new Error("formula must not contain control characters");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${join(outDir, "entry.txt")} (${chars} characters)`);
}

main();
