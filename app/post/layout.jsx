import BackLink from "../components/BackLink";

// Defaults; each post sets its own title and description from its frontmatter.
export const metadata = {
  title: "Post del blog",
  description: "Contenido de un post del blog de Jonathan",
  authors: [{ name: "Jonathan Cardona Ramírez" }],
};

export default function PostLayout({ children }) {
  return (
    <main>
      <article>{children}</article>
      <BackLink href="/blog" />
    </main>
  );
}
