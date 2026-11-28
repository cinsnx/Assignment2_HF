/*
 * File name: Header.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-26, 2026-11-28
 */

import { Link } from "react-router-dom";
import './Header.css';

function Header() {
    return (
        <nav className="navbar">
            <Link to="/" className="logo" aria-label="Home">
                <img src="/images/snlogo.png" alt=""/>
            </Link>

            {/* Links */}
            <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Me</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/education">Education</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact Me</Link></li>
            </ul>
        </nav>
    );
}

export default Header;