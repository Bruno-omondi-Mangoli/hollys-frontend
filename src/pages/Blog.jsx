import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Calendar, 
  User, 
  Tag, 
  Clock, 
  ChevronRight,
  Heart,
  Share2,
  BookOpen,
  TrendingUp,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Posts', count: 24 },
    { id: 'hair-care', name: 'Hair Care', count: 8 },
    { id: 'styling-tips', name: 'Styling Tips', count: 6 },
    { id: 'trends', name: 'Trends', count: 5 },
    { id: 'tutorials', name: 'Tutorials', count: 3 },
    { id: 'product-reviews', name: 'Product Reviews', count: 2 }
  ]

  const featuredPost = {
    id: 1,
    title: "10 Essential Hair Care Tips for Healthy, Beautiful Hair",
    excerpt: "Discover the professional secrets to maintaining gorgeous, healthy hair at home. From proper washing techniques to the best products for your hair type.",
    author: "Holly Martinez",
    date: "2024-02-15",
    readTime: "5 min read",
    category: "hair-care",
    featured: true,
    likes: 127,
    comments: 23,
    tags: ["hair care", "tips", "healthy hair", "routine"]
  }

  const blogPosts = [
    {
      id: 2,
      title: "Spring Hair Color Trends 2024: What's Hot This Season",
      excerpt: "From soft pastels to bold brights, explore the hair color trends that are dominating this spring season.",
      author: "Holly Martinez",
      date: "2024-02-10",
      readTime: "4 min read",
      category: "trends",
      featured: false,
      likes: 89,
      comments: 15,
      tags: ["color trends", "spring", "2024", "highlights"]
    },
    {
      id: 3,
      title: "How to Style Your Hair for Different Face Shapes",
      excerpt: "Learn which hairstyles complement your unique face shape and enhance your natural features.",
      author: "Holly Martinez",
      date: "2024-02-05",
      readTime: "6 min read",
      category: "styling-tips",
      featured: false,
      likes: 156,
      comments: 31,
      tags: ["face shapes", "styling", "haircuts", "tips"]
    },
    {
      id: 4,
      title: "The Ultimate Guide to Balayage: Everything You Need to Know",
      excerpt: "Comprehensive guide to balayage highlighting technique, maintenance, and what to expect during your appointment.",
      author: "Holly Martinez",
      date: "2024-01-30",
      readTime: "8 min read",
      category: "tutorials",
      featured: false,
      likes: 203,
      comments: 45,
      tags: ["balayage", "highlights", "color", "technique"]
    },
    {
      id: 5,
      title: "Protecting Your Hair from Heat Damage: A Professional's Guide",
      excerpt: "Essential tips and product recommendations to keep your hair healthy while using heat styling tools.",
      author: "Holly Martinez",
      date: "2024-01-25",
      readTime: "5 min read",
      category: "hair-care",
      featured: false,
      likes: 134,
      comments: 28,
      tags: ["heat protection", "styling tools", "hair health", "products"]
    },
    {
      id: 6,
      title: "Wedding Hair Inspiration: Timeless Styles for Your Special Day",
      excerpt: "Beautiful bridal hairstyle ideas that will make you feel stunning on your wedding day.",
      author: "Holly Martinez",
      date: "2024-01-20",
      readTime: "7 min read",
      category: "styling-tips",
      featured: false,
      likes: 178,
      comments: 52,
      tags: ["bridal", "wedding", "updos", "special occasion"]
    }
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const popularTags = [
    'hair care', 'styling tips', 'color trends', 'balayage', 'bridal hair', 
    'healthy hair', 'heat protection', 'face shapes', 'tutorials', 'products'
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Beauty <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover professional hair care tips, styling tutorials, and the latest beauty trends. 
            Your guide to gorgeous, healthy hair starts here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                <Calendar className="mr-2 h-5 w-5" />
                Book Consultation
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
              <BookOpen className="mr-2 h-5 w-5" />
              Subscribe to Blog
            </Button>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="font-medium">{category.name}</span>
                  <span className={`text-sm px-2 py-1 rounded-full ${
                    selectedCategory === category.id ? 'bg-white/20' : 'bg-gray-200'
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
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="h-5 w-5 text-yellow-500" />
              <span className="text-sm font-medium text-gray-600">Featured Article</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl overflow-hidden shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {categories.find(cat => cat.id === featuredPost.category)?.name}
                  </span>
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>

                <h2 className="text-3xl font-bold text-gray-800 mb-4">{featuredPost.title}</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">{featuredPost.excerpt}</p>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">H</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{featuredPost.author}</p>
                      <p className="text-sm text-gray-500">Professional Hair Stylist</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {featuredPost.likes}
                    </span>
                    <span className="flex items-center">
                      <Share2 className="h-4 w-4 mr-1" />
                      {featuredPost.comments}
                    </span>
                  </div>
                </div>

                <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                  Read Full Article
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center p-8">
                <div className="text-center">
                  <BookOpen className="h-16 w-16 text-pink-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Featured Article</h3>
                  <p className="text-gray-600">Professional hair care insights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Latest Articles</h2>
                <p className="text-gray-600">
                  {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
                </p>
              </div>

              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="md:col-span-1">
                        <div className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 flex items-center justify-center">
                          <div className="text-center">
                            <BookOpen className="h-12 w-12 text-pink-600 mx-auto mb-2" />
                            <p className="text-sm text-gray-600 font-medium">Article #{post.id}</p>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-2 p-6">
                        <div className="flex items-center space-x-4 mb-3">
                          <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-sm font-medium">
                            {categories.find(cat => cat.id === post.category)?.name}
                          </span>
                          <div className="flex items-center text-sm text-gray-500 space-x-3">
                            <span className="flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              {new Date(post.date).toLocaleDateString()}
                            </span>
                            <span className="flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              {post.readTime}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-xl font-semibold text-gray-800 mb-3 hover:text-pink-600 transition-colors cursor-pointer">
                          {post.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-semibold">H</span>
                            </div>
                            <span className="text-sm font-medium text-gray-700">{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Heart className="h-4 w-4 mr-1" />
                              {post.likes}
                            </span>
                            <span className="flex items-center">
                              <Share2 className="h-4 w-4 mr-1" />
                              {post.comments}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4">
                          {post.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-12">
                <Button variant="outline" size="lg" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                  Load More Articles
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Newsletter Signup */}
                <div className="bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-2xl p-6">
                  <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
                  <p className="mb-4 opacity-90">Get the latest beauty tips and hair care advice delivered to your inbox.</p>
                  <div className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                    <Button className="w-full bg-white text-pink-600 hover:bg-gray-100">
                      Subscribe Now
                    </Button>
                  </div>
                </div>

                {/* Popular Tags */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Popular Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag, index) => (
                      <button
                        key={index}
                        className="bg-gray-100 hover:bg-pink-100 hover:text-pink-600 text-gray-600 px-3 py-1 rounded-full text-sm transition-colors"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Posts</h3>
                  <div className="space-y-4">
                    {blogPosts.slice(0, 3).map((post) => (
                      <div key={post.id} className="flex space-x-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          <BookOpen className="h-6 w-6 text-pink-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 text-sm leading-tight mb-1 hover:text-pink-600 transition-colors cursor-pointer">
                            {post.title}
                          </h4>
                          <p className="text-xs text-gray-500">{new Date(post.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Ready for a Change?</h3>
                  <p className="text-gray-600 mb-4">Book a consultation and let's create your perfect look together.</p>
                  <Link to="/booking">
                    <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                      Book Now
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blog

