"use client";

import { useEffect, useState } from "react";

type Project = { slug: string; name: string; tagline: string; cover: string; gallery: string[] };

export default function AdminPanelPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("/api/projects").then((r) => r.json()).then(setProjects); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; setBusy(true); setError(""); setSuccess("");
    let response: Response;
    let result: { error?: string; project?: Project };
    try {
      response = await fetch("/api/admin/projects", { method: "POST", body: new FormData(form) });
      result = await response.json();
    } catch {
      setBusy(false); setError("No se pudo conectar con el almacenamiento. Revisa la configuración de Vercel Blob e inténtalo de nuevo."); return;
    }
    setBusy(false);
    if (!response.ok) { if (response.status === 401) window.location.assign("/admin"); else setError(result.error ?? "No se pudo guardar el proyecto."); return; }
    setSuccess("Proyecto publicado. Ya aparece en el sitio público.");
    form.reset();
    if (result.project) setProjects((current) => [result.project!, ...current]);
  }
  async function logout() { await fetch("/api/admin/login", { method: "DELETE" }); window.location.assign("/admin"); }

  return <main className="admin-shell admin-shell--panel"><header className="admin-panel-head"><div><span className="admin-kicker">JB Estudio Arquitectónico</span><h1>Proyectos</h1><p>Publica un proyecto y aparecerá en el inicio y el catálogo.</p></div><button className="admin-logout" onClick={logout}>Cerrar sesión</button></header><section className="admin-panel-grid"><form className="admin-card admin-project-form" onSubmit={submit}><h2>Nuevo proyecto</h2><label>Nombre<input name="name" required maxLength={80} /></label><label>Descripción breve<input name="tagline" required maxLength={140} /></label><label>Imagen de portada<input name="cover" type="file" accept="image/*" required /></label><label>Galería (puedes elegir varias)<input name="gallery" type="file" accept="image/*" multiple /></label><small>Imágenes hasta 12 MB cada una. Una portada y galería opcional.</small><button disabled={busy}>{busy ? "Publicando…" : "Publicar proyecto"}</button>{error && <p className="admin-error" role="alert">{error}</p>}{success && <p className="admin-success" role="status">{success}</p>}</form><div className="admin-project-list"><h2>Proyectos publicados ({projects.length})</h2>{projects.slice(0, 8).map((project) => <article key={project.slug}><img src={project.cover} alt=""/><div><strong>{project.name}</strong><span>{project.tagline}</span></div></article>)}</div></section></main>;
}
