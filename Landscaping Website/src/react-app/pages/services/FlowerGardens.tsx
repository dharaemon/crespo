import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function FlowerGardensPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Flower Garden Design | Perennial & Seasonal Gardens in The Hamptons</title>
        <meta name="description" content="Beautiful flower gardens in The Hamptons. Salt-tolerant perennials, seasonal color, container gardens, and cutting gardens. Expert coastal garden design and maintenance for East Hampton, Montauk, Water Mill estates." />
      </Helmet>
      <Navigation />

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=2000&q=80"
            alt="Beautiful flower gardens in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Flower Gardens in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Vibrant seasonal gardens designed to flourish in coastal conditions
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
            Creating Stunning Garden Displays
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            Beautiful flower gardens add color, fragrance, texture, and seasonal interest to your <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape</Link>. We design and maintain gardens that thrive in <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> coastal environment, selecting plants that deliver stunning displays from early spring through late fall. Our garden designs combine horticultural expertise with artistic vision, creating compositions that complement your property's architecture while providing continuous bloom throughout the seasons.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            Successful coastal gardening requires understanding which plants tolerate salt spray, sandy soils, and ocean winds while still providing exceptional color and form. We specialize in creating resilient gardens that look effortlessly beautiful but are actually carefully engineered for peak performance in challenging conditions. From cottage-style perennial borders to formal rose gardens, contemporary mixed plantings to traditional English borders, we create gardens that reflect your personal style while thriving in their environment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Garden Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Seasonal planting design and installation for continuous color</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Perennial garden establishment with salt-tolerant varieties</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Container and planter arrangements for patios and entrances</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Cutting gardens for fresh flowers throughout the season</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Garden bed preparation with soil enrichment and amendments</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Ongoing garden maintenance including deadheading and division</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Native plant gardens supporting local pollinators and wildlife</span>
                </li>
              </ul>
            </div>
            <URLImage
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80"
              alt="Colorful perennial garden border"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Gardens That Thrive in The Hamptons
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Successful flower gardens in The Hamptons require plants that tolerate unique coastal conditions including persistent salt spray, strong winds, intense summer sun, sandy well-drained soil, and occasional drought. We select varieties proven to perform beautifully in this environment, creating gardens that stay vibrant and healthy with reasonable <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">maintenance</Link>. Our plant palette includes coastal classics like hydrangeas, roses, lavender, and coneflowers, complemented by lesser-known treasures that provide unique textures and colors.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            From formal perennial borders featuring carefully orchestrated color progressions to naturalistic cottage-style mixed gardens bursting with informal charm, we design plantings that complement your landscape style and architectural context. Seasonal rotations ensure continuous color and interest—spring bulbs and early perennials give way to summer annuals and late bloomers, followed by fall asters and ornamental grasses. Perennial selections provide reliable beauty year after year, establishing more strongly with each passing season.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            We pay careful attention to garden composition, considering not just flower color but also foliage texture, plant height and form, bloom timing, and seasonal interest. Layered plantings provide depth and visual intrigue, while thoughtful color schemes create cohesive designs that enhance rather than overwhelm. Whether you prefer soft pastels, bold tropicals, or classic combinations, we create <Link to="/gallery" className="text-green-600 hover:text-green-700 underline">gardens</Link> that reflect your aesthetic while performing reliably in <Link to="/about" className="text-green-600 hover:text-green-700 underline">coastal conditions</Link>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <URLImage
              src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80"
              alt="Vibrant mixed flower border"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
            <URLImage
              src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=800&q=80"
              alt="Coastal cottage garden design"
              className="w-full h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Why Choose Crespo for Your Gardens
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Plant Expertise</h3>
                <p className="text-gray-700">Deep knowledge of coastal plant performance and salt-tolerant varieties that thrive by the ocean</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Design Skill</h3>
                <p className="text-gray-700">Creating stunning color combinations, textural contrasts, and compositions that impress all season</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Seasonal Care</h3>
                <p className="text-gray-700">Expert maintenance including deadheading, fertilizing, and dividing to keep gardens at peak beauty</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Quality Plants</h3>
                <p className="text-gray-700">Premium nursery stock sourced from trusted growers for superior results and long-term performance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <BeforeAfter
        beforeAsset={2}
        afterAsset={3}
        beforeAlt="Garden bed before planting design"
        afterAlt="Vibrant flower garden in full bloom"
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Garden Design Across The Hamptons
          </h2>
          <p className="text-center text-gray-700">
            Creating beautiful gardens in <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700">East Hampton</Link>, <Link to="/locations/montauk" className="text-green-600 hover:text-green-700">Montauk</Link>, <Link to="/locations/water-mill" className="text-green-600 hover:text-green-700">Water Mill</Link>, and throughout The Hamptons.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Create Your Dream Garden
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Schedule a consultation to design vibrant flower gardens for your property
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
