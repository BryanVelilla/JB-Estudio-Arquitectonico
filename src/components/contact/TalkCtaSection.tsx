const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola, estoy interesado/a en los servicios de JB Estudio Arquitectónico. Quisiera conversar sobre un proyecto."
);
const WHATSAPP_URL = `https://wa.me/573005793962?text=${WHATSAPP_MESSAGE}`;

export default function TalkCtaSection() {
  return (
    <section className="talk-cta-section" aria-label="Contacto directo">
      <div className="talk-cta-inner">
        <p className="talk-cta-eyebrow">¿Tienes una idea?</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="talk-cta-btn"
        >
          <span className="talk-cta-btn__bg" aria-hidden="true" />
          <span className="talk-cta-btn__label">HABLEMOS</span>
        </a>
        <p className="talk-cta-sub">
          Cuéntanos qué tienes en mente y la transformamos juntos.
        </p>
      </div>
    </section>
  );
}
