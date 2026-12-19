import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { getAllBrands } from "@/lib/brandStore";

export const dynamic = "force-dynamic";

export default async function BrandDesignsPage() {
  const brands = await getAllBrands();
  return (
    <div>
      <SiteHeader active="marcas" />

      <main className="proj-page">
        <section className="proj-hero">
          <div className="proj-wrap">
            <h1>DISEÑOS DE MARCA</h1>
          </div>
        </section>

        <section className="proj-catalog">
          <div className="proj-wrap">
            <div className="proj-grid">
              {brands.map((brand) => (
                <Link
                  key={brand.slug}
                  href={`/disenos-de-marca/${brand.slug}`}
                  className="proj-card"
                  aria-label={`Ver diseño de marca ${brand.name}`}
                >
                  <div className="proj-card__media">
                    <img src={brand.cover} alt={brand.name} loading="lazy" />
                    <span className="proj-card__tint" aria-hidden="true" />
                  </div>
                  <h2 className="proj-card__name">{brand.name}</h2>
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
