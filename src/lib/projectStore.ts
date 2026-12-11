import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ProjectCatalogEntry } from "./projectCatalog";

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_FILE = path.join(STORE_DIR, "projects.json");

export async function getUploadedProjects(): Promise<ProjectCatalogEntry[]> {
  try { return JSON.parse((await readFile(STORE_FILE, "utf8")).replace(/^\uFEFF/, "")) as ProjectCatalogEntry[]; }
  catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return []; throw error; }
}

export async function saveProject(project: ProjectCatalogEntry) {
  await mkdir(STORE_DIR, { recursive: true });
  const projects = await getUploadedProjects();
  projects.unshift(project);
  await writeFile(STORE_FILE, JSON.stringify(projects, null, 2), "utf8");
}
