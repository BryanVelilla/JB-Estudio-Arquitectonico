import Link from "next/link";

export default function TalkCtaSection() {
  return (
    <section className="talk-cta-section" aria-label="Contacto directo">
      <div className="talk-cta-inner">
        <p className="talk-cta-eyebrow">¿Tienes una idea?</p>
        <Link href="/contacto" className="talk-cta-btn">
          <span className="talk-cta-btn__bg" aria-hidden="true" />
          <span className="talk-cta-btn__label">HABLEMOS</span>
        </Link>
        <p className="talk-cta-sub">
          Cuéntanos qué tienes en mente y la transformamos juntos.
        </p>
      </div>
    </section>
  );
}
