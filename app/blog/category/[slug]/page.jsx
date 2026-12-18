import BackLink from "@/app/components/BackLink";
import PostList from "@/app/components/PostList/PostList";
import categories from "@/data/categories.json";
import rawPosts from "@/data/rawPosts.json";
import { filteredPostsByCategory } from "@/lib/sortPosts";

// Only the categories in categories.json exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({ slug }));
}

const topicOf = (slug) => categories[slug].display.toLowerCase();

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return {
    title: `Posts sobre ${topicOf(slug)}`,
    description: `Posts del blog sobre ${topicOf(slug)}.`,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  return (
    <>
      <h1>Posts sobre {topicOf(slug)}</h1>
      <PostList posts={filteredPostsByCategory(slug, rawPosts)} />
      <BackLink href="/blog" />
    </>
  );
}
