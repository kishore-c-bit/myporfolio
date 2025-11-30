import React from "react";
import "./projects.css";

const Projects = () => {
  const projectList = [
    {
      title: "Portfolio Website",
      desc: "A modern personal portfolio built with React.",
      img: "../../../public/logo.jpeg",
      demo: "#",
      code: "#"
    },
    {
      title: "Django Blog App",
      desc: "A full-stack blog application with admin and REST API.",
      img: "../../../public/logo.jpeg",
      demo: "#",
      code: "#"
    },
    {
      title: "E-commerce Store",
      desc: "React + Django eCommerce application with cart & checkout.",
      img: "../../../public/logo.jpeg",
      demo: "#",
      code: "#"
    },
    {
      title: "Inventory System",
      desc: "Django CRUD-based Inventory Management System.",
      img: "../../../public/logo.jpeg",
      demo: "#",
      code: "#"
    }
  ];

  return (
    <div className="projects-container">
      <h1>My Projects</h1>

      <div className="projects-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.img} alt={project.title} className="project-img" />
            <h2>{project.title}</h2>
            <p>{project.desc}</p>

            <div className="project-buttons">
              <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
              <a href={project.code} target="_blank" rel="noreferrer">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
