import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function IrrigationSystemsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Irrigation Systems | Smart Sprinklers & Drip Irrigation in The Hamptons</title>
        <meta name="description" content="Professional irrigation system design and installation in The Hamptons. Smart controllers, drip systems, rain sensors, winterization. Water-efficient solutions for East Hampton, Southampton, Wainscott estates." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=2000&q=80"
            alt="Professional irrigation systems in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Irrigation Systems in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Smart irrigation solutions for water efficiency and optimal plant health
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
              What Our Irrigation Service Includes
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              Proper irrigation is essential for maintaining a healthy, beautiful <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape</Link> in <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> coastal environment. We design and install efficient irrigation systems that deliver the right amount of water exactly where and when your plants need it. Our smart systems adapt to weather conditions, soil moisture levels, and seasonal changes, ensuring your landscape thrives while conserving water and reducing costs.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Modern irrigation technology has transformed landscape watering from a manual chore into an automated, efficient process. With smart controllers, weather sensors, and precision delivery methods, today's systems can reduce water usage by 30-50% compared to traditional watering while producing healthier, more vibrant landscapes. We stay at the forefront of irrigation technology to provide our clients with the most advanced, reliable systems available.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div>
                <URLImage
                  src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80"
                  alt="Smart irrigation controller technology"
                  className="w-full h-full object-cover rounded-2xl shadow-lg"
                />
              </div>

              <div className="bg-green-50 p-8 rounded-2xl">
                <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">System Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Smart controllers with WiFi connectivity and weather-based automatic adjustments</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Water-efficient drip irrigation for gardens, shrubs, and foundation plantings</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">High-efficiency spray heads and rotors for optimal lawn coverage</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Advanced rain sensors and soil moisture monitoring technology</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Professional seasonal winterization and spring startup service</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">Zone-based watering for different plant types and sun exposures</span>
                  </li>
                </ul>
              </div>
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-16">
              Why Professional Irrigation Matters
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-6">
              A properly designed irrigation system saves water, reduces utility costs, and keeps your landscape healthier than manual watering ever could. Smart controllers adjust automatically based on local weather data, rainfall, temperature, and humidity, ensuring plants receive optimal moisture while preventing overwatering. This precision watering promotes deeper root growth, disease resistance, and overall plant vitality.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              For Hamptons properties, irrigation systems must account for unique challenges including sandy soil that drains quickly, coastal winds that increase evaporation, salt-tolerant plant requirements, and varying water needs across different landscape zones. Our systems are engineered specifically for these conditions, delivering precise watering that adapts to your property's microclimates and promotes deep root growth and plant resilience against <Link to="/services/lawn-care" className="text-green-600 hover:text-green-700 underline">drought stress</Link>.
            </p>

            <p className="text-gray-700 leading-relaxed mb-6">
              Beyond plant health, professional irrigation systems provide convenience and peace of mind. Whether you're a year-round resident or visit seasonally, automated watering ensures your landscape receives consistent care without manual effort. Remote monitoring capabilities let you adjust settings from anywhere, and our maintenance services keep systems running flawlessly season after season.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <URLImage
                src="https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_6381.png"
                alt="Irrigation system installation in progress"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <URLImage
                src="https://019b30fd-b9bb-78ac-9413-941c9e9fec81.mochausercontent.com/image.png_8042.png"
                alt="Drip irrigation system in garden beds"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-16">
              Why Choose Crespo Landscaping
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Water Efficiency</h3>
                  <p className="text-gray-700">Systems engineered to minimize water waste, reduce utility bills, and promote environmental sustainability</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Smart Technology</h3>
                  <p className="text-gray-700">Latest weather-based controllers with WiFi connectivity and mobile app control for ultimate convenience</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Expert Installation</h3>
                  <p className="text-gray-700">Professional design and setup ensuring optimal coverage, pressure, and performance across all zones</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-xl text-green-800 mb-2">Ongoing Support</h3>
                  <p className="text-gray-700">Comprehensive maintenance, repairs, seasonal service, and system optimization to ensure peak performance</p>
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
        beforeAlt="Landscape before irrigation system installation"
        afterAlt="Lush landscape after smart irrigation system"
      />

      {/* Areas Served */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Irrigation Installation Throughout The Hamptons
          </h2>
          <p className="text-center text-gray-700 mb-8">
            Serving <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700">East Hampton</Link>, <Link to="/locations/southampton" className="text-green-600 hover:text-green-700">Southampton</Link>, <Link to="/locations/wainscott" className="text-green-600 hover:text-green-700">Wainscott</Link>, <Link to="/locations/water-mill" className="text-green-600 hover:text-green-700">Water Mill</Link>, and all Hamptons communities.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Upgrade Your Property's Irrigation
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Get a free consultation on smart irrigation solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Request a Quote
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
