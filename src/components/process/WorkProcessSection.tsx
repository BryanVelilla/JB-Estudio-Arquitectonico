import Container from "../layout/Container";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Concepto",
    desc: "Definimos narrativa, programa y atmosfera para que el proyecto tenga una posicion clara desde el inicio.",
  },
  {
    num: "02",
    title: "Visualizacion",
    desc: "Exploramos volumen, luz y materialidad con visuales precisos que aceleran decisiones de alto impacto.",
  },
  {
    num: "03",
    title: "Desarrollo tecnico",
    desc: "Convertimos la vision en documentacion rigurosa, coordinada y lista para una ejecucion impecable.",
  },
  {
    num: "04",
    title: "Ejecucion",
    desc: "Acompanamos obra, detalle y acabados para proteger el concepto hasta la entrega final.",
  },
];

export default function WorkProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden bg-[var(--color-background)] section-padding">
      <Container>
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="section-kicker mb-6">Process</div>
            <h2 className="font-title text-[var(--text-title)] leading-[0.95]">
              Un metodo claro para obras complejas.
            </h2>
          </div>
          <p className="md:col-span-4 text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
            Una experiencia guiada para clientes exigentes: menos friccion, mas claridad y
            decisiones mejor informadas en cada fase.
          </p>
        </div>

        <div className="grid grid-cols-1 border-t border-[var(--color-border)] lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.num}
              className="group border-b border-[var(--color-border)] px-0 py-8 transition duration-500 hover:bg-white/[0.025] lg:border-b-0 lg:border-r lg:px-7 last:lg:border-r-0"
            >
              <div className="mb-16 flex items-center justify-between">
                <span className="font-title text-5xl leading-none text-[var(--color-accent)]">
                  {step.num}
                </span>
                <span className="h-10 w-10 rounded-full border border-[var(--color-border-strong)] transition duration-300 group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)]" />
              </div>
              <h3 className="mb-5 font-title text-[clamp(1.8rem,2.3vw,2.6rem)] leading-none">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
