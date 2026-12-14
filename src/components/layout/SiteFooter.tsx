import Link from "next/link";

type SiteFooterProps = {
  variant?: "dark" | "light";
};

export default function SiteFooter({ variant = "dark" }: SiteFooterProps) {
  const whatsappMessage = encodeURIComponent(
    "Hola, estoy interesado/a en los servicios de JB Estudio Arquitectónico. Quisiera conversar sobre un proyecto."
  );
  const whatsappUrl = `https://wa.me/573053482563?text=${whatsappMessage}`;

  return (
    <footer
      className={variant === "light" ? "site-footer site-footer--light" : "site-footer"}
      id="contacto"
    >
      <div className="footer-skyline" aria-hidden="true">
        <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path
            fill={variant === "light" ? "#f2efe9" : "#090909"}
            d="M0,180 L0,148 L28,148 L28,128 L52,128 L52,142 L78,142 L78,112 L94,112 L94,100 L108,100 L108,118 L138,118 L138,136 L168,136 L168,94 L195,94 L195,126 L225,126 L225,110 L256,110 L256,134 L290,134 L290,82 L318,82 L318,62 L332,62 L332,82 L352,82 L352,122 L384,122 L384,96 L418,96 L418,130 L452,130 L452,88 L478,88 L478,116 L512,116 L512,68 L544,68 L544,102 L578,102 L578,76 L618,76 L618,114 L654,114 L654,54 L674,54 L674,18 L680,4 L686,18 L686,54 L708,54 L708,92 L736,92 L736,44 L748,14 L760,44 L760,84 L792,84 L792,108 L822,108 L822,64 L856,64 L856,96 L888,96 L888,122 L922,122 L922,74 L956,74 L956,112 L994,112 L994,86 L1028,86 L1028,126 L1068,126 L1068,94 L1106,94 L1106,132 L1144,132 L1144,102 L1178,102 L1178,120 L1212,120 L1212,88 L1248,88 L1248,116 L1286,116 L1286,96 L1324,96 L1324,134 L1366,134 L1366,112 L1404,112 L1404,140 L1440,140 L1440,180 Z"
          />
        </svg>
      </div>

      <div className="footer-container footer-container--editorial">
        <div className="footer-editorial-grid">
          <div className="footer-editorial-lead">
            <h2>
              El registro de
              <br />
              cómo los espacios
              <br />
              <em>cobran vida.</em>
            </h2>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-pill-cta"
            >
              HABLEMOS
            </a>

            <p className="footer-location">
              Barranquilla,
              <br />
              Colombia
            </p>
          </div>

          <div className="footer-editorial-links">
            <div className="footer-link-col">
              <span className="footer-col-title">Menú</span>
              <Link href="/proyectos">Proyectos</Link>
              <Link href="/#servicios">Servicios</Link>
              <Link href="/jb">Estudio</Link>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                Contacto
              </a>
            </div>

            <div className="footer-link-col">
              <span className="footer-col-title">Redes</span>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                Instagram <span aria-hidden="true">↗</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 JB Estudio Arquitectónico</span>
          <a href="mailto:hola@jdbestudio.com">hola@jdbestudio.com</a>
        </div>
      </div>
    </footer>
  );
}
