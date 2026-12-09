import Container from "../layout/Container";

const PRINCIPLES = [
  "Narrativa espacial",
  "Materialidad honesta",
  "Precision constructiva",
  "Experiencia humana",
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative overflow-hidden studio-surface section-padding">
      <div className="absolute inset-0 architectural-grid opacity-45" />
      <Container className="relative">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-5">
            <div className="section-kicker mb-4">Estudio</div>
            <h2 className="font-title text-[clamp(3.25rem,8vw,8.8rem)] leading-[0.82] text-[var(--color-accent)]">
              Filosofia
            </h2>
            <p className="mt-5 max-w-md text-[clamp(1.15rem,1.7vw,1.55rem)] leading-[1.12] text-[var(--color-text-main)]">
              Diseno con identidad, estrategia y atmosfera.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pb-2">
            <p className="max-w-2xl text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.55] text-[var(--color-text-secondary)]">
              Concebimos cada proyecto como una experiencia integral: volumen, luz, recorrido y
              textura se coordinan para comunicar prestigio con calidez.
            </p>
            <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-6 md:grid-cols-2">
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                Traducimos ambiciones personales y empresariales en espacios claros, memorables y
                duraderos.
              </p>
              <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
                Unimos direccion creativa, tecnica y curaduria material para cuidar la intencion
                hasta la ejecucion.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[8px] border border-[var(--color-border)] shadow-[var(--shadow-cinematic)]">
              <img
                src="/ImagenesProyectos/UnikePortada.jpg"
                alt="Interior arquitectonico de alta gama"
                className="h-full w-full object-cover opacity-85 grayscale-[20%] transition duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] hover:opacity-100 hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(26,20,16,0.34)] via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="grid h-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {PRINCIPLES.map((item, index) => (
                <div key={item} className="glass-panel flex items-center gap-5 rounded-[8px] p-5">
                  <span className="font-title text-3xl leading-none text-[var(--color-accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-xs uppercase leading-5 tracking-[0.14em] text-[var(--color-text-secondary)]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
