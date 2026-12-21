
import {
    GraduationCap,
    Code2,
    BriefcaseBusiness,
    MapPin
} from "lucide-react";

function About() {
    return (
        <section className="about-section container">

            <div className="section-heading">
                <span className="accent">GET TO KNOW ME</span>
                <h1>About <span className="accent">Me</span></h1>
                <p>A little introduction about my journey and passion.</p>
            </div>

            <div className="about-content">

                <div className="about-text">
                    <h2>I'm Harshada Chaudhari</h2>

                    <h3>Aspiring MERN Stack Developer</h3>

                    <p>
                        I am currently pursuing my Master of Computer
                        Applications (MCA) and passionate about web
                        development and modern technologies.
                    </p>

                    <p>
                        I enjoy creating responsive and user-friendly
                        applications using React.js and exploring backend
                        development with Node.js, Express.js and MongoDB.
                    </p>

                    <p>
                        My goal is to gain practical industry experience,
                        improve my development skills and contribute to
                        real-world projects.
                    </p>

                    <div className="about-details">

                        <div className="detail-item">
                            <GraduationCap />
                            <div>
                                <strong>Education</strong>
                                <span>MCA (2025–2027)</span>
                            </div>
                        </div>

                        <div className="detail-item">
                            <Code2 />
                            <div>
                                <strong>Specialization</strong>
                                <span>Web Development</span>
                            </div>
                        </div>

                        <div className="detail-item">
                            <BriefcaseBusiness />
                            <div>
                                <strong>Availability</strong>
                                <span>Open to Internship</span>
                            </div>
                        </div>

                        <div className="detail-item">
                            <MapPin />
                            <div>
                                <strong>Location</strong>
                                <span>Jalgaon, Maharashtra</span>
                            </div>
                        </div>

                    </div>

                </div>

                <div className="about-card">
                    <div className="about-card-icon">
                        <Code2 size={55} />
                    </div>

                    <h2>My Developer Journey</h2>

                    <p>
                        Learning, building and improving every day.
                    </p>

                    <div className="journey-line">
                        <span>HTML & CSS</span>
                        <span>JavaScript</span>
                        <span>React.js</span>
                        <span>MERN Stack</span>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default About;
