"use client";

import { useState } from "react";
import BrandLogo from "./BrandLogo";

type SiteFooterProps = {
  variant?: "dark" | "light";
};

export default function SiteFooter({ variant = "dark" }: SiteFooterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Diseño arquitectónico");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Por favor completa nombre, correo y mensaje.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          establishmentType: projectType,
          message: message.trim(),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "No se pudo enviar el mensaje. Escríbenos directo al correo.");
        return;
      }

      setStatus("sent");
      setFeedback("Mensaje enviado. El arquitecto se pondrá en contacto contigo pronto.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Error de conexión. Intenta nuevamente o escríbenos por correo.");
    }
  };

  return (
    <footer
      className={variant === "light" ? "site-footer site-footer--light" : "site-footer"}
      id="contacto"
    >
      {/* Architectural skyline transition matching the section above */}
      <div className="footer-skyline" aria-hidden="true">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path
            fill={variant === "light" ? "#f2efe9" : "#090909"}
            d="M0,180 L0,148 L28,148 L28,128 L52,128 L52,142 L78,142 L78,112 L94,112 L94,100 L108,100 L108,118 L138,118 L138,136 L168,136 L168,94 L195,94 L195,126 L225,126 L225,110 L256,110 L256,134 L290,134 L290,82 L318,82 L318,62 L332,62 L332,82 L352,82 L352,122 L384,122 L384,96 L418,96 L418,130 L452,130 L452,88 L478,88 L478,116 L512,116 L512,68 L544,68 L544,102 L578,102 L578,76 L618,76 L618,114 L654,114 L654,54 L674,54 L674,18 L680,4 L686,18 L686,54 L708,54 L708,92 L736,92 L736,44 L748,14 L760,44 L760,84 L792,84 L792,108 L822,108 L822,64 L856,64 L856,96 L888,96 L888,122 L922,122 L922,74 L956,74 L956,112 L994,112 L994,86 L1028,86 L1028,126 L1068,126 L1068,94 L1106,94 L1106,132 L1144,132 L1144,102 L1178,102 L1178,120 L1212,120 L1212,88 L1248,88 L1248,116 L1286,116 L1286,96 L1324,96 L1324,134 L1366,134 L1366,112 L1404,112 L1404,140 L1440,140 L1440,180 Z"
          />
        </svg>
      </div>

      <div className="footer-container">
        <div className="footer-columns">
          {/* Left column: Brand, social circles, email, phone, location */}
          <div className="footer-info">
            <a className="footer-brand" href="#inicio" aria-label="Volver al inicio">
              <BrandLogo />
            </a>
            <h2>
              Hablemos de tu
              <br />
              <em>próximo proyecto.</em>
            </h2>
            <p className="footer-lead">
              Diseñamos arquitectura con intención y visión estratégica para marcas ganadoras y
              espacios que perduran.
            </p>

            <div className="footer-socials" aria-label="Redes sociales">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.61V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://wa.me/573000000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <path d="M20 11.5A8.5 8.5 0 0 1 7.6 19L3 20l1.1-4.4A8.5 8.5 0 1 1 20 11.5Z" />
                  <path d="M9.5 9.5c.3 2 2 3.7 4 4l1.2-1.1 2 .8-.5 1.7c-.7.4-2 .4-3.7-.4a9 9 0 0 1-4.1-4.1c-.8-1.7-.8-3-.4-3.7L9.7 6.7l.8 2-1 1.2Z" />
                </svg>
              </a>
              <a href="mailto:hola@jdbestudio.com" aria-label="Correo electrónico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </a>
            </div>

            <div className="footer-details">
              <a href="mailto:hola@jdbestudio.com">hola@jdbestudio.com</a>
              <a href="tel:+573000000000">+57 300 000 0000</a>
              <span>Barranquilla · Colombia</span>
            </div>
          </div>

          {/* Right column: Striking architectural contact form */}
          <form className="footer-form" onSubmit={handleSubmit} noValidate>
            <div className="footer-form__head">
              <h3>Cuéntanos tu proyecto</h3>
              <p>Agenda una asesoría directa con el arquitecto.</p>
            </div>

            <div className="footer-form__row">
              <label>
                <span>Nombre</span>
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <label>
                <span>Correo</span>
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
            </div>

            <label>
              <span>Tipo de proyecto</span>
              <select value={projectType} onChange={(e) => setProjectType(e.target.value)}>
                <option value="Diseño arquitectónico">Diseño arquitectónico y estructural</option>
                <option value="Planimetría y Modelado 3D">Planimetría 2D / Modelado 3D</option>
                <option value="Renderizados">Renderizados fotorrealistas</option>
                <option value="Construcción">Construcción</option>
                <option value="Remodelaciones">Remodelaciones</option>
                <option value="Levantamientos y Locativas">
                  Levantamientos / Preparaciones locativas
                </option>
              </select>
            </label>

            <label>
              <span>Mensaje</span>
              <textarea
                rows={3}
                placeholder="Cuéntanos sobre tu espacio, ubicación o idea..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </label>

            <div className="footer-form__actions">
              <button type="submit" className="footer-submit" disabled={status === "sending"}>
                {status === "sending" ? "Enviando..." : "Enviar mensaje"} <span>↗</span>
              </button>
              {feedback && (
                <p
                  className={
                    status === "error" ? "footer-feedback is-error" : "footer-feedback is-ok"
                  }
                >
                  {feedback}
                </p>
              )}
            </div>
          </form>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JB Estudio Arquitectónico · Todos los derechos reservados</span>
          <span>Barranquilla, Colombia</span>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  );
}
