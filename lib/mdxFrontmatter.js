import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingTime } from "reading-time-estimator";
import { getPostSlugs, POSTS_DIR } from "./posts.js";

// The frontmatter of every post, plus its slug and reading time.
export const getAllFilesMetadata = () => {
  return getPostSlugs().map((slug) => {
    const mdxSource = fs.readFileSync(
      path.join(POSTS_DIR, `${slug}.mdx`),
      "utf-8",
    );
    const { content, data } = matter(mdxSource);
    const readTime = readingTime(content, 300, "es");
    return { ...data, readTime, slug };
  });
};
