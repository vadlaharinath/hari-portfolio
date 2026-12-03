import { memo, useMemo, useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaFolder, FaArrowRight } from "react-icons/fa";
import ScrollRevealText from "./ScrollRevealText";
import { resolveSingleProjectBackground } from "../utils/projectNatureBg";
import "../styles/ProjectCard.css";

function ProjectCard({ project, assignedBg = null }) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Use pre-resolved adjacent-safe background or resolve deterministically by project ID/metadata
  const natureBg = useMemo(
    () => assignedBg || resolveSingleProjectBackground(project),
    [assignedBg, project]
  );

  const overviewText = project.overview || project.description;

  const handleCardClick = (e) => {
    if (e.target.closest("a")) return;
    setIsFlipped((prev) => !prev);
  };

  return (
    <article
      className={`project-card ${isFlipped ? "is-flipped" : ""}`}
      style={{ "--card-accent": natureBg?.accent }}
      onClick={handleCardClick}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className="project-card-inner">
        {/* ================= FRONT FACE ================= */}
        <div className="project-card-face project-card-front">
          {/* Card Content */}
          <div className="project-card-content">
            <div>
              {/* Top Header */}
              <div className="card-top-bar">
                <div className="project-folder-icon">
                  <FaFolder />
                </div>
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
            </div>

            <div>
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
          </div>
        </div>

        {/* ================= BACK FACE (OVERVIEW) ================= */}
        <div className="project-card-face project-card-back">
          {/* Dynamic Nature Background Layer */}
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

          <div className="project-card-content project-back-content">
            <div>
              <div className="card-top-bar back-top-bar">
                <span className="overview-badge">Project Overview</span>
              </div>

              <h3 className="project-title project-back-title">{project.title}</h3>

              <p className="project-overview-text">{overviewText}</p>

              {Array.isArray(project.highlights) && project.highlights.length > 0 && (
                <ul className="project-highlights-list">
                  {project.highlights.slice(0, 3).map((item, hIdx) => (
                    <li key={hIdx} className="project-highlight-item">
                      <FaArrowRight className="highlight-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="card-footer back-card-footer">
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
        </div>
      </div>
    </article>
  );
}

export default memo(ProjectCard);
