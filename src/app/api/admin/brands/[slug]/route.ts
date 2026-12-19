import { del, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/adminAuth";
import { getAllBrands, removeBrand, updateBrand } from "@/lib/brandStore";

export const runtime = "nodejs";

export async function PATCH(request: NextRequest, { params }: { params: { slug: string } }) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }
  if (
    !process.env.BLOB_READ_WRITE_TOKEN &&
    !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  ) {
    return NextResponse.json(
      { error: "Configura Vercel Blob para editar diseños de marca." },
      { status: 503 }
    );
  }
  const form = await request.formData();
  const current = (await getAllBrands()).find((brand) => brand.slug === params.slug);
  if (!current) {
    return NextResponse.json({ error: "No se encontró el diseño de marca." }, { status: 404 });
  }
  const removeGallery = JSON.parse(String(form.get("removeGallery") ?? "[]")) as string[];
  const removed = current.gallery.filter((url) => removeGallery.includes(url));
  const remaining = current.gallery.filter((url) => !removeGallery.includes(url));
  const additions = form
    .getAll("gallery")
    .filter((file): file is File => file instanceof File && file.size > 0);
  const cover = form.get("cover");
  const files = [...(cover instanceof File && cover.size ? [cover] : []), ...additions];
  if (
    files.some((file) => !file.type.startsWith("image/")) ||
    files.reduce((sum, file) => sum + file.size, 0) > 4 * 1024 * 1024
  ) {
    return NextResponse.json(
      { error: "Las imágenes añadidas en cada solicitud deben sumar máximo 4 MB." },
      { status: 413 }
    );
  }
  const uploaded: string[] = [];
  for (const [index, file] of files.entries()) {
    const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
    const blob = await put(
      `jb-brands/${params.slug}/edit-${Date.now()}-${index}.${ext}`,
      file,
      { access: "public", addRandomSuffix: true, contentType: file.type }
    );
    uploaded.push(blob.url);
  }
  const updated = await updateBrand(params.slug, {
    name: String(form.get("name") ?? current.name).trim() || current.name,
    tagline: String(form.get("tagline") ?? current.tagline).trim() || current.tagline,
    cover: cover instanceof File && cover.size ? uploaded[0] : current.cover,
    gallery: [...remaining, ...uploaded.slice(cover instanceof File && cover.size ? 1 : 0)],
  });
  const blobImagesToDelete = removed.filter((url) => url.includes(".blob.vercel-storage.com/"));
  if (blobImagesToDelete.length) await del(blobImagesToDelete);
  return NextResponse.json({ success: true, brand: updated });
}

export async function DELETE(request: NextRequest, { params }: { params: { slug: string } }) {
  if (!isAuthenticated(request)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }
  if (
    !process.env.BLOB_READ_WRITE_TOKEN &&
    !(process.env.VERCEL_OIDC_TOKEN && process.env.BLOB_STORE_ID)
  ) {
    return NextResponse.json(
      { error: "Configura Vercel Blob para eliminar diseños de marca." },
      { status: 503 }
    );
  }
  const deleted = await removeBrand(params.slug);
  return deleted
    ? NextResponse.json({ success: true })
    : NextResponse.json({ error: "No se encontró el diseño de marca." }, { status: 404 });
}
