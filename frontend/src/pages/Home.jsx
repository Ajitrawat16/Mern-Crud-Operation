import React from 'react'
import { Link } from 'react-router-dom'

const Home = ({ user, error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-white to-purple-100 px-4">

      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10 border border-gray-200">

        {error && (
          <div className="bg-red-100 text-red-600 px-4 py-3 rounded-xl mb-6 text-center font-medium">
            {error}
          </div>
        )}

        {user ? (
          <div className="text-center">

            {/* Profile Circle */}
            <div className="w-24 h-24 mx-auto rounded-full bg-blue-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg mb-6">
              {user.username?.charAt(0).toUpperCase()}
            </div>

            {/* Welcome Text */}
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Welcome {user.username}
            </h1>

            <p className="text-gray-500 text-lg mb-8">
              {user.email}
            </p>

            {/* User Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-700 mb-3">
                Account Information
              </h2>

              <div className="space-y-2 text-gray-600">
                <p>
                  <span className="font-semibold">Username:</span> {user.username}
                </p>

                <p>
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">

            {/* Heading */}
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Welcome to Auth System
            </h1>

            <p className="text-gray-500 text-lg mb-10">
              Please login or create a new account to continue
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-5">

              <Link
                to="/login"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition duration-300"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-gray-800 hover:bg-black text-white px-8 py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition duration-300"
              >
                Register
              </Link>

            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default Home