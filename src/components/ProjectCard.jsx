import { memo, useMemo } from "react";
import { FaGithub, FaExternalLinkAlt, FaFolder } from "react-icons/fa";
import ScrollRevealText from "./ScrollRevealText";
import { resolveSingleProjectBackground } from "../utils/projectNatureBg";
import "../styles/ProjectCard.css";

function ProjectCard({ project, index = 0, assignedBg = null }) {
  // Use pre-resolved adjacent-safe background or resolve deterministically by project ID/metadata
  const natureBg = useMemo(
    () => assignedBg || resolveSingleProjectBackground(project),
    [assignedBg, project]
  );

  const displayNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className="project-card"
      style={{ "--card-accent": natureBg?.accent }}
    >
      {/* Dynamic Hover-Reveal Nature Background Layer */}
      {natureBg && (
        <div className="project-bg-layer" aria-hidden="true">
          <img
            src={natureBg.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="project-bg-img"
          />
          <div className="project-bg-scrim" />
        </div>
      )}

      {/* Card Content */}
      <div className="project-card-content">
        {/* Top Header */}
        <div className="card-top-bar">
          <div className="project-folder-icon">
            <FaFolder />
          </div>

          <span className="project-number">{displayNumber}</span>
        </div>

        {/* Project Title */}
        <h3 className="project-title">{project.title}</h3>

        {/* Description with Scroll-Driven Word Reveal */}
        <ScrollRevealText
          as="p"
          className="project-description"
          triggerSelector="#projects"
          start="top 75%"
          end="bottom 50%"
        >
          {project.description}
        </ScrollRevealText>

        {/* Technologies Used */}
        {Array.isArray(project.technologies) && project.technologies.length > 0 && (
          <div className="tech-container">
            {project.technologies.map((tech, tIdx) => (
              <span className="tech-badge" key={tIdx}>
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Card Actions */}
        <div className="card-footer">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="github-action-btn"
            >
              <FaGithub className="btn-icon" />
              <span>Source Code</span>
              <FaExternalLinkAlt className="btn-ext" />
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="github-action-btn live-demo-btn"
            >
              <span>Live Demo</span>
              <FaExternalLinkAlt className="btn-ext" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
