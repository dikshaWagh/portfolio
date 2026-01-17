import { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.svg'

const Navbar = () => {
  const [active, setActive] = useState('ABOUT')

  const links = ['ABOUT', 'WORK', 'CONTACT']

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
        DIKSHA WAGH
        </div>

      <ul className="nav-links">
        {links.map(link => (
          <li
            key={link}
            className={active === link ? 'active' : ''}
            onClick={() => setActive(link)}
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
