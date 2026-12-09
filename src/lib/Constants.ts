import type {
  NavLink,
  PhilosophyCard,
  TimelineEntry,
  Certification,
  Project,
  DifferentialValue,
} from "../types";

export const NAV_LINKS: NavLink[] = [
  { label: "Filosofía", href: "#philosophy" },
  { label: "Experiencia", href: "#experience" },
  { label: "Proyectos", href: "#showcase" },
  { label: "Contacto", href: "#contact" },
];

export const PHILOSOPHY_CARDS: PhilosophyCard[] = [
  {
    id: 1,
    icon: "◈",
    title: "Diseño Atemporal",
    description:
      "Cada proyecto trasciende las tendencias efímeras. Creamos espacios que dialogan con el tiempo, donde la función y la belleza coexisten en perfecta armonía.",
  },
  {
    id: 2,
    icon: "◇",
    title: "Precisión Técnica",
    description:
      "La excelencia arquitectónica nace de la unión entre visión creativa y dominio técnico absoluto. Cada detalle es deliberado, cada solución es óptima.",
  },
  {
    id: 3,
    icon: "○",
    title: "Experiencia Humana",
    description:
      "La arquitectura es, en esencia, la creación de experiencias humanas. Diseñamos espacios que emocionan, inspiran y elevan la calidad de vida de quienes los habitan.",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2024 – Presente",
    title: "Director de Arquitectura",
    company: "Estudio Vértice Arquitectónico",
    description:
      "Liderazgo de proyectos residenciales y comerciales de alta gama en Latinoamérica. Especialización en diseño bioclimático y arquitectura sostenible de lujo.",
  },
  {
    year: "2019 – 2023",
    title: "Arquitecto Senior",
    company: "Forma & Espacio Arquitectos",
    description:
      "Desarrollo de proyectos corporativos e institucionales. Coordinación BIM y modelado paramétrico avanzado para proyectos de hasta $5M USD.",
  },
  {
    year: "2015 – 2019",
    title: "Arquitecto Junior",
    company: "Vanguardia Estudio",
    description:
      "Diseño residencial y urbano. Formación en normativas internacionales y estándares LEED para proyectos sostenibles.",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Arquitecto Licenciado",
    institution: "Universidad Nacional de Colombia",
    year: "2015",
  },
  {
    title: "Especialista en Diseño Sostenible",
    institution: "LEED Green Associate – USGBC",
    year: "2018",
  },
  {
    title: "Maestría en Arquitectura Avanzada",
    institution: "IAAC – Barcelona",
    year: "2021",
  },
  {
    title: "Certificación BIM Manager",
    institution: "Autodesk Professional",
    year: "2022",
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Casa Obsidiana",
    category: "Residencial Privado",
    location: "Medellín, Colombia",
    year: "2024",
    description:
      "Residencia de lujo que dialoga con la topografía andina mediante planos escalonados y materiales autóctonos.",
    imagePlaceholder: "#1A1A2E",
    tags: ["Residencial", "Bioclimático", "Lujo"],
  },
  {
    id: 2,
    title: "Torre Vértice",
    category: "Corporativo Premium",
    location: "Bogotá, Colombia",
    year: "2023",
    description:
      "Complejo corporativo de 18 pisos con fachada paramétrica y certificación LEED Gold.",
    imagePlaceholder: "#1C1C2A",
    tags: ["Corporativo", "LEED", "Paramétrico"],
  },
  {
    id: 3,
    title: "Pabellón Alma",
    category: "Cultural",
    location: "Cartagena, Colombia",
    year: "2023",
    description:
      "Centro cultural contemporáneo que integra patrimonio histórico con arquitectura de vanguardia.",
    imagePlaceholder: "#1E1A1A",
    tags: ["Cultural", "Patrimonio", "Vanguardia"],
  },
];

export const DIFFERENTIAL_VALUES: DifferentialValue[] = [
  {
    number: "09+",
    label: "Años de Experiencia",
    description: "Trayectoria comprobada en proyectos de alta complejidad",
  },
  {
    number: "47",
    label: "Proyectos Completados",
    description: "Desde residencias exclusivas hasta complejos corporativos",
  },
  {
    number: "04",
    label: "Países",
    description: "Presencia activa en Colombia, México, España y EE.UU.",
  },
  {
    number: "03",
    label: "Certificaciones LEED",
    description: "Compromiso con la arquitectura sostenible de clase mundial",
  },
];

export const BUDGET_OPTIONS = [
  "< $50,000 USD",
  "$50,000 – $150,000 USD",
  "$150,000 – $500,000 USD",
  "$500,000 – $1,000,000 USD",
  "> $1,000,000 USD",
  "Por definir",
];

export const ESTABLISHMENT_TYPES = [
  "Residencia Privada",
  "Edificio Corporativo",
  "Centro Comercial",
  "Hotel / Resort",
  "Proyecto Cultural",
  "Desarrollo Urbano",
  "Restauración Patrimonial",
  "Otro",
];