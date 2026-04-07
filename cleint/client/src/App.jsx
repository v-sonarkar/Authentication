import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Resetpassword from './Pages/Resetpassword.jsx'
import Emailverify from './Pages/Emailverify.jsx'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AppContext } from './Context/AppContext.jsx'

const App = () => {
  const { isLoggedIn } = React.useContext(AppContext);
  return (
    <div className=''>
      <ToastContainer/>
      <Routes>
        <Route path='/' element={isLoggedIn ? <Home /> : <Navigate to='/login' />} />
        <Route path='/login' element={!isLoggedIn ? <Login /> : <Navigate to='/' />} />
        <Route path='/reset-password' element={<Resetpassword />} />
        <Route path='/email-verify' element={isLoggedIn ? <Emailverify /> : <Navigate to='/login' />} />
      </Routes>


    </div>
  )
}

export default App