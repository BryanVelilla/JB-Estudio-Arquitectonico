import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { PROJECT_CATALOG } from "@/lib/projectCatalog";
import { getUploadedProjects } from "@/lib/projectStore";

export const dynamic = "force-dynamic";

function getMasonrySpan(index: number, total: number): "full" | "wide" | "half" | "narrow" {
  // If an odd tail sits right at the end after a pair, let the final image span full width
  const pattern = index % 5;
  if (index === total - 1 && (pattern === 1 || pattern === 3)) {
    return "full";
  }
  if (pattern === 0) return "full";
  if (pattern === 1) return "wide";
  if (pattern === 2) return "narrow";
  return "half";
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const projects = [...await getUploadedProjects(), ...PROJECT_CATALOG];
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <div className="pj-page">
      <SiteHeader active="proyectos" />

      <main>
        {/* Presentación full-screen con portada en grande */}
        <section className="pj-hero">
          <div className="pj-hero__media">
            <img src={project.cover} alt={project.name} />
            <div className="pj-hero__over">
              <p className="pj-hero__lead">{project.tagline}</p>
              <h1 className="pj-title">{project.name}</h1>
            </div>
            <Link className="pj-back" href="/proyectos">
              ← Todos los proyectos
            </Link>
          </div>
        </section>

        {/* Galería Masonry con imágenes grandes, poco espacio y bordes redondeados */}
        <section className="pj-gal" aria-label={`Galería de ${project.name}`}>
          <div className="pj-masonry">
            {project.gallery.map((src, i) => {
              const span = getMasonrySpan(i, project.gallery.length);
              return (
                <figure key={src} className={`pj-tile pj-tile--${span}`}>
                  <img
                    src={src}
                    alt={`${project.name} vista ${i + 1}`}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </figure>
              );
            })}
          </div>
        </section>

        {/* Próximo proyecto */}
        <Link className="pj-next" href={`/proyectos/${nextProject.slug}`}>
          <img src={nextProject.cover} alt={nextProject.name} />
          <span className="pj-next__k">Próximo proyecto →</span>
          <span className="pj-next__name">{nextProject.name}</span>
        </Link>

        <SiteFooter variant="light" />
      </main>
    </div>
  );
}
