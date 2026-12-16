// Cold email formula entry: writes one copy-paste-ready formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula: string[] = [
  "THE TRIGGER-PROOF-YES FORMULA",
  "Fill the [brackets] in the subject and opener. Everything else sends as written.",
  "",
  "SUBJECT (pick one, under 40 characters):",
  "1. [Company] + [your product]",
  "2. Idea for [Company]'s [team]",
  "3. Saw [Company]'s [recent event]",
  "",
  "EMAIL (under 80 words):",
  "Hi [First name], I saw [Company] [recent event]. [Peer company] used [your product] to [result with a number] in [time frame].",
  "",
  "Would a 15-minute call next week be useful? Reply \"yes\" and I'll send two times.",
  "",
  "[Your name]",
  "",
  "FOLLOW-UP (day 3, same thread):",
  "Bumping this in case it got buried. Reply \"yes\" and I'll send two times for a 15-minute call, or \"no\" and I won't write again.",
  "",
  "EXAMPLE: \"Northwind + Shiftly\" / Hi Dana, I saw Northwind opened a second warehouse. Brightline used Shiftly to cut overtime 22% in 60 days.",
  "",
  "RULES: one ask per email. Send Tuesday to Thursday, 8-10am their time. Stop after the follow-up.",
];

const text = formula.join("\n") + "\n";
if (text.trim().length === 0 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside 1-1000 characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
