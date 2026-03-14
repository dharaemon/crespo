import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Calendar, Clock, ChevronLeft, Check } from 'lucide-react';

export default function SpringLandscapingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Essential Spring Landscaping Tasks for Hamptons Homeowners | Expert Guide</title>
        <meta name="description" content="Complete guide to spring landscape preparation in The Hamptons. Learn essential tasks including cleanup, soil preparation, pruning, lawn care, irrigation checks, and planting for a beautiful coastal garden." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={102}
            alt="Spring landscaping in The Hamptons"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-block bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-green-700 mb-6">
            Seasonal Tips
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-white mb-6 text-shadow-lg">
            Essential Spring Landscaping Tasks for Hamptons Homeowners
          </h1>
          <div className="flex items-center justify-center space-x-6 text-white/90">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>March 15, 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>8 min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium mb-12"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Back to Blog</span>
          </Link>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              As the harsh winter months give way to the gentle warmth of spring in The Hamptons, it's time to shift focus to preparing your landscape for the growing season ahead. Spring is a critical time for property owners—the care you provide now will determine how your landscape performs throughout the summer and fall.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={107}
                alt="Professional spring landscape preparation"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">1. Assess Winter Damage</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Begin by conducting a thorough walkthrough of your property. Winter can be harsh on Hamptons landscapes, with salt spray from the ocean, freezing temperatures, and heavy snow potentially damaging plants, hardscapes, and irrigation systems. Look for:
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700">Dead or damaged branches on trees and shrubs that need pruning</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700">Plants showing signs of salt damage from winter road treatments or ocean spray</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700">Cracked or shifted pavers, retaining walls, and hardscape features</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <span className="text-gray-700">Erosion or drainage issues that developed over winter</span>
              </li>
            </ul>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={104}
                alt="Healthy spring lawn in The Hamptons"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">2. Spring Cleanup and Debris Removal</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              A comprehensive spring cleanup is essential for both aesthetic appeal and plant health. Remove all fallen leaves, dead plant material, and winter debris from beds, lawns, and hardscapes. This cleanup serves multiple purposes:
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              First, it removes harboring sites for pests and diseases that may have overwintered in plant debris. Second, it allows sunlight and air to reach the soil surface, promoting earlier warming and preventing fungal issues. Finally, it gives you a clean slate to assess what needs attention before the growing season begins in earnest.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Pay special attention to clearing drainage areas, gutters, and downspouts to ensure proper water flow during spring rains.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">3. Soil Preparation and Testing</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              The sandy, often depleted soils common in The Hamptons require annual attention. Spring is the ideal time to test your soil's pH and nutrient levels. The coastal environment typically results in acidic soil, which may need lime application to raise pH for most ornamental plants.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={103}
                alt="Soil preparation and garden bed maintenance"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Amend your beds with high-quality compost or aged manure to improve soil structure, water retention, and nutrient availability. For Hamptons properties, incorporating organic matter is particularly important as it helps sandy soil retain moisture and nutrients that would otherwise leach away.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">4. Pruning and Plant Care</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Early spring, before new growth emerges, is the optimal time for pruning most shrubs and trees. Remove dead, diseased, or crossing branches to improve plant health and appearance. For spring-flowering shrubs like forsythia and lilac, wait until after they bloom to prune, as they set their flower buds on old wood.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Cut back ornamental grasses and perennials that weren't pruned in fall. Divide overcrowded perennials to maintain vigor and create new plants for other areas of your landscape.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">5. Lawn Renovation</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Spring is an excellent time for lawn care in The Hamptons. Begin with dethatching and aerating to break up compacted soil and remove the layer of dead grass that accumulates over time. This is especially important in high-traffic areas and on properties with clay content in the soil.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={105}
                alt="Lush green lawn after spring care"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Overseed thin or bare areas with a grass seed blend suited to The Hamptons' coastal climate—typically a mix of perennial ryegrass, fine fescue, and Kentucky bluegrass. These varieties tolerate the salt spray and fluctuating conditions common in coastal areas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Apply a slow-release fertilizer appropriate for your grass type, following soil test recommendations. Avoid over-fertilizing, which can lead to excessive growth, pest problems, and nutrient runoff.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">6. Irrigation System Check</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Before turning on your irrigation system, conduct a thorough inspection. Check all sprinkler heads for damage from winter weather or maintenance equipment. Look for leaks in pipes and valves, adjust spray patterns, and ensure proper coverage of all planted areas.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Consider installing a smart irrigation controller that adjusts watering based on weather conditions and plant needs. This technology can significantly reduce water waste while maintaining optimal plant health.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">7. Mulching</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Apply a fresh layer of organic mulch to all planting beds. Mulch provides numerous benefits: it suppresses weeds, moderates soil temperature, retains moisture, and slowly releases nutrients as it decomposes. Use 2-3 inches of shredded hardwood mulch, being careful not to pile it against plant stems or tree trunks.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={103}
                alt="Well-mulched garden beds with spring flowers"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">8. Spring Planting</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Once the soil has warmed and the danger of hard frost has passed (typically late April in The Hamptons), you can begin planting cool-season annuals and vegetables. Add summer-flowering bulbs like dahlias, gladiolus, and cannas for spectacular color later in the season.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              For perennials and shrubs, spring planting allows them to establish strong root systems before summer heat arrives. Choose plants suited to The Hamptons' USDA Zone 7a climate and your specific site conditions—considering salt tolerance if you're near the ocean.
            </p>

            <div className="bg-green-50 p-8 rounded-2xl mt-12">
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-4">Professional Help Makes a Difference</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                While many spring tasks can be handled by dedicated homeowners, working with a professional landscaping service ensures nothing is overlooked and tasks are completed at the optimal time. At Crespo Landscaping, we understand the unique challenges of Hamptons properties and can create a customized spring care plan that sets your landscape up for success.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our team handles everything from soil testing and amendments to pruning, mulching, and seasonal planting, allowing you to enjoy a beautiful landscape without the work.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Services CTA */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Need Help With Spring Landscaping?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let our experienced team handle your spring property care
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-green text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              Schedule a Consultation
            </Link>
            <Link
              to="/services"
              className="bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-medium border-2 border-green-600 hover:bg-green-50 transition-all duration-200"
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
