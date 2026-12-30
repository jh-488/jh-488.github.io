import "./Contact.css";

const Contact = () => {
  return (
    <footer className="contact" id="contact">
      <div className="container">
        <h2>Get in touch</h2>
        <a className="contact__email" href="mailto:hyadi.j@gmail.com">hyadi.j@gmail.com</a>
        <div className="contact__bottom">
          <div className="links">
            <a href="https://github.com/jh-488" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/jihadhyadi" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <span>© Jihad Hyadi</span>
        </div>
      </div>
    </footer>
  )
}

export default Contact
