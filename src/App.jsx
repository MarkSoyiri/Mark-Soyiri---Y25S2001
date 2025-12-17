import { useState,createContext,useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import { Nav,Footer } from './components/NavFooter'
import Login from './pages/Login'
import Contact from './pages/Contact'
import Register from './pages/Register'
import { DontShowLoginRegister } from './components/IsAuth'
import PageNotFound from './components/PageNotFound'







function App(){

  

  return(
    
    <>

      <Nav/>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='*' element={<PageNotFound/>}/>
        <Route element={<DontShowLoginRegister/>}>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>

        </Route>
      </Routes>
      </BrowserRouter>
      <Footer/>
      
    </>
  
  )
}

export default App