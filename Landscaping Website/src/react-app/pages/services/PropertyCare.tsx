import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function PropertyCarePage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Property Care & Maintenance | Year-Round Landscaping in The Hamptons</title>
        <meta name="description" content="Comprehensive property care and maintenance in The Hamptons. Weekly, bi-weekly, or seasonal programs. Spring cleanup, summer care, fall prep, winter monitoring. Perfect for seasonal and year-round Hamptons estates." />
      </Helmet>
      <Navigation />

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2000&q=80"
            alt="Property care and maintenance in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Property Care & Maintenance in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Comprehensive year-round care tailored to your property and schedule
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
            Complete Property Care Solutions
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            Maintaining a <Link to="/locations" className="text-green-600 hover:text-green-700 underline">Hamptons estate</Link> requires consistent attention throughout the year. Our property care and maintenance programs keep your <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape</Link> pristine in every season, whether you're a year-round resident or seasonal property owner. We provide comprehensive services that address all aspects of landscape maintenance, from routine tasks to specialized seasonal work, ensuring your property always looks its absolute best.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Professional property maintenance goes beyond basic lawn mowing. It's about protecting your landscape investment, preventing costly problems before they develop, and ensuring every element of your outdoor space receives proper care at the right time. Our experienced teams understand the unique maintenance requirements of coastal properties and provide reliable, high-quality service you can count on week after week, season after season.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <URLImage
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80"
              alt="Professional property maintenance team at work"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Maintenance Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Weekly, bi-weekly, or monthly visits tailored to your needs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Comprehensive spring and fall cleanup services</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Professional pruning and trimming for trees and shrubs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Fresh mulching and garden bed maintenance</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Thorough leaf removal and debris clearing</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Property monitoring and detailed condition reporting</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Storm damage assessment and cleanup response</span>
                </li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Seasonal Property Care Programs
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-8">
            Each season brings unique maintenance needs and opportunities. Our comprehensive programs address these changing requirements throughout the year, ensuring your property receives exactly the care it needs when it needs it. From spring awakening to winter protection, we keep your landscape healthy, beautiful, and thriving.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Spring Preparation</h3>
              <p className="text-gray-700 mb-3">
                Comprehensive cleanup removes winter debris, prunes dead growth, and refreshes mulch. We fertilize lawns and gardens, divide perennials, and prepare your landscape for the growing season ahead.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Detailed debris removal and bed cleanup</li>
                <li>• Strategic pruning for shape and flowering</li>
                <li>• Fresh mulch application (2-3 inches)</li>
                <li>• Lawn fertilization and pre-emergent treatment</li>
              </ul>
            </div>
            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Summer Maintenance</h3>
              <p className="text-gray-700 mb-3">
                Regular mowing, trimming, deadheading, and irrigation management keep everything lush and healthy. We monitor for pests and diseases, addressing issues promptly before they spread.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Consistent mowing and edging schedule</li>
                <li>• Plant care including deadheading and staking</li>
                <li>• Irrigation system monitoring and adjustment</li>
                <li>• Pest and disease management</li>
              </ul>
            </div>
            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Fall Cleanup</h3>
              <p className="text-gray-700 mb-3">
                Thorough leaf removal, bed preparation, and winterization protect your landscape from harsh weather. We aerate lawns, plant bulbs, and ensure everything is properly prepared for winter dormancy.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Multiple leaf removal sessions as needed</li>
                <li>• Lawn aeration and overseeding</li>
                <li>• Garden bed preparation and bulb planting</li>
                <li>• Irrigation system winterization</li>
              </ul>
            </div>
            <div className="border-l-4 border-green-600 pl-6">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Winter Monitoring</h3>
              <p className="text-gray-700 mb-3">
                Regular property checks assess snow and ice damage, monitor for winter desiccation, and address storm cleanup needs. We plan spring enhancements and prepare for the upcoming season.
              </p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Post-storm damage assessment</li>
                <li>• Winter desiccation monitoring</li>
                <li>• Snow damage branch removal</li>
                <li>• Spring planning and preparation</li>
              </ul>
            </div>
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-16">
            Perfect for Seasonal and Year-Round Residents
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Whether you're in residence full-time or visit seasonally, we tailor our services to your schedule and needs. For year-round residents, we provide consistent <Link to="/services/lawn-care" className="text-green-600 hover:text-green-700 underline">maintenance</Link> that keeps your property beautiful every day. For seasonal homeowners, we offer comprehensive property monitoring, regular photographic updates, and responsive communication so you always know your landscape is being properly cared for even when you're away.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Our seasonal property care includes arrival preparation (ensuring everything is pristine before you arrive), departure protection (properly winterizing and securing the property when you leave), and off-season monitoring (regular visits to check conditions and address any issues). This comprehensive approach provides complete peace of mind, knowing your landscape investment is protected and maintained to the <Link to="/about" className="text-green-600 hover:text-green-700 underline">highest standards</Link> regardless of your <Link to="/contact" className="text-green-600 hover:text-green-700 underline">residency pattern</Link>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <URLImage
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80"
              alt="Well-maintained estate property"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
            <URLImage
              src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=800&q=80"
              alt="Professional landscape maintenance"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            The Crespo Maintenance Advantage
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Reliable Service</h3>
                <p className="text-gray-700">Consistent scheduled visits you can count on, with backup crews ensuring uninterrupted service</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Flexible Programs</h3>
                <p className="text-gray-700">Services completely customized to your property's needs, schedule, and budget requirements</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Proactive Care</h3>
                <p className="text-gray-700">Identifying and addressing potential issues before they become expensive problems</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Clear Communication</h3>
                <p className="text-gray-700">Regular updates and detailed photo reports for seasonal residents and property managers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <BeforeAfter
        beforeAsset={2}
        afterAsset={3}
        beforeAlt="Property before maintenance program"
        afterAlt="Immaculate property with professional maintenance"
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Property Care Throughout The Hamptons
          </h2>
          <p className="text-center text-gray-700">
            Serving estates in <Link to="/locations/hampton-bays" className="text-green-600 hover:text-green-700">Hampton Bays</Link>, <Link to="/locations/north-sea" className="text-green-600 hover:text-green-700">North Sea</Link>, and all Hamptons communities.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Let Us Care for Your Property
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Start a maintenance program tailored to your needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Get a Quote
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
