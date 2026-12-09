// Friday 5 PM Hotfix — make.fun entry.
// Angle: a real scoped fix subject that names the breakage plainly and
// lets the weekend, not a joke, supply the urgency.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const hotfix = "fix(checkout): stop double charges before the weekend does it for us";

// Gate from the kit rules: UTF-8 text of 1 to 100 characters.
if (hotfix.length < 1 || hotfix.length > 100) {
  throw new Error(`hotfix line is ${hotfix.length} chars, outside 1-100`);
}
if (hotfix.includes("\n") || hotfix.trim() !== hotfix) {
  throw new Error("hotfix line must be one trimmed line");
}
console.log(`Gate check passed: ${hotfix.length} chars.`);

// Structure: scoped fix prefix, no trailing period, as commit subjects go.
if (!/^fix\(checkout\): /.test(hotfix) || hotfix.endsWith(".")) {
  throw new Error("hotfix must keep its scoped prefix and no full stop");
}
console.log("Structure check passed: scoped fix, subject-line style.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", hotfix, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(hotfix);
