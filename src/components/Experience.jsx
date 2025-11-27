export default function Experiencia() {
  return (
    <section
      id="experiencia"
      className="w-full py-28"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">
            Experiencia
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded-full"
            style={{ backgroundColor: "#00ADB5" }}
          ></div>
        </div>

        <div
          className="absolute left-1/2 top-40 w-0.5 bg-[#00ADB5] transform -translate-x-1/2 opacity-40"
          style={{ height: "calc(100% - 200px)" }}
        ></div>

        <div className="space-y-20">
          <TimelineCardOffset
            side="left"
            icon={<IconBolso />}
            year="2024 - Presente"
            title="Desarrolladora Frontend Freelance"
            subtitle="Proyectos Independientes"
            description="Desarrollo de sitios web y aplicaciones para clientes diversos, desde landing pages hasta plataformas completas. Enfoque en diseño responsive, accesibilidad y experiencia de usuario."
            bullets={[
              "Más de 5 proyectos entregados con éxito",
              "100% de satisfacción del cliente",
              "Implementación de buenas prácticas de SEO y accesibilidad",
            ]}
          />

          <TimelineCardOffset
            side="right"
            icon={<IconGraduacion />}
            year="2024 - En curso"
            title="Desarrolladora Full Stack"
            subtitle="Programa de Formación Técnica"
            description="Formación intensiva en desarrollo web full stack, incluyendo backend con Node.js, bases de datos SQL, arquitectura de aplicaciones y APIs REST."
            bullets={[
              "Proyectos prácticos con tecnologías modernas",
              "Colaboración con metodologías ágiles",
              "Desarrollo de API REST y manejo de bases de datos",
            ]}
          />

          <TimelineCardOffset
            side="left"
            icon={<IconGraduacion />}
            year="2023 - 2024"
            title="Marketing Digital & UI/UX Design"
            subtitle="Estudios Especializados"
            description="Formación en estrategias de marketing digital, diseño de interfaces, experiencia de usuario y contenido optimizado para conversión."
            bullets={[
              "Certificación en diseño UI/UX",
              "Proyectos de análisis y optimización web",
              "Estrategias de contenido y SEO",
            ]}
          />

          <TimelineCardOffset
            side="right"
            icon={<IconBolso />}
            year="2024 - Actual"
            title="Proyectos Académicos"
            subtitle="Diversos Clientes & Estudios"
            description="Desarrollo de múltiples proyectos web como parte de la formación, incluyendo aplicaciones interactivas, sitios corporativos y portfolios."
            bullets={[
              "Calificaciones destacadas en proyectos finales",
              "Diseños pixel-perfect",
              "Trabajo en equipo interdisciplinario",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function TimelineCardOffset({
  side,
  icon,
  year,
  title,
  subtitle,
  description,
  bullets,
}) {
  const isLeft = side === "left";

  return (
    <div className="relative flex justify-center">
      <div
        className={`
    absolute 
    top-1/2 -translate-y-1/2
    w-16 h-16 rounded-full 
    bg-[#00ADB5] text-white flex items-center justify-center shadow-lg
    ${isLeft ? "-right-3" : "-left-3"}

  `}
      >
        {icon}
      </div>

      <div
        className={`
          bg-white border border-gray-200 rounded-3xl p-10 shadow-sm 
          w-full md:w-[80%]
          ${isLeft ? "ml-20" : "mr-20"}
        `}
      >
        <span className="inline-block px-4 py-1 bg-[#E8F9FB] rounded-full text-sm text-gray-700 mb-3">
          {year}
        </span>

        <h3 className="text-2xl font-serif font-bold text-gray-900">{title}</h3>
        <h4 className="text-[#00ADB5] font-semibold mb-4">{subtitle}</h4>

        <p className="text-gray-600 mb-4">{description}</p>

        <ul className="text-gray-600 space-y-2">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-[#00ADB5] text-lg">•</span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function IconBolso() {
  return (
    <svg
      width="28"
      height="28"
      stroke="white"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a4 4 0 018 0v2" />
    </svg>
  );
}

function IconGraduacion() {
  return (
    <svg
      width="28"
      height="28"
      stroke="white"
      fill="none"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M22 9l-10-5L2 9l10 5 10-5z" />
      <path d="M6 10v4c0 3 4 5 6 5s6-2 6-5v-4" />
    </svg>
  );
}
