export default function About() {
  return (
    <section id="sobre-mi" className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">
            Sobre mí
          </h2>
          <div
            className="h-1 w-20 mx-auto rounded-full"
            style={{ backgroundColor: "#00ADB5" }}
          ></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="text-gray-700 text-lg leading-relaxed">
            <p className="mb-6">
              Soy desarrolladora web frontend con{" "}
              <span className="font-semibold">
                pasión por el diseño y la experiencia de usuario.
              </span>{" "}
              Mi formación en UI/UX y marketing digital me permite crear
              soluciones que no solo funcionan perfectamente, sino que también
              conectan emocionalmente con los usuarios.
            </p>

            <p className="mb-6">
              Actualmente en formación como desarrolladora Full Stack, combino
              mi experiencia académica con proyectos freelance reales donde he
              puesto a prueba mi capacidad para trabajar bajo presión y entregar
              resultados de calidad.
            </p>

            <p>
              Mi enfoque se centra en{" "}
              <span className="font-semibold">
                transformar ideas complejas en experiencias digitales simples,
                elegantes y efectivas.
              </span>
            </p>
          </div>

          <div className="flex justify-center">
            <div className="bg-[#E8F9FB] rounded-3xl p-14 w-[380px] shadow-sm flex flex-col items-center">
              <div className="mb-8">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00ADB5"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </div>

              <h3 className="text-2xl font-serif font-bold text-gray-900 text-center">
                Creatividad + Código
              </h3>
              <p className="text-gray-600 mt-2 text-center text-lg font-sans">
                La combinación perfecta
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-24">
          <div className="p-10 border border-gray-200 rounded-2xl shadow-sm">
            <div className="mb-6">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                stroke="#00ADB5"
                fill="none"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 6v6l4 2"></path>
              </svg>
            </div>
            <h4 className="text-xl font-serif font-bold mb-2">
              Diseño con propósito
            </h4>
            <p className="text-gray-600 text-base font-sans">
              Cada pixel cuenta. Creo interfaces que no solo se ven bien, sino
              que resuelven problemas reales.
            </p>
          </div>

          <div className="p-10 border border-gray-200 rounded-2xl shadow-sm">
            <div className="mb-6">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                stroke="#00ADB5"
                fill="none"
                strokeWidth="2"
              >
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </div>
            <h4 className="text-xl font-serif font-bold mb-2">Código limpio</h4>
            <p className="text-gray-600 text-base font-sans">
              Desarrollo con buenas prácticas, priorizando mantenibilidad y
              rendimiento.
            </p>
          </div>

          <div className="p-10 border border-gray-200 rounded-2xl shadow-sm">
            <div className="mb-6">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                stroke="#00ADB5"
                fill="none"
                strokeWidth="2"
              >
                <polyline points="3 17 9 11 13 15 21 7"></polyline>
              </svg>
            </div>
            <h4 className="text-xl font-serif font-bold mb-2">
              Orientación a resultados
            </h4>
            <p className="text-gray-600 text-base font-sans">
              Me enfoco en soluciones que generen impacto real en usuarios y
              negocio.
            </p>
          </div>

          <div className="p-10 border border-gray-200 rounded-2xl shadow-sm">
            <div className="mb-6">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                stroke="#00ADB5"
                fill="none"
                strokeWidth="2"
              >
                <polyline points="13 2 13 10 21 10"></polyline>
                <polyline points="11 22 11 14 3 14"></polyline>
              </svg>
            </div>
            <h4 className="text-xl font-serif font-bold mb-2">Adaptabilidad</h4>
            <p className="text-gray-600 text-base font-sans">
              Me adapto rápido a nuevos desafíos y tecnologías, incluso bajo
              presión.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
