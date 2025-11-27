export default function Certifications() {
  return (
    <section id="certificaciones" className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">
          Certificaciones
        </h2>
        <div
          className="h-1 w-24 rounded-full mb-10"
          style={{ backgroundColor: "#00ADB5" }}
        ></div>

        <div className="border border-[#00ADB5] rounded-3xl p-10 shadow-sm bg-white">
          <ul className="space-y-6 text-gray-800 text-lg">
            <li>
              <strong className="text-[#00ADB5]">
                Scrum Fundamentals Certification
              </strong>
              <span className="block text-sm text-gray-600">
                ScrumStudy — Credenciales disponibles a solicitud
              </span>
            </li>

            <li>
              <strong className="text-[#00ADB5]">Postman Student Expert</strong>
              <span className="block text-sm text-gray-600">
                Postman — Credenciales disponibles a solicitud
              </span>
            </li>

            <li>
              <strong className="text-[#00ADB5]">
                Diplomatura en Desarrollo Frontend
              </strong>
              <span className="block text-sm text-gray-600">
                Universidad Nacional de Tres de Febrero (UNTREF)
              </span>
            </li>

            <li>
              <strong className="text-[#00ADB5]">
                Certificación en Marketing Digital
              </strong>
              <span className="block text-sm text-gray-600">
                Universidad de Belgrano (UB) — Trabajo final en curso
              </span>
            </li>

            <li>
              <strong className="text-[#00ADB5]">
                Diplomatura en Desarrollo Full Stack
              </strong>
              <span className="block text-sm text-gray-600">
                Universidad Nacional del Centro (UNICEN) — En formación
              </span>
            </li>

            <li>
              <strong className="text-[#00ADB5]">Cursos complementarios</strong>
              <span className="block text-sm text-gray-600">
                Capacitar • Udemy — HTML, CSS, JavaScript, APIs, React,
                Tailwind, fundamentos de UI
              </span>
              <span className="block text-sm text-gray-600">
                Credenciales disponibles a solicitud
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
