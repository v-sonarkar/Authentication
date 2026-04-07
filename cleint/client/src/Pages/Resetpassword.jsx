import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../Context/AppContext.jsx'
import { assets } from '../assets/assets.js'

const Resetpassword = () => {
  const navigate = useNavigate()
  const { backendUrl } = React.useContext(AppContext)
  
  const [step, setStep] = useState(1) // 1: email, 2: otp, 3: password
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendOtp = async (e) => {
    e.preventDefault()
    if (!email) {
      toast.error('Please enter your email')
      return
    }
    
    try {
      setLoading(true)
      const { data } = await axios.post(`${backendUrl}/api/auth/send-reset-otp`, { email })
      toast.success(data.message || 'OTP sent to your email')
      setStep(2)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault()
    if (!otp || !newPassword) {
      toast.error('Please enter OTP and new password')
      return
    }
    
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    try {
      setLoading(true)
      const { data } = await axios.post(`${backendUrl}/api/auth/reset-password`, {
        email,
        otp,
        newPassword,
      })
      toast.success(data.message || 'Password reset successfully')
      navigate('/login')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex flex-col gap-10 items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400'>
      <img
        onClick={() => navigate('/')}
        src={assets.logo}
        alt='logo'
        className='rounded-full mb-6 absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />
      
      <div className='bg-slate-500 p-10 rounded-3xl shadow-lg w-full max-w-md text-gray-800 flex flex-col items-center sm:w-96'>
        <h2 className='text-3xl font-semibold text-white text-center mb-3'>
          Reset Password
        </h2>
        <p className='text-center text-md mb-6 text-gray-100'>
          {step === 1 && 'Enter your email to receive an OTP'}
          {step === 2 && 'Enter the OTP and your new password'}
        </p>

        {/* Step 1: Email Entry */}
        {step === 1 && (
          <form onSubmit={handleSendOtp} className='w-full'>
            <div className='flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4'>
              <img
                src={assets.mail_icon}
                alt='mail icon'
                className='inline w-6 h-6 mr-2'
              />
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type='email'
                placeholder='Enter your email'
                required
                className='bg-transparent outline-none w-full'
              />
            </div>
            <button
              disabled={loading}
              className='w-full py-2.5 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50'
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        )}

        {/* Step 2: OTP & Password Reset */}
        {step === 2 && (
          <form onSubmit={handleResetPassword} className='w-full'>
            <div className='flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4'>
              <img
                src={assets.lock_icon}
                alt='otp icon'
                className='inline w-6 h-6 mr-2'
              />
              <input
                onChange={(e) => setOtp(e.target.value)}
                value={otp}
                type='text'
                placeholder='Enter OTP (6 digits)'
                maxLength='6'
                required
                className='bg-transparent outline-none w-full'
              />
            </div>

            <div className='flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#f0f0f0] mb-4'>
              <img
                src={assets.lock_icon}
                alt='lock icon'
                className='inline w-6 h-6 mr-2'
              />
              <input
                onChange={(e) => setNewPassword(e.target.value)}
                value={newPassword}
                type='password'
                placeholder='New password'
                required
                className='bg-transparent outline-none w-full'
              />
            </div>

            <button
              disabled={loading}
              className='w-full py-2.5 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50'
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>

            <button
              type='button'
              onClick={() => setStep(1)}
              className='w-full mt-3 py-2.5 rounded-full border border-gray-300 text-gray-800 font-semibold hover:bg-gray-100 transition-all'
            >
              Back
            </button>
          </form>
        )}

        <p className='mt-6 text-center text-gray-200'>
          Remember your password?{' '}
          <span
            onClick={() => navigate('/login')}
            className='text-white font-semibold cursor-pointer hover:underline'
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  )
}

export default Resetpassword