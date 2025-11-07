
import { useState, useMemo, useCallback, memo } from 'react';

interface Service {
  id: string;
  title: string;
  category: string;
  keywords: string[];
}

interface SearchBarProps {
  onSearchResults?: (filteredServices: Service[]) => void;
}

const SearchBar = memo(({ onSearchResults }: SearchBarProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const services: Service[] = useMemo(() => [
    {
      id: 'alineacion-3d',
      title: 'Alineación 3D',
      category: 'Suspensión',
      keywords: ['alineacion', 'alineamiento', '3d', 'ruedas', 'direccion', 'suspension']
    },
    {
      id: 'balanceo',
      title: 'Balanceo',
      category: 'Ruedas',
      keywords: ['balanceo', 'ruedas', 'vibracion', 'equilibrio', 'neumaticos']
    },
    {
      id: 'cambio-aceite',
      title: 'Cambio de Aceite',
      category: 'Motor',
      keywords: ['aceite', 'cambio', 'motor', 'filtro', 'lubricante', 'mantencion']
    },
    {
      id: 'tren-delantero',
      title: 'Revisión Tren Delantero',
      category: 'Suspensión',
      keywords: ['tren', 'delantero', 'suspension', 'amortiguadores', 'rotulas', 'revision']
    },
    {
      id: 'mantencion-general',
      title: 'Mantención General',
      category: 'Mantención',
      keywords: ['mantencion', 'general', 'revision', 'completa', 'preventiva', 'servicio']
    },
    {
      id: 'diagnostico',
      title: 'Diagnóstico',
      category: 'Electrónica',
      keywords: ['diagnostico', 'scanner', 'computadora', 'electronico', 'fallas', 'revision']
    },
    {
      id: 'frenos',
      title: 'Sistema de Frenos',
      category: 'Frenos',
      keywords: ['frenos', 'pastillas', 'discos', 'liquido', 'sistema', 'seguridad']
    },
    {
      id: 'transmision',
      title: 'Transmisión',
      category: 'Transmisión',
      keywords: ['transmision', 'caja', 'cambios', 'embrague', 'automatica', 'manual']
    }
  ], []);

  const filteredServices = useMemo(() => {
    if (!searchTerm.trim()) return services;
    
    const term = searchTerm.toLowerCase().trim();
    return services.filter(service => 
      service.title.toLowerCase().includes(term) ||
      service.category.toLowerCase().includes(term) ||
      service.keywords.some(keyword => keyword.includes(term))
    );
  }, [searchTerm, services]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Filtrar servicios y enviar resultados al componente padre
    const term = value.toLowerCase().trim();
    const filtered = value.trim() ? services.filter(service => 
      service.title.toLowerCase().includes(term) ||
      service.category.toLowerCase().includes(term) ||
      service.keywords.some(keyword => keyword.includes(term))
    ) : services;
    
    onSearchResults?.(filtered);
  }, [services, onSearchResults]);

  const handleSearchFocus = useCallback(() => {
    setIsSearchFocused(true);
  }, []);

  const handleSearchBlur = useCallback(() => {
    setTimeout(() => setIsSearchFocused(false), 200);
  }, []);

  const handleServiceSelect = useCallback((serviceId: string) => {
    const element = document.getElementById(serviceId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setSearchTerm('');
    setIsSearchFocused(false);
    onSearchResults?.(services); // Mostrar todos los servicios al seleccionar
  }, [services, onSearchResults]);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
    setIsSearchFocused(false);
    onSearchResults?.(services); // Mostrar todos los servicios al limpiar
  }, [services, onSearchResults]);

  const handleQuickSearch = useCallback((tag: string) => {
    setSearchTerm(tag);
    
    // Filtrar servicios basado en el tag seleccionado
    const term = tag.toLowerCase().trim();
    const filtered = services.filter(service => 
      service.title.toLowerCase().includes(term) ||
      service.category.toLowerCase().includes(term) ||
      service.keywords.some(keyword => keyword.includes(term))
    );
    
    onSearchResults?.(filtered);
  }, [services, onSearchResults]);

  return (
    <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-700">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              Encuentra el <span className="text-cyan-400">Servicio</span> que Necesitas
            </h2>
            <p className="text-slate-300">
              Busca entre todos nuestros servicios especializados
            </p>
          </div>

          <div className="relative">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <i className="ri-search-line text-slate-400 text-xl"></i>
              </div>
              
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                placeholder="Buscar servicios... (ej: alineación, frenos, aceite)"
                className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-lg"
              />
              
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-white transition-colors"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              )}
            </div>

            {/* Search Results Dropdown */}
            {isSearchFocused && searchTerm && filteredServices.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-white/20 rounded-xl shadow-2xl z-50 max-h-80 overflow-y-auto">
                {filteredServices.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className="w-full px-6 py-4 text-left hover:bg-cyan-50 transition-colors border-b border-slate-200 last:border-b-0 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-800">{service.title}</h3>
                        <p className="text-sm text-slate-600">{service.category}</p>
                      </div>
                      <i className="ri-arrow-right-line text-cyan-500"></i>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* No Results */}
            {isSearchFocused && searchTerm && filteredServices.length === 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-white/20 rounded-xl shadow-2xl z-50 p-6 text-center">
                <i className="ri-search-line text-4xl text-slate-400 mb-3"></i>
                <p className="text-slate-600">No se encontraron servicios para "{searchTerm}"</p>
                <p className="text-sm text-slate-500 mt-2">
                  Intenta con términos como: alineación, frenos, aceite, diagnóstico
                </p>
              </div>
            )}
          </div>

          {/* Quick Search Tags */}
          <div className="mt-8">
            <p className="text-slate-400 text-sm mb-4 text-center">Búsquedas populares:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Alineación', 'Frenos', 'Aceite', 'Diagnóstico', 'Balanceo'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleQuickSearch(tag)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-slate-300 hover:text-white transition-all duration-300 text-sm cursor-pointer whitespace-nowrap"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Search Results Counter */}
          {searchTerm && (
            <div className="mt-6 text-center">
              <p className="text-slate-300 text-sm">
                {filteredServices.length === 0 
                  ? 'No se encontraron servicios' 
                  : `${filteredServices.length} servicio${filteredServices.length !== 1 ? 's' : ''} encontrado${filteredServices.length !== 1 ? 's' : ''}`
                }
                {searchTerm && ` para "${searchTerm}"`}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
