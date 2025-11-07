
import { useState, useCallback, memo } from 'react';
import Header from './components/Header';
import ServicesHero from './components/ServicesHero';
import SearchBar from './components/SearchBar';
import ServicesList from './components/ServicesList';

interface Service {
  id: string;
  title: string;
  category: string;
  keywords: string[];
}

const ServiciosPage = memo(() => {
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);

  const handleSearchResults = useCallback((results: Service[]) => {
    setFilteredServices(results);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <ServicesHero />
      <SearchBar onSearchResults={handleSearchResults} />
      <ServicesList filteredServiceIds={filteredServices.map(service => service.id)} />
    </div>
  );
});

ServiciosPage.displayName = 'ServiciosPage';

export default ServiciosPage;
