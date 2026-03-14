import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import URLImage from '@/react-app/components/URLImage';
import { Link } from 'react-router';
import { MapPin, Phone, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface LocationPageProps {
  townName: string;
  description: string;
  heroAssetNumber?: number;
  heroImageUrl?: string;
  partnerImageUrl?: string;
}

export default function LocationTemplate({ townName, description, heroAssetNumber, heroImageUrl, partnerImageUrl }: LocationPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = [
    { name: 'Landscape Design', path: '/services/landscape-design' },
    { name: 'Irrigation Systems', path: '/services/irrigation-systems' },
    { name: 'Tree Care', path: '/services/tree-care' },
    { name: 'Lawn Care', path: '/services/lawn-care' },
    { name: 'Flower Gardens', path: '/services/flower-gardens' },
    { name: 'Property Care & Maintenance', path: '/services/property-care' },
    { name: 'Fall Clean-up', path: '/services/fall-cleanup' },
  ];

  const faqs = [
    {
      question: `How much does professional landscaping cost in ${townName}?`,
      answer: `Landscaping costs in ${townName} vary based on property size, project scope, and materials selected. We offer free consultations to assess your specific needs and provide detailed, transparent quotes. Our landscape design services typically start at a few thousand dollars for smaller projects, while comprehensive estate landscaping can range higher depending on complexity. We work with various budgets and offer phased implementation plans to make your dream landscape achievable.`
    },
    {
      question: `Do you offer year-round property maintenance in ${townName}?`,
      answer: `Yes, we provide comprehensive year-round property maintenance programs specifically designed for ${townName} properties. Our seasonal care includes spring cleanup and preparation, summer lawn care and irrigation management, fall cleanup and winterization, and winter snow removal and property monitoring. These programs are ideal for both seasonal residents who want their property maintained while away and year-round residents seeking consistent, professional care.`
    },
    {
      question: `What plants grow best in ${townName}'s coastal climate?`,
      answer: `${townName}'s coastal environment requires salt-tolerant, wind-resistant plants that thrive in sandy soil. We recommend native species like beach roses, bayberry, switchgrass, and native beach plums, along with proven performers like hydrangeas, ornamental grasses, daylilies, and Russian sage. Our design team selects plants based on your property's specific microclimate, sun exposure, and aesthetic preferences, ensuring a landscape that flourishes year-round with minimal maintenance.`
    },
    {
      question: `How long does a landscape design project take in ${townName}?`,
      answer: `Timeline varies by project scope. Initial consultations and site analysis typically take 1-2 weeks, design development and revisions require 2-3 weeks, and installation depends on project size—from a few days for smaller gardens to several weeks for comprehensive estate landscapes. We provide detailed project timelines during consultation and work efficiently to minimize disruption while ensuring quality craftsmanship that exceeds expectations.`
    },
    {
      question: `Can you help with drainage issues common in ${townName} properties?`,
      answer: `Absolutely. Many ${townName} properties face drainage challenges due to sandy soil, high water tables, and seasonal flooding. We're experts in drainage solutions including French drains, dry wells, rain gardens, grading and resloping, and permeable paving. Our site analysis identifies drainage issues early, and we incorporate solutions seamlessly into your landscape design to protect your property and create a healthier, more functional outdoor space.`
    },
    {
      question: `Do you work with properties of all sizes in ${townName}?`,
      answer: `Yes, we serve ${townName} properties ranging from intimate cottage gardens to expansive multi-acre estates. Our family-founded company provides the same level of care, attention to detail, and professional expertise regardless of property size. Every project receives personalized service, custom design solutions, and meticulous execution that reflects our commitment to excellence and deep respect for The Hamptons' unique character.`
    }
  ];

  return (
    <>
      <Helmet>
        <title>Professional Landscaping in {townName}, NY | Crespo Landscaping</title>
        <meta name="description" content={`Expert landscaping services in ${townName}, NY. Custom landscape design, lawn care, irrigation, tree care, and property maintenance. ${description} Serving ${townName} estates and homes.`} />
      </Helmet>
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center">
        <div className="absolute inset-0">
          {heroImageUrl ? (
            <URLImage
              src={heroImageUrl}
              alt={`Luxury landscaping in ${townName}, NY`}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageWithFallback
              assetNumber={heroAssetNumber!}
              alt={`Luxury landscaping in ${townName}, NY`}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-white pb-8">
          <div className="flex items-center space-x-3 mb-4">
            <MapPin className="w-6 h-6 text-green-400" />
            <span className="text-green-400 font-medium">{townName}, NY</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-serif font-bold mb-6">
            Professional Landscaping in {townName}, NY
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mb-8">
            {description}
          </p>
          <div className="flex flex-wrap gap-4 mb-8 sm:mb-0">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-200 font-medium"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+16315000995"
              className="text-white px-8 py-4 rounded-lg transition-all duration-200 font-medium hover:shadow-xl hover:scale-105"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Call (631) 500-0995
            </a>
          </div>

          {/* Mobile Scroll Down Button */}
          <button
            onClick={() => window.scrollTo({ top: window.innerHeight * 0.6, behavior: 'smooth' })}
            className="sm:hidden flex flex-col items-center space-y-2 text-white hover:text-green-300 transition-colors group mx-auto"
            aria-label="Scroll down"
          >
            <span className="text-sm font-medium opacity-80 group-hover:opacity-100">Scroll Down</span>
            <ChevronDown className="w-8 h-8 animate-bounce" />
          </button>
        </div>

        {/* Desktop Scroll Down Button */}
        <button
          onClick={() => window.scrollTo({ top: window.innerHeight * 0.6, behavior: 'smooth' })}
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex-col items-center space-y-2 text-white hover:text-green-300 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-sm font-medium opacity-80 group-hover:opacity-100">Scroll Down</span>
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </section>

      {/* Local Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">
                Your Trusted Landscaping Partner in {townName}
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Crespo Landscaping has been the premier choice for {townName} property owners for over two decades, 
                transforming private estates, seasonal homes, and year-round residences into stunning outdoor sanctuaries 
                that enhance property value and reflect the refined Hamptons lifestyle.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Our intimate knowledge of {townName}'s unique coastal environment—from salt spray tolerance requirements 
                to sandy soil composition and ocean wind patterns—allows us to create landscapes that not only captivate 
                with their beauty but thrive with minimal maintenance in the challenging coastal climate.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Every {townName} property tells a different story. Whether your home overlooks the ocean, nestles in 
                a wooded enclave, or commands expansive views, we craft custom landscape solutions that complement your 
                property's architecture, maximize its natural assets, and create outdoor spaces you'll love for years to come.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Licensed, insured professionals with 20+ years of combined Hamptons experience</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Personalized service tailored to each property's unique character and microclimate</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Comprehensive year-round maintenance programs for seasonal and permanent residents</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Family-owned commitment to quality, integrity, and lasting client relationships</span>
                </div>
              </div>
            </div>
            <div className="relative">
              {partnerImageUrl ? (
                <URLImage
                  src={partnerImageUrl}
                  alt={`Beautiful garden in ${townName}`}
                  className="rounded-2xl shadow-2xl"
                />
              ) : (
                <ImageWithFallback
                  assetNumber={125}
                  alt={`Beautiful garden in ${townName}`}
                  className="rounded-2xl shadow-2xl"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-20 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Comprehensive Landscaping Services in {townName}, NY
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From initial landscape design consultation to ongoing seasonal maintenance, we offer complete landscaping 
              solutions expertly tailored to {townName}'s coastal environment and the unique needs of Hamptons properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.path}
                to={service.path}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="p-8">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Professional {service.name.toLowerCase()} services designed specifically for {townName}'s coastal 
                    environment, architectural aesthetic, and property maintenance requirements.
                  </p>
                  <span className="text-green-600 font-medium group-hover:underline inline-flex items-center">
                    Learn More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Care */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 text-center">
            Year-Round Property Care in {townName}
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Our seasonal maintenance programs ensure your {townName} property remains pristine and beautiful throughout 
            every season, whether you're in residence or away.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-green-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">🌸</div>
              <h3 className="text-xl font-serif font-bold text-green-800 mb-3">Spring Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Comprehensive cleanup and debris removal</li>
                <li>• Soil preparation and amendment</li>
                <li>• Mulch installation and bed edging</li>
                <li>• Irrigation system activation and testing</li>
                <li>• Early season fertilization</li>
                <li>• Pruning and shaping</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">☀️</div>
              <h3 className="text-xl font-serif font-bold text-green-800 mb-3">Summer Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Weekly lawn mowing and edging</li>
                <li>• Irrigation monitoring and adjustment</li>
                <li>• Weed control and management</li>
                <li>• Deadheading and seasonal planting</li>
                <li>• Pest and disease monitoring</li>
                <li>• Lawn aeration and overseeding</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">🍂</div>
              <h3 className="text-xl font-serif font-bold text-green-800 mb-3">Fall Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Leaf removal and disposal</li>
                <li>• Fall fertilization for winter hardiness</li>
                <li>• Perennial cutback and division</li>
                <li>• Winterization of irrigation systems</li>
                <li>• Protective mulching for sensitive plants</li>
                <li>• Final lawn treatments</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-2xl">
              <div className="text-3xl mb-4">❄️</div>
              <h3 className="text-xl font-serif font-bold text-green-800 mb-3">Winter Services</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Snow removal and ice management</li>
                <li>• Winter property monitoring</li>
                <li>• Storm damage assessment and cleanup</li>
                <li>• Protective plant covering</li>
                <li>• Off-season planning and design</li>
                <li>• Equipment maintenance preparation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-20 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 text-center">
            Properties We Serve in {townName}
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Our expertise spans the full spectrum of {townName} properties, from intimate garden cottages to 
            sprawling waterfront estates.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 text-center">Luxury Private Estates</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Comprehensive landscaping design, installation, and property care for {townName}'s most prestigious 
                estates. We create and maintain landscapes worthy of your property's distinction, with meticulous attention 
                to every detail from grand entrance drives to intimate garden rooms.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 text-center">Seasonal Summer Homes</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Year-round maintenance programs ensure your {townName} summer retreat is pristine and ready for your arrival 
                each season. From spring preparation to fall winterization and off-season monitoring, we protect your investment 
                and maintain your property's beauty year-round.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-3 text-center">Year-Round Residences</h3>
              <p className="text-gray-600 text-center leading-relaxed">
                Consistent, reliable landscaping services for full-time {townName} residents who demand excellence. Our ongoing 
                maintenance programs keep your property looking its absolute best throughout every season, with flexible scheduling 
                that adapts to your lifestyle and your landscape's changing needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 text-center">
            Frequently Asked Questions About {townName} Landscaping
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center">
            Get answers to common questions about professional landscaping services in {townName}.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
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

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4 text-center">
            Why {townName} Property Owners Choose Crespo Landscaping
          </h2>
          <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Our reputation is built on decades of exceptional service, local expertise, and unwavering commitment to quality.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-3">20+</div>
              <div className="text-gray-900 font-semibold mb-2">Years of Experience</div>
              <p className="text-gray-600 text-sm">Serving The Hamptons community with distinction</p>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-3">100+</div>
              <div className="text-gray-900 font-semibold mb-2">Properties Maintained</div>
              <p className="text-gray-600 text-sm">Across all Hamptons towns and villages</p>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-3">100%</div>
              <div className="text-gray-900 font-semibold mb-2">Family-Owned Business</div>
              <p className="text-gray-600 text-sm">Personal care and attention to every detail</p>
            </div>

            <div className="text-center bg-white p-8 rounded-2xl shadow-lg">
              <div className="text-4xl font-bold text-green-600 mb-3">12</div>
              <div className="text-gray-900 font-semibold mb-2">Months of Care</div>
              <p className="text-gray-600 text-sm">Year-round maintenance programs available</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-serif font-bold text-green-800 mb-4">Local Coastal Expertise</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We understand {townName}'s unique microclimate, from salt spray challenges to sandy soil conditions. 
                Our plant selections and design solutions are proven to thrive in the coastal Hamptons environment.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every recommendation we make is backed by decades of experience working specifically in {townName} and 
                throughout The Hamptons, ensuring your landscape flourishes year after year.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-serif font-bold text-green-800 mb-4">Commitment to Excellence</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                As a family-founded company, our reputation is built on every project we complete. We take personal 
                pride in delivering exceptional craftsmanship and exceeding client expectations.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From initial consultation to ongoing maintenance, you'll experience the difference that genuine care, 
                professional expertise, and meticulous attention to detail make in creating and preserving beautiful landscapes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6 text-green-800">
            Transform Your {townName} Property Today
          </h2>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Schedule a free consultation to discuss your landscaping vision and discover how our expertise can 
            enhance your property's beauty, value, and functionality. We're ready to bring your outdoor dreams to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg hover:shadow-2xl transition-all duration-200 font-medium inline-flex items-center space-x-2 hover:scale-105"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <span>Request a Free Quote</span>
            </Link>
            <a
              href="tel:+16315000995"
              className="text-white px-8 py-4 rounded-lg hover:shadow-2xl transition-all duration-200 font-medium inline-flex items-center space-x-2 hover:scale-105"
              style={{ backgroundColor: '#A52A2A' }}
            >
              <Phone className="w-5 h-5" />
              <span>(631) 500-0995</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
