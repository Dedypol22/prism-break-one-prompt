// PRISM BREAK — entry program for make.fun competition
// post-x-the-agent-builds-a-game-from-20261202-0800.
//
// Reads POST.json from this program's own directory, validates that its
// "url" field is an X post URL of the form
// https://x.com/<handle>/status/<id>, and copies POST.json into the output
// directory so the grader can read the post address.
//
// Environment:
//   MAKEFUN_BOT_DIR    - directory containing POST.json
//                        (default: the directory this file lives in)
//   MAKEFUN_OUTPUT_DIR - output directory (default: /output)
//
// Paths are resolved from this program's location, never from the cwd,
// so `node main.ts` works from any working directory.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PROGRAM_DIR = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? PROGRAM_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Exactly https://x.com/<handle>/status/<numeric id> — nothing else.
const X_POST_URL_PATTERN = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function validatePostFile(source: string): void {
  if (!existsSync(source)) {
    fail(`POST.json not found at ${source}. The entry repository must contain POST.json at its root.`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(source, "utf8"));
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    fail(`POST.json is not valid JSON: ${detail}`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`POST.json must be a JSON object with a "url" field.`);
  }

  const url = (parsed as Record<string, unknown>).url;
  if (typeof url !== "string") {
    fail(`POST.json field "url" must be a string containing the X post URL.`);
  }
  if (!X_POST_URL_PATTERN.test(url)) {
    fail(
      `POST.json field "url" must be an X post URL of the form https://x.com/<handle>/status/<id>; got: ${url}`,
    );
  }
}

function main(): void {
  const source = join(BOT_DIR, "POST.json");
  const destination = join(OUTPUT_DIR, "POST.json");

  validatePostFile(source);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(source, destination);

  console.log(`OK: validated POST.json and copied it to ${destination}`);
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error: failed to copy POST.json: ${message}`);
  process.exit(1);
}
