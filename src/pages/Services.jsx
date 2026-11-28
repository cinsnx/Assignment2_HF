/*
 * File name: Services.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import '../components/style.css'; 

function Services() {
  return (
    <div>
      <section>
        <h1 className="section-title">My Services</h1>
        <p className="mission-text">
          Here are the areas I can help with — from full web and desktop applications 
          to focused system analysis and UI improvements.
        </p>

        <div className="link-grid">
          <div className="link-card">
            <img src="/images/service-web.jpg" alt="Web development" />
            {/* https://unsplash.com/photos/a-computer-screen-with-a-bunch-of-code-on-it-ieic5Tq8YMk,
            Chris Ried */}
            <h3>Web Development</h3>
            <p>Responsive, modern websites and web applications built with HTML, CSS, JavaScript, and Node.js.</p>
          </div>

          <div className="link-card">
            <img src="/images/service-desktop.jpg" alt="Desktop application development" />
            {/* https://unsplash.com/photos/a-macbook-with-lines-of-code-on-its-screen-on-a-busy-desk-m_HRfLhgABo，
            Christopher Gower
            桌面软件开发（物理） */}
            <h3>Desktop App Development</h3>
            <p>Robust desktop applications using C# and WPF, featuring rich user interfaces and data validation.</p>
          </div>

          <div className="link-card">
            <img src="/images/service-analysis.jpg" alt="System analysis" />
            {/* https://unsplash.com/photos/graphical-user-interface--WXQm_NTK0U，
            Deng Xiang */}
            <h3>System Analysis &amp; Modeling</h3>
            <p>Complete software requirement specifications (SRS), UML diagrams, use cases, and database design.</p>
          </div>

          <div className="link-card">
            <img src="/images/service-ui.jpg" alt="UI UX design" />
            {/* https://unsplash.com/photos/digital-design-elements-on-a-purple-background-qOA1-UjXxSc,
            Creatvise */}
            <h3>UI/UX Design</h3>
            <p>Clean, accessible, and user-centric interfaces with custom CSS animations and responsive layouts.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
  
export default Services;