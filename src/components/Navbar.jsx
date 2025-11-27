export default function Navbar() {
  return (
    <nav
      className="w-full py-6 px-6 flex justify-between items-center 
                    max-w-7xl mx-auto sticky top-0 z-50 bg-white/90 backdrop-blur-md"
    >
      <h1 className="text-3xl font-bold" style={{ color: "#00ADB5" }}>
        LAURA CABOT
      </h1>

      <ul className="hidden md:flex gap-10 text-gray-700 font-medium text-lg">
        <li>
          <a href="#inicio">Inicio</a>
        </li>
        <li>
          <a href="#sobre-mi">Sobre mí</a>
        </li>
        <li>
          <a href="#habilidades">Habilidades</a>
        </li>
        <li>
          <a href="#proyectos">Proyectos</a>
        </li>
        <li>
          <a href="#experiencia">Experiencia</a>
        </li>
        <li>
          <a href="#contacto">Contacto</a>
        </li>
      </ul>
    </nav>
  );
}
