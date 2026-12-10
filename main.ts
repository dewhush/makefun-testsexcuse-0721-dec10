import { mkdirSync, writeFileSync } from "node:fs";

const text = "No. They're green in my head, but my head isn't a CI runner. Give me two minutes to turn vibes into logs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
// revised in run 0751A: verified gate length, kept the CI-runner punchline
