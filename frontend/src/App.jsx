

import { Routes, Route } from 'react-router'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import { AuthProvider } from './context/AuthContext'



function App() {
  
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={ <Login /> } />
          <Route path="/register" element={ <Register /> } />
          <Route path="/profile" element={ <Profile /> } />
        </Routes>
      </AuthProvider>
    </>
  )
}

export default App
