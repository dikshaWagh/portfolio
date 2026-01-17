import React from 'react'
import './Homepage.css'
import profilePic from '../../assets/image.svg'
import Navbar  from '../Navbar/Navbar'
const Homepage = () => {
  return (
    <div>
      <Navbar />
      <div className='maincontainer'>
        <div className="content">
            <h1>Hi there, I’m Diksha</h1>
            <p>A product designer with a strong interest in UX, UI, and frontend development. I enjoy designing meaningful experiences and understanding how design decisions translate into real products.</p>
        </div>
        <div className="image">
            <img src={profilePic} alt="profile pic" />
        </div>
      </div>
    </div>
  )
}

export default Homepage
