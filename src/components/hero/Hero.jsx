import "./Hero.css";
import HeroAnimation from "./HeroAnimation";

const Hero = () => {
  return (
    <section className="hero" id="top">
      <div className="hero__info">
        <div className="hero__person">
          <img src="/assets/profile_image.webp" alt="Portrait of Jihad Hyadi" width="68" height="68" />
          <div>
            <strong>Full-stack developer</strong><br />
            <span className="soft">Based in Germany</span>
          </div>
        </div>
        <h1>I build <span>open-source</span> tools for remote labs and online teaching</h1>
        <p className="hero__intro soft">
          Real-time web apps, developer tools, and code that runs on real hardware straight
          from the browser. Mostly TypeScript, Vue and Node.js.
        </p>
        <div className="hero__links">
          <a className="btn" href="#work">See my work</a>
          <a href="https://github.com/jh-488" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/jihadhyadi" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="hero__panel">
        <HeroAnimation />
      </div>
    </section>
  )
}

export default Hero
