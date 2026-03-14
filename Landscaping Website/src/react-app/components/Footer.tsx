import { Link } from 'react-router';
import { Leaf, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Leaf className="w-8 h-8" strokeWidth={1.5} />
              <span className="text-2xl font-serif font-semibold">Crespo Landscaping</span>
            </div>
            <p className="text-green-100 text-sm leading-relaxed">
              Family-founded landscaping excellence serving The Hamptons for over 20 years.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services/landscape-design" className="text-green-100 hover:text-white transition-colors text-sm">Landscape Design</Link></li>
              <li><Link to="/services/irrigation-systems" className="text-green-100 hover:text-white transition-colors text-sm">Irrigation Systems</Link></li>
              <li><Link to="/services/tree-care" className="text-green-100 hover:text-white transition-colors text-sm">Tree Care</Link></li>
              <li><Link to="/services/fall-cleanup" className="text-green-100 hover:text-white transition-colors text-sm">Fall Clean-up</Link></li>
              <li><Link to="/services/lawn-care" className="text-green-100 hover:text-white transition-colors text-sm">Lawn Care</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Locations</h3>
            <ul className="space-y-2">
              <li><Link to="/locations/east-hampton" className="text-green-100 hover:text-white transition-colors text-sm">East Hampton</Link></li>
              <li><Link to="/locations/southampton" className="text-green-100 hover:text-white transition-colors text-sm">Southampton</Link></li>
              <li><Link to="/locations/bridgehampton" className="text-green-100 hover:text-white transition-colors text-sm">Bridgehampton</Link></li>
              <li><Link to="/locations/sag-harbor" className="text-green-100 hover:text-white transition-colors text-sm">Sag Harbor</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-serif font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-green-300" />
                <a href="tel:+16315000995" className="text-green-100 hover:text-white transition-colors text-sm">(631) 500-0995</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-green-300" />
                <a href="mailto:andres@crespolandscaping.com" className="text-green-100 hover:text-white transition-colors text-sm">andres@crespolandscaping.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-green-300 mt-1" />
                <span className="text-green-100 text-sm">Serving The Hamptons, NY</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-800 mt-12 pt-8 text-center">
          <p className="text-green-200 text-sm">
            © {new Date().getFullYear()} Crespo Landscaping. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
