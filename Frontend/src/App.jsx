import React from 'react'
import {BrowserRouter,
  Routes,
  Route} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './pages/Projects.jsx'
import { isPrimaryPointer } from 'motion'
import Error404PageNotFound from './pages/Error404PageNotFound.jsx'
import Contact from './pages/Contact.jsx'
import Skills from './pages/Skills.jsx'
const App = () => {
  return (< >
     <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Skills" element={<Skills />} />
        <Route path="*" element={<Error404PageNotFound />} />
      </Routes>
    </BrowserRouter>
  </>
  )
}

export default App
