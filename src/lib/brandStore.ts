import "server-only";
import { del, list, put } from "@vercel/blob";
import type { BrandCatalogEntry } from "./brandCatalog";
import { BRAND_CATALOG } from "./brandCatalog";

const CATALOG_PATH = "jb-brands/catalog.json";
type CatalogState = {
  brands: BrandCatalogEntry[];
  overrides: BrandCatalogEntry[];
  deletedSlugs: string[];
};

function hasBlobConfig(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  );
}

async function readState(): Promise<CatalogState> {
  const { blobs } = await list({ prefix: CATALOG_PATH, limit: 1 });
  if (!blobs.length) return { brands: [], overrides: [], deletedSlugs: [] };
  const response = await fetch(blobs[0].url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("No se pudo leer el catálogo persistente de diseños de marca.");
  }
  const value = await response.json();
  return Array.isArray(value)
    ? { brands: value, overrides: [], deletedSlugs: [] }
    : (value as CatalogState);
}

async function writeState(state: CatalogState) {
  await put(CATALOG_PATH, JSON.stringify(state), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
    cacheControlMaxAge: 60,
  });
}

export async function getUploadedBrands(): Promise<BrandCatalogEntry[]> {
  if (!hasBlobConfig()) return [];
  try {
    return (await readState()).brands;
  } catch (error) {
    console.error("Vercel Blob brands catalog read failed:", error);
    return [];
  }
}

export async function saveBrand(brand: BrandCatalogEntry) {
  const state = await readState();
  state.brands.unshift(brand);
  state.deletedSlugs = state.deletedSlugs.filter((slug) => slug !== brand.slug);
  await writeState(state);
}

export async function getAllBrands(): Promise<BrandCatalogEntry[]> {
  if (!hasBlobConfig()) return BRAND_CATALOG;
  try {
    const state = await readState();
    const overridden = new Map(state.overrides.map((brand) => [brand.slug, brand]));
    return [
      ...state.brands,
      ...BRAND_CATALOG.filter((brand) => !state.deletedSlugs.includes(brand.slug)).map(
        (brand) => overridden.get(brand.slug) ?? brand
      ),
    ];
  } catch {
    return BRAND_CATALOG;
  }
}

export async function updateBrand(
  slug: string,
  update: Partial<Pick<BrandCatalogEntry, "name" | "tagline" | "cover" | "gallery">>
) {
  const state = await readState();
  const base = [...state.brands, ...state.overrides, ...BRAND_CATALOG].find(
    (brand) => brand.slug === slug
  );
  if (!base || state.deletedSlugs.includes(slug)) return null;
  const updated = { ...base, ...update, slug };
  if (state.brands.some((brand) => brand.slug === slug)) {
    state.brands = state.brands.map((brand) => (brand.slug === slug ? updated : brand));
  } else if (state.overrides.some((brand) => brand.slug === slug)) {
    state.overrides = state.overrides.map((brand) => (brand.slug === slug ? updated : brand));
  } else {
    state.overrides.push(updated);
  }
  await writeState(state);
  return updated;
}

export async function removeBrand(slug: string) {
  const state = await readState();
  const brand = [...state.brands, ...state.overrides, ...BRAND_CATALOG].find(
    (item) => item.slug === slug
  );
  if (!brand) return false;
  const managed = state.brands.some((item) => item.slug === slug);
  if (managed) {
    const { blobs } = await list({ prefix: `jb-brands/${slug}/` });
    if (blobs.length) await del(blobs.map((blob) => blob.url));
    state.brands = state.brands.filter((item) => item.slug !== slug);
  } else {
    state.deletedSlugs = [...new Set([...state.deletedSlugs, slug])];
  }
  state.overrides = state.overrides.filter((item) => item.slug !== slug);
  await writeState(state);
  return true;
}
