import PostHead from "@/app/components/PostHead";
import rawPosts from "@/data/rawPosts.json";
import { getPostSlugs } from "@/lib/posts";

// Only the files in content/posts exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

const loadPost = (slug) => import(`@/content/posts/${slug}.mdx`);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { frontmatter } = await loadPost(slug);
  return {
    title: frontmatter.title,
    description: frontmatter.description,
    category: frontmatter.categories?.join(", "),
    authors: frontmatter.authors,
    openGraph: {
      images: [frontmatter.image.src],
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const { default: Post, frontmatter } = await loadPost(slug);
  const readTime = rawPosts.find((post) => post.slug === slug)?.readTime;
  return (
    <>
      <PostHead frontmatter={frontmatter} readTime={readTime} />
      <Post />
    </>
  );
}
