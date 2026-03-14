import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import BeforeAfter from '@/react-app/components/BeforeAfter';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Check, Phone, ChevronDown } from 'lucide-react';

export default function TreeCarePage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Tree Care Services | Expert Pruning, Health & Removal in The Hamptons</title>
        <meta name="description" content="Professional tree care services in The Hamptons. Certified arborists provide pruning, trimming, disease treatment, removal, and health monitoring. Coastal tree expertise for East Hampton, Southampton, Bridgehampton properties." />
      </Helmet>
      <Navigation />

      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={62}
            alt="Professional tree care in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            Tree Care Services in The Hamptons
          </h1>
          <p className="text-xl text-white/90">
            Expert tree care to maintain healthy, beautiful trees on your estate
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
            Comprehensive Tree Care for The Hamptons
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6 text-lg">
            Trees are among the most valuable assets on your property, providing shade, beauty, privacy, and environmental benefits. Proper tree care ensures your trees remain healthy, safe, and attractive for generations. Our certified arborists and tree care specialists understand the unique challenges of <Link to="/locations" className="text-green-600 hover:text-green-700 underline">coastal environments</Link> and provide expert services to maintain the health and vitality of your trees.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            From routine pruning and trimming to disease management and emergency tree services, we offer comprehensive care tailored to each tree's species, age, and condition. Regular professional tree care prevents hazards, promotes healthy growth, and enhances the overall beauty of your landscape.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="bg-green-50 p-8 rounded-2xl">
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-4">Tree Care Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Expert pruning and trimming for health and aesthetics</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Tree removal and stump grinding when necessary</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Disease and pest diagnosis and treatment</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Deep root fertilization and soil amendment</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Storm damage assessment and emergency services</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Cabling and bracing for structural support</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-green-600 mt-1" />
                  <span className="text-gray-700">Tree health monitoring and maintenance plans</span>
                </li>
              </ul>
            </div>
            <ImageWithFallback
              assetNumber={11}
              alt="Professional tree pruning services"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Why Professional Tree Care Matters
          </h2>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Mature trees represent decades of growth and contribute significantly to your property's value and character. Professional tree care goes beyond basic trimming—it requires understanding tree biology, species-specific needs, proper pruning techniques, and safety protocols. Improper pruning can cause permanent damage, create hazards, or lead to disease and decline.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Our tree care specialists assess each tree's health, structure, and environmental stresses. We identify potential hazards like dead limbs, weakened branches, or structural defects before they become dangerous. Regular <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">professional maintenance</Link> promotes strong branch structure, removes competing leaders, and maintains proper canopy shape—all crucial for long-term tree health.
          </p>

          <p className="text-gray-700 leading-relaxed mb-12">
            The Hamptons' coastal environment presents unique challenges including salt spray, wind exposure, and sandy soils. We understand how these factors affect tree health and tailor our care practices accordingly. From selecting salt-tolerant species for new plantings to treating existing trees for wind damage or nutrient deficiencies, our <Link to="/about" className="text-green-600 hover:text-green-700 underline">expertise</Link> ensures your trees thrive in coastal conditions.
          </p>

          <div className="my-12">
            <ImageWithFallback
              assetNumber={12}
              alt="Healthy mature trees on estate property"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Our Tree Care Process
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Assessment</h3>
                <p className="text-gray-700">Thorough evaluation of tree health, structure, and any concerns or hazards</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Custom Care Plan</h3>
                <p className="text-gray-700">Recommendations tailored to each tree's species, age, and condition</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Expert Service</h3>
                <p className="text-gray-700">Professional execution using proper techniques and safety equipment</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-xl text-green-800 mb-2">Ongoing Monitoring</h3>
                <p className="text-gray-700">Regular check-ups to track tree health and address issues early</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BeforeAfter
        beforeAsset={13}
        afterAsset={14}
        beforeAlt="Overgrown trees before professional pruning"
        afterAlt="Beautifully maintained trees after expert care"
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 text-center">
            Tree Care Across The Hamptons
          </h2>
          <p className="text-center text-gray-700">
            Providing professional tree care services in <Link to="/locations/east-hampton" className="text-green-600 hover:text-green-700">East Hampton</Link>, <Link to="/locations/southampton" className="text-green-600 hover:text-green-700">Southampton</Link>, <Link to="/locations/bridgehampton" className="text-green-600 hover:text-green-700">Bridgehampton</Link>, and throughout The Hamptons.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Protect Your Trees with Expert Care
          </h2>
          <p className="text-xl text-gray-700 mb-10">
            Schedule a tree assessment to ensure the health and safety of your landscape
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
