// PULSE DODGER entry program (Node 22, standard library only).
// The entry for this bounty is the X post itself; POST.json names it.
// This program validates POST.json (it must hold an X post URL) and then
// copies it from the repository root to the output directory, where the
// house reads it. Nothing else is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(botDir, 'POST.json');

// An X post address: https://x.com/<handle>/status/<digits>
// (twitter.com accepted as the same site's legacy domain).
const X_POST_URL = /^https:\/\/(?:x|twitter)\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

let post: unknown;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json at ${postPath} is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof post !== 'object' || post === null || Array.isArray(post)) {
  console.error(`POST.json at ${postPath} must be a JSON object with a string "url" field.`);
  process.exit(1);
}

const url = (post as { url?: unknown }).url;
if (typeof url !== 'string' || !X_POST_URL.test(url)) {
  console.error(`POST.json "url" must be an X post address (https://x.com/<handle>/status/<digits>); got: ${JSON.stringify(url)}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postPath, join(outputDir, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

console.log(`Copied POST.json (${url}) to ${join(outputDir, 'POST.json')}.`);
