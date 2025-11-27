import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="w-full py-6 px-6 flex justify-between items-center 
                 max-w-7xl mx-auto sticky top-0 z-50 bg-white/90 backdrop-blur-md"
    >
      {/* LOGO */}
      <h1 className="text-3xl font-bold" style={{ color: "#00ADB5" }}>
        LAURA CABOT
      </h1>

      {/* MENU DESKTOP */}
      <ul className="hidden md:flex gap-10 text-gray-700 font-medium text-lg">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#sobre-mi">Sobre mí</a></li>
        <li><a href="#habilidades">Habilidades</a></li>
        <li><a href="#proyectos">Proyectos</a></li>
        <li><a href="#experiencia">Experiencia</a></li>
        <li><a href="#contacto">Contacto</a></li>
      </ul>

      {/* BOTÓN HAMBURGUESA (solo móvil) */}
      <button
        className="md:hidden text-3xl text-gray-700"
        onClick={() => setOpen(!open)}
      >
        {open ? "✖" : "☰"}
      </button>

      {/* MENU MOBILE */}
      {open && (
        <div className="absolute left-0 top-full w-full bg-white shadow-lg 
                        rounded-b-3xl py-6 px-6 md:hidden z-50">
          <ul className="flex flex-col gap-6 text-gray-700 text-lg font-medium">
            <li><a onClick={() => setOpen(false)} href="#inicio">Inicio</a></li>
            <li><a onClick={() => setOpen(false)} href="#sobre-mi">Sobre mí</a></li>
            <li><a onClick={() => setOpen(false)} href="#habilidades">Habilidades</a></li>
            <li><a onClick={() => setOpen(false)} href="#proyectos">Proyectos</a></li>
            <li><a onClick={() => setOpen(false)} href="#experiencia">Experiencia</a></li>
            <li><a onClick={() => setOpen(false)} href="#contacto">Contacto</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
