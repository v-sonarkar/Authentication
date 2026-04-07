import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../Context/AppContext.jsx'
import { assets } from '../assets/assets.js'

const Emailverify = () => {
  const navigate = useNavigate()
  const { backendUrl, userData, setIsLoggedIn } = React.useContext(AppContext)
  
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)

  const handleVerifyEmail = async (e) => {
    e.preventDefault()
    if (!otp || otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }

    try {
      setLoading(true)
      const { data } = await axios.post(
        `${backendUrl}/api/auth/verify-account`,
        { userId: userData?.id, otp },
        { withCredentials: true }
      )
      toast.success(data.message || 'Email verified successfully')
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to verify email')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    try {
      setLoading(true)
      const { data } = await axios.post(
        `${backendUrl}/api/auth/send-verify-otp`,
        { userId: userData?.id },
        { withCredentials: true }
      )
      toast.success(data.message || 'OTP sent to your email')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send OTP')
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
          Verify Your Email
        </h2>
        <p className='text-center text-md mb-6 text-gray-100'>
          We've sent a verification code to <br /> <span className='font-semibold'>{userData?.email}</span>
        </p>

        <form onSubmit={handleVerifyEmail} className='w-full'>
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
              placeholder='Enter 6-digit OTP'
              maxLength='6'
              required
              className='bg-transparent outline-none w-full text-lg tracking-widest'
            />
          </div>

          <button
            disabled={loading}
            className='w-full py-2.5 rounded-full bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50'
          >
            {loading ? 'Verifying...' : 'Verify Email'}
          </button>
        </form>

        <div className='mt-6 text-center'>
          <p className='text-gray-200 text-sm mb-3'>
            Didn't receive the code?
          </p>
          <button
            onClick={handleResendOtp}
            disabled={loading}
            className='text-blue-200 hover:text-white font-semibold underline disabled:opacity-50'
          >
            {loading ? 'Sending...' : 'Resend OTP'}
          </button>
        </div>

        <p className='mt-6 text-center text-gray-200 text-sm'>
          <span
            onClick={() => navigate('/')}
            className='text-white font-semibold cursor-pointer hover:underline'
          >
            Back to Home
          </span>
        </p>
      </div>
    </div>
  )
}

export default Emailverify