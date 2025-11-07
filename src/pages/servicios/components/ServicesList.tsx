
import { memo, useMemo, useCallback } from 'react';

interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  price: string;
  category: string;
  features: string[];
  duration: string;
}

interface ServicesListProps {
  filteredServiceIds?: string[];
}

const ServicesList = memo(({ filteredServiceIds }: ServicesListProps) => {
  const allServices: Service[] = useMemo(() => [
    {
      id: 'alineacion-3d',
      icon: 'ri-settings-3-line',
      title: 'Alineación 3D',
      description: 'Tecnología de última generación para una alineación precisa y duradera de tu vehículo.',
      price: 'Desde $25.000',
      category: 'Suspensión',
      features: ['Tecnología 3D', 'Medición precisa', 'Ajuste computarizado', 'Garantía 6 meses'],
      duration: '45 min'
    },
    {
      id: 'balanceo',
      icon: 'ri-refresh-line',
      title: 'Balanceo',
      description: 'Balanceo profesional de ruedas para una conducción suave y segura.',
      price: 'Desde $15.000',
      category: 'Ruedas',
      features: ['Balanceadora digital', 'Pesas de calidad', 'Revisión completa', 'Garantía 3 meses'],
      duration: '30 min'
    },
    {
      id: 'cambio-aceite',
      icon: 'ri-drop-line',
      title: 'Cambio de Aceite',
      description: 'Cambio de aceite y filtros con productos de primera calidad.',
      price: 'Desde $20.000',
      category: 'Motor',
      features: ['Aceites premium', 'Filtro original', 'Revisión de niveles', 'Garantía 5.000 km'],
      duration: '25 min'
    },
    {
      id: 'tren-delantero',
      icon: 'ri-car-line',
      title: 'Revisión Tren Delantero',
      description: 'Inspección completa del sistema de suspensión y dirección.',
      price: 'Desde $30.000',
      category: 'Suspensión',
      features: ['Inspección visual', 'Prueba en elevador', 'Reporte detallado', 'Cotización gratuita'],
      duration: '60 min'
    },
    {
      id: 'mantencion-general',
      icon: 'ri-tools-line',
      title: 'Mantención General',
      description: 'Servicio completo de mantención preventiva para tu vehículo.',
      price: 'Desde $40.000',
      category: 'Mantención',
      features: ['Revisión 20 puntos', 'Cambio de aceite', 'Filtros incluidos', 'Reporte completo'],
      duration: '90 min'
    },
    {
      id: 'diagnostico',
      icon: 'ri-shield-check-line',
      title: 'Diagnóstico',
      description: 'Diagnóstico computarizado para detectar fallas en tu vehículo.',
      price: 'Desde $18.000',
      category: 'Electrónica',
      features: ['Scanner profesional', 'Códigos de error', 'Reporte impreso', 'Asesoría técnica'],
      duration: '40 min'
    },
    {
      id: 'frenos',
      icon: 'ri-brake-line',
      title: 'Sistema de Frenos',
      description: 'Revisión y mantención completa del sistema de frenos.',
      price: 'Desde $35.000',
      category: 'Frenos',
      features: ['Pastillas premium', 'Líquido de frenos', 'Revisión discos', 'Garantía 1 año'],
      duration: '75 min'
    },
    {
      id: 'transmision',
      icon: 'ri-settings-4-line',
      title: 'Transmisión',
      description: 'Servicio especializado para transmisión manual y automática.',
      price: 'Desde $45.000',
      category: 'Transmisión',
      features: ['Aceite especializado', 'Filtros originales', 'Ajustes precisos', 'Garantía 6 meses'],
      duration: '120 min'
    }
  ], []);

  // Filtrar servicios basado en los IDs proporcionados
  const services = useMemo(() => {
    if (!filteredServiceIds || filteredServiceIds.length === 0) {
      return allServices;
    }
    return allServices.filter(service => 
      filteredServiceIds.some(filteredService => 
        typeof filteredService === 'string' ? filteredService === service.id : filteredService.id === service.id
      )
    );
  }, [allServices, filteredServiceIds]);

  const handleBookService = useCallback((serviceName: string) => {
    // Scroll to booking form or navigate to booking page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // You can add navigation to booking form here
  }, []);

  return (
    <section id="servicios" className="py-20 bg-gradient-to-b from-slate-700 via-slate-600 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white drop-shadow-lg">
            Servicios <span className="text-cyan-400">Especializados</span>
          </h2>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed">
            Cada servicio está diseñado para mantener tu vehículo en óptimas condiciones
          </p>
        </div>

        {services.length === 0 ? (
          <div className="text-center py-16">
            <i className="ri-search-line text-6xl text-slate-400 mb-4"></i>
            <h3 className="text-2xl font-bold text-white mb-2">No se encontraron servicios</h3>
            <p className="text-slate-300">Intenta con otro término de búsqueda</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                id={service.id}
                className="bg-white/95 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white hover:shadow-2xl transition-all duration-300 hover:transform hover:scale-105 group"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <i className={`${service.icon} text-2xl text-white`}></i>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                      {service.category}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">{service.duration}</p>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-slate-800 group-hover:text-cyan-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-700 mb-2">Incluye:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-xs text-slate-600">
                        <i className="ri-check-line text-cyan-500 mr-2 text-sm"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Footer */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                  <span className="text-cyan-600 font-bold text-lg">
                    {service.price}
                  </span>
                  <button 
                    onClick={() => handleBookService(service.title)}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl text-sm"
                  >
                    Reservar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-600/20 backdrop-blur-sm border border-white/30 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿No encuentras el servicio que necesitas?
            </h3>
            <p className="text-slate-200 mb-6">
              Contáctanos y te ayudaremos con cualquier necesidad automotriz que tengas
            </p>
            <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl">
              Contactar Ahora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

ServicesList.displayName = 'ServicesList';

export default ServicesList;
