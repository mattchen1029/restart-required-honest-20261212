// Restart Required to Update: The Honest One-Line Popup
// Writes the single entry line (<= 199 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for timing: the fake "later" button and the tabs that will not
// restore are the sting; the moved icon is the anticlimax.
const line =
  "Restart required to install updates. 'Later' was decorative: 40 tabs, an unsaved draft, meeting in 4 minutes—noted and ignored. Half the tabs won't restore; we moved an icon. [Now] [Also now]";

if (line.length > 199) {
  throw new Error(`entry line is ${line.length} characters, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
