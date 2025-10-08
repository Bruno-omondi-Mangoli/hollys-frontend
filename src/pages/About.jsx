import { useState } from 'react'
import { 
  Award, 
  Users, 
  Clock, 
  Heart, 
  Star, 
  Scissors, 
  Palette, 
  Sparkles,
  Calendar,
  ChevronRight,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

const About = () => {
  const achievements = [
    {
      icon: Award,
      title: "Certified Professional",
      description: "Licensed cosmetologist with advanced certifications in color theory and cutting techniques"
    },
    {
      icon: Users,
      title: "500+ Happy Clients",
      description: "Building lasting relationships through exceptional service and stunning results"
    },
    {
      icon: Clock,
      title: "5+ Years Experience",
      description: "Continuously learning and perfecting the art of hair styling and beauty"
    },
    {
      icon: Heart,
      title: "Passion for Beauty",
      description: "Dedicated to helping every client feel confident and beautiful"
    }
  ]

  const specialties = [
    {
      icon: Scissors,
      title: "Precision Cutting",
      skills: ["Layered cuts", "Bob styles", "Pixie cuts", "Long layers", "Face-framing cuts"]
    },
    {
      icon: Palette,
      title: "Color Expertise",
      skills: ["Balayage", "Highlights", "Ombre", "Color correction", "Fashion colors"]
    },
    {
      icon: Sparkles,
      title: "Special Styling",
      skills: ["Wedding hair", "Updos", "Formal styles", "Braiding", "Texture work"]
    }
  ]

  const timeline = [
    {
      year: "2019",
      title: "Started Journey",
      description: "Graduated from Beauty Academy with honors and began apprenticeship"
    },
    {
      year: "2020",
      title: "First Salon Position",
      description: "Joined established salon team and built initial client base"
    },
    {
      year: "2021",
      title: "Advanced Training",
      description: "Completed advanced color theory and cutting technique certifications"
    },
    {
      year: "2022",
      title: "Specialization Focus",
      description: "Developed expertise in bridal styling and special occasion hair"
    },
    {
      year: "2023",
      title: "Independent Practice",
      description: "Launched Holly's Hairstyles with focus on personalized service"
    },
    {
      year: "2024",
      title: "Continued Growth",
      description: "Expanded services and built reputation as premier local stylist"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-800 mb-6">
                Meet <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Holly</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Passionate hair stylist dedicated to bringing out your natural beauty through expert 
                techniques, personalized service, and a genuine love for the art of hair styling.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking">
                  <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    Book with Holly
                  </Button>
                </Link>
                <Link to="/gallery">
                  <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                    View Portfolio
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-r from-pink-200 to-purple-200 rounded-3xl p-8 text-center">
                <div className="w-48 h-48 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">H</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Holly Martinez</h3>
                <p className="text-gray-600 mb-4">Professional Hair Stylist & Color Specialist</p>
                <div className="flex justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">My Story</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-600 to-purple-600 mx-auto mb-8"></div>
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
            <p className="text-xl mb-8">
              My journey into the world of hair styling began with a simple belief: everyone deserves to feel 
              beautiful and confident. What started as a passion for helping friends with their hair has evolved 
              into a fulfilling career dedicated to transforming not just hair, but how people feel about themselves.
            </p>
            
            <p className="mb-8">
              After graduating from Beauty Academy with honors, I knew I wanted to do more than just cut and style hair. 
              I wanted to create experiences that would make people feel special, understood, and truly cared for. 
              Every client who sits in my chair is unique, with their own story, lifestyle, and vision of beauty.
            </p>
            
            <p className="mb-8">
              Over the years, I've had the privilege of working with hundreds of clients, each teaching me something 
              new about the art of hair styling. From nervous brides preparing for their special day to busy 
              professionals seeking a fresh new look, I've learned that great hair styling is about so much more 
              than technique—it's about listening, understanding, and creating something beautiful together.
            </p>
            
            <p className="mb-8">
              I believe in continuous learning and staying current with the latest trends and techniques. 
              Whether it's mastering a new coloring method or perfecting a cutting technique, I'm always 
              striving to provide the best possible service to my clients. Your hair is my canvas, and 
              together we'll create something amazing.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Holly</h2>
            <p className="text-xl text-gray-600">Experience the difference of working with a dedicated professional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-r from-pink-100 to-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <achievement.icon className="h-8 w-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Areas of Expertise</h2>
            <p className="text-xl text-gray-600">Specialized skills developed through years of practice and training</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {specialties.map((specialty, index) => (
              <div key={index} className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8">
                <div className="bg-gradient-to-r from-pink-600 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <specialty.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">{specialty.title}</h3>
                <ul className="space-y-3">
                  {specialty.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-pink-600 rounded-full mr-3"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Professional Journey</h2>
            <p className="text-xl text-gray-600">The path that led to Holly's Hairstyles</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-600 to-purple-600 rounded-full"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="text-pink-600 font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="relative z-10 w-6 h-6 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8">My Philosophy</h2>
          <blockquote className="text-2xl leading-relaxed mb-8 italic">
            "Beautiful hair isn't just about the latest trends or perfect technique—it's about understanding 
            each person's unique style, lifestyle, and personality. When you feel confident in your hair, 
            it shows in everything you do."
          </blockquote>
          <div className="text-xl opacity-90">
            - Holly Martinez
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Ready to Work Together?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's create your perfect look together. Book a consultation and discover what makes you feel most beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking">
              <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                Book Your Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-pink-600 text-pink-600 hover:bg-pink-50">
                Ask a Question
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

