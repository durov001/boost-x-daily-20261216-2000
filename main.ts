import { copyFile, mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const target = join(outDir, "POSTS.json");
const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

let raw: string;
try {
  raw = await readFile(source, "utf8");
} catch (err) {
  console.error(`Cannot read ${source}: ${(err as Error).message}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 posts in "posts"');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== "string" || !postUrl.test(post)) {
    console.error(`Invalid post URL: ${JSON.stringify(post)}`);
    process.exit(1);
  }
}

await mkdir(outDir, { recursive: true });
await copyFile(source, target);
const copied = await readFile(target, "utf8");
if (copied !== raw) {
  console.error(`Copy mismatch: ${target} differs from ${source}`);
  process.exit(1);
}
console.log(`Copied ${source} -> ${target} (${posts.length} posts)`);
