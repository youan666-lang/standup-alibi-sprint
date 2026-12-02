import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Standup Alibi Sprint — the funniest one-line excuse for missing the
// morning standup. The twist turns where nobody expects it: the
// elevator, not the alarm, is the culprit, and it has a motive — it
// took the speaker to the basement twice and is now framing it as
// team building. One sentence, one breath, concrete detail (the
// basement, twice), and a payoff that arrives inside the sentence.
// It avoids the hundred-times-told alarm and traffic excuses the
// judge brief warns against, and it reads like something a person
// would really say while half-apologizing.
// Delivery: read it as a sheepish apology that slides into blaming
// the building, and let "team-building exercise" land as the punchline.
const alibi =
  "Sorry I missed standup — the elevator and I are no longer speaking after it took me to the basement twice and called it a team-building exercise.";

function countChars(text: string): number {
  return [...text].length;
}

function sentenceCount(text: string): number {
  return text.split(/[.!?]/).filter((part) => part.trim().length > 0).length;
}

// The gate wants 1-180 characters of UTF-8 text, one line, not only
// white space. One sentence, an excuse for missing the morning
// standup, with a concrete detail and an unexpected twist.
function isAlibi(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 180) return false;
  if (text.trim().length === 0) return false;
  if (!text.trimEnd().endsWith(".")) return false;
  if (sentenceCount(text) !== 1) return false;
  if (text.includes("\n")) return false;
  if (text.includes("  ")) return false;
  if (text.trim() !== text) return false;
  if (!text.includes("missed standup")) return false;
  if (!text.includes("elevator") || !text.includes("basement twice")) return false;
  if (!text.includes("team-building exercise")) return false;
  // The judge brief warns against excuses made a hundred times before;
  // the alarm and traffic clichés are refused outright.
  if (/(alarm|traffic|overslept|stuck in traffic)/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isAlibi(alibi)) {
    throw new Error(
      `alibi must be one line of 1-180 characters, got ${countChars(alibi)} chars and ${sentenceCount(alibi)} sentences`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, alibi, { encoding: "utf8", mode: 0o644 });
}

main();
