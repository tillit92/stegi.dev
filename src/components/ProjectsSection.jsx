import { ArrowUpRight, Github, Lock } from "lucide-react";
import { projects } from "../data/projects.js";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

const statusLabel = {
  Live: "Live",
  Development: "In development",
  "Coming Soon": "Coming soon",
};

const GITHUB_PROFILE = "https://github.com/tillit92";

const ProjectLinks = ({ project }) => {
  if (!project.demoUrl && !project.githubUrl && !project.repoPrivate) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
        >
          Live Demo
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-medium transition-[transform,border-color] duration-150 hover:border-foreground/30 active:scale-[0.97]"
        >
          <Github className="size-4" aria-hidden="true" />
          View on GitHub
        </a>
      )}
      {!project.githubUrl && project.repoPrivate && (
        <span className="inline-flex h-9 items-center gap-1.5 px-1 text-sm text-muted-foreground">
          <Lock className="size-3.5" aria-hidden="true" />
          Private repository
        </span>
      )}
    </div>
  );
};

// Feeds the pointer position to CSS so the spotlight follows the cursor without re-rendering
const trackPointer = (event) => {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
};

const ProjectCard = ({ project, wide }) => (
  <article
    onPointerMove={trackPointer}
    className={cn(
      "spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-200 hover:border-foreground/20",
      wide && "md:grid md:grid-cols-[1.35fr_1fr]"
    )}
  >
    <div
      className={cn(
        "relative m-2 aspect-[16/9] overflow-hidden rounded-2xl bg-muted",
        wide && "md:aspect-auto md:min-h-[360px]"
      )}
    >
      <img
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        width={project.imageSize.width}
        height={project.imageSize.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>

    <div className={cn("flex flex-1 flex-col gap-4 p-6", wide && "md:p-8")}>
      <div className="flex items-baseline justify-between gap-4">
        <h3
          className={cn(
            "font-semibold tracking-tight",
            wide ? "text-2xl" : "text-xl"
          )}
          translate="no"
        >
          {project.title}
        </h3>
        <span className="shrink-0 text-xs text-muted-foreground">
          {statusLabel[project.status] ?? project.status}
        </span>
      </div>

      <p className="leading-relaxed text-muted-foreground">
        {project.description}
      </p>

      {wide && project.highlights?.length > 0 && (
        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="text-primary" aria-hidden="true">
                +
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      )}

      {/* Tags and links share one footer so sibling cards line up at the bottom */}
      <div className="mt-auto flex flex-col gap-4 pt-2">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
              translate="no"
            >
              {tag}
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
);

export const ProjectsSection = () => {
  const rest = projects.length - 1;

  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title="Projects"
          description="Things I have built."
        />

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {projects.map((project, index) => {
            // Featured first tile, and a trailing odd tile, span both columns
            const wide = index === 0 || (rest % 2 === 1 && index === projects.length - 1);
            return (
              <Reveal
                key={project.id}
                delay={index === 0 ? 0 : 0.08}
                className={cn("h-full", wide && "md:col-span-2")}
              >
                <ProjectCard project={project} wide={wide} />
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-medium transition-[transform,border-color] duration-150 hover:border-foreground/30 active:scale-[0.97]"
          >
            <Github className="size-4" aria-hidden="true" />
            More on GitHub
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  );
};
