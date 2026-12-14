import "server-only";
import { del, list, put } from "@vercel/blob";
import type { ProjectCatalogEntry } from "./projectCatalog";
import { PROJECT_CATALOG } from "./projectCatalog";

const CATALOG_PATH = "jb-projects/catalog.json";
type CatalogState = { projects: ProjectCatalogEntry[]; overrides: ProjectCatalogEntry[]; deletedSlugs: string[] };

async function readState(): Promise<CatalogState> {
  const { blobs } = await list({ prefix: CATALOG_PATH, limit: 1 });
  if (!blobs.length) return { projects: [], overrides: [], deletedSlugs: [] };
  const response = await fetch(blobs[0].url, { cache: "no-store" });
  if (!response.ok) throw new Error("No se pudo leer el catálogo persistente de proyectos.");
  const value = await response.json();
  return Array.isArray(value) ? { projects: value, overrides: [], deletedSlugs: [] } : value as CatalogState;
}
async function writeState(state: CatalogState) {
  await put(CATALOG_PATH, JSON.stringify(state), { access: "public", contentType: "application/json", allowOverwrite: true, addRandomSuffix: false, cacheControlMaxAge: 60 });
}

export async function getUploadedProjects(): Promise<ProjectCatalogEntry[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)) return [];
  try {
    return (await readState()).projects;
  } catch (error) {
    console.error("Vercel Blob catalog read failed:", error);
    return [];
  }
}

export async function saveProject(project: ProjectCatalogEntry) {
  const state = await readState(); state.projects.unshift(project); state.deletedSlugs = state.deletedSlugs.filter((slug) => slug !== project.slug); await writeState(state);
}

export async function getAllProjects(): Promise<ProjectCatalogEntry[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)) return PROJECT_CATALOG;
  try {
    const state = await readState();
    const overridden = new Map(state.overrides.map((project) => [project.slug, project]));
    return [...state.projects, ...PROJECT_CATALOG.filter((project) => !state.deletedSlugs.includes(project.slug)).map((project) => overridden.get(project.slug) ?? project)];
  } catch { return PROJECT_CATALOG; }
}

export async function updateProject(slug: string, update: Partial<Pick<ProjectCatalogEntry, "name" | "tagline" | "cover" | "gallery">>) {
  const state = await readState();
  const base = [...state.projects, ...state.overrides, ...PROJECT_CATALOG].find((project) => project.slug === slug);
  if (!base || state.deletedSlugs.includes(slug)) return null;
  const updated = { ...base, ...update, slug };
  if (state.projects.some((project) => project.slug === slug)) state.projects = state.projects.map((project) => project.slug === slug ? updated : project);
  else if (state.overrides.some((project) => project.slug === slug)) state.overrides = state.overrides.map((project) => project.slug === slug ? updated : project);
  else state.overrides.push(updated);
  await writeState(state); return updated;
}

export async function removeProject(slug: string) {
  const state = await readState();
  const project = [...state.projects, ...state.overrides, ...PROJECT_CATALOG].find((item) => item.slug === slug);
  if (!project) return false;
  const managed = state.projects.some((item) => item.slug === slug);
  if (managed) {
    const { blobs } = await list({ prefix: `jb-projects/${slug}/` });
    if (blobs.length) await del(blobs.map((blob) => blob.url));
    state.projects = state.projects.filter((item) => item.slug !== slug);
  } else state.deletedSlugs = [...new Set([...state.deletedSlugs, slug])];
  state.overrides = state.overrides.filter((item) => item.slug !== slug);
  await writeState(state); return true;
}
