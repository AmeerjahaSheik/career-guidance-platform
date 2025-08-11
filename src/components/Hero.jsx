import React from 'react';

const Hero = ({ setActiveSection }) => {
  const features = [
    {
      icon: '📚',
      title: 'Education Guidance',
      description: 'Get personalized recommendations for courses after 10th, Intermediate, Degree, PG & PhD with detailed branch information.',
      action: () => setActiveSection('education')
    },
    {
      icon: '🗺️',
      title: 'Dynamic Roadmaps',
      description: 'Access step-by-step career paths for engineering, medical, arts, business and more with timeline-based progression.',
      action: () => setActiveSection('roadmaps')
    },
    {
      icon: '🎯',
      title: 'Skill & Job Mapping',
      description: 'Discover technical skills, projects, and roles with industry-aligned recommendations for career advancement.',
      action: () => setActiveSection('skills')
    }
  ];

  return (
    <section className="hero">
      <div className="hero-container">
        <h1>Your AI-Powered Career Navigator</h1>
        <p>
          Eliminate career confusion with data-driven, personalized guidance at every stage. 
          From post-10th decisions to professional growth, we provide clear roadmaps for your success.
        </p>
        
        <div className="hero-features">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" onClick={feature.action}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;