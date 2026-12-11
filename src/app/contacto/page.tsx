import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import ContactMiniForm from "@/components/contact/ContactMiniForm";

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <SiteHeader active="contacto" />
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="contact-hero-angle" aria-hidden="true" />
        <div className="contact-hero-hatch" aria-hidden="true" />
        <div className="contact-content">
          <Link href="/" className="contact-back">← Volver al inicio</Link>
          <div className="contact-heading">
            <span className="contact-rule" />
            <p className="contact-eyebrow">JB Estudio Arquitectónico · Colombia</p>
            <h1 id="contact-title">Hablemos de<br />tu proyecto<span>.</span></h1>
            <p className="contact-intro">Cuéntanos qué tienes en mente. Nos pondremos en contacto contigo para darle forma.</p>
          </div>
          <div className="contact-form-layout">
            <ContactMiniForm />
            <aside className="contact-aside" aria-label="Contacto directo">
              <p className="contact-aside-label">Contacto directo</p>
              <a href="mailto:hola@jdbestudio.com">hola@jdbestudio.com</a>
              <a href="tel:+573000000000">+57 300 000 0000</a>
              <div className="contact-socials">
                {socialLinks.map(({ label, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </div>
            </aside>
          </div>
          <div className="contact-bottomline">
            <span>© 2026 JB Estudio Arquitectónico</span>
            <span>Barranquilla · Colombia</span>
          </div>
        </div>
      </section>
    </main>
  );
}
