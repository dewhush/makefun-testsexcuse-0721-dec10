import { mkdirSync, writeFileSync } from "node:fs";

const text = "No. They're green in my head, but my head isn't a CI runner. Give me two minutes to turn vibes into logs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
// entry.txt is the whole deliverable; no extra output, no trailing newline added
// excuse logic: head-green is not CI-green, logs or it did not happen
