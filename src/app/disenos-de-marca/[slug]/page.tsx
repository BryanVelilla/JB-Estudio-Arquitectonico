import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { getAllBrands } from "@/lib/brandStore";

export const dynamic = "force-dynamic";

function getMasonrySpan(index: number, total: number): "full" | "wide" | "half" | "narrow" {
  const pattern = index % 5;
  if (index === total - 1 && (pattern === 1 || pattern === 3)) {
    return "full";
  }
  if (pattern === 0) return "full";
  if (pattern === 1) return "wide";
  if (pattern === 2) return "narrow";
  return "half";
}

export default async function BrandDesignDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const brands = await getAllBrands();
  const index = brands.findIndex((b) => b.slug === params.slug);
  if (index === -1) notFound();

  const brand = brands[index];
  const nextBrand = brands[(index + 1) % brands.length];

  return (
    <div className="pj-page">
      <SiteHeader active="marcas" />

      <main>
        <section className="pj-hero">
          <div className="pj-hero__media">
            <img src={brand.cover} alt={brand.name} />
            <div className="pj-hero__over">
              <p className="pj-hero__lead">{brand.tagline}</p>
              <h1 className="pj-title">{brand.name}</h1>
            </div>
            <Link className="pj-back" href="/disenos-de-marca">
              ← Todos los diseños
            </Link>
          </div>
        </section>

        <section className="pj-gal" aria-label={`Galería de ${brand.name}`}>
          <div className="pj-masonry">
            {brand.gallery.map((src, i) => {
              const span = getMasonrySpan(i, brand.gallery.length);
              return (
                <figure key={src} className={`pj-tile pj-tile--${span}`}>
                  <img
                    src={src}
                    alt={`${brand.name} vista ${i + 1}`}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </figure>
              );
            })}
          </div>
        </section>

        <Link className="pj-next" href={`/disenos-de-marca/${nextBrand.slug}`}>
          <img src={nextBrand.cover} alt={nextBrand.name} />
          <span className="pj-next__k">Próximo diseño →</span>
          <span className="pj-next__name">{nextBrand.name}</span>
        </Link>

        <SiteFooter variant="light" />
      </main>
    </div>
  );
}
