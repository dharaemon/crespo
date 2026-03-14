import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

export default function BlogPage() {
  const blogPosts = [
    {
      title: 'Essential Spring Landscaping Tasks for Hamptons Homeowners',
      excerpt: 'As spring arrives in The Hamptons, it\'s time to prepare your landscape for the growing season. Learn the essential tasks that will set your property up for success, from soil preparation to seasonal planting strategies.',
      assetNumber: 89,
      date: 'March 15, 2024',
      readTime: '8 min read',
      category: 'Seasonal Tips',
      slug: 'spring-landscaping-tasks'
    },
    {
      title: 'Choosing the Right Plants for Coastal Landscapes',
      excerpt: 'The coastal environment of The Hamptons presents unique challenges for plant selection. Discover which plants thrive in salt spray, sandy soil, and ocean winds, and learn how to create a resilient coastal garden that flourishes year-round.',
      assetNumber: 88,
      date: 'March 10, 2024',
      readTime: '10 min read',
      category: 'Plant Selection',
      slug: 'coastal-plant-selection'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Landscaping Blog & Seasonal Tips | Crespo Landscaping - The Hamptons</title>
        <meta name="description" content="Expert landscaping advice for Hamptons homeowners. Seasonal maintenance tips, coastal plant selection guides, lawn care strategies, and professional insights for beautiful East Hampton, Southampton properties." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={87}
            alt="Landscaping insights and tips"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-serif font-light text-white mb-6 text-shadow-lg">
            Landscaping Insights & Tips
          </h1>
          <p className="text-xl text-white/90">
            Expert advice for maintaining beautiful Hamptons landscapes
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <p className="text-xl text-gray-700 leading-relaxed text-center">
            Stay informed with professional <Link to="/services" className="text-green-600 hover:text-green-700 underline">landscaping insights</Link>, seasonal tips, and expert advice from our <Link to="/about" className="text-green-600 hover:text-green-700 underline">team</Link>. Learn how to care for your property and make the most of <Link to="/locations" className="text-green-600 hover:text-green-700 underline">The Hamptons'</Link> unique coastal environment.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {blogPosts.map((post, index) => (
              <Link
                key={index}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 block"
              >
                <article>
                  <div className="relative h-72 overflow-hidden">
                    <ImageWithFallback
                      assetNumber={post.assetNumber}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-6 left-6">
                      <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-green-700">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-2xl font-serif font-semibold text-green-800 mb-4 group-hover:text-green-600 transition-colors">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>

                    <div className="inline-flex items-center space-x-2 text-green-600 group-hover:text-green-700 font-medium text-lg">
                      <span>Read Full Article</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-light mb-6 text-green-800">
            Ready to Transform Your Property?
          </h2>
          <p className="text-xl text-gray-700 mb-10 max-w-3xl mx-auto">
            Put our expertise to work on your landscape
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
              style={{ backgroundColor: '#A52A2A' }}
            >
              Request a Quote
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
