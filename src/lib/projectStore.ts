import "server-only";
import { list, put } from "@vercel/blob";
import type { ProjectCatalogEntry } from "./projectCatalog";

const CATALOG_PATH = "jb-projects/catalog.json";

export async function getUploadedProjects(): Promise<ProjectCatalogEntry[]> {
  if (!process.env.BLOB_READ_WRITE_TOKEN && !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)) return [];
  try {
    const { blobs } = await list({ prefix: CATALOG_PATH, limit: 1 });
    if (!blobs.length) return [];
    const response = await fetch(blobs[0].url, { cache: "no-store" });
    if (!response.ok) throw new Error("No se pudo leer el catálogo persistente de proyectos.");
    return await response.json() as ProjectCatalogEntry[];
  } catch (error) {
    console.error("Vercel Blob catalog read failed:", error);
    return [];
  }
}

export async function saveProject(project: ProjectCatalogEntry) {
  const projects = await getUploadedProjects();
  projects.unshift(project);
  await put(CATALOG_PATH, JSON.stringify(projects), { access: "public", contentType: "application/json", allowOverwrite: true, addRandomSuffix: false, cacheControlMaxAge: 60 });
}
