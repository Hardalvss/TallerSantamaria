
import { memo } from 'react';

const ServicesHero = memo(() => {
  return (
    <section 
      className="pt-24 pb-16 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, 
          rgba(15, 23, 42, 0.95) 0%, 
          rgba(30, 41, 59, 0.9) 50%, 
          rgba(51, 65, 85, 0.8) 100%
        ), url('https://readdy.ai/api/search-image?query=modern%20automotive%20workshop%20with%20professional%20mechanics%20working%20on%20cars%2C%20clean%20organized%20garage%20with%20advanced%20equipment%2C%20bright%20lighting%2C%20professional%20automotive%20service%20center%20with%20tools%20and%20machinery%2C%20industrial%20setting%20with%20blue%20and%20cyan%20lighting%20accents&width=1920&height=800&seq=services-hero&orientation=landscape')`
      }}
    >
      <div 
        className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/60 to-slate-700/40"
      ></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
            Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Servicios</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-200 mb-8 leading-relaxed drop-shadow-lg">
            Servicios automotrices de calidad premium con tecnología de vanguardia y profesionales especializados
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-slate-300">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
              <span>Tecnología Avanzada</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
              <span>Profesionales Certificados</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full"></div>
              <span>Garantía de Calidad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

ServicesHero.displayName = 'ServicesHero';

export default ServicesHero;
