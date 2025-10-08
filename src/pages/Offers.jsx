import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Gift, 
  Calendar, 
  Star, 
  Clock, 
  Users, 
  Heart,
  Sparkles,
  Tag,
  Mail,
  Phone,
  Copy,
  Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Offers = () => {
  const [copiedCode, setCopiedCode] = useState(null)
  const [emailSignup, setEmailSignup] = useState('')

  const copyPromoCode = (code) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const currentOffers = [
    {
      id: 1,
      title: "New Client Special",
      description: "First-time clients save 20% on any service over $75",
      discount: "20% OFF",
      code: "WELCOME20",
      validUntil: "2024-03-31",
      terms: "Valid for new clients only. Cannot be combined with other offers.",
      featured: true,
      category: "new-client"
    },
    {
      id: 2,
      title: "Spring Color Refresh",
      description: "Get ready for spring with 15% off all color services",
      discount: "15% OFF",
      code: "SPRING15",
      validUntil: "2024-04-30",
      terms: "Valid on color services only. Includes highlights, balayage, and full color.",
      featured: true,
      category: "seasonal"
    },
    {
      id: 3,
      title: "Refer a Friend",
      description: "You and your friend both get $25 off your next service",
      discount: "$25 OFF",
      code: "FRIEND25",
      validUntil: "Ongoing",
      terms: "Both clients must be new to receive discount. No limit on referrals.",
      featured: false,
      category: "referral"
    },
    {
      id: 4,
      title: "Bridal Package Deal",
      description: "Book your bridal trial and wedding day styling together and save",
      discount: "$50 OFF",
      code: "BRIDAL50",
      validUntil: "2024-12-31",
      terms: "Must book both trial and wedding day service. Valid for 2024 weddings.",
      featured: false,
      category: "bridal"
    }
  ]

  const loyaltyProgram = {
    title: "Beauty Rewards Program",
    description: "Earn points with every visit and unlock exclusive rewards",
    benefits: [
      { points: 100, reward: "$10 off your next service" },
      { points: 250, reward: "Complimentary deep conditioning treatment" },
      { points: 500, reward: "$50 off any color service" },
      { points: 1000, reward: "Free cut and style service" }
    ],
    howItWorks: [
      "Earn 1 point for every $1 spent",
      "Get 50 bonus points on your birthday",
      "Double points on your first visit each month",
      "Points never expire"
    ]
  }

  const seasonalPromotions = [
    {
      season: "Spring",
      title: "Spring Renewal Package",
      description: "Refresh your look with our spring special package",
      includes: ["Cut & Style", "Deep Conditioning", "Scalp Treatment"],
      originalPrice: 145,
      salePrice: 99,
      savings: 46
    },
    {
      season: "Summer",
      title: "Sun-Ready Hair Package",
      description: "Protect and style your hair for summer adventures",
      includes: ["UV Protection Treatment", "Beach Wave Styling", "Hair Mask"],
      originalPrice: 120,
      salePrice: 85,
      savings: 35
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Special <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Offers</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover amazing deals and exclusive promotions designed to help you look and feel your best 
            while saving money. Limited time offers you won't want to miss!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                <Calendar className="mr-2 h-5 w-5" />
                Book with Promo Code
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
              <Mail className="mr-2 h-5 w-5" />
              Get Exclusive Offers
            </Button>
          </div>
        </div>
      </section>

      {/* Current Offers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Current Promotions</h2>
            <p className="text-lg text-gray-600">Limited time offers available now</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {currentOffers.map((offer) => (
              <div key={offer.id} className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${
                offer.featured ? 'bg-gradient-to-br from-pink-500 to-purple-600 text-white' : 'bg-white border border-gray-200'
              }`}>
                {offer.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                      FEATURED
                    </span>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className={`text-2xl font-bold mb-2 ${offer.featured ? 'text-white' : 'text-gray-800'}`}>
                        {offer.title}
                      </h3>
                      <p className={`text-lg ${offer.featured ? 'text-pink-100' : 'text-gray-600'}`}>
                        {offer.description}
                      </p>
                    </div>
                    <div className={`text-right ${offer.featured ? 'text-white' : 'text-pink-600'}`}>
                      <div className="text-3xl font-bold">{offer.discount}</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className={`flex items-center justify-between p-4 rounded-lg ${
                      offer.featured ? 'bg-white/20' : 'bg-gray-50'
                    }`}>
                      <div>
                        <span className={`text-sm font-medium ${offer.featured ? 'text-pink-100' : 'text-gray-600'}`}>
                          Promo Code:
                        </span>
                        <span className={`ml-2 font-bold text-lg ${offer.featured ? 'text-white' : 'text-gray-800'}`}>
                          {offer.code}
                        </span>
                      </div>
                      <button
                        onClick={() => copyPromoCode(offer.code)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                          offer.featured 
                            ? 'bg-white/20 hover:bg-white/30 text-white' 
                            : 'bg-pink-100 hover:bg-pink-200 text-pink-600'
                        }`}
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span className="text-sm font-medium">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span className="text-sm font-medium">Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className={`text-sm ${offer.featured ? 'text-pink-100' : 'text-gray-600'}`}>
                      <p className="mb-2">
                        <Clock className="inline h-4 w-4 mr-1" />
                        Valid until: {offer.validUntil}
                      </p>
                      <p>{offer.terms}</p>
                    </div>

                    <Link to="/booking">
                      <Button 
                        className={`w-full ${
                          offer.featured 
                            ? 'bg-white text-pink-600 hover:bg-gray-100' 
                            : 'bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white'
                        }`}
                      >
                        Book Now with This Offer
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loyalty Program */}
      <section className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Star className="h-12 w-12 text-pink-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{loyaltyProgram.title}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{loyaltyProgram.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Rewards Tiers */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Reward Tiers</h3>
              <div className="space-y-4">
                {loyaltyProgram.benefits.map((benefit, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-md flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                        {benefit.points}
                      </div>
                      <span className="text-gray-800 font-medium">{benefit.reward}</span>
                    </div>
                    <Gift className="h-6 w-6 text-pink-600" />
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-6">How It Works</h3>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <ul className="space-y-4">
                  {loyaltyProgram.howItWorks.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <div className="bg-pink-100 text-pink-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    <Users className="mr-2 h-5 w-5" />
                    Join Rewards Program
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Packages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Seasonal Packages</h2>
            <p className="text-lg text-gray-600">Special bundled services for every season</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {seasonalPromotions.map((promo, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  <Sparkles className="h-6 w-6 text-pink-600 mr-3" />
                  <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium">
                    {promo.season} Special
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{promo.title}</h3>
                <p className="text-gray-600 mb-6">{promo.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Package Includes:</h4>
                  <ul className="space-y-2">
                    {promo.includes.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <Heart className="h-4 w-4 text-pink-600 mr-2" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-2xl font-bold text-gray-800">${promo.salePrice}</span>
                    <span className="text-lg text-gray-500 line-through ml-2">${promo.originalPrice}</span>
                  </div>
                  <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                    Save ${promo.savings}
                  </div>
                </div>
                
                <Link to="/booking">
                  <Button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    Book This Package
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="h-12 w-12 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Never Miss a Deal</h2>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter and be the first to know about exclusive offers, 
            seasonal promotions, and special events.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex gap-4 mb-6">
              <input
                type="email"
                placeholder="Enter your email address"
                value={emailSignup}
                onChange={(e) => setEmailSignup(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button className="bg-white text-pink-600 hover:bg-gray-100 px-6">
                Subscribe
              </Button>
            </div>
            <p className="text-sm opacity-75">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>

      {/* Contact for Custom Packages */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Tag className="h-12 w-12 text-pink-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Looking for Something Specific?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Planning a special event or need a custom package? We'd love to create something special just for you. 
            Contact us to discuss your needs and get a personalized quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+15551234567" className="inline-flex">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                <Phone className="mr-2 h-5 w-5" />
                Call for Custom Quote
              </Button>
            </a>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                <Mail className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Offers

