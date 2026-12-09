"use client";

import { FormEvent } from "react";
import Container from "./Container";
import Button from "../ui/Button";

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <path
          d="M14.2 8.1h2.3V4.4c-.4-.1-1.8-.2-3.4-.2-3.4 0-5.7 2.1-5.7 6v3.4H3.8v4.1h3.6V24h4.4v-6.3h3.5l.6-4.1h-4.1v-3c0-1.2.3-2.5 2.4-2.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Gmail",
    href: "mailto:hello@estudiovertice.com",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m4.4 7 7.6 6 7.6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Footer() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert("Mensaje enviado exitosamente. Nos pondremos en contacto pronto.");
  };

  const inputClass =
    "w-full bg-transparent border-b border-[var(--color-border)] py-4 text-sm text-[var(--color-text-main)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors";

  return (
    <footer id="contact" className="relative overflow-hidden bg-[var(--color-background)] pb-8 pt-16 md:pt-20">
      <div className="absolute inset-0 architectural-grid opacity-35" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="section-kicker mb-6">Private consultation</div>
            <h2 className="font-title text-[var(--text-title)] leading-[0.95]">
              Iniciemos una conversacion con vision.
            </h2>
            <p className="mt-8 max-w-xl text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
              Transforme su proximo proyecto en una obra con presencia, valor y permanencia. Nuestro
              equipo revisa cada solicitud con criterio estrategico y sensibilidad arquitectonica.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="glass-panel rounded-[8px] p-5">
                <p className="font-label mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  Email
                </p>
                <a href="mailto:hello@estudiovertice.com" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]">
                  hello@estudiovertice.com
                </a>
              </div>
              <div className="glass-panel rounded-[8px] p-5">
                <p className="font-label mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  WhatsApp
                </p>
                <a href="tel:+573000000000" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)]">
                  +57 300 000 0000
                </a>
              </div>
              <div className="glass-panel rounded-[8px] p-5 sm:col-span-2">
                <p className="font-label mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  Presencia
                </p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Oficinas en Bogota, Madrid y Miami. Proyectos LATAM & Global.
                </p>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={link.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-accent)] transition-all duration-300 hover:border-[var(--color-accent)] hover:bg-[rgba(123,2,5,0.08)] hover:text-[var(--color-accent-strong)]"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel rounded-[8px] p-6 md:p-10">
              <div className="mb-10 flex items-end justify-between gap-6 border-b border-[var(--color-border)] pb-6">
                <div>
                  <p className="font-title text-[clamp(1.8rem,3vw,3rem)] leading-none">Brief inicial</p>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">Respuesta dentro de 24 horas habiles.</p>
                </div>
                <span className="font-label hidden text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] sm:block">
                  Secure inquiry
                </span>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className="sr-only">Nombre completo</label>
                  <input type="text" id="name" required className={inputClass} placeholder="Nombre completo" />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Correo electronico</label>
                  <input type="email" id="email" required className={inputClass} placeholder="Correo electronico" />
                </div>
                <div>
                  <label htmlFor="location" className="sr-only">Ubicacion del proyecto</label>
                  <input type="text" id="location" required className={inputClass} placeholder="Ciudad, pais" />
                </div>
                <div>
                  <label htmlFor="type" className="sr-only">Tipo de proyecto</label>
                  <select id="type" required defaultValue="" className={`${inputClass} cursor-pointer`}>
                    <option value="" disabled className="bg-[var(--color-surface)]">Tipo de proyecto</option>
                    <option value="residencial" className="bg-[var(--color-surface)]">Residencial de lujo</option>
                    <option value="corporativo" className="bg-[var(--color-surface)]">Corporativo</option>
                    <option value="comercial" className="bg-[var(--color-surface)]">Comercial premium</option>
                    <option value="otro" className="bg-[var(--color-surface)]">Otro</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="budget" className="sr-only">Presupuesto estimado</label>
                  <select id="budget" required defaultValue="" className={`${inputClass} cursor-pointer`}>
                    <option value="" disabled className="bg-[var(--color-surface)]">Rango de inversion</option>
                    <option value="500k-1m" className="bg-[var(--color-surface)]">$500,000 - $1,000,000</option>
                    <option value="1m-5m" className="bg-[var(--color-surface)]">$1,000,000 - $5,000,000</option>
                    <option value="5m+" className="bg-[var(--color-surface)]">+$5,000,000</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="message" className="sr-only">Objetivos y mensaje</label>
                  <textarea id="message" required rows={4} className={`${inputClass} resize-none`} placeholder="Cuentenos sobre la vision, escala y objetivo del proyecto" />
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <Button type="submit" variant="primary" radius="pill" className="w-full md:w-auto">
                  Enviar solicitud
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="font-label mt-16 flex flex-col gap-4 border-t border-[var(--color-border)] pt-8 text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)] md:flex-row md:items-center md:justify-between">
          <span className="font-title text-base text-[var(--color-text-main)]">Projects</span>
          <p className="md:text-right">
            © {new Date().getFullYear()} Projects. Todos los derechos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
