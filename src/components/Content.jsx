/*
 * File name: Content.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import { Link } from "react-router-dom";
import './style.css';

function Content() {
    return (
        <section>
            <h2 className="section-title">Explore My Work</h2>
            <div className="link-grid">
                <Link to="/projects" className="link-card">
                    <h3>Projects</h3>
                    <p>See the projects I have built.</p>
                </Link>
                <Link to="/services" className="link-card">
                    <h3>Services</h3>
                    <p>Find out what I can help you.</p>
                </Link>
                <Link to="/education" className="link-card">
                    <h3>Education</h3>
                    <p>Explore my education experience.</p>
                </Link>
                <Link to="/contact" className="link-card">
                    <h3>Contact Me</h3>
                    <p>Let's get in touch!</p>
                </Link>
            </div>
        </section>
    );
}

export default Content;