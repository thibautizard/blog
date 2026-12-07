import fs from "node:fs";
import path from "node:path";
import type { Post, PostMetadata, PostResume } from "@/types/posts";

const markdownFileRegex = /\.mdx$/u;

const isHiddenOrDash = (segment: string) =>
  segment.startsWith(".") || segment.startsWith("-");

/* The path must stay a static literal so Turbopack only traces src/markdown
   instead of the whole project. */
export function getAllPosts(): PostResume[] {
  const entries = fs.readdirSync(path.join(process.cwd(), "src", "markdown"), {
    encoding: "utf8",
    recursive: true,
  });

  return entries.flatMap((entry) => {
    const segments = entry.split(path.sep);
    const fileName = segments.pop() ?? "";
    if (!markdownFileRegex.test(fileName) || segments.some(isHiddenOrDash)) {
      return [];
    }
    return [
      {
        path: segments.concat(fileName).join("/"),
        slug: fileName.replace(markdownFileRegex, ""),
      },
    ];
  });
}

export function sortPostsByDate(post1: Post, post2: Post): number {
  const date1 = new Date(post1.metadata.date);
  const date2 = new Date(post2.metadata.date);
  return date2.getTime() - date1.getTime();
}

export async function getSortedPostsWithMetadata(): Promise<Post[]> {
  const posts = await Promise.all(
    getAllPosts().map(async (post) => {
      const { metadata } = (await import(
        `@/markdown/${post.slug}/${post.slug}.mdx`
      )) as { metadata: PostMetadata };
      return { ...post, metadata };
    })
  );

  return posts.sort(sortPostsByDate);
}
