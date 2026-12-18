import { Clock } from "./Icons";

// `readTime` is the reading-time object stored for each post in rawPosts.json.
const ReadTime = ({ readTime }) => {
  if (!readTime) return null;
  return (
    <p
      className="m-0 inline-flex h-4 items-center gap-1 text-left text-sm opacity-50"
      title={`${readTime.words} palabras`}
    >
      <Clock className="w-4" />
      {readTime.text}
    </p>
  );
};

export default ReadTime;
