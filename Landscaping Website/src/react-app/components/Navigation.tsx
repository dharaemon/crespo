import { Link, useLocation } from 'react-router';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Phone, Leaf, Menu, X } from 'lucide-react';

export default function Navigation() {
  const location = useLocation();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);

  const services = [
    { name: 'Landscape Design', path: '/services/landscape-design' },
    { name: 'Irrigation Systems', path: '/services/irrigation-systems' },
    { name: 'Lawn Care', path: '/services/lawn-care' },
    { name: 'Flower Gardens', path: '/services/flower-gardens' },
    { name: 'Tree Care', path: '/services/tree-care' },
    { name: 'Fall Clean-up', path: '/services/fall-cleanup' },
    { name: 'Property Care & Maintenance', path: '/services/property-care' },
  ];

  const locations = [
    { name: 'East Hampton', path: '/locations/east-hampton' },
    { name: 'Southampton', path: '/locations/southampton' },
    { name: 'Bridgehampton', path: '/locations/bridgehampton' },
    { name: 'Sag Harbor', path: '/locations/sag-harbor' },
    { name: 'Montauk', path: '/locations/montauk' },
    { name: 'Wainscott', path: '/locations/wainscott' },
    { name: 'Springs', path: '/locations/springs' },
    { name: 'Hampton Bays', path: '/locations/hampton-bays' },
    { name: 'Water Mill', path: '/locations/water-mill' },
    { name: 'Amagansett', path: '/locations/amagansett' },
    { name: 'North Sea', path: '/locations/north-sea' },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
      if (locationsRef.current && !locationsRef.current.contains(event.target as Node)) {
        setLocationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileLocationsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <Leaf className="w-8 h-8 text-green-600 group-hover:text-green-500 transition-colors" strokeWidth={1.5} />
            <span className="text-2xl font-serif font-semibold text-green-800">Crespo Landscaping</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === '/' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === '/about' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              About
            </Link>

            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button 
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors py-2"
                onClick={() => setServicesOpen(!servicesOpen)}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full left-0 pt-1">
                  <div className="w-64 bg-white rounded-lg shadow-xl border border-gray-100 py-2 overflow-hidden">
                    <Link
                      to="/services"
                      className="block px-6 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50 transition-colors border-b border-gray-100"
                      onClick={() => setServicesOpen(false)}
                    >
                      View All Services
                    </Link>
                    {services.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-6 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
                        onClick={() => setServicesOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              ref={locationsRef}
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button 
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors py-2"
                onClick={() => setLocationsOpen(!locationsOpen)}
              >
                <span>Locations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${locationsOpen ? 'rotate-180' : ''}`} />
              </button>
              {locationsOpen && (
                <div className="absolute top-full left-0 pt-1">
                  <div className="w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 overflow-hidden">
                    <Link
                      to="/locations"
                      className="block px-6 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50 transition-colors border-b border-gray-100"
                      onClick={() => setLocationsOpen(false)}
                    >
                      View All Locations
                    </Link>
                    {locations.map((loc) => (
                      <Link
                        key={loc.path}
                        to={loc.path}
                        className="block px-6 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors"
                        onClick={() => setLocationsOpen(false)}
                      >
                        {loc.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/gallery"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === '/gallery' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/blog"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === '/blog' || location.pathname.startsWith('/blog/') ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors hover:text-green-600 ${
                location.pathname === '/contact' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Contact
            </Link>

            <a
              href="tel:+16315000995"
              className="flex items-center space-x-2 bg-gradient-red text-white px-5 py-2.5 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">(631) 500-0995</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4 space-y-2">
            <Link
              to="/"
              className={`block py-3 text-base font-medium transition-colors ${
                location.pathname === '/' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`block py-3 text-base font-medium transition-colors ${
                location.pathname === '/about' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              About
            </Link>

            {/* Mobile Services Dropdown */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between py-3 text-base font-medium text-gray-700"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1 mt-2">
                  <Link
                    to="/services"
                    className="block py-2 text-sm font-semibold text-green-700 hover:text-green-600 transition-colors"
                  >
                    View All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Locations Dropdown */}
            <div>
              <button
                onClick={() => setMobileLocationsOpen(!mobileLocationsOpen)}
                className="w-full flex items-center justify-between py-3 text-base font-medium text-gray-700"
              >
                <span>Locations</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileLocationsOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileLocationsOpen && (
                <div className="pl-4 space-y-1 mt-2">
                  <Link
                    to="/locations"
                    className="block py-2 text-sm font-semibold text-green-700 hover:text-green-600 transition-colors"
                  >
                    View All Locations
                  </Link>
                  {locations.map((loc) => (
                    <Link
                      key={loc.path}
                      to={loc.path}
                      className="block py-2 text-sm text-gray-600 hover:text-green-600 transition-colors"
                    >
                      {loc.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/gallery"
              className={`block py-3 text-base font-medium transition-colors ${
                location.pathname === '/gallery' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Gallery
            </Link>

            <Link
              to="/blog"
              className={`block py-3 text-base font-medium transition-colors ${
                location.pathname === '/blog' || location.pathname.startsWith('/blog/') ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className={`block py-3 text-base font-medium transition-colors ${
                location.pathname === '/contact' ? 'text-green-600' : 'text-gray-700'
              }`}
            >
              Contact
            </Link>

            <a
              href="tel:+16315000995"
              className="flex items-center justify-center space-x-2 bg-gradient-red text-white px-5 py-3 rounded-lg mt-4 hover:shadow-lg transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">(631) 500-0995</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
