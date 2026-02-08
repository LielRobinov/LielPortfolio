import { useState, useEffect } from "react";
import { motion  } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isOpen]);


  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
    <div className="nav-container">
      <span className="logo">Liel's Portfolio</span>
        
      {/* Hamburger Button */}
      <button className={`hamburger ${isOpen ? "open" : ""}`} 
              onClick={toggleMenu}
              aria-label="Toggle navigation">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><a href="#about"  onClick={closeMenu}>About</a></li>
        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
        <li><a href="#footer" onClick={closeMenu}>Contact</a></li>
      </ul>
    </div>

      {/* Overlay backdrop for mobile */}
      {isOpen && (
        <div className="nav-backdrop" onClick={closeMenu}></div>
      )}

    </motion.nav>
  );
}

