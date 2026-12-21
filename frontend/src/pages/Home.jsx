import {
    ArrowRight,
    Download,
    Code2,
    ExternalLink
} from "lucide-react";

function Home() {
    return (
        <section className="hero container">

            <div className="hero-content">

                <p className="welcome">
                    <span className="accent">●</span> Welcome to my portfolio
                </p>

                <h1>
                    Hi, I'm <span className="accent">Harshada</span>
                </h1>

                <h2>
                    Aspiring MERN Stack Developer
                </h2>

                <p className="hero-description">
                    I'm an MCA student passionate about web development.
                    I enjoy building responsive, user-friendly web applications
                    and continuously learning new technologies.
                </p>

                <div className="hero-buttons">
                    <a href="/Projects" className="primary-btn">
                        View My Work <ArrowRight size={18} />
                    </a>

                    <a href="/Harshada_Resume.pdf" className="secondary-btn" download>
                        Download Resume <Download size={18} />
                    </a>
                </div>

                <div className="social-links">

                    <a
                        href="https://github.com/harshada21112004"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Code2 size={22} />
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com/in/harshada-chaudhari-16aa333a8"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <ExternalLink size={22} />
                        LinkedIn
                    </a>

                </div>

            </div>

            <div className="hero-image">
                <div className="profile-circle">
                    <Code2 size={100} />
                </div>
                <div className="floating-card">
                    <span className="accent">{"< />"}</span> Building for the web
                </div>
            </div>

        </section>
    );
}

export default Home;
