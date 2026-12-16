// Cold email formula entry: writes one copy-paste-ready formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula: string[] = [
  "THE TRIGGER-PROOF-YES FORMULA",
  "Fill the [brackets] in the subject, opener and sign-off. Everything else sends as written.",
  "",
  "SUBJECT (pick one, under 40 characters):",
  "1. [Company] + [your product]",
  "2. Question on [Company]'s [recent event]",
  "3. How [peer company] [result]",
  "",
  "EMAIL (under 70 words):",
  "Hi [First name], I saw [Company] [recent event]. [Peer company] used [your product] to [result with a number] in [time frame].",
  "",
  "Reply \"yes\" and I'll send two times for a 15-minute call next week.",
  "",
  "[Your name]",
  "",
  "FOLLOW-UP (day 3, same thread, send as is):",
  "Checking this reached you. If it could help, reply \"yes\" and I'll send two times for a 15-minute call.",
  "",
  "EXAMPLE: Subject \"Northwind + Shiftly\". Hi Dana, I saw Northwind opened a second warehouse. Brightline used Shiftly to cut overtime 22% in 60 days.",
  "",
  "SEND: Tuesday to Thursday, 8-10am their time. One ask per email. Stop after the follow-up.",
];

const text = formula.join("\n") + "\n";
if (text.trim().length === 0 || text.length > 1000) {
  throw new Error(`entry length ${text.length} is outside 1-1000 characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
