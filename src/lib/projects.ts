export type PortfolioProject = {
  id: string;
  title: string;
  location: string;
  year: string;
  category: string;
  status: string;
  image: string;
  summary: string;
  scope: string[];
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "museo-futbolero",
    title: "Museo Futbolero",
    location: "Barranquilla",
    year: "2024",
    category: "Cultural / Comercial",
    status: "Desarrollado",
    image: "/ImagenesProyectos/PupilosPortada.jpg",
    summary:
      "Un espacio cultural de alto trafico pensado para traducir memoria deportiva, exhibicion y experiencia publica en una narrativa arquitectonica inmersiva.",
    scope: ["Concepto espacial", "Experiencia museografica", "Direccion material"],
  },
  {
    id: "puppilos-urban",
    title: "Puppilos Urban",
    location: "Barranquilla",
    year: "2026",
    category: "Retail / Marca",
    status: "En desarrollo",
    image: "/ImagenesProyectos/CrazyPortada.jpg",
    summary:
      "Proyecto comercial con lenguaje urbano, recorrido eficiente y una atmosfera de marca pensada para activar permanencia, visibilidad y conversion.",
    scope: ["Arquitectura comercial", "Identidad espacial", "Visual merchandising"],
  },
  {
    id: "frutos-de-dios",
    title: "Frutos de Dios",
    location: "Sincelejo",
    year: "2026",
    category: "Comercial / Experiencial",
    status: "En desarrollo",
    image: "/ImagenesProyectos/IconicPortada.jpg",
    summary:
      "Intervencion comercial enfocada en claridad operativa, calidez visual y una experiencia de compra cercana sin perder presencia arquitectonica.",
    scope: ["Layout operativo", "Materialidad", "Ambientacion"],
  },
  {
    id: "rayana-cocktail-bar",
    title: "Rayana Cocktail Bar",
    location: "Bogota",
    year: "2024",
    category: "Hospitality",
    status: "Desarrollado",
    image: "/ImagenesProyectos/RucartyPortada.jpg",
    summary:
      "Hospitality nocturno con atmosfera precisa, contrastes controlados y una secuencia espacial pensada para ritual, encuentro y recordacion.",
    scope: ["Interiorismo", "Iluminacion ambiental", "Detalle constructivo"],
  },
  {
    id: "residencia-atmosfera",
    title: "Residencia Atmosfera",
    location: "Colombia",
    year: "2025",
    category: "Residencial",
    status: "Concepto",
    image: "/ImagenesProyectos/UnikePortada.jpg",
    summary:
      "Vivienda privada de lenguaje sereno que prioriza luz natural, proporcion, privacidad y una relacion tactil con materiales nobles.",
    scope: ["Anteproyecto", "Curaduria material", "Visualizacion"],
  },
];
