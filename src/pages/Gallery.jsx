import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Filter, 
  Search, 
  Heart, 
  Share2, 
  Calendar, 
  Star,
  ChevronLeft,
  ChevronRight,
  X,
  Instagram,
  Camera
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', name: 'All Work', count: 48 },
    { id: 'cuts', name: 'Haircuts', count: 15 },
    { id: 'color', name: 'Color Work', count: 18 },
    { id: 'bridal', name: 'Bridal', count: 8 },
    { id: 'special', name: 'Special Events', count: 7 }
  ]

  // Mock gallery data - in a real app, this would come from a database
  const galleryItems = [
    {
      id: 1,
      title: "Balayage Transformation",
      category: "color",
      description: "Beautiful balayage highlights creating natural dimension",
      beforeAfter: true,
      featured: true,
      tags: ["balayage", "highlights", "blonde", "transformation"],
      client: "Sarah M.",
      date: "2024-01-15"
    },
    {
      id: 2,
      title: "Bridal Updo Elegance",
      category: "bridal",
      description: "Romantic updo for a perfect wedding day",
      beforeAfter: false,
      featured: true,
      tags: ["bridal", "updo", "wedding", "elegant"],
      client: "Emily R.",
      date: "2024-01-20"
    },
    {
      id: 3,
      title: "Modern Bob Cut",
      category: "cuts",
      description: "Chic bob cut with subtle layers",
      beforeAfter: true,
      featured: false,
      tags: ["bob", "cut", "modern", "layers"],
      client: "Maria L.",
      date: "2024-01-25"
    },
    {
      id: 4,
      title: "Ombre Color Blend",
      category: "color",
      description: "Seamless ombre from dark to light",
      beforeAfter: true,
      featured: false,
      tags: ["ombre", "color", "gradient", "brunette"],
      client: "Jessica K.",
      date: "2024-02-01"
    },
    {
      id: 5,
      title: "Pixie Cut Transformation",
      category: "cuts",
      description: "Bold pixie cut for a fresh new look",
      beforeAfter: true,
      featured: true,
      tags: ["pixie", "short", "bold", "transformation"],
      client: "Amanda T.",
      date: "2024-02-05"
    },
    {
      id: 6,
      title: "Prom Night Glamour",
      category: "special",
      description: "Glamorous styling for prom night",
      beforeAfter: false,
      featured: false,
      tags: ["prom", "glamour", "curls", "special"],
      client: "Taylor S.",
      date: "2024-02-10"
    }
  ]

  const filteredItems = galleryItems.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesFilter && matchesSearch
  })

  const openLightbox = (item) => {
    setSelectedImage(item)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id)
    const nextIndex = (currentIndex + 1) % filteredItems.length
    setSelectedImage(filteredItems[nextIndex])
  }

  const prevImage = () => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedImage.id)
    const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length
    setSelectedImage(filteredItems[prevIndex])
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Our <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover the transformations that have made our clients feel beautiful and confident. 
            Each image tells a story of artistry, skill, and the joy of looking your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Transformation
              </Button>
            </Link>
            <a href="#" className="inline-flex">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                <Instagram className="mr-2 h-5 w-5" />
                Follow on Instagram
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Category Filters */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    activeFilter === category.id
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="font-medium">{category.name}</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    activeFilter === category.id ? 'bg-white/20' : 'bg-gray-200'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search styles, colors, or techniques..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No images found</h3>
              <p className="text-gray-500">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                  onClick={() => openLightbox(item)}
                >
                  {/* Image Placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Camera className="h-12 w-12 text-pink-600 mx-auto mb-2" />
                        <p className="text-sm text-gray-600 font-medium">{item.title}</p>
                      </div>
                    </div>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white/90 rounded-full p-3">
                          <Search className="h-6 w-6 text-gray-800" />
                        </div>
                      </div>
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {item.featured && (
                        <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Featured
                        </span>
                      )}
                      {item.beforeAfter && (
                        <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          Before/After
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="bg-white/90 rounded-full p-2 hover:bg-white transition-colors">
                        <Heart className="h-4 w-4 text-gray-700" />
                      </button>
                      <button className="bg-white/90 rounded-full p-2 hover:bg-white transition-colors">
                        <Share2 className="h-4 w-4 text-gray-700" />
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                    
                    <div className="flex justify-between items-center text-xs text-gray-500">
                      <span>Client: {item.client}</span>
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {item.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <X className="h-8 w-8" />
            </button>

            {/* Navigation */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 transition-colors"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Image */}
            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="h-16 w-16 text-pink-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">{selectedImage.title}</h3>
                  <p className="text-gray-600">{selectedImage.description}</p>
                </div>
              </div>
              
              {/* Image Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{selectedImage.title}</h3>
                    <p className="text-gray-600 mb-3">{selectedImage.description}</p>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <span>Client: {selectedImage.client}</span>
                      <span>Date: {new Date(selectedImage.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Heart className="h-4 w-4 mr-2" />
                      Like
                    </Button>
                    <Button size="sm" variant="outline">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedImage.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Instagram CTA */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Instagram className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">See More on Instagram</h2>
          <p className="text-xl mb-8 opacity-90">
            Follow us for daily inspiration, behind-the-scenes content, and the latest hair trends. 
            Tag us in your photos for a chance to be featured!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100">
              <Instagram className="mr-2 h-5 w-5" />
              @hollyshairstyles
            </Button>
            <Link to="/booking">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Session
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery

