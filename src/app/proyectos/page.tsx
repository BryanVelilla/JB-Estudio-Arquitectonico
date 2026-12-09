import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { PROJECT_CATALOG } from "@/lib/projectCatalog";

export default function ProjectsPage() {
  return (
    <div>
      <SiteHeader active="proyectos" />

      <main className="proj-page">
        <section className="proj-hero">
          <div className="proj-wrap">
            <h1>PROYECTOS</h1>
          </div>
        </section>

        <section className="proj-catalog">
          <div className="proj-wrap">
            <div className="proj-grid">
              {PROJECT_CATALOG.map((project) => (
                <Link
                  key={project.slug}
                  href={`/proyectos/${project.slug}`}
                  className="proj-card"
                  aria-label={`Ver proyecto ${project.name}`}
                >
                  <div className="proj-card__media">
                    <img src={project.cover} alt={project.name} loading="lazy" />
                    <span className="proj-card__tint" aria-hidden="true" />
                  </div>
                  <h2 className="proj-card__name">{project.name}</h2>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter variant="light" />
      </main>
    </div>
  );
}
