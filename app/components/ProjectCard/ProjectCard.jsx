import Link from "next/link";
import { Fork, GitHub, LinkIcon, Repo, Star } from "../Icons";

const SPANISH_LABELS = {
  source: "Código fuente",
  homepage: "Sitio web",
  stars: "estrellas",
  forks: "forks",
};

// Language, stars and forks as flex items for the caller's row. Zero counts
// are left out. `labels` names the counts for screen readers.
export function ProjectStats({
  language,
  stars = 0,
  forks = 0,
  labels = SPANISH_LABELS,
  itemClassName = "gap-1",
  iconClassName = "size-4",
}) {
  const item = `flex items-center ${itemClassName}`;
  return (
    <>
      {language && (
        <div className={item}>
          <span className="size-3 rounded-full bg-accent" />
          <span>{language}</span>
        </div>
      )}
      {stars > 0 && (
        <div className={item}>
          <Star className={iconClassName} />
          <span>
            {stars}
            <span className="sr-only"> {labels.stars}</span>
          </span>
        </div>
      )}
      {forks > 0 && (
        <div className={item}>
          <Fork className={iconClassName} />
          <span>
            {forks}
            <span className="sr-only"> {labels.forks}</span>
          </span>
        </div>
      )}
    </>
  );
}

// Links to the source code and the live site, as flex items for the caller's
// row. Each icon link is named after the project for screen readers.
export function ProjectLinks({
  name,
  sourceUrl,
  homepage,
  labels = SPANISH_LABELS,
  iconClassName = "size-5",
}) {
  const links = [
    [sourceUrl, labels.source, GitHub],
    [homepage, labels.homepage, LinkIcon],
  ];
  return links.map(
    ([href, label, Icon]) =>
      href && (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${name}`}
          title={label}
          className="transition-colors hover:text-primary"
        >
          <Icon className={iconClassName} />
        </a>
      ),
  );
}

// A project as a list item. With `href` the title links to the project page
// and its link area covers the whole card; the icon links stay on top.
export default function ProjectCard({ project, href }) {
  const {
    name,
    html_url,
    homepage,
    description,
    language,
    topics = [],
    stargazers_count,
    forks_count,
  } = project;

  return (
    <li className="relative w-full max-w-sm rounded-lg border-2 border-altbg bg-background p-6 transition-all hover:border-primary hover:shadow-lg">
      <div className="mb-3 flex items-center gap-2">
        <Repo className="size-5 shrink-0 fill-foreground" />
        <h3 className="m-0 truncate font-semibold text-lg text-primary">
          {href ? (
            <Link
              href={href}
              className="text-primary after:absolute after:inset-0 after:z-1 hover:opacity-100"
            >
              {name}
            </Link>
          ) : (
            name
          )}
        </h3>
      </div>
      <div className="flex flex-col gap-4">
        <p className="m-0 line-clamp-2 text-foreground text-sm">
          {description || "Sin descripción"}
        </p>

        <div className="flex flex-col gap-2">
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {topics.slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className="rounded-full bg-altbg px-2 py-1 text-foreground text-xs"
                >
                  {topic}
                </span>
              ))}
              {topics.length > 3 && (
                <span className="px-2 py-1 text-foreground text-xs opacity-60">
                  +{topics.length - 3}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center gap-4 text-foreground text-sm">
            <div className="flex items-center gap-4 opacity-75">
              <ProjectStats
                language={language}
                stars={stargazers_count}
                forks={forks_count}
              />
            </div>
            <div className="relative z-10 ml-auto flex items-center gap-2 opacity-75">
              <ProjectLinks
                name={name}
                sourceUrl={html_url}
                homepage={homepage}
              />
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
