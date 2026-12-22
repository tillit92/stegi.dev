import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { projects } from "../data/projects.js";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

const GITHUB_PROFILE = "https://github.com/tillit92";

// Short pause before hover switches the preview, so crossing other rows
// on the way to the links does not change the project
const HOVER_DELAY = 110;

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
          {project.demoLabel ?? "Live demo"}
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
        <span className="inline-flex h-9 items-center gap-1.5 text-sm text-muted-foreground">
          <Lock className="size-3.5" aria-hidden="true" />
          Private repository
        </span>
      )}
    </div>
  );
};

// Same stage for every project: websites in a plain window,
// apps as two phones next to their logo
const ProjectMedia = ({ project }) => (
  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-border bg-muted">
    {project.phones ? (
      <div className="flex size-full items-center justify-between gap-[4%] pr-[8%] pl-[3%]">
        <div
          className={cn(
            "relative h-[94%] shrink-0",
            project.phones.length > 1 ? "w-[54%]" : "w-[38%]"
          )}
        >
          {project.phones.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`${project.title} app, screen ${index + 1}`}
              width={560}
              height={1108}
              loading="lazy"
              decoding="async"
              className={cn(
                "absolute h-full w-auto max-w-none",
                index === 0 ? "top-0 left-0 z-10" : "top-[7%] right-0 h-[86%]"
              )}
            />
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center gap-3 md:gap-5" aria-hidden="true">
          <img
            src={project.logo}
            alt=""
                        loading="lazy"
            decoding="async"
            className={cn(
              "h-auto",
              project.logoIsIcon ? "w-[72%] max-w-44 rounded-[22%]" : "w-[52%] max-w-32"
            )}
          />
          {project.wordmark && (
            <span
              className="text-3xl leading-none font-extrabold tracking-[-0.055em] whitespace-nowrap sm:text-5xl"
              translate="no"
            >
              {project.wordmark}
            </span>
          )}
          {project.wordmarkImage && (
            <img
              src={project.wordmarkImage}
              alt=""
              width={476}
              height={152}
              loading="lazy"
              decoding="async"
              className="h-auto w-[78%] max-w-48"
            />
          )}
        </div>
      </div>
    ) : (
      <div className="w-[88%] overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex h-5 items-center gap-1.5 px-3 md:h-6" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-foreground/20" />
          <span className="size-1.5 rounded-full bg-foreground/20" />
          <span className="size-1.5 rounded-full bg-foreground/20" />
        </div>
        <img
          src={project.screen}
          alt={`Screenshot of ${project.title}`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] h-auto w-full object-cover object-top"
        />
      </div>
    )}
  </div>
);

const ProjectDetails = ({ project }) => (
  <>
    <ProjectMedia project={project} />
    <p className="mt-6 max-w-[58ch] leading-relaxed text-muted-foreground">
      {project.description}
    </p>
    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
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
    <div className="mt-5">
      <ProjectLinks project={project} />
    </div>
  </>
);

const DESKTOP = "(min-width: 1024px)";

const subscribeDesktop = (onChange) => {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// One DOM for all sizes: below lg the details open under the name (accordion),
// from lg they are stacked in the right column and cross-fade.
export const ProjectsSection = () => {
  // null = everything closed (possible below lg only); lg then shows the first one
  const [activeId, setActiveId] = useState(projects[0].id);
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => true // prerendered HTML
  );
  const hoverTimer = useRef();

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const shownId = isDesktop ? (activeId ?? projects[0].id) : activeId;

  const select = (id) => {
    clearTimeout(hoverTimer.current);
    setActiveId(!isDesktop && id === activeId ? null : id);
  };

  const hover = (event, id) => {
    if (!isDesktop || event.pointerType !== "mouse") return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActiveId(id), HOVER_DELAY);
  };

  return (
    <section id="projects" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title="Projects"
          description="Things I have built."
        />

        <Reveal>
          <ul
            style={
              isDesktop
                ? { gridTemplateRows: `repeat(${projects.length}, auto) 1fr` }
                : undefined
            }
            className="border-t border-border lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-x-16 lg:border-t-0"
          >
            {projects.map((project) => {
              const active = project.id === shownId;
              return (
                <li key={project.id} className="border-b border-border lg:contents">
                  <h3 className="lg:col-start-1 lg:border-b lg:border-border">
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-controls={`project-${project.id}`}
                      onClick={() => select(project.id)}
                      onPointerEnter={(event) => hover(event, project.id)}
                      onPointerLeave={() => clearTimeout(hoverTimer.current)}
                      className={cn(
                        "focus-ring flex w-full cursor-pointer items-baseline justify-between gap-4 rounded-lg py-5 text-left transition-colors duration-200 lg:py-6",
                        active
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span
                        className="text-2xl font-semibold tracking-tight md:text-3xl"
                        translate="no"
                      >
                        {project.title}
                      </span>
                      <span className="shrink-0 text-sm text-muted-foreground">
                        {project.type}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`project-${project.id}`}
                    style={isDesktop ? { gridRow: `1 / span ${projects.length + 1}` } : undefined}
                    inert={active ? undefined : ""}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                      "lg:col-start-2 lg:grid-rows-[1fr] lg:self-start",
                      active
                        ? "visible grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="min-h-0 overflow-hidden lg:overflow-visible">
                      <div className="pt-1 pb-8 lg:p-0">
                        <ProjectDetails project={project} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal className="mt-14 flex justify-center md:mt-20">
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
