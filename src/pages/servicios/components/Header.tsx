
import { useState, memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = useCallback((path: string) => {
    navigate(path);
    setIsMenuOpen(false);
  }, [navigate]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm z-50 border-b border-cyan-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => handleNavigation('/')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <i className="ri-car-line text-white text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Taller Mecánico</h1>
              <p className="text-cyan-400 text-sm font-medium">Santa María</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => handleNavigation('/')}
              className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('servicios')}
              className="text-cyan-400 font-semibold cursor-pointer whitespace-nowrap"
            >
              Servicios
            </button>
            <button 
              onClick={() => handleNavigation('/#reservas')}
              className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Reservas
            </button>
            <button 
              onClick={() => handleNavigation('/#galeria')}
              className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Galería
            </button>
            <button 
              onClick={() => handleNavigation('/#contacto')}
              className="text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              Contacto
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white cursor-pointer"
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-cyan-500/20 pt-4">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => handleNavigation('/')}
                className="text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
              >
                Inicio
              </button>
              <button 
                onClick={() => scrollToSection('servicios')}
                className="text-cyan-400 font-semibold text-left cursor-pointer"
              >
                Servicios
              </button>
              <button 
                onClick={() => handleNavigation('/#reservas')}
                className="text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
              >
                Reservas
              </button>
              <button 
                onClick={() => handleNavigation('/#galeria')}
                className="text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
              >
                Galería
              </button>
              <button 
                onClick={() => handleNavigation('/#contacto')}
                className="text-slate-300 hover:text-cyan-400 transition-colors text-left cursor-pointer"
              >
                Contacto
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
});

Header.displayName = 'Header';

export default Header;
