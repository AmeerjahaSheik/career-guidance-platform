import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EducationGuidance from './components/EducationGuidance';
import CareerRoadmaps from './components/CareerRoadmaps';
import SkillMapping from './components/SkillMapping';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch (activeSection) {
      case 'education':
        return <EducationGuidance />;
      case 'roadmaps':
        return <CareerRoadmaps />;
      case 'skills':
        return <SkillMapping />;
      default:
        return <Hero setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="App">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      <main>
        {renderSection()}
      </main>
      <Footer />
    </div>
  );
}

export default App;