"use client"

import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Home = () => {
  const { isAuthenticated, login } = useAuth()

  const handleAdminLogin = () => {
   
    login({ name: "Admin", role: "admin" })
  }

  return (
    <div className="bg-white">
     
      <div className="relative bg-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Streamline Your Event Check-ins with EventRSVP</h1>
            <p className="text-xl mb-8">
              A powerful RSVP and check-in system for event organizers. Manage attendees, track check-ins, and get
              real-time insights.
            </p>
            <div className="flex flex-wrap gap-4">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="px-6 py-3 bg-white text-purple-600 font-medium rounded-md hover:bg-gray-100 transition"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <button
                  onClick={handleAdminLogin}
                  className="px-6 py-3 bg-white text-purple-600 font-medium rounded-md hover:bg-gray-100 transition"
                >
                  Admin Login
                </button>
              )}
              <Link
                to="/about"
                className="px-6 py-3 bg-transparent border border-white text-white font-medium rounded-md hover:bg-white hover:text-blue-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 hidden lg:block w-1/3 h-full bg-purple-500 clip-path-slant"></div>
      </div>

    
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Key Features</h2>
            <p className="mt-4 text-lg text-gray-600">Everything you need to manage your event attendees</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">RSVP Management</h3>
              <p className="text-gray-600">
                Collect and manage RSVPs for your events with ease. Get notified when someone registers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quick Check-ins</h3>
              <p className="text-gray-600">
                Streamlined check-in process for event day. Search attendees and mark them as checked in with one click.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Dashboard</h3>
              <p className="text-gray-600">
                Monitor attendance in real-time. See who's checked in and who's still pending.
              </p>
            </div>
          </div>
        </div>
      </div>

   
      <div className="bg-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to streamline your event management?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join thousands of event organizers who trust EventRSVP for their check-in needs.
          </p>
          {isAuthenticated ? (
            <Link
              to="/dashboard"
              className="px-6 py-3 bg-white text-purple-600 font-medium rounded-md hover:bg-gray-100 transition"
            >
              Go to Dashboard
            </Link>
          ) : (
            <button
              onClick={handleAdminLogin}
              className="px-6 py-3 bg-white text-purple-600 font-medium rounded-md hover:bg-gray-100 transition"
            >
              Admin Login
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .clip-path-slant {
          clip-path: polygon(100% 0, 100% 100%, 0 100%);
        }
      `}</style>
    </div>
  )
}

export default Home
