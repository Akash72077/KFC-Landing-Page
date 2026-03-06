import React from 'react'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import "./App.css"
const App = () => {
  return (
    <div>
       <NavBar/> 
      {/* using the compnents where they required  */}
      <Hero/>
    </div> 
  )
}

export default App
