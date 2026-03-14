import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Phone, ChevronDown } from 'lucide-react';

export default function GalleryPage() {
  const images = [
    {
      assetNumber: 20,
      alt: 'Modern pool and lawn with stepping stone pathway',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 21,
      alt: 'Vibrant perennial flower garden border',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 22,
      alt: 'Natural landscape with ornamental grasses and evergreens',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 23,
      alt: 'Estate home with pristine lawn and foundation plantings',
      service: 'Property Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 24,
      alt: 'Gravel driveway with hedge borders and white fence',
      service: 'Property Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 25,
      alt: 'Modern minimalist landscape design in Southampton',
      service: 'Landscape Design',
      location: 'Southampton'
    },
    {
      assetNumber: 26,
      alt: 'Outdoor lighting and pool landscaping in Bridgehampton',
      service: 'Outdoor Lighting',
      location: 'Bridgehampton'
    },
    {
      assetNumber: 34,
      alt: 'Garden design with perennial borders in Bridgehampton',
      service: 'Flower Gardens',
      location: 'Bridgehampton'
    },
    {
      assetNumber: 35,
      alt: 'Colorful perennial flower border with mixed blooms',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 36,
      alt: 'Manicured lawn with white pergola and hedge borders',
      service: 'Property Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 37,
      alt: 'Garden pathway with roses and perennial plantings',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 38,
      alt: 'Poolside flower beds with colorful seasonal blooms',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 39,
      alt: 'Gravel driveway with evergreen border and white blooms',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 40,
      alt: 'White hydrangea garden bed with lush greenery',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 41,
      alt: 'Tropical foundation plantings with ferns and exotic foliage',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 42,
      alt: 'Lawn care and maintenance services',
      service: 'Lawn Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 43,
      alt: 'Vibrant deck-side flower garden with purple and pink blooms',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 44,
      alt: 'Curved gravel driveway with stone edging and lawn',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 45,
      alt: 'Mature tree with manicured lawn and privacy hedge',
      service: 'Property Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 46,
      alt: 'Stone pathway installation and hardscape work',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 47,
      alt: 'Ornamental tree with red blooms and decorative grasses',
      service: 'Tree Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 48,
      alt: 'Fig tree with ripening fruit',
      service: 'Tree Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 49,
      alt: 'Formal rose garden with gravel pathways',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    },
    {
      assetNumber: 50,
      alt: 'Estate lawn with ornamental urn and natural grasses',
      service: 'Property Care',
      location: 'The Hamptons'
    },
    {
      assetNumber: 51,
      alt: 'Stone stepping pathway across manicured lawn',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 52,
      alt: 'Bluestone pathway with gravel borders',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 53,
      alt: 'Formal stone grid pathway with pea gravel',
      service: 'Landscape Design',
      location: 'The Hamptons'
    },
    {
      assetNumber: 54,
      alt: 'Colorful perennial border with yellow and purple blooms',
      service: 'Flower Gardens',
      location: 'The Hamptons'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Portfolio & Gallery | Crespo Landscaping - Hamptons Projects</title>
        <meta name="description" content="View Crespo Landscaping's portfolio of completed projects across The Hamptons. Browse landscape designs, flower gardens, lawn care, tree care, and property maintenance work in East Hampton, Southampton, and beyond." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={61}
            alt="Crespo Landscaping portfolio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-white mb-6 text-shadow-lg">
            Our Landscaping & Property Work Across The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Browse our portfolio of completed projects throughout The Hamptons
          </p>
        </div>

        {/* Scroll Down Button */}
        <button
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.5, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-white hover:text-green-300 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium opacity-80 group-hover:opacity-100">Scroll Down</span>
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            Each project reflects our <Link to="/about" className="text-green-600 hover:text-green-700 underline">commitment to excellence</Link> and attention to detail. From elegant <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape designs</Link> to meticulous <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">property maintenance</Link>, we take pride in creating and caring for <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> finest properties.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-80">
                  <ImageWithFallback
                    assetNumber={image.assetNumber}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm text-green-300 mb-1">{image.service}</p>
                  <p className="text-lg font-serif font-semibold">{image.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Links */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-4">
              Explore Our Services
            </h2>
            <p className="text-gray-700">
              Learn more about what we can do for your property
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Link
              to="/services/landscape-design"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Landscape Design</span>
            </Link>
            <Link
              to="/services/irrigation-systems"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Irrigation Systems</span>
            </Link>
            <Link
              to="/services/tree-care"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Tree Care</span>
            </Link>
            <Link
              to="/services/lawn-care"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Lawn Care</span>
            </Link>
            <Link
              to="/services/flower-gardens"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Flower Gardens</span>
            </Link>
            <Link
              to="/services/property-care"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Property Care</span>
            </Link>
            <Link
              to="/services/fall-cleanup"
              className="text-center p-4 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all"
            >
              <span className="text-gray-700 hover:text-green-700 font-medium">Fall Clean-up</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6 text-green-800">
            Ready to Create Something Beautiful?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Let's discuss how we can <Link to="/services" className="text-green-600 hover:text-green-700 underline">transform your property</Link>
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
