/*
 * File name: Contact.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-28
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../components/style.css'; 

function Contact() {
  const navigate = useNavigate();

  // To hold fields
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', 
    contactNumber: '', email: '', message: ''
  });

  const handleChange = (e) => {
    // To replace only changed fields
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submitted:", formData);
    alert("Your message has been submitted successfully!");

    navigate("/"); 
  };

  return (
    <div>
      <section>
        <h1 className="section-title">Contact Me</h1>

        <div className="contact-grid">
          <div className="link-card">
            <h3>Contact Information</h3>
            <p><strong>Name:</strong> Fu Hanxue</p>
            <p><strong>Email:</strong> cinsnx@163.com</p>
            <p><strong>Phone:</strong> +86 188 3351 5355</p>
            <p><strong>Location:</strong> Suzhou, Jiangsu, China</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="firstName"      
            placeholder="First Name" required 
            value={formData.firstName} onChange={handleChange} />
            <input type="text" name="lastName" 
            placeholder="Last Name" required 
            value={formData.lastName} onChange={handleChange} />
            <input type="tel" name="contactNumber" 
            placeholder="Contact Number" 
            value={formData.contactNumber} onChange={handleChange} />
            <input type="email" name="email" 
            placeholder="Email Address" required 
            value={formData.email} onChange={handleChange} />
            
            <textarea name="message" placeholder="Your Message" required 
            value={formData.message} onChange={handleChange} />

            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}
  
export default Contact;