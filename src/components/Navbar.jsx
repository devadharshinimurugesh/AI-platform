import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleGetStarted = () => {
    closeMenu();

    const pricingSection = document.getElementById("pricing");

    if (pricingSection) {
      pricingSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className={scrolled ? "navbar navbar-scroll" : "navbar"}>
      <div className="logo">
        AI<span>Platform</span>
      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <a href="#hero" onClick={closeMenu}>
          Home
        </a>

        <a href="#features" onClick={closeMenu}>
          Features
        </a>

        <a href="#pricing" onClick={closeMenu}>
          Pricing
        </a>

        <a href="#testimonials" onClick={closeMenu}>
          Reviews
        </a>

        <button
          className="nav-btn"
          onClick={handleGetStarted}
        >
          Get Started
        </button>
      </nav>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </header>
  );
}

export default Navbar;