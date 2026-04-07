import React from 'react'
import Navbar from '../Components/Navbar.jsx'
import Header from '../Components/Header.jsx'

const Home = () => {
  return (
    <div className='flex flex-col gap-10 items-center justify-center min-h-screen bg-[url("/bg_img.png")] bg-cover bg-center'>

<Navbar/>
<Header/>


    </div>
  )
}

export default Home