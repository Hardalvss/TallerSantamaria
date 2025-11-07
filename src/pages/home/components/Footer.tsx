
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    servicios: [
      'Alineación 3D',
      'Balanceo',
      'Cambio de Aceite',
      'Revisión Tren Delantero',
      'Mantención General',
      'Diagnóstico'
    ],
    contacto: [
      'Av. Santa María 1234',
      'Santiago, Chile',
      '+56 9 1234 5678',
      'contacto@tallersantamaria.cl'
    ],
    horarios: [
      'Lunes - Viernes',
      '8:00 - 18:00',
      'Sábados',
      '8:00 - 13:00',
      'Domingos: Cerrado'
    ]
  };

  return (
    <footer 
      className="relative py-16"
      style={{
        background: `linear-gradient(to bottom, 
          #FFFFFF 0%, 
          rgba(255, 255, 255, 0.95) 30%, 
          rgba(248, 250, 252, 0.9) 70%, 
          #F1F5F9 100%
        )`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Logo y descripción */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                Taller Mecánico
                <span className="block text-[#06B6D4]">Santa María</span>
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Tu taller de confianza con más de 15 años de experiencia en servicios automotrices de calidad.
              </p>
            </div>
            
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
              >
                <i className="ri-facebook-fill"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
              >
                <i className="ri-instagram-line"></i>
              </a>
              <a
                href="https://wa.me/56912345678"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
              >
                <i className="ri-whatsapp-line"></i>
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800 mb-6">
              Nuestros Servicios
            </h4>
            <ul className="space-y-3">
              {footerLinks.servicios.map((servicio, index) => (
                <li key={index}>
                  <a
                    href="#servicios"
                    className="text-slate-600 hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
                  >
                    {servicio}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800 mb-6">
              Contacto
            </h4>
            <ul className="space-y-3">
              {footerLinks.contacto.map((item, index) => (
                <li key={index} className="text-slate-600">
                  {index === 2 ? (
                    <a
                      href={`tel:${item}`}
                      className="hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
                    >
                      {item}
                    </a>
                  ) : index === 3 ? (
                    <a
                      href={`mailto:${item}`}
                      className="hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
                    >
                      {item}
                    </a>
                  ) : (
                    item
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Horarios */}
          <div>
            <h4 className="text-lg font-semibold text-slate-800 mb-6">
              Horarios de Atención
            </h4>
            <ul className="space-y-3">
              {footerLinks.horarios.map((horario, index) => (
                <li key={index} className="text-slate-600">
                  {horario}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-slate-300 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-600 text-center md:text-left">
              © {currentYear} Taller Mecánico Santa María. Todos los derechos reservados.
            </p>
            
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-slate-600 hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
              >
                Política de Privacidad
              </a>
              <a
                href="#"
                className="text-slate-600 hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
              >
                Términos de Servicio
              </a>
              <a
                href="https://readdy.ai/?origin=logo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-[#06B6D4] transition-colors duration-300 cursor-pointer"
              >
                Website Builder
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}