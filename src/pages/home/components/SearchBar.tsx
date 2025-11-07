
import { useState, useMemo, useCallback, memo } from 'react';

interface SearchBarProps {
  onSearch?: (query: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchBar = memo(({ 
  onSearch, 
  placeholder = "Buscar servicios, información...", 
  className = "" 
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  // Servicios disponibles para búsqueda
  const availableServices = useMemo(() => [
    'Alineación 3D',
    'Balanceo',
    'Cambio de Aceite',
    'Revisión Tren Delantero',
    'Mantención General',
    'Diagnóstico',
    'Frenos',
    'Suspensión',
    'Motor',
    'Transmisión',
    'Aire Acondicionado',
    'Sistema Eléctrico'
  ], []);

  // Filtrar resultados basado en la búsqueda
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    
    return availableServices.filter(service =>
      service.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, availableServices]);

  // Manejar cambio en el input de búsqueda
  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch?.(value);
  }, [onSearch]);

  // Manejar selección de resultado
  const handleResultSelect = useCallback((service: string) => {
    setSearchQuery(service);
    setIsExpanded(false);
    onSearch?.(service);
    
    // Scroll a la sección de servicios
    const servicesSection = document.getElementById('servicios');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, [onSearch]);

  // Limpiar búsqueda
  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setIsExpanded(false);
    onSearch?.('');
  }, [onSearch]);

  // Manejar focus del input
  const handleFocus = useCallback(() => {
    setIsExpanded(true);
  }, []);

  // Manejar blur del input
  const handleBlur = useCallback(() => {
    // Delay para permitir clicks en resultados
    setTimeout(() => setIsExpanded(false), 200);
  }, []);

  return (
    <div className={`relative w-full max-w-md mx-auto ${className}`}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <i className="ri-search-line text-slate-400 text-lg"></i>
        </div>
        
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          className="w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 text-sm"
        />
        
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-slate-400 hover:text-white transition-colors"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        )}
      </div>

      {/* Resultados de búsqueda */}
      {isExpanded && filteredResults.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-2xl z-50 max-h-60 overflow-y-auto">
          {filteredResults.map((service, index) => (
            <button
              key={index}
              onClick={() => handleResultSelect(service)}
              className="w-full px-4 py-3 text-left text-slate-800 hover:bg-cyan-50 hover:text-cyan-700 transition-colors cursor-pointer border-b border-slate-100 last:border-b-0 flex items-center space-x-3"
            >
              <i className="ri-tools-line text-cyan-500"></i>
              <span className="font-medium">{service}</span>
            </button>
          ))}
        </div>
      )}

      {/* Mensaje cuando no hay resultados */}
      {isExpanded && searchQuery && filteredResults.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-2xl z-50 p-4">
          <div className="text-center text-slate-600">
            <i className="ri-search-line text-2xl mb-2 text-slate-400"></i>
            <p className="font-medium">No se encontraron resultados</p>
            <p className="text-sm text-slate-500">Intenta con otro término de búsqueda</p>
          </div>
        </div>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
