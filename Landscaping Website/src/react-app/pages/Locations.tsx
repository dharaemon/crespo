import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { MapPin, Phone } from 'lucide-react';

export default function LocationsPage() {
  const locations: Array<{
    name: string;
    description: string;
    path: string;
    assetNumber?: number;
    imageUrl?: string;
  }> = [
    {
      name: 'East Hampton',
      description: 'Prestigious village known for pristine beaches and historic estates',
      path: '/locations/east-hampton',
      assetNumber: 64
    },
    {
      name: 'Southampton',
      description: 'Sophisticated coastal town with beautiful oceanfront properties',
      path: '/locations/southampton',
      assetNumber: 65
    },
    {
      name: 'Bridgehampton',
      description: 'Charming hamlet with rolling farmland and luxury estates',
      path: '/locations/bridgehampton',
      assetNumber: 66
    },
    {
      name: 'Sag Harbor',
      description: 'Historic whaling village with waterfront charm',
      path: '/locations/sag-harbor',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/37.png.jpg'
    },
    {
      name: 'Montauk',
      description: 'Laid-back beach town at the eastern tip of Long Island',
      path: '/locations/montauk',
      assetNumber: 68
    },
    {
      name: 'Wainscott',
      description: 'Quiet hamlet with pristine beaches and natural beauty',
      path: '/locations/wainscott',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/38.png.jpg'
    },
    {
      name: 'Springs',
      description: 'Artistic community with scenic waterfront properties',
      path: '/locations/springs',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/35.png.jpg'
    },
    {
      name: 'Hampton Bays',
      description: 'Year-round community with access to both bay and ocean',
      path: '/locations/hampton-bays',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/33.png.jpg'
    },
    {
      name: 'Water Mill',
      description: 'Historic mill town with beautiful countryside estates',
      path: '/locations/water-mill',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/31.png.jpg'
    },
    {
      name: 'Amagansett',
      description: 'Peaceful hamlet between ocean and farmland',
      path: '/locations/amagansett',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/36.png.jpg'
    },
    {
      name: 'North Sea',
      description: 'Tranquil waterfront community with stunning bay views',
      path: '/locations/north-sea',
      imageUrl: 'https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/34.png.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Service Areas | Crespo Landscaping - Serving All Hamptons Communities</title>
        <meta name="description" content="Crespo Landscaping serves all Hamptons communities including East Hampton, Southampton, Bridgehampton, Sag Harbor, Montauk, Wainscott, Springs, Water Mill, Amagansett, Hampton Bays, and North Sea. Local coastal landscaping experts." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/32.png.jpg"
            alt="The Hamptons communities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-white mb-6 text-shadow-lg">
            Serving The Hamptons Communities
          </h1>
          <p className="text-xl text-white/90">
            Professional landscaping services across all of The Hamptons
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            From <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700 underline">East Hampton</Link> to <Link to="/locations/montauk" className="text-green-600 hover:text-green-700 underline">Montauk</Link>, we bring over 20 years of <Link to="/services" className="text-green-600 hover:text-green-700 underline">landscaping expertise</Link> to communities throughout The Hamptons. Each area has its unique character and landscaping requirements, and we're proud to serve them all with the same <Link to="/about" className="text-green-600 hover:text-green-700 underline">dedication to excellence</Link>.
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((location, index) => (
              <Link
                key={index}
                to={location.path}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-80">
                  {location.imageUrl ? (
                    <URLImage
                      src={location.imageUrl}
                      alt={location.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : location.assetNumber ? (
                    <ImageWithFallback
                      assetNumber={location.assetNumber}
                      alt={location.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-5 h-5 text-green-300" />
                    <h3 className="text-2xl font-serif font-semibold group-hover:text-green-300 transition-colors">
                      {location.name}
                    </h3>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {location.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-8 text-center">
            Local Expertise, Exceptional Results
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">
                Coastal Environment Specialists
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The Hamptons' coastal location presents unique landscaping challenges, from salt spray and sandy soil to wind exposure and specific plant hardiness zones. Our team understands these conditions intimately and selects plants, materials, and techniques proven to thrive in each community's microclimate.
              </p>
            </div>
            
            <div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">
                Community-Specific Knowledge
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Each Hamptons community has its own character, architectural styles, and landscaping traditions. Whether you're in historic <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700 underline">East Hampton</Link>, beachy <Link to="/locations/montauk" className="text-green-600 hover:text-green-700 underline">Montauk</Link>, or countryside <Link to="/locations/bridgehampton" className="text-green-600 hover:text-green-700 underline">Bridgehampton</Link>, we design and maintain <Link to="/gallery" className="text-green-600 hover:text-green-700 underline">landscapes</Link> that complement your area's unique aesthetic while reflecting your personal style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6 text-green-800">
            Ready to Enhance Your Property?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Contact us to discuss how we can transform your estate in your community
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
