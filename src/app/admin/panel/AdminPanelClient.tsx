"use client";

import { useEffect, useMemo, useState } from "react";
import BrandLogo from "@/components/layout/BrandLogo";

type Project = { slug: string; name: string; tagline: string; cover: string; gallery: string[] };
type View = "dashboard" | "projects" | "edit" | "upload";

const navItems: { id: View; label: string; icon: string }[] = [
  { id: "dashboard", label: "Resumen", icon: "⌂" },
  { id: "projects", label: "Proyectos", icon: "◫" },
  { id: "edit", label: "Editar", icon: "✎" },
  { id: "upload", label: "Nuevo", icon: "+" },
];

export default function AdminPanelPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [view, setView] = useState<View>("dashboard");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const [removeGallery, setRemoveGallery] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then(setProjects)
      .catch(() => setProjects([]));
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
    );
  }, [projects, query]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setError("");
    setSuccess("");
    let response: Response;
    let result: { error?: string; project?: Project };
    try {
      response = await fetch("/api/admin/projects", { method: "POST", body: new FormData(form) });
      result = await response.json();
    } catch {
      setBusy(false);
      setError("No se pudo conectar con el almacenamiento. Revisa Vercel Blob e inténtalo de nuevo.");
      return;
    }
    setBusy(false);
    if (!response.ok) {
      if (response.status === 401) window.location.assign("/admin");
      else setError(result.error ?? "No se pudo guardar el proyecto.");
      return;
    }
    setSuccess("Proyecto publicado. Ya aparece en el sitio público.");
    form.reset();
    if (result.project) setProjects((current) => [result.project!, ...current]);
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.assign("/admin");
  }

  async function editSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    const form = event.currentTarget;
    setBusy(true);
    setError("");
    setSuccess("");
    const data = new FormData(form);
    data.append("removeGallery", JSON.stringify(removeGallery));
    try {
      const response = await fetch(`/api/admin/projects/${selected.slug}`, {
        method: "PATCH",
        body: data,
      });
      const result = await response.json();
      if (!response.ok) {
        if (response.status === 401) window.location.assign("/admin");
        else setError(result.error ?? "No se pudo actualizar el proyecto.");
        return;
      }
      setProjects((items) =>
        items.map((project) => (project.slug === selected.slug ? result.project : project))
      );
      setSelected(result.project);
      setRemoveGallery([]);
      setSuccess("Cambios guardados.");
    } catch {
      setError("No se pudo conectar con el almacenamiento.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteProject(project: Project) {
    if (!window.confirm(`¿Eliminar “${project.name}” del sitio? Esta acción no se puede deshacer.`))
      return;
    setError("");
    setSuccess("");
    try {
      const response = await fetch(`/api/admin/projects/${project.slug}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "No se pudo eliminar el proyecto.");
        return;
      }
      setProjects((items) => items.filter((item) => item.slug !== project.slug));
      setSelected(null);
      setView("projects");
      setSuccess(`“${project.name}” fue retirado del sitio.`);
    } catch {
      setError("No se pudo conectar con el almacenamiento.");
    }
  }

  return (
    <main className="admin-dashboard">
      <div className="admin-frame">
        <aside className="admin-sidebar">
          <a className="admin-brand" href="/admin/panel">
            <span className="admin-brand__mark">
              <BrandLogo />
            </span>
            <span className="admin-brand__text">
              JB ESTUDIO
              <small>ARQUITECTURA</small>
            </span>
          </a>

          <nav className="admin-nav" aria-label="Administración">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={view === item.id ? "active" : ""}
                onClick={() => {
                  setView(item.id);
                  setError("");
                  setSuccess("");
                }}
              >
                <span className="admin-nav__icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="admin-nav__label">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="admin-sidebar-foot">
            <div className="admin-status-pill">
              <span className="admin-status-dot" />
              <span>Sitio en línea</span>
            </div>
            <button className="admin-logout-btn" onClick={logout}>
              <span>⎋</span> Cerrar sesión
            </button>
          </div>
        </aside>

        <section className="admin-workspace">
          <header className="admin-topbar">
            <div className="admin-greeting">
              <h1>Hola, Jorge</h1>
              <p>Bienvenido de nuevo al panel del estudio</p>
            </div>

            <div className="admin-topbar__actions">
              <label className="admin-search">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  placeholder="Buscar proyecto…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>

              {view !== "upload" && (
                <button className="admin-primary" onClick={() => setView("upload")}>
                  <span>+</span> Añadir proyecto
                </button>
              )}

              <div className="admin-user" title="Jorge Benítez · Administrador">
                <span className="admin-avatar">JB</span>
              </div>
            </div>
          </header>

          <div className="admin-dashboard-content">
            {view === "edit" ? (
              selected ? (
                <form className="admin-upload-card" onSubmit={editSubmit}>
                  <div className="admin-upload-heading">
                    <span className="admin-kicker">GESTIÓN DE CONTENIDO</span>
                    <h2>Editar {selected.name}</h2>
                    <p>Actualiza los datos, cambia la portada o administra la galería.</p>
                  </div>
                  <div className="admin-form-grid">
                    <label>
                      Nombre del proyecto
                      <input name="name" defaultValue={selected.name} required maxLength={80} />
                    </label>
                    <label>
                      Descripción breve
                      <input name="tagline" defaultValue={selected.tagline} required maxLength={140} />
                    </label>
                  </div>
                  <label className="admin-dropzone">
                    <img className="admin-cover-preview" src={selected.cover} alt="Portada actual" />
                    <strong>Cambiar portada (opcional)</strong>
                    <input name="cover" type="file" accept="image/*" />
                  </label>
                  <label className="admin-dropzone admin-dropzone--gallery">
                    <strong>Agregar imágenes a la galería</strong>
                    <small>Se anexan sin reemplazar las imágenes existentes. Máximo 4 MB por solicitud.</small>
                    <input name="gallery" type="file" accept="image/*" multiple />
                  </label>
                  <div className="admin-gallery-grid">
                    {selected.gallery.map((url) => (
                      <figure key={url} className={removeGallery.includes(url) ? "marked-remove" : ""}>
                        <img src={url} alt="Imagen de galería" />
                        <button
                          type="button"
                          onClick={() =>
                            setRemoveGallery((items) =>
                              items.includes(url) ? items.filter((item) => item !== url) : [...items, url]
                            )
                          }
                        >
                          {removeGallery.includes(url) ? "Conservar" : "Eliminar"}
                        </button>
                      </figure>
                    ))}
                  </div>
                  <div className="admin-upload-actions">
                    <button
                      type="button"
                      className="admin-secondary"
                      onClick={() => {
                        setSelected(null);
                        setView("projects");
                      }}
                    >
                      Volver
                    </button>
                    <button
                      type="button"
                      className="admin-danger"
                      onClick={() => deleteProject(selected)}
                    >
                      Eliminar proyecto
                    </button>
                    <button className="admin-primary" disabled={busy}>
                      {busy ? "Guardando…" : "Guardar cambios ↗"}
                    </button>
                  </div>
                  {error && (
                    <p className="admin-error" role="alert">
                      {error}
                    </p>
                  )}
                  {success && (
                    <p className="admin-success" role="status">
                      {success}
                    </p>
                  )}
                </form>
              ) : (
                <section className="admin-bento-card">
                  <header className="admin-card-head">
                    <div>
                      <h2>Selecciona un proyecto</h2>
                      <p>Elige cuál quieres actualizar o retirar del catálogo</p>
                    </div>
                  </header>
                  <div className="admin-project-table">
                    {filteredProjects.map((project) => (
                      <article key={project.slug}>
                        <div className="admin-project-name">
                          <img src={project.cover} alt="" />
                          <strong>{project.name}</strong>
                        </div>
                        <span>{project.tagline}</span>
                        <button
                          className="admin-row-edit"
                          onClick={() => {
                            setSelected(project);
                            setRemoveGallery([]);
                            setError("");
                            setSuccess("");
                          }}
                        >
                          Editar →
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )
            ) : view === "upload" ? (
              <form className="admin-upload-card" onSubmit={submit}>
                <div className="admin-upload-heading">
                  <span className="admin-kicker">CATÁLOGO PÚBLICO</span>
                  <h2>Cuéntanos del proyecto</h2>
                  <p>Al publicar, aparecerá automáticamente en el inicio y en el catálogo público.</p>
                </div>
                <div className="admin-form-grid">
                  <label>
                    Nombre del proyecto
                    <input name="name" placeholder="Ej. Casa en el bosque" required maxLength={80} />
                  </label>
                  <label>
                    Descripción breve
                    <input
                      name="tagline"
                      placeholder="Arquitectura residencial · JB Estudio"
                      required
                      maxLength={140}
                    />
                  </label>
                </div>
                <label className="admin-dropzone">
                  <span className="admin-upload-icon">↑</span>
                  <strong>Imagen de portada</strong>
                  <small>Selecciona una imagen principal (JPG, PNG o WebP)</small>
                  <input name="cover" type="file" accept="image/*" required />
                </label>
                <label className="admin-dropzone admin-dropzone--gallery">
                  <span className="admin-upload-icon">＋</span>
                  <strong>
                    Galería del proyecto <em>OPCIONAL</em>
                  </strong>
                  <small>Añade varias imágenes para la página de detalle</small>
                  <input name="gallery" type="file" accept="image/*" multiple />
                </label>
                <p className="admin-upload-hint">Máximo 4 MB entre todas las imágenes por publicación.</p>
                <div className="admin-upload-actions">
                  <button
                    type="button"
                    className="admin-secondary"
                    onClick={() => {
                      setView("projects");
                      setError("");
                      setSuccess("");
                    }}
                  >
                    Cancelar
                  </button>
                  <button className="admin-primary" disabled={busy}>
                    {busy ? "Publicando…" : "Publicar proyecto ↗"}
                  </button>
                </div>
                {error && (
                  <p className="admin-error" role="alert">
                    {error}
                  </p>
                )}
                {success && (
                  <p className="admin-success" role="status">
                    {success}
                  </p>
                )}
              </form>
            ) : view === "projects" ? (
              <section className="admin-bento-card">
                <header className="admin-card-head">
                  <div>
                    <h2>Todos los proyectos ({filteredProjects.length})</h2>
                    <p>Catálogo completo publicado en el sitio</p>
                  </div>
                  <button className="admin-link-btn" onClick={() => setView("upload")}>
                    + Nuevo proyecto
                  </button>
                </header>
                {filteredProjects.length ? (
                  <div className="admin-project-table">
                    <div className="admin-table-head">
                      <span>PROYECTO</span>
                      <span>DESCRIPCIÓN</span>
                      <span>ACCIÓN</span>
                    </div>
                    {filteredProjects.map((project) => (
                      <article key={project.slug}>
                        <div className="admin-project-name">
                          <img src={project.cover} alt="" />
                          <strong>{project.name}</strong>
                        </div>
                        <span>{project.tagline}</span>
                        <button
                          className="admin-row-edit"
                          onClick={() => {
                            setSelected(project);
                            setView("edit");
                            setRemoveGallery([]);
                          }}
                        >
                          Editar →
                        </button>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="admin-empty">No se encontraron proyectos.</div>
                )}
              </section>
            ) : (
              /* DASHBOARD BENTO VIEW (Componentes reales redistribuidos) */
              <div className="admin-bento">
                {/* Row 1: Quick Projects | Stacked Stat Cards */}
                <div className="admin-bento-top admin-bento-top--clean">
                  <section className="admin-bento-card admin-quick-projects">
                    <header className="admin-card-head">
                      <h2>Proyectos</h2>
                      <button className="admin-link-btn" onClick={() => setView("projects")}>
                        Ver todos
                      </button>
                    </header>
                    <div className="admin-quick-list">
                      {filteredProjects.slice(0, 3).map((project) => (
                        <button
                          key={project.slug}
                          className="admin-quick-item"
                          onClick={() => {
                            setSelected(project);
                            setView("edit");
                            setRemoveGallery([]);
                          }}
                        >
                          <img src={project.cover} alt="" />
                          <div>
                            <strong>{project.name}</strong>
                            <small>{project.gallery.length} imágenes en galería</small>
                          </div>
                        </button>
                      ))}
                      {filteredProjects.length === 0 && (
                        <p className="admin-empty-inline">Sin proyectos aún.</p>
                      )}
                    </div>
                  </section>

                  <div className="admin-stat-stack">
                    <article className="admin-stat-card admin-stat-card--accent">
                      <div>
                        <span className="admin-stat-dot" />
                        <strong>{projects.length}+</strong>
                        <small>Proyectos publicados</small>
                      </div>
                      <svg className="admin-mini-bars" viewBox="0 0 48 36" aria-hidden="true">
                        <rect x="4" y="16" width="5" height="16" rx="2.5" />
                        <rect x="16" y="8" width="5" height="24" rx="2.5" />
                        <rect x="28" y="12" width="5" height="20" rx="2.5" />
                        <rect x="40" y="4" width="5" height="28" rx="2.5" />
                      </svg>
                    </article>

                    <article className="admin-stat-card admin-stat-card--dark">
                      <div>
                        <span className="admin-stat-dot" />
                        <strong>03</strong>
                        <small>Secciones conectadas</small>
                      </div>
                      <svg className="admin-mini-bars" viewBox="0 0 48 36" aria-hidden="true">
                        <rect x="4" y="12" width="5" height="20" rx="2.5" />
                        <rect x="16" y="18" width="5" height="14" rx="2.5" />
                        <rect x="28" y="6" width="5" height="26" rx="2.5" />
                        <rect x="40" y="14" width="5" height="18" rx="2.5" />
                      </svg>
                    </article>
                  </div>
                </div>

                {/* Row 2: Recent Projects Table | Studio Status */}
                <div className="admin-bento-bot">
                  <section className="admin-bento-card">
                    <header className="admin-card-head">
                      <div>
                        <h2>Proyectos recientes</h2>
                        <p>Los más recientes del catálogo público</p>
                      </div>
                      <button className="admin-link-btn" onClick={() => setView("projects")}>
                        Ver todos →
                      </button>
                    </header>
                    {filteredProjects.length ? (
                      <div className="admin-project-table">
                        {filteredProjects.slice(0, 4).map((project) => (
                          <article key={project.slug}>
                            <div className="admin-project-name">
                              <img src={project.cover} alt="" />
                              <strong>{project.name}</strong>
                            </div>
                            <span>{project.tagline}</span>
                            <button
                              className="admin-row-edit"
                              onClick={() => {
                                setSelected(project);
                                setView("edit");
                                setRemoveGallery([]);
                              }}
                            >
                              Editar →
                            </button>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="admin-empty">Aún no hay proyectos publicados.</div>
                    )}
                  </section>

                  <section className="admin-bento-card admin-studio-notes">
                    <header className="admin-card-head">
                      <h2>Estudio</h2>
                    </header>
                    <div className="admin-note-item">
                      <span className="admin-avatar admin-avatar--sm">JB</span>
                      <div>
                        <strong>Jorge Benítez</strong>
                        <small>Administrador · Catálogo sincronizado</small>
                      </div>
                    </div>
                    <div className="admin-note-item">
                      <span className="admin-avatar admin-avatar--sm admin-avatar--gold">↗</span>
                      <div>
                        <strong>Sitio público activo</strong>
                        <small>Inicio, Proyectos y Detalle en línea</small>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
