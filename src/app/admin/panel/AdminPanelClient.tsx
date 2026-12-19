"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BrandLogo from "@/components/layout/BrandLogo";

type CatalogItem = {
  slug: string;
  name: string;
  tagline: string;
  cover: string;
  gallery: string[];
};
type CatalogKind = "projects" | "brands";
type View = "dashboard" | "projects" | "brands" | "edit" | "upload";
type PreviewFile = { id: string; file: File; url: string };

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const navItems: { id: View; label: string; icon: string }[] = [
  { id: "dashboard", label: "Resumen", icon: "⌂" },
  { id: "projects", label: "Proyectos", icon: "◫" },
  { id: "brands", label: "Diseños de Marca", icon: "◈" },
  { id: "edit", label: "Editar", icon: "✎" },
  { id: "upload", label: "Nuevo", icon: "+" },
];

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function makePreviewFile(file: File): PreviewFile {
  return {
    id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
    file,
    url: URL.createObjectURL(file),
  };
}

export default function AdminPanelPage() {
  const [projects, setProjects] = useState<CatalogItem[]>([]);
  const [brands, setBrands] = useState<CatalogItem[]>([]);
  const [view, setView] = useState<View>("dashboard");
  const [catalogKind, setCatalogKind] = useState<CatalogKind>("projects");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<CatalogItem | null>(null);
  const [removeGallery, setRemoveGallery] = useState<string[]>([]);

  // Upload draft state & live previews
  const [draftName, setDraftName] = useState("");
  const [draftTagline, setDraftTagline] = useState("");
  const [uploadCover, setUploadCover] = useState<PreviewFile | null>(null);
  const [uploadGallery, setUploadGallery] = useState<PreviewFile[]>([]);
  const uploadCoverInputRef = useRef<HTMLInputElement>(null);
  const uploadGalleryInputRef = useRef<HTMLInputElement>(null);

  // Edit new-file previews
  const [editCover, setEditCover] = useState<PreviewFile | null>(null);
  const [editGallery, setEditGallery] = useState<PreviewFile[]>([]);
  const editCoverInputRef = useRef<HTMLInputElement>(null);
  const editGalleryInputRef = useRef<HTMLInputElement>(null);

  const urlsRef = useRef<string[]>([]);
  useEffect(() => {
    const urls: string[] = [];
    if (uploadCover) urls.push(uploadCover.url);
    uploadGallery.forEach((item) => urls.push(item.url));
    if (editCover) urls.push(editCover.url);
    editGallery.forEach((item) => urls.push(item.url));
    urlsRef.current = urls;
  }, [uploadCover, uploadGallery, editCover, editGallery]);

  useEffect(() => {
    return () => {
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) ? data : []))
      .catch(() => setProjects([]));
    fetch("/api/brands")
      .then((r) => r.json())
      .then((data) => setBrands(Array.isArray(data) ? data : []))
      .catch(() => setBrands([]));
  }, []);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q)
    );
  }, [projects, query]);

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) => b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q)
    );
  }, [brands, query]);

  const isBrandMode = catalogKind === "brands";
  const singularLabel = isBrandMode ? "diseño de marca" : "proyecto";
  const listView: View = isBrandMode ? "brands" : "projects";

  const uploadTotalBytes = useMemo(() => {
    const coverSize = uploadCover ? uploadCover.file.size : 0;
    const gallerySize = uploadGallery.reduce((sum, item) => sum + item.file.size, 0);
    return coverSize + gallerySize;
  }, [uploadCover, uploadGallery]);

  const editTotalBytes = useMemo(() => {
    const coverSize = editCover ? editCover.file.size : 0;
    const gallerySize = editGallery.reduce((sum, item) => sum + item.file.size, 0);
    return coverSize + gallerySize;
  }, [editCover, editGallery]);

  function clearUploadDraft() {
    if (uploadCover) URL.revokeObjectURL(uploadCover.url);
    uploadGallery.forEach((item) => URL.revokeObjectURL(item.url));
    setDraftName("");
    setDraftTagline("");
    setUploadCover(null);
    setUploadGallery([]);
    if (uploadCoverInputRef.current) uploadCoverInputRef.current.value = "";
    if (uploadGalleryInputRef.current) uploadGalleryInputRef.current.value = "";
  }

  function clearEditDraft() {
    if (editCover) URL.revokeObjectURL(editCover.url);
    editGallery.forEach((item) => URL.revokeObjectURL(item.url));
    setEditCover(null);
    setEditGallery([]);
    if (editCoverInputRef.current) editCoverInputRef.current.value = "";
    if (editGalleryInputRef.current) editGalleryInputRef.current.value = "";
  }

  function openEdit(item: CatalogItem, kind: CatalogKind) {
    clearEditDraft();
    setCatalogKind(kind);
    setSelected(item);
    setRemoveGallery([]);
    setError("");
    setSuccess("");
    setView("edit");
  }

  function openUpload(kind: CatalogKind) {
    setCatalogKind(kind);
    setError("");
    setSuccess("");
    setView("upload");
  }

  function handleUploadCoverChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (uploadCover) URL.revokeObjectURL(uploadCover.url);
    setUploadCover(makePreviewFile(file));
    setError("");
  }

  function handleUploadGalleryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    setUploadGallery((current) => [...current, ...files.map(makePreviewFile)]);
    event.target.value = "";
    setError("");
  }

  function removeUploadCover() {
    if (uploadCover) URL.revokeObjectURL(uploadCover.url);
    setUploadCover(null);
    if (uploadCoverInputRef.current) uploadCoverInputRef.current.value = "";
  }

  function removeUploadGalleryItem(id: string) {
    setUploadGallery((current) => {
      const target = current.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((item) => item.id !== id);
    });
  }

  function handleEditCoverChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (editCover) URL.revokeObjectURL(editCover.url);
    setEditCover(makePreviewFile(file));
    setError("");
  }

  function handleEditGalleryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    setEditGallery((current) => [...current, ...files.map(makePreviewFile)]);
    event.target.value = "";
    setError("");
  }

  function removeEditCover() {
    if (editCover) URL.revokeObjectURL(editCover.url);
    setEditCover(null);
    if (editCoverInputRef.current) editCoverInputRef.current.value = "";
  }

  function removeEditGalleryItem(id: string) {
    setEditGallery((current) => {
      const target = current.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return current.filter((item) => item.id !== id);
    });
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uploadCover) {
      setError("Selecciona una imagen de portada antes de publicar.");
      return;
    }
    if (uploadTotalBytes > MAX_UPLOAD_BYTES) {
      setError("El peso total de las imágenes supera el límite de 4 MB.");
      return;
    }

    setBusy(true);
    setError("");
    setSuccess("");

    const data = new FormData();
    data.append("name", draftName.trim());
    data.append("tagline", draftTagline.trim());
    data.append("cover", uploadCover.file);
    uploadGallery.forEach((item) => data.append("gallery", item.file));

    const endpoint = isBrandMode ? "/api/admin/brands" : "/api/admin/projects";

    let response: Response;
    let result: { error?: string; project?: CatalogItem; brand?: CatalogItem };
    try {
      response = await fetch(endpoint, { method: "POST", body: data });
      result = await response.json();
    } catch {
      setBusy(false);
      setError(
        "No se pudo conectar con el almacenamiento. Revisa Vercel Blob e inténtalo de nuevo."
      );
      return;
    }
    setBusy(false);
    if (!response.ok) {
      if (response.status === 401) window.location.assign("/admin");
      else setError(result.error ?? `No se pudo guardar el ${singularLabel}.`);
      return;
    }

    const created = isBrandMode ? result.brand : result.project;
    if (created) {
      if (isBrandMode) setBrands((current) => [created, ...current]);
      else setProjects((current) => [created, ...current]);
    }
    setSuccess(
      isBrandMode
        ? "Diseño de marca publicado. Ya aparece en el sitio público."
        : "Proyecto publicado. Ya aparece en el sitio público."
    );
    clearUploadDraft();
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    window.location.assign("/admin");
  }

  async function editSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    if (editTotalBytes > MAX_UPLOAD_BYTES) {
      setError("El peso total de las imágenes nuevas supera el límite de 4 MB.");
      return;
    }
    const form = event.currentTarget;
    setBusy(true);
    setError("");
    setSuccess("");
    const raw = new FormData(form);
    const data = new FormData();
    data.append("name", String(raw.get("name") ?? "").trim());
    data.append("tagline", String(raw.get("tagline") ?? "").trim());
    if (editCover) data.append("cover", editCover.file);
    editGallery.forEach((item) => data.append("gallery", item.file));
    data.append("removeGallery", JSON.stringify(removeGallery));

    const endpoint = isBrandMode
      ? `/api/admin/brands/${selected.slug}`
      : `/api/admin/projects/${selected.slug}`;

    try {
      const response = await fetch(endpoint, { method: "PATCH", body: data });
      const result = (await response.json()) as {
        error?: string;
        project?: CatalogItem;
        brand?: CatalogItem;
      };
      if (!response.ok) {
        if (response.status === 401) window.location.assign("/admin");
        else setError(result.error ?? `No se pudo actualizar el ${singularLabel}.`);
        return;
      }
      const updated = isBrandMode ? result.brand : result.project;
      if (updated) {
        if (isBrandMode) {
          setBrands((items) =>
            items.map((item) => (item.slug === selected.slug ? updated : item))
          );
        } else {
          setProjects((items) =>
            items.map((item) => (item.slug === selected.slug ? updated : item))
          );
        }
        setSelected(updated);
      }
      setRemoveGallery([]);
      clearEditDraft();
      setSuccess("Cambios guardados.");
    } catch {
      setError("No se pudo conectar con el almacenamiento.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteItem(item: CatalogItem) {
    if (
      !window.confirm(
        `¿Eliminar “${item.name}” del sitio? Esta acción no se puede deshacer.`
      )
    )
      return;
    setError("");
    setSuccess("");
    const endpoint = isBrandMode
      ? `/api/admin/brands/${item.slug}`
      : `/api/admin/projects/${item.slug}`;
    try {
      const response = await fetch(endpoint, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? `No se pudo eliminar el ${singularLabel}.`);
        return;
      }
      if (isBrandMode) {
        setBrands((items) => items.filter((entry) => entry.slug !== item.slug));
      } else {
        setProjects((items) => items.filter((entry) => entry.slug !== item.slug));
      }
      setSelected(null);
      clearEditDraft();
      setView(listView);
      setSuccess(`“${item.name}” fue retirado del sitio.`);
    } catch {
      setError("No se pudo conectar con el almacenamiento.");
    }
  }

  const uploadRatio = Math.min(100, (uploadTotalBytes / MAX_UPLOAD_BYTES) * 100);
  const uploadOverLimit = uploadTotalBytes > MAX_UPLOAD_BYTES;
  const editRatio = Math.min(100, (editTotalBytes / MAX_UPLOAD_BYTES) * 100);
  const editOverLimit = editTotalBytes > MAX_UPLOAD_BYTES;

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
                  if (item.id === "projects") setCatalogKind("projects");
                  if (item.id === "brands") setCatalogKind("brands");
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
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  placeholder="Buscar en el catálogo…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>

              {view !== "upload" && (
                <button
                  className="admin-primary"
                  onClick={() => openUpload(view === "brands" ? "brands" : "projects")}
                >
                  <span>+</span> {view === "brands" ? "Añadir diseño" : "Añadir proyecto"}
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
                    <span className="admin-kicker">
                      {isBrandMode ? "DISEÑOS DE MARCA" : "PROYECTOS ARQUITECTÓNICOS"}
                    </span>
                    <h2>Editar {selected.name}</h2>
                    <p>Actualiza los datos, cambia la portada o administra la galería.</p>
                  </div>
                  <div className="admin-form-grid">
                    <label>
                      Nombre
                      <input name="name" defaultValue={selected.name} required maxLength={80} />
                    </label>
                    <label>
                      Descripción breve
                      <input
                        name="tagline"
                        defaultValue={selected.tagline}
                        required
                        maxLength={140}
                      />
                    </label>
                  </div>

                  <div className="admin-dropzone-wrap">
                    <label className="admin-dropzone">
                      <img
                        className="admin-cover-preview"
                        src={editCover ? editCover.url : selected.cover}
                        alt={editCover ? "Nueva portada" : "Portada actual"}
                      />
                      <strong>
                        {editCover ? "Nueva portada seleccionada" : "Cambiar portada (opcional)"}
                      </strong>
                      {editCover && (
                        <small>
                          {editCover.file.name} · {formatBytes(editCover.file.size)}
                        </small>
                      )}
                      <input
                        ref={editCoverInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleEditCoverChange}
                      />
                    </label>
                    {editCover && (
                      <button
                        type="button"
                        className="admin-preview-clear"
                        onClick={removeEditCover}
                      >
                        Restaurar portada actual
                      </button>
                    )}
                  </div>

                  <label className="admin-dropzone admin-dropzone--gallery">
                    <strong>Agregar imágenes a la galería</strong>
                    <small>
                      Se anexan sin reemplazar las imágenes existentes. Máximo 4 MB por solicitud.
                    </small>
                    <input
                      ref={editGalleryInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleEditGalleryChange}
                    />
                  </label>

                  {editGallery.length > 0 && (
                    <div className="admin-queued-block">
                      <div className="admin-queued-head">
                        <span>Nuevas imágenes en bandeja ({editGallery.length})</span>
                        <span className={editOverLimit ? "is-over" : ""}>
                          {formatBytes(editTotalBytes)} / 4.00 MB
                        </span>
                      </div>
                      <div className="admin-size-bar">
                        <span
                          className={editOverLimit ? "is-over" : ""}
                          style={{ width: `${editRatio}%` }}
                        />
                      </div>
                      <div className="admin-preview-grid">
                        {editGallery.map((item) => (
                          <figure key={item.id} className="admin-preview-item">
                            <img src={item.url} alt={item.file.name} />
                            <button
                              type="button"
                              className="admin-preview-remove"
                              aria-label={`Quitar ${item.file.name}`}
                              onClick={() => removeEditGalleryItem(item.id)}
                            >
                              ×
                            </button>
                            <figcaption>
                              <span title={item.file.name}>{item.file.name}</span>
                              <small>{formatBytes(item.file.size)}</small>
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="admin-gallery-grid">
                    {selected.gallery.map((url) => (
                      <figure
                        key={url}
                        className={removeGallery.includes(url) ? "marked-remove" : ""}
                      >
                        <img src={url} alt="Imagen de galería" />
                        <button
                          type="button"
                          onClick={() =>
                            setRemoveGallery((items) =>
                              items.includes(url)
                                ? items.filter((item) => item !== url)
                                : [...items, url]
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
                        clearEditDraft();
                        setSelected(null);
                        setView(listView);
                      }}
                    >
                      Volver
                    </button>
                    <button
                      type="button"
                      className="admin-danger"
                      onClick={() => deleteItem(selected)}
                    >
                      Eliminar
                    </button>
                    <button className="admin-primary" disabled={busy || editOverLimit}>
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
                      <h2>Selecciona qué editar</h2>
                      <p>Elige un proyecto arquitectónico o diseño de marca</p>
                    </div>
                    <div className="admin-kind-switch">
                      <button
                        type="button"
                        className={!isBrandMode ? "active" : ""}
                        onClick={() => setCatalogKind("projects")}
                      >
                        Proyectos
                      </button>
                      <button
                        type="button"
                        className={isBrandMode ? "active" : ""}
                        onClick={() => setCatalogKind("brands")}
                      >
                        Diseños de Marca
                      </button>
                    </div>
                  </header>
                  <div className="admin-project-table">
                    {(isBrandMode ? filteredBrands : filteredProjects).map((item) => (
                      <article key={item.slug}>
                        <div className="admin-project-name">
                          <img src={item.cover} alt="" />
                          <strong>{item.name}</strong>
                        </div>
                        <span>{item.tagline}</span>
                        <button
                          className="admin-row-edit"
                          onClick={() => openEdit(item, catalogKind)}
                        >
                          Editar →
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )
            ) : view === "upload" ? (
              <div className="admin-upload-layout">
                <form className="admin-upload-card" onSubmit={submit}>
                  <div className="admin-upload-heading">
                    <div className="admin-kind-switch">
                      <button
                        type="button"
                        className={!isBrandMode ? "active" : ""}
                        onClick={() => {
                          setCatalogKind("projects");
                          setError("");
                          setSuccess("");
                        }}
                      >
                        Proyecto arquitectónico
                      </button>
                      <button
                        type="button"
                        className={isBrandMode ? "active" : ""}
                        onClick={() => {
                          setCatalogKind("brands");
                          setError("");
                          setSuccess("");
                        }}
                      >
                        Diseño de marca
                      </button>
                    </div>
                    <span className="admin-kicker">
                      {isBrandMode ? "CATÁLOGO DE MARCAS" : "CATÁLOGO ARQUITECTÓNICO"}
                    </span>
                    <h2>
                      {isBrandMode ? "Nuevo diseño de marca" : "Cuéntanos del proyecto"}
                    </h2>
                    <p>
                      {isBrandMode
                        ? "Al publicar, aparecerá automáticamente en el inicio y en la página Diseños de Marca."
                        : "Al publicar, aparecerá automáticamente en el inicio y en el catálogo público."}
                    </p>
                  </div>
                  <div className="admin-form-grid">
                    <label>
                      {isBrandMode ? "Nombre de la marca" : "Nombre del proyecto"}
                      <input
                        name="name"
                        placeholder={
                          isBrandMode ? "Ej. Café Aluna" : "Ej. Casa en el bosque"
                        }
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        required
                        maxLength={80}
                      />
                    </label>
                    <label>
                      Descripción breve
                      <input
                        name="tagline"
                        placeholder={
                          isBrandMode
                            ? "Identidad visual · Diseño de marca"
                            : "Arquitectura residencial · JB Estudio"
                        }
                        value={draftTagline}
                        onChange={(e) => setDraftTagline(e.target.value)}
                        required
                        maxLength={140}
                      />
                    </label>
                  </div>

                  <div className="admin-dropzone-wrap">
                    <label className={uploadCover ? "admin-dropzone is-filled" : "admin-dropzone"}>
                      {uploadCover ? (
                        <>
                          <img
                            className="admin-cover-preview"
                            src={uploadCover.url}
                            alt="Previsualización de portada"
                          />
                          <strong>Portada lista (clic para cambiar)</strong>
                          <small>
                            {uploadCover.file.name} · {formatBytes(uploadCover.file.size)}
                          </small>
                        </>
                      ) : (
                        <>
                          <span className="admin-upload-icon">↑</span>
                          <strong>Imagen de portada</strong>
                          <small>Selecciona una imagen principal (JPG, PNG o WebP)</small>
                        </>
                      )}
                      <input
                        ref={uploadCoverInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleUploadCoverChange}
                      />
                    </label>
                    {uploadCover && (
                      <button
                        type="button"
                        className="admin-preview-clear"
                        onClick={removeUploadCover}
                      >
                        Quitar portada
                      </button>
                    )}
                  </div>

                  <label className="admin-dropzone admin-dropzone--gallery">
                    <span className="admin-upload-icon">＋</span>
                    <strong>
                      Galería {isBrandMode ? "del diseño" : "del proyecto"}{" "}
                      <em>OPCIONAL</em>
                    </strong>
                    <small>Añade varias imágenes para la página de detalle</small>
                    <input
                      ref={uploadGalleryInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleUploadGalleryChange}
                    />
                  </label>

                  {(uploadCover || uploadGallery.length > 0) && (
                    <div className="admin-queued-block">
                      <div className="admin-queued-head">
                        <span>
                          Peso total en bandeja ({uploadGallery.length + (uploadCover ? 1 : 0)}{" "}
                          {uploadGallery.length + (uploadCover ? 1 : 0) === 1
                            ? "archivo"
                            : "archivos"}
                          )
                        </span>
                        <span className={uploadOverLimit ? "is-over" : ""}>
                          {formatBytes(uploadTotalBytes)} / 4.00 MB
                        </span>
                      </div>
                      <div className="admin-size-bar">
                        <span
                          className={uploadOverLimit ? "is-over" : ""}
                          style={{ width: `${uploadRatio}%` }}
                        />
                      </div>

                      {uploadGallery.length > 0 && (
                        <div className="admin-preview-grid">
                          {uploadGallery.map((item) => (
                            <figure key={item.id} className="admin-preview-item">
                              <img src={item.url} alt={item.file.name} />
                              <button
                                type="button"
                                className="admin-preview-remove"
                                aria-label={`Quitar ${item.file.name}`}
                                onClick={() => removeUploadGalleryItem(item.id)}
                              >
                                ×
                              </button>
                              <figcaption>
                                <span title={item.file.name}>{item.file.name}</span>
                                <small>{formatBytes(item.file.size)}</small>
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <p className="admin-upload-hint">
                    Máximo 4 MB entre todas las imágenes por publicación.
                  </p>
                  <div className="admin-upload-actions">
                    <button
                      type="button"
                      className="admin-secondary"
                      onClick={() => {
                        clearUploadDraft();
                        setView(listView);
                        setError("");
                        setSuccess("");
                      }}
                    >
                      Cancelar
                    </button>
                    <button className="admin-primary" disabled={busy || uploadOverLimit}>
                      {busy
                        ? "Publicando…"
                        : isBrandMode
                        ? "Publicar diseño ↗"
                        : "Publicar proyecto ↗"}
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

                <aside className="admin-live-preview" aria-label="Vista previa en vivo">
                  <div className="admin-live-preview__head">
                    <span className="admin-kicker">
                      VISTA PREVIA · {isBrandMode ? "MARCA" : "ARQUITECTURA"}
                    </span>
                    <p>Así se verá antes de publicarlo.</p>
                  </div>

                  <div className="admin-live-card">
                    <div className="admin-live-card__media">
                      {uploadCover ? (
                        <img
                          src={uploadCover.url}
                          alt={draftName || "Portada"}
                        />
                      ) : (
                        <div className="admin-live-card__placeholder">
                          <span>◫</span>
                          <small>Sin portada seleccionada</small>
                        </div>
                      )}
                    </div>
                    <div className="admin-live-card__body">
                      <strong>
                        {draftName.trim() ||
                          (isBrandMode ? "Nombre de la marca" : "Nombre del proyecto")}
                      </strong>
                      <p>
                        {draftTagline.trim() ||
                          (isBrandMode
                            ? "Identidad visual · Diseño de marca"
                            : "Descripción breve · JB Estudio")}
                      </p>
                      <span className="admin-live-card__meta">
                        {uploadGallery.length}{" "}
                        {uploadGallery.length === 1 ? "foto en galería" : "fotos en galería"}
                      </span>
                    </div>
                  </div>

                  {uploadGallery.length > 0 && (
                    <div className="admin-live-strip">
                      {uploadGallery.slice(0, 4).map((item) => (
                        <img key={item.id} src={item.url} alt="" />
                      ))}
                      {uploadGallery.length > 4 && (
                        <span className="admin-live-strip__more">
                          +{uploadGallery.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </aside>
              </div>
            ) : view === "brands" ? (
              <section className="admin-bento-card">
                <header className="admin-card-head">
                  <div>
                    <h2>Diseños de Marca ({filteredBrands.length})</h2>
                    <p>Catálogo gráfico publicado en /disenos-de-marca</p>
                  </div>
                  <button className="admin-link-btn" onClick={() => openUpload("brands")}>
                    + Nuevo diseño
                  </button>
                </header>
                {filteredBrands.length ? (
                  <div className="admin-project-table">
                    <div className="admin-table-head">
                      <span>MARCA</span>
                      <span>DESCRIPCIÓN</span>
                      <span>ACCIÓN</span>
                    </div>
                    {filteredBrands.map((brand) => (
                      <article key={brand.slug}>
                        <div className="admin-project-name">
                          <img src={brand.cover} alt="" />
                          <strong>{brand.name}</strong>
                        </div>
                        <span>{brand.tagline}</span>
                        <button
                          className="admin-row-edit"
                          onClick={() => openEdit(brand, "brands")}
                        >
                          Editar →
                        </button>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="admin-empty">No se encontraron diseños de marca.</div>
                )}
              </section>
            ) : view === "projects" ? (
              <section className="admin-bento-card">
                <header className="admin-card-head">
                  <div>
                    <h2>Proyectos Arquitectónicos ({filteredProjects.length})</h2>
                    <p>Catálogo completo publicado en el sitio</p>
                  </div>
                  <button className="admin-link-btn" onClick={() => openUpload("projects")}>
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
                          onClick={() => openEdit(project, "projects")}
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
              /* DASHBOARD BENTO VIEW */
              <div className="admin-bento">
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
                          onClick={() => openEdit(project, "projects")}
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
                        <strong>{projects.length}</strong>
                        <small>Proyectos arquitectónicos</small>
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
                        <strong>{brands.length}</strong>
                        <small>Diseños de marca</small>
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

                <div className="admin-bento-bot">
                  <section className="admin-bento-card">
                    <header className="admin-card-head">
                      <div>
                        <h2>Diseños de Marca recientes</h2>
                        <p>Publicados en el catálogo gráfico</p>
                      </div>
                      <button className="admin-link-btn" onClick={() => setView("brands")}>
                        Ver todos →
                      </button>
                    </header>
                    {filteredBrands.length ? (
                      <div className="admin-project-table">
                        {filteredBrands.slice(0, 4).map((brand) => (
                          <article key={brand.slug}>
                            <div className="admin-project-name">
                              <img src={brand.cover} alt="" />
                              <strong>{brand.name}</strong>
                            </div>
                            <span>{brand.tagline}</span>
                            <button
                              className="admin-row-edit"
                              onClick={() => openEdit(brand, "brands")}
                            >
                              Editar →
                            </button>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="admin-empty">Aún no hay diseños de marca publicados.</div>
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
                        <small>Administrador · Catálogos sincronizados</small>
                      </div>
                    </div>
                    <div className="admin-note-item">
                      <span className="admin-avatar admin-avatar--sm admin-avatar--gold">↗</span>
                      <div>
                        <strong>Sitio público activo</strong>
                        <small>Arquitectura y Diseños de Marca en línea</small>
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
