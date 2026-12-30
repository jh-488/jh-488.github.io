import "./Projects.css";
import { projects, alsoBuilt } from "../../data/Data";

const Projects = () => {
  return (
    <section className="projects container" id="work">
      <h2>Selected work</h2>
      <div className="projects__list">
        {projects.map((project) =>
          <article className={`project project--${project.layout}`} key={project.name}>
            {project.image ?
              <img className="project__media" loading="lazy" {...project.image} /> :
              <pre className="project__media project__code">
                <span className="project__comment"># lab.yml</span>{`
name: My first lab
modules:
  - url: …/module-markdown-it/
    config:
      content: Welcome

`}<span className="project__prompt">$</span> npx @edryslabs/edrys-dev lab.yml --open
              </pre>
            }
            <div className="project__intro">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>
            {project.tasks &&
              <div className="project__tasks">
                <h4>{project.tasksTitle}</h4>
                <ul>
                  {project.tasks.map((task) => <li key={task}>{task}</li>)}
                </ul>
              </div>
            }
            <div className="project__details">
              <p className="soft">{project.stack}</p>
              <div className="links">
                {project.links.map((link) => <a href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.text}</a>)}
              </div>
            </div>
          </article>
        )}
      </div>

      <h3 className="also__title">Also built</h3>
      <ul className="also">
        {alsoBuilt.map((item) =>
          <li key={item.name}>
            <a href={item.url} target="_blank" rel="noreferrer">{item.name}</a>
            <span className="soft">{item.description}</span>
          </li>
        )}
      </ul>
    </section>
  )
}

export default Projects
