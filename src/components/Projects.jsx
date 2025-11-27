export default function Proyectos() {
  return (
    <section id="proyectos" className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-gray-900 mb-4">
            Proyectos
          </h2>
          <div
            className="h-1 w-24 mx-auto rounded-full"
            style={{ backgroundColor: "#00ADB5" }}
          ></div>

          <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
            Una selección de proyectos desarrollados en aplicaciones web y de
            escritorio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <ProjectCard
            type="Freelance"
            title="Gestión Total"
            description="Plataforma financiera multimoneda con balances automáticos, conversión en tiempo real, administración de activos, facturas, deudas y reportes gráficos. Incluye interfaz bilingüe y análisis completo."
            tech={[
              "Angular",
              "TypeScript",
              "Tailwind",
              "LocalStorage",
              "API REST",
            ]}
            demo="https://gestion-total.netlify.app/"
            github="https://github.com/Laura-Cabot/Gestion-Total"
          />

          <ProjectCard
            type="Freelance"
            title="Template Manager"
            description="Aplicación de escritorio para crear proyectos a partir de plantillas reutilizables. Genera automáticamente carpetas, subdirectorios heredados, archivos Markdown y contenido editable mediante un editor integrado."
            tech={[
              "Angular",
              "Electron",
              "TypeScript",
              "IPC",
              "FileSystem",
              "Tailwind",
            ]}
            github="https://github.com/Laura-Cabot/Template-Manager"
            demo="https://1drv.ms/u/c/eb3f8908011a856f/EQO4_gLgi4JKsaKeelb0egQBPpfIL3B4Ry07dFzOBM3Nqg?e=J6lftS"
          />

          <ProjectCard
            type="Freelance"
            title="File Manager Desktop"
            description="Explorador de archivos y gestor de proyectos de escritorio. Permite crear, renombrar y organizar carpetas, gestionar proyectos independientes y visualizar contenido desde una interfaz moderna."
            tech={[
              "Angular",
              "Electron",
              "TypeScript",
              "FileSystem",
              "Tailwind",
            ]}
            github="https://github.com/Laura-Cabot/file-manager"
            demo="https://1drv.ms/u/c/eb3f8908011a856f/EVYIiVc04NZHhUb5MVPrYmgBa11cVnw30t5I7aC2sSieVg?e=wu5jX9"
          />

          <ProjectCard
            type="Freelance"
            title="Mi Closet"
            description="Aplicación web para una tienda de ropa con catálogo dinámico, carrito de compras y panel administrativo completo. Permite gestionar categorías, productos e imágenes, todo sincronizado con Firebase."
            tech={[
              "Angular",
              "TypeScript",
              "Firebase",
              "Firestore",
              "Tailwind",
            ]}
            github="https://github.com/Laura-Cabot/mi-closet"
            demo="https://mi-closett.netlify.app/"
          />

          <ProjectCard
            type="Académico"
            title="Million Deco House"
            description="API simulada con JSON para gestionar productos, categorías y datos de decoración. Incluye estructura REST y consumo desde frontend estático. Proyecto desarrollado para UNICEN."
            tech={["JavaScript", "JSON", "REST", "Fetch API", "HTML", "CSS"]}
            github="https://github.com/Laura-Cabot/integrador-decoracion-backend"
            demo="https://laura-cabot.github.io/integrador-decoracion-backend/"
          />

          <ProjectCard
            type="Académico"
            title="Librería Paulo Coelho"
            description="Sitio web temático inspirado en las obras de Paulo Coelho. Presenta un catálogo de libros con diseño moderno, navegación clara y estructura de librería online. Proyecto realizado para la Universidad Nacional de Tres de Febrero."
            tech={["React", "CSS", "JavaScript", "Frontend"]}
            github="https://github.com/Laura-Cabot/Paulo-Coelho"
            demo="https://paulo-coelho.netlify.app/"
          />

          <ProjectCard
            type="Académico"
            title="Rutina Saludable"
            description="Aplicación creada desde cero con un diseño simple y agradable, pensada para ayudar al usuario a organizar sus hábitos diarios. Permite crear, editar y marcar rutinas personalizadas, almacenando el progreso sin necesidad de backend."
            tech={["React", "CSS", "JavaScript", "LocalStorage"]}
            github="https://github.com/Laura-Cabot/rutina-saludable"
            demo="https://rutina-saludable.netlify.app/"
          />

          <ProjectCard
            type="Académico"
            title="Seguros del Hogar"
            description="Proyecto sencillo pero funcional desarrollado en React con Tailwind, que permite simular cotizaciones, administrar datos y guardar información en LocalStorage. Fue creado como parte de la cursada en la Universidad de Tres de Febrero."
            tech={["React", "Tailwind", "JavaScript", "LocalStorage"]}
            github="https://github.com/Laura-Cabot/seguros-del-hogar"
            demo="https://seguros-del-hogar.netlify.app/"
          />
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ type, title, description, tech, demo, github }) {
  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-[#E8F9FB] p-4">
        <span className="px-4 py-1 bg-[#00ADB5] text-white text-sm rounded-full">
          {type}
        </span>
      </div>

      <div className="p-8">
        <h3 className="text-2xl font-serif font-bold mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((item) => (
            <span
              key={item}
              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {(demo || github) && (
          <div className="flex gap-8 mt-7">
            {demo && (
              <a
                href={demo}
                target="_blank"
                className="text-[#00ADB5] font-bold text-xl hover:underline"
              >
                Demo →
              </a>
            )}

            {github && (
              <a
                href={github}
                target="_blank"
                className="text-[#00ADB5] font-bold text-xl hover:underline"
              >
                GitHub →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
