"use client"

import { useState, useEffect } from "react"
import { Filter, Download, RefreshCw } from "lucide-react"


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

const Dashboard = () => {
  const [attendees, setAttendees] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState("all") 
  const [searchTerm, setSearchTerm] = useState("")
  const [stats, setStats] = useState({
    total: 0,
    checkedIn: 0,
    pending: 0,
    checkInRate: 0,
  })

 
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
    const total = attendees.length
    const checkedIn = attendees.filter((a) => a.checkedIn).length
    const pending = total - checkedIn
    const checkInRate = total > 0 ? Math.round((checkedIn / total) * 100) : 0

    setStats({
      total,
      checkedIn,
      pending,
      checkInRate,
    })
  }, [attendees])

  
  const filteredAttendees = attendees.filter((attendee) => {
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "pending" && !attendee.checkedIn) ||
      (filterStatus === "checked-in" && attendee.checkedIn)

    const matchesSearch =
      searchTerm === "" ||
      attendee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      attendee.email.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

  const handleRefresh = () => {
    setIsLoading(true)
   
    setTimeout(() => {
      const savedAttendees = localStorage.getItem("attendees")
      if (savedAttendees) {
        setAttendees(JSON.parse(savedAttendees))
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleExport = () => {
   
    alert("In a real app, this would download a CSV of your attendees.")
  }

  const handleResetDemo = () => {
    localStorage.removeItem("attendees")
    setAttendees(mockAttendees)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <h1 className="text-2xl font-bold mb-4 md:mb-0">Event Dashboard</h1>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleRefresh}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </button>
            <button
              onClick={handleExport}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            <button
              onClick={handleResetDemo}
              className="inline-flex items-center px-4 py-2 border border-red-300 rounded-md shadow-sm text-sm font-medium text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Reset Demo
            </button>
          </div>
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-purple-500 mb-1">Total RSVPs</h3>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-green-500 mb-1">Checked In</h3>
            <p className="text-2xl font-bold">{stats.checkedIn}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-yellow-600 mb-1">Pending</h3>
            <p className="text-2xl font-bold">{stats.pending}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-purple-500 mb-1">Check-in Rate</h3>
            <p className="text-2xl font-bold">{stats.checkInRate}%</p>
          </div>
        </div>

       
        <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
          <div className="flex items-center">
            <Filter className="h-5 w-5 text-gray-400 mr-2" />
            <span className="text-sm font-medium text-gray-700 mr-2">Filter:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-md shadow-sm py-2 pl-3 pr-10 text-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="all">All Attendees</option>
              <option value="pending">Pending</option>
              <option value="checked-in">Checked In</option>
            </select>
          </div>
          <div className="flex-grow">
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-4 text-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

       
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : filteredAttendees.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No attendees found matching your criteria.</div>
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

export default Dashboard
