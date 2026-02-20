import { useState } from 'react'

import './App.css'
import Login from './user/Componets/Login/Login.jsx'
import Home from './user/Home'
import Rejister from './user/Componets/Rejister/Rejister'
import AdminDash from './admin/AdminDash/AdminDash'
import { Route, Routes } from 'react-router-dom'
import AdminLogin from './admin/login/AdminLogin'
import UserProtected from './common/user/userProtected.jsx'
import AdminProtected from './common/admin/AdminProtected.jsx'

function App() {
  

  return (
    <Routes>
      <Route path='/user/register' element={<Rejister />} />
      <Route path='/user/login' element={<Login />} />
      <Route path='/user/' element={
        <UserProtected>
          <Home />
        </UserProtected>
      } />

      <Route path='/admin/login' element={<AdminLogin />} />
      <Route path='/admin/' element={
        <AdminProtected>
          <AdminDash />
        </AdminProtected>
      } />

    </Routes>
  
  )
}

export default App