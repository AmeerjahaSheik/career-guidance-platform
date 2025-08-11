import React from 'react';

const Header = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'education', label: 'Education Guidance', icon: '📚' },
    { id: 'roadmaps', label: 'Career Roadmaps', icon: '🗺️' },
    { id: 'skills', label: 'Skill Mapping', icon: '🎯' }
  ];

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">🎓</div>
          Career Advisor
        </div>
        <nav>
          <ul className="nav-menu">
            {navItems.map(item => (
              <li 
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span style={{ marginRight: '0.5rem' }}>{item.icon}</span>
                {item.label}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;