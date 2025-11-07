
export default function Services() {
  const services = [
    {
      icon: 'ri-settings-3-line',
      title: 'Alineación 3D',
      description: 'Tecnología de última generación para una alineación precisa y duradera de tu vehículo.',
      price: 'Desde $25.000'
    },
    {
      icon: 'ri-refresh-line',
      title: 'Balanceo',
      description: 'Balanceo profesional de ruedas para una conducción suave y segura.',
      price: 'Desde $15.000'
    },
    {
      icon: 'ri-drop-line',
      title: 'Cambio de Aceite',
      description: 'Cambio de aceite y filtros con productos de primera calidad.',
      price: 'Desde $20.000'
    },
    {
      icon: 'ri-car-line',
      title: 'Revisión Tren Delantero',
      description: 'Inspección completa del sistema de suspensión y dirección.',
      price: 'Desde $30.000'
    },
    {
      icon: 'ri-tools-line',
      title: 'Mantención General',
      description: 'Servicio completo de mantención preventiva para tu vehículo.',
      price: 'Desde $40.000'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Diagnóstico',
      description: 'Diagnóstico computarizado para detectar fallas en tu vehículo.',
      price: 'Desde $18.000'
    }
  ];

  return (
    <section 
      id="servicios" 
      className="py-20 relative"
      style={{
        background: `linear-gradient(to bottom, 
          #0F172A 0%, 
          #1E293B 30%, 
          #334155 70%, 
          rgba(255, 255, 255, 0.95) 100%
        )`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg">
            Nuestros <span className="text-[#06B6D4]">Servicios</span>
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Ofrecemos una amplia gama de servicios automotrices con la más alta calidad y tecnología avanzada
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-300 hover:transform hover:scale-105 shadow-xl hover:shadow-2xl group"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#06B6D4] to-[#0891B2] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <i className={`${service.icon} text-2xl text-white`}></i>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#06B6D4] transition-colors duration-300">
                {service.title}
              </h3>
              
              <p className="text-slate-200 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="flex justify-between items-center">
                <span className="text-[#06B6D4] font-bold text-lg">
                  {service.price}
                </span>
                <button className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] hover:from-[#0891B2] hover:to-[#0E7490] text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl">
                  Solicitar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}