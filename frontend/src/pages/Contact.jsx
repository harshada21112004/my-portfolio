
import { useState } from "react";

import {
    Mail,
    MapPin,
    Code2,
    ExternalLink,
    Send
} from "lucide-react";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({
        type: "",
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setStatus({ type: "", message: "" });

        try {
            const response = await fetch(
                "https://my-portfolio-backend-g766.onrender.com/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to send message."
                );
            }

            setStatus({
                type: "success",
                message: "Message sent successfully!"
            });

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            setStatus({
                type: "error",
                message: error.message || "Something went wrong."
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-section container">

            <div className="section-heading">
                <span className="accent">GET IN TOUCH</span>

                <h1>
                    Contact <span className="accent">Me</span>
                </h1>

                <p>
                    Have an internship opportunity or want to connect?
                    Feel free to contact me.
                </p>
            </div>

            <div className="contact-content">

                {/* Contact Information */}

                <div className="contact-info">

                    <h2>Let's Connect</h2>

                    <p>
                        I am currently looking for internship opportunities
                        in web development. Let's discuss how I can
                        contribute to your team.
                    </p>

                    <div className="contact-detail">
                        <Mail />
                        <div>
                            <strong>Email</strong>
                            <a href="mailto:harshadachaudhari@gmail.com">
                                harshadachaudhari@gmail.com
                            </a>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <MapPin />
                        <div>
                            <strong>Location</strong>
                            <span>Dhule, Maharashtra</span>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <ExternalLink />
                        <div>
                            <strong>LinkedIn</strong>
                            <a
                                href="https://www.linkedin.com/in/harshada-chaudhari-16aa333a8"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Connect with me
                            </a>
                        </div>
                    </div>

                    <div className="contact-detail">
                        <Code2 />
                        <div>
                            <strong>GitHub</strong>
                            <a
                                href="https://github.com/harshada21112004"
                                target="_blank"
                                rel="noreferrer"
                            >
                                View my repositories
                            </a>
                        </div>
                    </div>

                </div>

                {/* Contact Form */}

                <form className="contact-form" onSubmit={handleSubmit}>

                    <h2>Send Me a Message</h2>

                    <label htmlFor="name">Your Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                    />

                    <label htmlFor="email">Your Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="subject">Subject</label>
                    <input
                        id="subject"
                        type="text"
                        name="subject"
                        placeholder="Enter subject"
                        value={formData.subject}
                        onChange={handleChange}
                        maxLength={150}
                        required
                    />

                    <label htmlFor="message">Your Message</label>
                    <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="Write your message..."
                        value={formData.message}
                        onChange={handleChange}
                        maxLength={2000}
                        required
                    />

                    {status.message && (
                        <p
                            role="status"
                            style={{
                                color: status.type === "success"
                                    ? "green"
                                    : "red"
                            }}
                        >
                            {status.message}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                        {!loading && <Send size={18} />}
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Contact;
