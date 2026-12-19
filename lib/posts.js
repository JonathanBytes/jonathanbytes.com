import fs from "node:fs";
import path from "node:path";
import process from "node:process";

// Every post is an MDX file in content/posts; its file name is its URL slug.
export const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export function getPostSlugs() {
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}
