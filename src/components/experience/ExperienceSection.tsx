import Container from "../layout/Container";
import PremiumCard from "../ui/PremiumCard";

const METRICS = [
  ["25+", "Trayectoria", "Anos transformando espacios con direccion arquitectonica integral."],
  ["150+", "Proyectos", "Residencias, hospitality y espacios corporativos con ejecucion precisa."],
  ["LATAM", "Alcance", "Vision internacional con sensibilidad local y curaduria de materiales."],
];

const SPECIALTIES = [
  "Arquitectura residencial de lujo",
  "Hospitality y retail premium",
  "Interiores corporativos",
  "Direccion de obra y materialidad",
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden studio-surface section-padding">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="section-kicker mb-6">Studio intelligence</div>
              <h2 className="font-title text-[var(--text-title)] leading-[0.95]">
                Experiencia que convierte vision en legado.
              </h2>
              <p className="mt-8 text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
                Un equipo multidisciplinario que integra concepto, tecnica y sensibilidad estetica
                para desarrollar proyectos con caracter internacional.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {METRICS.map(([value, label, description]) => (
                <PremiumCard key={label} className="min-h-[260px] overflow-hidden p-6 md:p-7 xl:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <span className="max-w-full break-words font-title text-[clamp(2.8rem,4.1vw,4.8rem)] leading-[0.9] text-[var(--color-accent)]">
                      {value}
                    </span>
                    <div>
                      <h3 className="font-label mb-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-main)]">
                        {label}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {description}
                      </p>
                    </div>
                  </div>
                </PremiumCard>
              ))}
            </div>

            <PremiumCard className="mt-5 overflow-hidden p-6 md:p-8">
              <div className="grid grid-cols-1 gap-7 xl:grid-cols-12 xl:items-center">
                <div className="xl:col-span-4">
                  <h3 className="max-w-full break-words font-title text-[clamp(1.8rem,2.4vw,2.55rem)] leading-[0.95]">
                    Especialidades
                  </h3>
                </div>
                <div className="xl:col-span-8">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SPECIALTIES.map((spec) => (
                      <div key={spec} className="flex min-h-[58px] items-center gap-3 rounded-full border border-[var(--color-border)] bg-white/[0.025] px-4 py-3">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
                        <span className="text-sm leading-snug text-[var(--color-text-secondary)]">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </PremiumCard>
          </div>
        </div>
      </Container>
    </section>
  );
}
