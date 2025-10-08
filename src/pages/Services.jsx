import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Scissors, 
  Palette, 
  Sparkles, 
  Heart, 
  Clock, 
  DollarSign, 
  Star,
  Calendar,
  ChevronRight,
  Users,
  Award
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('cuts')

  const serviceCategories = {
    cuts: {
      title: "Haircuts & Styling",
      icon: Scissors,
      description: "Expert cuts tailored to your face shape and lifestyle",
      services: [
        {
          name: "Precision Cut & Style",
          description: "Professional haircut with wash, cut, and styling. Includes consultation to find your perfect look.",
          duration: "60 min",
          price: "$65",
          popular: true
        },
        {
          name: "Trim & Touch-up",
          description: "Maintain your current style with a precision trim and fresh styling.",
          duration: "30 min",
          price: "$35",
          popular: false
        },
        {
          name: "Layered Cut",
          description: "Add movement and dimension with expertly crafted layers that enhance your natural texture.",
          duration: "75 min",
          price: "$75",
          popular: false
        },
        {
          name: "Bob & Lob Styles",
          description: "Classic and modern bob cuts, from chin-length to long bobs, perfectly tailored to you.",
          duration: "90 min",
          price: "$80",
          popular: true
        },
        {
          name: "Pixie & Short Cuts",
          description: "Bold, chic short styles that make a statement while being easy to maintain.",
          duration: "60 min",
          price: "$70",
          popular: false
        }
      ]
    },
    color: {
      title: "Hair Coloring",
      icon: Palette,
      description: "From subtle highlights to bold transformations",
      services: [
        {
          name: "Full Color Service",
          description: "Complete color transformation with professional consultation and aftercare advice.",
          duration: "2-3 hours",
          price: "$120-180",
          popular: true
        },
        {
          name: "Highlights & Lowlights",
          description: "Add dimension and depth with strategically placed highlights and lowlights.",
          duration: "2-2.5 hours",
          price: "$140-200",
          popular: true
        },
        {
          name: "Balayage",
          description: "Hand-painted highlights for a natural, sun-kissed look that grows out beautifully.",
          duration: "2.5-3 hours",
          price: "$160-220",
          popular: true
        },
        {
          name: "Ombre & Gradient",
          description: "Seamless color transitions from dark to light for a modern, stylish appearance.",
          duration: "2.5-3 hours",
          price: "$150-210",
          popular: false
        },
        {
          name: "Color Correction",
          description: "Fix previous color mishaps and achieve your desired look with expert color correction.",
          duration: "3-4 hours",
          price: "$200-300",
          popular: false
        },
        {
          name: "Root Touch-up",
          description: "Maintain your color with professional root touch-up service.",
          duration: "60-90 min",
          price: "$60-80",
          popular: false
        }
      ]
    },
    special: {
      title: "Special Occasions",
      icon: Sparkles,
      description: "Stunning styles for weddings and special events",
      services: [
        {
          name: "Bridal Hair Styling",
          description: "Complete bridal hair service including trial run and wedding day styling.",
          duration: "Trial: 90 min, Wedding: 2 hours",
          price: "$200-300",
          popular: true
        },
        {
          name: "Formal Updo",
          description: "Elegant updos perfect for proms, galas, and special events.",
          duration: "90 min",
          price: "$85-120",
          popular: true
        },
        {
          name: "Special Event Styling",
          description: "Professional styling for parties, photoshoots, and important occasions.",
          duration: "60-90 min",
          price: "$75-100",
          popular: false
        },
        {
          name: "Bridal Party Package",
          description: "Group styling for bridesmaids and wedding party members.",
          duration: "45 min per person",
          price: "$65 per person",
          popular: false
        }
      ]
    },
    treatments: {
      title: "Hair Treatments",
      icon: Heart,
      description: "Nourishing treatments for healthy, beautiful hair",
      services: [
        {
          name: "Deep Conditioning Treatment",
          description: "Intensive moisture treatment to restore shine and softness to damaged hair.",
          duration: "45 min",
          price: "$45",
          popular: true
        },
        {
          name: "Keratin Treatment",
          description: "Smoothing treatment that reduces frizz and adds incredible shine for months.",
          duration: "2-3 hours",
          price: "$180-250",
          popular: true
        },
        {
          name: "Scalp Treatment",
          description: "Therapeutic scalp massage and treatment to promote healthy hair growth.",
          duration: "30 min",
          price: "$35",
          popular: false
        },
        {
          name: "Protein Treatment",
          description: "Strengthen weak, damaged hair with professional protein reconstruction.",
          duration: "60 min",
          price: "$55",
          popular: false
        },
        {
          name: "Glossing Service",
          description: "Add incredible shine and enhance your natural or colored hair.",
          duration: "45 min",
          price: "$40",
          popular: false
        }
      ]
    }
  }

  const addOns = [
    { name: "Blowout Styling", price: "$25", description: "Professional blow dry and styling" },
    { name: "Hair Mask", price: "$15", description: "Nourishing treatment add-on" },
    { name: "Scalp Massage", price: "$10", description: "Relaxing 10-minute scalp massage" },
    { name: "Eyebrow Trim", price: "$15", description: "Quick eyebrow shaping and trim" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Our <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover our comprehensive range of professional hair services designed to enhance your natural beauty 
            and boost your confidence. Every service includes a personalized consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Service
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                Ask About Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Service Categories Navigation */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {Object.entries(serviceCategories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all ${
                  activeCategory === key
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <category.icon className="h-5 w-5" />
                <span className="font-medium">{category.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Service Category */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              {(() => {
                const IconComponent = serviceCategories[activeCategory].icon;
                return <IconComponent className="h-12 w-12 text-pink-600 mr-4" />;
              })()}
              <h2 className="text-4xl font-bold text-gray-800">
                {serviceCategories[activeCategory].title}
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {serviceCategories[activeCategory].description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {serviceCategories[activeCategory].services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-semibold text-gray-800">{service.name}</h3>
                  {service.popular && (
                    <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Popular
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center text-gray-500">
                    <Clock className="h-5 w-5 mr-2" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center text-pink-600 font-semibold text-lg">
                    <DollarSign className="h-5 w-5 mr-1" />
                    <span>{service.price}</span>
                  </div>
                </div>
                
                <Link to="/booking">
                  <Button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    Book This Service
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-On Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Add-On Services</h2>
            <p className="text-xl text-gray-600">Enhance your experience with these additional services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{addon.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{addon.description}</p>
                <div className="text-pink-600 font-semibold text-lg">{addon.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Guarantee */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-3xl p-12">
            <Award className="h-16 w-16 text-pink-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Service Promise</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We're committed to your complete satisfaction. Every service includes a thorough consultation, 
              professional advice, and aftercare instructions. If you're not completely happy with your 
              service, we'll work with you to make it right.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Users className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Personalized Consultation</h3>
                <p className="text-sm text-gray-600">Every service starts with understanding your needs</p>
              </div>
              <div>
                <Star className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Quality Guarantee</h3>
                <p className="text-sm text-gray-600">We stand behind every service we provide</p>
              </div>
              <div>
                <Heart className="h-8 w-8 text-pink-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Aftercare Support</h3>
                <p className="text-sm text-gray-600">Ongoing advice to maintain your beautiful results</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Pricing Information</h2>
            <p className="text-xl text-gray-600">Transparent pricing with no hidden fees</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">What's Included</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Personal consultation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Professional products
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Styling and finishing
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Aftercare instructions
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Payment Options</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Cash and all major cards accepted
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Online booking with deposit option
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Gift certificates available
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                    Flexible payment plans for larger services
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Book Your Service?</h2>
          <p className="text-xl mb-8 opacity-90">
            Choose your perfect service and book your appointment online. We can't wait to help you look and feel amazing!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100">
                <Calendar className="mr-2 h-5 w-5" />
                Book Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600">
                Have Questions?
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services

