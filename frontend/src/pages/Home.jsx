import { Link } from 'react-router-dom'
import ChatBot from '../components/Chatbot.jsx'

const Home = () => {
  const features = [
    {
      title: 'Easy Booking',
      description: 'Book meeting rooms in just a few clicks with our intuitive booking system.',
      icon: '📅'
    },
    {
      title: 'Multiple Room Types',
      description: 'Choose from meeting rooms, conference halls, and interview rooms.',
      icon: '🏢'
    },
    {
      title: 'QR Check-in',
      description: 'Seamless check-in experience with QR codes sent to your email.',
      icon: '📱'
    },
    {
      title: 'Live Support',
      description: '24/7 customer support and AI chatbot for instant assistance.',
      icon: '💬'
    }
  ]

  const stats = [
    { number: '500+', label: 'Rooms Available' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '50+', label: 'Locations' },
    { number: '98%', label: 'Satisfaction Rate' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Book Your Perfect
              <span className="block text-primary-200">Meeting Space</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Modern meeting rooms, competitive prices, and seamless booking experience for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/rooms" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
                Browse Rooms
              </Link>
              <Link to="/register" className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-3">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose RoomBook?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the best meeting room booking experience with cutting-edge features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 card hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Book Your Next Meeting?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of satisfied customers who trust RoomBook for their meeting space needs.
          </p>
          <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
            Create Account
          </Link>
        </div>
      </section>

      <ChatBot />
    </div>
  )
}

export default Home