/*
 * File name: About.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import { Link } from "react-router-dom";
import '../components/style.css'; 

function About() {
    return (
      <div>
        <section className="hero">
          <div className="hero-text">
            <p className="hero-greeting">About Me</p>
            <h1 className="hero-name">Fu Hanxue</h1>
            <ul className="hero-major">
                <li>Suzhou Centennial College</li>
                <li>Software Engineering Technician</li>
            </ul>
            <p className="hero-tagline">
                I'm a Software Engineering Technician student who enjoys turning ideas
                into working web and desktop applications. I care about clean code, clear 
                interfaces, and continuously improving my craft through system analysis and UI design.
            </p>

            <div className="hero-actions">
                <a href="/documents/resume.pdf" target="_blank" className="btn">
                    Download My Resume (PDF)
                </a>
                <Link to="/contact" className="btn">Contact Me</Link>
            </div>
        </div>

        <div className="hero-visual">
            <img src="/images/profile.jpg" alt="Portrait of Fu Hanxue" className="hero-logo" />
        </div>
      </section>
    </div>
  );
}
  
export default About;