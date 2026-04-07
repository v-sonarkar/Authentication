import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../Context/AppContext.jsx'

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, setIsLoggedIn, setUserData, backendUrl } = React.useContext(AppContext);

  const handleLogout = async () => {
    try {
      await axios.post(`${backendUrl}/api/auth/logout`, {}, { withCredentials: true });
      setIsLoggedIn(false);
      setUserData(null);
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Logout failed');
    }
  };
  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0 left-0 z-10'>
<img src={assets.logo} alt="logo" className='w-28 sm:w-32'/>

{
  isLoggedIn ? (
    <button onClick={handleLogout} className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all'>
      Logout
      <img src={assets.arrow_icon} alt='' />
    </button>
  ) : (
    <button onClick={() => navigate('/login')} className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all'>
      Login
      <img src={assets.arrow_icon} alt='' />
    </button>
  )
}

    </div>
  )
}

export default Navbar