
export default function Gallery() {
  const images = [
    {
      url: 'https://readdy.ai/api/search-image?query=Modern%20automotive%20repair%20shop%20interior%20with%20professional%20mechanics%20working%20on%20car%20alignment%20equipment%2C%20clean%20organized%20workspace%2C%20bright%20lighting%2C%20tools%20and%20machinery%20visible%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-1&orientation=landscape',
      title: 'Alineación 3D',
      description: 'Tecnología de última generación'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Professional%20car%20mechanic%20performing%20wheel%20balancing%20service%20in%20modern%20garage%2C%20precision%20equipment%2C%20clean%20environment%2C%20automotive%20tools%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-2&orientation=landscape',
      title: 'Balanceo Profesional',
      description: 'Precisión en cada servicio'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Car%20engine%20oil%20change%20service%20in%20professional%20automotive%20workshop%2C%20mechanic%20working%20under%20car%20hood%2C%20clean%20garage%20environment%2C%20automotive%20maintenance%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-3&orientation=landscape',
      title: 'Cambio de Aceite',
      description: 'Productos de primera calidad'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Automotive%20suspension%20and%20steering%20system%20inspection%20in%20modern%20repair%20shop%2C%20professional%20mechanic%20examining%20car%20parts%2C%20clean%20workshop%20environment%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-4&orientation=landscape',
      title: 'Revisión Tren Delantero',
      description: 'Inspección completa'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Professional%20automotive%20diagnostic%20equipment%20and%20computer%20scanning%20tools%20in%20modern%20repair%20shop%2C%20mechanic%20using%20diagnostic%20scanner%2C%20clean%20organized%20workspace%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-5&orientation=landscape',
      title: 'Diagnóstico Computarizado',
      description: 'Tecnología avanzada'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Complete%20automotive%20maintenance%20service%20in%20professional%20garage%2C%20multiple%20mechanics%20working%20on%20different%20cars%2C%20organized%20clean%20workshop%20environment%2C%20realistic%20photography%20style&width=600&height=400&seq=gallery-6&orientation=landscape',
      title: 'Mantención General',
      description: 'Servicio completo'
    }
  ];

  return (
    <section 
      id="galeria" 
      className="py-20 relative"
      style={{
        background: `linear-gradient(to bottom, 
          #FFFFFF 0%, 
          rgba(255, 255, 255, 0.98) 30%, 
          rgba(255, 255, 255, 0.95) 70%, 
          #F8FAFC 100%
        )`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-800">
            Nuestra <span className="text-[#06B6D4]">Galería</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Conoce nuestras instalaciones y el trabajo profesional que realizamos día a día
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white border border-slate-200"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl font-bold mb-2 drop-shadow-lg">
                    {image.title}
                  </h3>
                  <p className="text-slate-200 drop-shadow-md">
                    {image.description}
                  </p>
                </div>
              </div>
              
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-eye-line text-white text-lg"></i>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] hover:from-[#0891B2] hover:to-[#0E7490] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-xl hover:shadow-cyan-500/25">
            <i className="ri-image-line mr-2"></i>
            Ver Más Fotos
          </button>
        </div>
      </div>
    </section>
  );
}