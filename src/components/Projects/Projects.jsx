import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "Travel app",
    role: "UI/UX · Frontend",
    description:
      "A product designer with a strong interest in UX, UI, and frontend development.",
    link: "/projects/travel-app",
  },
  {
    title: "Travel app",
    role: "UI/UX · Frontend",
    description:
      "A product designer with a strong interest in UX, UI, and frontend development.",
    link: "/projects/travel-app",
  },
];

const Projects = () => {
  return (
    <section className="projects-section">
      {projects.map((project, index) => (
        <a
          key={index}
          href={project.link}
          target={project.link.startsWith("http") ? "_blank" : "_self"}
          rel="noopener noreferrer"
          className="project-link"
        >
        <div className="project-card" key={index}>
          {/* Image placeholder */}
          <div className="project-image" />

          {/* Content row */}
          <div className="project-content">
            <div className="project-left">
              <h3>{project.title}</h3>
              <span>{project.role}</span>
            </div>

            <p className="project-description">
              {project.description}
            </p>
          </div>
        </div>
        </a>
      ))}
    </section>
  );
};

export default Projects;
