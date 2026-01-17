import { useState } from 'react'
import './App.css'
import Homepage from './components/Homepage/Homepage.jsx'
import About from './components/About/About.jsx'
import Skills from './components/Skills/Skills.jsx'
import Footer from './components/Footer/Footer.jsx'
import Projects from './components/Projects/Projects.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Homepage />
      <About />
      <Projects />
      <Skills />
      <Footer />
    </>
  )
}

export default App
