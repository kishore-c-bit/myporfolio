import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home/Home'
import Navbar from './components/Navbar/Navbar'
import './assets/styles.css'
import Footer from './components/Footer/Footer'
import Contact from './pages/Contact/Contact'
import About from './pages/About/About'
import Resume from './components/Resume/Resume'
const App = () => {
  return (
 
      
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/resume" element={<Resume />} />
        
      </Routes>

      <Footer />
      </Router>
      
 
  )
}

export default App;
