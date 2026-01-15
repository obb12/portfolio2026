import React from "react";
import "../styles/global.css";

interface Project {
  title: string;
  description: string;
  link: string;
}

interface Tech {
  name: string;
  logo: string;
  alt: string;
}

const projects: Project[] = [
  {
    title: "Satakolkyt Map - Frontend",
    description: "Developed UI using Vue.js with responsive and user-friendly design.",
    link: "https://github.com/digitalents-helsinki/satakolkyt-map",
  },
  {
    title: "Satakolkyt Map - Backend",
    description: "Built backend with Python & ArangoDB, ensuring efficient functionality.",
    link: "https://github.com/digitalents-helsinki/satakolkyt-map-backend",
  },
];

const techStack: Tech[] = [
  { name: "Python", logo: "https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white", alt: "Python" },
  { name: "PHP", logo: "https://img.shields.io/badge/-PHP-777BB4?style=flat-square&logo=php&logoColor=white", alt: "PHP" },
  { name: "Vue.js", logo: "https://img.shields.io/badge/-Vue.js-4FC08D?style=flat-square&logo=vue.js&logoColor=white", alt: "Vue.js" },
  { name: "React", logo: "https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=white", alt: "React" },
  { name: "Docker", logo: "https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white", alt: "Docker" },
  { name: "ArangoDB", logo: "https://img.shields.io/badge/-ArangoDB-DDE072?style=flat-square&logo=arangodb&logoColor=white", alt: "ArangoDB" },
];

const IndexPage: React.FC = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Omar Benchbana</h1>
          <p>Software Engineer | Web & Server Developer</p>
          <p>Passionate about Cybersecurity & Machine Learning</p>
          <div style={{ marginTop: "2rem" }}>
            <a href="#projects" className="btn">View Projects</a>
            <a href="mailto:benchbanaomar@gmail.com" className="btn" style={{ marginLeft: "1rem" }}>Contact Me</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container">
        <h2>About Me</h2>
        <p>
          I am a Software Engineer from Finland, focused on Web Development,
          Cybersecurity, and Machine Learning. Currently expanding my knowledge
          in Docker and Cloud Technologies.
        </p>
      </section>

      {/* Tech Stack */}
      <section id="techstack">
        <div className="container">
          <h2>Technologies & Tools</h2>
          <div className="tech-grid">
            {techStack.map((tech) => (
              <img key={tech.name} src={tech.logo} alt={tech.alt} />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="container">
          <h2>Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.title} className="project-card">
                <h3>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Omar Benchbana. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default IndexPage;
