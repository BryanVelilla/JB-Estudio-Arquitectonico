"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BrandCatalogEntry } from "@/lib/brandCatalog";

export type BrandDesignItem = {
  name: string;
  category: string;
  image: string;
  href?: string;
};

type BrandDesignsSectionProps = {
  items?: BrandDesignItem[];
};

const DEFAULT_BRAND_ITEMS: BrandDesignItem[] = [
  {
    name: "Barril Parrilla",
    category: "Identidad visual · Diseño de marca",
    image: "/ImagenesDiseñoDeMarca/BarrilParrilla/BPPresentacion.jpg",
    href: "/disenos-de-marca/barril-parrilla",
  },
  {
    name: "Eljaiek",
    category: "Branding comercial · Diseño de marca",
    image: "/ImagenesDiseñoDeMarca/Eljaiek/EKPresentacion.jpg",
    href: "/disenos-de-marca/eljaiek",
  },
  {
    name: "Museo Futbolero",
    category: "Sistema de marca · Diseño gráfico",
    image: "/ImagenesDiseñoDeMarca/MuseoFutbolero/MFPresentacion.jpg",
    href: "/disenos-de-marca/museo-futbolero",
  },
  {
    name: "Philo",
    category: "Dirección gráfica · Diseño de marca",
    image: "/ImagenesDiseñoDeMarca/Philo/PMPresentacion.jpg",
    href: "/disenos-de-marca/philo",
  },
];

function BrandCard({ item }: { item: BrandDesignItem }) {
  const inner = (
    <>
      <img src={item.image} alt={`${item.name} — ${item.category}`} loading="lazy" />
      <span className="brand-design-card__scrim" aria-hidden="true" />
      <div className="brand-design-card__meta">
        <strong>{item.name}</strong>
        <span> — {item.category}</span>
      </div>
    </>
  );

  if (item.href) {
    return (
      <Link className="brand-design-card" href={item.href}>
        {inner}
      </Link>
    );
  }

  return <article className="brand-design-card">{inner}</article>;
}

export default function BrandDesignsSection({ items }: BrandDesignsSectionProps) {
  const [liveItems, setLiveItems] = useState<BrandDesignItem[]>(items ?? DEFAULT_BRAND_ITEMS);

  useEffect(() => {
    if (items && items.length) return;
    fetch("/api/brands", { cache: "no-store" })
      .then((res) => res.json())
      .then((catalog: BrandCatalogEntry[]) => {
        if (Array.isArray(catalog) && catalog.length >= 2) {
          setLiveItems(
            catalog.map((brand) => ({
              name: brand.name,
              category: brand.tagline,
              image: brand.cover,
              href: `/disenos-de-marca/${brand.slug}`,
            }))
          );
        }
      })
      .catch(() => undefined);
  }, [items]);

  const baseUp = liveItems.filter((_, i) => i % 2 === 0);
  const baseDown = liveItems.filter((_, i) => i % 2 === 1);
  const colUp = baseUp.length < 4 ? [...baseUp, ...baseUp] : baseUp;
  const colDown = baseDown.length < 4 ? [...baseDown, ...baseDown] : baseDown;

  return (
    <section
      className="brand-designs-section"
      id="disenos-de-marca"
      aria-labelledby="disenos-de-marca-titulo"
    >
      <div className="brand-designs-header">
        <h2 id="disenos-de-marca-titulo">
          Diseños de <em>Marca</em>
        </h2>
      </div>

      <div className="brand-marquee" aria-label="Galería vertical de diseños de marca">
        <div className="brand-marquee__fade brand-marquee__fade--top" aria-hidden="true" />
        <div className="brand-marquee__fade brand-marquee__fade--bottom" aria-hidden="true" />

        <div className="brand-marquee__col">
          <div className="brand-marquee__track brand-marquee__track--up">
            {colUp.map((item, idx) => (
              <BrandCard key={`up-a-${item.name}-${idx}`} item={item} />
            ))}
            {colUp.map((item, idx) => (
              <BrandCard key={`up-b-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        <div className="brand-marquee__col">
          <div className="brand-marquee__track brand-marquee__track--down">
            {colDown.map((item, idx) => (
              <BrandCard key={`down-a-${item.name}-${idx}`} item={item} />
            ))}
            {colDown.map((item, idx) => (
              <BrandCard key={`down-b-${item.name}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
