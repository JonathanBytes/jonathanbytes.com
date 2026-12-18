import {
  ProjectLinks,
  ProjectStats,
} from "@/app/components/ProjectCard/ProjectCard";

// The showcase pages are written in English.
const ENGLISH_LABELS = {
  source: "Source code",
  homepage: "Website",
  stars: "stars",
  forks: "forks",
};

export default function ShowcaseHero({ repo, customName }) {
  if (!repo) return null;

  const {
    name,
    html_url,
    homepage,
    description,
    stargazers_count,
    forks_count,
    language,
    topics = [],
  } = repo;
  const title = customName || name;

  return (
    <section
      lang="en"
      className="flex flex-col items-center justify-center gap-6 py-8 text-center"
    >
      <h1 className="m-0 font-bold text-5xl text-primary md:text-7xl">
        {title}
      </h1>

      <p className="my-2 max-w-3xl text-foreground text-xl leading-relaxed opacity-90">
        {description}
      </p>

      {topics.length > 0 && (
        <div className="flex max-w-4xl flex-wrap justify-center gap-2">
          {topics.map((topic) => (
            <span
              key={topic}
              className="cursor-default rounded-full bg-altbg px-4 py-1.5 font-medium text-foreground text-sm transition-colors hover:bg-primary hover:text-background"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      <div className="my-2 flex items-center gap-6 font-medium text-foreground opacity-80">
        <ProjectStats
          language={language}
          stars={stargazers_count}
          forks={forks_count}
          labels={ENGLISH_LABELS}
          itemClassName="gap-2"
          iconClassName="size-5"
        />
        <ProjectLinks
          name={title}
          sourceUrl={html_url}
          homepage={homepage}
          labels={ENGLISH_LABELS}
        />
      </div>
    </section>
  );
}
