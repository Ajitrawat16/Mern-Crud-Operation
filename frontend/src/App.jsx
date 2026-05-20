import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

const App = () => {

  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {

    const fetchUser = async () => {

      const token = localStorage.getItem('token');

      if(token){

        try {

          const res = await axios.get('/api/auth/profile', {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          });

          setUser(res.data);

        } catch (error) {

          setError('Failed to fetch user profile');
          localStorage.removeItem('token');

        }
      }
    }

    fetchUser();

  },[])

  return (
    <Router>
      <Navbar user={user} setUser={setUser}/>
      <Routes>
        <Route path="/" element={<Home user={user} error={error} />} />
        <Route path="/login" element={user ? <Navigate to='/' /> : <Login setUser={setUser}/>} />
        <Route path="/register" element={user ? <Navigate to='/' /> : <Register setUser={setUser} />} />
      </Routes>
    </Router>
  )
}

export default App