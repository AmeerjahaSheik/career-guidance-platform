import React from 'react';

const SkillMapping = () => {
  const skillCategories = [
    {
      title: 'Full-Stack Development',
      icon: '🌐',
      description: 'Complete web development skill progression',
      levels: [
        {
          level: 'Beginner',
          badge: 'Entry',
          skills: ['HTML5 & CSS3', 'JavaScript ES6+', 'Git Version Control', 'Responsive Design', 'Browser DevTools'],
          projects: ['Static Portfolio', 'Landing Pages', 'Simple Calculator'],
          duration: '3-4 months'
        },
        {
          level: 'Intermediate',
          badge: 'Developer',
          skills: ['React.js/Vue.js', 'Node.js', 'Express.js', 'MongoDB/PostgreSQL', 'REST APIs', 'Authentication'],
          projects: ['CRUD Applications', 'E-commerce Site', 'Blog Platform'],
          duration: '6-8 months'
        },
        {
          level: 'Advanced',
          badge: 'Senior',
          skills: ['Next.js/Nuxt.js', 'TypeScript', 'GraphQL', 'Docker', 'AWS/Azure', 'Testing (Jest, Cypress)'],
          projects: ['Scalable Web Apps', 'Microservices', 'Real-time Applications'],
          duration: '12+ months'
        }
      ]
    },
    {
      title: 'Data Science',
      icon: '📊',
      description: 'Data analysis to machine learning expertise',
      levels: [
        {
          level: 'Beginner',
          badge: 'Analyst',
          skills: ['Python/R', 'Statistics', 'Excel', 'SQL', 'Data Visualization', 'Pandas, NumPy'],
          projects: ['Data Cleaning Projects', 'Basic Analytics', 'Visualization Dashboards'],
          duration: '4-5 months'
        },
        {
          level: 'Intermediate',
          badge: 'Scientist',
          skills: ['Machine Learning', 'Scikit-learn', 'TensorFlow/PyTorch', 'Feature Engineering', 'Model Evaluation'],
          projects: ['Prediction Models', 'Classification Projects', 'Recommendation Systems'],
          duration: '8-10 months'
        },
        {
          level: 'Advanced',
          badge: 'Expert',
          skills: ['Deep Learning', 'NLP', 'Computer Vision', 'MLOps', 'Big Data (Spark)', 'Research Papers'],
          projects: ['AI Applications', 'Research Projects', 'Production ML Systems'],
          duration: '15+ months'
        }
      ]
    },
    {
      title: 'Digital Marketing',
      icon: '📱',
      description: 'Modern marketing across digital channels',
      levels: [
        {
          level: 'Beginner',
          badge: 'Assistant',
          skills: ['Social Media Basics', 'Content Writing', 'Google Analytics', 'Email Marketing', 'SEO Fundamentals'],
          projects: ['Social Media Campaigns', 'Blog Content', 'Email Newsletters'],
          duration: '2-3 months'
        },
        {
          level: 'Intermediate',
          badge: 'Specialist',
          skills: ['Paid Advertising', 'Google Ads', 'Facebook Ads', 'Marketing Automation', 'A/B Testing'],
          projects: ['PPC Campaigns', 'Lead Generation', 'Conversion Optimization'],
          duration: '6-7 months'
        },
        {
          level: 'Advanced',
          badge: 'Manager',
          skills: ['Marketing Strategy', 'Data Analytics', 'CRM Systems', 'Growth Hacking', 'Team Leadership'],
          projects: ['Integrated Campaigns', 'Brand Strategies', 'Marketing ROI Optimization'],
          duration: '12+ months'
        }
      ]
    },
    {
      title: 'Product Management',
      icon: '🎯',
      description: 'Product strategy and development leadership',
      levels: [
        {
          level: 'Beginner',
          badge: 'Associate',
          skills: ['Product Basics', 'Market Research', 'User Stories', 'Agile/Scrum', 'Wireframing'],
          projects: ['Feature Specifications', 'User Research', 'Product Roadmaps'],
          duration: '3-4 months'
        },
        {
          level: 'Intermediate',
          badge: 'Manager',
          skills: ['Product Strategy', 'Data Analysis', 'A/B Testing', 'Stakeholder Management', 'Go-to-Market'],
          projects: ['Product Launches', 'Growth Experiments', 'Market Expansion'],
          duration: '8-10 months'
        },
        {
          level: 'Advanced',
          badge: 'Director',
          skills: ['Product Vision', 'Business Strategy', 'Team Leadership', 'P&L Management', 'Innovation'],
          projects: ['Product Portfolio', 'Strategic Initiatives', 'Cross-functional Leadership'],
          duration: '15+ months'
        }
      ]
    },
    {
      title: 'UI/UX Design',
      icon: '🎨',
      description: 'User-centered design and experience creation',
      levels: [
        {
          level: 'Beginner',
          badge: 'Designer',
          skills: ['Design Principles', 'Figma/Sketch', 'Color Theory', 'Typography', 'User Research Basics'],
          projects: ['Mobile App Designs', 'Website Mockups', 'Design Systems'],
          duration: '3-4 months'
        },
        {
          level: 'Intermediate',
          badge: 'UX Designer',
          skills: ['User Journey Mapping', 'Prototyping', 'Usability Testing', 'Information Architecture', 'Interaction Design'],
          projects: ['User Experience Audits', 'Interactive Prototypes', 'Usability Studies'],
          duration: '6-8 months'
        },
        {
          level: 'Advanced',
          badge: 'Lead Designer',
          skills: ['Design Strategy', 'Team Leadership', 'Design Thinking', 'Business Impact', 'Design Operations'],
          projects: ['Design System Leadership', 'Product Strategy', 'Team Management'],
          duration: '12+ months'
        }
      ]
    },
    {
      title: 'Cybersecurity',
      icon: '🔒',
      description: 'Information security and threat protection',
      levels: [
        {
          level: 'Beginner',
          badge: 'Analyst',
          skills: ['Network Basics', 'Operating Systems', 'Security Fundamentals', 'Risk Assessment', 'Compliance'],
          projects: ['Security Audits', 'Vulnerability Scans', 'Policy Documentation'],
          duration: '4-5 months'
        },
        {
          level: 'Intermediate',
          badge: 'Specialist',
          skills: ['Penetration Testing', 'Incident Response', 'Security Tools', 'Forensics', 'Threat Analysis'],
          projects: ['Penetration Tests', 'Security Monitoring', 'Incident Investigations'],
          duration: '8-10 months'
        },
        {
          level: 'Advanced',
          badge: 'Expert',
          skills: ['Security Architecture', 'Advanced Threats', 'Security Strategy', 'Team Leadership', 'Consultancy'],
          projects: ['Security Framework Design', 'Enterprise Solutions', 'Security Transformation'],
          duration: '15+ months'
        }
      ]
    }
  ];

  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header">
          <h2>Skill Mapping & Career Progression</h2>
          <p>Detailed skill development paths with project recommendations and timeline guidance for various technology and business roles</p>
        </div>

        <div className="skill-categories">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <div className="skill-header">
                <div className="skill-icon">{category.icon}</div>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>

              <div className="skill-levels">
                {category.levels.map((levelData, levelIndex) => (
                  <div key={levelIndex} className="skill-level">
                    <h4>
                      {levelData.level}
                      <span className="level-badge">{levelData.badge}</span>
                    </h4>
                    <p><strong>Duration:</strong> {levelData.duration}</p>
                    
                    <div className="skill-tags">
                      {levelData.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                    
                    <div style={{ marginTop: '1rem' }}>
                      <strong>Recommended Projects:</strong>
                      <ul style={{ marginTop: '0.5rem', paddingLeft: '1rem' }}>
                        {levelData.projects.map((project, projectIndex) => (
                          <li key={projectIndex} style={{ color: '#64748b', fontSize: '0.9rem' }}>{project}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)', 
          padding: '3rem', 
          borderRadius: '16px', 
          marginTop: '3rem', 
          textAlign: 'center' 
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#1e293b' }}>
            💡 Career Advancement Tips
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <div>
              <h4 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>🎯 Focus on Projects</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Build a strong portfolio with real-world projects that demonstrate your skills</p>
            </div>
            <div>
              <h4 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>📚 Continuous Learning</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Stay updated with industry trends and emerging technologies</p>
            </div>
            <div>
              <h4 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>🤝 Network Building</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Connect with professionals and participate in industry communities</p>
            </div>
            <div>
              <h4 style={{ color: '#2563eb', marginBottom: '0.5rem' }}>🚀 Certifications</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Earn relevant certifications to validate your expertise</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillMapping;