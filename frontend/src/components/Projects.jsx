import { useState } from "react";
import { PROJECTS } from "../data/projects";
import { useReveal } from "../hooks/useReveal";
import "../Projects.css";


function getYouTubeEmbedUrl(value) {
    if (!value) return null;

    try {
        const url = new URL(value);
        const host = url.hostname.toLowerCase();
        const parts = url.pathname.split("/").filter(Boolean);
        let videoId = null;

        if (host === "youtu.be" || host === "www.youtu.be") {
            videoId = parts[0];
        } else if (
            [
                "youtube.com",
                "www.youtube.com",
                "m.youtube.com",
                "youtube-nocookie.com",
                "www.youtube-nocookie.com",
            ].includes(host)
        ) {
            if (parts[0] === "watch") {
                videoId = url.searchParams.get("v");
      
            } else if (["embed", "shorts", "live"].includes(parts[0])) {
                videoId = parts[1];
            }
        }

        if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId || "")) {
            return null;
        }

        return `https://www.youtube-nocookie.com/embed/${videoId}`;
    } catch {
        return null;
    }
}

function MediaViewer({ project, media }) {
    const [mediaIndex, setMediaIndex] = useState(0);

    const hasMedia = media.length > 0;
    const current = hasMedia ? media[mediaIndex] : null;

    const mediaSource = current?.url || current?.file;

    const youtubeEmbed =
        current?.media_type === "video"
            ? getYouTubeEmbedUrl(mediaSource)
            : null;

    const prevMedia = (e) => {
        e.stopPropagation();
        setMediaIndex((i) => (i - 1 + media.length) % media.length);
    };

    const nextMedia = (e) => {
        e.stopPropagation();
        setMediaIndex((i) => (i + 1) % media.length);
    };

    const goToMedia = (i, e) => {
        e.stopPropagation();
        setMediaIndex(i);
    };

    return (
        <div className="project-media">
            {mediaSource ? (
                current.media_type === "video" ? (
                    youtubeEmbed ? (
                        <iframe
                            key={current.id}
                            src={youtubeEmbed}
                            title={
                                current.caption ||
                                `${project.title} video`
                            }
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            loading="lazy"
                        />
                    ) : (
                        <video
                            key={current.id}
                            src={mediaSource}
                            controls
                            playsInline
                            preload="metadata"
                        />
                    )
                ) : (
                    <img
                        key={current.id}
                        src={mediaSource}
                        alt={
                            current.caption ||
                            `${project.title} preview`
                        }
                        loading="lazy"
                    />
                )
            ) : (
                <div className="project-media-placeholder">
                    {project.title?.charAt(0) || "?"}
                </div>
            )}

            {media.length > 1 && (
                <>
                    <button
                        type="button"
                        className="media-nav-btn media-nav-prev"
                        onClick={prevMedia}
                        aria-label="Previous media"
                    >
                        ‹
                    </button>

                    <button
                        type="button"
                        className="media-nav-btn media-nav-next"
                        onClick={nextMedia}
                        aria-label="Next media"
                    >
                        ›
                    </button>

                    <div className="media-dots">
                        {media.map((m, i) => (
                            <button
                                type="button"
                                key={m.id}
                                className={`media-dot ${
                                    i === mediaIndex ? "active" : ""
                                }`}
                                onClick={(e) => goToMedia(i, e)}
                                aria-label={`Show media ${i + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}

            {current?.caption && (
                <span className="media-caption">
                    {current.caption}
                </span>
            )}
        </div>
    );
}

function ProjectCard({ project, index, featured, stagger }) {
    const [revealRef, isVisible] = useReveal({ threshold: 0.15 });

    const setRefs = (node) => {
        revealRef.current = node;
    };

    const media = project.media || [];

    return (
        <div
            className={`project-box reveal-up ${isVisible ? "in-view" : ""} ${
                featured ? "featured" : ""
            }`}
            style={{ "--stagger": stagger }}
            ref={setRefs}
        >

            <MediaViewer project={project} media={media} />

            <div className="project-body">
                {featured && <span className="featured-badge">Featured Project</span>}

                <div className="project-number">
                    {String(index + 1).padStart(2, "0")}
                </div>

                <div className="project-info">
                    <h3>{project.title}</h3>
                    <span>{project.technologies}</span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-links">
    {project.github_url && (
        <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
        >
            GitHub <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg>
        </a>
    )}

    {project.live_url && (
        <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
        >
            Live Demo <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg>
        </a>
    )}

    {Array.isArray(project.links) &&
        project.links
            .filter(
                (link) =>
                    link.url &&
                    /^https?:\/\//i.test(link.url)
            )
            .map((link) => (
                <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    {link.label} <svg className="ed-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg>
                </a>
            ))}
</div>
            </div>
        </div>
    );
}

function Projects() {
    const [headerRef, headerVisible] = useReveal();
    const projects = PROJECTS;

    return (
        <section id="projects" className="projects-section">





            <div
                className={`projects-header reveal-up ${headerVisible ? "in-view" : ""}`}
                ref={headerRef}
            >
                <p>03 / MY WORK</p>
                <h2>Selected <em>projects.</em></h2>
            </div>

            {projects.length === 0 ? (
                <p className="projects-empty">New projects are on the way.</p>
            ) : (
                <div className="projects-list">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            featured={project.featured || (index === 0 && !projects.some(p => p.featured))}
                            stagger={index === 0 ? 0 : (index - 1) % 2}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Projects;