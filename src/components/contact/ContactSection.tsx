"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "./ContactForm";
import WhatsAppButton from "./WhatsAppButton";
import SocialLinks from "./SocialLinks";

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.06 });

  return (
    <section id="contact" className="py-32 md:py-48 bg-ash/20 relative overflow-hidden">
      {/* Large background text */}
      <div
        className="absolute -bottom-8 right-0 font-beli font-light text-bone/[0.02] select-none pointer-events-none leading-none"
        style={{ fontSize: "clamp(8rem, 20vw, 18rem)" }}
        aria-hidden
      >
        CONTACTO
      </div>

      {/* Crimson corner accent */}
      <div className="absolute top-0 right-0 w-px h-32 bg-gradient-to-b from-crimson/40 to-transparent" />
      <div className="absolute top-0 right-0 h-px w-32 bg-gradient-to-l from-crimson/40 to-transparent" />

      <Container>
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateX(0)" : "translateX(-30px)",
                transition: "opacity 1s ease, transform 1s ease",
              }}
            >
              <SectionTitle
                eyebrow="Contacto"
                title="Transformemos su visión en realidad"
                subtitle="Cuénteme sobre su proyecto. Cada gran obra comienza con una conversación."
              />
            </div>

            {/* Contact info */}
            <div
              className="flex flex-col gap-6"
              style={{
                opacity: isVisible ? 1 : 0,
                transition: "opacity 1s ease 0.2s",
              }}
            >
              <div>
                <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-crimson mb-2">
                  Email
                </p>
                <a
                  href="mailto:estudio@vertice.co"
                  className="font-grandeur text-[11px] text-slate hover:text-bone transition-colors duration-300"
                  data-hover
                >
                  estudio@vertice.co
                </a>
              </div>

              <div>
                <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-crimson mb-2">
                  Ubicación
                </p>
                <p className="font-grandeur text-[11px] text-slate">
                  Bogotá, Colombia
                  <br />
                  <span className="text-slate/40">Proyectos LATAM & Global</span>
                </p>
              </div>

              <div>
                <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-crimson mb-3">
                  Contacto Directo
                </p>
                <WhatsAppButton />
              </div>
            </div>

            {/* Divider */}
            <div className="h-px w-16 bg-bone/10" />

            {/* Social */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transition: "opacity 1s ease 0.4s",
              }}
            >
              <p className="font-grandeur text-[9px] uppercase tracking-[0.4em] text-slate/30 mb-4">
                Redes
              </p>
              <SocialLinks />
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="lg:col-span-8"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(30px)",
              transition: "opacity 1.1s ease 0.15s, transform 1.1s ease 0.15s",
            }}
          >
            {/* Form header */}
            <div className="mb-10 pb-8 border-b border-bone/5">
              <p
                className="font-beli font-light text-bone/60"
                style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.6rem)" }}
              >
                Formulario de Consulta
              </p>
              <p className="font-grandeur text-[11px] text-slate/40 mt-1 tracking-wide">
                Respuesta en 24 horas hábiles
              </p>
            </div>

            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}