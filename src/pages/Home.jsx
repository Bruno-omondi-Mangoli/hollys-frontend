import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Star, 
  Calendar, 
  Scissors, 
  Palette, 
  Sparkles, 
  Users, 
  Award, 
  Clock,
  ChevronRight,
  Play,
  Instagram,
  Heart,
  MessageCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "Holly transformed my hair completely! I've never felt more confident. Her attention to detail and artistic vision is incredible.",
      rating: 5,
      service: "Hair Coloring & Cut"
    },
    {
      name: "Emily Chen",
      text: "The best hair stylist in the city! Holly listens to what you want and delivers beyond expectations. Highly recommended!",
      rating: 5,
      service: "Wedding Styling"
    },
    {
      name: "Maria Rodriguez",
      text: "Professional, friendly, and incredibly talented. Holly's salon is my go-to place for all my hair needs.",
      rating: 5,
      service: "Hair Treatment"
    }
  ]

  const services = [
    {
      icon: Scissors,
      title: "Precision Cuts",
      description: "Expert haircuts tailored to your face shape and lifestyle",
      price: "Starting at $65"
    },
    {
      icon: Palette,
      title: "Color Artistry",
      description: "From subtle highlights to bold transformations",
      price: "Starting at $120"
    },
    {
      icon: Sparkles,
      title: "Special Events",
      description: "Stunning styles for weddings and special occasions",
      price: "Starting at $150"
    },
    {
      icon: Heart,
      title: "Hair Treatments",
      description: "Nourishing treatments for healthy, beautiful hair",
      price: "Starting at $80"
    }
  ]

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "4.9", label: "Average Rating" },
    { number: "100%", label: "Satisfaction Rate" }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Transform Your Look
              </span>
              <br />
              <span className="text-gray-800">with Holly</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Experience professional hair styling that brings out your natural beauty. 
              From precision cuts to stunning color transformations, discover your perfect look.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/booking">
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-lg px-8 py-4">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Your Appointment
                </Button>
              </Link>
              <Link to="/gallery">
                <Button size="lg" variant="outline" className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 text-lg px-8 py-4">
                  <Play className="mr-2 h-5 w-5" />
                  View Our Work
                </Button>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gray-800">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Signature Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our range of professional hair services designed to enhance your natural beauty and boost your confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-pink-200">
                <div className="bg-gradient-to-r from-pink-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-pink-600 font-semibold">{service.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                View All Services
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Meet Holly</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over 5 years of experience in the beauty industry, Holly brings passion, 
                creativity, and technical expertise to every appointment. Trained in the latest 
                techniques and trends, she's dedicated to helping you discover your perfect look.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <Award className="h-6 w-6 text-pink-600" />
                <span className="text-gray-700">Certified Professional Stylist</span>
              </div>
              <div className="flex items-center space-x-4 mb-8">
                <Users className="h-6 w-6 text-pink-600" />
                <span className="text-gray-700">500+ Satisfied Clients</span>
              </div>
              <Link to="/about">
                <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                  Learn More About Holly
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-pink-200 to-purple-200 rounded-2xl p-8 text-center">
                <div className="w-32 h-32 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">H</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Holly Martinez</h3>
                <p className="text-gray-600">Professional Hair Stylist</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">Real stories from real people who love their new look</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 md:p-12 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl text-gray-800 mb-6 leading-relaxed">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              <div className="text-gray-600">
                <p className="font-semibold text-lg">{testimonials[currentTestimonial].name}</p>
                <p className="text-sm">{testimonials[currentTestimonial].service}</p>
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-pink-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to="/reviews">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                Read More Reviews
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Feed Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Follow Our Journey</h2>
            <p className="text-xl text-gray-600 mb-6">See our latest work and beauty inspiration on Instagram</p>
            <div className="flex items-center justify-center space-x-2 text-pink-600">
              <Instagram className="h-6 w-6" />
              <span className="font-semibold">@hollyshairstyles</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div key={item} className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg flex items-center justify-center group hover:scale-105 transition-transform cursor-pointer">
                <div className="text-center">
                  <Instagram className="h-8 w-8 text-pink-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Beautiful Hair #{item}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
              <Instagram className="mr-2 h-5 w-5" />
              Follow Us on Instagram
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready for Your Transformation?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90">
            Book your appointment today and discover the confidence that comes with beautiful, professionally styled hair.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100 text-lg px-8 py-4">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600 text-lg px-8 py-4">
                <MessageCircle className="mr-2 h-5 w-5" />
                Ask a Question
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

