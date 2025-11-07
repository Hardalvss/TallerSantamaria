
import { memo } from 'react';

const Hero = memo(() => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20automotive%20repair%20shop%20garage%20with%20professional%20mechanics%20working%20on%20cars%2C%20clean%20industrial%20environment%20with%20advanced%20diagnostic%20equipment%2C%20bright%20lighting%2C%20professional%20atmosphere%2C%20high-tech%20automotive%20service%20center&width=1920&height=1080&seq=hero-bg&orientation=landscape')`
        }}
      />
      
      {/* Overlay con degradado */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-800/80 to-white/10" />
      
      {/* Contenido */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Taller Mecánico
            <span className="block text-cyan-400 mt-2">Santa María</span>
          </h1>
          
          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Expertos en mantención y reparación automotriz con más de 20 años de experiencia. 
            Tu vehículo en las mejores manos.
          </p>
          
          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <a
              href="#servicios"
              className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-cyan-600 hover:to-cyan-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Ver Servicios
            </a>
            <a
              href="#reservas"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg border border-white/20 hover:bg-white/20 transform hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >
              Reservar Cita
            </a>
          </div>
          
          {/* Información de contacto rápido */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-12 text-slate-200">
            <div className="flex items-center space-x-2">
              <i className="ri-phone-line text-cyan-400 text-xl"></i>
              <span className="font-medium">+56 9 1234 5678</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-time-line text-cyan-400 text-xl"></i>
              <span className="font-medium">Lun - Vie: 8:00 - 18:00</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="ri-map-pin-line text-cyan-400 text-xl"></i>
              <span className="font-medium">Santiago, Chile</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#servicios" className="text-white/60 hover:text-white transition-colors">
          <i className="ri-arrow-down-line text-2xl"></i>
        </a>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;
