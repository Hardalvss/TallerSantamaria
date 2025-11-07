
export default function Contact() {
  const contactInfo = [
    {
      icon: 'ri-map-pin-line',
      title: 'Dirección',
      info: 'Av. Santa María 1234, Santiago, Chile',
      action: 'Ver en Google Maps'
    },
    {
      icon: 'ri-phone-line',
      title: 'Teléfono',
      info: '+56 9 1234 5678',
      action: 'Llamar ahora'
    },
    {
      icon: 'ri-mail-line',
      title: 'Email',
      info: 'contacto@tallersantamaria.cl',
      action: 'Enviar email'
    },
    {
      icon: 'ri-time-line',
      title: 'Horarios',
      info: 'Lun - Vie: 8:00 - 18:00\nSáb: 8:00 - 13:00',
      action: 'Ver horarios'
    }
  ];

  return (
    <section 
      id="contacto" 
      className="py-20 relative"
      style={{
        background: `linear-gradient(to bottom, 
          #F8FAFC 0%, 
          rgba(248, 250, 252, 0.95) 30%, 
          rgba(255, 255, 255, 0.9) 70%, 
          #FFFFFF 100%
        )`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-800">
            <span className="text-[#06B6D4]">Contáctanos</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Estamos aquí para ayudarte. Contáctanos por cualquiera de estos medios
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Información de contacto */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-8">
              Información de Contacto
            </h3>
            
            {contactInfo.map((item, index) => (
              <div 
                key={index}
                className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 hover:bg-white hover:border-slate-300 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${item.icon} text-xl text-white`}></i>
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 mb-3 whitespace-pre-line">
                      {item.info}
                    </p>
                    <button className="text-[#06B6D4] hover:text-[#0891B2] font-semibold transition-colors duration-300 cursor-pointer">
                      {item.action} →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mapa */}
          <div className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 shadow-xl">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Nuestra Ubicación
            </h3>
            
            <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.8944!2d-70.6506!3d-33.4489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI2JzU2LjAiUyA3MMKwMzknMDIuMiJX!5e0!3m2!1ses!2scl!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl"
              ></iframe>
            </div>
            
            <div className="mt-6 text-center">
              <button className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] hover:from-[#0891B2] hover:to-[#0E7490] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl">
                <i className="ri-navigation-line mr-2"></i>
                Cómo Llegar
              </button>
            </div>
          </div>
        </div>

        {/* Botones de acción rápida */}
        <div className="text-center mt-16">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-xl hover:shadow-green-500/25"
            >
              <i className="ri-whatsapp-line mr-2"></i>
              WhatsApp
            </a>
            
            <a
              href="tel:+56912345678"
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-xl hover:shadow-blue-500/25"
            >
              <i className="ri-phone-line mr-2"></i>
              Llamar
            </a>
            
            <a
              href="mailto:contacto@tallersantamaria.cl"
              className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-xl hover:shadow-purple-500/25"
            >
              <i className="ri-mail-line mr-2"></i>
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}