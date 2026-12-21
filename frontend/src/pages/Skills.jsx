
import {
    Code2,
    Palette,
    Database,
    Server,
    GitBranch,
    Globe
} from "lucide-react";

function Skills() {

    const skillCategories = [
        {
            title: "Frontend Development",
            icon: <Globe />,
            skills: ["HTML5", "CSS3", "JavaScript", "React.js"]
        },
        {
            title: "Backend Development",
            icon: <Server />,
            skills: ["Node.js", "Express.js", "REST APIs"]
        },
        {
            title: "Database",
            icon: <Database />,
            skills: ["MongoDB", "MySQL"]
        },
        {
            title: "Programming",
            icon: <Code2 />,
            skills: ["Java", "C++", "Python"]
        },
        {
            title: "Tools & Technologies",
            icon: <GitBranch />,
            skills: ["Git", "GitHub", "VS Code", "Postman"]
        },
        {
            title: "Web Design",
            icon: <Palette />,
            skills: ["Responsive Design", "CSS Flexbox", "CSS Grid"]
        }
    ];

    return (
        <section className="skills-section container">

            <div className="section-heading">
                <span className="accent">MY TECHNICAL EXPERTISE</span>
                <h1>My <span className="accent">Skills</span></h1>
                <p>Technologies and tools I use to build web applications.</p>
            </div>

            <div className="skills-grid">

                {skillCategories.map((category) => (

                    <div className="skill-card" key={category.title}>

                        <div className="skill-icon">
                            {category.icon}
                        </div>

                        <h2>{category.title}</h2>

                        <div className="skill-list">
                            {category.skills.map((skill) => (
                                <span key={skill} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}

export default Skills;
