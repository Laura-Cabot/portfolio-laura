export default function Hero() {
  return (
    <section
      id="inicio"
      className="w-full pt-40 pb-32 text-center"
      style={{
        background: "#F7F7F7",
      }}
    >
      <p
        className="text-sm font-semibold tracking-widest mb-6"
        style={{ color: "#00ADB5" }}
      >
        FRONTEND DEVELOPER & UI/UX DESIGNER
      </p>

      <h1 className="font-serif text-[70px] leading-20 font-bold mb-8">
        Diseño que <span style={{ color: "#00ADB5" }}>resuelve</span> <br />
        Código que <span style={{ color: "#00ADB5" }}>conecta</span>
      </h1>

      <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
        Desarrolladora web frontend especializada en crear experiencias
        digitales que combinan diseño excepcional con soluciones técnicas
        efectivas.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#proyectos"
          className="px-6 py-3 rounded-full font-medium text-white"
          style={{ backgroundColor: "#00ADB5" }}
        >
          Ver mi trabajo →
        </a>

        <a
          href="#contacto"
          className="border border-gray-300 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition"
        >
          Hablemos
        </a>
      </div>
      <div className="mt-32 flex justify-center">
        <div className="mouse-container">
          <div className="mouse"></div>
        </div>
      </div>
    </section>
  );
}
