import React from 'react'
import { Button } from './components/ui/button'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
//import { Home, Route } from 'lucide-react'
import SigninForm from './auth/forms/signinForm'
import SignUpForm from './auth/forms/SignUpForm'
import  Home  from './pages/Home'
import About from './pages/about'
import Dashboard from './pages/dashboard'
import Newsarticle from './pages/newsarticle'
import Header from './components/shared/header'
import { Toaster } from 'sonner'
import Footer from "./components/shared/footer"
import PrivateRoute from './components/shared/PrivateRoute'
import CreatePost from './pages/CreatePost'
import AdminPrivateRoute from './components/shared/AdminPrivateRoute'

const App = () => {
  return (
    <BrowserRouter>
    
    <Header/>
    
    <Routes>

      <Route path="/sign-in" element={<SigninForm/>}/>
      <Route path="/sign-up" element={<SignUpForm/>}/>
      
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>


      <Route element={<PrivateRoute/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Route>


      <Route element={<AdminPrivateRoute/>}>
      <Route path='/create-post' element={<CreatePost/>}/>
      </Route>


      <Route path="/news" element={<Newsarticle/>}/>
      

      

    </Routes>
    <Footer/>
    <Toaster/>

    </BrowserRouter>
  )
}

export default App