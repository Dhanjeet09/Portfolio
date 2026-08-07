import { projects, profile } from "@/lib/data";
import Reveal from "@/components/layout/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";
import { ArrowRightIcon } from "@/components/icons";

const githubUrl =
  profile.socials.find((social) => social.icon === "github")?.url ?? "#";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow={projects.eyebrow} title={projects.heading} />
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-label-caps text-label-caps font-semibold text-primary transition-opacity hover:opacity-80"
        >
          {projects.viewAllLabel}
          <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {projects.list.map((project, i) => (
          <Reveal key={project.title} delay={i * 100}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
