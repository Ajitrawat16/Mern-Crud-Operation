import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';

const Register = ({setUser}) => {
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    })

    const handleChange = (e) =>{
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try {
            const res = await axios.post('/api/auth/register', formData);
            localStorage.setItem('token', res.data.token);
            console.log(res.data)
            setUser(res.data)
            navigate('/')
        } catch (error) {
            setError(error.response?.data?.message || 'Registration Failed');
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-100'>
            <div className='bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-200'>
                <h2 className='text-2xl font-bold mb-6 text-center text-gray-800'>Register</h2>
                <p>            {error && <span className='text-red-500 mb-4 text-sm'>{error}</span>}
                </p>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label className='block text-gray-600 text-sm font-medium mb-1'>username</label>
                        <input className='w-full p-3 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none' type="text" name='username' value={formData.username} onChange={handleChange} autoComplete='off' placeholder="Enter your username" required />
                    </div>
                    <div>
                        <label className='block text-gray-600 text-sm font-medium mb-1'>Email</label>
                        <input className='w-full p-3 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none' type="email" name='email' value={formData.email} onChange={handleChange} autoComplete='off' placeholder="Enter your email" required />
                    </div>
                    <div className='mb-6'>
                        <label className='block text-gray-600 text-sm font-medium mb-1'>Password</label>
                        <input className='w-full p-3 border-gray-300 rounded-md focus:ring-2 focus:ring-blue-200 outline-none' type="password" name='password' value={formData.password} onChange={handleChange} placeholder="Enter your password" required />
                    </div>
                    <button type="submit" className='w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200'>Register</button>
                </form>
                <div>
                    <Link to='/register' className='text-sm flex justify-self-center'><p className='text-blue-300'>Login</p></Link>
                </div>
            </div>
            
        </div>
    )
}

export default Register