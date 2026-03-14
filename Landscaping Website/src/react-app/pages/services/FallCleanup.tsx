import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function FallCleanupPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Fall Cleanup & Property Maintenance | Hamptons Seasonal Services</title>
        <meta name="description" content="Comprehensive fall cleanup and property maintenance in The Hamptons. Leaf removal, masonry work, driveway care, deck maintenance, property management. Prepare your estate for winter in East Hampton, Southampton areas." />
      </Helmet>
      <Navigation />

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={15}
            alt="Fall cleanup and maintenance in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Fall Clean-up & Maintenance in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Comprehensive seasonal services to prepare your property for winter
          </p>
        </div>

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
            Complete Fall Cleanup & Property Maintenance
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            As summer transitions to fall, your property requires specialized care to prepare for the cooler months ahead. Our comprehensive fall cleanup and maintenance services ensure your estate remains pristine while protecting your landscape investment through winter. From leaf removal and garden bed preparation to property repairs and seasonal improvements, we handle all aspects of fall property care.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Fall is the ideal time to address maintenance needs, repair summer wear and tear, and make improvements before winter arrives. Our experienced team provides a full range of services to keep your property in top condition year-round.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Fall Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Complete leaf removal from lawns, beds, and gutters</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Garden bed cleanup and perennial cutback</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Lawn aeration and overseeding for spring growth</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Fall fertilization to strengthen root systems</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Mulch refreshing and bed edging</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Irrigation system winterization</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Outdoor furniture and equipment storage preparation</span>
                </li>
              </ul>
            </div>
            <ImageWithFallback
              assetNumber={16}
              alt="Fall property maintenance and cleanup"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Property Maintenance & Improvements
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Beyond seasonal cleanup, we provide essential property maintenance services to keep your estate in pristine condition. Our team handles repairs, upgrades, and improvements that protect your investment and enhance your property's functionality and appearance.
          </p>

          <div className="bg-green-50 p-8 rounded-2xl mb-12">
            <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Additional Maintenance Services</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Small Masonry Work:</strong> Repair or install pavers, retaining walls, stone borders, and walkway edging</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Driveway Maintenance:</strong> Crack sealing, surface repair, and resurfacing for asphalt and gravel driveways</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Deck Care:</strong> Power washing, staining, sealing, and minor repairs to extend deck life</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Property Management:</strong> Regular monitoring, vendor coordination, and seasonal transitions for seasonal residents</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Fence Maintenance:</strong> Repair, staining, and replacement of damaged fence sections</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-600 mt-1" />
                <span className="text-gray-700"><strong>Drainage Solutions:</strong> French drain installation, grading adjustments, and water management</span>
              </li>
            </ul>
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Why Fall Maintenance Matters
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Proper fall cleanup protects your landscape through winter and sets the stage for vibrant spring growth. Removing leaves prevents lawn disease and smothering. Cutting back perennials reduces pest habitat while allowing beneficial insects shelter in stems and leaf litter. Fall fertilization strengthens root systems during the active fall growth period, resulting in healthier, more resilient plants come spring.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Addressing maintenance needs before winter prevents small issues from becoming major problems. Repairing driveways and walkways before freeze-thaw cycles prevents further damage. Sealing decks protects wood from moisture and ice. Winterizing irrigation systems prevents costly freeze damage. These proactive measures save money and ensure your property is ready to enjoy when warm weather returns.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            For seasonal residents, our property management services provide peace of mind throughout the off-season. We monitor your property, coordinate with other vendors, handle seasonal transitions, and ensure everything is secure and properly maintained. Your property receives the same care and attention whether you're in residence or away.
          </p>

          <div className="my-12">
            <ImageWithFallback
              assetNumber={17}
              alt="Well-maintained property in autumn"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            The Crespo Advantage
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Comprehensive Service</h3>
                <p className="text-gray-700">Single-source solution for all your fall cleanup and maintenance needs</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Experienced Team</h3>
                <p className="text-gray-700">Skilled professionals who understand Hamptons properties and coastal conditions</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Reliable Scheduling</h3>
                <p className="text-gray-700">Consistent service timed perfectly for seasonal transitions and weather conditions</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Attention to Detail</h3>
                <p className="text-gray-700">Thorough work that leaves your property immaculate and well-prepared</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfter
        beforeAsset={18}
        afterAsset={19}
        beforeAlt="Property before fall cleanup"
        afterAlt="Pristine property after professional fall cleanup"
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Fall Services Across The Hamptons
          </h2>
          <p className="text-center text-gray-700">
            Providing fall cleanup and property maintenance in <Link to="/locations/montauk" className="text-green-600 hover:text-green-700">Montauk</Link>, <Link to="/locations/amagansett" className="text-green-600 hover:text-green-700">Amagansett</Link>, <Link to="/locations/wainscott" className="text-green-600 hover:text-green-700">Wainscott</Link>, and throughout The Hamptons.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Prepare Your Property for Winter
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Schedule your fall cleanup and maintenance services today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Get Started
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
