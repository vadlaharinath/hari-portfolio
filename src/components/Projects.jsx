import { memo, useMemo } from "react";
import ProjectCard from "./ProjectCard";
import ScrollRevealText from "./ScrollRevealText";
import projectsData from "../data/projectsData";
import { assignProjectBackgrounds } from "../utils/projectNatureBg";
import "../styles/Projects.css";

function Projects() {
  const assignedBackgrounds = useMemo(
    () => assignProjectBackgrounds(projectsData),
    []
  );

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <div className="section-tag">
            <span className="tag-dot" />
            <span>PORTFOLIO WORK</span>
          </div>

          <h2 className="projects-title">
            Featured <span className="projects-gradient">Projects</span>
          </h2>

          <ScrollRevealText
            as="p"
            className="projects-description"
            start="top 85%"
            end="bottom 55%"
          >
            A selection of modern web applications I've designed and engineered.
            Focused on clean architecture, scalable APIs, and intuitive user experiences.
          </ScrollRevealText>
        </div>

        {/* Projects Slider Track */}
        <div className="projects-slider-wrapper">
          <div className="projects-track">
            {/* First Set */}
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id ?? index}
                project={project}
                index={index}
                assignedBg={assignedBackgrounds[index]}
              />
            ))}

            {/* Duplicate Set For Smooth Infinite Loop */}
            {projectsData.map((project, index) => (
              <ProjectCard
                key={`dup-${project.id ?? index}`}
                project={project}
                index={index}
                assignedBg={assignedBackgrounds[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Projects);
