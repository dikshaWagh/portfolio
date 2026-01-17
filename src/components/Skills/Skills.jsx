import React from 'react'
import './Skills.css'
const Skills = () => {
  return (
    <div className='skills'>
      <section className="skills-section">
  <h2 className="skills-title">Tools & Technologies</h2>

  <div className="skills-grid">
    <div className="skill-card">
      <h3>Design</h3>
      <div className="skill-tags">
        <span className="neo-pill">Figma</span>
        <span className="neo-pill">Wireframing</span>
        <span className="neo-pill">UI Design</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>Frontend</h3>
      <div className="skill-tags">
        <span className="neo-pill">React</span>
        <span className="neo-pill">JavaScript</span>
        <span className="neo-pill">TypeScript</span>
        <span className="neo-pill">HTML</span>
        <span className="neo-pill">CSS</span>
        <span className="neo-pill">Tailwind CSS</span>
      </div>
    </div>

    <div className="skill-card">
      <h3>Programming</h3>
      <div className="skill-tags">
        <span className="neo-pill">Python</span>
        <span className="neo-pill">C++</span>
        <span className="neo-pill">Java</span>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

export default Skills
