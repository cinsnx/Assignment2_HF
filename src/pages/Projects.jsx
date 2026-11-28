/*
 * File name: Projects.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import '../components/style.css'; 

function Projects() {
  return (
    <div>
      <section>
        <h1 className="section-title">My Projects</h1>

        <div className="link-grid">
          {/* <!-- Project 1: Budget Tracker --> */}
          <div className="link-card">
              <img src="/images/project-budget.png" alt="Budget Tracker System" />
              <h3>Budget Tracker System</h3>
              <p><strong>Role:</strong> System Analyst</p>
              <p>
                  Designed a web-based financial management system for small teams. 
                  Delivered a full Software Requirements Specification (SRS) and detailed 
                  UML models (use cases, class diagrams, state diagrams).
              </p>
              <p><strong>Outcome:</strong> 
                  Streamlined multi-level approval workflows with 
                  automated threshold alerts and data visualization dashboards.</p>
          </div>

          {/* <!-- Project 2: Student Manager WPF --> */}
          <div className="link-card">
              <img src="/images/project-wpf.png" alt="Student Manager WPF" />
              <h3>Student Manager WPF</h3>
              <p><strong>Role:</strong> Desktop App Developer</p>
              <p>
                  Built a C# and WPF (XAML) desktop application for managing student records. 
                  Implemented robust CRUD operations with data binding, input validation, 
                  and duplicate ID rejection.
              </p>
              <p><strong>Outcome:</strong> 
                  Provided a responsive desktop interface that 
                  ensures data integrity and clear user feedback.</p>
          </div>

          {/* <!-- Project 3: Anti-Drug Campaign --> */}
          <div className="link-card">
              <img src="/images/project-antidrug.png" alt="Anti-Drug Campaign" />
              <h3>Anti-Drug Campaign</h3>
              <p><strong>Role:</strong> Front-end Web Developer</p>
              <p>
                  Created a static awareness campaign website focusing on the harms 
                  caused by drug abuse and illicit trafficking.
                  Integrated custom CSS animations (keyframes), 
                  responsive navigation, and audio elements.
              </p>
              <p><strong>Outcome:</strong> 
                  Delivered an engaging and impactful user experience 
                  with animated components and organized content layout.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
  
export default Projects;