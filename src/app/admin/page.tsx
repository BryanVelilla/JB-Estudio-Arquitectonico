"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    const data = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: data.get("username"), password: data.get("password") }) });
    setLoading(false);
    if (response.ok) window.location.assign("/admin/panel");
    else setError("Usuario o contraseña incorrectos.");
  }
  return <main className="admin-shell"><section className="admin-login-frame"><div className="admin-welcome"><span className="admin-kicker">JB · Arquitectura</span><h1>Diseñamos<br/>espacios que<br/><em>permanecen.</em></h1><p>Panel privado de gestión<br/>de proyectos.</p></div><form className="admin-card" onSubmit={submit}><span className="admin-kicker">Acceso exclusivo</span><h2>Bienvenido</h2><label>Usuario<input name="username" autoComplete="username" required /></label><label>Contraseña<input name="password" type="password" autoComplete="current-password" required /></label><button disabled={loading}>{loading ? "Ingresando…" : "Iniciar sesión"}<span aria-hidden="true">↗</span></button>{error && <p className="admin-error" role="alert">{error}</p>}</form></section></main>;
}
