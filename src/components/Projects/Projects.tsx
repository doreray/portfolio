
import { useEffect, useState } from 'react'
import type { Project } from '../../types/project'
import { projects } from '../../data/projects'
import ProjectPlanet from '../ProjectPlanet'
import './Projects.css'

function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    setImageIndex(0)
  }, [selected])

  const projectImages = selected?.images?.length
    ? selected.images
    : selected?.imageUrl
      ? [selected.imageUrl]
      : []

  const moveImage = (direction: number) => {
    if (projectImages.length < 2) return

    setImageIndex((current) =>
      Math.min(
        projectImages.length - 1,
        Math.max(0, current + direction),
      ),
    )
  }

  // Keep the active image as the rightmost dot after image 5.
  const dotStartIndex = Math.max(0, imageIndex - 4)

  const dotIndexes = projectImages
    .slice(dotStartIndex, dotStartIndex + 5)
    .map((_, index) => dotStartIndex + index)

  const showLeftDotArrow = dotStartIndex > 0
  const showRightDotArrow =
    imageIndex < 5 && projectImages.length > 5

  return (
    <section className="projects" id="projects">
      {selected && (
        <button
          type="button"
          className="dock-backdrop"
          onClick={() => setSelected(null)}
          aria-label="Close project details"
        />
      )}

      <div className="section-heading">
        <p className="eyebrow">Portfolio / Projects</p>
        <h2>Things I've Built</h2>
        <p>
          A selection of personal, academic, and collaborative projects.
        </p>
      </div>

      <div className="star-field" aria-label="Project selection">
        {projects.map((project) => (
          <ProjectPlanet
            key={project.name}
            project={project}
            selected={selected?.name === project.name}
            onSelect={() => setSelected(project)}
          />
        ))}
      </div>

      <aside
        className={`dock ${selected ? 'dock-open' : ''}`}
        aria-live="polite"
      >
        {selected ? (
          <>
            <div className="dock-status">
              <span>Project Details</span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
              >
                ×
              </button>
            </div>

            <p className="project-sector">{selected.sector}</p>

            <h3>{selected.name}</h3>

            <div className="project-media">
              {projectImages.length ? (
                <>
                  <img
                    src={projectImages[imageIndex]}
                    alt={`${selected.name} preview ${imageIndex + 1}`}
                  />

                  {projectImages.length > 1 && (
                    <>
                      {imageIndex > 0 && (
                        <button
                          type="button"
                          className="carousel-arrow carousel-arrow-left"
                          onClick={() => moveImage(-1)}
                          aria-label="Previous project image"
                        >
                          ‹
                        </button>
                      )}

                      {imageIndex < projectImages.length - 1 && (
                        <button
                          type="button"
                          className="carousel-arrow carousel-arrow-right"
                          onClick={() => moveImage(1)}
                          aria-label="Next project image"
                        >
                          ›
                        </button>
                      )}
                    </>
                  )}

                  {projectImages.length > 1 && (
                    <div className="carousel-navigation">
                      {showLeftDotArrow && (
                        <button
                          type="button"
                          className="carousel-dots-more carousel-dots-more-left"
                          onClick={() =>
                            setImageIndex(Math.max(4, imageIndex - 5))
                          }
                          aria-label="Previous group of images"
                        >
                          ‹
                        </button>
                      )}

                      <div className="carousel-dots" aria-label="Project image position">
                        {dotIndexes.map((projectIndex) => (
                          <button
                            type="button"
                            key={projectIndex}
                            className={
                              projectIndex === imageIndex ? 'active' : ''
                            }
                            onClick={() => setImageIndex(projectIndex)}
                            aria-label={`Show project image ${projectIndex + 1}`}
                            aria-current={
                              projectIndex === imageIndex ? 'true' : undefined
                            }
                          />
                        ))}
                      </div>

                      {showRightDotArrow && (
                        <button
                          type="button"
                          className="carousel-dots-more carousel-dots-more-right"
                          onClick={() => setImageIndex(5)}
                          aria-label="Next group of images"
                        >
                          ›
                        </button>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <span>Project image</span>
              )}
            </div>

            <div className="project-copy">
              <p className="project-description">
                {selected.description}
              </p>

              <div className="tech-list">
                {selected.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            {(selected.githubUrl ||
              selected.websiteUrl ||
              selected.presentationUrl) && (
              <div className="project-links">
                {selected.githubUrl && (
                  <a
                    className="project-redirect"
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>GitHub</span>
                    <span className="redirect-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}

                {selected.websiteUrl && (
                  <a
                    className="project-redirect"
                    href={selected.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Project Website</span>
                    <span className="redirect-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}

                {selected.presentationUrl && (
                  <a
                    className="project-redirect"
                    href={selected.presentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Presentation</span>
                    <span className="redirect-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="dock-empty">
            Select a project to learn more.
          </p>
        )}
      </aside>
    </section>
  )
}

export default Projects
