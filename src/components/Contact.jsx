import { FiMail, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";

export default function Contacto() {
  return (
    <section id="contacto" className="w-full py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-center text-5xl font-serif font-bold text-gray-900 mb-4">
          Trabajemos juntos
        </h2>
        <div
          className="h-1 w-24 mx-auto rounded-full mb-10"
          style={{ backgroundColor: "#00ADB5" }}
        ></div>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          ¿Tienes un proyecto en mente? ¿Buscas talento creativo y resolutivo?
          Me encantaría escuchar tu idea.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">
              Envíame un mensaje
            </h3>

            <form
              action="https://formsubmit.co/laura.cabott@gmail.com"
              method="POST"
              className="space-y-5"
            >
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_next"
                value="https://portfolio-laura.com/gracias"
              />

              <div>
                <label className="block font-semibold mb-1">Nombre</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Tu nombre"
                  className="w-full border border-gray-200/50 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-[#00ADB5]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-gray-200/50 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2 focus:ring-[#00ADB5]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Mensaje</label>
                <textarea
                  name="message"
                  required
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows="5"
                  className="w-full border border-gray-200/50 rounded-xl px-4 py-3 text-gray-700 outline-none focus:ring-2
                 focus:ring-[#00ADB5]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-[#00ADB5] text-white font-semibold rounded-xl py-3 hover:bg-[#00939b] transition-all"
              >
                <FiSend className="text-xl" />
                Enviar mensaje
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-2xl font-serif font-bold mb-6">
              Conéctate conmigo
            </h3>

            <p className="text-gray-600 mb-6">
              También puedes encontrarme en estas plataformas. Me encanta
              conectar con otros profesionales y compartir conocimientos.
            </p>

            <div className="space-y-5">
              <a
                href="mailto:laura.cabott@gmail.com"
                className="flex items-center gap-4 p-5 border border-gray-200/50 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 bg-[#00ADB5] flex items-center justify-center rounded-full text-2xl text-white">
                  <FiMail />
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-600">laura.cabott@gmail.com</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/laura-cabot/"
                target="_blank"
                className="flex items-center gap-4 p-5 border border-gray-200/50 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 bg-[#00ADB5] flex items-center justify-center rounded-full text-2xl text-white">
                  <FiLinkedin />
                </div>
                <div>
                  <p className="font-semibold">LinkedIn</p>
                  <p className="text-gray-600">Conecta conmigo</p>
                </div>
              </a>

              <a
                href="https://github.com/Laura-Cabot"
                target="_blank"
                className="flex items-center gap-4 p-5 border border-gray-200/50 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="w-12 h-12 bg-[#00ADB5] flex items-center justify-center rounded-full text-2xl text-white">
                  <FiGithub />
                </div>
                <div>
                  <p className="font-semibold">GitHub</p>
                  <p className="text-gray-600">Revisa mi código</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
