import { mkdirSync, writeFileSync } from "node:fs";

// The notice itself is the setup; the sting lands on the final words:
// everyone rewrites lost work shorter and angrier — and still forgets
// the attachment the second time.
const line =
  "Your session expired. Log in again to rewrite it shorter, angrier, and still somehow without the attachment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
