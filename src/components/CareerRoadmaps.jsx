import React, { useState } from 'react';

const CareerRoadmaps = () => {
  const [selectedCareer, setSelectedCareer] = useState(null);

  const careerCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: '🎨',
      description: 'User interface and experience development specialist',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Web Fundamentals',
          skills: ['HTML5 (Semantic markup, Forms, Accessibility)', 'CSS3 (Flexbox, Grid, Animations)', 'JavaScript ES6+ (DOM manipulation, Events)', 'Responsive Design', 'Browser DevTools', 'Git & GitHub'],
          projects: ['Personal Portfolio Website', 'Responsive Landing Pages', 'Interactive Calculator', 'CSS Animation Showcase'],
          milestones: ['Build 5+ responsive websites', 'Master CSS Grid & Flexbox', 'Complete JavaScript fundamentals']
        },
        {
          phase: 'Framework Mastery (4-8 months)',
          title: 'Modern Frontend Frameworks',
          skills: ['React.js (Components, Hooks, State Management)', 'Vue.js or Angular (Alternative framework)', 'CSS Preprocessors (Sass/SCSS)', 'Build Tools (Webpack, Vite)', 'Package Managers (npm, yarn)', 'API Integration (REST, Fetch)'],
          projects: ['E-commerce Frontend', 'Social Media Dashboard', 'Weather App with API', 'Task Management App'],
          milestones: ['Master React ecosystem', 'Build complex SPAs', 'Integrate with backend APIs']
        },
        {
          phase: 'Advanced Skills (8-12 months)',
          title: 'Professional Frontend Development',
          skills: ['TypeScript', 'State Management (Redux, Zustand)', 'Testing (Jest, React Testing Library)', 'Performance Optimization', 'Progressive Web Apps (PWA)', 'Micro-frontends'],
          projects: ['Large-scale React Application', 'PWA with offline functionality', 'Component Library', 'Performance-optimized Dashboard'],
          milestones: ['Senior Frontend Developer role', 'Lead frontend projects', 'Mentor junior developers']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Frontend Architecture & Leadership',
          skills: ['Frontend Architecture', 'Design Systems', 'Team Leadership', 'Code Review & Mentoring', 'Latest Technologies (Next.js, Nuxt.js)', 'Mobile Development (React Native)'],
          projects: ['Enterprise Design System', 'Cross-platform Applications', 'Technical Leadership', 'Open Source Contributions'],
          milestones: ['Frontend Architect', 'Technical Lead', 'Conference Speaker', 'Open Source Maintainer']
        }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: '⚙️',
      description: 'Server-side logic and infrastructure specialist',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Backend Fundamentals',
          skills: ['Programming Language (Python/Java/Node.js)', 'Database Basics (SQL, PostgreSQL/MySQL)', 'HTTP/HTTPS Protocols', 'RESTful API Design', 'Version Control (Git)', 'Command Line Interface'],
          projects: ['Simple REST API', 'CRUD Operations', 'User Authentication System', 'Database Design Projects'],
          milestones: ['Build functional APIs', 'Understand database relationships', 'Master chosen programming language']
        },
        {
          phase: 'Framework & Tools (4-8 months)',
          title: 'Backend Frameworks & Databases',
          skills: ['Backend Framework (Express.js/Django/Spring Boot)', 'Database Management (MongoDB, Redis)', 'Authentication & Authorization (JWT, OAuth)', 'API Documentation (Swagger)', 'Testing (Unit, Integration)', 'Environment Management'],
          projects: ['E-commerce Backend API', 'User Management System', 'Real-time Chat Application', 'File Upload Service'],
          milestones: ['Build scalable APIs', 'Implement security best practices', 'Handle complex business logic']
        },
        {
          phase: 'Advanced Backend (8-12 months)',
          title: 'Scalable Systems & DevOps',
          skills: ['Microservices Architecture', 'Message Queues (RabbitMQ, Apache Kafka)', 'Caching Strategies (Redis, Memcached)', 'Docker & Containerization', 'CI/CD Pipelines', 'Cloud Services (AWS, Azure, GCP)'],
          projects: ['Microservices Application', 'High-traffic API System', 'Distributed System Design', 'Automated Deployment Pipeline'],
          milestones: ['Senior Backend Developer', 'System Architecture Design', 'Performance Optimization Expert']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Backend Architecture & Leadership',
          skills: ['System Design & Architecture', 'Database Optimization', 'Security Best Practices', 'Team Leadership', 'Code Review & Mentoring', 'Emerging Technologies'],
          projects: ['Enterprise System Architecture', 'High-availability Systems', 'Technical Team Leadership', 'Open Source Projects'],
          milestones: ['Backend Architect', 'Technical Lead', 'System Design Expert', 'Industry Recognition']
        }
      ]
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Development',
      icon: '🌐',
      description: 'Complete web development across frontend and backend',
      roadmap: [
        {
          phase: 'Foundation (0-6 months)',
          title: 'Web Development Fundamentals',
          skills: ['HTML5, CSS3, JavaScript', 'Basic Backend (Node.js/Python)', 'Database Fundamentals (SQL)', 'Git Version Control', 'Responsive Design', 'API Basics'],
          projects: ['Personal Portfolio', 'Simple CRUD App', 'Static Website with Forms', 'Basic Blog Platform'],
          milestones: ['Understand full development cycle', 'Build end-to-end applications', 'Master web fundamentals']
        },
        {
          phase: 'Framework Integration (6-10 months)',
          title: 'Modern Full-Stack Development',
          skills: ['Frontend Framework (React/Vue)', 'Backend Framework (Express/Django)', 'Database Management (MongoDB/PostgreSQL)', 'RESTful APIs', 'Authentication Systems', 'Deployment Basics'],
          projects: ['E-commerce Platform', 'Social Media App', 'Task Management System', 'Real-time Chat App'],
          milestones: ['Build complex applications', 'Integrate frontend and backend', 'Deploy to production']
        },
        {
          phase: 'Advanced Integration (10-15 months)',
          title: 'Professional Full-Stack Skills',
          skills: ['Advanced State Management', 'Microservices Integration', 'Testing (Frontend & Backend)', 'DevOps & CI/CD', 'Performance Optimization', 'Security Implementation'],
          projects: ['Enterprise Web Application', 'Multi-tenant SaaS Platform', 'Progressive Web App', 'API Gateway Implementation'],
          milestones: ['Senior Full-Stack Developer', 'Lead development projects', 'Architect complete solutions']
        },
        {
          phase: 'Expertise (15+ months)',
          title: 'Full-Stack Architecture & Leadership',
          skills: ['System Architecture Design', 'Team Leadership', 'Technology Strategy', 'Code Review & Mentoring', 'Emerging Technologies', 'Business Understanding'],
          projects: ['Platform Architecture', 'Technical Team Leadership', 'Open Source Contributions', 'Technology Consulting'],
          milestones: ['Full-Stack Architect', 'Technical Lead', 'CTO Track', 'Industry Expert']
        }
      ]
    },
    {
      id: 'mobile',
      title: 'Mobile App Development',
      icon: '📱',
      description: 'iOS and Android application development',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Mobile Development Basics',
          skills: ['Programming Language (Swift/Kotlin/Dart)', 'Mobile UI/UX Principles', 'Platform Guidelines (iOS/Android)', 'Development Environment Setup', 'Version Control', 'Basic App Architecture'],
          projects: ['Simple Calculator App', 'To-Do List App', 'Weather App', 'Basic Navigation App'],
          milestones: ['Publish first app to store', 'Understand mobile development lifecycle', 'Master chosen platform']
        },
        {
          phase: 'Platform Mastery (4-8 months)',
          title: 'Advanced Mobile Development',
          skills: ['Cross-platform Development (React Native/Flutter)', 'State Management', 'API Integration', 'Local Storage & Databases', 'Push Notifications', 'App Store Optimization'],
          projects: ['Social Media App', 'E-commerce Mobile App', 'Real-time Messaging App', 'Location-based App'],
          milestones: ['Build complex mobile apps', 'Master cross-platform development', 'Implement advanced features']
        },
        {
          phase: 'Advanced Skills (8-12 months)',
          title: 'Professional Mobile Development',
          skills: ['Performance Optimization', 'Security Implementation', 'Testing (Unit, UI, Integration)', 'CI/CD for Mobile', 'App Analytics', 'Offline Functionality'],
          projects: ['Enterprise Mobile Solution', 'High-performance Gaming App', 'Offline-first Application', 'Mobile Backend Integration'],
          milestones: ['Senior Mobile Developer', 'Lead mobile projects', 'Optimize app performance']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Mobile Architecture & Leadership',
          skills: ['Mobile Architecture Design', 'Team Leadership', 'Emerging Technologies (AR/VR)', 'Code Review & Mentoring', 'Platform Strategy', 'Innovation Leadership'],
          projects: ['Mobile Platform Architecture', 'AR/VR Applications', 'Technical Team Leadership', 'Mobile Innovation Projects'],
          milestones: ['Mobile Architect', 'Technical Lead', 'Innovation Leader', 'Industry Speaker']
        }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps Engineering',
      icon: '🔧',
      description: 'Infrastructure automation and deployment specialist',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Infrastructure Basics',
          skills: ['Linux System Administration', 'Command Line Mastery', 'Networking Fundamentals', 'Version Control (Git)', 'Basic Scripting (Bash/Python)', 'Cloud Basics (AWS/Azure)'],
          projects: ['Linux Server Setup', 'Automated Backup Scripts', 'Basic Web Server Configuration', 'Network Monitoring Setup'],
          milestones: ['Master Linux administration', 'Understand networking concepts', 'Basic cloud deployment']
        },
        {
          phase: 'Automation & Tools (4-8 months)',
          title: 'DevOps Tools & Automation',
          skills: ['Containerization (Docker)', 'Container Orchestration (Kubernetes)', 'Infrastructure as Code (Terraform)', 'Configuration Management (Ansible)', 'CI/CD Pipelines (Jenkins/GitLab)', 'Monitoring & Logging'],
          projects: ['Dockerized Applications', 'Kubernetes Cluster Setup', 'CI/CD Pipeline Implementation', 'Infrastructure Automation'],
          milestones: ['Automate deployment processes', 'Manage containerized applications', 'Implement monitoring solutions']
        },
        {
          phase: 'Advanced DevOps (8-12 months)',
          title: 'Scalable Infrastructure & Security',
          skills: ['Advanced Kubernetes', 'Service Mesh (Istio)', 'Security Automation', 'Performance Monitoring', 'Disaster Recovery', 'Multi-cloud Strategies'],
          projects: ['High-availability Infrastructure', 'Security Automation Pipeline', 'Disaster Recovery System', 'Multi-cloud Deployment'],
          milestones: ['Senior DevOps Engineer', 'Design scalable systems', 'Implement security best practices']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'DevOps Architecture & Leadership',
          skills: ['Platform Engineering', 'Team Leadership', 'DevOps Strategy', 'Emerging Technologies', 'Cost Optimization', 'Compliance & Governance'],
          projects: ['Platform Engineering Initiative', 'DevOps Transformation', 'Technical Team Leadership', 'Industry Best Practices'],
          milestones: ['DevOps Architect', 'Platform Engineer', 'Technical Lead', 'Industry Expert']
        }
      ]
    },
    {
      id: 'datascience',
      title: 'Data Science & Analytics',
      icon: '📊',
      description: 'Data analysis, machine learning, and insights generation',
      roadmap: [
        {
          phase: 'Foundation (0-5 months)',
          title: 'Data Science Fundamentals',
          skills: ['Python/R Programming', 'Statistics & Probability', 'Data Manipulation (Pandas, NumPy)', 'Data Visualization (Matplotlib, Seaborn)', 'SQL & Databases', 'Excel Advanced'],
          projects: ['Exploratory Data Analysis', 'Sales Data Dashboard', 'Statistical Analysis Report', 'Data Cleaning Projects'],
          milestones: ['Master data manipulation', 'Create meaningful visualizations', 'Understand statistical concepts']
        },
        {
          phase: 'Machine Learning (5-10 months)',
          title: 'ML Algorithms & Implementation',
          skills: ['Machine Learning Algorithms', 'Scikit-learn', 'Feature Engineering', 'Model Evaluation', 'Cross-validation', 'Hyperparameter Tuning'],
          projects: ['Prediction Models', 'Classification Projects', 'Recommendation System', 'Time Series Analysis'],
          milestones: ['Build ML models', 'Evaluate model performance', 'Deploy ML solutions']
        },
        {
          phase: 'Advanced Analytics (10-15 months)',
          title: 'Deep Learning & Specialization',
          skills: ['Deep Learning (TensorFlow, PyTorch)', 'Neural Networks', 'Computer Vision', 'Natural Language Processing', 'Big Data (Spark, Hadoop)', 'Cloud ML Platforms'],
          projects: ['Image Recognition System', 'NLP Sentiment Analysis', 'Deep Learning Applications', 'Big Data Analytics'],
          milestones: ['Senior Data Scientist', 'Specialize in AI/ML domain', 'Lead data science projects']
        },
        {
          phase: 'Expertise (15+ months)',
          title: 'Data Science Leadership & Research',
          skills: ['MLOps & Production Systems', 'Research & Publications', 'Team Leadership', 'Business Strategy', 'Emerging AI Technologies', 'Ethics in AI'],
          projects: ['ML Platform Development', 'Research Publications', 'Data Science Team Leadership', 'AI Strategy Consulting'],
          milestones: ['Principal Data Scientist', 'Research Leader', 'AI Strategist', 'Industry Thought Leader']
        }
      ]
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity Specialist',
      icon: '🔒',
      description: 'Information security and threat protection expert',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Security Fundamentals',
          skills: ['Network Security Basics', 'Operating Systems Security', 'Cryptography Fundamentals', 'Risk Assessment', 'Compliance Standards', 'Security Policies'],
          projects: ['Network Security Audit', 'Vulnerability Assessment', 'Security Policy Documentation', 'Basic Penetration Testing'],
          milestones: ['Understand security principles', 'Complete security certifications', 'Perform basic security assessments']
        },
        {
          phase: 'Specialized Skills (4-8 months)',
          title: 'Advanced Security Techniques',
          skills: ['Penetration Testing', 'Incident Response', 'Digital Forensics', 'Security Tools (Nmap, Wireshark)', 'Threat Intelligence', 'Security Automation'],
          projects: ['Penetration Testing Reports', 'Incident Response Plan', 'Forensic Investigation', 'Security Monitoring System'],
          milestones: ['Certified Ethical Hacker', 'Lead security assessments', 'Handle security incidents']
        },
        {
          phase: 'Advanced Security (8-12 months)',
          title: 'Enterprise Security & Architecture',
          skills: ['Security Architecture', 'Advanced Threat Detection', 'Security Orchestration', 'Cloud Security', 'Zero Trust Architecture', 'Security Leadership'],
          projects: ['Enterprise Security Framework', 'Advanced Threat Hunting', 'Security Architecture Design', 'Cloud Security Implementation'],
          milestones: ['Senior Security Analyst', 'Security Architect', 'Lead security initiatives']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Security Leadership & Strategy',
          skills: ['Security Strategy', 'Team Leadership', 'Regulatory Compliance', 'Business Risk Management', 'Emerging Threats', 'Security Consulting'],
          projects: ['Security Transformation', 'Compliance Program', 'Security Team Leadership', 'Industry Security Standards'],
          milestones: ['CISO Track', 'Security Consultant', 'Industry Expert', 'Security Thought Leader']
        }
      ]
    },
    {
      id: 'cloudarchitect',
      title: 'Cloud Solutions Architect',
      icon: '☁️',
      description: 'Cloud infrastructure design and implementation specialist',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Cloud Fundamentals',
          skills: ['Cloud Computing Concepts', 'AWS/Azure/GCP Basics', 'Virtualization', 'Networking in Cloud', 'Storage Solutions', 'Identity & Access Management'],
          projects: ['Basic Cloud Deployment', 'Virtual Network Setup', 'Storage Configuration', 'IAM Implementation'],
          milestones: ['Cloud Practitioner Certification', 'Deploy basic applications', 'Understand cloud services']
        },
        {
          phase: 'Cloud Services (4-8 months)',
          title: 'Advanced Cloud Services',
          skills: ['Compute Services (EC2, VMs)', 'Database Services (RDS, CosmosDB)', 'Serverless Computing', 'Container Services', 'API Gateway', 'Monitoring & Logging'],
          projects: ['Multi-tier Application', 'Serverless Architecture', 'Database Migration', 'Monitoring Dashboard'],
          milestones: ['Solutions Architect Associate', 'Design cloud solutions', 'Optimize cloud costs']
        },
        {
          phase: 'Advanced Architecture (8-12 months)',
          title: 'Enterprise Cloud Architecture',
          skills: ['Multi-cloud Strategy', 'Hybrid Cloud Solutions', 'Disaster Recovery', 'High Availability Design', 'Security Architecture', 'Cost Optimization'],
          projects: ['Enterprise Cloud Migration', 'Disaster Recovery Plan', 'Multi-cloud Architecture', 'Cost Optimization Strategy'],
          milestones: ['Senior Cloud Architect', 'Lead cloud initiatives', 'Design enterprise solutions']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Cloud Strategy & Leadership',
          skills: ['Cloud Strategy', 'Digital Transformation', 'Team Leadership', 'Emerging Technologies', 'Business Alignment', 'Innovation Leadership'],
          projects: ['Cloud Transformation Strategy', 'Innovation Projects', 'Technical Team Leadership', 'Industry Best Practices'],
          milestones: ['Principal Cloud Architect', 'Cloud Strategy Leader', 'Digital Transformation Expert', 'Industry Speaker']
        }
      ]
    },
    {
      id: 'productmanager',
      title: 'Product Manager (Tech)',
      icon: '🎯',
      description: 'Technology product strategy and development leadership',
      roadmap: [
        {
          phase: 'Foundation (0-4 months)',
          title: 'Product Management Basics',
          skills: ['Product Management Fundamentals', 'Market Research', 'User Research Methods', 'Agile/Scrum Methodology', 'Wireframing & Prototyping', 'Basic Analytics'],
          projects: ['Product Requirements Document', 'User Research Study', 'Product Roadmap', 'Competitive Analysis'],
          milestones: ['Understand product lifecycle', 'Complete PM certification', 'Lead small product features']
        },
        {
          phase: 'Product Development (4-8 months)',
          title: 'Advanced Product Skills',
          skills: ['Product Strategy', 'Data Analysis & Metrics', 'A/B Testing', 'Stakeholder Management', 'Go-to-Market Strategy', 'Technical Understanding'],
          projects: ['Product Launch', 'Growth Experiments', 'Feature Optimization', 'Market Expansion Plan'],
          milestones: ['Product Manager role', 'Successful product launches', 'Drive product growth']
        },
        {
          phase: 'Strategic Product (8-12 months)',
          title: 'Senior Product Management',
          skills: ['Product Vision & Strategy', 'Business Model Design', 'Team Leadership', 'Cross-functional Collaboration', 'Innovation Management', 'P&L Responsibility'],
          projects: ['Product Portfolio Management', 'Strategic Initiatives', 'Team Leadership', 'Business Model Innovation'],
          milestones: ['Senior Product Manager', 'Lead product teams', 'Drive business outcomes']
        },
        {
          phase: 'Expertise (12+ months)',
          title: 'Product Leadership & Strategy',
          skills: ['Product Organization Building', 'Strategic Planning', 'Executive Communication', 'Innovation Leadership', 'Market Strategy', 'Emerging Technologies'],
          projects: ['Product Organization Design', 'Strategic Planning', 'Innovation Programs', 'Market Leadership'],
          milestones: ['Director of Product', 'VP Product', 'CPO Track', 'Product Thought Leader']
        }
      ]
    }
  ];

  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header">
          <h2>IT Industry Career Roadmaps</h2>
          <p>Comprehensive step-by-step progression paths for all major IT roles with detailed timelines, skills, and milestones</p>
        </div>

        <div className="career-categories">
          {careerCategories.map(category => (
            <div 
              key={category.id} 
              className="category-card"
              onClick={() => setSelectedCareer(category)}
            >
              <div className="category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>
          ))}
        </div>

        {selectedCareer && (
          <div className="roadmap-timeline">
            <h3>{selectedCareer.title} - Complete Career Roadmap</h3>
            <div className="timeline">
              {selectedCareer.roadmap.map((stage, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-phase">{stage.phase}</div>
                  <h4>{stage.title}</h4>
                  
                  <div className="detail-grid">
                    <div className="detail-card">
                      <h4>🎯 Essential Skills</h4>
                      <ul>
                        {stage.skills.map((skill, skillIndex) => (
                          <li key={skillIndex}>{skill}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="detail-card">
                      <h4>🚀 Key Projects</h4>
                      <ul>
                        {stage.projects.map((project, projectIndex) => (
                          <li key={projectIndex}>{project}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="detail-card" style={{ gridColumn: 'span 2' }}>
                      <h4>🎖️ Career Milestones</h4>
                      <ul>
                        {stage.milestones.map((milestone, milestoneIndex) => (
                          <li key={milestoneIndex}>{milestone}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ 
          background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)', 
          padding: '3rem', 
          borderRadius: '16px', 
          marginTop: '3rem' 
        }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '2rem', color: '#1e293b', textAlign: 'center' }}>
            💡 How to Choose Your IT Career Path
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#2563eb', marginBottom: '1rem', fontSize: '1.2rem' }}>🎯 Assess Your Interests</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Consider what excites you: building user interfaces, solving complex algorithms, securing systems, or analyzing data patterns.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#2563eb', marginBottom: '1rem', fontSize: '1.2rem' }}>📚 Start with Fundamentals</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Begin with programming basics, then explore different domains through small projects to find your passion.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#2563eb', marginBottom: '1rem', fontSize: '1.2rem' }}>🚀 Build Projects</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Create real-world projects in your chosen domain to build a strong portfolio and gain practical experience.</p>
            </div>
            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)' }}>
              <h4 style={{ color: '#2563eb', marginBottom: '1rem', fontSize: '1.2rem' }}>🤝 Network & Learn</h4>
              <p style={{ color: '#64748b', lineHeight: '1.6' }}>Join tech communities, attend meetups, contribute to open source, and learn from industry professionals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerRoadmaps;