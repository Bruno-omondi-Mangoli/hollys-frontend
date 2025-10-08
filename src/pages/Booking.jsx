import { useState } from 'react'
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  CreditCard, 
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Scissors,
  Palette,
  Sparkles,
  Heart,
  Info,
  DollarSign
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const Booking = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: '',
    isNewClient: true,
    depositRequired: false
  })

  const services = [
    {
      id: 'precision-cut',
      name: 'Precision Cut & Style',
      icon: Scissors,
      duration: 60,
      price: 65,
      description: 'Professional haircut with wash, cut, and styling',
      category: 'cuts'
    },
    {
      id: 'full-color',
      name: 'Full Color Service',
      icon: Palette,
      duration: 180,
      price: 150,
      description: 'Complete color transformation with consultation',
      category: 'color'
    },
    {
      id: 'balayage',
      name: 'Balayage Highlights',
      icon: Palette,
      duration: 180,
      price: 190,
      description: 'Hand-painted highlights for natural dimension',
      category: 'color'
    },
    {
      id: 'bridal-styling',
      name: 'Bridal Hair Styling',
      icon: Sparkles,
      duration: 120,
      price: 250,
      description: 'Complete bridal hair service including trial',
      category: 'bridal'
    },
    {
      id: 'deep-treatment',
      name: 'Deep Conditioning Treatment',
      icon: Heart,
      duration: 45,
      price: 45,
      description: 'Intensive moisture treatment for healthy hair',
      category: 'treatments'
    }
  ]

  // Generate available time slots
  const generateTimeSlots = () => {
    const slots = []
    const startHour = 9
    const endHour = 18
    
    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        slots.push(time)
      }
    }
    return slots
  }

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const today = new Date()
    
    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate)
      date.setDate(startDate.getDate() + i)
      
      const isCurrentMonth = date.getMonth() === month
      const isPast = date < today
      const isToday = date.toDateString() === today.toDateString()
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString()
      
      days.push({
        date,
        day: date.getDate(),
        isCurrentMonth,
        isPast,
        isToday,
        isSelected,
        isAvailable: isCurrentMonth && !isPast
      })
    }
    
    return days
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const selectService = (service) => {
    setSelectedService(service)
    nextStep()
  }

  const selectDate = (day) => {
    if (day.isAvailable) {
      setSelectedDate(day.date)
      setSelectedTime(null)
    }
  }

  const selectTime = (time) => {
    setSelectedTime(time)
    nextStep()
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the booking data to your backend
    console.log('Booking submitted:', {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      client: formData
    })
    nextStep()
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const steps = [
    { number: 1, title: 'Choose Service', completed: currentStep > 1 },
    { number: 2, title: 'Select Date & Time', completed: currentStep > 2 },
    { number: 3, title: 'Your Information', completed: currentStep > 3 },
    { number: 4, title: 'Confirmation', completed: currentStep > 4 }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="py-12 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-8">Book Your Appointment</h1>
          
          {/* Progress Steps */}
          <div className="flex justify-center">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    step.completed || currentStep === step.number
                      ? 'bg-white text-pink-600 border-white'
                      : 'border-white/50 text-white/50'
                  }`}>
                    {step.completed ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <span className="font-semibold">{step.number}</span>
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    step.completed || currentStep === step.number ? 'text-white' : 'text-white/70'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className="w-8 h-px bg-white/30 mx-4"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Step 1: Choose Service */}
            {currentStep === 1 && (
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Service</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => selectService(service)}
                      className="border-2 border-gray-200 rounded-xl p-6 cursor-pointer hover:border-pink-300 hover:shadow-lg transition-all group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-3 rounded-lg group-hover:from-pink-200 group-hover:to-purple-200 transition-colors">
                          <service.icon className="h-6 w-6 text-pink-600" />
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-800">${service.price}</div>
                          <div className="text-sm text-gray-500">{service.duration} min</div>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{service.name}</h3>
                      <p className="text-gray-600 text-sm">{service.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {currentStep === 2 && (
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Select Date & Time</h2>
                  <Button onClick={prevStep} variant="outline" size="sm">
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                </div>

                {selectedService && (
                  <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-800">{selectedService.name}</h3>
                        <p className="text-sm text-gray-600">{selectedService.duration} minutes</p>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-gray-800">${selectedService.price}</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Calendar */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">Choose Date</h3>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="font-medium text-gray-800 min-w-[120px] text-center">
                          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                        </span>
                        <button
                          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                          className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                          {day}
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                      {generateCalendarDays().map((day, index) => (
                        <button
                          key={index}
                          onClick={() => selectDate(day)}
                          disabled={!day.isAvailable}
                          className={`aspect-square text-sm rounded-lg transition-colors ${
                            day.isSelected
                              ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white'
                              : day.isToday
                              ? 'bg-pink-100 text-pink-600 font-semibold'
                              : day.isAvailable
                              ? 'hover:bg-gray-100 text-gray-800'
                              : 'text-gray-300 cursor-not-allowed'
                          } ${!day.isCurrentMonth ? 'text-gray-300' : ''}`}
                        >
                          {day.day}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Choose Time
                      {selectedDate && (
                        <span className="text-sm font-normal text-gray-600 ml-2">
                          for {selectedDate.toLocaleDateString()}
                        </span>
                      )}
                    </h3>

                    {selectedDate ? (
                      <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                        {generateTimeSlots().map((time) => (
                          <button
                            key={time}
                            onClick={() => selectTime(time)}
                            className={`p-3 text-sm rounded-lg border transition-colors ${
                              selectedTime === time
                                ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white border-transparent'
                                : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12 text-gray-500">
                        <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Please select a date first</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Client Information */}
            {currentStep === 3 && (
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Your Information</h2>
                  <Button onClick={prevStep} variant="outline" size="sm">
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests or Notes
                    </label>
                    <textarea
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Any specific requests, allergies, or information we should know..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="isNewClient"
                        checked={formData.isNewClient}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">I am a new client</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="depositRequired"
                        checked={formData.depositRequired}
                        onChange={handleInputChange}
                        className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        I would like to pay a deposit now (50% of service cost)
                      </span>
                    </label>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <Info className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                      <div className="text-sm text-blue-800">
                        <p className="font-medium mb-1">Booking Policy</p>
                        <p>
                          Appointments can be cancelled or rescheduled up to 24 hours in advance. 
                          Late cancellations may incur a fee. We'll send you a confirmation email 
                          and reminder before your appointment.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                    Confirm Booking
                  </Button>
                </form>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {currentStep === 4 && (
              <div className="p-8 text-center">
                <div className="mb-8">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">Booking Confirmed!</h2>
                  <p className="text-lg text-gray-600">
                    Thank you for booking with Holly's Hairstyles. We can't wait to see you!
                  </p>
                </div>

                <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Appointment Details</h3>
                  <div className="space-y-3 text-left max-w-md mx-auto">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service:</span>
                      <span className="font-medium">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{selectedDate?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedService?.duration} minutes</span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="text-gray-600">Total:</span>
                      <span className="font-bold text-lg">${selectedService?.price}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-gray-600">
                    A confirmation email has been sent to {formData.email}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700">
                      <Calendar className="mr-2 h-5 w-5" />
                      Add to Calendar
                    </Button>
                    <Button variant="outline" onClick={() => window.location.reload()}>
                      Book Another Appointment
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Booking

