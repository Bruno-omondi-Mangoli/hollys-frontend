import { useState } from 'react'
import { ChevronDown, ChevronUp, Shield, Clock, CreditCard, Users, AlertCircle, CheckCircle } from 'lucide-react'

const Policies = () => {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "How far in advance should I book my appointment?",
      answer: "We recommend booking at least 1-2 weeks in advance, especially for color services or special occasions. For popular time slots (evenings and weekends), booking 3-4 weeks ahead is ideal."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Appointments can be cancelled or rescheduled up to 24 hours in advance without penalty. Cancellations with less than 24 hours notice may incur a 50% service fee. No-shows will be charged the full service amount."
    },
    {
      question: "Do you require a deposit for appointments?",
      answer: "A 50% deposit is required for all color services, bridal appointments, and services over $150. The deposit is applied to your final service cost and is non-refundable if cancelled within 24 hours."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, all major credit cards (Visa, MasterCard, American Express, Discover), and digital payments (Apple Pay, Google Pay). Payment is due at the time of service."
    },
    {
      question: "What should I do to prepare for my appointment?",
      answer: "Come with clean, dry hair unless otherwise specified. Avoid washing your hair 24-48 hours before color services. Bring inspiration photos and be prepared to discuss your hair goals and lifestyle."
    },
    {
      question: "Do you offer consultations?",
      answer: "Yes! We offer complimentary 15-minute consultations for new clients or major changes. Longer consultations (30+ minutes) may incur a fee that's applied to your service if you book the same day."
    },
    {
      question: "What if I'm not satisfied with my service?",
      answer: "Your satisfaction is our priority. If you're not completely happy, please contact us within 7 days. We'll work with you to make it right, whether that's a complimentary adjustment or refund."
    },
    {
      question: "Can I bring my children to my appointment?",
      answer: "For safety and to maintain a relaxing environment, we ask that children be supervised at all times. We recommend arranging childcare for longer appointments or color services."
    }
  ]

  const policies = [
    {
      icon: Clock,
      title: "Appointment Policy",
      content: [
        "Appointments are confirmed via email or text message",
        "Please arrive 10 minutes early for your appointment",
        "Late arrivals may result in shortened service time or rescheduling",
        "We reserve the right to charge for missed appointments",
        "Same-day bookings subject to availability"
      ]
    },
    {
      icon: CreditCard,
      title: "Payment & Pricing",
      content: [
        "All prices are subject to change without notice",
        "Gratuity is appreciated but not required (15-20% is standard)",
        "Gift certificates are available and never expire",
        "Refunds are issued in the original form of payment",
        "Price quotes are estimates and may vary based on hair condition"
      ]
    },
    {
      icon: Shield,
      title: "Health & Safety",
      content: [
        "Please inform us of any allergies or sensitivities",
        "Patch tests are recommended for first-time color clients",
        "We maintain strict sanitation and hygiene standards",
        "All tools and equipment are properly sterilized",
        "If you're feeling unwell, please reschedule your appointment"
      ]
    },
    {
      icon: Users,
      title: "Client Conduct",
      content: [
        "We maintain a professional, respectful environment",
        "Inappropriate behavior will not be tolerated",
        "Please silence mobile devices during services",
        "Photography is welcome with permission",
        "We reserve the right to refuse service"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Policies & <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">FAQ</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Everything you need to know about booking, payments, and our salon policies. 
            We believe in transparency and want you to feel informed and comfortable.
          </p>
        </div>
      </section>

      {/* Policies Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Policies</h2>
            <p className="text-lg text-gray-600">Clear guidelines to ensure the best experience for everyone</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {policies.map((policy, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-3 rounded-lg mr-4">
                    <policy.icon className="h-6 w-6 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{policy.title}</h3>
                </div>
                <ul className="space-y-3">
                  {policy.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600">Find answers to common questions about our services and policies</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-800 pr-4">{faq.question}</h3>
                  {openFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-pink-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-pink-600 flex-shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms of Service */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Terms of Service</h2>
            <p className="text-lg text-gray-600">Legal terms and conditions for our services</p>
          </div>

          <div className="prose prose-lg max-w-none text-gray-700">
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-8 mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Service Agreement</h3>
              <p className="mb-4">
                By booking an appointment with Holly's Hairstyles, you agree to the following terms and conditions. 
                These terms are designed to ensure a positive experience for all clients and maintain the highest 
                standards of service.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Liability and Responsibility</h4>
                <p className="mb-4">
                  While we take every precaution to ensure your safety and satisfaction, hair and beauty services 
                  carry inherent risks. Clients are responsible for disclosing all relevant medical conditions, 
                  allergies, and previous chemical treatments. Holly's Hairstyles is not liable for adverse 
                  reactions when full disclosure is not provided.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Service Modifications</h4>
                <p className="mb-4">
                  We reserve the right to modify or refuse service if we determine that the requested service 
                  may damage your hair or is not in your best interest. Our professional recommendations are 
                  based on years of experience and training.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Privacy Policy</h4>
                <p className="mb-4">
                  We respect your privacy and will not share your personal information with third parties 
                  without your consent. Photos may be taken for portfolio purposes with your permission. 
                  You have the right to request removal of your images at any time.
                </p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-3">Dispute Resolution</h4>
                <p className="mb-4">
                  Any disputes will be handled professionally and promptly. We encourage open communication 
                  and will work to resolve any concerns to your satisfaction. If a resolution cannot be 
                  reached, disputes may be subject to mediation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Questions */}
      <section className="py-16 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 opacity-90">
            If you couldn't find the answer you're looking for, we're here to help. 
            Don't hesitate to reach out with any questions or concerns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+15551234567" className="inline-flex">
              <button className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
                Call Us: (555) 123-4567
              </button>
            </a>
            <a href="mailto:hello@hollyshairstyles.com" className="inline-flex">
              <button className="border-2 border-white text-white hover:bg-white hover:text-pink-600 px-8 py-3 rounded-lg font-semibold transition-colors">
                Email Us
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Policies

