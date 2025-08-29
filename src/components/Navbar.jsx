"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Menu, X, User, LogOut } from "lucide-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, logout, user, login } = useAuth() // Access login from the hook
  const location = useLocation()

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  const handleLogout = () => {
    logout()
    closeMenu()
  }

  const handleAdminLogin = () => {
    login({ name: "Admin", role: "admin" })
    closeMenu()
  }

  const isActive = (path) => {
    return location.pathname === path ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center" onClick={closeMenu}>
              <span className="text-xl font-bold text-purple-600">EventRSVP</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive("/")}`}>
              Home
            </Link>
            <Link to="/about" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive("/about")}`}>
              About Us
            </Link>
            <Link to="/services" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive("/services")}`}>
              Services
            </Link>

            {isAuthenticated && (
              <>
                <Link to="/check-in" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive("/check-in")}`}>
                  Check-In
                </Link>
                <Link to="/dashboard" className={`px-3 py-2 rounded-md text-sm font-medium ${isActive("/dashboard")}`}>
                  Dashboard
                </Link>
                <div className="flex items-center ml-4">
                  <span className="text-sm text-gray-700 mr-2">
                    <User className="inline h-4 w-4 mr-1" />
                    {user?.name || "Admin"}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-sm px-3 py-2 rounded-md font-medium text-white bg-red-500 hover:bg-red-600"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    Logout
                  </button>
                </div>
              </>
            )}

            {!isAuthenticated && (
              <button
                onClick={handleAdminLogin}
                className="px-3 py-2 rounded-md text-sm font-medium text-white bg-purple-600 hover:bg-purple-700"
              >
                Admin Login
              </button>
            )}
          </div>

          <div className="flex md:hidden items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-purple-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

    
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md text-base font-medium ${isActive("/")}`}
              onClick={closeMenu}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`block px-3 py-2 rounded-md text-base font-medium ${isActive("/about")}`}
              onClick={closeMenu}
            >
              About Us
            </Link>
            <Link
              to="/services"
              className={`block px-3 py-2 rounded-md text-base font-medium ${isActive("/services")}`}
              onClick={closeMenu}
            >
              Services
            </Link>

            {isAuthenticated && (
              <>
                <Link
                  to="/check-in"
                  className={`block px-3 py-2 rounded-md text-base font-medium ${isActive("/check-in")}`}
                  onClick={closeMenu}
                >
                  Check-In
                </Link>
                <Link
                  to="/dashboard"
                  className={`block px-3 py-2 rounded-md text-base font-medium ${isActive("/dashboard")}`}
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm text-gray-700">
                    <User className="inline h-4 w-4 mr-1" />
                    {user?.name || "Admin"}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center text-sm px-3 py-2 rounded-md font-medium text-white bg-red-500 hover:bg-red-600"
                  >
                    <LogOut className="h-4 w-4 mr-1" />
                    Logout
                  </button>
                </div>
              </>
            )}

            {!isAuthenticated && (
              <button
                onClick={handleAdminLogin}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white bg-purple-600 hover:bg-blue-700"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
