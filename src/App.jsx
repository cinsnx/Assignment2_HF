/*
 * File name: App.jsx
 * Student's Name: Fu Hanxue
 * StudentID: 2024110520
 * Date: 2026-11-26
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from './components/Header';
import Footer from './components/Footer';
import About from './pages/About';
import Contact from './pages/Contact';
import Education from './pages/Education';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';

import './App.css';

function App() {
  return (
    <Router>
      <div className="container">
        <Header />
        <main className="main-content">
          {/* One route per page */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/education" element={<Education />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            {/* Catch unknown pages */}
            <Route path="*" element={<h1>Page Not Found</h1>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;