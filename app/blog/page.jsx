import posts from "@/data/rawPosts.json";
import BackLink from "../components/BackLink";
import PostList from "../components/PostList/PostList";

export default function Blog() {
  return (
    <>
      <h1>Posts del blog</h1>
      <PostList posts={posts} />
      <BackLink />
    </>
  );
}
