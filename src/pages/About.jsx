const About = () => {
    return (
      <div className="bg-white">
       
        <div className="bg-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <h1 className="text-4xl font-bold mb-4">About EventRSVP</h1>
            <p className="text-xl max-w-3xl">
              We're on a mission to simplify event management and check-ins for organizers and attendees alike.
            </p>
          </div>
        </div>
  
      
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:flex lg:items-center lg:gap-12">
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    EventRSVP was born out of frustration with existing event management solutions. As event organizers
                    ourselves, we found that most platforms were either too complex or lacked the specific features needed
                    for efficient check-ins.
                  </p>
                  <p>
                    Founded in 2023, our team set out to create a streamlined solution focused specifically on the RSVP
                    and check-in process. We believe that event day should be about connecting with attendees, not
                    wrestling with complicated software.
                  </p>
                  <p>
                    Today, EventRSVP is used by thousands of event organizers around the world, from small meetups to
                    large conferences. Our platform processes over 100,000 check-ins monthly, saving organizers countless
                    hours and improving the attendee experience.
                  </p>
                </div>
              </div>
              <div className="mt-10 lg:mt-0 lg:w-1/2">
              <img
  src="https://images.pexels.com/photos/7652126/pexels-photo-7652126.jpeg"
  alt="Team working together"
  className="rounded-lg shadow-lg"
/>


              </div>
            </div>
          </div>
        </div>
  
       
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Values</h2>
  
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Simplicity</h3>
                <p className="text-gray-600">
                  We believe in keeping things simple. Our platform is intuitive and focused on what matters most: getting
                  attendees checked in quickly.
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
                      d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Reliability</h3>
                <p className="text-gray-600">
                  Events are time-sensitive. Our platform is built to be reliable when it matters most, with offline
                  capabilities for when internet connections fail.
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Security</h3>
                <p className="text-gray-600">
                  We take data security seriously. Your attendee information is encrypted and protected according to
                  industry best practices.
                </p>
              </div>
            </div>
          </div>
        </div>
  
        
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Meet Our Team</h2>
  
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <img
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">Sarah Johnson</h3>
                <p className="text-purple-600">CEO & Co-Founder</p>
                <p className="mt-2 text-gray-600">
                  Event management expert with 10+ years of experience in the industry.
                </p>
              </div>
  
              <div className="text-center">
                <img
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">Michael Chen</h3>
                <p className="text-purple-600">CTO & Co-Founder</p>
                <p className="mt-2 text-gray-600">
                  Software engineer passionate about creating intuitive user experiences.
                </p>
              </div>
  
              <div className="text-center">
                <img
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold">Jessica Patel</h3>
                <p className="text-purple-600">Head of Customer Success</p>
                <p className="mt-2 text-gray-600">Dedicated to ensuring our clients get the most out of EventRSVP.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  export default About
  