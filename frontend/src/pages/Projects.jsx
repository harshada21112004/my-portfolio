
import { useEffect, useState } from "react";
import {
    Code2,
    ExternalLink
} from "lucide-react";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

                {projects.map((project) => (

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

                        <p>{project.description}</p>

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

                ))}

            </div>

        </section>
    );
}

export default Projects;
