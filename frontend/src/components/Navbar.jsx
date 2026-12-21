
import { Code2, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Skills", path: "/skills" },
        { name: "Projects", path: "/projects" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className="navbar">
            <NavLink to="/" className="logo">
                <Code2 size={25} />
                <span>Harshada<span className="accent">.dev</span></span>
            </NavLink>

            <button
                className="menu-btn"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            <div className={`nav-links ${isOpen ? "active" : ""}`}>
                {links.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}

export default Navbar;
