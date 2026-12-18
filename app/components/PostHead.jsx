import { PillCategories } from "./Pill/Pill.jsx";
import PostBanner from "./PostBanner/PostBanner.jsx";
import ReadTime from "./ReadTime.jsx";

const PostHead = ({ frontmatter, readTime }) => {
  return (
    <>
      <PostBanner image={frontmatter.image} />
      <div className="flex flex-wrap items-center justify-between">
        <div className="flex items-center">
          <blockquote>{frontmatter.date}</blockquote>
          <PillCategories categories={frontmatter.categories ?? []} />
        </div>
        <div className="flex items-center">
          <ReadTime readTime={readTime} />
        </div>
      </div>
      <h1>{frontmatter.title}</h1>
    </>
  );
};

export default PostHead;
