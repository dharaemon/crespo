import { Helmet } from 'react-helmet-async';
import Navigation from '@/react-app/components/Navigation';
import Footer from '@/react-app/components/Footer';
import ImageWithFallback from '@/react-app/components/ImageWithFallback';
import { Link } from 'react-router';
import { Calendar, Clock, ChevronLeft, Leaf } from 'lucide-react';

export default function CoastalPlantsPage() {
  const plants = [
    {
      name: 'Beach Plum (Prunus maritima)',
      type: 'Shrub',
      features: 'Fragrant white spring flowers, edible purple fruit, excellent salt tolerance',
      height: '6-8 feet'
    },
    {
      name: 'Bayberry (Myrica pensylvanica)',
      type: 'Shrub',
      features: 'Aromatic foliage, gray berries, nitrogen-fixing, native species',
      height: '5-10 feet'
    },
    {
      name: 'Rosa rugosa (Beach Rose)',
      type: 'Shrub',
      features: 'Fragrant pink or white blooms, bright red hips, extremely salt tolerant',
      height: '4-6 feet'
    },
    {
      name: 'Miscanthus sinensis (Maiden Grass)',
      type: 'Ornamental Grass',
      features: 'Graceful plumes, movement in coastal winds, low maintenance',
      height: '4-8 feet'
    },
    {
      name: 'Lavandula (Lavender)',
      type: 'Perennial',
      features: 'Fragrant purple flowers, silver foliage, drought tolerant once established',
      height: '1-3 feet'
    },
    {
      name: 'Yucca filamentosa (Adams Needle)',
      type: 'Perennial',
      features: 'Dramatic spiky foliage, tall white flower spikes, architectural interest',
      height: '2-3 feet'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Choosing the Right Plants for Coastal Landscapes | Hamptons Landscaping Blog</title>
        <meta name="description" content="Expert guide to selecting salt-tolerant, wind-resistant plants for Hamptons coastal gardens. Learn about native species, ornamental grasses, roses, and trees that thrive in The Hamptons' challenging oceanfront environment." />
      </Helmet>
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            assetNumber={96}
            alt="Coastal garden plants"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className="inline-block bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-green-700 mb-6">
            Plant Selection
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-white mb-6 text-shadow-lg">
            Choosing the Right Plants for Coastal Landscapes
          </h1>
          <div className="flex items-center justify-center space-x-6 text-white/90">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>March 10, 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>10 min read</span>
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
              The Hamptons coastal environment is both beautiful and challenging for plants. Salt spray from the Atlantic Ocean, sandy well-drained soils, strong winds, and intense summer sun create conditions that many common garden plants simply cannot tolerate. Success in coastal landscaping requires selecting plants specifically adapted to these harsh conditions.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={101}
                alt="Thriving coastal landscape design"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Understanding Coastal Challenges</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Before selecting plants, it's essential to understand what makes The Hamptons environment unique. Salt spray is perhaps the most significant challenge—ocean winds carry salt particles that can damage or kill sensitive plants. The closer your property is to the water, the more severe this issue becomes.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Sandy soils, while offering excellent drainage, also present challenges. They tend to be low in organic matter and nutrients, requiring amendments and regular fertilization. Water drains quickly through sand, meaning plants can suffer from drought stress even after rainfall.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Strong coastal winds not only carry salt but also increase transpiration rates in plants, leading to faster water loss. Wind can also physically damage plants through abrasion and breakage. The combination of wind, salt, and sandy soil creates a harsh environment where only well-adapted plants will thrive.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Native Plants: Nature's Proven Performers</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Native plants have evolved alongside The Hamptons' coastal conditions and are your best bet for low-maintenance, resilient landscapes. These plants have natural adaptations to salt spray, wind, and sandy soils that imported species often lack.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={100}
                alt="Native coastal plants in a Hamptons garden"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Beach plum (Prunus maritima) is an excellent example. This native shrub produces beautiful white flowers in spring, followed by edible purple fruit in late summer. Its tolerance for salt spray is exceptional, making it perfect for oceanfront properties. Beach plum also provides food and habitat for local wildlife, supporting The Hamptons' ecosystem.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Bayberry (Myrica pensylvanica) is another outstanding native choice. This aromatic shrub not only tolerates salt and sand but actually improves soil by fixing nitrogen through its root system. Its gray waxy berries are prized by birds and were historically used to make bayberry candles. Bayberry works beautifully as a hedge or screening plant.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Ornamental Grasses for Coastal Gardens</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Ornamental grasses are naturals for coastal landscapes. Their flexible stems bend with the wind rather than breaking, and many species tolerate salt spray exceptionally well. The movement grasses bring to the landscape—swaying gracefully in coastal breezes—creates a dynamic, natural aesthetic perfect for Hamptons properties.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={99}
                alt="Ornamental grasses in coastal landscape"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Miscanthus varieties, particularly Miscanthus sinensis cultivars, perform beautifully in coastal settings. They form large clumps of graceful foliage topped with feathery plumes that persist well into winter, providing year-round interest. Miscanthus tolerates salt spray, wind, and drought once established.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              For smaller spaces, consider fountain grass (Pennisetum alopecuroides) or blue fescue (Festuca glauca). Both offer excellent salt tolerance and bring fine texture and color variation to the landscape. Their compact size makes them ideal for foundation plantings or mixed borders.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Recommended Coastal Plants</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Here's a selection of proven performers for Hamptons coastal landscapes:
            </p>

            <div className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-8 my-8">
              <div className="space-y-6">
                {plants.map((plant, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                          <Leaf className="w-6 h-6 text-green-700" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-serif font-semibold text-green-800 mb-2">{plant.name}</h4>
                        <p className="text-sm text-green-600 font-medium mb-2">{plant.type} • Mature Height: {plant.height}</p>
                        <p className="text-gray-700">{plant.features}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Roses for Coastal Gardens</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              While many roses struggle in coastal conditions, Rosa rugosa (beach rose or saltspray rose) thrives. This tough shrub rose is one of the most salt-tolerant plants available, making it perfect for properties near the ocean. It produces fragrant single or double flowers in shades of pink, white, or red throughout the summer.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={98}
                alt="Beach roses thriving in coastal conditions"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-8">
              After flowering, Rosa rugosa develops large, bright red rose hips that are not only ornamental but also edible and high in vitamin C. The plant's vigorous, suckering growth makes it excellent for erosion control on sandy slopes or as an impenetrable hedge. Best of all, it requires minimal care once established and is resistant to most rose diseases.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Perennials and Ground Covers</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              For lower layers of the landscape, several perennials and ground covers excel in coastal conditions. Lavender (Lavandula) loves the sandy, well-drained soil and full sun common in The Hamptons. Its fragrant purple flowers attract pollinators, and its silver-gray foliage provides color even when not in bloom.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Sedum species (stonecrop) are incredibly drought-tolerant and salt-resistant. They form dense mats of succulent foliage that suppress weeds while adding texture and seasonal color. Varieties like 'Autumn Joy' offer late-season flowers when many other plants have finished blooming.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              For dramatic architectural interest, few plants match Yucca filamentosa (Adam's needle). This evergreen perennial forms rosettes of sword-like leaves and sends up spectacular spikes of white bell-shaped flowers in summer. Yucca tolerates salt, drought, and poor soil while providing year-round structure.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Trees for Coastal Properties</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Selecting trees for coastal properties requires careful consideration. Eastern red cedar (Juniperus virginiana) is one of the most salt-tolerant trees available and is native to coastal areas. Its dense evergreen foliage provides excellent screening and windbreak protection year-round.
            </p>

            <div className="my-12">
              <ImageWithFallback
                assetNumber={97}
                alt="Mature coastal trees providing windbreak"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              Japanese black pine (Pinus thunbergii) has been used successfully in coastal landscapes for decades. While not native, it shows exceptional salt and wind tolerance. Its picturesque growth habit adds character to the landscape, though it requires regular pruning to maintain desired shape and size.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              For deciduous options, consider American holly (Ilex opaca) or shadblow serviceberry (Amelanchier canadensis). Both are native, salt-tolerant, and provide multiple seasons of interest through flowers, fruit, and fall color.
            </p>

            <h2 className="text-3xl font-serif font-semibold text-green-800 mt-12 mb-6">Design Strategies for Coastal Success</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Beyond choosing the right plants, design strategies can improve success in coastal environments. Create protective layers by placing the most salt-tolerant plants on the ocean side of your property. These tough specimens will create a windbreak, reducing salt exposure for more sensitive plants behind them.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Amend sandy soil generously with compost and organic matter to improve water retention and nutrient availability. Mulch all planting beds with 2-3 inches of organic mulch to conserve moisture and moderate soil temperature.
            </p>
            <p className="text-gray-700 leading-relaxed mb-8">
              Group plants with similar water and maintenance needs together. This strategy, called hydrozoning, makes irrigation more efficient and ensures each plant gets the care it needs without waste.
            </p>

            <div className="bg-green-50 p-8 rounded-2xl mt-12">
              <h3 className="text-2xl font-serif font-semibold text-green-800 mb-4">Professional Plant Selection and Installation</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Choosing the right plants for your specific coastal property requires understanding not just general coastal conditions, but the unique microclimates and exposures of your site. At Crespo Landscaping, we conduct thorough site assessments to determine salt exposure levels, soil conditions, sun patterns, and wind corridors.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our team sources healthy, well-grown specimens and installs them using proper techniques that give plants the best possible start. We can create a planting plan that combines salt-tolerant plants with site preparation and soil amendments, ensuring your coastal landscape not only survives but thrives for years to come.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related Services CTA */}
      <section className="py-16 bg-gradient-to-b from-green-50/30 to-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-semibold text-green-800 mb-6">
            Need Help Choosing Plants for Your Coastal Property?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let our experts design a resilient, beautiful landscape tailored to your site
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-green text-white px-8 py-4 rounded-lg text-lg font-medium hover:shadow-2xl hover:scale-105 transition-all duration-200"
            >
              Schedule a Consultation
            </Link>
            <Link
              to="/services/landscape-design"
              className="bg-white text-green-700 px-8 py-4 rounded-lg text-lg font-medium border-2 border-green-600 hover:bg-green-50 transition-all duration-200"
            >
              View Design Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
