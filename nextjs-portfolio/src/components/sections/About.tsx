import { siteConfig } from "@/data/site";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Angular",
  "Bootstrap",
  "PHP",
  "Laravel",
  "Node.js",
  "C# / .NET",
  "MySQL",
  "SQL Server",
  "MongoDB",
  "Microsoft Azure",
  "VS Code",
  "Visual Studio",
  "Git & GitHub",
  "Postman",
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <div className="section-label">About Me</div>
          <h2>
            My <em>Story</em>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-img-col">
            <div className="about-img-wrap">
              <div className="about-img-inner">
                <img src={siteConfig.photoUrl} alt={siteConfig.fullName} />
              </div>

              <div className="about-badge">
                <div className="badge-num">Open</div>
                <div className="badge-label">To Work</div>
              </div>
            </div>

            <div className="about-social">
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>

              <a href={`mailto:${siteConfig.email}`} title="Email">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="about-text">
            <p>
              I am Ahmed Sadiq Sheikh, a Full Stack Developer from Karachi,
              Pakistan. I enjoy building responsive websites and web
              applications. I am studying Computer Science at Aptech and
              improving my skills through practical projects.
            </p>

            <p>
              I work with frontend and backend technologies such as HTML, CSS,
              JavaScript, React, Angular, PHP, Laravel, C#, .NET, Node.js,
              MySQL, SQL Server, MongoDB and Microsoft Azure.
            </p>

            <div className="tagline">
              <p>
                &quot;I turn ideas into useful digital experiences, one project
                at a time.&quot;
              </p>
            </div>

            <div className="skill-names">
              {skills.map((skill) => (
                <span className="skill-name-tag" key={skill}>
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
