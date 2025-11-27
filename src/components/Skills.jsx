export default function Habilidades() {
  return (
    <section id="habilidades" className="w-full py-28"
    style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">
            Habilidades
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded-full"
            style={{ backgroundColor: "#00ADB5" }}
          ></div>

          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Un conjunto versátil de habilidades técnicas y creativas para dar vida a proyectos digitales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          <div className="bg-[#E8F9FB] rounded-3xl p-10">
            <h3 className="text-2xl font-serif font-bold mb-6 text-gray-900">
              Frontend Development
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "React",
                "Angular",
                "TypeScript",
                "JavaScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Electron",
                "UI Layout",
                "Responsive Design"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white shadow-sm rounded-full text-gray-800 text-sm font-sans"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#E8F9FB] rounded-3xl p-10">
            <h3 className="text-2xl font-serif font-bold mb-6 text-gray-900">
              UI / UX Design
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Accesibilidad (A11y)",
                "Arquitectura Visual",
                "Diseño de Interfaces",
                "User-Centered Design",
                "Prototipado Simple",
                "Figma (básico)"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white shadow-sm rounded-full text-gray-800 text-sm font-sans"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#F3F5F9] rounded-3xl p-10">
            <h3 className="text-2xl font-serif font-bold mb-6 text-gray-900">
              Marketing Digital
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Social Media",
                "Content Strategy",
                "Branding",
                "Edición de Contenido",
                "SEO básico",
                "Redacción Digital",
                "Gestión de Redes"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white shadow-sm rounded-full text-gray-800 text-sm font-sans"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#F3F5F9] rounded-3xl p-10">
            <h3 className="text-2xl font-serif font-bold mb-6 text-gray-900">
              En Desarrollo
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Node.js",
                "Express",
                "MySQL",
                "API REST",
                "Autenticación (JWT)"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white shadow-sm rounded-full text-gray-800 text-sm font-sans"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6">
            Herramientas & Metodologías
          </h3>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Git & GitHub",
              "Scrum",
              "Metodologías Ágiles",
              "Documentación Técnica"
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white shadow-sm rounded-full text-gray-800 text-sm font-sans"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <p className="text-center text-gray-500 text-lg mt-16 italic">
          “Siempre aprendiendo, siempre creciendo.”
        </p>
      </div>
    </section>


  );
}
