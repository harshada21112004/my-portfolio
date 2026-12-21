
function Footer() {
    return (
        <footer className="main-footer">

            <div className="footer-container">

                <div className="footer-top">

                    <div className="footer-brand">
                        <h2>
                            Harshada<span>.</span>
                        </h2>

                        <p>
                            MERN Stack Developer passionate about
                            building modern, responsive and
                            user-friendly web applications.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>

                        <a href="/">Home</a>
                        <a href="/about">About</a>
                        <a href="/skills">Skills</a>
                        <a href="/projects">Projects</a>
                        <a href="/contact">Contact</a>
                    </div>

                    <div className="footer-connect">
                        <h3>Let's Connect</h3>

                        <a href="mailto:harshadachaudhari@gmail.com">
                            ✉ Email Me
                        </a>

                        <a
                            href="https://github.com/harshada21112004"
                            target="_blank"
                            rel="noreferrer"
                        >
                            ◈ GitHub
                        </a>

                        <a
                            href="https://www.linkedin.com/in/harshada-chaudhari-16aa333a8"
                            target="_blank"
                            rel="noreferrer"
                        >
                            in LinkedIn
                        </a>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © 2026 Harshada. All rights reserved.
                    </p>

                    <a href="#top" className="back-to-top">
                        ↑ Back to Top
                    </a>
                </div>

            </div>

        </footer>
    );
}

export default Footer;
