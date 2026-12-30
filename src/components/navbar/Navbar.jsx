import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <a href="#top" className="navbar__name">Jihad Hyadi</a>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Navbar;
