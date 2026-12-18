import showcaseProjects from "@/data/showcaseProjects.json";
import { getGithubRepos } from "../../lib/getGithubRepos";
import BackLink from "../components/BackLink";
import ProjectCard from "../components/ProjectCard/ProjectCard";

export const metadata = {
  title: "Proyectos",
  description:
    "Proyectos de Jonathan Cardona: aplicaciones web, sistemas de monitoreo ambiental y proyectos de código abierto.",
};

const projectsNames = [
  "ESPMidi-Footswitch",
  "dotfiles",
  "nextjs-colorscheme-switch",
  "LearningDB",
];

const HEADING_CLASS = "mt-4 mb-6 text-center font-bold text-2xl text-primary";
const LIST_CLASS = "flex w-full flex-wrap justify-center gap-4";

export default async function Projects() {
  const repos = await getGithubRepos(projectsNames);

  return (
    <main>
      <h1>Proyectos</h1>

      <section className="mt-4 mb-12">
        <h2 className={HEADING_CLASS}>Proyectos destacados</h2>
        <ul className={LIST_CLASS}>
          {showcaseProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              href={`/projects/showcase/${project.slug}`}
            />
          ))}
        </ul>
      </section>

      <section>
        <h2 className={HEADING_CLASS}>Proyectos de código abierto</h2>
        <ul className={LIST_CLASS}>
          {repos.map((repo) => (
            <ProjectCard key={repo.id} project={repo} />
          ))}
        </ul>
      </section>

      <BackLink />
    </main>
  );
}
