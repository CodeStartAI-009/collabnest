import React from "react";
import "../../styles/ProjectCard.css";

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <button>View Project</button>
    </div>
  );
};

export default ProjectCard;
