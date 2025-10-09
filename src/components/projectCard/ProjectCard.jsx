import { useState } from "react";
import "./ProjectCard.css";

const ProjectCard = ({project}) => {
  const [hover, setHover] = useState(false);

  return (
    <div className="project__card">
      <div className="project__image">
        <img 
          src={project.image} 
          alt={`${project.name} cover`} 
          style={{
            height: "auto",
            minHeight: "100%",
            transform: hover ? `translateY(${project.hoverY})` : "translateY(0%)",
            transition: "transform 8s ease-in-out"
          }}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}  
        />
      </div>
      <div className="project__info">
        <h4>{project.name}</h4>
        <p>{project.description}</p>
      </div>
      <div className="project__stack">
        <div className="stack-images">
          {project.stack.map((item, index) => 
            <img 
              key={index}
              title={item.name}
              src={item.icon}
              alt={`${item.name} logo`}
            />
          )}
        </div>
      </div>
      <div className="project__links">
        <a href={project.github} target="_blank"><i className="fa-brands fa-github"></i>Github</a>
        {project.demo ? 
          <a href={project.demo} target="_blank"><i className="fa-solid fa-arrow-up-right-from-square"></i>Live Site</a> : 
          <a className="disabled" title="Not available yet"><i className="fa-solid fa-arrow-up-right-from-square"></i>Live Site</a>
        }
      </div>
    </div>
  )
}

export default ProjectCard
