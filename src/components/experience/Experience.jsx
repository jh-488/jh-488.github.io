import "./Experience.css";
import { experiences } from "../../data/Data";

const renderTask = (task, taskIndex) => {
  // If task is a string, render it directly
  if (typeof task === 'string') {
    return task;
  }
  
  // If task has a link, render text + link + continuation
  return (
    <>
      {task.text}
      <a href={task.link.url} target="_blank" rel="noopener noreferrer">
        {task.link.text}
      </a>
      {task.continuation}
    </>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <h2 className="title">Professional Experience</h2>
        <div className="experience__content">
          {experiences.map((exp, index) => (
            <div key={index} className="experience__card">
              <div className="experience__header">
                <div className="experience__info">
                  <h3 className="experience__role">{exp.role}</h3>
                  <h4 className="experience__company">{exp.company}</h4>
                  <span className="experience__duration">{exp.duration}</span>
                </div>
                <div className="experience__tech">
                  {exp.techstack.map((tech, techIndex) => (
                    <img
                      key={techIndex}
                      src={tech.icon}
                      alt={`${tech.name} logo`}
                      title={tech.name}
                      className="experience__tech-icon"
                    />
                  ))}
                </div>
              </div>
              <div className="experience__tasks">
                <ul>
                  {exp.tasks.map((task, taskIndex) => (
                    <li key={taskIndex}>{renderTask(task, taskIndex)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
