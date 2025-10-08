import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-pink-600 to-purple-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Beautiful with Holly</h3>
          <p className="text-pink-100 mb-6 max-w-2xl mx-auto">
            Get exclusive beauty tips, special offers, and be the first to know about new services and seasonal promotions.
          </p>
          <form 
            name="newsletter" 
            method="POST" 
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              const email = formData.get('email');
              if (email) {
                alert('Thank you for subscribing! We\'ll keep you updated with our latest beauty tips and offers.');
                e.target.reset();
              }
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <input type="hidden" name="bot-field" />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <Button type="submit" className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white p-2 rounded-full">
                  <span className="text-lg font-bold">H</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Holly's Hairstyles</h3>
                  <p className="text-gray-400 text-sm">Professional Beauty Services</p>
                </div>
              </div>
              <p className="text-gray-400">
                Transform your look with our expert hair styling, coloring, and beauty services. 
                Experience the difference of professional care and personalized attention.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Holly</Link></li>
                <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Our Services</Link></li>
                <li><Link to="/gallery" className="text-gray-400 hover:text-white transition-colors">Portfolio</Link></li>
                <li><Link to="/booking" className="text-gray-400 hover:text-white transition-colors">Book Appointment</Link></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">Beauty Blog</Link></li>
                <li><Link to="/reviews" className="text-gray-400 hover:text-white transition-colors">Client Reviews</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400">Haircuts & Styling</span></li>
                <li><span className="text-gray-400">Hair Coloring</span></li>
                <li><span className="text-gray-400">Special Occasions</span></li>
                <li><span className="text-gray-400">Hair Treatments</span></li>
                <li><span className="text-gray-400">Consultations</span></li>
                <li><Link to="/offers" className="text-pink-400 hover:text-pink-300 transition-colors">Special Offers</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-pink-400" />
                  <span className="text-gray-400">123 Beauty Street<br />Style City, SC 12345</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-pink-400" />
                  <span className="text-gray-400">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-pink-400" />
                  <span className="text-gray-400">hello@hollyshairstyles.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-pink-400 mt-1" />
                  <div className="text-gray-400">
                    <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 9:00 AM - 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-1 text-gray-400 text-sm">
              <span>© 2025 Holly's Hairstyles. Made with</span>
              <Heart className="h-4 w-4 text-pink-400" />
              <span>for beautiful hair.</span>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/policies" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/policies" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

