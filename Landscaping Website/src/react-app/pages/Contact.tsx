import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Contact Us | Crespo Landscaping - Free Quotes in The Hamptons</title>
        <meta name="description" content="Contact Crespo Landscaping for professional landscaping services in The Hamptons. Call (631) 555-1234 or request a free quote. Serving East Hampton, Southampton, Bridgehampton, and all Hamptons communities." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={95}
            alt="Contact Crespo Landscaping"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Request a Landscaping Quote in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Get in touch to discuss your property's landscaping needs
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-green-800 mb-6">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We're here to help and happy to discuss your <Link to="/services" className="text-green-600 hover:text-green-700 underline">landscaping needs</Link>. Contact us today to schedule a <Link to="/about" className="text-green-600 hover:text-green-700 underline">consultation</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <Phone className="w-10 h-10 text-green-700" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Phone</h3>
              <a href="tel:+16315000995" className="text-gray-700 hover:text-green-600 transition-colors text-xl block mb-2">
                (631) 500-0995
              </a>
              <p className="text-gray-600">Monday - Saturday</p>
              <p className="text-gray-600">7:00 AM - 6:00 PM</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <Mail className="w-10 h-10 text-green-700" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Email</h3>
              <a href="mailto:andres@crespolandscaping.com" className="text-gray-700 hover:text-green-600 transition-colors text-xl block mb-2">
                andres@crespolandscaping.com
              </a>
              <p className="text-gray-600">We respond within</p>
              <p className="text-gray-600">24 hours</p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <MapPin className="w-10 h-10 text-green-700" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Service Area</h3>
              <p className="text-gray-700 text-xl mb-2">The Hamptons, NY</p>
              <p className="text-gray-600">Serving all communities</p>
              <p className="text-gray-600">throughout The Hamptons</p>
            </div>
          </div>

          {/* Areas Served */}
          <div className="bg-green-50 p-12 rounded-2xl">
            <h3 className="text-3xl font-serif font-bold text-green-800 mb-8 text-center">
              Areas We Serve
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <Link to="/locations/east-hampton" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">East Hampton</Link>
              <Link to="/locations/southampton" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Southampton</Link>
              <Link to="/locations/bridgehampton" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Bridgehampton</Link>
              <Link to="/locations/sag-harbor" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Sag Harbor</Link>
              <Link to="/locations/montauk" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Montauk</Link>
              <Link to="/locations/wainscott" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Wainscott</Link>
              <Link to="/locations/springs" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Springs</Link>
              <Link to="/locations/hampton-bays" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Hampton Bays</Link>
              <Link to="/locations/water-mill" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Water Mill</Link>
              <Link to="/locations/amagansett" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">Amagansett</Link>
              <Link to="/locations/north-sea" className="text-gray-700 hover:text-green-600 transition-colors text-center py-2">North Sea</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-green-800 mb-12">
            Why Choose Crespo Landscaping
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="text-5xl font-serif font-bold text-green-700 mb-3">20+</div>
              <p className="text-xl text-gray-700 font-medium mb-2">Years of Experience</p>
              <p className="text-gray-600">Combined expertise in luxury landscaping and property care</p>
            </div>
            <div>
              <div className="text-5xl font-serif font-bold text-green-700 mb-3">100+</div>
              <p className="text-xl text-gray-700 font-medium mb-2">Properties Served</p>
              <p className="text-gray-600">Trusted by estate owners throughout The Hamptons</p>
            </div>
            <div>
              <div className="text-5xl font-serif font-bold text-green-700 mb-3">100%</div>
              <p className="text-xl text-gray-700 font-medium mb-2">Satisfaction Focused</p>
              <p className="text-gray-600">Dedicated to exceeding your expectations on every project</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Ready to Enhance Your Property?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Contact us today to schedule a consultation and receive a customized quote for your landscaping needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+16315000995"
              className="text-white px-10 py-5 rounded-lg text-xl font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200 inline-flex items-center justify-center space-x-3"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <Phone className="w-6 h-6" />
              <span>Call (631) 500-0995</span>
            </a>
            <a
              href="mailto:andres@crespolandscaping.com"
              className="text-white px-10 py-5 rounded-lg text-xl font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200 inline-flex items-center justify-center space-x-3"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <Mail className="w-6 h-6" />
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
