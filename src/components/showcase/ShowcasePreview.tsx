import Container from "../layout/Container";
import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/lib/projects";

const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.slice(0, 4).map((project, index) => ({
  ...project,
  size: index === 1 ? "tall" : index === 2 ? "small" : "wide",
}));

function ProjectFrame({ project }: { project: (typeof FEATURED_PROJECTS)[number] }) {
  const frameSize =
    project.size === "tall"
      ? "min-h-[330px] lg:min-h-[430px]"
    : project.size === "small"
        ? "min-h-[330px] lg:min-h-[430px]"
        : "min-h-[340px] lg:min-h-[430px]";

  return (
    <Link
      href="/proyectos"
      className={`group relative block overflow-hidden rounded-[4px] bg-[var(--color-surface)] ${frameSize}`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(26,20,16,0.46),rgba(242,233,218,0.08),rgba(242,233,218,0.14))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_65%,rgba(123,2,5,0.26),transparent_38%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 md:px-7 md:pb-7">
        <div className="w-full max-w-[min(92%,620px)] rounded-[18px] border border-[var(--color-border-strong)] bg-[linear-gradient(135deg,rgba(255,248,236,0.74),rgba(242,233,218,0.50))] p-5 shadow-[0_24px_70px_rgba(74,48,30,0.16)] backdrop-blur-md transition duration-500 group-hover:border-[var(--color-accent)] group-hover:bg-[linear-gradient(135deg,rgba(255,248,236,0.84),rgba(242,233,218,0.58))] md:rounded-[22px] md:p-7">
          <p className="font-label mb-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {project.location} / {project.year}
          </p>
          <h3 className="font-title text-[clamp(1.5rem,2.7vw,2.9rem)] font-semibold leading-[0.95] text-[var(--color-text-main)]">
            {project.title}
          </h3>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{project.category}</p>
        </div>
      </div>
    </Link>
  );
}

export default function ShowcasePreview() {
  return (
    <section id="showcase" className="relative overflow-hidden bg-[var(--color-background)] section-padding">
      <Container>
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-label mb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Portfolio
            </p>
            <h2 className="font-title text-[clamp(2.4rem,5vw,5.4rem)] font-semibold leading-[0.9]">
              Selected Works
            </h2>
          </div>
          <Link
            href="/proyectos"
            className="font-label inline-flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-main)] transition-colors duration-300 hover:text-[var(--color-accent)]"
          >
            View archive
            <span className="text-lg leading-none text-[var(--color-accent)]">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ProjectFrame project={FEATURED_PROJECTS[0]} />
          </div>
          <div className="lg:col-span-4">
            <ProjectFrame project={FEATURED_PROJECTS[1]} />
          </div>
          <div className="lg:col-span-4">
            <ProjectFrame project={FEATURED_PROJECTS[2]} />
          </div>
          <div className="lg:col-span-8">
            <ProjectFrame project={FEATURED_PROJECTS[3]} />
          </div>
        </div>
      </Container>
    </section>
  );
}
