import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      title: 'Landscape Design',
      description: 'Custom landscape designs that enhance your property\'s natural beauty and complement The Hamptons aesthetic. From concept to completion, we create outdoor spaces that reflect your vision.',
      assetNumber: 55,
      link: '/services/landscape-design',
      features: ['Site Analysis', 'Custom Design Plans', '3D Visualizations', 'Plant Selection']
    },
    {
      title: 'Irrigation Systems',
      description: 'Smart irrigation solutions designed for water efficiency and optimal plant health. Our systems ensure your landscape receives the right amount of water at the right time.',
      assetNumber: 56,
      link: '/services/irrigation-systems',
      features: ['Smart Controllers', 'Drip Systems', 'Sprinkler Installation', 'Winterization']
    },
    
    {
      title: 'Lawn Care',
      description: 'Professional lawn maintenance for pristine, healthy turf. From mowing and fertilization to aeration and overseeding, we keep your lawn looking its absolute best.',
      assetNumber: 57,
      link: '/services/lawn-care',
      features: ['Mowing & Edging', 'Fertilization', 'Aeration', 'Weed Control']
    },
    {
      title: 'Flower Gardens',
      description: 'Vibrant seasonal gardens designed to flourish in The Hamptons climate. We select plants that thrive in coastal conditions and provide year-round color.',
      assetNumber: 58,
      link: '/services/flower-gardens',
      features: ['Seasonal Planting', 'Perennial Gardens', 'Container Arrangements', 'Garden Maintenance']
    },
    {
      title: 'Tree Care',
      description: 'Expert tree care services to maintain healthy, beautiful trees on your estate. From pruning to disease management and emergency services.',
      assetNumber: 59,
      link: '/services/tree-care',
      features: ['Pruning & Trimming', 'Disease Treatment', 'Tree Removal', 'Health Monitoring']
    },
    {
      title: 'Fall Clean-up',
      description: 'Comprehensive seasonal services including fall cleanup, small masonry work, driveway and deck maintenance, and property management for year-round care.',
      assetNumber: 9,
      link: '/services/fall-cleanup',
      features: ['Leaf Removal', 'Masonry Work', 'Deck Maintenance', 'Property Management']
    },
    {
      title: 'Property Care & Maintenance',
      description: 'Comprehensive year-round property care tailored to your needs. Whether seasonal or year-round residence, we keep your estate pristine in every season.',
      assetNumber: 60,
      link: '/services/property-care',
      features: ['Seasonal Cleanup', 'Pruning & Trimming', 'Mulching', 'Property Monitoring']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Landscaping Services | Crespo Landscaping - Hamptons Property Care</title>
        <meta name="description" content="Comprehensive landscaping services in The Hamptons: custom landscape design, irrigation systems, lawn care, flower gardens, tree care, fall cleanup, and year-round property maintenance. Professional, reliable, family-owned since 2004." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={63}
            alt="Professional landscaping services in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Full-Service Landscaping & Property Care in The Hamptons
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            From initial <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">design</Link> to ongoing <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">maintenance</Link>, we offer comprehensive landscaping services tailored to <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> unique coastal environment. Our team brings decades of experience to every project, ensuring exceptional results that enhance your property's beauty and value.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <ImageWithFallback
                    assetNumber={service.assetNumber}
                    alt={service.title}
                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-4xl font-serif font-semibold text-green-800 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-gray-700">
                        <ChevronRight className="w-5 h-5 text-green-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={service.link}
                    className="inline-flex items-center space-x-2 bg-gradient-red text-white px-6 py-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Ready to Enhance Your Property?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Contact us today to discuss which services are right for your estate.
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
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Call (631) 500-0995
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
