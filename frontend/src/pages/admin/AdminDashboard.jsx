
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Mail, RefreshCw } from "lucide-react";

function AdminDashboard() {
    const navigate = useNavigate();

    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [projects, setProjects] = useState([]);
    const [projectLoading, setProjectLoading] = useState(false);
    const [projectError, setProjectError] = useState("");
    const [showProjectForm, setShowProjectForm] = useState(false);
    const [editingProject, setEditingProject] = useState(null);

    const fetchMessages = async () => {
        try {
            setLoading(true);
            setError("");

            const token = sessionStorage.getItem("adminToken");

            const response = await fetch(
                "https://my-portfolio-backend-g766.onrender.com/api/admin/messages",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch messages");
            }

            setMessages(result.messages || []);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };
    const fetchProjects = async () => {
        try {
            setProjectLoading(true);
            setProjectError("");

            const response = await fetch(
                "https://my-portfolio-backend-g766.onrender.com/api/projects"
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to fetch projects");
            }

            setProjects(result.projects || []);
        } catch (error) {
            setProjectError(error.message);
        } finally {
            setProjectLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
        fetchProjects();
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem("adminToken");
        navigate("/admin/login");
    };
    const handleAddProject = async (e) => {
        e.preventDefault();

        try {
            setProjectError("");

            const token = sessionStorage.getItem("adminToken");
            const formData = new FormData(e.target);

            const response = await fetch(
                "https://my-portfolio-backend-g766.onrender.com/api/projects",
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to add project");
            }

            alert("Project added successfully!");

            e.target.reset();
            setShowProjectForm(false);
            fetchProjects();

        } catch (error) {
            setProjectError(error.message);
        }
    };

    const handleUpdateProject = async (e) => {
        e.preventDefault();

        try {
            setProjectError("");

            const token = sessionStorage.getItem("adminToken");
            const formData = new FormData(e.target);

            const response = await fetch(
                `https://my-portfolio-backend-g766.onrender.com/api/projects/${editingProject._id}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                    body: formData
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to update project");
            }

            alert("Project updated successfully!");

            setEditingProject(null);
            fetchProjects();

        } catch (error) {
            setProjectError(error.message);
        }
    };

    const handleDeleteProject = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (!confirmDelete) return;

        try {
            const token = sessionStorage.getItem("adminToken");

            const response = await fetch(
                `https://my-portfolio-backend-g766.onrender.com/api/projects/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to delete project");
            }

            setProjects((previousProjects) =>
                previousProjects.filter((project) => project._id !== id)
            );

            alert("Project deleted successfully!");

        } catch (error) {
            setProjectError(error.message);
        }
    };
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this message?"
        );

        if (!confirmDelete) return;

        try {
            const token = sessionStorage.getItem("adminToken");

            const response = await fetch(
                `https://my-portfolio-backend-g766.onrender.com/api/admin/messages/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to delete message");
            }

            setMessages((previousMessages) =>
                previousMessages.filter((item) => item._id !== id)
            );
        } catch (error) {
            alert(error.message);
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            const token = sessionStorage.getItem("adminToken");

            const response = await fetch(
                `https://my-portfolio-backend-g766.onrender.com/api/admin/messages/${id}/read`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Failed to update message");
            }

            setMessages((previousMessages) =>
                previousMessages.map((item) =>
                    item._id === id
                        ? { ...item, isRead: true }
                        : item
                )
            );

        } catch (error) {
            alert(error.message);
        }
    };


    return (
        <section className="admin-dashboard">
            <div className="admin-dashboard-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Manage your portfolio messages.</p>
                </div>

                <div className="admin-actions">
                    <button onClick={fetchMessages}>
                        <RefreshCw size={18} /> Refresh
                    </button>

                    <button onClick={handleLogout}>
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </div>


            <div className="admin-stats">
                <Mail size={25} />

                <div>
                    <h2>{messages.length}</h2>
                    <p>Total Messages</p>
                </div>

                <div className="unread-counter">
                    <h2>
                        {messages.filter((item) => !item.isRead).length}
                    </h2>
                    <p>Unread Messages</p>
                </div>
            </div>


            <div className="messages-toolbar">
                <h2 className="messages-heading">Contact Messages</h2>

                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="admin-search-input"
                />
            </div>

            {loading && <p>Loading messages...</p>}

            {error && <p className="admin-error">{error}</p>}

            {!loading && !error && messages.length === 0 && (
                <p>No messages available.</p>
            )}

            {!loading && !error && messages.length > 0 &&
                messages.filter((item) =>
                    item.name.toLowerCase().includes(search.toLowerCase()) ||
                    item.email.toLowerCase().includes(search.toLowerCase())
                ).length === 0 && (
                    <p className="no-search-results">
                        No matching messages found.
                    </p>
                )
            }

            {!loading && !error && messages
                .filter((item) =>
                    item.name.toLowerCase().includes(search.toLowerCase()) ||
                    item.email.toLowerCase().includes(search.toLowerCase())
                )
                .map((item) => (
                    <div className="admin-message-card" key={item._id}>
                        <h3>{item.name}</h3>

                        <div className="message-status-row">
                            {item.isRead ? (
                                <span className="read-badge">Read</span>
                            ) : (
                                <>
                                    <span className="unread-badge">Unread</span>

                                    <button
                                        className="mark-read-btn"
                                        onClick={() => handleMarkAsRead(item._id)}
                                    >
                                        Mark as Read
                                    </button>
                                </>
                            )}
                        </div>

                        <p><strong>Email:</strong> {item.email}</p>
                        <p><strong>Subject:</strong> {item.subject}</p>
                        <p>{item.message}</p>
                        <div className="admin-message-footer">
                            <small>
                                {new Date(item.createdAt).toLocaleString()}
                            </small>

                            <button
                                className="delete-message-btn"
                                onClick={() => handleDelete(item._id)}
                            >
                                Delete Message
                            </button>
                        </div>
                    </div>

                ))}
            <div className="project-management-section">

                <div className="project-management-header">
                    <div>
                        <h2>Project Management</h2>
                        <p>Add and manage your portfolio projects.</p>
                    </div>

                    <button
                        onClick={() => setShowProjectForm(!showProjectForm)}
                    >
                        {showProjectForm ? "Cancel" : "+ Add Project"}
                    </button>
                </div>

                {projectError && (
                    <p className="admin-error">{projectError}</p>
                )}

                {showProjectForm && (
                    <form onSubmit={handleAddProject} encType="multipart/form-data">

                        <input
                            type="text"
                            name="title"
                            placeholder="Project Title"
                            required
                        />

                        <textarea
                            name="description"
                            placeholder="Project Description"
                            required
                        />

                        <input
                            type="text"
                            name="technologies"
                            placeholder="Technologies (React, Node.js, MongoDB)"
                            required
                        />

                        <input
                            type="url"
                            name="githubLink"
                            placeholder="GitHub URL"
                        />



                        <label>Project Image</label>

                        <input
                            type="file"
                            name="image"
                            accept="image/png,image/jpeg,image/webp"
                            required
                        />

                        <button type="submit">Save Project</button>

                    </form>

                )}

                {editingProject && (
                    <form
                        onSubmit={handleUpdateProject}
                        encType="multipart/form-data"
                        className="edit-project-form"
                    >
                        <h3>Edit Project</h3>

                        <input
                            type="text"
                            name="title"
                            defaultValue={editingProject.title}
                            placeholder="Project Title"
                            required
                        />

                        <textarea
                            name="description"
                            defaultValue={editingProject.description}
                            placeholder="Project Description"
                            required
                        />

                        <input
                            type="text"
                            name="technologies"
                            defaultValue={editingProject.technologies.join(", ")}
                            placeholder="Technologies"
                            required
                        />

                        <input
                            type="url"
                            name="githubLink"
                            defaultValue={editingProject.githubLink}
                            placeholder="GitHub URL"
                        />

                        <label>Replace Project Image (Optional)</label>

                        <input
                            type="file"
                            name="image"
                            accept="image/png,image/jpeg,image/webp"
                        />

                        <button type="submit">
                            Update Project
                        </button>

                        <button
                            type="button"
                            onClick={() => setEditingProject(null)}
                        >
                            Cancel
                        </button>
                    </form>
                )}

                <div className="admin-project-list">

                    <h3>Existing Projects ({projects.length})</h3>

                    {projectLoading && <p>Loading projects...</p>}

                    {!projectLoading && projects.length === 0 && (
                        <p>No projects added yet.</p>
                    )}

                    <div className="admin-project-grid">
                        {projects.map((project) => (
                            <div className="admin-project-card" key={project._id}>

                                <img
                                    src={project.image}
                                    alt={project.title}
                                />

                                <div className="admin-project-info">
                                    <h3>{project.title}</h3>

                                    <p>{project.description}</p>

                                    <button
                                        className="edit-project-btn"
                                        onClick={() => setEditingProject(project)}
                                    >
                                        Edit Project
                                    </button>
                                    <button
                                        className="delete-project-btn"
                                        onClick={() => handleDeleteProject(project._id)}
                                    >
                                        Delete Project
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </section>


    );
}

export default AdminDashboard;
