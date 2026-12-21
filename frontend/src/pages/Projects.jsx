
import { useEffect, useState } from "react";
import {
    Code2,
    ExternalLink
} from "lucide-react";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [expandedProjects, setExpandedProjects] = useState([]);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch(
                    "https://my-portfolio-backend-g766.onrender.com/api/projects"
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error("Unable to load projects");
                }

                setProjects(result.projects || []);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const toggleReadMore = (id) => {
        setExpandedProjects((prev) =>
            prev.includes(id)
                ? prev.filter((projectId) => projectId !== id)
                : [...prev, id]
        );
    };

    return (
        <section className="projects-section container">

            <div className="section-heading">
                <span className="accent">MY RECENT WORK</span>

                <h1>
                    My <span className="accent">Projects</span>
                </h1>

                <p>
                    Here are some projects I have developed
                    during my learning and internship journey.
                </p>
            </div>

            {loading && <p>Loading projects...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && projects.length === 0 && (
                <p>No projects available yet.</p>
            )}

            <div className="projects-grid">

                {projects.map((project) => {
                    const isExpanded = expandedProjects.includes(project._id);

                    return (
                        <div className="project-card" key={project._id}>

                            <div className="project-icon">
                                <Code2 size={30} />
                            </div>

                            {project.image && (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-image"
                                />
                            )}

                            <h2>{project.title}</h2>

                            <p className={`project-description ${isExpanded ? "expanded" : ""}`}>
                                {project.description}
                            </p>

                            {project.description?.length > 150 && (
                                <button
                                    className="read-more-btn"
                                    onClick={() => toggleReadMore(project._id)}
                                >
                                    {isExpanded ? "Show Less" : "Read More"}
                                </button>
                            )}

                            <div className="project-technologies">
                                {project.technologies.map((tech, index) => (
                                    <span key={index}>{tech}</span>
                                ))}
                            </div>

                            <div className="project-footer">

                                {project.githubLink && (
                                    <a
                                        href={project.githubLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="github-btn"
                                    >
                                        <Code2 size={18} />
                                        View Source Code
                                        <ExternalLink size={15} />
                                    </a>
                                )}

                            </div>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}

export default Projects;
