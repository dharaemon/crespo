import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function LawnCarePage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Lawn Care Services | Professional Mowing, Fertilization & Aeration in The Hamptons</title>
        <meta name="description" content="Expert lawn care in The Hamptons. Mowing, fertilization, aeration, weed control, and disease management. Coastal lawn expertise for pristine, healthy turf in East Hampton, Southampton, Bridgehampton areas." />
      </Helmet>
      <Navigation />

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=2000&q=80"
            alt="Professional lawn care in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Lawn Care in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Professional lawn maintenance for pristine, healthy turf year-round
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

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Comprehensive Lawn Care Services
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            A lush, healthy lawn is the foundation of any beautiful <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape</Link>. Our comprehensive lawn care program keeps your turf looking its absolute best through every season, from the first spring green-up to winter preparation. We combine proven agronomic practices with modern techniques to create dense, vibrant lawns that resist weeds, disease, and environmental stress.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Professional lawn care goes far beyond simple mowing. It requires understanding grass species, soil chemistry, seasonal growth patterns, pest management, and proper cultural practices. Our team brings decades of experience in coastal lawn care, using science-based programs tailored to The Hamptons' unique sandy soils, salt exposure, and climate conditions. The result is a lawn that stays green, healthy, and beautiful with less water, fewer chemicals, and minimal maintenance issues.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <ImageWithFallback
              assetNumber={121}
              alt="Professional lawn mowing service"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Our Lawn Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Professional mowing and edging with precise height control</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Custom fertilization programs based on soil testing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Core aeration and overseeding for thick, healthy turf</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Targeted weed control and pre-emergent applications</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Disease and pest management with eco-friendly solutions</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Soil testing and pH adjustment for optimal growth</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Seasonal lawn programs tailored to coastal conditions</span>
                </li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Why Professional Lawn Care Matters
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> coastal environment presents unique challenges for lawn care that require specialized knowledge and proven solutions. Sandy soils drain quickly and lack nutrients, requiring strategic fertilization and <Link to="/services/irrigation-systems" className="text-green-600 hover:text-green-700 underline">irrigation management</Link>. Salt spray from ocean winds can damage grass blades and inhibit growth. Varying moisture conditions from morning fog and afternoon sun create microclimates across your property. Our lawn care programs are specifically designed for these conditions, promoting deep root systems and resilient, healthy turf that thrives despite environmental challenges.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Regular professional maintenance prevents common lawn problems before they start. Proper mowing height (typically 3-3.5 inches for coastal grasses) encourages deep root growth and shades out weed seeds. Strategic fertilization provides balanced nutrition without excessive growth or environmental runoff. Timely aeration relieves soil compaction and allows air, water, and nutrients to reach grass roots. These practices create dense, weed-resistant turf that stays green and attractive throughout the growing season while requiring less water and chemicals than poorly maintained lawns.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Beyond aesthetics, a healthy lawn provides environmental benefits including oxygen production, carbon sequestration, temperature reduction, and erosion control. <Link to="/about" className="text-green-600 hover:text-green-700 underline">Professional care</Link> ensures your lawn delivers these benefits while remaining safe for children, pets, and local ecosystems. We use integrated pest management approaches that minimize chemical applications, focusing instead on cultural practices that build natural disease and pest resistance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <URLImage
              src="https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80"
              alt="Pristine lawn maintenance"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
            <URLImage
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
              alt="Healthy green lawn in coastal environment"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            The Crespo Lawn Care Difference
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Consistent Schedule</h3>
                <p className="text-gray-700">Reliable, regular maintenance visits that keep your lawn pristine without disruption</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Professional Equipment</h3>
                <p className="text-gray-700">Commercial-grade tools and sharp blades for superior cut quality and lawn health</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Coastal Expertise</h3>
                <p className="text-gray-700">Deep understanding of Hamptons soil, climate, and salt-tolerant grass varieties</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Customized Programs</h3>
                <p className="text-gray-700">Science-based treatment plans tailored to your lawn's specific needs and conditions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <BeforeAfter
        beforeAsset={2}
        afterAsset={3}
        beforeAlt="Lawn before professional care program"
        afterAlt="Lush, healthy lawn after professional care"
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Lawn Care Throughout The Hamptons
          </h2>
          <p className="text-center text-gray-700">
            Serving <Link to="/locations/bridgehampton" className="text-green-600 hover:text-green-700">Bridgehampton</Link>, <Link to="/locations/wainscott" className="text-green-600 hover:text-green-700">Wainscott</Link>, <Link to="/locations/springs" className="text-green-600 hover:text-green-700">Springs</Link>, <Link to="/locations/amagansett" className="text-green-600 hover:text-green-700">Amagansett</Link>, and all Hamptons communities.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Get the Perfect Lawn
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Start your professional lawn care program today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Request Service
            </Link>
            <a
              href="tel:+16315551234"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <Phone className="w-5 h-5" />
              <span>(631) 555-1234</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
