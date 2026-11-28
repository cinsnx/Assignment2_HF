/*
 * File name: Education.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import '../components/style.css'; 

function Education() {
  return (
    <div>
      <section>
        <h1 className="section-title">Education & Qualifications</h1>
        <div className="education-grid">
          <div className="link-card">
            <h3>Diploma in Software Engineering Technician</h3>
            <p><strong>Institution:</strong> Suzhou Centennial College</p>
            <p><strong>Location:</strong> Suzhou, Jiangsu, China</p>
            <p><strong>Dates:</strong> Sep 2024 - Jun 2027 (Expected)</p>
            <p><strong>Relevant Coursework:</strong> Web Application Development, Web Interface Design
            </p>
          </div>
          
          <div className="link-card">
            <h3>Professional Certifications</h3>
            <p><strong>Certification:</strong> NCRE Level 1 Certificate</p>
            <p><strong>Issuing Organization:</strong> Computer Examination Center</p>
            <p><strong>Year:</strong> 2025</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Education;