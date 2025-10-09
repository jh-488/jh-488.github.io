import { useEffect, useRef, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [navList, setNavList] = useState(false);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const hamburgerRef = useRef(null);

  // Hide/Show navbar on scroll down/up
  useEffect(() => {
    let prevScroll = window.scrollY;

    const handleScroll = () => {
        const currentScroll = window.scrollY;
        const navbar = navRef.current;

        if (prevScroll > currentScroll) {
            navbar.style.transform = "translateY(0)";
        } else {
            const navbarHeight = navbar.offsetHeight;
            navbar.style.transform = `translateY(-${navbarHeight}px)`;
        }

        prevScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navList && 
          mobileMenuRef.current && 
          !mobileMenuRef.current.contains(event.target) &&
          hamburgerRef.current &&
          !hamburgerRef.current.contains(event.target)) {
        setNavList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [navList]);

  // Close mobile menu when a nav link is clicked
  const handleNavLinkClick = () => {
    setNavList(false);
  };

  return (
    <nav 
        className="navbar"
        ref={navRef}
    >
      <div className="container flex">
        <ul className="navbar__links left">
          <li>
            <a href="https://github.com/jh-488" target="_blank">
              <i className="fa-brands fa-github"></i>
            </a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/jihadhyadi" target="_blank">
              <i className="fa-brands fa-linkedin"></i>
            </a>
          </li>
        </ul>
        <ul 
          className={navList ? "navbar__links side" : "navbar__links right"}
          ref={mobileMenuRef}
        >
          <li>
            <a href="#about" onClick={handleNavLinkClick}>About</a>
          </li>
          <li>
            <a href="#experience" onClick={handleNavLinkClick}>Experience</a>
          </li>
          <li>
            <a href="#projects" onClick={handleNavLinkClick}>Projects</a>
          </li>
          <li>
            <a href="#contact" onClick={handleNavLinkClick}>Contact</a>
          </li>
        </ul>

        <div className="hamburger" ref={hamburgerRef}>
          <button
            aria-label="Open/Close menu"
            onClick={() => setNavList(!navList)}
          >
            {navList ? (
              <i className="fa fa-times"></i>
            ) : (
              <i className="fa fa-bars"></i>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
