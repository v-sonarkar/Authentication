import React from 'react'
import {assets} from '../assets/assets.js'
import { AppContext } from '../Context/AppContext.jsx'

const Header = () => {
  const { userData } = React.useContext(AppContext)

  return (
    <div className='flex flex-col items-center justify-center text-center gap-4 mt-20 px-4 sm:px-0 text-gray-800'>
<img src={assets.header_img} alt="header image" className='w-36 h-36 rounded-full mb-6'/>
<h1 className='flex items-center gap-2 font-bold text-2xl sm:text-3xl font-md mb-2'>
    Hey {userData?.name || "Developer"} !
    <img src={assets.hand_wave} alt="hand wave" className='inline w-8 h-8 aspect-square'/>
</h1>
<h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our App</h2>
<p className='max-w-xl text-gray-600 nb-8'>
    Your one-stop solution for secure and efficient authentication. Join us to experience seamless login, registration, and password management.
</p>
<button className=' cursor-pointer mt-6 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all'>Get Started</button>

    </div>
  )
}

export default Header