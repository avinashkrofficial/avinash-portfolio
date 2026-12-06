
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import profileImage from "../assets/profile.webp";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Experience", id: "experience" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" }
  ];

  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="nav-logo">
          <img
            src={profileImage}
            alt="Avinash Kumar"
            className="nav-profile-image"
          />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-hire-button">
          Let's Talk
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
