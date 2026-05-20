import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ user, setUser }) => {

  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    setUser(null)
    navigate('/')
  }

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg border-b border-gray-700">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-white tracking-wide hover:text-blue-400 transition duration-300"
        >
          MERN Auth
        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {user ? (
            <div className="flex items-center gap-4">

              {/* User Name */}
              <div className="hidden sm:flex items-center gap-2 bg-gray-700 px-4 py-2 rounded-xl shadow-md">

                <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                  {user.username?.charAt(0).toUpperCase()}
                </div>

                <span className="text-white font-medium">
                  {user.username}
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition duration-300"
              >
                Logout
              </button>

            </div>
          ) : (
            <div className="flex items-center gap-4">

              {/* Login */}
              <Link
                to="/login"
                className="text-white font-medium hover:text-blue-400 transition duration-300"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition duration-300"
              >
                Register
              </Link>

            </div>
          )}

        </div>

      </div>

    </nav>
  )
}

export default Navbar