// Boost X Daily entrypoint.
// Reads the curated POSTS.json, validates that it holds exactly four
// distinct X status URLs, and copies it byte-for-byte into the grader
// output directory so the judged artifact matches the repo exactly.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const sourcePath = join(botDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) {
  fail(`POSTS.json not found at ${sourcePath}`);
}

const raw = readFileSync(sourcePath, "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

const posts =
  parsed && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : null;

if (!Array.isArray(posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}

if (posts.length !== 4) {
  fail(`expected exactly 4 posts, found ${posts.length}`);
}

const statusPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string" || !statusPattern.test(post)) {
    fail(`not an X status URL: ${String(post)}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

const outputDir = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output",
);

mkdirSync(outputDir, { recursive: true });
const targetPath = join(outputDir, "POSTS.json");
copyFileSync(sourcePath, targetPath);

if (readFileSync(targetPath, "utf8") !== raw) {
  fail("copied POSTS.json differs from the source");
}

console.log(
  `boost-x: wrote ${posts.length} posts (${raw.length} bytes) to ${targetPath}`,
);
posts.forEach((post, index) => {
  console.log(`boost-x: post ${index + 1}/4 ${post}`);
});
