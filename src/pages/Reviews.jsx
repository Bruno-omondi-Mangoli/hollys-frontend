import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, Calendar, User, Heart, ThumbsUp, Filter, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Reviews = () => {
  const [filterRating, setFilterRating] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      date: "2024-02-10",
      service: "Balayage & Cut",
      review: "Holly is absolutely amazing! She transformed my hair completely and I've never felt more confident. Her attention to detail and artistic vision is incredible. The salon is beautiful and the whole experience was so relaxing. I'll definitely be back!",
      verified: true,
      helpful: 23,
      photos: true
    },
    {
      id: 2,
      name: "Emily Chen",
      rating: 5,
      date: "2024-02-08",
      service: "Wedding Hair Styling",
      review: "Holly did my wedding hair and it was absolutely perfect! She listened to exactly what I wanted and executed it flawlessly. She's so professional and made me feel so comfortable on my special day. All my bridesmaids were impressed too!",
      verified: true,
      helpful: 31,
      photos: true
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      rating: 5,
      date: "2024-02-05",
      service: "Hair Treatment & Style",
      review: "I've been going to Holly for over a year now and she never disappoints. My hair has never been healthier or looked better. She really knows what she's doing and always gives the best advice for maintaining my hair between appointments.",
      verified: true,
      helpful: 18,
      photos: false
    },
    {
      id: 4,
      name: "Jessica Kim",
      rating: 5,
      date: "2024-02-01",
      service: "Color Correction",
      review: "Holly saved my hair! I had a terrible color job done elsewhere and she fixed it beautifully. She was so patient and explained everything she was doing. The result is better than I ever imagined. She's a true artist!",
      verified: true,
      helpful: 27,
      photos: true
    },
    {
      id: 5,
      name: "Amanda Taylor",
      rating: 5,
      date: "2024-01-28",
      service: "Pixie Cut",
      review: "I was nervous about cutting off all my hair, but Holly made me feel so confident about the decision. The pixie cut she gave me is perfect for my face shape and lifestyle. I get compliments everywhere I go!",
      verified: true,
      helpful: 15,
      photos: true
    },
    {
      id: 6,
      name: "Lisa Brown",
      rating: 4,
      date: "2024-01-25",
      service: "Highlights",
      review: "Great experience overall! Holly is very skilled and the highlights look natural and beautiful. The only reason I'm giving 4 stars instead of 5 is that the appointment ran a bit longer than expected, but the results were worth it.",
      verified: true,
      helpful: 12,
      photos: false
    }
  ]

  const stats = {
    averageRating: 4.9,
    totalReviews: 127,
    fiveStars: 118,
    fourStars: 7,
    threeStars: 2,
    twoStars: 0,
    oneStars: 0
  }

  const filteredReviews = reviews.filter(review => {
    const matchesRating = filterRating === 'all' || review.rating.toString() === filterRating
    const matchesSearch = review.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         review.review.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesRating && matchesSearch
  })

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Client <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Reviews</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Read what our amazing clients have to say about their experience at Holly's Hairstyles. 
            Your satisfaction is our greatest achievement.
          </p>
          
          {/* Rating Overview */}
          <div className="bg-white rounded-2xl p-8 max-w-2xl mx-auto shadow-lg mb-8">
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-gray-800 mb-2">{stats.averageRating}</div>
              <div className="flex justify-center mb-2">
                {renderStars(5)}
              </div>
              <p className="text-gray-600">Based on {stats.totalReviews} reviews</p>
            </div>
            
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(rating => {
                const count = stats[`${['', '', '', 'one', 'two', 'three', 'four', 'five'][rating]}Stars`] || 0
                const percentage = (count / stats.totalReviews) * 100
                
                return (
                  <div key={rating} className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-600 w-8">{rating}</span>
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-pink-600 to-purple-600 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <Link to="/booking">
            <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
              <Calendar className="mr-2 h-5 w-5" />
              Book Your Appointment
            </Button>
          </Link>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Rating Filters */}
            <div className="flex flex-wrap gap-2">
              {['all', '5', '4', '3', '2', '1'].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setFilterRating(rating)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${
                    filterRating === rating
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {rating === 'all' ? (
                    <span className="font-medium">All Reviews</span>
                  ) : (
                    <>
                      <span className="font-medium">{rating}</span>
                      <Star className="h-4 w-4" />
                    </>
                  )}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent w-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">What Our Clients Say</h2>
            <p className="text-gray-600">
              {filteredReviews.length} review{filteredReviews.length !== 1 ? 's' : ''} found
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredReviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{review.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{review.name}</h3>
                      <p className="text-sm text-gray-500">{review.service}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(review.date).toLocaleDateString()}
                  </span>
                  {review.photos && (
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                      Photos
                    </span>
                  )}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6">{review.review}</p>

                <div className="flex items-center justify-between">
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-600 transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm">Helpful ({review.helpful})</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-pink-600 transition-colors">
                    <Heart className="h-4 w-4" />
                    <span className="text-sm">Like</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-pink-600 text-pink-600 hover:bg-pink-50">
              Load More Reviews
            </Button>
          </div>
        </div>
      </section>

      {/* Write Review CTA */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Share Your Experience</h2>
          <p className="text-xl mb-8 opacity-90">
            Had a great experience with us? We'd love to hear about it! Your review helps other clients 
            discover the quality service we provide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-pink-600 hover:bg-gray-100">
              <Star className="mr-2 h-5 w-5" />
              Write a Review
            </Button>
            <Link to="/booking">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-pink-600">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Visit
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Reviews

