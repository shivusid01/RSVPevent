"use client"

import { useState, useEffect } from "react"
import { toast } from "react-toastify"
import { Search, CheckCircle } from "lucide-react"


const mockAttendees = [
  { id: 1, name: "John Doe", email: "john@example.com", checkedIn: false },
  { id: 2, name: "Jane Smith", email: "jane@example.com", checkedIn: false },
  { id: 3, name: "Bob Johnson", email: "bob@example.com", checkedIn: false },
  { id: 4, name: "Alice Williams", email: "alice@example.com", checkedIn: false },
  { id: 5, name: "Charlie Brown", email: "charlie@example.com", checkedIn: false },
  { id: 6, name: "Diana Prince", email: "diana@example.com", checkedIn: false },
  { id: 7, name: "Edward Norton", email: "edward@example.com", checkedIn: false },
  { id: 8, name: "Fiona Apple", email: "fiona@example.com", checkedIn: false },
  { id: 9, name: "George Lucas", email: "george@example.com", checkedIn: false },
  { id: 10, name: "Helen Hunt", email: "helen@example.com", checkedIn: false },
]

const CheckIn = () => {
  const [attendees, setAttendees] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredAttendees, setFilteredAttendees] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  
  useEffect(() => {
    const loadAttendees = async () => {
    
      setTimeout(() => {
       
        const savedAttendees = localStorage.getItem("attendees")
        if (savedAttendees) {
          setAttendees(JSON.parse(savedAttendees))
        } else {
          setAttendees(mockAttendees)
        }
        setIsLoading(false)
      }, 1000)
    }

    loadAttendees()
  }, [])

 
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredAttendees(attendees)
    } else {
      const filtered = attendees.filter(
        (attendee) =>
          attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          attendee.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      setFilteredAttendees(filtered)
    }
  }, [searchTerm, attendees])

 
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("attendees", JSON.stringify(attendees))
    }
  }, [attendees, isLoading])

  const handleCheckIn = (id) => {
    setAttendees((prevAttendees) =>
      prevAttendees.map((attendee) => (attendee.id === id ? { ...attendee, checkedIn: true } : attendee)),
    )

  
    const attendee = attendees.find((a) => a.id === id)
    toast.success(`${attendee.name} has been checked in!`)
  }

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Attendee Check-In</h1>

       
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name or email..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

       
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : filteredAttendees.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {searchTerm ? "No attendees found matching your search." : "No attendees have RSVP'd yet."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAttendees.map((attendee) => (
                  <tr key={attendee.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{attendee.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{attendee.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          attendee.checkedIn ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {attendee.checkedIn ? "Checked In" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      {attendee.checkedIn ? (
                        <span className="text-green-600 flex items-center justify-end">
                          <CheckCircle className="h-5 w-5 mr-1" />
                          Checked In
                        </span>
                      ) : (
                        <button
                          onClick={() => handleCheckIn(attendee.id)}
                          className="text-purple-600 hover:text-purple-900 font-medium"
                        >
                          Check In
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default CheckIn
