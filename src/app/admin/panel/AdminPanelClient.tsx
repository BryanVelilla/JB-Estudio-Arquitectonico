"use client";

import { useEffect, useState } from "react";
import BrandLogo from "@/components/layout/BrandLogo";

type Project = { slug: string; name: string; tagline: string; cover: string; gallery: string[] };
type View = "dashboard" | "projects" | "calendar" | "upload";

const navItems: { id: View; label: string; icon: string }[] = [
  { id: "dashboard", label: "Resumen", icon: "⌂" },
  { id: "projects", label: "Proyectos", icon: "▧" },
  { id: "calendar", label: "Calendario", icon: "▦" },
  { id: "upload", label: "Nuevo proyecto", icon: "+" },
];

export default function AdminPanelPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [view, setView] = useState<View>("dashboard");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { fetch("/api/projects").then((r) => r.json()).then(setProjects).catch(() => setProjects([])); }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); const form = event.currentTarget; setBusy(true); setError(""); setSuccess("");
    let response: Response;
    let result: { error?: string; project?: Project };
    try {
      response = await fetch("/api/admin/projects", { method: "POST", body: new FormData(form) });
      result = await response.json();
    } catch {
      setBusy(false); setError("No se pudo conectar con el almacenamiento. Revisa Vercel Blob e inténtalo de nuevo."); return;
    }
    setBusy(false);
    if (!response.ok) { if (response.status === 401) window.location.assign("/admin"); else setError(result.error ?? "No se pudo guardar el proyecto."); return; }
    setSuccess("Proyecto publicado. Ya aparece en el sitio público."); form.reset();
    if (result.project) setProjects((current) => [result.project!, ...current]);
  }
  async function logout() { await fetch("/api/admin/login", { method: "DELETE" }); window.location.assign("/admin"); }

  return <main className="admin-dashboard">
    <aside className="admin-sidebar">
      <a className="admin-brand" href="/admin/panel"><BrandLogo/><span>JB ESTUDIO<small>ARQUITECTURA</small></span></a>
      <p className="admin-nav-caption">ESPACIO DE TRABAJO</p>
      <nav aria-label="Administración">
        {navItems.map((item) => <button key={item.id} className={view === item.id ? "active" : ""} onClick={() => { setView(item.id); setError(""); setSuccess(""); }}><span>{item.icon}</span>{item.label}{item.id === "calendar" && <small>PRONTO</small>}</button>)}
      </nav>
      <div className="admin-sidebar-foot"><span className="admin-status-dot"/> Sitio conectado <button onClick={logout}>Cerrar sesión ↗</button></div>
    </aside>

    <section className="admin-workspace">
      <header className="admin-topbar"><div><span>Administración</span><b>/</b><strong>{navItems.find((item) => item.id === view)?.label}</strong></div><div className="admin-user"><span className="admin-avatar">JB</span><span>Jorge Benítez<small>Administrador</small></span></div></header>
      <div className="admin-dashboard-content">
        <div className="admin-page-title"><div><span className="admin-kicker">JB Estudio Arquitectónico</span><h1>{view === "dashboard" ? "Panel general" : view === "projects" ? "Proyectos" : view === "calendar" ? "Calendario" : "Publicar proyecto"}</h1><p>{view === "calendar" ? "Planificación y fechas clave del estudio." : "Gestiona el contenido que se publica en el sitio."}</p></div>{view !== "upload" && <button className="admin-primary" onClick={() => setView("upload")}>+ Añadir proyecto</button>}</div>

        {view === "calendar" ? <div className="admin-placeholder"><span>▦</span><h2>Calendario de proyectos</h2><p>Este espacio queda preparado para organizar fechas, entregas y avances.</p><small>PRÓXIMAMENTE</small></div> : view === "upload" ? <form className="admin-upload-card" onSubmit={submit}>
          <div className="admin-upload-heading"><span className="admin-kicker">CATÁLOGO PÚBLICO</span><h2>Cuéntanos del proyecto</h2><p>Al publicar, aparecerá automáticamente en el inicio y en el catálogo público.</p></div>
          <div className="admin-form-grid"><label>Nombre del proyecto<input name="name" placeholder="Ej. Casa en el bosque" required maxLength={80}/></label><label>Descripción breve<input name="tagline" placeholder="Arquitectura residencial · JB Estudio" required maxLength={140}/></label></div>
          <label className="admin-dropzone"><span className="admin-upload-icon">↑</span><strong>Imagen de portada</strong><small>Selecciona una imagen principal (JPG, PNG o WebP)</small><input name="cover" type="file" accept="image/*" required/></label>
          <label className="admin-dropzone admin-dropzone--gallery"><span className="admin-upload-icon">＋</span><strong>Galería del proyecto <em>OPCIONAL</em></strong><small>Añade varias imágenes para la página de detalle</small><input name="gallery" type="file" accept="image/*" multiple/></label>
          <p className="admin-upload-hint">Máximo 4 MB entre todas las imágenes por publicación.</p>
          <div className="admin-upload-actions"><button type="button" className="admin-secondary" onClick={() => { setView("projects"); setError(""); setSuccess(""); }}>Cancelar</button><button className="admin-primary" disabled={busy}>{busy ? "Publicando…" : "Publicar proyecto ↗"}</button></div>
          {error && <p className="admin-error" role="alert">{error}</p>}{success && <p className="admin-success" role="status">{success}</p>}
        </form> : <>
          <div className="admin-stat-grid"><article><span>PROYECTOS PUBLICADOS</span><strong>{projects.length}</strong><small>En el catálogo del sitio</small></article><article><span>SECCIONES CONECTADAS</span><strong>03</strong><small>Inicio · Proyectos · Detalle</small></article><article className="admin-stat-accent"><span>ESTADO DEL SITIO</span><strong><i/> En línea</strong><small>Contenido sincronizado</small></article></div>
          <section className="admin-recent-card"><header><div><h2>{view === "dashboard" ? "Proyectos recientes" : "Todos los proyectos"}</h2><p>Los más recientes del catálogo público</p></div><button onClick={() => setView("projects")}>Ver todos →</button></header>{projects.length ? <div className="admin-project-table"><div className="admin-table-head"><span>PROYECTO</span><span>DESCRIPCIÓN</span><span>ESTADO</span></div>{(view === "dashboard" ? projects.slice(0, 6) : projects).map((project) => <article key={project.slug}><div className="admin-project-name"><img src={project.cover} alt=""/><strong>{project.name}</strong></div><span>{project.tagline}</span><span className="admin-published"><i/> Publicado</span></article>)}</div> : <div className="admin-empty">Aún no hay proyectos publicados.</div>}</section>
        </>}
      </div>
    </section>
  </main>;
}
