import React from 'react'
import './About.css'
import Navbar from '../Navbar/Navbar'
import profilePic from '../../assets/image.svg'

const About = () => {
  return (
    <div className="about-page">
      {/* <Navbar /> */}

      <section className="about-section">
        <p className="about-intro">
          I’m a product design student exploring UX and UI through hands-on projects.
I enjoy understanding user needs and turning ideas into simple, usable designs.
        </p>

        <div className="about-row">
          <div className="about-image">
            <img src={profilePic} alt="Profile" />
          </div>

          <div className="about-right">
  <p className="about-text">
    With a background in IT and frontend development, I like thinking about
    how designs actually work once they’re built. I’m still learning,
    improving through feedback, and excited to grow by working on real
    products and meaningful challenges.
  </p>

  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="resume-btn"
  >
    View My Resume
  </a>
</div>

        </div>
              

      </section>
    </div>
  )
}

export default About
