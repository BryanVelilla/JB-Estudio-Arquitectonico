"use client";

import { useState } from "react";

export default function ContactMiniForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          projectLocation: "",
          message: formData.get("message"),
        }),
      });
      setStatus(response.ok ? "sent" : "error");
      if (response.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-mini-form" onSubmit={handleSubmit}>
      <div className="contact-mini-fields">
        <label>
          <span className="sr-only">Nombre</span>
          <input name="name" placeholder="Tu nombre" autoComplete="name" required />
        </label>
        <label>
          <span className="sr-only">Correo electrónico</span>
          <input name="email" type="email" placeholder="Tu correo electrónico" autoComplete="email" required />
        </label>
        <label>
          <span className="sr-only">Teléfono</span>
          <input name="phone" type="tel" placeholder="Tu número de contacto" autoComplete="tel" />
        </label>
      </div>
      <label className="contact-mini-message">
        <span className="sr-only">Mensaje</span>
        <textarea name="message" placeholder="Cuéntanos sobre tu proyecto" rows={4} required />
      </label>
      <div className="contact-mini-actions">
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando…" : "Enviar mensaje"} <span aria-hidden="true">↗</span>
        </button>
        <p className={`contact-mini-feedback ${status}`} aria-live="polite">
          {status === "sent" && "Gracias. Recibimos tu mensaje y pronto nos pondremos en contacto."}
          {status === "error" && "No se pudo enviar el mensaje. Inténtalo de nuevo."}
        </p>
      </div>
    </form>
  );
}
