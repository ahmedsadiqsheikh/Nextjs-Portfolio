import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <div className="section-label">Portfolio</div>
          <h2>
            My <em>Work</em>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-img">
                <img src={project.img} alt={project.title} loading="lazy" />

                <div className="project-overlay">
                  {project.live && (
                    <a
                      href={project.live}
                      className="btn-live"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fas fa-external-link-alt"></i> Live
                    </a>
                  )}

                  <a
                    href={project.github}
                    className="btn-github"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github"></i> GitHub
                  </a>
                </div>

                <div className="project-number">0{project.id}</div>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-tag">{project.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
