import React from "react";
import "./Footer.css";
import { FaLinkedinIn, FaEnvelope} from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">
        Let's Connect!
      </p>

      <div className="footer-divider"></div>

      <div className="footer-icons">
        <a href="https://www.linkedin.com/in/diksha-wagh-883032285/" aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a href="https://github.com/dikshaWagh" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="dikshawagh57@gmail.com" aria-label="Email">
          <FaEnvelope />
        </a>
      </div>

      <p className="footer-copy">© Diksha Wagh</p>
    </footer>
  );
};

export default Footer;
