import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Users, Heart, Award, Leaf, Shield, Clock, ChevronDown } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About Us | Crespo Landscaping - Family-Founded Hamptons Landscaping</title>
        <meta name="description" content="Learn about Crespo Landscaping, a family-founded company with 20+ years serving The Hamptons. Discover our story, values, coastal landscaping expertise, and commitment to exceptional property care in East Hampton, Southampton, and beyond." />
        <link rel="canonical" href="https://crespolandscaping.com/About" />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={90}
            alt="Crespo Landscaping team at work"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 text-shadow-lg">
            A Family-Founded Landscaping Company Built on Craftsmanship & Care
          </h1>
          <p className="text-xl text-white/90">
            Serving The Hamptons with excellence since our founding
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

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Crespo Landscaping began with a simple yet powerful vision: to bring beauty, exceptional craftsmanship, and genuine care to every property we serve. Founded by a father, who brought decades of horticultural expertise and a deep, abiding love for the land, our company has grown from a one-man operation into a trusted name throughout <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons</Link>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 my-16">
              <div>
                <ImageWithFallback
                  assetNumber={91}
                  alt="Garden transformation by Crespo Landscaping"
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-3xl font-serif font-semibold text-green-800 mb-4">Our Founder's Vision</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  What started as a passion for creating beautiful outdoor spaces has evolved into a cherished family legacy. Our father's unwavering commitment to excellence and his personal attention to every detail set the foundation for everything we do today.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  His philosophy was elegantly simple yet profound: treat every property as if it were your own, never compromise on quality, and build relationships that endure across generations. This approach has shaped not just our business practices, but our entire company culture.
                </p>
              </div>
            </div>

            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Today, we continue that cherished tradition with a team of highly skilled professionals who share the same dedication to excellence. With over 20 years of combined experience and more than 100 properties served across The Hamptons, we've become a cornerstone of the <Link to="/services" className="text-green-600 hover:text-green-700 underline">local landscaping community</Link>—a reputation we've earned through consistent quality, reliability, and genuine care for our clients and their properties.
            </p>

            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8 my-12">
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-4">Why Hamptons Property Owners Choose Us</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The Hamptons represents a unique blend of natural coastal beauty and sophisticated estate living. Properties here demand <Link to="/services/landscape-design" className="text-green-600 hover:text-green-700 underline">landscaping</Link> that honors both the environment and the elevated aesthetic standards of the community. We understand this balance intimately.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our deep knowledge of The Hamptons' coastal climate, sandy soils, salt exposure challenges, and native plant species allows us to create landscapes that don't just survive—they thrive. We design with the seasons in mind, ensuring your property looks stunning from spring's first blooms through winter's quiet elegance.
              </p>
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-12">Our Approach to Landscaping Excellence</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              At Crespo Landscaping, we view each property as a unique canvas with its own character, challenges, and opportunities. Our process begins with listening—truly understanding your vision, lifestyle, and how you want to use your outdoor spaces. We take time to assess your property's specific conditions: sun exposure, soil composition, drainage patterns, existing vegetation, and <Link to="/gallery" className="text-green-600 hover:text-green-700 underline">architectural style</Link>.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={92}
                alt="Professional landscape maintenance in The Hamptons"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              From this foundation, we develop comprehensive plans that balance aesthetic beauty with practical functionality. Whether designing a new landscape from the ground up or enhancing an existing one, we consider every element: plant selection tailored to coastal conditions, hardscape materials that complement your architecture, lighting design that extends outdoor enjoyment into evening hours, and irrigation systems that maintain health while conserving water.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Our installation work reflects the same meticulous attention to detail. We source only the highest quality plants, materials, and products. Our team consists of experienced professionals who take pride in their craftsmanship—from precise grading and drainage work to artful plant placement and finishing touches that make the difference between good and exceptional.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-12">Long-Term Property Care</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Creating a beautiful landscape is just the beginning. Maintaining that beauty requires ongoing expertise, consistent care, and an understanding of how landscapes evolve through seasons and years. Our comprehensive maintenance programs are designed to keep your property in peak condition year-round.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={93}
                alt="Pristine lawn maintenance"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              We customize our <Link to="/services/property-care" className="text-green-600 hover:text-green-700 underline">maintenance schedules</Link> to match your property's specific needs and your residency patterns. For year-round residents, we provide weekly or bi-weekly services that ensure consistent perfection. For seasonal homeowners, we offer comprehensive opening and closing services, plus maintained care during your absence so you arrive to a property that's pristine and ready to enjoy.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Our maintenance services go beyond basic lawn mowing. We provide professional pruning that enhances plant health and appearance, seasonal color rotation that keeps your landscape vibrant, fertilization programs tailored to coastal soil conditions, pest and disease management using environmentally responsible methods, and irrigation system maintenance to ensure optimal performance.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6 mt-12">Specialized Expertise in Coastal Landscaping</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The Hamptons' coastal location creates unique challenges that require specialized knowledge. Salt spray from the Atlantic can damage or kill plants not adapted to these conditions. Strong ocean winds stress vegetation and can cause physical damage. Sandy soils drain quickly, making irrigation and soil amendment crucial. We've spent years mastering these challenges.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={94}
                alt="Coastal landscape design"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Our team has extensive experience selecting and installing plants that not only tolerate but thrive in coastal conditions. We understand which native species provide both beauty and resilience, which introduced species can succeed with proper care, and how to create protective microclimates that expand your planting possibilities.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              We also understand the importance of working in harmony with The Hamptons' natural environment. Our designs incorporate sustainable practices, support local ecosystems, and use native plants that require less water and maintenance while providing habitat for beneficial wildlife and pollinators.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-green-800 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles and values that guide our work every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Users className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Family Values</h3>
              <p className="text-gray-600 leading-relaxed">
                We treat your property with the same care and attention we'd give our own family's home. Your satisfaction and peace of mind are our top priorities.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Heart className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Passion for Nature</h3>
              <p className="text-gray-600 leading-relaxed">
                Our deep love for plants, gardens, and natural beauty shows in every project we complete. We create landscapes that inspire and delight.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Award className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Proven Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                Two decades of creating and maintaining exceptional landscapes across The Hamptons. Our work speaks for itself through satisfied clients and beautiful properties.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Leaf className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Local Expertise</h3>
              <p className="text-gray-600 leading-relaxed">
                Deep understanding of Hamptons climate, soil conditions, coastal challenges, and the unique needs of luxury coastal properties.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Shield className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Quality Assurance</h3>
              <p className="text-gray-600 leading-relaxed">
                We stand behind our work with comprehensive service guarantees. Our reputation is built on reliability, quality, and doing things right the first time.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <Clock className="w-10 h-10 text-green-700" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-semibold text-green-800 mb-3">Responsive Service</h3>
              <p className="text-gray-600 leading-relaxed">
                We're here when you need us. Our team provides prompt responses to questions and concerns, and reliable service you can count on.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-semibold text-green-800 mb-6">
              Our Commitment to You
            </h2>
          </div>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6">
              When you choose Crespo Landscaping, you're not just hiring a landscaping service—you're partnering with a team that truly cares about your property's success. We're committed to transparency in our communications, fairness in our pricing, and excellence in our execution.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              We understand that your Hamptons property represents a significant investment, and we take that responsibility seriously. Whether you're preparing your estate for summer entertaining, maintaining year-round beauty, or transforming an outdoor space to better suit your lifestyle, we bring the same level of dedication and expertise to every project.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our goal is simple: to create and maintain landscapes so beautiful, so well-crafted, and so perfectly suited to your needs that you'll want to share them with friends and family for years to come. This is the standard we hold ourselves to on every property, every season, every year.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-green-800">
            Experience the Crespo Difference
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Let our family help yours create and maintain a landscape you'll love for years to come.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Get Started Today
            </Link>
            <Link
              to="/services"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
