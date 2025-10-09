import "./Hero.css";
import { techstack } from "../../data/Data";

const Hero = () => {
  return (
    <section className="hero">
      <div className="wrapper">
        <div className="hero__image">
          <img src="/assets/profile_image.webp" alt="Profile image" />
        </div>
        <div className="hero__info">
          <h4>Hello, I am Jihad!</h4>
          <p>Breathing Life into Websites</p>
        </div>
      </div>
      <div className="accomplishments wrapper">
        <div className="techstack">
          <h4>Tech Stack</h4>
          <div className="tech-icons">
            {techstack.map((tech, index) => 
              <img title={tech.name} src={tech.icon} alt={`${tech.name} logo`} key={index}/>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
