import "./Experience.css";
import { experiences } from "../../data/Data";

const Experience = () => {
  return (
    <section className="experience" id="experience">
      <div className="container split">
        <h2>Experience</h2>
        <div>
          {experiences.map((exp) => (
            <article key={exp.company}>
              <h3>{exp.role}</h3>
              <p className="soft">{exp.company}<br />{exp.duration}</p>
              <ul>
                {exp.tasks.map((task) => <li key={task}>{task}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
