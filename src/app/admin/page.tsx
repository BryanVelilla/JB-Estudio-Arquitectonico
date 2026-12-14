"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/layout/BrandLogo";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: data.get("username"),
        password: data.get("password"),
      }),
    });
    setLoading(false);
    if (response.ok) window.location.assign("/admin/panel");
    else setError("Usuario o contraseña incorrectos.");
  }

  return (
    <main className="admin-shell">
      <section className="admin-login-frame">
        <div className="admin-welcome">
          <div className="admin-welcome__orbs" aria-hidden="true">
            <span className="admin-orb admin-orb--lg" />
            <span className="admin-orb admin-orb--md" />
            <span className="admin-orb admin-orb--sm" />
          </div>
          <div className="admin-welcome__content">
            <div className="admin-welcome__brand">
              <BrandLogo />
              <span>JB ESTUDIO</span>
            </div>
            <h1>BIENVENIDO</h1>
            <p className="admin-welcome__headline">ARQUITECTURA QUE PERMANECE</p>
            <p className="admin-welcome__desc">
              Panel privado de gestión para publicar, editar y organizar el catálogo de proyectos del estudio.
            </p>
          </div>
        </div>

        <div className="admin-card-wrap">
          <form className="admin-card" onSubmit={submit}>
            <div className="admin-card__head">
              <span className="admin-kicker">Acceso exclusivo</span>
              <h2>Iniciar sesión</h2>
              <p>Ingresa tus credenciales para administrar el sitio.</p>
            </div>

            <div className="admin-input-group">
              <span className="admin-input-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 21a8 8 0 0 0-16 0" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                name="username"
                placeholder="Usuario"
                autoComplete="username"
                aria-label="Usuario"
                required
              />
            </div>

            <div className="admin-input-group">
              <span className="admin-input-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                autoComplete="current-password"
                aria-label="Contraseña"
                required
              />
              <button
                type="button"
                className="admin-show-pass"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "OCULTAR" : "MOSTRAR"}
              </button>
            </div>

            {error && (
              <p className="admin-error" role="alert">
                {error}
              </p>
            )}

            <button type="submit" className="admin-submit-btn" disabled={loading}>
              {loading ? "Ingresando…" : "Iniciar sesión"}
              <span aria-hidden="true">↗</span>
            </button>

            <div className="admin-card__divider">
              <span>o</span>
            </div>

            <Link href="/" className="admin-back-link">
              Volver al sitio público
            </Link>
          </form>
          <span className="admin-corner-orb" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
