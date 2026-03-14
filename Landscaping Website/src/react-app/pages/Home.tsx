import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Phone, Check, Leaf, Users, Award, MapPin, ChevronRight, ChevronDown, Star, Quote } from 'lucide-react';
import { useState } from 'react';
import URLImage from '@/react-app/components/URLImage';

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const reviews = [
    {
      name: "Margaret S.",
      location: "East Hampton",
      rating: 5,
      text: "Crespo Landscaping transformed our estate into something truly spectacular. Their attention to detail and understanding of coastal plantings is exceptional. After 20 years of searching for the right landscaping company, we finally found our perfect match.",
      date: "March 2024"
    },
    {
      name: "Robert & Jennifer K.",
      location: "Southampton",
      rating: 5,
      text: "We've used Crespo for three years now for year-round maintenance of our summer home. They're incredibly reliable, always on schedule, and our property looks pristine every time we arrive. The family-run touch really shows in their work.",
      date: "February 2024"
    },
    {
      name: "David M.",
      location: "Bridgehampton",
      rating: 5,
      text: "The landscape design they created for our property exceeded all expectations. They took time to understand our vision and delivered something even better. Professional, creative, and a pleasure to work with from start to finish.",
      date: "January 2024"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Crespo Landscaping - Professional Landscaping Services in The Hamptons, NY</title>
        <meta name="description" content="Family-founded Crespo Landscaping provides expert landscape design, lawn care, irrigation, tree care, and property maintenance across The Hamptons. 20+ years serving East Hampton, Southampton, Bridgehampton, and surrounding areas with exceptional quality." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <URLImage
            src="https://019b5715-d342-77a1-a6c8-65fcb6aed389.mochausercontent.com/50.png.jpg"
            alt="Luxury estate landscaping in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Professional Landscaping & Property Care in The Hamptons
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-3xl mx-auto">
            Family-founded excellence with over 20 years of experience transforming estates across The Hamptons
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-red text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+16315000995"
              className="bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Scroll Down Button */}
        <button
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center space-y-2 text-white hover:text-green-300 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium opacity-80 group-hover:opacity-100">Scroll Down</span>
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </section>

      {/* Why Crespo Landscaping */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              Why Crespo Landscaping
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A legacy of excellence in crafting and maintaining the finest properties in The Hamptons
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6 group-hover:bg-green-100 transition-colors">
                <Users className="w-10 h-10 text-green-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Family-Founded</h3>
              <p className="text-gray-600 leading-relaxed">
                Started by our father with a passion for nature, grown into a trusted name across The Hamptons
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6 group-hover:bg-green-100 transition-colors">
                <Award className="w-10 h-10 text-green-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">20+ Years Experience</h3>
              <p className="text-gray-600 leading-relaxed">
                Two decades of combined expertise in luxury landscaping and property care
              </p>
            </div>

            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 mb-6 group-hover:bg-green-100 transition-colors">
                <Check className="w-10 h-10 text-green-600" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">100+ Properties Served</h3>
              <p className="text-gray-600 leading-relaxed">
                Trusted by estate owners throughout The Hamptons for exceptional results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Showcase */}
      <BeforeAfter
        beforeAsset={2}
        afterAsset={3}
        beforeAlt="Property before Crespo Landscaping transformation"
        afterAlt="Beautiful landscaped property after Crespo Landscaping transformation"
      />

      {/* Core Services */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive <Link to="/services" className="text-green-600 hover:text-green-700 underline">landscaping solutions</Link> tailored to your estate
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Landscape Design',
                description: 'Custom designs that enhance your property\'s natural beauty and value',
                assetNumber: 4,
                link: '/services/landscape-design'
              },
              {
                title: 'Irrigation Systems',
                description: 'Smart irrigation solutions for optimal water efficiency and plant health',
                assetNumber: 5,
                link: '/services/irrigation-systems'
              },
              {
                title: 'Lawn Care',
                description: 'Professional lawn maintenance for pristine, healthy turf year-round',
                assetNumber: 6,
                link: '/services/lawn-care'
              },
              {
                title: 'Flower Gardens',
                description: 'Vibrant seasonal gardens designed to flourish in Hamptons climate',
                assetNumber: 7,
                link: '/services/flower-gardens'
              },
              {
                title: 'Tree Care',
                description: 'Expert tree care to maintain healthy, beautiful trees on your estate',
                assetNumber: 8,
                link: '/services/tree-care'
              },
              {
                title: 'Fall Clean-up',
                description: 'Seasonal cleanup, masonry work, deck maintenance, and property management',
                assetNumber: 9,
                link: '/services/fall-cleanup'
              },
              {
                title: 'Property Care & Maintenance',
                description: 'Complete year-round property care tailored to your schedule',
                assetNumber: 10,
                link: '/services/property-care'
              }
            ].map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    assetNumber={service.assetNumber}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-serif font-semibold mb-2 group-hover:text-green-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium text-lg"
            >
              <span>View All Services</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by Hamptons homeowners for exceptional service and results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow relative"
              >
                <Quote className="absolute top-6 right-6 w-12 h-12 text-green-200 opacity-50" />
                
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                  "{review.text}"
                </p>

                <div className="border-t border-green-200 pt-4">
                  <p className="font-semibold text-green-800">{review.name}</p>
                  <p className="text-sm text-gray-600">{review.location}</p>
                  <p className="text-xs text-gray-500 mt-1">{review.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 text-lg">
              Join the growing list of satisfied homeowners who trust Crespo Landscaping
            </p>
          </div>
        </div>
      </section>

      {/* Areas Served */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              Areas We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proudly serving communities throughout The Hamptons
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'East Hampton', path: '/locations/east-hampton' },
              { name: 'Southampton', path: '/locations/southampton' },
              { name: 'Bridgehampton', path: '/locations/bridgehampton' },
              { name: 'Sag Harbor', path: '/locations/sag-harbor' },
              { name: 'Montauk', path: '/locations/montauk' },
              { name: 'Wainscott', path: '/locations/wainscott' },
              { name: 'Springs', path: '/locations/springs' },
              { name: 'Hampton Bays', path: '/locations/hampton-bays' },
              { name: 'Water Mill', path: '/locations/water-mill' },
              { name: 'Amagansett', path: '/locations/amagansett' },
              { name: 'North Sea', path: '/locations/north-sea' }
            ].map((location, index) => (
              <Link
                key={index}
                to={location.path}
                className="flex items-center space-x-2 p-4 rounded-lg border border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all group"
              >
                <MapPin className="w-5 h-5 text-green-600 group-hover:text-green-700" strokeWidth={1.5} />
                <span className="text-gray-700 group-hover:text-green-700 font-medium">{location.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven approach to creating and maintaining <Link to="/gallery" className="text-green-600 hover:text-green-700 underline">exceptional landscapes</Link>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-red text-white font-serif text-2xl font-semibold mb-6">
                1
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Design</h3>
              <p className="text-gray-600 leading-relaxed">
                We collaborate with you to create a custom <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscape design</Link> that reflects your vision and enhances your property's unique character.
              </p>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-red text-white font-serif text-2xl font-semibold mb-6">
                2
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Build</h3>
              <p className="text-gray-600 leading-relaxed">
                Our experienced team brings your vision to life with meticulous attention to detail and the highest quality materials and craftsmanship.
              </p>
            </div>

            <div className="relative">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-red text-white font-serif text-2xl font-semibold mb-6">
                3
              </div>
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-3">Maintain</h3>
              <p className="text-gray-600 leading-relaxed">
                We provide ongoing <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">care and maintenance</Link> to ensure your landscape remains pristine and beautiful throughout every season.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our services
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "How much does landscaping cost in The Hamptons?",
                answer: "Landscaping costs vary based on project scope, property size, and specific services needed. Our projects typically range from seasonal maintenance contracts to complete estate transformations. We offer free consultations and detailed quotes tailored to your property and budget."
              },
              {
                question: "Do you offer seasonal property care?",
                answer: "Yes, we provide comprehensive seasonal care programs for both year-round and seasonal residents. Our services include spring cleanup, summer maintenance, fall preparation, and winter protection. We can customize a maintenance schedule that fits your property needs and residency patterns."
              },
              {
                question: "What areas of The Hamptons do you serve?",
                answer: "We serve all major communities throughout The Hamptons, including East Hampton, Southampton, Bridgehampton, Sag Harbor, Montauk, and surrounding areas. Our team is familiar with the unique landscaping requirements of each community."
              },
              {
                question: "How quickly can you start a new project?",
                answer: "Timeline depends on project scope and our current schedule. For maintenance services, we can often begin within a week. Larger design and installation projects typically start within 2-4 weeks after the initial consultation and design approval. Contact us for current availability."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-green-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-8">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-6 py-5 bg-green-50/50 border-t border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <Leaf className="w-16 h-16 mx-auto mb-6 text-green-600" strokeWidth={1.5} />
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Ready to Transform Your Property?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Let's discuss how we can enhance your estate with professional landscaping and property care.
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
