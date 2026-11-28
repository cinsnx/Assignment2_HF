/*
 * File name: Home.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import { Link } from "react-router-dom";
import Content from "../components/Content";
import '../components/style.css'; 

function Home() {
    return (
      <div>
        <section className="hero">
          <div className="hero-text">
              <p className="hero-greeting">Hello, welcome to my website! This is</p>
              <h1 className="hero-name">Fu Hanxue</h1>
              <p className="hero-tagline">
                  I'm specializing in full-stack web 
                  development, desktop applications, and system modeling.
              </p>

              <div className="hero-actions">
                  <Link to="/about" className="btn">About Me</Link>
                  <Link to="/projects" className="btn">View My Projects</Link>
              </div>
          </div>

          <div className="hero-visual">
              <img src="/images/snlogo.png" alt="my logo" className="hero-logo" />
          </div>
        </section>

        <section className="mission">
          <h2 className="section-title">My Mission</h2>
          <ul>
              <li>
                  <p className="mission-text">
                      To design and develop software that 
                      solves real problems and feels effortless to use.
                  </p>
              </li>
              <li>
                  <p className="mission-text">
                      To write maintainable code and 
                      pay attention to the small details that make it last.
                  </p>
              </li>
              <li>
                  <p className="mission-text">
                      To keep learning new knowledge continuously 
                      and turn it into better, simpler work.
                  </p>
              </li>
          </ul>
        </section>

        <Content />
      </div>
    );
  }
  
export default Home;