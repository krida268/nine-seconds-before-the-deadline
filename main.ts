// main.ts — entry program for "Nine seconds before the deadline".
//
// The whole job of this program is to hand the house the post this entry
// names: it copies POST.json from the repository root into the output
// directory the grader gives it. Nothing else is written, and nothing
// about the post is decided here — the house reads the post itself.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The folder this file lives in is the repository root.
const repoRoot = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to a local "out" folder
// so the same command works when the entry is checked by hand.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// Read the post file first so a broken POST.json fails loudly here,
// instead of silently copying a file the house cannot use.
const postPath = join(repoRoot, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error("POST.json must hold an object with a https url string");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
console.log(`Copied POST.json for post ${post.url} to ${outputDir}/POST.json`);
