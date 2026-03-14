import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function LandscapeDesignPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Landscape Design Services | Custom Estate Designs in The Hamptons</title>
        <meta name="description" content="Expert landscape design in The Hamptons. Custom estate designs that enhance beauty and value. Site analysis, 3D renderings, coastal plantings. Serving East Hampton, Southampton, and all Hamptons communities." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={108}
            alt="Custom landscape design in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Landscape Design in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Custom designs that enhance your property's natural beauty and value
          </p>
        </div>

        {/* Scroll Down Button */}
        <button
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.6, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-white hover:text-green-300 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium opacity-80 group-hover:opacity-100">Scroll Down</span>
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
              What Our Landscape Design Service Includes
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              Every exceptional landscape begins with thoughtful design. At Crespo Landscaping, we create custom landscape plans that complement <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> natural coastal beauty while reflecting your personal style and functional needs. Our comprehensive design process transforms ordinary properties into extraordinary outdoor living spaces that enhance your lifestyle and increase property value.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              We understand that your landscape is more than just plants and hardscaping—it's an extension of your home and a reflection of your personal taste. Whether you envision a formal English garden, a modern minimalist design, or a natural coastal landscape, our experienced designers work closely with you to bring that vision to life while ensuring practical functionality for your daily needs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="bg-green-50 p-8 rounded-2xl">
                <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Our Design Process</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Comprehensive site analysis including soil testing, drainage assessment, and sun exposure mapping</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Detailed consultation to understand your lifestyle, aesthetic preferences, and functional requirements</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Custom design plans with detailed plant specifications and hardscape materials</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">3D renderings and visualizations to preview the final result before installation</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Premium material selection and sourcing from trusted suppliers</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Phased implementation planning to fit your timeline and budget</span>
                  </li>
                </ul>
              </div>

              <div>
                <ImageWithFallback
                  assetNumber={118}
                  alt="Landscape design planning process"
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-16">
              Why Landscape Design Matters for Hamptons Properties
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              The Hamptons' unique coastal environment requires specialized knowledge and design expertise. Our designs account for salt spray tolerance, sandy soil composition, ocean winds, drought conditions, and the region's distinctive architectural aesthetic. We select plants that not only survive but thrive in these challenging conditions, creating <Link to="/gallery" className="text-green-600 hover:text-green-700 underline">landscapes</Link> that remain beautiful with minimal maintenance while enhancing your property's value and curb appeal.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              A professionally designed landscape becomes a seamless extension of your home's architecture, creating outdoor living spaces perfect for entertaining guests, family gatherings, quiet relaxation, and enjoying The Hamptons' exceptional lifestyle. From formal perennial borders and elegant water features to naturalistic coastal plantings and outdoor kitchens, we craft designs that perfectly suit your property's character and your personal preferences.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Strategic landscape design also addresses practical concerns like privacy screening, noise reduction, drainage management, and energy efficiency through proper plant placement. We create layered plantings that provide year-round interest, incorporate native species that support local ecosystems, and design sustainable landscapes that reduce water consumption and <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">maintenance</Link> requirements over time.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <URLImage
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80"
                alt="Elegant Hamptons estate landscape"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <URLImage
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
                alt="Coastal garden design in The Hamptons"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-16">
              Why Choose Crespo Landscaping for Your Design
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Local Expertise</h3>
                  <p className="text-gray-700">Deep understanding of coastal landscaping, Hamptons aesthetic, and regional plant performance</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Custom Solutions</h3>
                  <p className="text-gray-700">Every design uniquely tailored to your property, lifestyle, and vision—never cookie-cutter</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Proven Results</h3>
                  <p className="text-gray-700">20+ years creating award-worthy landscapes across The Hamptons' finest properties</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Full Service</h3>
                  <p className="text-gray-700">Seamless experience from initial design through professional installation and ongoing maintenance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <BeforeAfter
        beforeAsset={2}
        afterAsset={3}
        beforeAlt="Property before landscape design"
        afterAlt="Property after professional landscape design"
      />

      {/* Areas Served */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Serving Communities Throughout The Hamptons
          </h2>
          <p className="text-center text-gray-700 mb-8">
            We provide landscape design services in <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700">East Hampton</Link>, <Link to="/locations/southampton" className="text-green-600 hover:text-green-700">Southampton</Link>, <Link to="/locations/bridgehampton" className="text-green-600 hover:text-green-700">Bridgehampton</Link>, <Link to="/locations/sag-harbor" className="text-green-600 hover:text-green-700">Sag Harbor</Link>, <Link to="/locations/montauk" className="text-green-600 hover:text-green-700">Montauk</Link>, and all surrounding areas.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Let's Design Your Dream Landscape
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Schedule a consultation to discuss your vision and property
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Request a Design Consultation
            </Link>
            <a
              href="tel:+16315000995"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <Phone className="w-5 h-5" />
              <span>(631) 500-0995</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
