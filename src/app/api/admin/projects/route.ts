import { put } from "@vercel/blob";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { saveProject } from "@/lib/projectStore";
import { getUploadedProjects } from "@/lib/projectStore";
import { PROJECT_CATALOG } from "@/lib/projectCatalog";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isAuthenticated(request)) return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN && !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)) {
    return NextResponse.json({ error: "El almacenamiento Vercel Blob no está conectado. Configura BLOB_READ_WRITE_TOKEN y vuelve a desplegar." }, { status: 503 });
  }
  const form = await request.formData();
  const name = String(form.get("name") ?? "").trim();
  const tagline = String(form.get("tagline") ?? "").trim();
  const cover = form.get("cover");
  const gallery = form.getAll("gallery");
  if (!name || !tagline || !(cover instanceof File) || !cover.size) return NextResponse.json({ error: "Completa el nombre, descripción y portada." }, { status: 400 });
  const files = [cover, ...gallery.filter((file): file is File => file instanceof File && file.size > 0)];
  if (files.some((file) => !file.type.startsWith("image/") || file.size > 4 * 1024 * 1024) || files.reduce((total, file) => total + file.size, 0) > 4 * 1024 * 1024) return NextResponse.json({ error: "El conjunto de imágenes debe pesar máximo 4 MB por publicación en Vercel." }, { status: 413 });
  const slug = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const existing = [...PROJECT_CATALOG, ...await getUploadedProjects()];
  if (existing.some((project) => project.slug === slug)) return NextResponse.json({ error: "Ya existe un proyecto con ese nombre." }, { status: 409 });
  const urls: string[] = [];
  for (const [index, file] of files.entries()) {
    const ext = path.extname(file.name).toLowerCase().replace(/[^.a-z0-9]/g, "") || ".jpg";
    const filename = `${index === 0 ? "portada" : `galeria-${index}`}${ext}`;
    const blob = await put(`jb-projects/${slug}/${filename}`, file, { access: "public", addRandomSuffix: true, contentType: file.type });
    urls.push(blob.url);
  }
  const project = { slug, name, tagline, cover: urls[0], gallery: urls.slice(1) };
  try {
    await saveProject(project);
    return NextResponse.json({ success: true, project }, { status: 201 });
  } catch (error) {
    console.error("Project catalog save failed:", error);
    return NextResponse.json({ error: "Las imágenes se cargaron, pero no se pudo actualizar el catálogo. Verifica el almacenamiento Blob." }, { status: 503 });
  }
}
