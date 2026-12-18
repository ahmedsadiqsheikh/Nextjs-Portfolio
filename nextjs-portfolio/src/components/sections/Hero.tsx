import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <video className="hero-bg" autoPlay muted loop playsInline>
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-inner">
        <div className="hero-cards">
          <div className="hero-float-card">
            <div className="float-card-icon">
              <i className="fas fa-code"></i>
            </div>
            <h4>Full Stack</h4>
            <p>Frontend and backend solutions using web technologies.</p>
          </div>

          <div className="hero-float-card">
            <div className="float-card-icon">
              <i className="fas fa-mobile-screen"></i>
            </div>
            <h4>Responsive</h4>
            <p>Websites that work on mobile, tablet and desktop.</p>
          </div>
        </div>

        <div className="hero-content">
          <h1>{siteConfig.fullName}</h1>

          <div className="hero-divider">
            <span></span>
            <em>{siteConfig.location}</em>
            <span></span>
          </div>

          <h2>{siteConfig.role}</h2>
          <p>
            I am a Full Stack Developer from Karachi, Pakistan. I build
            responsive websites and web applications using React, JavaScript,
            PHP, Laravel, .NET and databases.
          </p>

          <div className="hero-btns">
            <a
              href={siteConfig.githubUrl}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github"></i> View GitHub Profile
            </a>

            <a href="#projects" className="btn btn-ghost">
              View My Work
            </a>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </div>
    </section>
  );
}
