import React from 'react'
import Navbar from './components/Navbar'
import Mypic from './components/Mypic'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Achievementss from './pages/Achievementss'
import Contact from './pages/Contact'
function App() {
  return (
    <div>
     <Navbar />
      <div id="home"><Home /></div>
      <div id="about"><About /></div>
      <div id="skills"><Skills /></div>
      <div id="projects"><Projects /></div>
      <div id="achievements"><Achievementss /></div>
      <div id="contact"><Contact /></div>
    </div>
  )
}

export default App
