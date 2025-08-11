import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Career Advisor</h3>
            <p>
              Your AI-powered companion for navigating every stage of your career journey. 
              From education choices to professional growth, we provide personalized guidance 
              tailored to your goals and aspirations.
            </p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="#education">Education Guidance</a>
              <a href="#roadmaps">Career Roadmaps</a>
              <a href="#skills">Skill Mapping</a>
              <a href="#about">About Us</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Resources</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="#blog">Career Blog</a>
              <a href="#guides">Study Guides</a>
              <a href="#tools">Career Tools</a>
              <a href="#faq">FAQ</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Contact</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a href="mailto:support@careeradvisor.com">support@careeradvisor.com</a>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
              <p>Available 24/7 for guidance</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Career Advisor. All rights reserved. | Empowering careers through intelligent guidance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;